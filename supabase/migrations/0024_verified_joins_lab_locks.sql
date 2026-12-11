-- 0024: who may join a company, removing a member, locked lab results, the lab audit trail. Drafted 2026-12-11 (app audit).
--
-- 1. Joining a company needs a verified e-mail address. The project confirms password sign-ups without a mail
--    ("Confirm email" is off), so the address on such an account proves nothing. The staff list (erp_user_directory) and
--    team invites now work only for an address that was really verified: Google signed the person in with it and the
--    account has no password (one set by somebody else before Google was linked would still open it), or the project
--    sent a confirmation mail and it was answered. Anyone else gets their own separate company, as before.
-- 2. remove_org_member(): an owner takes an operator or viewer out of the company (they get an empty company of their own).
-- 3. An authorised result, and an authorised or released sample, can't be changed back by a late offline write. The app
--    reopens one on purpose by giving payload.reopened a new time.
-- 4. audit_log takes the lab's audit entries: text ids (the table was empty), a resend is ignored, who and when are the
--    server's.
-- 5. The notify key moves from the body of notify_sample_reported() to Vault; trigger functions are not callable through
--    the API; nobody but the owner can truncate.
--
-- Rollback: re-create handle_new_user(), my_pending_invite(), redeem_org_invite() from 0007/0008/0011 and
-- notify_sample_reported(); drop function public.remove_org_member(uuid), public.hg_address_verified(uuid);
-- drop the triggers hg_lab_lock and hg_audit_stamp with their functions.

-- ------------------------------------------------------------------------------------------------------------------
-- 1. Verified addresses only
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.hg_address_verified(uid uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from auth.users u
     where u.id = uid
       and ( ( coalesce(u.encrypted_password, '') = ''
               and exists (select 1 from auth.identities i
                            where i.user_id = u.id and i.provider = 'google'
                              and lower(i.identity_data ->> 'email') = lower(u.email)
                              and coalesce(i.identity_data ->> 'email_verified', 'false') = 'true') )
          or ( u.confirmation_sent_at is not null and u.email_confirmed_at > u.confirmation_sent_at ) )
  )
$$;
revoke all on function public.hg_address_verified(uuid) from public, anon, authenticated;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
declare
  new_org uuid;
  org_name text;
  linked_org uuid;
  linked_role text;
begin
  if exists (select 1 from public.profiles where id = new.id) then
    return new;
  end if;

  -- 1) On the staff list, signed in by Google (the server sets the provider, never the client): join that company.
  if coalesce(new.raw_app_meta_data ->> 'provider', '') = 'google' and coalesce(new.encrypted_password, '') = '' then
    select organisation_id, role into linked_org, linked_role
    from public.erp_user_directory
    where email = lower(btrim(new.email));
  end if;

  if linked_org is not null then
    insert into public.profiles (id, email, full_name, organisation_id, role)
    values (new.id, new.email,
            coalesce(nullif(btrim(new.raw_user_meta_data->>'full_name'), ''), new.email),
            linked_org, coalesce(linked_role, 'operator'));
    return new;
  end if;

  -- 2) Otherwise a private company of their own, signer = customer_admin.
  new_org := gen_random_uuid();
  org_name := coalesce(
    nullif(btrim(new.raw_user_meta_data->>'company'),   ''),
    nullif(btrim(new.raw_user_meta_data->>'full_name'), ''),
    nullif(split_part(new.email, '@', 1), ''),
    'My Organisation');
  insert into public.organisations (id, name, slug, type)
  values (new_org, org_name, 'org-' || left(replace(new_org::text, '-', ''), 12), 'customer');
  insert into public.profiles (id, email, full_name, organisation_id, role)
  values (new.id, new.email,
          coalesce(nullif(btrim(new.raw_user_meta_data->>'full_name'), ''), new.email),
          new_org, 'customer_admin');
  return new;
exception when others then
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email))
  on conflict (id) do nothing;
  return new;
end;
$$;

-- An invite for an address that isn't verified: the app is told there is one, not whose ("unverified": true).
create or replace function public.my_pending_invite()
returns jsonb language plpgsql stable security definer set search_path = public
as $$
declare inv record; org_nm text;
begin
  if auth.uid() is null then return null; end if;
  select i.* into inv from public.org_invites i
    join auth.users u on u.id = auth.uid() and i.email = lower(btrim(u.email))
    where i.status = 'pending'
    order by i.created_at desc limit 1;
  if not found then return null; end if;
  if not public.hg_address_verified(auth.uid()) then return jsonb_build_object('unverified', true); end if;
  select name into org_nm from public.organisations where id = inv.organisation_id;
  return jsonb_build_object('organisation_id', inv.organisation_id, 'organisation', org_nm, 'role', inv.role);
end;
$$;

create or replace function public.redeem_org_invite()
returns jsonb language plpgsql security definer set search_path = public
as $$
declare inv record;
begin
  if auth.uid() is null then return jsonb_build_object('joined', false); end if;
  if not public.hg_address_verified(auth.uid()) then return jsonb_build_object('joined', false, 'reason', 'unverified'); end if;
  select i.* into inv from public.org_invites i
    join auth.users u on u.id = auth.uid() and i.email = lower(btrim(u.email))
    where i.status = 'pending'
    order by i.created_at desc limit 1;
  if not found then return jsonb_build_object('joined', false); end if;
  if inv.role not in ('operator','viewer') then return jsonb_build_object('joined', false); end if;
  update public.profiles set organisation_id = inv.organisation_id, role = inv.role
   where id = auth.uid();
  update public.org_invites set status = 'accepted', accepted_at = now() where id = inv.id;
  return jsonb_build_object('joined', true, 'role', inv.role);
end;
$$;

-- ------------------------------------------------------------------------------------------------------------------
-- 2. An owner removes an operator or viewer
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.remove_org_member(member uuid)
returns jsonb language plpgsql security definer set search_path = public
as $$
declare
  org uuid := public.current_org();
  p record;
  new_org uuid := gen_random_uuid();
begin
  if auth.uid() is null or org is null or coalesce(public.current_app_role(), '') not in ('admin', 'customer_admin') then
    raise exception 'Only an owner can remove someone from the company' using errcode = '42501';
  end if;
  select id, email, full_name, role into p from public.profiles where id = member and organisation_id = org for update;
  if not found then raise exception 'That person is not in this company' using errcode = 'P0002'; end if;
  if member = auth.uid() or p.role not in ('operator', 'viewer') then
    raise exception 'An owner can''t be removed here' using errcode = '42501';
  end if;
  insert into public.organisations (id, name, slug, type)
  values (new_org, coalesce(nullif(btrim(p.full_name), ''), split_part(p.email, '@', 1), 'My Organisation'),
          'org-' || left(replace(new_org::text, '-', ''), 12), 'customer');
  update public.profiles set organisation_id = new_org, role = 'customer_admin' where id = member;
  -- an invite still open (or accepted) for this address must not bring them back by itself
  update public.org_invites set status = 'revoked'
   where organisation_id = org and email = lower(btrim(p.email)) and status = 'pending';
  return jsonb_build_object('removed', true);
end;
$$;
revoke all on function public.remove_org_member(uuid) from public, anon;
grant execute on function public.remove_org_member(uuid) to authenticated;

-- ------------------------------------------------------------------------------------------------------------------
-- 3. Authorised results, and authorised or released samples, stay as they are unless reopened on purpose
-- ------------------------------------------------------------------------------------------------------------------
create or replace function public.hg_lab_lock()
returns trigger language plpgsql set search_path = public
as $$
declare
  flow constant text[] := array['received', 'in-progress', 'under-review', 'authorised', 'released'];
begin
  if auth.uid() is null then return new; end if;                                                    -- server jobs
  if old.deleted_at is not null or new.deleted_at is not null then return new; end if;              -- removing / restoring
  if (new.payload ->> 'reopened') is distinct from (old.payload ->> 'reopened')
     and (new.payload ->> 'reopened') is not null then return new; end if;                          -- reopened on purpose
  if tg_table_name = 'sample_results' then
    if old.status = 'authorised'
       and (new.status is distinct from 'authorised' or (to_jsonb(new) ->> 'value_text') is distinct from (to_jsonb(old) ->> 'value_text')) then
      raise exception 'This result is already authorised. An owner can reopen it to change it.' using errcode = '42501';
    end if;
  elsif old.status in ('authorised', 'released')
        and coalesce(array_position(flow, new.status), 0) < array_position(flow, old.status)
        and new.status is distinct from 'reported' then
    raise exception 'This sample is already %. An owner can reopen it to change it.', old.status using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists hg_lab_lock on public.sample_results;
create trigger hg_lab_lock before update on public.sample_results for each row execute function public.hg_lab_lock();
drop trigger if exists hg_lab_lock on public.samples;
create trigger hg_lab_lock before update on public.samples for each row execute function public.hg_lab_lock();

-- ------------------------------------------------------------------------------------------------------------------
-- 4. The lab's audit trail (insert only: there is no update or delete policy)
-- ------------------------------------------------------------------------------------------------------------------
do $$
begin
  if exists (select 1 from public.audit_log) then
    raise exception '0024: audit_log is not empty; check its ids before changing their type';
  end if;
end $$;
alter table public.audit_log alter column id drop default;
alter table public.audit_log alter column id drop identity if exists;
alter table public.audit_log alter column id type text using id::text;
alter table public.audit_log alter column id set default gen_random_uuid()::text;
alter table public.audit_log alter column entity_id type text using entity_id::text;
create index if not exists audit_org_created_idx on public.audit_log (organisation_id, created_at desc);

create or replace function public.hg_audit_stamp()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if exists (select 1 from public.audit_log where id = new.id) then return null; end if;            -- sent again
  if octet_length(coalesce(new.payload::text, '')) > 32768 then
    new.payload := jsonb_build_object('at', new.payload -> 'at', 'by', new.payload -> 'by', 'cut', true);
  end if;
  if auth.uid() is not null then new.user_id := auth.uid(); end if;
  new.created_at := now();
  return new;
end;
$$;
drop trigger if exists hg_audit_stamp on public.audit_log;
create trigger hg_audit_stamp before insert on public.audit_log for each row execute function public.hg_audit_stamp();

-- ------------------------------------------------------------------------------------------------------------------
-- 5. The notify key to Vault; function and table privileges
-- ------------------------------------------------------------------------------------------------------------------
do $$
declare k text;
begin
  if not exists (select 1 from vault.secrets where name = 'hadron_notify_key') then
    select substring(prosrc from '''x-hadron-key'',\s*''([^'']+)''') into k
      from pg_proc where oid = 'public.notify_sample_reported()'::regprocedure;
    if k is null then raise exception '0024: no notify key found to move to Vault'; end if;
    perform vault.create_secret(k, 'hadron_notify_key', 'Shared secret for the notify Edge Function');
  end if;
end $$;

do $$
declare src text; old_part text;
begin
  select pg_get_functiondef('public.notify_sample_reported()'::regprocedure) into src;
  old_part := substring(src from '(''x-hadron-key'',\s*''[^'']+'')');
  if old_part is not null then
    execute replace(src, old_part,
      '''x-hadron-key'', (select decrypted_secret from vault.decrypted_secrets where name = ''hadron_notify_key'')');
  end if;
end $$;

revoke all on function public.handle_new_user(), public.notify_sample_reported(), public.hg_sample_result_insert_guard(),
  public.hg_lab_lock(), public.hg_audit_stamp() from public, anon, authenticated;
alter function public.is_hadron_admin() set search_path = public;
alter function public.touch_updated_at() set search_path = public;
revoke truncate on all tables in schema public from anon, authenticated;
