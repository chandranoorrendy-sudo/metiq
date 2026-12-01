/* 037 — Penghapusan akun orang tua (syarat Google Play).
 *
 * Play mewajibkan aplikasi yang punya akun menyediakan cara menghapus akun,
 * baik dari dalam aplikasi maupun lewat halaman web.
 *
 * Yang dihapus: baris di tabel parents, sesi orang tua, dan tautan ke anak.
 * Yang TIDAK dihapus: siswa, kelas, jawaban, progres, dan laporan milik anak.
 * Jadi orang tua lain yang tertaut ke anak yang sama tetap bisa membuka laporan.
 *
 * Akun guru tidak dihapus di sini karena kelas dan siswa ikut terhapus bila
 * baris guru dihapus (foreign key cascade). Guru diarahkan ke halaman bantuan
 * supaya kelas bisa dialihkan lebih dulu.
 *
 * Jalankan setelah 036. Aman dijalankan berulang.
 */

create or replace function public.parent_delete_account(p_token text, p_password text) returns void
language plpgsql volatile security definer set search_path = public
as $$
declare p parents;
begin
  select * into p from parents where id = _pid(p_token);
  if p.id is null then raise exception 'Akun orang tua tidak ditemukan'; end if;
  -- Akun Google tidak punya kata sandi yang diketahui pengguna; sesi yang sah sudah cukup.
  if coalesce(to_jsonb(p)->>'auth_user_id', '') = ''
     and p.pass_hash <> crypt(coalesce(p_password, ''), p.pass_hash) then
    raise exception 'Kata sandi salah';
  end if;
  delete from parents where id = p.id;
end $$;

create or replace function public.parent_delete_account_web(p_email text, p_password text) returns void
language plpgsql volatile security definer set search_path = public
as $$
declare p parents; e text := lower(trim(coalesce(p_email, '')));
begin
  select * into p from parents where email = e;
  if p.id is null then raise exception 'Email tidak terdaftar'; end if;
  if coalesce(to_jsonb(p)->>'auth_user_id', '') <> '' then
    raise exception 'Akun ini memakai Google. Hapus dari dalam aplikasi Metiq: Akun → Hapus akun.';
  end if;
  if p.pass_hash <> crypt(coalesce(p_password, ''), p.pass_hash) then
    raise exception 'Kata sandi salah';
  end if;
  delete from parents where id = p.id;
end $$;

revoke execute on function public.parent_delete_account(text, text) from public;
revoke execute on function public.parent_delete_account_web(text, text) from public;
grant execute on function public.parent_delete_account(text, text) to anon, authenticated;
grant execute on function public.parent_delete_account_web(text, text) to anon, authenticated;

create table if not exists public.schema_migrations (
  version text primary key,
  name text not null,
  applied_at timestamptz not null default now()
);
alter table public.schema_migrations enable row level security;
revoke all on table public.schema_migrations from anon, authenticated;
insert into public.schema_migrations (version, name)
values ('037', 'hapus akun orang tua')
on conflict (version) do nothing;

notify pgrst, 'reload schema';
