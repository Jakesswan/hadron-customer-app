-- 0026: an authorised result or sample is reopened only with a reopen time later than the one on record. 0024 took any
-- different time, so a phone that still had an older reopening queued could undo a later authorisation.
do $$
declare src text;
  was text := '(new.payload ->> ''reopened'') is distinct from (old.payload ->> ''reopened'')';
begin
  select pg_get_functiondef('public.hg_lab_lock()'::regprocedure) into src;
  if position(was in src) = 0 then raise exception '0026: the condition to change was not found'; end if;
  execute replace(src, was,
    '(new.payload ->> ''reopened'') collate "C" > coalesce(old.payload ->> ''reopened'', '''') collate "C"');
end $$;
revoke all on function public.hg_lab_lock() from public, anon, authenticated;
