/* 045a — Main berdua di Petualangan: dua anak menyelesaikan satu misi bersama. Jalankan setelah 044, lalu lanjutkan 045b.
 * - Hanya anak sekelas (guru menyalakan) atau satu akun orang tua (orang tua menyalakan). Bawaannya MATI.
 * - Tidak ada obrolan dan tidak ada daftar anak: anak bergabung dengan kode 4 angka dari temannya.
 * - Server menyimpan benda, kunci, dan soal tugu yang sudah selesai. Gerak tokoh dan tombol gambar lewat Realtime
 *   pada nama saluran acak; nama anak dan jawaban tidak pernah dikirim ke sana.
 * - Ruang dihapus setelah sehari. Bintang dan jawaban tetap lewat student_sync seperti biasa.
 */
create table if not exists public.duo_allow (
  id bigint generated always as identity primary key,
  class_id text unique references public.classes(id) on delete cascade,
  parent_id text unique references public.parents(id) on delete cascade,
  at timestamptz not null default now(),
  check ((class_id is null) <> (parent_id is null))
);
create table if not exists public.duo_rooms (
  id text primary key default public._id(),
  code text not null,
  channel text not null default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  host text not null references public.students(id) on delete cascade,
  guest text references public.students(id) on delete cascade,
  quest text not null check (quest in ('meti', 'tito', 'nahla', 'lumo')),
  hero text check (hero in ('meti', 'tito', 'nahla', 'lumo')), -- tokoh anak kedua; anak pertama selalu tokoh pemilik misi
  st jsonb not null default '{"ask": [], "got": [], "key": [], "lock": [false, false]}'::jsonb,
  at_host jsonb, at_guest jsonb,
  seen_host timestamptz not null default now(), seen_guest timestamptz,
  left_host boolean not null default false, left_guest boolean not null default false,
  fin_host boolean not null default false, fin_guest boolean not null default false,
  created_at timestamptz not null default now(),
  done_at timestamptz
);
create index if not exists duo_rooms_host on public.duo_rooms (host, created_at desc);
create index if not exists duo_rooms_guest on public.duo_rooms (guest, created_at desc);
create index if not exists duo_rooms_code on public.duo_rooms (code) where guest is null;
alter table public.duo_allow enable row level security;
alter table public.duo_rooms enable row level security;
revoke all on public.duo_allow, public.duo_rooms from anon, authenticated;

-- Apakah anak ini boleh main berdua (kelasnya atau salah satu akun orang tuanya menyalakan)
create or replace function public._duo_on(p_sid text) returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from students s join duo_allow a on a.class_id = s.class_id where s.id = p_sid)
    or exists (select 1 from parent_students p join duo_allow a on a.parent_id = p.parent_id where p.student_id = p_sid) $$;

-- Apakah dua anak ini boleh bermain bersama: sekelas, atau satu akun orang tua, dan sakelarnya menyala
create or replace function public._duo_pair(a text, b text) returns boolean
language sql stable security definer set search_path = public
as $$ select a <> b and (exists (select 1 from students x join students y on y.class_id = x.class_id join duo_allow d on d.class_id = x.class_id where x.id = a and y.id = b)
    or exists (select 1 from parent_students x join parent_students y on y.parent_id = x.parent_id join duo_allow d on d.parent_id = x.parent_id where x.student_id = a and y.student_id = b)) $$;

create or replace function public._duo_json(r public.duo_rooms, p_sid text) returns jsonb
language sql stable security definer set search_path = public
as $$ select jsonb_build_object('id', r.id, 'code', case when r.guest is null then r.code end, 'channel', r.channel, 'quest', r.quest, 'hero', r.hero,
    'side', case when r.host = p_sid then 0 else 1 end, 'joined', r.guest is not null, 'st', r.st, 'done', r.done_at is not null,
    'name', (select left(split_part(trim(s.name), ' ', 1), 14) from students s where s.id = case when r.host = p_sid then r.guest else r.host end),
    'at', case when r.host = p_sid then r.at_guest else r.at_host end,
    'left', case when r.host = p_sid then r.left_guest else r.left_host end,
    'away', case when r.host = p_sid then r.left_guest or r.seen_guest is null or r.seen_guest < now() - interval '40 seconds' else r.left_host or r.seen_host < now() - interval '40 seconds' end) $$;

/* ---------- Anak (kode kelas atau kode belajar + id siswa, seperti student_sync) ---------- */
-- Boleh main berdua atau tidak, dan ruang yang masih bisa dilanjutkan
create or replace function public.duo_state(p_code text, p_student_id text) returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare r duo_rooms; v boolean;
begin
  perform _student_in(p_code, p_student_id);
  v := _duo_on(p_student_id);
  if v then
    select * into r from duo_rooms d where ((d.host = p_student_id and not d.left_host and not d.fin_host) or (d.guest = p_student_id and not d.left_guest and not d.fin_guest))
      and d.guest is not null and d.created_at > now() - interval '3 hours' and _duo_pair(d.host, d.guest) order by d.created_at desc limit 1;
  end if;
  return jsonb_build_object('on', v, 'room', case when r.id is not null then _duo_json(r, p_student_id) end);
end $$;

create or replace function public.duo_open(p_code text, p_student_id text, p_quest text) returns jsonb
language plpgsql volatile security definer set search_path = public
as $$
declare r duo_rooms; c text; n int := 0;
begin
  perform _student_in(p_code, p_student_id);
  if not _duo_on(p_student_id) then raise exception 'Main berdua belum dinyalakan'; end if;
  if p_quest is null or p_quest not in ('meti', 'tito', 'nahla', 'lumo') then raise exception 'Tokoh tidak dikenal'; end if;
  if (select count(*) from duo_rooms where host = p_student_id and created_at > now() - interval '1 hour') >= 30 then raise exception 'Terlalu banyak kode. Coba lagi nanti'; end if;
  delete from duo_rooms where created_at < now() - interval '1 day';
  update duo_rooms set left_host = true where host = p_student_id and not left_host;
  update duo_rooms set left_guest = true where guest = p_student_id and not left_guest;
  loop
    c := lpad((abs(hashtext(gen_random_uuid()::text)) % 10000)::text, 4, '0'); n := n + 1;
    exit when n > 200 or not exists (select 1 from duo_rooms where code = c and guest is null and not left_host and created_at > now() - interval '15 minutes');
  end loop;
  insert into duo_rooms (code, host, quest) values (c, p_student_id, p_quest) returning * into r;
  return _duo_json(r, p_student_id);
end $$;

-- Kode salah, kode anak dari kelas lain, dan kode yang sudah lewat dijawab sama persis
create or replace function public.duo_join(p_code text, p_student_id text, p_room_code text) returns jsonb
language plpgsql volatile security definer set search_path = public
as $$
declare r duo_rooms;
begin
  perform _student_in(p_code, p_student_id);
  if not _duo_on(p_student_id) then raise exception 'Main berdua belum dinyalakan'; end if;
  perform _guard('duo', 60, 10, true);
  select * into r from duo_rooms d where d.code = trim(p_room_code) and d.guest is null and not d.left_host and d.created_at > now() - interval '15 minutes'
    and _duo_pair(d.host, p_student_id) order by d.created_at desc limit 1 for update;
  if r.id is null then perform _hit('duo', true); return jsonb_build_object('error', 'Kode tidak cocok. Periksa lagi, ya.'); end if;
  update duo_rooms set left_host = true where host = p_student_id and not left_host;
  update duo_rooms set left_guest = true where guest = p_student_id and not left_guest;
  update duo_rooms set guest = p_student_id, seen_guest = now() where id = r.id returning * into r;
  return _duo_json(r, p_student_id);
end $$;

revoke execute on function public._duo_on(text), public._duo_pair(text, text), public._duo_json(public.duo_rooms, text) from public, anon, authenticated;
revoke execute on function public.duo_state(text, text), public.duo_open(text, text, text), public.duo_join(text, text, text) from public;
grant execute on function public.duo_state(text, text), public.duo_open(text, text, text), public.duo_join(text, text, text) to anon, authenticated;

insert into public.schema_migrations (version, name) values ('045a', 'main berdua: ruang dan kode') on conflict (version) do nothing;
notify pgrst, 'reload schema';
