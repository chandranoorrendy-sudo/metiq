/* 040 — Super admin melihat email orang tua di daftar siswa tanpa kelas.
 *
 * admin_ungrouped (versi 021) ditambah 'parentEmails': daftar email akun orang tua
 * yang tertaut ke siswa lewat parent_students. Email kosong/tidak ada akun tidak
 * ditampilkan. Hanya admin yang bisa memanggil fungsi ini.
 *
 * Jalankan setelah 037 (dan 038/039 bila sudah ada). Aman dijalankan berulang.
 */

create or replace function public.admin_ungrouped(p_token text) returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare t text := _tid(p_token); wk bigint := ((extract(epoch from now()) - 7 * 86400) * 1000)::bigint;
begin
  if not _is_admin(t) then raise exception 'Hanya admin yang bisa melihat daftar ini'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', s.id, 'name', s.name, 'avatar', s.avatar, 'code', s.learn_code, 'parentCode', s.parent_code, 'familyCode', s.family_code,
      'createdAt', (extract(epoch from s.created_at) * 1000)::bigint,
      'lastTs', nullif(greatest(coalesce(a.last_ts, 0), coalesce(p.last_ts, 0)), 0),
      'week', coalesce(a.week, 0), 'att', coalesce(p.att, 0), 'ok', coalesce(p.ok, 0), 'mastered', coalesce(p.mastered, 0), 'lastSkill', p.last_skill,
      'parentEmails', coalesce(pe.emails, '[]'::jsonb)
    ) order by s.created_at desc)
    from students s
    left join lateral (select max(ts) last_ts, count(*) filter (where ts > wk) week from answers where student_id = s.id) a on true
    left join lateral (select max(last) last_ts, sum(att) att, sum(ok) ok, count(*) filter (where score >= 80) mastered,
        (array_agg(skill order by last desc))[1] last_skill
      from progress where student_id = s.id and position(':' in skill) = 0 and att > 0) p on true
    left join lateral (
      select jsonb_agg(distinct p2.email order by p2.email) filter (where coalesce(p2.email, '') <> '') emails
      from parent_students ps join parents p2 on p2.id = ps.parent_id
      where ps.student_id = s.id
    ) pe on true
    where s.class_id is null
  ), '[]'::jsonb);
end $$;

revoke execute on function public.admin_ungrouped(text) from public;
grant execute on function public.admin_ungrouped(text) to anon, authenticated;

create table if not exists public.schema_migrations (
  version text primary key,
  name text not null,
  applied_at timestamptz not null default now()
);
alter table public.schema_migrations enable row level security;
revoke all on table public.schema_migrations from anon, authenticated;
insert into public.schema_migrations (version, name)
values ('040', 'email orang tua di siswa tanpa kelas')
on conflict (version) do nothing;

notify pgrst, 'reload schema';
