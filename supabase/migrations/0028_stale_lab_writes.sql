-- 0028: a lab change made from an older copy doesn't land over a newer one.
--
-- 0024 and 0026 refuse a late change AWAY from authorised. The other direction got through: an authorisation or a
-- release queued on a phone that was offline landed over a correction, a reopening or a rejection made since on another
-- device, and the result then showed as authorised with the old value. Now, for a signed-in user's write (server jobs,
-- removals and restores pass as before):
--   * a result or sample can't go back to an older reopening than the one on record (a rejection is stamped the same
--     way): the write was made from a copy from before it;
--   * a result can't go back to an older entry (recorded_at) than the one on record: a value corrected since stands;
--   * a rejected result stays rejected: it is entered again as a new result;
--   * the payload's status is the status column's. The server checks the column (0010, 0021, 0024), and the apps and
--     the customer portal read the payload, so a row could show a status no check had passed.
--   * 0021's rule of one live result per test holds for owners too (it was the operator's only): an owner on a phone that
--     was offline or behind could add a second result for a test that had one, and the app shows one result per test.
--     Server jobs pass; a rejected or removed row doesn't count, and adding one isn't checked.
-- The app stamps a reopening, and an entry, at the later of its clock and one millisecond after the copy it changed
-- (v192), so a phone whose clock is behind doesn't make an older stamp from a current copy.
-- Refusals use 42501, so the phone sets the change aside, says so, and loads the server's copy again (lims-sync.js).
-- Also: service_reports gets saved_at, the payload's savedAt kept as a column, for the report list (see the end).

create or replace function public.hg_lab_lock()
returns trigger language plpgsql set search_path = public
as $$
declare
  flow constant text[] := array['received', 'in-progress', 'under-review', 'authorised', 'released'];
  was_reopened text := coalesce(old.payload ->> 'reopened', '');
  now_reopened text := coalesce(new.payload ->> 'reopened', '');
begin
  if auth.uid() is null then return new; end if;                                                    -- server jobs
  if old.deleted_at is not null or new.deleted_at is not null then return new; end if;              -- removing / restoring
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
  end if;
  if now_reopened collate "C" > was_reopened collate "C" then return new; end if;                  -- reopened on purpose (0026)
  if tg_table_name = 'sample_results' then
    if old.status = 'authorised'
       and (new.status is distinct from 'authorised' or (to_jsonb(new) ->> 'value_text') is distinct from (to_jsonb(old) ->> 'value_text')) then
      raise exception 'This result is already authorised. An owner can reopen it to change it.' using errcode = '42501';
    end if;
    if old.status = 'rejected' and new.status is distinct from 'rejected' then
      raise exception 'This result was rejected. Enter it again as a new result.' using errcode = '42501';
    end if;
  elsif old.status in ('authorised', 'released')
        and coalesce(array_position(flow, new.status), 0) < array_position(flow, old.status)
        and new.status is distinct from 'reported' then
    raise exception 'This sample is already %. An owner can reopen it to change it.', old.status using errcode = '42501';
  end if;
  return new;
end;
$$;
revoke all on function public.hg_lab_lock() from public, anon, authenticated;

-- The payload says what the status column says (on every insert and update, server jobs too).
create or replace function public.hg_lab_status_mirror()
returns trigger language plpgsql set search_path = public
as $$
begin
  if new.status is not null and jsonb_typeof(new.payload) = 'object'
     and (new.payload ->> 'status') is distinct from new.status then
    new.payload := jsonb_set(new.payload, '{status}', to_jsonb(new.status));
  end if;
  return new;
end;
$$;
revoke all on function public.hg_lab_status_mirror() from public, anon, authenticated;

drop trigger if exists hg_lab_status_mirror on public.samples;
create trigger hg_lab_status_mirror before insert or update on public.samples
  for each row execute function public.hg_lab_status_mirror();
drop trigger if exists hg_lab_status_mirror on public.sample_results;
create trigger hg_lab_status_mirror before insert or update on public.sample_results
  for each row execute function public.hg_lab_status_mirror();

-- 0021's guard: the operator's status rule as before, and the one-live-result rule for every signed-in user.
create or replace function public.hg_sample_result_insert_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.current_app_role() = 'operator'
     and coalesce(new.status, 'entered') not in ('entered', 'pending', 'pending-review') then
    raise exception 'An operator can''t add a result that is already %.', new.status
      using errcode = '42501', hint = 'Results are reviewed and authorised by an owner.';
  end if;
  if auth.uid() is not null and coalesce(new.status, '') <> 'rejected' and new.deleted_at is null then
    perform pg_advisory_xact_lock(hashtextextended('hg_sample_result:' || new.sample_id || '|' || coalesce(new.test_code, ''), 0));
    if exists (
      select 1 from public.sample_results r
       where r.sample_id = new.sample_id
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
revoke all on function public.hg_sample_result_insert_guard() from public, anon, authenticated;

-- A service report's save time as a column: the payload's savedAt (the phone's clock when it was saved). The report list
-- flagged "newer on cloud" by updated_at, which the server stamps when a save arrives, so a phone's own synced reports
-- nearly all looked newer on the cloud, and opening one waited for the cloud's copy of the same save. The list (v192)
-- compares this with its own copy's savedAt. A column, not payload->>'savedAt' in the list's query: that unpacks every
-- whole report, photos included, on each load. Computed by the server on each write; the app never sends it.
alter table public.service_reports add column if not exists saved_at text generated always as (payload ->> 'savedAt') stored;
