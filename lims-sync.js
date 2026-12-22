/*
 * Hadron Group — LIMS ↔ Supabase cloud sync bridge
 *
 * Responsibilities
 *  - On profile load, pull all org-scoped LIMS data from Supabase and seed
 *    the local IndexedDB so this device has the same view as every other.
 *  - When LIMS makes a local change (DB.put / DB.del), mirror it to the
 *    matching Supabase table.
 *  - Subscribe to realtime changes on each table; when a remote change
 *    arrives, write it to local IndexedDB without re-firing the sync hook,
 *    then ask LIMS to re-render.
 *
 * Mapping
 *  Several LIMS stores have a typed counterpart in Supabase (with a real
 *  schema). Others get serialised whole into a `payload` jsonb column so we
 *  don't have to maintain N migrations per LIMS feature change.
 *
 *  LIMS store              Supabase table         Strategy
 *  ──────────────────────────────────────────────────────────────────
 *  clients                 customers              typed columns + payload
 *  samples                 samples                typed columns + payload
 *  results                 sample_results         typed columns + payload
 *  tests                   lims_tests             payload only
 *  profiles (test profs)   lims_test_profiles     payload only
 *  worksheets              lims_worksheets        payload only
 *  instruments             lims_instruments       payload only
 *  inventory               lims_inventory         payload only
 *  documents               lims_documents         payload only
 *  users / personnel       — (not synced for now; stays local)
 *  audit                   audit_log              insert only (sent by lims.js, DB.audit)
 *  settings / qcs          — (local only; per-device)
 */

(function () {
  'use strict';

  // Stores we sync. Anything not in this map stays local-only.
  const TABLE_MAP = {
    clients:     'customers',
    samples:     'samples',
    results:     'sample_results',
    tests:       'lims_tests',
    profiles:    'lims_test_profiles',
    worksheets:  'lims_worksheets',
    instruments: 'lims_instruments',
    inventory:   'lims_inventory',
    documents:    'lims_documents',
    competencies: 'lims_competencies',
    users:        'lims_personnel',     // lab staff (the LIMS "Personnel" view reads the 'users' store)
    calibrations: 'lims_calibrations',
    ncs:          'lims_ncs',
    quotes:       'lims_quotes'
  };

  // A result's value as it is written ("<0.001", ">2000"): the number and its "<" or ">" are kept apart on the row.
  function valueText(row) {
    if (row.value == null) return null;
    const q = row.qualifier === '<' || row.qualifier === '>' ? row.qualifier : '';
    // The figures as the analyst typed them (v193: "7.10" stays 7.10), when they are the same number as the value
    const typed = typeof row.text === 'string' ? row.text.trim() : '';
    if (typed && isFinite(Number(typed)) && Number(typed) === Number(row.value)) return q + typed;
    return q + String(row.value);
  }
  const FLAG_OUT = { ok: 'pass', fail: 'fail', none: null };
  // This install of the app (one id per browser, kept): the server refuses a change made on another device from a copy older than
  // its own (0029: payload._ver, the version this copy was made from, and payload.device). This phone's own changes in a row never
  // count against each other.
  let deviceIdCache = null;
  function deviceId() {
    if (deviceIdCache) return deviceIdCache;
    try { deviceIdCache = localStorage.getItem('hg_lims_device'); } catch (_) {}
    if (!deviceIdCache) {
      deviceIdCache = 'd-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
      try { localStorage.setItem('hg_lims_device', deviceIdCache); } catch (_) {}
    }
    return deviceIdCache;
  }
  const iso = (v) => (v && !isNaN(new Date(v))) ? v : null;   // a date column refuses the whole row for a text that isn't one

  // ── Mappers: local row → cloud row ──────────────────────
  // Every cloud row gets organisation_id stamped on it from the current profile.
  function mapOut(localStore, row, orgId) {
    // deleted_at: null — a write from this app means the record is live: it brings back a record marked
    // deleted (migration 0019). Older apps send no deleted_at, so their stale re-sends can't undo a delete.
    // (Needs the column, migration 0018.)
    const base = { id: row.id, organisation_id: orgId, payload: Object.assign({}, row, { device: deviceId() }), deleted_at: null };
    switch (localStore) {
      case 'clients':
        return Object.assign(base, {
          name:          row.name || row.client || 'Unknown',
          contact_name:  row.contact || row.contactName || null,
          contact_email: row.email || null,
          contact_phone: row.phone || null,
          address:       row.address || null,
          notes:         row.notes || null,
          // Preserve provenance so the ERP read-only contract survives even if a
          // push-guard is ever bypassed (mirrors mapIn).
          source:        row.source || 'app',
          external_id:   row.external_id || null,
        });
      case 'samples':
        return Object.assign(base, {
          customer_id:   row.clientId || null,
          site_id:       row.siteId || null,
          sample_no:     row.barcode || row.no || row.sampleNo || row.id,
          matrix:        row.matrix || row.type || null,
          sample_point:  row.point || row.location || null,
          profile_code:  row.profileId || null,
          sampled_by:    row.sampledBy || null,
          sampled_at:    iso(row.sampledAt || row.collectedAt),
          status:        row.status || 'received',
          notes:         row.notes || null,
        });
      case 'results':
        return Object.assign(base, {
          sample_id:     row.sampleId,
          test_code:     row.testId || row.code || null,
          test_name:     row.testName || null,
          value_text:    valueText(row),   // (as typed, "7.10", when it was: row.text)
          value_num:     (row.value != null && !isNaN(parseFloat(row.value))) ? parseFloat(row.value) : null,
          units:         row.unit || row.units || null,
          method:        row.method || null,
          sans241_class: row.sansClass || null,
          pass_fail:     (row.flag in FLAG_OUT) ? FLAG_OUT[row.flag] : (row.spec || row.passFail || null),
          status:        row.status || null,
          recorded_by:   row.analyst || row.by || row.recordedBy || null,
          recorded_at:   iso(row.entered || row.ts || row.recordedAt),
        });
      default:
        // payload-only stores
        return base;
    }
  }

  // ── Mappers: cloud row → local row ──────────────────────
  // We trust the payload jsonb for everything (LIMS schema is the source of
  // truth), and only fall back to typed columns when payload is absent.
  // The lists the LIMS views rely on (s.tests.length, w.qc.filter …). A row from the cloud without one, or with
  // something else in its place (any member can write a row), gets an empty list: one malformed row mustn't blank a
  // shared view for the whole company. A profile's tests are in testIds (the profile form) or tests (the catalogue),
  // and the views fall back from one to the other: whichever isn't a list goes.
  const LIST_FIELDS = { samples: ['tests', 'custody'], worksheets: ['samples', 'qc'], instruments: ['tests'], quotes: ['items'] };
  // Of those, the lists of records the views read fields of (c.event, q.status, it.profileId): a null or a bare value in one goes.
  const RECORD_LISTS = { samples: ['custody'], worksheets: ['qc'], quotes: ['items'] };
  function mapIn(localStore, cloudRow) {
    const obj = mapInRow(localStore, cloudRow);
    if (!obj || typeof obj !== 'object') return obj;
    // The version of the server's copy this record now is (0029): sent back with the next change made from it
    if (cloudRow && cloudRow.version != null && isFinite(Number(cloudRow.version))) obj._ver = Number(cloudRow.version); else delete obj._ver;
    (LIST_FIELDS[localStore] || []).forEach(f => { if (!Array.isArray(obj[f])) obj[f] = []; });
    (RECORD_LISTS[localStore] || []).forEach(f => { obj[f] = obj[f].filter(x => x && typeof x === 'object'); });
    if (localStore === 'profiles') ['testIds', 'tests'].forEach(f => { if (obj[f] != null && !Array.isArray(obj[f])) delete obj[f]; });
    return obj;
  }
  function mapInRow(localStore, cloudRow) {
    if (cloudRow && cloudRow.payload && typeof cloudRow.payload === 'object') {
      // The row's own id, not the payload's: a row inserted with another record's id in its payload (operators may insert
      // rows, not update them) mustn't replace that record on every phone.
      // A payload id that IS the row's id as a number (an imported record whose ID cell held a number: the id column is
      // text) stays as it is, so the record keeps its key on the phones that have it and isn't added a second time.
      const pid = cloudRow.payload.id;
      const obj = Object.assign({}, cloudRow.payload, { id: (typeof pid === 'number' && String(pid) === String(cloudRow.id)) ? pid : cloudRow.id });
      // Always trust the typed provenance columns over whatever is in payload,
      // so ERP-bridged clients stay flagged read-only locally.
      if (localStore === 'clients') {
        obj.source = cloudRow.source || obj.source || 'app';
        if (cloudRow.external_id) obj.external_id = cloudRow.external_id;
      }
      // A sample's or result's status is the status column's: that is what the server checks (0010, 0021, 0024) and, from 0028, copies
      // into the payload. A payload written with another status (by an older app, or any member's insert) mustn't make a result or a
      // sample look authorised or released here.
      if ((localStore === 'samples' || localStore === 'results') && cloudRow.status != null && cloudRow.status !== '') obj.status = cloudRow.status;
      return obj;
    }
    // Reconstruct minimally from typed cols.
    switch (localStore) {
      case 'clients':
        // NOTE: the LIMS client model uses `contact` (not contactName) everywhere
        // (lims.js render/form/COA). ERP customers arrive payload-less and hit this
        // branch, so contact_name MUST map to `contact` or the contact person is lost.
        return { id: cloudRow.id, name: cloudRow.name, contact: cloudRow.contact_name,
                 email: cloudRow.contact_email, phone: cloudRow.contact_phone,
                 address: cloudRow.address, notes: cloudRow.notes,
                 source: cloudRow.source || 'app', external_id: cloudRow.external_id || null };
      case 'samples':
        return { id: cloudRow.id, clientId: cloudRow.customer_id, siteId: cloudRow.site_id,
                 no: cloudRow.sample_no, barcode: cloudRow.sample_no, received: cloudRow.created_at, matrix: cloudRow.matrix, point: cloudRow.sample_point,
                 profileId: cloudRow.profile_code, sampledBy: cloudRow.sampled_by,
                 sampledAt: cloudRow.sampled_at, status: cloudRow.status, notes: cloudRow.notes,
                 custody: [] };
      case 'results': {
        const vt = cloudRow.value_text == null ? null : String(cloudRow.value_text).trim(), q = (!!vt && (vt.charAt(0) === '<' || vt.charAt(0) === '>')) ? vt.charAt(0) : '';
        const bare = q ? vt.slice(1).trim() : vt;
        return { id: cloudRow.id, sampleId: cloudRow.sample_id, testId: cloudRow.test_code,
                 testName: cloudRow.test_name, value: (bare && isFinite(bare)) ? Number(bare) : bare, qualifier: q, unit: cloudRow.units,
                 method: cloudRow.method, sansClass: cloudRow.sans241_class,
                 flag: cloudRow.pass_fail === 'pass' ? 'ok' : cloudRow.pass_fail === 'fail' ? 'fail' : 'none',
                 status: cloudRow.status, analyst: cloudRow.recorded_by, entered: cloudRow.recorded_at };
      }
      default:
        return { id: cloudRow.id };
    }
  }

  // The keys a record can have on this phone. The cloud's ids are text; a record imported from Excel before v170 with a
  // number as its ID is kept under that number (mapIn keeps it), so an all-digits id may be either.
  function localKeys(id) {
    const s = String(id);
    return /^\d+$/.test(s) && String(Number(s)) === s ? [s, Number(s)] : [id];
  }
  // A record just written here from the cloud: a copy under the id's other form (number vs text) is the same record (one
  // cloud row), left by an older version or written by another phone with the id as text. It goes: else it shows twice,
  // stale, for good (it is never sent: its id is on the server).
  async function dropTwin(store, keptId) {
    if (typeof window.HG_LIMS_DB.get !== 'function') return;
    for (const k of localKeys(keptId)) {
      if (k !== keptId && await window.HG_LIMS_DB.get(store, k)) await window.HG_LIMS_DB.delLocal(store, k);
    }
  }

  // ── State ───────────────────────────────────────────────
  const state = {
    serverIds: {},            // store -> Set of the ids the last pull got (unset: that pull failed)
    orgId: null,
    ready: false,
    paused: false,            // pause hook while applying remote changes
    subscriptions: []
  };

  function pause(fn) {
    state.paused = true;
    try { return fn(); } finally { state.paused = false; }
  }

  // The organisation local changes are sent for. Normally the loaded profile's (state.orgId). Signed
  // in but not yet confirmed by the server (auth-ui __hgOfflineSession: offline, or the server isn't
  // answering; no profile yet) it is the organisation this phone's data belongs to (hg-last-org): the
  // change is queued, stamped with it, and only ever sent for that same user and organisation (the
  // queue checks both).
  function changeOrg() {
    if (state.ready && state.orgId) return state.orgId;
    if (!window.__hgOfflineSession) return null;
    try { return localStorage.getItem('hg-last-org'); } catch (_) { return null; }
  }

  // Every change made on this phone, numbered: a pull doesn't overwrite a record changed here after its read went out. Such a change
  // may have been sent, and left the queue, before the read's answer came back: then neither queue check (before and after the read)
  // sees it, and the read's older copy would stand in for it here.
  let changeNo = 0;
  const changedAt = new Map();   // 'table:id' -> the number of its latest change here
  function noteChange(key) {
    changedAt.delete(key); changedAt.set(key, ++changeNo);
    if (changedAt.size > 2000) changedAt.delete(changedAt.keys().next().value);   // (the oldest: long before any read still out)
  }
  // The latest write of each record from here, 'store:id' -> a promise: true once the server has it, false while it waits in the queue
  // (offline, or refused: the queue says so). A screen says "sent" only once it is (whenSent).
  const sending = new Map();
  function whenSent(store, id) { return sending.get(store + ':' + id) || null; }

  // ── Hook called by lims.js on every local DB.put / DB.del ──
  function onLocalChange(op, store, payload) {
    if (state.paused) return;
    const cloudTable = TABLE_MAP[store];
    if (!cloudTable) return;
    noteChange(cloudTable + ':' + (op === 'del' ? payload : payload && payload.id));
    const orgId = changeOrg();
    if (!orgId) return;
    if (!window.HG_DB || !window.HG_DB[cloudTable]) return;

    if (op === 'put') {
      // One-way bridge: never push an ERP-owned client back to the cloud.
      if (store === 'clients' && payload && payload.source === 'erp') return;
      const cloudRow = mapOut(store, payload, orgId), key = cloudTable + ':' + cloudRow.id, mine = changedAt.get(key);
      // fire-and-forget — HG_DB queues offline writes itself. It answers with the server's row once the server has it, else with the
      // row it was given, which is then in the queue (or out of it, sent, when the server gave no row back).
      const sent = Promise.resolve(window.HG_DB[cloudTable].upsert(cloudRow)).then(function (back) {
        if (back && back !== cloudRow) {
          // The server's copy, as it keeps it: its version, and what it sets itself (who reviewed or authorised, and when). It stands in
          // for this phone's copy unless the record was changed here again meanwhile (that change goes up from this copy).
          if (back.id != null && String(back.id) === String(cloudRow.id) && back.organisation_id === orgId && !back.deleted_at
              && changedAt.get(key) === mine && state.orgId === orgId) {
            Promise.resolve(window.HG_LIMS_DB && window.HG_LIMS_DB.putLocal(store, mapIn(store, back)))
              .then(function () { try { window.limsRerender && window.limsRerender(); } catch (_) {} }, function () {});
          }
          return true;
        }
        try { return !!window.HG_DB._pendingKeys && !window.HG_DB._pendingKeys().has(key); } catch (_) { return false; }
      }, function () { return false; });
      sending.delete(store + ':' + cloudRow.id); sending.set(store + ':' + cloudRow.id, sent);
      if (sending.size > 200) sending.delete(sending.keys().next().value);
    } else if (op === 'del') {
      const id = payload;
      window.HG_DB[cloudTable].remove(id).catch(() => {});
    }
  }

  // Every row of a table for this organisation (all pages), or null when the read failed: then nobody
  // can tell what the server has. (An HG_DB without listAll: one read, where a failure looks empty.)
  async function fetchAll(cloudTable) {
    const api = window.HG_DB[cloudTable];
    if (typeof api.listAll === 'function') return api.listAll({ organisation_id: state.orgId });
    try { return await api.list({ organisation_id: state.orgId }); } catch (_) { return null; }
  }

  // ── Pull-down on session start ──────────────────────────
  async function pullAll(only) {   // only: the stores to pull (default all)
    if (!state.orgId || !window.HG_LIMS_DB || !window.HG_DB) return;
    const stores = only || Object.keys(TABLE_MAP);
    let pulled = 0, removed = 0, erpClients = 0;
    const byStore = {};
    // A record changed on this phone whose change hasn't reached the server yet (e.g. edited offline)
    // keeps its local copy: overwriting it with the server's older copy would lose the change. Checked
    // before each read (a change sent while the read is out may land after the server answered it)
    // and after it (a change made while the read was out), and a record changed here at all while the
    // read was out keeps its copy too (changedAt: sent and out of the queue already, it is in neither).
    const pendingNow = function () {
      try { return window.HG_DB._pendingKeys ? window.HG_DB._pendingKeys() : new Set(); } catch (_) { return new Set(); }
    };
    for (const store of stores) {
      const cloudTable = TABLE_MAP[store];
      try {
        const pending = pendingNow(), readFrom = changeNo;
        delete state.serverIds[store];
        const rows = await fetchAll(cloudTable);
        if (!rows) { console.warn('[HG_LIMS_SYNC] pull failed for', store); continue; }   // (and nothing is pushed for it: pushAllOnce)
        state.serverIds[store] = new Set(rows.map(function (r) { return r && r.id; }));
        if (!rows.length) continue;
        pendingNow().forEach(function (k) { pending.add(k); });
        await pause(async () => {
          for (const r of rows) {
            // Defence-in-depth: never write another org's row locally. RLS already
            // scopes the query server-side; this is a second line of tenant isolation.
            if (r.organisation_id && r.organisation_id !== state.orgId) {
              console.error('[HG_LIMS_SYNC] dropped cross-org row on pull', store, r.id);
              continue;
            }
            if (pending.has(cloudTable + ':' + r.id)) continue;   // local change still on its way up
            if ((changedAt.get(cloudTable + ':' + r.id) || 0) > readFrom) continue;   // changed here after the read went out: newer than it
            // Deleted on the server (a deletion mark, migration 0018): gone here too. Its id stays in
            // serverIds, so pushAllOnce never sends it back.
            if (r.deleted_at) {
              // a record imported with a number as its ID is kept under that number here (the row's id is its text)
              for (const k of localKeys(r.id)) {
                const had = typeof window.HG_LIMS_DB.get === 'function' ? await window.HG_LIMS_DB.get(store, k) : k === r.id;
                if (had) { await window.HG_LIMS_DB.delLocal(store, k); removed++; }
              }
              continue;
            }
            const local = mapIn(store, r);
            await window.HG_LIMS_DB.putLocal(store, local);
            await dropTwin(store, local.id);
            pulled++;
            byStore[store] = (byStore[store] || 0) + 1;
            if (store === 'clients' && local.source === 'erp') erpClients++;
          }
        });
      } catch (e) {
        console.warn('[HG_LIMS_SYNC] pull failed for', store, e);
      }
    }
    // Visibility: what actually came down, and how many clients are ERP-bridged.
    console.info('[HG_LIMS_SYNC] pull complete —', pulled, 'rows', byStore, '| deleted on the server:', removed, '| ERP customers:', erpClients);
    const erpLinked = !!(window.HG_PROFILE && window.HG_PROFILE.organisations
                         && window.HG_PROFILE.organisations.erp_tenant_id);
    if (erpLinked && erpClients === 0 && stores.indexOf('clients') !== -1) {
      console.warn('[HG_LIMS_SYNC] this Tenant is ERP-linked but 0 ERP customers were pulled — check the ERP→App push / erp-ingest.');
    }
    if (pulled > 0 || removed > 0) {
      // Trigger LIMS re-render so newly-pulled data shows up.
      try { window.limsRerender && window.limsRerender(); } catch (_) {}
    }
  }

  // ── Push-up: drain any local rows not yet on the server ──
  // Only rows the server doesn't have: the pull has just replaced the others with the server's copy, and a
  // change still on its way up is in the queue. (Until v154 every row was sent again on every start; an
  // operator or viewer may not update existing rows, so each one came back refused.)
  // What the server lets only an owner add (0029): tests, profiles, instruments, competencies; someone else's Personnel record; a
  // document that isn't a draft. An operator's phone doesn't send its copy of one: it would be refused at every start.
  const OWNER_ADDS = { tests: 1, profiles: 1, instruments: 1, competencies: 1 };
  function mayAdd(store, r) {
    const p = window.HG_PROFILE || {}, role = p.role || '';
    if (role === 'admin' || role === 'customer_admin') return true;
    if (OWNER_ADDS[store]) return false;
    if (store === 'users') return !!p.id && String(r.id) === String(p.id);
    if (store === 'documents') return (r.status || 'draft') === 'draft';
    return true;
  }
  async function pushAllOnce() {
    if (!state.orgId || !window.HG_LIMS_DB || !window.HG_DB) return;
    if (((window.HG_PROFILE && window.HG_PROFILE.role) || '') === 'viewer') return;   // viewers can't add records
    const stores = Object.keys(TABLE_MAP);
    let pushed = 0;
    for (const store of stores) {
      const cloudTable = TABLE_MAP[store];
      const onServer = state.serverIds[store];
      if (!onServer) continue;   // this store's pull failed: which rows are only on this phone is unknown
      try {
        const rows = await window.HG_LIMS_DB.all(store);
        for (const r of rows) {
          if (!r || onServer.has(String(r.id))) continue;   // the cloud's ids are text (a record imported with a number as its ID)
          // One-way bridge: ERP-owned clients are read-only here, never pushed up.
          if (store === 'clients' && r && r.source === 'erp') continue;
          if (!mayAdd(store, r)) continue;
          // Not in the pull's answer, but the queue runs alongside the pull: a row it is still sending, or that landed after the read, isn't
          // "only on this phone". Sent again it is an update, which an operator may not make: refused, and the pop-up says it wasn't saved.
          if (window.HG_DB._pendingKeys && window.HG_DB._pendingKeys().has(cloudTable + ':' + r.id)) continue;
          if (await window.HG_DB[cloudTable].get(String(r.id))) continue;
          const cloudRow = mapOut(store, r, state.orgId);
          window.HG_DB[cloudTable].upsert(cloudRow).catch(() => {});
          pushed++;
        }
      } catch (e) {
        console.warn('[HG_LIMS_SYNC] push failed for', store, e);
      }
    }
    if (pushed > 0) console.info('[HG_LIMS_SYNC] pushed', pushed, 'rows to cloud.');
  }

  // A lab result the server refused for good under migration 0021 (the sample already has a result for that test, or an
  // operator adding one already reviewed or authorised) can never be saved from here: this phone's copy goes, so it doesn't
  // stand in for the server's result on this phone or go up again at every start. The pop-up (auth-ui) says why.
  const LAB_KEPT = /^(This sample already has a result for that test|An operator can't add a result that is already)/;
  // A new result or sample the server takes only at its first step (0029: a result is saved, then reviewed and authorised; an operator
  // books a sample in): this phone's copy goes back to that step and is sent again.
  const LAB_FIRST_STEP = /^(A result is saved first|An operator books a sample in|A new sample can't be)/;
  // Any other lab change the server refused for good (42501: an authorised result or sample changed by a late write, 0024; an
  // operator's change or delete, 0010; a change made to a copy older than the server's, or to a rejected result, 0028): the record
  // is on the server as it was, and this phone shows that again. It isn't removed here: only 0021's refusals above are.
  const LAB_TABLES = /^(samples|sample_results|lims_\w+)$/;
  document.addEventListener('hg:sync:flushed', function (e) {
    const items = (e && e.detail && Array.isArray(e.detail.deadItems)) ? e.detail.deadItems : [];
    const ids = items.filter(function (it) { return it && it.table === 'sample_results' && it.code === '42501' && it.id && LAB_KEPT.test(String(it.reason || '')); })
      .map(function (it) { return it.id; });
    const firstStep = items.filter(function (it) { return it && it.code === '42501' && it.id && it.kind === 'upsert' && LAB_FIRST_STEP.test(String(it.reason || '')); });
    const again = Object.keys(TABLE_MAP).filter(function (store) {
      return LAB_TABLES.test(TABLE_MAP[store]) && items.some(function (it) { return it && it.table === TABLE_MAP[store] && it.code === '42501'; });
    });
    if (!again.length || !window.HG_LIMS_DB) return;
    (async function () {
      // Only when the server really has a result for that test (a live one, in this organisation, that isn't this one): else this phone
      // keeps its result, and says so (the pop-up).
      for (const id of ids) {
        let mine = null;
        try { mine = await window.HG_LIMS_DB.get('results', id); } catch (_) {}
        if (mine && !(await serverHasOther(mine))) continue;
        for (const k of localKeys(id)) { try { await window.HG_LIMS_DB.delLocal('results', k); } catch (_) {} }
      }
      for (const it of firstStep) {
        const store = it.table === 'sample_results' ? 'results' : it.table === 'samples' ? 'samples' : null;
        if (!store || typeof window.HG_LIMS_DB.put !== 'function') continue;
        let rec = null;
        try { rec = await window.HG_LIMS_DB.get(store, it.id); } catch (_) {}
        if (!rec) continue;
        if (store === 'results') {
          if (rec.status === 'entered' || rec.status === 'pending-review') continue;
          ['reviewer','reviewed','reviewerName','selfReviewed','authoriser','authorised','authoriserName','authoriserSig','selfAuthorised'].forEach(function (k) { delete rec[k]; });
          rec.status = 'entered';
        } else {
          if (rec.status === 'received') continue;
          rec.status = 'received';
        }
        try { await window.HG_LIMS_DB.put(store, rec); } catch (_) {}
      }
      // ...and the server's results again. 0021's check runs on every insert, an upsert of a result already on the server too: an
      // operator's Review or Authorise of one is refused in the same words. Such a result comes back as the server has it, and so
      // does the result standing in the way of a refused second one (the pop-up: "this phone now shows the result that is there").
      try { await pullAll(again); } catch (_) {}
      try { window.limsRerender && window.limsRerender(); } catch (_) {}
    })();
  });

  // Has the server a live result for this one's sample and test, other than this one? (unknown: false)
  async function serverHasOther(r) {
    const api = window.HG_DB && window.HG_DB.sample_results;
    if (!api || typeof api.listAll !== 'function' || !state.orgId || !r || r.sampleId == null) return false;
    let rows = null;
    try { rows = await api.listAll({ organisation_id: state.orgId, sample_id: String(r.sampleId), test_code: String(r.testId || '') }); } catch (_) {}
    return Array.isArray(rows) && rows.some(function (x) {
      return x && String(x.id) !== String(r.id) && !x.deleted_at && x.organisation_id === state.orgId && (x.status || '') !== 'rejected';
    });
  }

  // ── Realtime subscriptions ──────────────────────────────
  function tearDownSubscriptions() {
    state.subscriptions.forEach(unsub => { try { unsub(); } catch (_) {} });
    state.subscriptions = [];
  }

  function subscribeAll() {
    tearDownSubscriptions();
    if (!window.HG_DB) return;
    Object.entries(TABLE_MAP).forEach(([store, cloudTable]) => {
      const unsub = window.HG_DB[cloudTable].subscribe(async (payload) => {
        try {
          if (payload.eventType === 'DELETE') {
            // A row really deleted (a removal is a mark: it comes as a change). Only one of this organisation's: the event carries the
            // key, which for the LIMS tables includes the organisation (0029); for samples, results and clients it is the id alone, and
            // another organisation's record with the same id mustn't go from this phone.
            const old = payload.old || {}, id = old.id;
            if (id && old.organisation_id && old.organisation_id === state.orgId) for (const k of localKeys(id)) await pause(() => window.HG_LIMS_DB.delLocal(store, k));
          } else {
            const row = payload.new;
            if (!row) return;
            // Defence-in-depth: ignore a realtime row from another org.
            if (row.organisation_id && row.organisation_id !== state.orgId) {
              console.error('[HG_LIMS_SYNC] dropped cross-org realtime row', store, row.id);
              return;
            }
            let pending = new Set();
            try { pending = window.HG_DB._pendingKeys ? window.HG_DB._pendingKeys() : pending; } catch (_) {}
            if (row.deleted_at) {                       // deleted on the server (a deletion mark)
              if (pending.has(cloudTable + ':' + row.id)) return;   // this phone's change, still on its way up, brings it back
              for (const k of localKeys(row.id)) await pause(() => window.HG_LIMS_DB.delLocal(store, k));   // a number-keyed copy too
            } else {
              // This phone's change to it, still on its way up, is newer than the server's copy: it stays (if the server refuses it,
              // the table is read again, hg:sync:flushed)
              if (pending.has(cloudTable + ':' + row.id)) return;
              const local = mapIn(store, row);
              await pause(() => window.HG_LIMS_DB.putLocal(store, local));
              await dropTwin(store, local.id);
            }
          }
          // Rerender LIMS only if it's already open; otherwise it'll pick up
          // fresh data on next open.
          try { window.limsRerender && window.limsRerender(); } catch (_) {}
        } catch (e) {
          console.warn('[HG_LIMS_SYNC] realtime apply failed', e);
        }
      });
      state.subscriptions.push(unsub);
    });
  }

  // ── Boot ────────────────────────────────────────────────
  // Once per signed-in user and organisation: the profile is loaded again on every return to the app, and each start pulled every
  // lab record again and joined 14 channels again. Back after a while (10 minutes), the records are read again; the channels stay.
  let activeKey = null, activeRun = null, lastPull = 0;
  function activate() {
    const profile = window.HG_PROFILE;
    if (!profile || !profile.organisation_id) {
      console.info('[HG_LIMS_SYNC] no organisation_id on profile — sync paused.');
      return Promise.resolve();
    }
    const key = (profile.id || '') + '|' + profile.organisation_id;
    if (activeRun) return activeRun;
    if (key === activeKey && state.ready && state.orgId === profile.organisation_id) {
      if (Date.now() - lastPull < 600000) return Promise.resolve();
      activeRun = pullAll().then(function () { lastPull = Date.now(); }, function () {}).finally(function () { activeRun = null; });
      return activeRun;
    }
    activeRun = start(profile, key).finally(function () { activeRun = null; });
    return activeRun;
  }
  async function start(profile, key) {
    state.orgId = profile.organisation_id;
    state.ready = true;
    state.pulled = false;

    // Wait for the LIMS DB facade to be exposed by lims.js (defer-script timing).
    let waited = 0;
    while (!window.HG_LIMS_DB && waited < 30000) {
      await new Promise(r => setTimeout(r, 500));
      waited += 500;
    }
    if (!window.HG_LIMS_DB) {
      console.info('[HG_LIMS_SYNC] LIMS DB not ready; will sync when LIMS opens.');
      const watcher = setInterval(() => {
        if (window.HG_LIMS_DB) {
          clearInterval(watcher);
          activeKey = null;
          activate();
        }
      }, 2000);
      return;
    }

    // Eagerly open the IndexedDB connection. LIMS opens it lazily on first
    // limsOpen() — but cloud sync needs to read/write to it before LIMS
    // opens for the first time. open() is idempotent.
    try {
      await window.HG_LIMS_DB.open();
    } catch (e) {
      console.warn('[HG_LIMS_SYNC] failed to open LIMS IndexedDB', e);
      return;
    }

    await pullAll();
    lastPull = Date.now();
    state.pulled = true;   // (this session has the server's copy: the standard tests' update may run, lims.js SEED)
    activeKey = key;
    pushAllOnce();    // drain local-only rows up to the cloud
    subscribeAll();
    document.dispatchEvent(new CustomEvent('hg:lims:synced'));
  }

  function deactivate() {
    state.ready = false;
    state.orgId = null;
    state.pulled = false;
    activeKey = null;
    tearDownSubscriptions();
  }

  // Public API
  window.HG_LIMS_SYNC = {
    onLocalChange,
    activate,
    deactivate,
    pullAll,
    pushAllOnce,
    whenSent,
    valueText,
    deviceId,
    mapIn,
    state
  };

  // Wire to auth lifecycle. If profile is already loaded by the time we run
  // (race with auth-ui's event dispatch), kick off immediately.
  if (window.HG_PROFILE) activate();
  document.addEventListener('hg:profile:loaded', () => activate());
  document.addEventListener('hg:auth:changed', (e) => {
    if (!e.detail || !e.detail.session) deactivate();
  });
})();
