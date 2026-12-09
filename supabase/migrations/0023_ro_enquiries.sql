-- 0023_ro_enquiries.sql — Order an RO plant: the RO enquiry questionnaire (ro-enquiry.js). Drafted 2026-12-09; approved by Jaco and applied to
-- prod flttrqcstzprtxcdvexx 2026-12-09 (as 0023_ro_enquiries, then 0023_ro_enquiries_search_path: the security advisor
-- asked for a fixed search_path on four functions; this file has both). Before the app version that uses it.
--
-- A customer's enquiry is written into their own organisation (tenant isolation as everywhere: organisation_id =
-- current_org()). Two server paths, and only these, cross organisations:
--   * ro_enquiries_deliver: copies a customer's new enquiry into Hadron's organisation (id 'in-<id>'), with the sender's
--     company, name and login e-mail (from auth.users: a profile's e-mail is editable), and an optional push;
--   * ro_enquiries_echo_status: copies Hadron's status, and only the status, back to the customer's row. Hadron's
--     internal notes never leave Hadron.
--
-- Rules (each one closes a hole a review found):
--   * Hadron is its organisation id (ro_enquiries_hadron_org(), as lims.js pins it), NEVER organisations.type: any
--     organisation's admin can set their own type to 'hadron' (policy orgs_update, 0001).
--   * The app never sets ref, summary, status, source_*, submitted_by_*, hadron_notes: the server fills or keeps them.
--   * Sent content is write-once. A resend of the same answers (a reply lost on a bad connection) is a no-op; other
--     answers under a sent id are refused ("already sent as RO-…"), and the app offers a new enquiry.
--   * Only Hadron's owners (admin, customer_admin of Hadron's organisation) move a status or write notes; only an
--     organisation's owners hide (soft-delete) an enquiry. Nothing is ever deleted through the API.
--   * One enquiry per request; 25 per person and 50 per organisation in 24 hours (Hadron's copies never count), checked
--     under a per-organisation advisory lock BEFORE a reference number is taken.
--   * Payload: an object with an answers object, at most 64 KB outside the attachments, at most 3 photos (JPEG, PNG,
--     WebP) or PDFs per attachment question, 6 MB in all.
--   * Lists read the server-built summary, never the payload.
--   * References RO-YYMM-NNNN come from a sequence and keep every digit (past 9 999 they grow). Gaps mean nothing.
--   * A push carries nothing a customer typed ("New RO enquiry — RO-…"), at most 10 per 10 minutes, and only once the
--     two Vault secrets exist (hadron_notify_bearer, hadron_notify_key). Without them enquiries still arrive in the app.
--
-- Internal writes (the copy to Hadron, the status echo) are told apart by pg_trigger_depth() > 1: a request from the
-- API runs its triggers at depth 1; only these triggers' own writes run deeper. Nothing a client sends can change that.
--
-- Rollback (Jaco's OK; deletes every enquiry):
--   drop table public.ro_enquiries cascade; drop sequence public.ro_enquiry_seq;
--   drop function public.ro_enquiries_before_insert(), public.ro_enquiries_guard(), public.ro_enquiries_deliver(),
--     public.ro_enquiries_echo_status(), public.ro_enquiries_summary(jsonb), public.ro_enquiries_check_payload(jsonb),
--     public.ro_enquiries_hadron_org();

begin;

-- ------------------------------------------------------------------------------------------------------------------
-- Hadron's organisation, by id
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.ro_enquiries_hadron_org()
returns uuid language sql immutable set search_path = public
as $$ select 'e955af0c-cbbf-4696-a2b9-5cde4f882892'::uuid $$;

-- ------------------------------------------------------------------------------------------------------------------
-- The table
-- ------------------------------------------------------------------------------------------------------------------
create sequence if not exists public.ro_enquiry_seq;

create table if not exists public.ro_enquiries (
  id                 text primary key,
  organisation_id    uuid not null default current_org() references public.organisations (id) on delete cascade,
  user_id            uuid default auth.uid(),
  ref                text,
  status             text not null default 'submitted'
                     check (status in ('submitted', 'reviewing', 'quoted', 'won', 'lost', 'closed', 'withdrawn')),
  payload            jsonb not null,
  summary            jsonb not null default '{}'::jsonb,
  -- Hadron's copy only: where it came from (no foreign key: the copy outlives the sender's organisation)
  source_enquiry_id  text,
  source_org_id      uuid,
  source_org_name    text,
  submitted_by_name  text,
  submitted_by_email text,
  hadron_notes       text check (hadron_notes is null or length(hadron_notes) <= 4000),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  deleted_at         timestamptz
);

create index if not exists ro_enquiries_org_created on public.ro_enquiries (organisation_id, created_at desc);
create index if not exists ro_enquiries_user_created on public.ro_enquiries (user_id, created_at desc);
create unique index if not exists ro_enquiries_source on public.ro_enquiries (source_enquiry_id) where source_enquiry_id is not null;

alter table public.ro_enquiries enable row level security;
revoke all on public.ro_enquiries from anon;
revoke truncate, references, trigger on public.ro_enquiries from authenticated;
revoke all on sequence public.ro_enquiry_seq from public, anon, authenticated;

-- ------------------------------------------------------------------------------------------------------------------
-- RLS: purely organisation-scoped. No delete policy (an owner hides an enquiry with deleted_at).
-- ------------------------------------------------------------------------------------------------------------------
drop policy if exists ro_enquiries_select on public.ro_enquiries;
create policy ro_enquiries_select on public.ro_enquiries for select
  using (organisation_id = current_org());

drop policy if exists ro_enquiries_insert on public.ro_enquiries;
create policy ro_enquiries_insert on public.ro_enquiries for insert
  with check (current_app_role() = any (array['admin', 'customer_admin', 'operator'])
              and organisation_id = current_org()
              and user_id = auth.uid()
              and source_enquiry_id is null
              and status = 'submitted');

-- Owners, or the sender (whose only allowed update is a no-op resend: ro_enquiries_guard).
drop policy if exists ro_enquiries_update on public.ro_enquiries;
create policy ro_enquiries_update on public.ro_enquiries for update
  using (organisation_id = current_org()
         and (current_app_role() = any (array['admin', 'customer_admin']) or user_id = auth.uid()))
  with check (organisation_id = current_org());

-- ------------------------------------------------------------------------------------------------------------------
-- The payload's shape and size
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.ro_enquiries_check_payload(p jsonb)
returns void language plpgsql immutable set search_path = public
as $$
declare
  k text;
  f jsonb;
  x jsonb;
begin
  if p is null or jsonb_typeof(p) <> 'object' then
    raise exception 'RO enquiry: the payload must be an object' using errcode = '22023';
  end if;
  if jsonb_typeof(p -> 'answers') is distinct from 'object' then
    raise exception 'RO enquiry: the payload has no answers' using errcode = '22023';
  end if;
  if octet_length((p - 'files')::text) > 65536 then
    raise exception 'RO enquiry: the answers are too long (64 KB at most)' using errcode = '22023';
  end if;
  if octet_length(p::text) > 6 * 1024 * 1024 then
    raise exception 'RO enquiry: the attachments are too large (6 MB at most in all)' using errcode = '22023';
  end if;
  f := p -> 'files';
  if f is null or f = 'null'::jsonb then return; end if;
  if jsonb_typeof(f) <> 'object' then
    raise exception 'RO enquiry: files must be an object' using errcode = '22023';
  end if;
  for k in select jsonb_object_keys(f) loop
    if k not in ('a_files', 'p_photos') then
      raise exception 'RO enquiry: unknown attachment question %', left(k, 40) using errcode = '22023';
    end if;
    if jsonb_typeof(f -> k) <> 'array' or jsonb_array_length(f -> k) > 3 then
      raise exception 'RO enquiry: at most 3 attachments per question' using errcode = '22023';
    end if;
    for x in select jsonb_array_elements(f -> k) loop
      if jsonb_typeof(x) <> 'object' or jsonb_typeof(x -> 'data') is distinct from 'string'
         or (x ->> 'data') !~ '^data:(image/(jpeg|png|webp)|application/pdf);base64,' then
        raise exception 'RO enquiry: attachments must be photos (JPEG, PNG, WebP) or PDFs' using errcode = '22023';
      end if;
    end loop;
  end loop;
end
$$;

-- ------------------------------------------------------------------------------------------------------------------
-- The short summary the lists show (built here, from the answers: never what a client says it is)
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.ro_enquiries_summary(p jsonb)
returns jsonb language sql immutable set search_path = public
as $$
  with a as (
    select case when jsonb_typeof(p -> 'answers') = 'object' then p -> 'answers' else '{}'::jsonb end as a,
           case when jsonb_typeof(p -> 'assessment') = 'object' then p -> 'assessment' else '{}'::jsonb end as m
  ), t as (
    select coalesce(jsonb_object_agg(v.sk, left(btrim(a.a ->> v.ak), v.n))
             filter (where jsonb_typeof(a.a -> v.ak) = 'string' and btrim(a.a ->> v.ak) <> ''), '{}'::jsonb) as s
    from a, (values ('name', 'c_name', 120), ('company', 'c_company', 160), ('email', 'c_email', 200),
                    ('phone', 'c_phone', 40), ('app', 'u_app', 40), ('source', 's_type', 40), ('site', 't_site', 160),
                    ('town', 't_town', 120), ('country', 't_country', 60)) as v(sk, ak, n)
  )
  select t.s
    || jsonb_strip_nulls(jsonb_build_object(
         'appLabel', case a.a ->> 'u_app'
           when 'home' then 'Drinking water for a home'
           when 'community' then 'Drinking water for many people'
           when 'refill' then 'Water shop or refill station'
           when 'bottling' then 'Bottled water, ice or beverages'
           when 'food' then 'Food, dairy or brewing'
           when 'boiler' then 'Boiler feed / steam'
           when 'cooling' then 'Cooling tower make-up'
           when 'industrial' then 'Industrial process or washing'
           when 'lab' then 'Laboratory, medical or pharmaceutical'
           when 'agri' then 'Irrigation, hydroponics or livestock'
           when 'carwash' then 'Car wash (spot-free rinse)'
           when 'reuse' then 'Effluent recovery or water reuse'
           when 'other' then 'Something else' end,
         'qp', case when jsonb_typeof(a.m -> 'qp') = 'number' and (a.m ->> 'qp')::numeric between 0 and 100000
                    then round((a.m ->> 'qp')::numeric, 4) end,
         'qday', case when jsonb_typeof(a.m -> 'qday') = 'number' and (a.m ->> 'qday')::numeric between 0 and 2400000
                      then round((a.m ->> 'qday')::numeric, 3) end))
  from a, t
$$;

-- ------------------------------------------------------------------------------------------------------------------
-- Before insert: the insert policy checked again before anything is used up; one per request; shape; caps; summary; ref
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.ro_enquiries_before_insert()
returns trigger language plpgsql security definer set search_path = public
as $$
declare
  uid uuid := auth.uid();
  org uuid := current_org();
  n_user int;
  n_org int;
  k text;
begin
  if pg_trigger_depth() > 1 then return new; end if;   -- the copy to Hadron (ro_enquiries_deliver) fills its own row

  if uid is null or org is null or new.organisation_id is distinct from org
     or coalesce(current_app_role(), '') not in ('admin', 'customer_admin', 'operator') then
    raise exception 'new row violates row-level security policy for table "ro_enquiries"' using errcode = '42501';
  end if;
  if current_setting('hg.ro_enquiry_inserted', true) = '1' then
    raise exception 'RO enquiry: one enquiry per request' using errcode = '22023';
  end if;
  perform set_config('hg.ro_enquiry_inserted', '1', true);

  -- An upsert of an id that is already there (a resend whose reply was lost) runs this trigger too, before the conflict
  -- turns it into an update (ro_enquiries_guard): it uses no number and doesn't count against the caps.
  if exists (select 1 from public.ro_enquiries where id = new.id) then return new; end if;

  if new.id is null or new.id !~ '^[A-Za-z0-9_-]{6,80}$' or new.id like 'in-%' then
    raise exception 'RO enquiry: invalid id' using errcode = '22023';
  end if;
  perform public.ro_enquiries_check_payload(new.payload);

  -- the caps, under a lock per organisation so parallel sends can't all slip under them; before a number is taken
  perform pg_advisory_xact_lock(hashtextextended('ro_enquiries:' || org::text, 0));
  select count(*) filter (where user_id = uid), count(*)
    into n_user, n_org
    from public.ro_enquiries
   where organisation_id = org and source_enquiry_id is null and created_at > now() - interval '24 hours';
  if n_user >= 25 then
    raise exception 'RO enquiry daily limit reached: 25 per person in 24 hours' using errcode = 'P0001';
  end if;
  if n_org >= 50 then
    raise exception 'RO enquiry daily limit reached for this company: 50 in 24 hours' using errcode = 'P0001';
  end if;

  new.user_id := uid;
  new.status := 'submitted';
  new.summary := public.ro_enquiries_summary(new.payload);
  new.source_enquiry_id := null; new.source_org_id := null; new.source_org_name := null;
  new.submitted_by_name := null; new.submitted_by_email := null; new.hadron_notes := null;
  new.deleted_at := null;
  new.created_at := now(); new.updated_at := now();
  k := nextval('public.ro_enquiry_seq')::text;
  new.ref := 'RO-' || to_char(now() at time zone 'Africa/Johannesburg', 'YYMM') || '-' || lpad(k, greatest(4, length(k)), '0');
  return new;
end
$$;

-- ------------------------------------------------------------------------------------------------------------------
-- Before update: sent content is write-once; status and notes are Hadron's owners'; hiding is an owner's
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.ro_enquiries_guard()
returns trigger language plpgsql set search_path = public
as $$
declare
  hadron uuid := public.ro_enquiries_hadron_org();
  is_owner boolean := coalesce(current_app_role(), '') in ('admin', 'customer_admin');
begin
  if pg_trigger_depth() > 1 then return new; end if;   -- the status echo (ro_enquiries_echo_status)

  -- server-filled columns stay as they are
  new.id := old.id; new.organisation_id := old.organisation_id; new.user_id := old.user_id; new.ref := old.ref;
  new.summary := old.summary; new.source_enquiry_id := old.source_enquiry_id; new.source_org_id := old.source_org_id;
  new.source_org_name := old.source_org_name; new.submitted_by_name := old.submitted_by_name;
  new.submitted_by_email := old.submitted_by_email; new.created_at := old.created_at;

  -- write-once: the same answers sent again (with a new send time) change nothing; other answers are refused
  if new.payload is distinct from old.payload then
    if (new.payload - 'submittedAt' - 'consent' - 'app') is not distinct from (old.payload - 'submittedAt' - 'consent' - 'app') then
      new.payload := old.payload;
    else
      raise exception 'This enquiry was already sent as %, with other answers', coalesce(old.ref, 'an earlier enquiry')
        using errcode = '23514';
    end if;
  end if;

  if new.status is distinct from old.status or new.hadron_notes is distinct from old.hadron_notes then
    if not (is_owner and old.organisation_id = hadron and current_org() = hadron) then
      raise exception 'Only Hadron''s admins can move an enquiry along' using errcode = '42501';
    end if;
  end if;

  if new.deleted_at is distinct from old.deleted_at and not is_owner then
    raise exception 'Only an owner of the account can remove an enquiry from the list' using errcode = '42501';
  end if;

  if new.status is distinct from old.status or new.hadron_notes is distinct from old.hadron_notes
     or new.deleted_at is distinct from old.deleted_at then
    new.updated_at := now();
  else
    new.updated_at := old.updated_at;
  end if;
  return new;
end
$$;

-- ------------------------------------------------------------------------------------------------------------------
-- After insert: a customer's enquiry is copied to Hadron, with who sent it; and an optional push to Hadron's admins
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.ro_enquiries_deliver()
returns trigger language plpgsql security definer set search_path = public
as $$
declare
  hadron uuid := public.ro_enquiries_hadron_org();
  recent int;
  bearer text;
  hkey text;
begin
  if pg_trigger_depth() > 1 or new.organisation_id = hadron or new.source_enquiry_id is not null then return null; end if;
  if not exists (select 1 from public.organisations where id = hadron) then
    raise warning 'ro_enquiries_deliver: Hadron''s organisation % is missing; % stays with the sender only', hadron, new.ref;
    return null;
  end if;

  insert into public.ro_enquiries (id, organisation_id, user_id, ref, status, payload, summary, source_enquiry_id,
                                   source_org_id, source_org_name, submitted_by_name, submitted_by_email, created_at, updated_at)
  values ('in-' || new.id, hadron, null, new.ref, 'submitted', new.payload, new.summary, new.id, new.organisation_id,
          (select left(o.name, 200) from public.organisations o where o.id = new.organisation_id),
          (select left(p.full_name, 200) from public.profiles p where p.id = new.user_id),
          (select left(u.email, 200) from auth.users u where u.id = new.user_id),
          new.created_at, new.created_at)
  on conflict (id) do nothing;

  -- the push: only with both Vault secrets, at most 10 per 10 minutes, and nothing a customer typed
  begin
    select count(*) into recent from public.ro_enquiries
     where organisation_id = hadron and source_enquiry_id is not null and created_at > now() - interval '10 minutes';
    if recent <= 10 then
      execute 'select (select decrypted_secret from vault.decrypted_secrets where name = ''hadron_notify_bearer''),
                      (select decrypted_secret from vault.decrypted_secrets where name = ''hadron_notify_key'')'
        into bearer, hkey;
      if bearer is not null and hkey is not null then
        execute 'select net.http_post(url := $1, body := $2, headers := $3)'
          using 'https://flttrqcstzprtxcdvexx.supabase.co/functions/v1/notify',
                jsonb_build_object('org_id', hadron, 'role', 'admin', 'title', 'New RO enquiry — ' || new.ref,
                                   'body', 'Open it in Order an RO Plant.', 'link', '#roenq/in-' || new.id,
                                   'tag', 'roenq-' || new.ref),
                jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || bearer,
                                   'x-hadron-key', hkey);
      end if;
    end if;
  exception when others then
    raise warning 'ro_enquiries_deliver: push not sent for % (%)', new.ref, sqlerrm;   -- the enquiry itself still arrives
  end;
  return null;
end
$$;

-- ------------------------------------------------------------------------------------------------------------------
-- After update on Hadron's copy: the status, and only the status, goes back to the sender's row
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.ro_enquiries_echo_status()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if new.organisation_id <> public.ro_enquiries_hadron_org() or new.source_enquiry_id is null then return null; end if;
  update public.ro_enquiries
     set status = new.status, updated_at = now()
   where id = new.source_enquiry_id and organisation_id = new.source_org_id and status is distinct from new.status;
  return null;
end
$$;

drop trigger if exists ro_enquiries_before_insert on public.ro_enquiries;
create trigger ro_enquiries_before_insert before insert on public.ro_enquiries
  for each row execute function public.ro_enquiries_before_insert();

drop trigger if exists ro_enquiries_guard on public.ro_enquiries;
create trigger ro_enquiries_guard before update on public.ro_enquiries
  for each row execute function public.ro_enquiries_guard();

drop trigger if exists ro_enquiries_deliver on public.ro_enquiries;
create trigger ro_enquiries_deliver after insert on public.ro_enquiries
  for each row execute function public.ro_enquiries_deliver();

drop trigger if exists ro_enquiries_echo_status on public.ro_enquiries;
create trigger ro_enquiries_echo_status after update of status on public.ro_enquiries
  for each row when (old.status is distinct from new.status)
  execute function public.ro_enquiries_echo_status();

revoke all on function public.ro_enquiries_before_insert(), public.ro_enquiries_guard(), public.ro_enquiries_deliver(),
  public.ro_enquiries_echo_status(), public.ro_enquiries_summary(jsonb), public.ro_enquiries_check_payload(jsonb)
  from public, anon, authenticated;
-- (ro_enquiries_hadron_org() stays callable: ro_enquiries_guard runs as the caller, and the id is no secret)

-- Hadron's organisation must exist, or enquiries stay with their senders
do $$
begin
  if not exists (select 1 from public.organisations where id = public.ro_enquiries_hadron_org()) then
    raise warning '0023: Hadron''s organisation % is not in this database: enquiries will not be delivered',
      public.ro_enquiries_hadron_org();
  end if;
end $$;

commit;
