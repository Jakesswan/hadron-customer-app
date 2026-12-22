-- 0029: the lab's records follow the server's rules, not the phone's word (LIMS review, 22 December 2026).
--
--  1. A record refers only to its own organisation's records: a result to a sample, a sample to a customer and a site.
--     Before, any account that knew a sample's id could add a result to it from its own organisation, and that result
--     then stood in the way of the lab's own (0021's one result per test), unseen by the lab.
--     A sample number (its barcode) is used once in an organisation, by its live samples: two phones can't book the same one.
--  2. Each organisation's LIMS records have their own ids: lims_* tables are keyed on (organisation_id, id). The
--     standard tests (t-ph, …) and profiles have fixed ids, and only the first organisation to load them could save them.
--  3. A change made from an older copy of a record, on another device, is refused (version): two people changing the
--     same sample, worksheet or test no longer silently undo each other's changes. A phone's own changes in a row never
--     conflict with each other. The app sends the version of its copy (payload._ver) and its device (payload.device).
--  4. Results: entered → review → reviewed → authorised, one step at a time. A corrected value keeps who entered it and is
--     stamped with who changed it and when (amendedBy, amended: ISO/IEC 17025 7.5.2). Who reviewed and who authorised, and when,
--     are the signed-in account and the server's time. Self-review is allowed and recorded. An authorised result can't
--     change (nor its value, unit, limits or sign-off) until an owner reopens it; a removed authorised result can't come
--     back. A result arrives on the server entered (or for review), not already signed off.
--  5. Samples: authorised only when every requested test has a live authorised result on the server; released only by
--     issuing its certificate (hg_issue_certificate). What an authorised or released sample says can't change until an
--     owner reopens it; its custody log is only added to. An operator books a sample in, received or in progress.
--  6. Certificates are recorded (lab_certificates): number, revision, who issued it and when (the server's), what it
--     replaces, and what it printed. The server checks that every result printed is an authorised result it has, with
--     the same value. A certificate can't be changed or deleted.
--  7. The server writes the audit trail itself for every change to the lab's tables and customers (payload.src
--     'server'): who (the account), when (the server's clock), what changed (old and new), and why (the reason given).
--     The app's own entries stay, marked payload.src 'app'.
--  8. Lab records are no longer purged after 180 days (ISO/IEC 17025: the lab keeps its technical records for the period
--     it sets); a removed customer goes only once no lab sample refers to it. Deleting an account keeps the audit trail's
--     record of who did what.
--  9. Only owners add tests, profiles, instruments and competencies; an operator adds their own Personnel record only,
--     and draft documents only.
-- 10. Change times on every lab table (sample_results gets updated_at), for pulling only what changed.
-- 11. Results saved before v189 get their recorded_at from their entry time, so 0028's checks protect them too.
-- 12. The standard tests: cyanide's limit is 200 µg/L (0.2 mg/L); manganese's aesthetic limit is 100 µg/L (0.1 mg/L);
--     hardness, alkalinity, calcium and magnesium have no SANS 241:2015 limit; the four trihalomethanes are added with
--     their own limits (chloroform 300, bromoform 100, dibromochloromethane 100, bromodichloromethane 60 µg/L), and the
--     total THM is reported without one. Only where a lab hasn't changed the value itself. (SANS 241-1:2015, as tabled in
--     the City of Cape Town's drinking water quality report.)
-- 13. The laboratory's address, printed on its certificates (ISO/IEC 17025 7.8.2.1 b): organisations.lab_address, set by an
--     owner of the organisation under the app's Admin (orgs_update).
-- Refusals use 42501: the phone sets the change aside, says so, and loads the server's copy again (lims-sync.js).

alter table public.organisations add column if not exists lab_address text check (lab_address is null or length(lab_address) <= 300);

-- ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────
create or replace function public.hg_iso(t timestamptz default now())
returns text language sql stable set search_path = public
as $$ select to_char(t at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') $$;

-- The keys of j that are in keys (an object; {} for anything else).
create or replace function public.hg_pick(j jsonb, keys text[])
returns jsonb language sql immutable set search_path = public
as $$ select coalesce((select jsonb_object_agg(e.key, e.value) from jsonb_each(case when jsonb_typeof(j) = 'object' then j else '{}'::jsonb end) e
                        where e.key = any(keys)), '{}'::jsonb) $$;

-- Is b the start of a (two lists; anything else counts as an empty one)?
create or replace function public.hg_starts_with(a jsonb, b jsonb)
returns boolean language sql immutable set search_path = public
as $$
  with x as (select case when jsonb_typeof(a) = 'array' then a else '[]'::jsonb end as a,
                    case when jsonb_typeof(b) = 'array' then b else '[]'::jsonb end as b)
  select jsonb_array_length(x.a) >= jsonb_array_length(x.b)
     and not exists (select 1 from generate_series(0, jsonb_array_length(x.b) - 1) i where (x.a -> i) is distinct from (x.b -> i))
  from x
$$;

-- The signed-in person's name, as their profile has it.
create or replace function public.hg_my_name()
returns text language sql stable security definer set search_path = public
as $$ select nullif(btrim(full_name), '') from public.profiles where id = auth.uid() $$;

-- The requested tests of a sample (its payload's tests) that have no live authorised result in its organisation, by
-- name; null when every one has. A sample with no tests requested can't be authorised either.
create or replace function public.hg_sample_missing(p_org uuid, p_sample text, p_tests jsonb)
returns text language sql stable set search_path = public
as $$
  select case
    when jsonb_typeof(p_tests) is distinct from 'array' or jsonb_array_length(p_tests) = 0 then 'no tests are requested'
    else (select string_agg(coalesce((select t.payload ->> 'name' from public.lims_tests t where t.organisation_id = p_org and t.id = x.tid), x.tid), ', ' order by x.tid)
            from (select distinct jsonb_array_elements_text(p_tests) as tid) x
           where not exists (select 1 from public.sample_results r
                              where r.organisation_id = p_org and r.sample_id = p_sample and r.test_code = x.tid
                                and r.deleted_at is null and r.status = 'authorised'))
  end
$$;

-- An audit trail value: as it is, or (a long text, a document's body) its length and fingerprint.
create or replace function public.hg_audit_val(v jsonb)
returns jsonb language sql immutable set search_path = public
as $$ select case when v is null then null
                  when octet_length(v::text) > 2000 then jsonb_build_object('cut', true, 'chars', length(v::text), 'sha256', encode(sha256(convert_to(v::text, 'UTF8')), 'hex'))
                  else v end $$;

revoke execute on function public.hg_my_name() from public, anon;
grant execute on function public.hg_my_name() to authenticated, service_role;

-- ── 1. Records refer to their own organisation's records ─────────────────────────────────────────────────────────────
create unique index if not exists samples_org_id_key   on public.samples   (organisation_id, id);
create unique index if not exists customers_org_id_key on public.customers (organisation_id, id);
create unique index if not exists sites_org_id_key     on public.sites     (organisation_id, id);
alter table public.sample_results drop constraint if exists sample_results_sample_id_fkey,
  add constraint sample_results_sample_id_fkey foreign key (organisation_id, sample_id) references public.samples (organisation_id, id) on delete cascade;
alter table public.samples drop constraint if exists samples_customer_id_fkey,
  add constraint samples_customer_id_fkey foreign key (organisation_id, customer_id) references public.customers (organisation_id, id) on delete set null (customer_id);
alter table public.samples drop constraint if exists samples_site_id_fkey,
  add constraint samples_site_id_fkey foreign key (organisation_id, site_id) references public.sites (organisation_id, id) on delete set null (site_id);

create unique index if not exists samples_org_sample_no_key on public.samples (organisation_id, lower(sample_no))
  where deleted_at is null and sample_no is not null;

-- ── 2. Each organisation's LIMS records have their own ids ──────────────────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['lims_tests', 'lims_test_profiles', 'lims_worksheets', 'lims_instruments', 'lims_inventory', 'lims_documents',
                           'lims_competencies', 'lims_personnel', 'lims_calibrations', 'lims_ncs', 'lims_quotes'] loop
    execute format('alter table public.%I drop constraint if exists %I, add constraint %I primary key (organisation_id, id)', t, t || '_pkey', t || '_pkey');
  end loop;
end $$;

-- A delete is a mark (0019): of the record in the deleting organisation only (ids are that organisation's own now).
create or replace function public.hg_soft_delete()
returns trigger language plpgsql set search_path = ''
as $$
begin
  -- The housekeeping purge really deletes; so does a foreign-key cascade (pg_trigger_depth() > 1): marking
  -- would leave the rows of a deleted organisation behind.
  if coalesce(current_setting('hg.purging', true), '') = 'on' or pg_trigger_depth() > 1 then
    return old;
  end if;
  if to_jsonb(old) ? 'organisation_id' then
    execute format('update %I.%I set deleted_at = now() where id = $1 and organisation_id is not distinct from $2 and deleted_at is null',
                   tg_table_schema, tg_table_name) using old.id, old.organisation_id;
  else
    execute format('update %I.%I set deleted_at = now() where id = $1 and deleted_at is null',
                   tg_table_schema, tg_table_name) using old.id;
  end if;
  return null;                                     -- keep the row, marked: every phone learns of the delete
end
$$;

-- ── 11. Results from before v189: recorded_at from when they were entered (before the version and audit triggers) ──
update public.sample_results
   set recorded_at = (payload ->> 'entered')::timestamptz
 where recorded_at is null and payload ->> 'entered' ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}';

-- ── 10. Change times ─────────────────────────────────────────────────────────────────────────────────────────────────
alter table public.sample_results add column if not exists updated_at timestamptz not null default now();
create or replace function public.hg_touch()
returns trigger language plpgsql set search_path = public
as $$ begin new.updated_at := clock_timestamp(); return new; end $$;

-- ── 3. Versions: a change from an older copy, made on another device, is refused ────────────────────────────────────
create or replace function public.hg_lab_stamp()
returns trigger language plpgsql set search_path = public
as $$
declare
  base text;
  noun text := case tg_table_name when 'samples' then 'This sample' when 'sample_results' then 'This result'
                                  when 'lims_worksheets' then 'This worksheet' else 'This record' end;
  strip constant text[] := array['_ver', 'device'];
begin
  if tg_op = 'INSERT' then new.version := 1; return new; end if;
  -- Nothing changed (the same copy sent again): no new version, and the last change stays the last device's.
  if (to_jsonb(new) - array['updated_at', 'version', 'payload']) = (to_jsonb(old) - array['updated_at', 'version', 'payload'])
     and (case when jsonb_typeof(new.payload) = 'object' then new.payload - strip else new.payload end)
         is not distinct from (case when jsonb_typeof(old.payload) = 'object' then old.payload - strip else old.payload end) then
    new.version := old.version;
    new.payload := old.payload;
    return new;
  end if;
  if auth.uid() is not null and coalesce(current_setting('hg.lab_server', true), '') <> 'on'
     and not (old.deleted_at is null and new.deleted_at is not null)                 -- a removal needs no current copy (an owner's: RLS)
     and jsonb_typeof(new.payload) = 'object' then
    base := new.payload ->> '_ver';
    if base ~ '^[0-9]{1,18}$' and base::bigint <> old.version
       and (new.payload ->> 'device') is distinct from (case when jsonb_typeof(old.payload) = 'object' then old.payload ->> 'device' end) then
      raise exception '% was changed on another device after this device''s copy of it was made, so this change wasn''t saved.', noun
        using errcode = '42501', hint = 'This device now shows the record as it is. Make the change again if it is still needed.';
    end if;
  end if;
  new.version := old.version + 1;
  return new;
end
$$;

do $$
declare t text;
begin
  foreach t in array array['samples', 'sample_results', 'lims_tests', 'lims_test_profiles', 'lims_worksheets', 'lims_instruments',
                           'lims_inventory', 'lims_documents', 'lims_competencies', 'lims_personnel', 'lims_calibrations', 'lims_ncs', 'lims_quotes'] loop
    execute format('alter table public.%I add column if not exists version bigint not null default 1', t);
    execute format('drop trigger if exists hg_lab_stamp on public.%I', t);
    execute format('create trigger hg_lab_stamp before insert or update on public.%I for each row execute function public.hg_lab_stamp()', t);
    execute format('create index if not exists %I on public.%I (organisation_id, updated_at)', t || '_org_updated_idx', t);
    if t not in ('samples') then                                        -- (samples has trg_samples_touch)
      execute format('drop trigger if exists hg_touch on public.%I', t);
      execute format('create trigger hg_touch before insert or update on public.%I for each row execute function public.hg_touch()', t);
    end if;
  end loop;
end $$;

-- ── 4 and 5. Results and samples: the steps, the sign-off, and what can't change once signed off ──────────────────
create or replace function public.hg_lab_lock()
returns trigger language plpgsql set search_path = public
as $$
declare
  flow constant text[] := array['received', 'in-progress', 'under-review', 'authorised', 'released'];
  -- what an authorised result says
  res_cols constant text[] := array['sample_id', 'test_code', 'test_name', 'value_text', 'value_num', 'units', 'method', 'sans241_class', 'pass_fail', 'recorded_by', 'recorded_at'];
  res_keys constant text[] := array['value', 'qualifier', 'text', 'unit', 'method', 'methodVer', 'testId', 'testCode', 'testName', 'sampleId', 'specMin', 'specMax',
                                    'flag', 'micro', 'accredited', 'sansClass', 'instrumentId', 'instrument', 'lod', 'loq', 'mu', 'analyst', 'entered',
                                    'amendedBy', 'amended', 'amendments'];
  review_keys constant text[] := array['reviewer', 'reviewed', 'reviewerName', 'selfReviewed'];
  auth_keys constant text[] := array['authoriser', 'authorised', 'authoriserName', 'authoriserSig', 'selfAuthorised'];
  -- what an authorised or released sample says, and its certificate (the server's)
  sample_cols constant text[] := array['customer_id', 'site_id', 'sample_no', 'matrix', 'sample_point', 'profile_code', 'sampled_by', 'sampled_at'];
  sample_keys constant text[] := array['barcode', 'no', 'clientId', 'siteId', 'description', 'matrix', 'point', 'sampledAt', 'sampledBy', 'received', 'temp',
                                       'receipt', 'assess', 'tests', 'profileId'];
  cert_keys constant text[] := array['coa', 'coaDoc', 'released', 'releasedBy', 'releasedByName'];
  was_reopened text := coalesce(old.payload ->> 'reopened', '');
  now_reopened text := coalesce(new.payload ->> 'reopened', '');
  o jsonb := to_jsonb(old);
  n jsonb := to_jsonb(new);
  op jsonb := case when jsonb_typeof(old.payload) = 'object' then old.payload else '{}'::jsonb end;
  has_payload boolean := jsonb_typeof(new.payload) = 'object';
  ostat text;
  nstat text;
  k text;
  missing text;
  me text := auth.uid()::text;
  analyst text;
  value_changed boolean := false;
  iso text := public.hg_iso(now());
begin
  if auth.uid() is null or coalesce(current_setting('hg.lab_server', true), '') = 'on' then return new; end if;   -- server jobs; the server's own steps
  if new.deleted_at is not null then return new; end if;                                            -- removing (an owner's: RLS)
  ostat := coalesce(old.status, case when tg_table_name = 'samples' then 'received' else 'entered' end);
  nstat := coalesce(new.status, ostat);
  if old.deleted_at is not null then                                                                -- restoring a removed record: a change
    if tg_table_name = 'sample_results' and ostat = 'authorised' then
      raise exception 'This result was removed after it was authorised, so it can''t come back. Enter it again as a new result.' using errcode = '42501';
    elsif tg_table_name = 'samples' and ostat in ('authorised', 'released') then
      raise exception 'This sample was removed after it was %, so it can''t come back.', ostat using errcode = '42501';
    end if;
  end if;
  if now_reopened collate "C" < was_reopened collate "C" then                                      -- a copy from before a reopening
    if tg_table_name = 'sample_results' then
      raise exception 'This result was reopened or rejected after this device''s copy of it was made, so this change wasn''t saved.' using errcode = '42501';
    end if;
    raise exception 'This sample was reopened after this device''s copy of it was made, so this change wasn''t saved.' using errcode = '42501';
  end if;

  if tg_table_name = 'sample_results' then   -- (its own block: samples have no recorded_at, and naming it there fails)
    if old.recorded_at is not null and new.recorded_at is not null and new.recorded_at < old.recorded_at then   -- a copy from before a correction
      raise exception 'This result was changed after this device''s copy of it was made, so this change wasn''t saved.' using errcode = '42501';
    end if;
    if ostat = 'rejected' and nstat is distinct from 'rejected' then
      raise exception 'This result was rejected. Enter it again as a new result.' using errcode = '42501';
    end if;
    value_changed := (n -> 'value_text') is distinct from (o -> 'value_text') or (n -> 'units') is distinct from (o -> 'units');
    analyst := coalesce(op ->> 'analyst', old.recorded_by);
    -- Who entered the result stays (ISO/IEC 17025 7.5.2: an amendment keeps the original and says who changed it, and when):
    -- a changed value is stamped with the account that changed it and the server's time.
    new.recorded_by := old.recorded_by;
    if has_payload then
      new.payload := case when op ? 'analyst' then jsonb_set(new.payload, '{analyst}', op -> 'analyst') else new.payload - 'analyst' end;
      if value_changed then
        new.payload := new.payload || jsonb_build_object('amendedBy', me, 'amended', iso);
      else
        new.payload := (new.payload - array['amendedBy', 'amended']) || public.hg_pick(op, array['amendedBy', 'amended']);
      end if;
    end if;
    n := to_jsonb(new);
  end if;

  if now_reopened collate "C" > was_reopened collate "C" then                                      -- reopened on purpose (0026): back to work
    if tg_table_name = 'sample_results' then
      if nstat not in ('entered', 'pending', 'pending-review', 'rejected') then
        raise exception 'A reopened result goes back to entered, or is rejected: it can''t be % at once.', nstat using errcode = '42501';
      end if;
      if has_payload then new.payload := new.payload - review_keys - auth_keys; end if;
    else
      if nstat not in ('received', 'in-progress', 'under-review') then
        raise exception 'A reopened sample goes back to in progress: it can''t be % at once.', nstat using errcode = '42501';
      end if;
      if has_payload then new.payload := (new.payload - cert_keys) || public.hg_pick(op, cert_keys); end if;
    end if;
    return new;
  end if;

  if tg_table_name = 'sample_results' then
    if ostat = 'authorised' then
      if nstat is distinct from 'authorised' then
        raise exception 'This result is already authorised. An owner can reopen it to change it.' using errcode = '42501';
      end if;
      foreach k in array res_cols loop
        if (n -> k) is distinct from (o -> k) then
          raise exception 'This result is already authorised. An owner can reopen it to change it.' using errcode = '42501';
        end if;
      end loop;
      if has_payload then
        foreach k in array res_keys loop
          if (new.payload -> k) is distinct from (op -> k) then
            raise exception 'This result is already authorised. An owner can reopen it to change it.' using errcode = '42501';
          end if;
        end loop;
        new.payload := (new.payload - review_keys - auth_keys) || public.hg_pick(op, review_keys || auth_keys);   -- its sign-off as it was
      end if;
      return new;
    end if;
    if ostat is distinct from nstat and not (
         (ostat in ('entered', 'pending') and nstat in ('entered', 'pending', 'pending-review'))
      or (ostat = 'pending-review' and nstat in ('entered', 'reviewed'))
      or (ostat = 'reviewed' and nstat in ('entered', 'pending-review', 'authorised'))) then
      raise exception 'A result is entered, sent for review, reviewed and then authorised: it can''t go from % to %, so this change wasn''t saved.', ostat, nstat using errcode = '42501';
    end if;
    if value_changed and nstat in ('reviewed', 'authorised') then                                   -- a value that changes is reviewed again
      raise exception 'A result whose value changes is reviewed again: it can''t stay %.', nstat using errcode = '42501';
    end if;
    -- the sign-off is the server's: the signed-in account, now
    if has_payload then
      if nstat in ('entered', 'pending', 'pending-review') then
        new.payload := new.payload - review_keys - auth_keys;
      elsif nstat = 'reviewed' and ostat = 'reviewed' then
        new.payload := (new.payload - review_keys - auth_keys) || public.hg_pick(op, review_keys);
      elsif nstat = 'reviewed' then
        new.payload := (new.payload - review_keys - auth_keys) || jsonb_strip_nulls(jsonb_build_object(
          'reviewer', me, 'reviewed', iso, 'reviewerName', coalesce(public.hg_my_name(), new.payload ->> 'reviewerName'),
          'selfReviewed', case when me = analyst or me = (op ->> 'amendedBy') then true end));
      elsif nstat = 'authorised' then                                                                -- (from reviewed: the only way here)
        new.payload := (new.payload - review_keys - auth_keys) || public.hg_pick(op, review_keys) || jsonb_strip_nulls(jsonb_build_object(
          'authoriser', me, 'authorised', iso, 'authoriserName', coalesce(public.hg_my_name(), new.payload ->> 'authoriserName'),
          'authoriserSig', new.payload ->> 'authoriserSig', 'selfAuthorised', case when me = analyst or me = (op ->> 'amendedBy') then true end));
      end if;
    end if;
    return new;
  end if;

  -- samples
  if ostat in ('authorised', 'released')
     and coalesce(array_position(flow, nstat), 0) < array_position(flow, ostat)
     and nstat is distinct from 'reported' then
    raise exception 'This sample is already %. An owner can reopen it to change it.', ostat using errcode = '42501';
  end if;
  if nstat is distinct from ostat then
    if nstat in ('released', 'reported') and coalesce(current_setting('hg.issuing', true), '') <> 'on' then
      raise exception 'A sample is released by issuing its certificate (Issue and release), so this change wasn''t saved.' using errcode = '42501';
    end if;
    if nstat = 'authorised' then
      missing := public.hg_sample_missing(new.organisation_id, new.id, new.payload -> 'tests');
      if missing is not null then
        raise exception 'This sample can''t be authorised yet: no authorised result on the server for %.', missing using errcode = '42501';
      end if;
    end if;
  end if;
  if ostat in ('authorised', 'released') then
    foreach k in array sample_cols loop
      if (n -> k) is distinct from (o -> k) then
        raise exception 'This sample is %, so what it says can''t change. An owner can reopen it.', ostat using errcode = '42501';
      end if;
    end loop;
    if has_payload then
      foreach k in array sample_keys loop
        if (new.payload -> k) is distinct from (op -> k) then
          raise exception 'This sample is %, so what it says can''t change. An owner can reopen it.', ostat using errcode = '42501';
        end if;
      end loop;
      if not public.hg_starts_with(new.payload -> 'custody', op -> 'custody') then
        raise exception 'This sample is %: its custody log is only added to.', ostat using errcode = '42501';
      end if;
    end if;
  end if;
  if has_payload then new.payload := (new.payload - cert_keys) || public.hg_pick(op, cert_keys); end if;   -- its certificate is the server's
  return new;
end;
$$;

-- A new result: entered (or for review), its analyst the signed-in account; one live result per test in its organisation.
create or replace function public.hg_sample_result_insert_guard()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if public.current_app_role() = 'operator'
     and coalesce(new.status, 'entered') not in ('entered', 'pending', 'pending-review') then
    raise exception 'An operator can''t add a result that is already %.', new.status
      using errcode = '42501', hint = 'Results are reviewed and authorised by an owner.';
  end if;
  if auth.uid() is null then return new; end if;                                                    -- server jobs
  if not exists (select 1 from public.sample_results where id = new.id) then   -- (an upsert of a result on the server is a change: hg_lab_lock)
    if coalesce(new.status, 'entered') not in ('entered', 'pending', 'pending-review', 'rejected') then
      raise exception 'A result is saved first, then reviewed and authorised: one that arrives already % wasn''t saved.', new.status
        using errcode = '42501', hint = 'Save it again: it goes for review.';
    end if;
    new.recorded_by := auth.uid()::text;
    if jsonb_typeof(new.payload) = 'object' then
      new.payload := (new.payload - array['reviewer', 'reviewed', 'reviewerName', 'selfReviewed', 'authoriser', 'authorised', 'authoriserName', 'authoriserSig', 'selfAuthorised'])
                     || jsonb_build_object('analyst', auth.uid()::text);
    end if;
  end if;
  if coalesce(new.status, '') <> 'rejected' and new.deleted_at is null then
    perform pg_advisory_xact_lock(hashtextextended('hg_sample_result:' || new.organisation_id || '|' || new.sample_id || '|' || coalesce(new.test_code, ''), 0));
    if exists (
      select 1 from public.sample_results r
       where r.organisation_id = new.organisation_id
         and r.sample_id = new.sample_id
         and r.test_code is not distinct from new.test_code
         and r.id <> new.id
         and r.deleted_at is null
         and coalesce(r.status, '') <> 'rejected'
    ) then
      raise exception 'This sample already has a result for that test.'
        using errcode = '42501', hint = 'An owner can change or reject the result that is there.';
    end if;
  end if;
  return new;
end
$$;

-- A new sample: an operator books it in (received or in progress); nobody adds one already authorised or released.
create or replace function public.hg_sample_insert_guard()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if auth.uid() is null then return new; end if;                                                    -- server jobs
  if exists (select 1 from public.samples where id = new.id) then return new; end if;              -- (an upsert of one on the server: hg_lab_lock)
  if public.current_app_role() = 'operator' and coalesce(new.status, 'received') not in ('received', 'in-progress') then
    raise exception 'An operator books a sample in, and an owner moves it on: a new sample can''t be %.', new.status using errcode = '42501';
  end if;
  if new.status in ('authorised', 'released') then
    raise exception 'A new sample can''t be % yet: its results are entered and authorised first.', new.status using errcode = '42501';
  end if;
  if jsonb_typeof(new.payload) = 'object' then
    new.payload := new.payload - array['coa', 'coaDoc', 'released', 'releasedBy', 'releasedByName'];
  end if;
  return new;
end
$$;
drop trigger if exists hg_sample_insert_guard on public.samples;
create trigger hg_sample_insert_guard before insert on public.samples for each row execute function public.hg_sample_insert_guard();

-- ── 6. Certificates ──────────────────────────────────────────────────────────────────────────────────────────────────
create table if not exists public.lab_certificates (
  id              uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.organisations (id) on delete cascade,
  sample_id       text not null,
  coa_no          text not null,
  revision        integer not null default 0,
  replaces        text,
  reason          text,
  issued_at       timestamptz not null default now(),
  issued_by       uuid,
  issued_by_name  text,
  content         jsonb not null,
  content_sha256  text not null,
  created_at      timestamptz not null default now(),
  constraint lab_certificates_sample_fkey foreign key (organisation_id, sample_id) references public.samples (organisation_id, id) on delete cascade,
  constraint lab_certificates_no_key unique (organisation_id, coa_no)
);
create index if not exists lab_certificates_sample_idx on public.lab_certificates (organisation_id, sample_id);
alter table public.lab_certificates enable row level security;
drop policy if exists lab_certificates_select on public.lab_certificates;
create policy lab_certificates_select on public.lab_certificates for select using (organisation_id = (select public.current_org()));
revoke all on public.lab_certificates from anon, authenticated;   -- (read only: issued by hg_issue_certificate, never changed)
grant select on public.lab_certificates to authenticated;

-- Issue a sample's certificate and release the sample (an owner, online). p_content is what the certificate prints:
-- rows [{ resultId, testId, name, valueText, … }] and the rest. Returns { certificate, sample }.
create or replace function public.hg_issue_certificate(p_sample_id text, p_content jsonb)
returns jsonb language plpgsql security definer set search_path = public
as $$
declare
  me uuid := auth.uid();
  org uuid := public.current_org();
  s public.samples%rowtype;
  cert public.lab_certificates%rowtype;
  custody jsonb;
  missing text;
  bad text;
  rev integer;
  legacy integer;
  base text;
  coa text;
  prev text;
  iso text := public.hg_iso(now());
  who text := public.hg_my_name();
begin
  if me is null or org is null then raise exception 'Sign in to issue a certificate.' using errcode = '42501'; end if;
  if coalesce(public.current_app_role(), '') not in ('admin', 'customer_admin') then
    raise exception 'Only an owner can issue a certificate.' using errcode = '42501';
  end if;
  if jsonb_typeof(p_content) is distinct from 'object' or jsonb_typeof(p_content -> 'rows') is distinct from 'array' then
    raise exception 'The certificate has no results on it.' using errcode = '22023';
  end if;
  if octet_length(p_content::text) > 300000 then raise exception 'The certificate is too big to record.' using errcode = '22023'; end if;
  select * into s from public.samples where id = p_sample_id and organisation_id = org and deleted_at is null for update;
  if not found then raise exception 'This sample isn''t on the server yet.' using errcode = '42501'; end if;
  if s.status = 'released' then
    raise exception 'This sample is already released. Reprint its certificate, or reopen the sample to issue a new one.' using errcode = '42501';
  end if;
  if s.status is distinct from 'authorised' then
    raise exception 'This sample isn''t authorised yet (it is %).', coalesce(s.status, 'received') using errcode = '42501';
  end if;
  missing := public.hg_sample_missing(org, s.id, s.payload -> 'tests');
  if missing is not null then
    raise exception 'This sample can''t be released: no authorised result on the server for %.', missing using errcode = '42501';
  end if;
  -- every result printed is a live authorised result of this sample, with the value the server has
  select string_agg(coalesce(x ->> 'name', x ->> 'testId', '?'), ', ') into bad
    from jsonb_array_elements(p_content -> 'rows') x
   where not exists (select 1 from public.sample_results r
                      where r.id = x ->> 'resultId' and r.organisation_id = org and r.sample_id = s.id
                        and r.deleted_at is null and r.status = 'authorised' and r.value_text is not distinct from (x ->> 'valueText'));
  if bad is not null then
    raise exception 'The certificate doesn''t match the results on the server for %. Let this phone catch up, then try again.', bad using errcode = '42501';
  end if;
  select string_agg(t, ', ') into bad from jsonb_array_elements_text(s.payload -> 'tests') t
   where not exists (select 1 from jsonb_array_elements(p_content -> 'rows') x where x ->> 'testId' = t);
  if bad is not null then raise exception 'The certificate leaves out a requested test: %.', bad using errcode = '42501'; end if;
  -- its number: the sample's, then -R1, -R2… after each one before it (a release by the app before v193 is in the custody log only)
  custody := case when jsonb_typeof(s.payload -> 'custody') = 'array' then s.payload -> 'custody' else '[]'::jsonb end;
  select count(*) into rev from public.lab_certificates where organisation_id = org and sample_id = s.id;
  select count(*) into legacy from jsonb_array_elements(custody) c where jsonb_typeof(c) = 'object' and c ->> 'event' = 'COA Released' and not (c ? 'certId');
  rev := rev + legacy;
  base := coalesce(nullif(btrim(s.sample_no), ''), s.id) || '-COA';
  coa := base || case when rev > 0 then '-R' || rev else '' end;
  if exists (select 1 from public.lab_certificates where organisation_id = org and coa_no = coa) then coa := coa || '-' || s.id; end if;   -- (another sample with this number once)
  select c.coa_no into prev from public.lab_certificates c where c.organisation_id = org and c.sample_id = s.id order by c.issued_at desc, c.revision desc limit 1;
  if prev is null and rev > 0 then prev := case when rev = 1 then base else base || '-R' || (rev - 1) end; end if;
  insert into public.lab_certificates (organisation_id, sample_id, coa_no, revision, replaces, reason, issued_at, issued_by, issued_by_name, content, content_sha256)
  values (org, s.id, coa, rev, prev, case when rev > 0 then s.payload ->> 'reopenReason' end, now(), me, who, p_content,
          encode(sha256(convert_to(p_content::text, 'UTF8')), 'hex'))
  returning * into cert;
  perform set_config('hg.lab_server', 'on', true);
  perform set_config('hg.issuing', 'on', true);
  update public.samples
     set status = 'released',
         payload = coalesce(s.payload, '{}'::jsonb) || jsonb_build_object(
           'status', 'released', 'released', iso, 'releasedBy', me::text, 'releasedByName', who, 'device', 'server',
           'custody', custody || jsonb_build_array(jsonb_build_object('ts', iso, 'event', 'COA Released', 'by', me::text, 'certId', cert.id::text, 'coaNo', coa)),
           'coa', jsonb_strip_nulls(jsonb_build_object('id', cert.id, 'no', coa, 'rev', rev, 'replaces', prev, 'reason', cert.reason, 'issuedAt', iso,
                                                       'issuedBy', me::text, 'issuedByName', who, 'sha256', cert.content_sha256)),
           'coaDoc', p_content)
   where id = s.id and organisation_id = org
  returning * into s;
  perform set_config('hg.lab_server', '', true);
  perform set_config('hg.issuing', '', true);
  return jsonb_build_object('certificate', to_jsonb(cert) - 'content', 'sample', to_jsonb(s));
end
$$;
revoke execute on function public.hg_issue_certificate(text, jsonb) from public, anon;
revoke all on function public.hg_lab_lock() from public, anon, authenticated;
revoke all on function public.hg_lab_stamp() from public, anon, authenticated;
revoke all on function public.hg_touch() from public, anon, authenticated;
revoke all on function public.hg_sample_result_insert_guard() from public, anon, authenticated;
revoke all on function public.hg_sample_insert_guard() from public, anon, authenticated;
grant execute on function public.hg_issue_certificate(text, jsonb) to authenticated;

-- ── 7. The audit trail, written by the server ───────────────────────────────────────────────────────────────────────
alter table public.audit_log drop constraint if exists audit_log_user_id_fkey;   -- (a deleted account's entries keep who it was)

create or replace function public.hg_audit_stamp()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if exists (select 1 from public.audit_log where id = new.id) then return null; end if;
  if jsonb_typeof(new.payload) is distinct from 'object' then
    new.payload := case when new.payload is null then '{}'::jsonb else jsonb_build_object('value', new.payload) end;
  end if;
  if coalesce(current_setting('hg.audit_src', true), '') = 'server' then
    new.payload := new.payload || jsonb_build_object('src', 'server');
  else                                                                                              -- an app's own entry: a note
    if octet_length(new.payload::text) > 32768 then
      new.payload := jsonb_build_object('at', new.payload -> 'at', 'by', new.payload -> 'by', 'cut', true);
    end if;
    new.payload := new.payload || jsonb_build_object('src', 'app');
  end if;
  if auth.uid() is not null then new.user_id := auth.uid(); end if;
  new.created_at := now();
  return new;
end;
$$;

create or replace function public.hg_lab_audit()
returns trigger language plpgsql security definer set search_path = public
as $$
declare
  o jsonb;
  n jsonb;
  r jsonb;
  op jsonb;
  np jsonb;
  org uuid;
  cols jsonb := '{}'::jsonb;
  pl jsonb := '{}'::jsonb;
  k text;
  act text;
  why text;
begin
  if tg_op = 'DELETE' and pg_trigger_depth() > 1 then return null; end if;      -- an organisation's records going with it
  if tg_op <> 'INSERT' then o := to_jsonb(old); end if;
  if tg_op <> 'DELETE' then n := to_jsonb(new); end if;
  r := coalesce(n, o);
  org := nullif(r ->> 'organisation_id', '')::uuid;
  if org is null then return null; end if;
  if not exists (select 1 from public.organisations where id = org) then return null; end if;   -- (its organisation being deleted: its rows go too)
  op := case when jsonb_typeof(o -> 'payload') = 'object' then o -> 'payload' else '{}'::jsonb end;
  np := case when jsonb_typeof(n -> 'payload') = 'object' then n -> 'payload' else '{}'::jsonb end;
  if tg_op = 'UPDATE' then
    for k in select jsonb_object_keys(n) loop
      continue when k in ('payload', 'updated_at', 'version', 'created_at');
      if (n -> k) is distinct from (o -> k) then cols := cols || jsonb_build_object(k, jsonb_build_array(o -> k, n -> k)); end if;
    end loop;
    for k in select jsonb_object_keys(np) union select jsonb_object_keys(op) loop
      continue when k in ('_ver', 'device', 'status');
      if (np -> k) is distinct from (op -> k) then
        pl := pl || jsonb_build_object(k, jsonb_build_array(public.hg_audit_val(op -> k), public.hg_audit_val(np -> k)));
      end if;
    end loop;
    if cols = '{}'::jsonb and pl = '{}'::jsonb then return null; end if;          -- the same again: nothing to record
    act := case when o ->> 'deleted_at' is null and n ->> 'deleted_at' is not null then 'REMOVE'
                when o ->> 'deleted_at' is not null and n ->> 'deleted_at' is null then 'RESTORE'
                when (o ->> 'status') is distinct from (n ->> 'status') then 'STATUS'
                else 'UPDATE' end;
  else
    act := case when tg_op = 'INSERT' then 'CREATE' when coalesce(current_setting('hg.purging', true), '') = 'on' then 'PURGE' else 'DELETE' end;
    for k in select jsonb_object_keys(case when tg_op = 'INSERT' then np else op end) loop
      continue when k in ('_ver', 'device');
      pl := pl || jsonb_build_object(k, public.hg_audit_val((case when tg_op = 'INSERT' then np else op end) -> k));
    end loop;
  end if;
  why := coalesce(case when (np ->> 'changeReason') is distinct from (op ->> 'changeReason') then nullif(np ->> 'changeReason', '') end,
                  case when (np ->> 'reopenReason') is distinct from (op ->> 'reopenReason') then np ->> 'reopenReason' end,
                  case when (np ->> 'rejectReason') is distinct from (op ->> 'rejectReason') then np ->> 'rejectReason' end,
                  case when tg_table_name = 'lab_certificates' then n ->> 'reason' end);
  perform set_config('hg.audit_src', 'server', true);
  insert into public.audit_log (organisation_id, user_id, entity_table, entity_id, action, payload)
  values (org, auth.uid(), tg_table_name, r ->> 'id', act, jsonb_strip_nulls(jsonb_build_object(
    'by', public.hg_my_name(), 'role', public.current_app_role(),
    'db_role', coalesce(nullif(current_setting('role', true), 'none'), session_user),
    'status', case when tg_op = 'UPDATE' and (o ->> 'status') is distinct from (n ->> 'status') then jsonb_build_array(o -> 'status', n -> 'status') else r -> 'status' end,
    'columns', nullif(cols, '{}'::jsonb),
    'payload', nullif(pl, '{}'::jsonb),
    'reason', why,
    'version', r -> 'version',
    'coa_no', case when tg_table_name = 'lab_certificates' then r -> 'coa_no' end)));
  perform set_config('hg.audit_src', '', true);
  return null;
end
$$;

do $$
declare t text;
begin
  foreach t in array array['samples', 'sample_results', 'customers', 'lims_tests', 'lims_test_profiles', 'lims_worksheets', 'lims_instruments',
                           'lims_inventory', 'lims_documents', 'lims_competencies', 'lims_personnel', 'lims_calibrations', 'lims_ncs', 'lims_quotes',
                           'lab_certificates'] loop
    execute format('drop trigger if exists hg_lab_audit on public.%I', t);
    execute format('create trigger hg_lab_audit after insert or update or delete on public.%I for each row execute function public.hg_lab_audit()', t);
  end loop;
end $$;

revoke all on function public.hg_lab_audit() from public, anon, authenticated;
revoke all on function public.hg_audit_stamp() from public, anon, authenticated;

-- ── 8. Lab records are kept ──────────────────────────────────────────────────────────────────────────────────────────
create or replace function public.purge_deleted_records(retention interval default '180 days'::interval)
returns integer language plpgsql security definer set search_path = public
as $$
declare total integer := 0; n integer;
begin
  -- The lab's records (samples, results and the rest of the LIMS) are kept: the lab keeps its technical records for the
  -- period it sets (ISO/IEC 17025), so they aren't purged here (0029). Removed sites, incidents and customers go after the
  -- retention period; a customer only once no lab sample refers to it.
  perform set_config('hg.purging', 'on', true);
  delete from public.sites     where deleted_at is not null and deleted_at < now() - retention;
  get diagnostics n = row_count; total := total + n;
  delete from public.incidents where deleted_at is not null and deleted_at < now() - retention;
  get diagnostics n = row_count; total := total + n;
  delete from public.customers c
   where c.deleted_at is not null and c.deleted_at < now() - retention
     and not exists (select 1 from public.samples s where s.organisation_id = c.organisation_id and s.customer_id = c.id);
  get diagnostics n = row_count; total := total + n;
  perform set_config('hg.purging', '', true);
  return total;
end
$$;

-- ── 9. Master data: owners add it ───────────────────────────────────────────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['lims_tests', 'lims_test_profiles', 'lims_instruments', 'lims_competencies'] loop
    execute format('drop policy if exists %I on public.%I', t || '_insert', t);
    execute format($f$create policy %I on public.%I for insert with check (
      (select public.current_app_role()) = any (array['admin', 'customer_admin']) and organisation_id = (select public.current_org()))$f$, t || '_insert', t);
  end loop;
end $$;
drop policy if exists lims_personnel_insert on public.lims_personnel;
create policy lims_personnel_insert on public.lims_personnel for insert with check (
  organisation_id = (select public.current_org())
  and ((select public.current_app_role()) = any (array['admin', 'customer_admin'])
       or ((select public.current_app_role()) = 'operator' and id = (select auth.uid())::text)));
drop policy if exists lims_documents_insert on public.lims_documents;
create policy lims_documents_insert on public.lims_documents for insert with check (
  organisation_id = (select public.current_org())
  and ((select public.current_app_role()) = any (array['admin', 'customer_admin'])
       or ((select public.current_app_role()) = 'operator' and coalesce(payload ->> 'status', 'draft') = 'draft')));

-- ── 12. The standard tests (SANS 241-1:2015), where the lab hasn't changed them ────────────────────────────────────
update public.lims_tests set payload = payload || '{"specMax": 0.2}'::jsonb
 where id = 't-cn' and payload -> 'specMax' = '0.07'::jsonb and payload ->> 'unit' = 'mg/L';
update public.lims_tests set payload = payload || '{"specMax": 0.1}'::jsonb
 where id = 't-mn' and payload -> 'specMax' = '0.4'::jsonb and payload ->> 'sans241' = 'Aesthetic' and payload ->> 'unit' = 'mg/L';
update public.lims_tests set payload = payload || '{"specMax": null, "sans241": ""}'::jsonb
 where (id, payload -> 'specMax') in (('t-hard', '500'::jsonb), ('t-alk', '500'::jsonb), ('t-ca', '150'::jsonb), ('t-mg', '70'::jsonb))
   and payload ->> 'sans241' = 'Operational';
update public.lims_tests set payload = payload || '{"specMax": null, "sans241": ""}'::jsonb
 where id = 't-thm' and payload -> 'specMax' = '100'::jsonb and payload ->> 'sans241' = 'Chronic health';
insert into public.lims_tests (id, organisation_id, payload)
select x.id, t.organisation_id, x.payload
  from public.lims_tests t
 cross join (values
   ('t-tcm',  '{"id":"t-tcm","code":"CHCL3","name":"Chloroform","method":"APHA 6232-B (GC-ECD)","methodVer":"v1.0","unit":"µg/L","lod":1,"loq":5,"range":"0–500","tat":5,"specMin":0,"specMax":300,"category":"Disinfectant","accredited":false,"sans241":"Chronic health"}'::jsonb),
   ('t-tbm',  '{"id":"t-tbm","code":"CHBR3","name":"Bromoform","method":"APHA 6232-B (GC-ECD)","methodVer":"v1.0","unit":"µg/L","lod":1,"loq":5,"range":"0–500","tat":5,"specMin":0,"specMax":100,"category":"Disinfectant","accredited":false,"sans241":"Chronic health"}'::jsonb),
   ('t-dbcm', '{"id":"t-dbcm","code":"DBCM","name":"Dibromochloromethane","method":"APHA 6232-B (GC-ECD)","methodVer":"v1.0","unit":"µg/L","lod":1,"loq":5,"range":"0–500","tat":5,"specMin":0,"specMax":100,"category":"Disinfectant","accredited":false,"sans241":"Chronic health"}'::jsonb),
   ('t-bdcm', '{"id":"t-bdcm","code":"BDCM","name":"Bromodichloromethane","method":"APHA 6232-B (GC-ECD)","methodVer":"v1.0","unit":"µg/L","lod":1,"loq":5,"range":"0–500","tat":5,"specMin":0,"specMax":60,"category":"Disinfectant","accredited":false,"sans241":"Chronic health"}'::jsonb)
 ) as x(id, payload)
 where t.id = 't-thm' and t.deleted_at is null
on conflict (organisation_id, id) do nothing;
update public.lims_test_profiles
   set payload = jsonb_set(payload, '{tests}', '["t-fcl","t-mchla","t-thm","t-tcm","t-tbm","t-dbcm","t-bdcm"]'::jsonb)
 where id = 'p-sans241-disinf' and payload -> 'tests' = '["t-fcl","t-mchla","t-thm"]'::jsonb;
update public.lims_test_profiles
   set payload = jsonb_set(payload, '{tests}', '["t-ec","t-colif","t-hpc","t-somph","t-ph","t-cond","t-tds","t-turb","t-colour","t-fcl","t-mchla","t-thm","t-tcm","t-tbm","t-dbcm","t-bdcm","t-nh4","t-no3","t-no2","t-cl","t-so4","t-f","t-cn","t-hard","t-alk","t-al","t-sb","t-as","t-cd","t-cr","t-cu","t-fe","t-pb","t-mn","t-hg","t-ni","t-na","t-se","t-u","t-zn","t-toc"]'::jsonb)
 where id = 'p-sans241-full'
   and payload -> 'tests' = '["t-ec","t-colif","t-hpc","t-somph","t-ph","t-cond","t-tds","t-turb","t-colour","t-fcl","t-mchla","t-thm","t-nh4","t-no3","t-no2","t-cl","t-so4","t-f","t-cn","t-hard","t-alk","t-al","t-sb","t-as","t-cd","t-cr","t-cu","t-fe","t-pb","t-mn","t-hg","t-ni","t-na","t-se","t-u","t-zn","t-toc"]'::jsonb;
