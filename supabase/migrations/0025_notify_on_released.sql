-- 0025: "Lab report ready" is sent when a sample is released. The trigger waited for the status 'reported', which the app
-- never sets (its last step is 'released'), so the notification never went out. Found by the app audit of 2026-12-11.
-- Only the condition changes; the rest of the function (the notify call, the key from Vault, 0024) stays as it is.
do $$
declare src text; was text := 'new.status = ''reported'' and (old.status is distinct from new.status)';
begin
  select pg_get_functiondef('public.notify_sample_reported()'::regprocedure) into src;
  if position(was in src) = 0 then raise exception '0025: the condition to change was not found'; end if;
  execute replace(src, was,
    'new.status in (''reported'', ''released'') and coalesce(old.status, '''') not in (''reported'', ''released'')');
end $$;
revoke all on function public.notify_sample_reported() from public, anon, authenticated;
