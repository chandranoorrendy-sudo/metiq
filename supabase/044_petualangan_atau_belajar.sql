/* 044 — Jalan mana yang lebih disukai anak: Petualangan atau Belajar (tab 🔬 Riset, khusus super admin).
 * admin_path_stats mengirim angka gabungan jawaban latihan kelas 1–6: round_id berawalan 'a' = Petualangan,
 * 'r' = Belajar. Tes dan asesmen tidak dihitung. Periode paling awal dimulai pada hari pertama Petualangan
 * dipakai, supaya kedua jalan dibandingkan pada waktu yang sama. Tidak mengirim nama atau kode.
 * Hanya membaca data, tidak mengubah apa pun. Jalankan setelah 014a.
 * p_from, p_to: milidetik (periode); p_off: selisih zona waktu browser dalam milidetik (WIB = 25200000).
 */
create or replace function public.admin_path_stats(p_token text, p_from bigint, p_to bigint, p_off bigint default 25200000)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare
  t text := _tid(p_token);
  now_ms bigint := (extract(epoch from now()) * 1000)::bigint;
  v_first bigint;
  res jsonb;
begin
  if not _is_admin(t) then raise exception 'Hanya admin yang bisa melihat statistik ini'; end if;
  if p_to is null or p_to <= 0 then p_to := now_ms; end if;
  select min(ts) into v_first from answers where round_id like 'a%' and ts > 0;
  if v_first is null then return jsonb_build_object('first', null); end if;
  p_from := greatest(coalesce(p_from, 0), ((v_first + p_off) / 86400000) * 86400000 - p_off);

  with a as (
    select student_id sid, left(round_id, 1) src, skill, ok, ts, (ts + p_off) / 86400000 d,
      least(greatest(coalesce(ms, 0), 0), 180000) ms, coalesce(substring(skill from '^[2-6]'), '1')::int g
    from answers
    where ts between p_from and p_to and (round_id like 'a%' or round_id like 'r%')
      and skill ~ '^[2-6]?[A-Z][0-9]+[a-z]?$')
  select jsonb_build_object(
    'first', v_first,
    'from', p_from,
    -- satu baris per anak (tanpa identitas): soal, benar, waktu, hari, keterampilan di Belajar lalu di Petualangan, jalan pertama
    'per', coalesce((select jsonb_agg(jsonb_build_array(rn, rok, rms, rd, rs, an, aok, ams, ad, asn, f)) from (
      select count(*) filter (where src = 'r') rn, count(*) filter (where src = 'r' and ok) rok,
        coalesce(sum(ms) filter (where src = 'r'), 0) rms, count(distinct d) filter (where src = 'r') rd,
        count(distinct skill) filter (where src = 'r') rs,
        count(*) filter (where src = 'a') an, count(*) filter (where src = 'a' and ok) aok,
        coalesce(sum(ms) filter (where src = 'a'), 0) ams, count(distinct d) filter (where src = 'a') ad,
        count(distinct skill) filter (where src = 'a') asn, (array_agg(src order by ts))[1] f
      from a group by sid) x), '[]'::jsonb),
    'daily', coalesce((select jsonb_agg(jsonb_build_object('d', d, 'r', r, 'a', aa) order by d) from (
      select d, count(distinct sid) filter (where src = 'r') r, count(distinct sid) filter (where src = 'a') aa
      from a group by d) x), '[]'::jsonb),
    'grades', coalesce((select jsonb_agg(jsonb_build_object('g', g, 'rs', rs, 'as', asn, 'rn', rn, 'an', an, 'rok', rok, 'aok', aok) order by g) from (
      select g, count(distinct sid) filter (where src = 'r') rs, count(distinct sid) filter (where src = 'a') asn,
        count(*) filter (where src = 'r') rn, count(*) filter (where src = 'a') an,
        count(*) filter (where src = 'r' and ok) rok, count(*) filter (where src = 'a' and ok) aok
      from a group by g) x), '[]'::jsonb)
  ) into res;
  return res;
end $$;

revoke execute on function public.admin_path_stats(text, bigint, bigint, bigint) from public;
grant execute on function public.admin_path_stats(text, bigint, bigint, bigint) to anon, authenticated;

create table if not exists public.schema_migrations (
  version text primary key,
  name text not null,
  applied_at timestamptz not null default now()
);
alter table public.schema_migrations enable row level security;
revoke all on table public.schema_migrations from anon, authenticated;
insert into public.schema_migrations (version, name)
values ('044', 'petualangan atau belajar')
on conflict (version) do nothing;

notify pgrst, 'reload schema';
