-- 0030: LIMS review, part 2 (v194): operators' steps, records in use, who reads what, and the customer portal.
--
--  1. Indexes for 0029's links: a result to its sample, a sample to its customer and its site, within an organisation.
--  2. Operators (E4): an operator corrects their own result, or sends it for review, until it is reviewed. On an open
--     worksheet an operator adds samples, QC checks and reagent lots, and records the QC results. A QC check already
--     passed, failed or made void, a sample taken off, the rest of the worksheet, and closing it stay an owner's.
--  3. Records in use (F4): a test, instrument, reagent lot, customer or person the lab's records still refer to can't be
--     removed (the app retires it instead); an approved or retired document is kept.
--  4. Who reads what (F11): a person's Personnel record and competencies are read by owners and by that person; the rest
--     of the team gets names only (hg_team_names). The audit trail: owners read all of it; the others read the lab's
--     work (samples, results, worksheets, certificates) and their own entries.
--  5. The customer portal (I1): a customer's account is linked to the customer's record at a lab with a code the
--     customer's owner makes (hg_portal_code, 7 days) and the lab's owner enters (hg_portal_link). The linked account
--     then reads the certificates the lab issued for that customer (hg_portal_certificates, hg_portal_certificate), and
--     for Trends the results they printed (hg_portal_results), and nothing else of the lab's; either side can undo the
--     link (hg_portal_unlink, hg_portal_leave).
-- Refusals use 42501, as in 0029: the phone sets the change aside, says so, and loads the server's copy again.

-- ── 1. Indexes ───────────────────────────────────────────────────────────────────────────────────────────────────────
create index if not exists sample_results_org_sample_idx on public.sample_results (organisation_id, sample_id);
create index if not exists samples_org_customer_idx on public.samples (organisation_id, customer_id);
create index if not exists samples_org_site_idx on public.samples (organisation_id, site_id);

-- The signed-in person's e-mail, as their profile has it (lower case).
create or replace function public.hg_my_email()
returns text language sql stable security definer set search_path = public
as $$ select lower(nullif(btrim(email), '')) from public.profiles where id = auth.uid() $$;
revoke execute on function public.hg_my_email() from public, anon;
grant execute on function public.hg_my_email() to authenticated, service_role;

-- ── 2. Operators ─────────────────────────────────────────────────────────────────────────────────────────────────────
-- A result: an owner's, or its analyst's until it is reviewed (hg_lab_lock keeps the steps, who entered it and the amendment).
drop policy if exists sample_results_update on public.sample_results;
create policy sample_results_update on public.sample_results for update
using (organisation_id = (select public.current_org()) and (
  (select public.current_app_role()) = any (array['admin', 'customer_admin'])
  or ((select public.current_app_role()) = 'operator' and recorded_by = (select auth.uid())::text and deleted_at is null
      and coalesce(status, 'entered') in ('entered', 'pending', 'pending-review'))))
with check (organisation_id = (select public.current_org()) and (
  (select public.current_app_role()) = any (array['admin', 'customer_admin'])
  or ((select public.current_app_role()) = 'operator' and recorded_by = (select auth.uid())::text and deleted_at is null
      and coalesce(status, 'entered') in ('entered', 'pending', 'pending-review'))));

-- A worksheet: an owner's, or an operator's while it is open (what an operator may change: hg_ws_operator_guard).
drop policy if exists lims_worksheets_update on public.lims_worksheets;
create policy lims_worksheets_update on public.lims_worksheets for update
using (organisation_id = (select public.current_org()) and (
  (select public.current_app_role()) = any (array['admin', 'customer_admin'])
  or ((select public.current_app_role()) = 'operator' and deleted_at is null and coalesce(payload ->> 'status', 'open') = 'open')))
with check (organisation_id = (select public.current_org()) and (
  (select public.current_app_role()) = any (array['admin', 'customer_admin'])
  or ((select public.current_app_role()) = 'operator' and deleted_at is null and coalesce(payload ->> 'status', 'open') = 'open')));

create or replace function public.hg_ws_operator_guard()
returns trigger language plpgsql set search_path = public
as $$
declare
  free constant text[] := array['samples', 'qc', 'lots', '_ver', 'device'];
  op jsonb := case when jsonb_typeof(old.payload) = 'object' then old.payload else '{}'::jsonb end;
  np jsonb := case when jsonb_typeof(new.payload) = 'object' then new.payload else '{}'::jsonb end;
  old_samples jsonb := case when jsonb_typeof(op -> 'samples') = 'array' then op -> 'samples' else '[]'::jsonb end;
  new_samples jsonb := case when jsonb_typeof(np -> 'samples') = 'array' then np -> 'samples' else '[]'::jsonb end;
  old_qc jsonb := case when jsonb_typeof(op -> 'qc') = 'array' then op -> 'qc' else '[]'::jsonb end;
  new_qc jsonb := case when jsonb_typeof(np -> 'qc') = 'array' then np -> 'qc' else '[]'::jsonb end;
  q jsonb;
begin
  if auth.uid() is null or coalesce(public.current_app_role(), '') <> 'operator' then return new; end if;
  if (op - free) is distinct from (np - free) then
    raise exception 'An operator adds samples, QC checks and reagent lots to an open worksheet: the rest of it is an owner''s to change.'
      using errcode = '42501';
  end if;
  if exists (select 1 from jsonb_array_elements(old_samples) s where not exists (select 1 from jsonb_array_elements(new_samples) t where t = s)) then
    raise exception 'An operator can''t take a sample off a worksheet: an owner can.' using errcode = '42501';
  end if;
  for q in select value from jsonb_array_elements(old_qc) loop
    continue when jsonb_typeof(q) is distinct from 'object' or coalesce(q ->> 'id', '') = '';
    if not exists (select 1 from jsonb_array_elements(new_qc) n where jsonb_typeof(n) = 'object' and n ->> 'id' = q ->> 'id') then
      raise exception 'An operator can''t take a QC check off a worksheet: an owner can make it void, with a reason.' using errcode = '42501';
    end if;
    if (q ? 'void' or q ->> 'status' in ('pass', 'fail'))
       and not exists (select 1 from jsonb_array_elements(new_qc) n where n = q) then
      raise exception 'A QC check that has passed, failed or been made void is changed by an owner, with a reason.' using errcode = '42501';
    end if;
  end loop;
  return new;
end
$$;
revoke all on function public.hg_ws_operator_guard() from public, anon, authenticated;
drop trigger if exists hg_ws_operator_guard on public.lims_worksheets;
create trigger hg_ws_operator_guard before update on public.lims_worksheets for each row execute function public.hg_ws_operator_guard();

-- ── 3. Records in use ────────────────────────────────────────────────────────────────────────────────────────────────
create or replace function public.hg_in_use_guard()
returns trigger language plpgsql security definer set search_path = public
as $$
declare
  n integer := 0;
  what text;
begin
  if not (old.deleted_at is null and new.deleted_at is not null) then return new; end if;   -- only a removal
  if auth.uid() is null or coalesce(current_setting('hg.purging', true), '') = 'on' then return new; end if;   -- server jobs
  if tg_table_name = 'lims_tests' then
    select count(*) into n from public.samples s
     where s.organisation_id = old.organisation_id and s.deleted_at is null and jsonb_typeof(s.payload -> 'tests') = 'array' and (s.payload -> 'tests') ? old.id;
    what := 'sample';
    if n = 0 then
      select count(*) into n from public.sample_results r where r.organisation_id = old.organisation_id and r.deleted_at is null and r.test_code = old.id;
      what := 'result';
    end if;
    if n = 0 then
      select count(*) into n from public.lims_test_profiles p
       where p.organisation_id = old.organisation_id and p.deleted_at is null and jsonb_typeof(p.payload -> 'tests') = 'array' and (p.payload -> 'tests') ? old.id;
      what := 'profile';
    end if;
  elsif tg_table_name = 'lims_instruments' then
    select count(*) into n from public.sample_results r where r.organisation_id = old.organisation_id and r.deleted_at is null and r.payload ->> 'instrumentId' = old.id;
    what := 'result';
    if n = 0 then
      select count(*) into n from public.lims_calibrations c where c.organisation_id = old.organisation_id and c.deleted_at is null and c.payload ->> 'instrumentId' = old.id;
      what := 'calibration record';
    end if;
  elsif tg_table_name = 'lims_inventory' then
    select count(*) into n from public.lims_worksheets w
     where w.organisation_id = old.organisation_id and w.deleted_at is null and jsonb_typeof(w.payload -> 'lots') = 'array'
       and exists (select 1 from jsonb_array_elements(w.payload -> 'lots') l where l ->> 'id' = old.id);
    what := 'worksheet';
  elsif tg_table_name = 'customers' then
    select count(*) into n from public.samples s where s.organisation_id = old.organisation_id and s.deleted_at is null and s.customer_id = old.id;
    what := 'lab sample';
  elsif tg_table_name = 'lims_personnel' then
    select count(*) into n from public.lims_competencies c where c.organisation_id = old.organisation_id and c.deleted_at is null and c.payload ->> 'userId' = old.id;
    what := 'competency record';
    if n = 0 then
      select count(*) into n from public.sample_results r
       where r.organisation_id = old.organisation_id and r.deleted_at is null and (r.recorded_by = old.id or r.payload ->> 'analyst' = old.id);
      what := 'result';
    end if;
  elsif tg_table_name = 'lims_documents' then
    if coalesce(old.payload ->> 'status', 'draft') <> 'draft' then
      raise exception 'An approved or retired document is kept: retire it instead of removing it.' using errcode = '42501';
    end if;
  end if;
  if n > 0 then
    raise exception 'This is still used on % %, so it can''t be removed. Retire it instead.', n, what || case when n = 1 then '' else 's' end
      using errcode = '42501';
  end if;
  return new;
end
$$;
revoke all on function public.hg_in_use_guard() from public, anon, authenticated;
do $$
declare t text;
begin
  foreach t in array array['lims_tests', 'lims_instruments', 'lims_inventory', 'customers', 'lims_personnel', 'lims_documents'] loop
    execute format('drop trigger if exists hg_in_use_guard on public.%I', t);
    execute format('create trigger hg_in_use_guard before update on public.%I for each row execute function public.hg_in_use_guard()', t);
  end loop;
end $$;

-- ── 4. Who reads what ────────────────────────────────────────────────────────────────────────────────────────────────
drop policy if exists lims_personnel_select on public.lims_personnel;
create policy lims_personnel_select on public.lims_personnel for select using (
  organisation_id = (select public.current_org()) and (
    (select public.current_app_role()) = any (array['admin', 'customer_admin'])
    or id = (select auth.uid())::text
    or lower(payload ->> 'email') = (select public.hg_my_email())));

drop policy if exists lims_competencies_select on public.lims_competencies;
create policy lims_competencies_select on public.lims_competencies for select using (
  organisation_id = (select public.current_org()) and (
    (select public.current_app_role()) = any (array['admin', 'customer_admin'])
    or payload ->> 'userId' = (select auth.uid())::text
    or payload ->> 'userId' in (select p.id from public.lims_personnel p
                                 where p.organisation_id = (select public.current_org()) and lower(p.payload ->> 'email') = (select public.hg_my_email()))));

-- The team's names, for everyone in the organisation (who entered or signed a result, who sampled).
create or replace function public.hg_team_names()
returns jsonb language sql stable security definer set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'name', coalesce(nullif(btrim(p.payload ->> 'name'), ''), p.id),
                                               'active', coalesce(p.payload ->> 'active', 'true') not in ('false', '0'))
                            order by lower(coalesce(p.payload ->> 'name', p.id))), '[]'::jsonb)
    from public.lims_personnel p
   where p.organisation_id = public.current_org() and p.deleted_at is null
$$;
revoke execute on function public.hg_team_names() from public, anon;
grant execute on function public.hg_team_names() to authenticated;

drop policy if exists audit_log_select on public.audit_log;
create policy audit_log_select on public.audit_log for select using (
  organisation_id = (select public.current_org()) and (
    (select public.current_app_role()) = any (array['admin', 'customer_admin'])
    or user_id = (select auth.uid())
    or entity_table in ('samples', 'sample_results', 'lims_worksheets', 'lab_certificates')));

-- ── 5. The customer portal ───────────────────────────────────────────────────────────────────────────────────────────
alter table public.customers add column if not exists portal_org uuid references public.organisations (id) on delete set null;
create index if not exists customers_portal_org_idx on public.customers (portal_org) where portal_org is not null;

-- The link is made with the customer's code only (hg_portal_link), and undone by either side (hg_portal_unlink, hg_portal_leave).
create or replace function public.hg_portal_org_guard()
returns trigger language plpgsql set search_path = public
as $$
begin
  if new.portal_org is distinct from (case when tg_op = 'UPDATE' then old.portal_org end)
     and auth.uid() is not null and coalesce(current_setting('hg.portal_link', true), '') <> 'on' then
    raise exception 'A customer is linked to their own account with the code they give you, so this change wasn''t saved.' using errcode = '42501';
  end if;
  return new;
end
$$;
revoke all on function public.hg_portal_org_guard() from public, anon, authenticated;
drop trigger if exists hg_portal_org_guard on public.customers;
create trigger hg_portal_org_guard before insert or update on public.customers for each row execute function public.hg_portal_org_guard();

create table if not exists public.portal_link_codes (
  code            text primary key,
  organisation_id uuid not null references public.organisations (id) on delete cascade,
  created_by      uuid,
  created_at      timestamptz not null default now(),
  expires_at      timestamptz not null
);
create index if not exists portal_link_codes_org_idx on public.portal_link_codes (organisation_id);
alter table public.portal_link_codes enable row level security;
drop policy if exists portal_link_codes_select on public.portal_link_codes;
create policy portal_link_codes_select on public.portal_link_codes for select using (
  organisation_id = (select public.current_org()) and (select public.current_app_role()) = any (array['admin', 'customer_admin']));
revoke all on public.portal_link_codes from anon, authenticated;
grant select on public.portal_link_codes to authenticated;

-- A code for this account (an owner of it): the one there is, or a new one (p_new). Ten letters and digits, 7 days.
create or replace function public.hg_portal_code(p_new boolean default false)
returns jsonb language plpgsql security definer set search_path = public
as $$
declare
  org uuid := public.current_org();
  abc constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   -- 32: no 0/O, 1/I
  c public.portal_link_codes%rowtype;
  u bytea;
  v text;
  i integer;
begin
  if auth.uid() is null or org is null then raise exception 'Sign in first.' using errcode = '42501'; end if;
  if coalesce(public.current_app_role(), '') not in ('admin', 'customer_admin') then
    raise exception 'Only an owner of this account can link it to a lab.' using errcode = '42501';
  end if;
  delete from public.portal_link_codes where expires_at < now();
  if not coalesce(p_new, false) then
    select * into c from public.portal_link_codes where organisation_id = org order by created_at desc limit 1;
    if found then return jsonb_build_object('code', c.code, 'expires_at', c.expires_at); end if;
  end if;
  delete from public.portal_link_codes where organisation_id = org;
  loop
    u := uuid_send(gen_random_uuid());                               -- (random bytes; 6 and 8 carry the uuid's version)
    v := '';
    foreach i in array array[0, 1, 2, 3, 4, 5, 9, 10, 11, 12] loop
      v := v || substr(abc, 1 + (get_byte(u, i) % 32), 1);
    end loop;
    exit when not exists (select 1 from public.portal_link_codes where code = v);
  end loop;
  insert into public.portal_link_codes (code, organisation_id, created_by, expires_at) values (v, org, auth.uid(), now() + interval '7 days')
  returning * into c;
  return jsonb_build_object('code', c.code, 'expires_at', c.expires_at);
end
$$;

-- The lab's owner links one of the lab's customers to the account that made the code.
create or replace function public.hg_portal_link(p_customer_id text, p_code text)
returns jsonb language plpgsql security definer set search_path = public
as $$
declare
  org uuid := public.current_org();
  c public.portal_link_codes%rowtype;
  cust public.customers%rowtype;
  who text;
begin
  if auth.uid() is null or org is null then raise exception 'Sign in first.' using errcode = '42501'; end if;
  if coalesce(public.current_app_role(), '') not in ('admin', 'customer_admin') then
    raise exception 'Only an owner can link a customer to their account.' using errcode = '42501';
  end if;
  select * into cust from public.customers where id = p_customer_id and organisation_id = org and deleted_at is null for update;
  if not found then raise exception 'This customer isn''t on the server yet.' using errcode = '42501'; end if;
  select * into c from public.portal_link_codes
   where code = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')) and expires_at > now();
  if not found then raise exception 'That code isn''t right, or it has run out. Ask the customer for a new one.' using errcode = '22023'; end if;
  if c.organisation_id = org then raise exception 'That code is this account''s own.' using errcode = '22023'; end if;
  perform set_config('hg.portal_link', 'on', true);
  update public.customers set portal_org = c.organisation_id where id = cust.id and organisation_id = org;
  perform set_config('hg.portal_link', '', true);
  delete from public.portal_link_codes where code = c.code;
  select o.name into who from public.organisations o where o.id = c.organisation_id;
  return jsonb_build_object('customer', cust.id, 'organisation', who);
end
$$;

-- The lab's owner undoes a customer's link.
create or replace function public.hg_portal_unlink(p_customer_id text)
returns void language plpgsql security definer set search_path = public
as $$
declare org uuid := public.current_org();
begin
  if auth.uid() is null or org is null then raise exception 'Sign in first.' using errcode = '42501'; end if;
  if coalesce(public.current_app_role(), '') not in ('admin', 'customer_admin') then
    raise exception 'Only an owner can change a customer''s link.' using errcode = '42501';
  end if;
  perform set_config('hg.portal_link', 'on', true);
  update public.customers set portal_org = null where id = p_customer_id and organisation_id = org and portal_org is not null;
  perform set_config('hg.portal_link', '', true);
end
$$;

-- The labs this account is linked to (any member), and an owner's way to leave one.
create or replace function public.hg_portal_links()
returns jsonb language sql stable security definer set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object('lab', o.id, 'lab_name', o.name, 'customer', c.name) order by o.name, c.name), '[]'::jsonb)
    from public.customers c join public.organisations o on o.id = c.organisation_id
   where c.portal_org = public.current_org() and public.current_org() is not null and c.deleted_at is null
$$;

create or replace function public.hg_portal_leave(p_lab uuid)
returns void language plpgsql security definer set search_path = public
as $$
declare org uuid := public.current_org();
begin
  if auth.uid() is null or org is null then raise exception 'Sign in first.' using errcode = '42501'; end if;
  if coalesce(public.current_app_role(), '') not in ('admin', 'customer_admin') then
    raise exception 'Only an owner of this account can remove a lab''s link.' using errcode = '42501';
  end if;
  perform set_config('hg.portal_link', 'on', true);
  update public.customers set portal_org = null where organisation_id = p_lab and portal_org = org;
  perform set_config('hg.portal_link', '', true);
end
$$;

-- The certificates labs issued for this account's linked customer records, newest first, without what they printed.
create or replace function public.hg_portal_certificates()
returns jsonb language sql stable security definer set search_path = public
as $$
  select coalesce(jsonb_agg(x order by x ->> 'issued_at' desc), '[]'::jsonb) from (
    select jsonb_build_object('id', lc.id, 'coa_no', lc.coa_no, 'revision', lc.revision, 'replaces', lc.replaces, 'reason', lc.reason,
             'issued_at', lc.issued_at, 'issued_by_name', lc.issued_by_name, 'sha256', lc.content_sha256,
             'lab', o.name, 'customer', c.name, 'sample_no', s.sample_no, 'matrix', s.matrix,
             'description', lc.content -> 'sample' ->> 'description', 'barcode', lc.content -> 'sample' ->> 'barcode',
             'failed', case jsonb_typeof(lc.content -> 'failed') when 'number' then (lc.content ->> 'failed')::numeric
                                                                 when 'boolean' then case when (lc.content ->> 'failed')::boolean then 1 else 0 end else 0 end,
             'superseded', exists (select 1 from public.lab_certificates l2
                                    where l2.organisation_id = lc.organisation_id and l2.sample_id = lc.sample_id and l2.revision > lc.revision)) as x
      from public.customers c
      join public.samples s on s.organisation_id = c.organisation_id and s.customer_id = c.id and s.deleted_at is null
      join public.lab_certificates lc on lc.organisation_id = s.organisation_id and lc.sample_id = s.id
      join public.organisations o on o.id = c.organisation_id
     where public.current_org() is not null and c.portal_org = public.current_org() and c.deleted_at is null
     order by lc.issued_at desc
     limit 500) q
$$;

-- One of those certificates with what it printed (to make its PDF); null when it isn't this account's to read.
create or replace function public.hg_portal_certificate(p_id uuid)
returns jsonb language sql stable security definer set search_path = public
as $$
  select jsonb_build_object('id', lc.id, 'coa_no', lc.coa_no, 'revision', lc.revision, 'replaces', lc.replaces, 'reason', lc.reason,
           'issued_at', lc.issued_at, 'issued_by', lc.issued_by, 'issued_by_name', lc.issued_by_name, 'sha256', lc.content_sha256,
           'lab', o.name, 'content', lc.content)
    from public.lab_certificates lc
    join public.samples s on s.organisation_id = lc.organisation_id and s.id = lc.sample_id and s.deleted_at is null
    join public.customers c on c.organisation_id = s.organisation_id and c.id = s.customer_id and c.deleted_at is null
    join public.organisations o on o.id = lc.organisation_id
   where lc.id = p_id and public.current_org() is not null and c.portal_org = public.current_org()
$$;

-- The results those certificates printed, for Trends: one row per result on each sample's latest certificate (p_since: issued
-- from then on), newest first.
create or replace function public.hg_portal_results(p_since timestamptz default null)
returns jsonb language sql stable security definer set search_path = public
as $$
  select coalesce(jsonb_agg(r order by r ->> 'issued_at' desc), '[]'::jsonb) from (
    select jsonb_build_object('certificate', lc.id, 'coa_no', lc.coa_no, 'issued_at', lc.issued_at, 'lab', o.name, 'customer', c.name,
             'sample_no', s.sample_no, 'barcode', lc.content -> 'sample' ->> 'barcode', 'description', lc.content -> 'sample' ->> 'description',
             'point', lc.content -> 'sample' ->> 'point', 'sampled_at', coalesce(lc.content -> 'sample' ->> 'sampledAt', s.sampled_at::text),
             'test_id', x ->> 'testId', 'code', x ->> 'code', 'name', x ->> 'name', 'value_text', x ->> 'valueText', 'unit', x ->> 'unit',
             'min', x -> 'min', 'max', x -> 'max', 'flag', x ->> 'flag') as r
      from public.customers c
      join public.samples s on s.organisation_id = c.organisation_id and s.customer_id = c.id and s.deleted_at is null
      join public.lab_certificates lc on lc.organisation_id = s.organisation_id and lc.sample_id = s.id
      join public.organisations o on o.id = c.organisation_id
      cross join lateral jsonb_array_elements(case when jsonb_typeof(lc.content -> 'rows') = 'array' then lc.content -> 'rows' else '[]'::jsonb end) x
     where public.current_org() is not null and c.portal_org = public.current_org() and c.deleted_at is null
       and not exists (select 1 from public.lab_certificates l2
                        where l2.organisation_id = lc.organisation_id and l2.sample_id = lc.sample_id and l2.revision > lc.revision)
       and (p_since is null or lc.issued_at >= p_since)
     order by lc.issued_at desc
     limit 5000) q
$$;

revoke execute on function public.hg_portal_results(timestamptz) from public, anon;
grant execute on function public.hg_portal_results(timestamptz) to authenticated;
revoke execute on function public.hg_portal_code(boolean) from public, anon;
revoke execute on function public.hg_portal_link(text, text) from public, anon;
revoke execute on function public.hg_portal_unlink(text) from public, anon;
revoke execute on function public.hg_portal_links() from public, anon;
revoke execute on function public.hg_portal_leave(uuid) from public, anon;
revoke execute on function public.hg_portal_certificates() from public, anon;
revoke execute on function public.hg_portal_certificate(uuid) from public, anon;
grant execute on function public.hg_portal_code(boolean) to authenticated;
grant execute on function public.hg_portal_link(text, text) to authenticated;
grant execute on function public.hg_portal_unlink(text) to authenticated;
grant execute on function public.hg_portal_links() to authenticated;
grant execute on function public.hg_portal_leave(uuid) to authenticated;
grant execute on function public.hg_portal_certificates() to authenticated;
grant execute on function public.hg_portal_certificate(uuid) to authenticated;
