/*
 * Hadron Group — Data Manager
 *
 * Import / export to Excel (.xlsx) for:
 *   - Customers   (LIMS clients store)
 *   - Sites       (hadron_sites localStorage + assets)
 *   - Operators   (LIMS users store)
 *   - Tests       (LIMS tests catalogue)
 *   - Inventory   (LIMS inventory)
 *
 * Why this is useful: bulk-load a customer spreadsheet, mass-edit in Excel,
 * pull a backup before a big change. SheetJS is lazy-loaded the first time
 * the user clicks Import or Export, so it doesn't bloat first-load.
 *
 * Cloud sync flows automatically — once an entity is written to its local
 * store, the existing lims-sync.js / Supabase hooks mirror it up.
 */

(function () {
  'use strict';

  const SHEETJS_SRC = './xlsx-0.20.3.full.min.js';   // our own copy, from cdn.sheetjs.com; the service worker keeps it after the first use

  // ── Lazy load SheetJS ────────────────────────────────────
  function loadSheetJs() {
    if (window.XLSX) return Promise.resolve();
    if (window.__xlsxLoading) return window.__xlsxLoading;
    window.__xlsxLoading = new Promise((res, rej) => {
      const s = document.createElement('script');
      // Not loaded (no connection, a blocked address): forgotten, so the next tap tries again.
      const failed = () => { window.__xlsxLoading = null; try { s.remove(); } catch (_) {} rej(new Error('SheetJS failed to load')); };
      s.src = SHEETJS_SRC;
      s.onload = () => { if (window.XLSX) res(); else failed(); };
      s.onerror = failed;
      document.head.appendChild(s);
    });
    return window.__xlsxLoading;
  }

  // ── Entity adapters ──────────────────────────────────────
  // Each adapter knows how to:
  //   list()       — read all rows from local store
  //   columns      — array of [header, fieldName] for export/import mapping
  //   import(rows) — persist a batch (handles new + update by id)
  //   matchKey     — column to match for upsert (e.g. 'name' or 'email')
  //   matchAlso    — a second field that must match too (the same name with another lot, or at another customer, is another record)
  //   upsert       — returns { skipped: 'why' } for a row it leaves alone
  //   uidPrefix    — id prefix when generating new IDs
  //   storeName    — store name for IndexedDB / localStorage key

  const ADAPTERS = {
    customers: {
      label: 'Customers',
      icon: '🏢',
      sub: 'Companies + contacts (LIMS clients)',
      columns: [
        ['ID',       'id'],
        ['Name',     'name'],
        ['Industry', 'industry'],
        ['Contact',  'contact'],
        ['Email',    'email'],
        ['Phone',    'phone'],
        ['Address',  'address'],
        ['Notes',    'notes']
      ],
      requiredFields: ['name'],
      matchKey: 'name',
      uidPrefix: 'c',
      async list() {
        if (window.HG_LIMS_DB) {
          try { await window.HG_LIMS_DB.open(); } catch (_) {}
          return window.HG_LIMS_DB.all('clients');
        }
        return [];
      },
      async upsert(row) {
        if (!window.HG_LIMS_DB) throw new Error('LIMS DB not ready');
        // Customer management is owner-only (matches the LIMS/home gates + RLS). Defense-in-depth:
        // the import tile is already admin-only, but guard the write path too in case that widens.
        if (typeof window.limsCanManageClients === 'function' && !window.limsCanManageClients()) throw new Error('Only the account owner can manage customers');
        // Never let an import overwrite an ERP-mastered client (read-only contract).
        try { const ex = row.id && await window.HG_LIMS_DB.get('clients', row.id); if (ex && ex.source === 'erp') return { skipped: 'synced from the ERP, read-only here' }; } catch (_) {}
        if (!row.source) row.source = 'app';               // imported customers are local (never null → passes RLS source<>'erp')
        return window.HG_LIMS_DB.put('clients', row);
      }
    },

    sites: {
      label: 'Sites',
      icon: '📍',
      sub: 'Site register + attached assets',
      // Note: 'Customer' is a synthetic column. On export we look up the
      // name from the linked LIMS client; on import we resolve name → id.
      columns: [
        ['ID',           'id'],
        ['Customer',     '__customer'],
        ['Name',         'name'],
        ['Address',      'address'],
        ['System type',  'systemType'],
        ['Source type',  'sourceType'],
        ['Contact name', 'contactName'],
        ['Contact email','contactEmail'],
        ['Contact phone','contactPhone'],
        ['Status',       'status'],
        ['Notes',        'notes']
      ],
      requiredFields: ['name'],
      matchKey: 'name',
      matchAlso: 'customerId',
      uidPrefix: 's',
      async list() {
        try { return JSON.parse(localStorage.getItem('hadron_sites') || '[]'); }
        catch { return []; }
      },
      async exportTransform(items) {
        // Build a customer-id → name map from the LIMS clients store.
        let customerMap = {};
        if (window.HG_LIMS_DB) {
          try { await window.HG_LIMS_DB.open(); } catch (_) {}
          try {
            const clients = await window.HG_LIMS_DB.all('clients');
            customerMap = Object.fromEntries(clients.map(c => [c.id, c.name]));
          } catch (_) {}
        }
        return items.map(it => Object.assign({}, it, {
          __customer: it.customerId ? (customerMap[it.customerId] || '') : ''
        }));
      },
      async importTransform(rows) {
        // Resolve incoming "Customer" name → customerId. Case-insensitive.
        let nameToId = Object.create(null), twice = new Set();   // twice: a name more than one customer has, which points at none of them
        if (window.HG_LIMS_DB) {
          try { await window.HG_LIMS_DB.open(); } catch (_) {}
          try {
            const clients = await window.HG_LIMS_DB.all('clients');
            clients.forEach(c => { const k = String(c.name||'').toLowerCase().trim(); if (k in nameToId) twice.add(k); nameToId[k] = c.id; });
          } catch (_) {}
        }
        return rows.map(r => {
          const out = Object.assign({}, r);
          const customerLabel = (r.__customer || '').toString().trim();
          if (customerLabel) {
            const lower = customerLabel.toLowerCase();
            if (nameToId[lower] && !twice.has(lower)) out.customerId = nameToId[lower];
            // Stash the original label so a UI hint can flag unresolved ones.
            else { out.__unresolvedCustomer = customerLabel; out.__customerTwice = twice.has(lower); }
          } else if (r.__customer !== undefined) out.__noCustomer = true;   // the column is there, empty
          delete out.__customer;
          return out;
        });
      },
      async upsert(row) {
        const list = (await this.list());
        const idx = list.findIndex(x => x.id === row.id);
        if (idx >= 0) list[idx] = Object.assign(list[idx], row);
        else list.push(Object.assign({ equipment: [], createdAt: new Date().toISOString() }, row));
        const saved = idx >= 0 ? list[idx] : list[list.length - 1];
        localStorage.setItem('hadron_sites', JSON.stringify(list));
        // Keep the org-shared copy in sync (no-op for non-owners; owner-gated inside).
        if (typeof window.hgSitesPush === 'function') window.hgSitesPush(saved);
        if (typeof window.renderSites === 'function') window.renderSites();
        return row;
      }
    },

    operators: {
      label: 'Operators',
      icon: '👥',
      sub: 'Lab personnel (LIMS users)',
      columns: [
        ['ID',        'id'],
        ['Name',      'name'],
        ['Role',      'role'],
        ['Email',     'email'],
        ['Phone',     'phone'],
        ['Signature', 'signature'],
        ['Active',    'active']
      ],
      requiredFields: ['name', 'email'],
      matchKey: 'email',
      uidPrefix: 'u',
      async list() {
        if (window.HG_LIMS_DB) {
          try { await window.HG_LIMS_DB.open(); } catch (_) {}
          return window.HG_LIMS_DB.all('users');
        }
        return [];
      },
      async upsert(row) {
        if (!window.HG_LIMS_DB) throw new Error('LIMS DB not ready');
        // Coerce active to boolean
        if (typeof row.active === 'string') {
          row.active = /^(true|yes|1|active|on)$/i.test(row.active.trim());
        }
        return window.HG_LIMS_DB.put('users', row);
      }
    },

    tests: {
      label: 'Tests',
      icon: '🔬',
      sub: 'Test catalogue (LIMS tests)',
      columns: [
        ['ID',         'id'],
        ['Code',       'code'],
        ['Name',       'name'],
        ['Category',   'category'],
        ['Method',     'method'],
        ['Method ver', 'methodVer'],
        ['Unit',       'unit'],
        ['LOD',        'lod'],
        ['LOQ',        'loq'],
        ['Range',      'range'],
        ['Spec min',   'specMin'],
        ['Spec max',   'specMax'],
        ['SANS class', 'sans241'],
        ['TAT (days)', 'tat'],
        ['Accredited', 'accredited']
      ],
      requiredFields: ['code', 'name'],
      matchKey: 'code',
      uidPrefix: 't',
      async list() {
        if (window.HG_LIMS_DB) {
          try { await window.HG_LIMS_DB.open(); } catch (_) {}
          return window.HG_LIMS_DB.all('tests');
        }
        return [];
      },
      async upsert(row) {
        if (!window.HG_LIMS_DB) throw new Error('LIMS DB not ready');
        if (typeof row.accredited === 'string') {
          row.accredited = /^(true|yes|1)$/i.test(row.accredited.trim());
        }
        if (row.tat !== '' && row.tat != null) row.tat = importNum(row.tat);
        // An empty limit is no limit (null): '' was compared as 0
        ['specMin','specMax'].forEach(k => {
          if (row[k] === undefined) return;
          const n = (row[k] === null || String(row[k]).trim() === '') ? null : importNum(row[k]);
          row[k] = (n == null || isNaN(n)) ? null : n;
        });
        return window.HG_LIMS_DB.put('tests', row);
      }
    },

    inventory: {
      label: 'Inventory',
      icon: '📦',
      sub: 'Reagents & consumables',
      columns: [
        ['ID',        'id'],
        ['Name',      'name'],
        ['Lot',       'lot'],
        ['Supplier',  'supplier'],
        ['Received',  'received'],
        ['Expiry',    'expiry'],
        ['Quantity',  'qty'],
        ['Unit',      'unit'],
        ['Min stock', 'min'],
        ['Storage',   'storage'],
        ['COA',       'coa'],
        ['Notes',     'notes']
      ],
      requiredFields: ['name'],
      matchKey: 'name',
      matchAlso: 'lot',
      uidPrefix: 'inv',
      // a reagent stored before v170 with a date cell's serial day number exports as its date (as the list shows it)
      async exportTransform(items) { return items.map(it => Object.assign({}, it, normaliseImported({ received: it.received, expiry: it.expiry }))); },
      async list() {
        if (window.HG_LIMS_DB) {
          try { await window.HG_LIMS_DB.open(); } catch (_) {}
          return window.HG_LIMS_DB.all('inventory');
        }
        return [];
      },
      async upsert(row) {
        if (!window.HG_LIMS_DB) throw new Error('LIMS DB not ready');
        ['qty','min'].forEach(k => {
          if (row[k] !== '' && row[k] != null) row[k] = importNum(row[k]) || 0;
        });
        if (typeof row.coa === 'string') row.coa = /^(true|yes|1)$/i.test(row.coa.trim());
        return window.HG_LIMS_DB.put('inventory', row);
      }
    }
  };

  // ── Helpers ──────────────────────────────────────────────
  // A number from an imported cell. A CSV's cells come as text (raw, for the dates): "1,200", as Excel saves a cell shown
  // with a thousands separator, is 1200, as the spreadsheet library read it before v171 (parseFloat stops at the comma: 1).
  // A decimal comma ("0,01", "1,5", and "0,001": a thousand never starts with a 0) is a decimal point.
  function importNum(v) { if (typeof v === 'string' && /^\s*-?(0,\d+|\d+,(\d{1,2}|\d{4,})|\d{4,},\d+)\s*$/.test(v)) return parseFloat(v.replace(',', '.')); return parseFloat(typeof v === 'string' && /^\s*-?\d{1,3}(,\d{3})+(\.\d+)?\s*$/.test(v) ? v.replace(/,/g, '') : v); }
  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }
  const esc = (s) => (s == null ? '' : String(s)).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

  function buildRows(adapter, items) {
    return items.map(it => {
      const obj = {};
      adapter.columns.forEach(([header, field]) => {
        const v = it[field];
        obj[header] = (v === null || v === undefined) ? '' : v;
      });
      return obj;
    });
  }

  // A spreadsheet's numbers where the app keeps text. An ID cell holding a number is kept as text, as the cloud keeps it
  // (as a number it was pushed again on every start, and came back after being deleted elsewhere). A date cell comes as
  // Excel's serial day number (45567 = 2024-10-02): kept as the date (yyyy-mm-dd), what the forms show.
  const IMPORT_DATE_FIELDS = ['received', 'expiry'];
  // A date typed as text, day-first as South Africa writes it (04/03/2027, 4-3-27, 4 Mar 2027, 4 Maart 2027 = 4 March),
  // or ISO (2027-03-04): as yyyy-mm-dd. Not a real date, or anything else: as typed.
  const TEXT_MONTHS = { jan: 1, feb: 2, mar: 3, maa: 3, mrt: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, des: 12 };
  function textDate(s) {
    const t = String(s).trim();
    const ymd = (y, m, d) => {
      y = +y; m = +m; d = +d; if (y < 100) y += 2000;
      const dt = new Date(Date.UTC(y, m - 1, d));
      return (dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d) ? y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0') : null;
    };
    let m = t.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})(?:[ T].*)?$/);
    if (m) return ymd(m[1], m[2], m[3]) || t;
    m = t.match(/^(\d{1,2})[-\/. ](\d{1,2})[-\/. ](\d{4}|\d{2})$/);
    if (m) return ymd(m[3], m[2], m[1]) || t;
    m = t.match(/^(\d{1,2})[-\/. ]+([A-Za-z]{3,9})\.?[-\/. ]+(\d{4}|\d{2})$/);
    if (m) { const k = m[2].toLowerCase(), mo = TEXT_MONTHS[k] || TEXT_MONTHS[k.slice(0, 3)]; if (mo) return ymd(m[3], mo, m[1]) || t; }
    return t;
  }
  function normaliseImported(row) {
    const out = Object.assign({}, row);
    if (typeof out.id === 'number' && isFinite(out.id)) out.id = out.id ? String(out.id) : '';   // 0: no ID, a new one is made (as before)
    IMPORT_DATE_FIELDS.forEach(f => {
      const v = out[f];
      if (typeof v === 'number' && isFinite(v) && v > 20000 && v < 2958466) out[f] = new Date(Math.round((v - 25569) * 86400000)).toISOString().slice(0, 10);
      // a Date (SheetJS 0.18 with cellDates) is the cell's date at LOCAL midnight: its local calendar date (in UTC it is
      // the day before in SA)
      else if (v instanceof Date && !isNaN(v)) out[f] = v.getFullYear() + '-' + String(v.getMonth() + 1).padStart(2, '0') + '-' + String(v.getDate()).padStart(2, '0');
      else if (typeof v === 'string' && v.trim()) out[f] = textDate(v);   // typed as text (a CSV, or a text cell in Excel)
    });
    return out;
  }
  function rowsToObjects(adapter, rows) {
    // rows is array of objects with header keys; map to entity field keys
    return rows.map(r => {
      const obj = {};
      adapter.columns.forEach(([header, field]) => {
        if (r[header] !== undefined) obj[field] = r[header];
      });
      return normaliseImported(obj);
    });
  }

  // ── Export ───────────────────────────────────────────────
  async function exportEntity(key) {
    const a = ADAPTERS[key];
    if (!a) return;
    try { await loadSheetJs(); }
    catch (e) { alert('Could not load Excel library — check your internet.'); return; }
    let items = await a.list();
    if (typeof a.exportTransform === 'function') {
      items = await a.exportTransform(items);
    }
    const data  = buildRows(a, items);
    const ws = window.XLSX.utils.json_to_sheet(data, { header: a.columns.map(c => c[0]) });
    const wb = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(wb, ws, a.label);
    const filename = 'hadron_' + key + '_' + new Date().toISOString().slice(0,10) + '.xlsx';
    window.XLSX.writeFile(wb, filename);
  }

  // ── Import ───────────────────────────────────────────────
  async function importEntity(key, file) {
    const a = ADAPTERS[key];
    if (!a) return null;
    try { await loadSheetJs(); }
    catch (e) { alert('Could not load Excel library.'); return null; }
    const buf = await file.arrayBuffer();
    // A CSV's cells as typed (raw): the library would read 04/03/2027 month-first; normaliseImported reads text dates
    // day-first, as South Africa writes them. Numbers in a CSV come as text too: the adapters turn them into numbers.
    const isText = /\.(csv|txt)$/i.test((file && file.name) || '') || /^text\//.test((file && file.type) || '');
    const wb = window.XLSX.read(buf, { type: 'array', raw: isText });
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rawRows = window.XLSX.utils.sheet_to_json(sheet, { defval: '' });
    let rows = rowsToObjects(a, rawRows);
    if (typeof a.importTransform === 'function') {
      rows = await a.importTransform(rows);
    }
    return rows;
  }

  function validateRows(adapter, rows) {
    const issues = [];
    rows.forEach((r, i) => {
      adapter.requiredFields.forEach(f => {
        if (r[f] == null || String(r[f]).trim() === '') {
          issues.push(`Row ${i + 2}: ${f} is required — this row will be skipped`);
        }
      });
      if (r.__unresolvedCustomer) {
        issues.push(r.__customerTwice
          ? `Row ${i + 2}: more than one customer is called "${r.__unresolvedCustomer}" — a new site will be saved without a customer link; a site already there keeps its own.`
          : `Row ${i + 2}: customer "${r.__unresolvedCustomer}" not found — a new site will be saved without a customer link; a site already there keeps its own. Add the customer first or correct the spelling.`);
      }
      ['specMin', 'specMax'].forEach(f => {
        if (adapter === ADAPTERS.tests && r[f] != null && String(r[f]).trim() !== '' && isNaN(importNum(r[f]))) issues.push(`Row ${i + 2}: "${r[f]}" is not a limit the app can judge by — saved without it.`);
      });
    });
    return issues;
  }

  const keyText = (v) => String(v == null ? '' : v).trim().toLowerCase();
  // Returns { added, updated, skipped: ['Row 4: why'], failed: ['Row 5: why'] }. One row that fails doesn't stop the others.
  async function commitImport(key, rows) {
    const a = ADAPTERS[key];
    const out = { added: 0, updated: 0, skipped: [], failed: [] };
    if (!a) return out;
    const known = (await a.list()).slice();             // + the rows this import adds
    const ownId = new Set();                            // added by this import under an ID of its own in the sheet
    for (let i = 0; i < rows.length; i++) {
      const at = `Row ${i + 2}: `;
      try {
        // Strip transient validation flags before persisting.
        const clean = normaliseImported(rows[i]);
        const unlinked = !!clean.__unresolvedCustomer, noCustomer = !!clean.__noCustomer;
        delete clean.__unresolvedCustomer; delete clean.__customerTwice; delete clean.__noCustomer;
        const lacking = a.requiredFields.filter(f => keyText(clean[f]) === '');
        if (lacking.length) { out.skipped.push(at + lacking.join(' and ') + (lacking.length === 1 ? ' is' : ' are') + ' required'); continue; }
        let target = clean.id ? known.find(x => String(x.id) === String(clean.id)) : null;
        if (!target) {
          let same = known.filter(x => keyText(x[a.matchKey]) === keyText(clean[a.matchKey]) && !(clean.id && ownId.has(String(x.id))));
          // the second field decides when the sheet says it; a sheet without that column is matched on the name alone
          if (a.matchAlso && (clean[a.matchAlso] !== undefined || unlinked || noCustomer)) same = same.filter(x => keyText(x[a.matchAlso]) === keyText(clean[a.matchAlso]));
          if (same.length > 1) { out.skipped.push(at + `${same.length} records are called "${clean[a.matchKey]}", so it isn't clear which one this is. Add the ID from an export.`); continue; }
          target = same[0] || null;
        }
        const row = target ? Object.assign({}, target, clean, { id: target.id }) : Object.assign({}, clean, { id: clean.id || uid(a.uidPrefix) });
        const saved = await a.upsert(row);
        if (saved && saved.skipped) { out.skipped.push(at + saved.skipped); continue; }
        if (target) { out.updated++; known[known.indexOf(target)] = row; }
        else { out.added++; known.push(row); if (clean.id) ownId.add(String(row.id)); }
      } catch (e) {
        console.error('[Data Manager] row', i + 2, e);
        out.failed.push(at + ((e && e.message) || 'could not be saved'));
      }
    }
    return out;
  }

  // ── Window UI ────────────────────────────────────────────
  function buildWindow() {
    if (document.getElementById('window-data')) return;
    const win = document.createElement('div');
    win.className = 'window';
    win.id = 'window-data';
    win.innerHTML = `
      <div class="window-header">
        <button class="back-button" onclick="closeWindow('data')">←</button>
        <span class="window-title">Data Manager</span>
      </div>
      <div class="window-content" id="dataMgrContent"></div>
    `;
    document.body.appendChild(win);
  }

  async function renderHub() {
    const host = document.getElementById('dataMgrContent');
    if (!host) return;
    const rows = await Promise.all(Object.entries(ADAPTERS).map(async ([key, a]) => {
      const list = await a.list().catch(() => []);
      return { key, a, count: list.length };
    }));
    host.innerHTML = `
      <div class="hg-hero" style="background: linear-gradient(135deg, #1a3d9e 0%, #3AAEDB 100%);">
        <div>
          <h2 class="hg-hero-title">Data Manager</h2>
          <div class="hg-hero-sub">Bulk-import or export to Excel — for spreadsheet jockeys and migration day</div>
        </div>
        <div class="hg-hero-icon">📊</div>
      </div>

      <div class="hg-card">
        <div class="hg-section-title">How this works</div>
        <p style="margin: 0 0 8px; font-size: 13.5px; line-height:1.55;">
          <strong>Export</strong> downloads everything as an .xlsx file you can open in Excel, Numbers, or Google Sheets — handy for backups, audits, or bulk edits.
        </p>
        <p style="margin: 0 0 8px; font-size: 13.5px; line-height:1.55;">
          <strong>Import</strong> reads a spreadsheet and pushes each row into the matching local store. Rows are matched by their ID, or else by the <em>match key</em> for that entity (Name for customers, Name and Customer for sites, Name and Lot for inventory, Email for operators, Code for tests). Existing rows get updated; new rows are added with a fresh ID.
        </p>
        <p style="margin: 0; font-size: 13.5px; line-height:1.55;">
          <strong>Cloud sync flows automatically.</strong> Whatever you import here gets mirrored to Supabase via the existing sync layer, so other devices see it within a second.
        </p>
      </div>

      <div class="hg-card">
        <div class="hg-section-title">Pick an entity</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;">
          ${rows.map(({key, a, count}) => `
            <div class="hg-card" style="margin:0;padding:14px;border:1px solid var(--border,rgba(0,0,0,0.08));">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                <div style="font-size:24px;">${a.icon}</div>
                <div style="flex:1;">
                  <div style="font-weight:700;">${esc(a.label)}</div>
                  <div style="font-size:12px;opacity:0.7;">${esc(a.sub)}</div>
                </div>
              </div>
              <div style="font-size:13px;color:#6b7684;margin-bottom:10px;">${count} row${count===1?'':'s'} stored</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="hg-btn primary" onclick="hgDataExport('${key}')">⬇️ Export .xlsx</button>
                <label class="hg-btn ghost" style="cursor:pointer;">
                  ⬆️ Import…
                  <input type="file" accept=".xlsx,.xls,.csv" style="display:none;" onchange="hgDataImport('${key}', this.files[0]); this.value='';">
                </label>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div id="dataMgrPreview"></div>
    `;
  }

  // ── Public API ──────────────────────────────────────────
  window.openDataManager = async function () {
    buildWindow();
    if (typeof window.openWindow === 'function') {
      window.openWindow('data');
    }
    await renderHub();
  };

  window.hgDataExport = async function (key) {
    try {
      await exportEntity(key);
    } catch (e) {
      console.error(e);
      alert('Export failed: ' + (e.message || e));
    }
  };

  window.hgDataImport = async function (key, file) {
    if (!file) return;
    const a = ADAPTERS[key];
    if (!a) return;
    let rows;
    try {
      rows = await importEntity(key, file);
    } catch (e) {
      alert('Could not parse spreadsheet: ' + (e.message || e));
      return;
    }
    if (!rows || !rows.length) {
      alert('No rows found in that spreadsheet.');
      return;
    }
    const issues = validateRows(a, rows);
    const preview = document.getElementById('dataMgrPreview');
    if (!preview) return;
    const sample = rows.slice(0, 5);
    preview.innerHTML = `
      <div class="hg-card">
        <div class="hg-section-title">${esc(a.label)} import preview — ${rows.length} row${rows.length===1?'':'s'}</div>
        ${issues.length ? `
          <div style="background:rgba(220,53,69,0.1);color:#d32f2f;padding:10px;border-radius:8px;margin-bottom:10px;font-size:13px;">
            <strong>${issues.length} validation issue${issues.length===1?'':'s'}:</strong>
            <ul style="margin:6px 0 0 18px;">${issues.slice(0,8).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
            ${issues.length>8 ? `<div style="margin-top:4px;">…and ${issues.length-8} more</div>` : ''}
          </div>
        ` : ''}
        <div style="overflow-x:auto;border:1px solid var(--border,rgba(0,0,0,0.08));border-radius:8px;">
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <thead><tr style="background:#f7fbfd;">
              ${a.columns.map(c=>`<th style="text-align:left;padding:8px 10px;border-bottom:1px solid #eef3f7;">${esc(c[0])}</th>`).join('')}
            </tr></thead>
            <tbody>
              ${sample.map(r=>`<tr>${a.columns.map(c=>`<td style="padding:8px 10px;border-bottom:1px solid #eef3f7;">${esc(r[c[1]])}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
        ${rows.length > 5 ? `<div style="font-size:12px;opacity:0.6;margin-top:6px;">Showing first 5 rows of ${rows.length}</div>` : ''}
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="hg-btn primary" id="dataMgrCommit" onclick="hgDataCommit('${key}')">💾 Commit ${rows.length} row${rows.length===1?'':'s'}</button>
          <button class="hg-btn ghost" onclick="document.getElementById('dataMgrPreview').innerHTML='';">Cancel</button>
        </div>
      </div>
    `;
    // Stash rows on window for the commit handler.
    window.__hgPendingImport = { key, rows };
  };

  let committing = false;
  window.hgDataCommit = async function (key) {
    const pending = window.__hgPendingImport;
    if (committing || !pending || pending.key !== key) return;
    committing = true;
    window.__hgPendingImport = null;                    // a second tap has nothing left to commit
    const btn = document.getElementById('dataMgrCommit');
    if (btn) { btn.disabled = true; btn.textContent = 'Importing…'; }
    let done = null, error = null;
    try { done = await commitImport(pending.key, pending.rows); }
    catch (e) { console.error(e); error = e; }
    finally { committing = false; }
    const left = done ? done.failed.concat(done.skipped) : [];
    const ok = !!done && !done.failed.length;
    // Refresh hub counts (it draws an empty preview box: the summary goes in after it)
    try { await renderHub(); } catch (e) { console.error(e); }
    const preview = document.getElementById('dataMgrPreview');
    if (preview) preview.innerHTML = `
      <div class="hg-card" style="border-left:4px solid ${ok ? '#2bb673' : '#d32f2f'};">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="font-size:28px;">${ok ? '✅' : '⚠️'}</div>
          <div>
            <div style="font-weight:700;font-size:15px;">${!done ? 'Import failed' : ok ? 'Import complete' : 'Import finished with errors'}</div>
            <div style="font-size:13px;opacity:0.8;">${done
              ? `Added ${done.added} new row${done.added===1?'':'s'}, updated ${done.updated} existing${done.skipped.length ? `, skipped ${done.skipped.length}` : ''}${done.failed.length ? `, ${done.failed.length} could not be saved` : ''}.`
              : `Nothing was imported: ${esc((error && error.message) || error)}. Choose the file again to retry.`}</div>
            ${left.length ? `<ul style="margin:6px 0 0 18px;font-size:13px;">${left.slice(0,10).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>${left.length>10 ? `<div style="font-size:13px;">…and ${left.length-10} more</div>` : ''}` : ''}
          </div>
        </div>
      </div>
    `;
  };
})();
