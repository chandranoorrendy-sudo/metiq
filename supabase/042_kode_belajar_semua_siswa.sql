/* 042 — Pastikan setiap siswa punya kode belajar.
 *
 * Sebagian siswa (misalnya yang ditambahkan guru ke kelas) dibuat tanpa
 * learn_code. Akibatnya tombol "Belajar sebagai" di akun orang tua gagal
 * karena tidak ada kode yang bisa dipakai masuk.
 *
 * Migrasi ini:
 * 1) mengisi learn_code yang masih kosong,
 * 2) menambah trigger agar siswa baru selalu mendapat learn_code,
 * 3) memastikan parent_home mengirim kode belajar anak (sama seperti 041).
 *
 * Jalankan setelah 041. Aman dijalankan berulang.
 */

-- 1. Isi kode belajar yang kosong.
do $$
declare r record; c text;
begin
  for r in select id from public.students where learn_code is null or learn_code = '' loop
    loop
      c := public._code(6);
      exit when not exists (select 1 from public.students where learn_code = c);
    end loop;
    update public.students set learn_code = c where id = r.id;
  end loop;
end $$;

-- 2. Siswa baru selalu mendapat kode belajar, dari jalur mana pun.
create or replace function public._student_learn_code() returns trigger
language plpgsql security definer set search_path = public
as $$
declare c text;
begin
  if new.learn_code is null or new.learn_code = '' then
    loop
      c := public._code(6);
      exit when not exists (select 1 from public.students where learn_code = c);
    end loop;
    new.learn_code := c;
  end if;
  return new;
end $$;

drop trigger if exists student_learn_code on public.students;
create trigger student_learn_code
before insert or update of learn_code on public.students
for each row execute function public._student_learn_code();

-- 3. parent_home mengirim kode belajar setiap anak (sama seperti 041).
create or replace function public.parent_home(p_token text) returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare p text := _pid(p_token); sts text[]; cls text[]; b jsonb;
begin
  sts := array(select student_id from parent_students where parent_id = p);
  cls := array(select distinct class_id from students where id = any(sts));
  b := _bundle(cls, sts, ((extract(epoch from now()) - 90 * 86400) * 1000)::bigint, false);
  return jsonb_set(b, '{students}', coalesce((
    select jsonb_agg(st || jsonb_build_object('code', s.learn_code))
    from jsonb_array_elements(b->'students') st
    join students s on s.id = (st->>'id')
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
values ('042', 'kode belajar untuk semua siswa')
on conflict (version) do nothing;

notify pgrst, 'reload schema';
