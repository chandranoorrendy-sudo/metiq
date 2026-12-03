/* 043 — Akun orang tua aktif otomatis, tanpa persetujuan admin.
 *
 * Akun orang tua tidak lagi memakai alur pengajuan. Migrasi ini:
 * 1) mengaktifkan semua akun orang tua yang masih berstatus menunggu,
 * 2) menandai pengajuan orang tua lama sebagai disetujui agar tidak muncul
 *    sebagai tugas admin,
 * 3) menyetujui otomatis pengajuan orang tua baru dari klien lama yang masih
 *    mengirim lewat request_submit.
 *
 * Jalankan setelah 042. Aman dijalankan berulang.
 */

-- 1. Aktifkan akun orang tua yang masih menunggu.
update public.parents
set status = 'aktif'
where status = 'menunggu';

-- 2. Pengajuan orang tua lama tidak lagi menunggu admin.
update public.requests
set status = 'disetujui',
    result = coalesce(result, '{}'::jsonb) || jsonb_build_object('auto', true),
    note = left(concat_ws(' ', nullif(note, ''), 'Disetujui otomatis: akun orang tua aktif tanpa approval admin.'), 300),
    decided_at = coalesce(decided_at, now())
where kind = 'ortu' and status = 'menunggu';

-- 3. Klien lama yang masih mengirim pengajuan orang tua tetap langsung aktif.
create or replace function public._auto_approve_parent_request() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if new.kind = 'ortu' then
    update public.parents set status = 'aktif' where id = new.parent_id;
    new.status := 'disetujui';
    new.result := coalesce(new.result, '{}'::jsonb) || jsonb_build_object('auto', true);
    new.note := left(concat_ws(' ', nullif(new.note, ''), 'Disetujui otomatis: akun orang tua aktif tanpa approval admin.'), 300);
    new.decided_at := coalesce(new.decided_at, now());
  end if;
  return new;
end $$;

drop trigger if exists auto_approve_parent_request on public.requests;
create trigger auto_approve_parent_request
before insert on public.requests
for each row execute function public._auto_approve_parent_request();

create table if not exists public.schema_migrations (
  version text primary key,
  name text not null,
  applied_at timestamptz not null default now()
);
alter table public.schema_migrations enable row level security;
revoke all on table public.schema_migrations from anon, authenticated;
insert into public.schema_migrations (version, name)
values ('043', 'aktifkan akun orang tua otomatis')
on conflict (version) do nothing;

notify pgrst, 'reload schema';
