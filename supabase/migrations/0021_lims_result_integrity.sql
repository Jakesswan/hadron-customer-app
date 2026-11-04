-- 0021: lab result integrity. Drafted 2026-10-09; approved by Jaco and applied to prod flttrqcstzprtxcdvexx 2026-11-04.
--
-- Since 0010 an operator may INSERT lab results but not UPDATE them, so an operator can't change a result once it is on
-- the server. But nothing stopped an operator from inserting a SECOND, competing result row for the same sample and test
-- (a new id), in any status, "authorised" included. The app shows one result per sample and test, so the competing row
-- could stand in for an authorised one on screens and certificates (found by the v168 audit).
--
-- The rule, for the operator role only:
--   * a result can be added only where the sample has no live result for that test yet (a rejected or removed one doesn't
--     count);
--   * only as work in progress ('entered', 'pending', 'pending-review'). Reviewing and authorising change a result,
--     which is the owner's step: an operator's insert can't create a result that is already reviewed or authorised.
-- Owners (customer_admin) and Hadron staff (admin) are not limited by this rule. The same row sent again (a sync retry,
-- same id) passes the duplicate check, and RLS then decides about the update as before.
-- Found after it was applied (v178 audit): an upsert (INSERT … ON CONFLICT DO UPDATE) fires this BEFORE INSERT trigger too,
-- so the status check also covers the same row sent again: an operator's Review / Authorise of a result already on the
-- server is refused with "An operator can't add a result that is already reviewed." (operators can't update results anyway,
-- 0010). The app (lims-sync.js, v178) then shows the server's copy again. A follow-up (0022) is drafted, not applied.
-- Inserts for the same sample and test are serialised (an advisory lock per transaction), so two phones can't both pass
-- the check at the same moment.

create or replace function public.hg_sample_result_insert_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.current_app_role() = 'operator' then
    if coalesce(new.status, 'entered') not in ('entered', 'pending', 'pending-review') then
      raise exception 'An operator can''t add a result that is already %.', new.status
        using errcode = '42501', hint = 'Results are reviewed and authorised by an owner.';
    end if;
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

drop trigger if exists hg_sample_result_insert_guard on public.sample_results;
create trigger hg_sample_result_insert_guard
  before insert on public.sample_results
  for each row execute function public.hg_sample_result_insert_guard();
