/* 041 — Orang tua bisa "Belajar sebagai" anak yang belum punya kelas.
 *
 * parent_home mengirim data anak tanpa kode belajar, sehingga tombol
 * "Belajar sebagai ..." tidak bisa masuk untuk anak tanpa kelas.
 * Versi ini menambahkan field 'code' (kode belajar) pada setiap anak.
 *
 * Jalankan setelah 040. Aman dijalankan berulang.
 */

create or replace function public.parent_home(p_token text) returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare p text := _pid(p_token); sts text[]; cls text[]; b jsonb;
begin
  sts := array(select student_id from parent_students where parent_id = p);
  cls := array(select distinct class_id from students where id = any(sts));
  b := _bundle(cls, sts, ((extract(epoch from now()) - 90 * 86400) * 1000)::bigint, false);
  -- Sisipkan kode belajar tiap anak agar tombol "Belajar sebagai" tetap
  -- bekerja walau anak belum dimasukkan ke kelas.
  return jsonb_set(b, '{students}', coalesce((
    select jsonb_agg(st || jsonb_build_object('code', s.learn_code))
    from jsonb_array_elements(b->'students') st
    join students s on s.id = st->>'id'
  ), '[]'::jsonb))
  || jsonb_build_object('parent', (select jsonb_build_object('id', id, 'name', name, 'email', email) from parents where id = p));
end $$;

revoke execute on function public.parent_home(text) from public;
grant execute on function public.parent_home(text) to anon, authenticated;

create table if not exists public.schema_migrations (
  version text primary key,
  name text not null,
  applied_at timestamptz not null default now()
);
alter table public.schema_migrations enable row level security;
revoke all on table public.schema_migrations from anon, authenticated;
insert into public.schema_migrations (version, name)
values ('041', 'kode belajar anak di akun orang tua')
on conflict (version) do nothing;

notify pgrst, 'reload schema';
