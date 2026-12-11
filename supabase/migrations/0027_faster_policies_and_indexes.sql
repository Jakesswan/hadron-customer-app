-- 0027: speed only, nobody can see or change more or less than before.
-- 1. An index for every foreign key that had none.
-- 2. Access rules work out who is asking once per query instead of once per row: auth.uid(), current_org() and
--    current_app_role() are wrapped in a sub-select. The rules themselves are unchanged.
-- 3. academy_progress_write also answered reads, next to academy_progress_select (which already covers them).
do $$
declare r record;
begin
  for r in
    select c.conrelid::regclass as tbl, cl.relname, a.attname
      from pg_constraint c
      join pg_class cl on cl.oid = c.conrelid
      join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
     where c.contype = 'f' and c.connamespace = 'public'::regnamespace and cardinality(c.conkey) = 1
       and not exists (select 1 from pg_index i where i.indrelid = c.conrelid and i.indkey[0] = c.conkey[1] and i.indpred is null)
  loop
    execute format('create index if not exists %I on %s (%I)', r.relname || '_' || r.attname || '_fk_idx', r.tbl, r.attname);
  end loop;
end $$;

drop policy academy_progress_write on public.academy_progress;
create policy academy_progress_insert on public.academy_progress for insert
  with check (organisation_id = current_org() and user_id = auth.uid());
create policy academy_progress_update on public.academy_progress for update
  using (organisation_id = current_org() and user_id = auth.uid())
  with check (organisation_id = current_org() and user_id = auth.uid());
create policy academy_progress_delete on public.academy_progress for delete
  using (organisation_id = current_org() and user_id = auth.uid());

do $$
declare p record; pat constant text := '(auth\.uid|current_org|current_app_role)\(\)'; cmd text;
begin
  for p in select * from pg_policies
            where schemaname = 'public' and coalesce(qual, '') || coalesce(with_check, '') ~ pat
              and coalesce(qual, '') || coalesce(with_check, '') !~* 'select '
  loop
    cmd := format('alter policy %I on public.%I', p.policyname, p.tablename);
    if p.qual is not null then cmd := cmd || ' using (' || regexp_replace(p.qual, pat, '(select \1())', 'g') || ')'; end if;
    if p.with_check is not null then cmd := cmd || ' with check (' || regexp_replace(p.with_check, pat, '(select \1())', 'g') || ')'; end if;
    execute cmd;
  end loop;
end $$;
