/* 045b — Main berdua: kemajuan bersama, keluar, dan sakelar guru/orang tua. Jalankan setelah 045a. */

-- Kabar dari satu anak: menambah benda, kunci, dan soal tugu, lalu menerima keadaan bersama. Isinya hanya bertambah,
-- jadi kabar yang terlambat atau terkirim dua kali tidak merusak apa pun.
-- p_add: { ask: [], got: [], key: [], lock: true, meet: true, help: true, fin: true, out: true, at: [x, z] }
create or replace function public.duo_sync(p_code text, p_student_id text, p_room text, p_hero text, p_add jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public
as $$
declare r duo_rooms; me int; oth int; givers text[]; a jsonb := coalesce(p_add, '{}'::jsonb); ask text[]; got text[]; k text[]; lk boolean[]; away boolean; at jsonb;
begin
  perform _student_in(p_code, p_student_id);
  if pg_column_size(a) > 4000 or jsonb_typeof(a) <> 'object' then raise exception 'Data tidak sah'; end if;
  select * into r from duo_rooms where id = p_room and p_student_id in (host, guest) for update;
  if r.id is null or r.created_at < now() - interval '4 hours' then raise exception 'Permainan berdua sudah selesai'; end if;
  me := case when r.host = p_student_id then 0 else 1 end; oth := 1 - me;
  if (case when me = 0 then r.left_host else r.left_guest end) then raise exception 'Permainan berdua sudah selesai'; end if;
  if (r.guest is not null and not _duo_pair(r.host, r.guest)) or not _duo_on(p_student_id) then raise exception 'Main berdua sudah dimatikan'; end if;
  if me = 1 and r.hero is null and p_hero in ('meti', 'tito', 'nahla', 'lumo') and p_hero <> r.quest then r.hero := p_hero; end if;
  away := case when me = 0 then r.left_guest or r.seen_guest is null or r.seen_guest < now() - interval '40 seconds' else r.left_host or r.seen_host < now() - interval '40 seconds' end;
  if r.guest is not null and r.hero is not null and r.done_at is null then
    givers := array_remove(array['meti', 'tito', 'nahla', 'lumo'], r.quest);
    -- tokoh anak kedua ikut bermain, jadi bendanya langsung boleh dikumpulkan dan kuncinya terbuka sendiri
    select array_agg(distinct x) into ask from (select jsonb_array_elements_text(r.st->'ask') x union select jsonb_array_elements_text(case when jsonb_typeof(a->'ask') = 'array' then a->'ask' else '[]' end) union select r.hero) q where x = any(givers);
    select coalesce(array_agg(distinct x), '{}') into got from (select jsonb_array_elements_text(r.st->'got') x union select jsonb_array_elements_text(case when jsonb_typeof(a->'got') = 'array' then a->'got' else '[]' end)) q
      where x ~ '^[a-z]+[0-2]$' and left(x, -1) = any(ask);
    select coalesce(array_agg(distinct x), '{}') into k from (select jsonb_array_elements_text(r.st->'key') x union select jsonb_array_elements_text(case when jsonb_typeof(a->'key') = 'array' then a->'key' else '[]' end) union select r.hero) q
      where x = any(givers) and array[x || '0', x || '1', x || '2'] <@ got;
    lk := array[(r.st->'lock'->>0)::boolean, (r.st->'lock'->>1)::boolean];
    if array_length(k, 1) = 3 then
      if a->>'lock' = 'true' then lk[me + 1] := true; end if;
      if a->>'help' = 'true' and away and lk[me + 1] then lk[oth + 1] := true; r.done_at := now(); end if; -- teman terputus: maskot menggantikannya
      if a->>'meet' = 'true' and lk[1] and lk[2] then r.done_at := now(); end if;
    end if;
    r.st := jsonb_build_object('ask', to_jsonb(ask), 'got', to_jsonb(got), 'key', to_jsonb(k), 'lock', to_jsonb(lk));
  end if;
  at := case when jsonb_typeof(a->'at') = 'array' and jsonb_array_length(a->'at') = 2 and jsonb_typeof(a->'at'->0) = 'number' and jsonb_typeof(a->'at'->1) = 'number' then a->'at' end;
  update duo_rooms set hero = r.hero, st = r.st, done_at = r.done_at,
    at_host = case when me = 0 then coalesce(at, at_host) else at_host end, at_guest = case when me = 1 then coalesce(at, at_guest) else at_guest end,
    seen_host = case when me = 1 then seen_host when a->>'out' = 'true' then now() - interval '1 hour' else now() end,
    seen_guest = case when me = 0 then seen_guest when a->>'out' = 'true' then now() - interval '1 hour' else now() end,
    fin_host = fin_host or (me = 0 and r.done_at is not null and a->'fin' is not distinct from 'true'::jsonb), fin_guest = fin_guest or (me = 1 and r.done_at is not null and a->'fin' is not distinct from 'true'::jsonb)
  where id = r.id returning * into r;
  return _duo_json(r, p_student_id);
end $$;

create or replace function public.duo_leave(p_code text, p_student_id text, p_room text) returns void
language plpgsql volatile security definer set search_path = public
as $$
begin
  perform _student_in(p_code, p_student_id);
  update duo_rooms set left_host = left_host or host = p_student_id, left_guest = left_guest or coalesce(guest = p_student_id, false) where id = p_room and p_student_id in (host, guest);
end $$;

/* ---------- Sakelar orang dewasa. p_on kosong = hanya membaca ---------- */
create or replace function public.duo_class(p_token text, p_class_id text, p_on boolean default null) returns boolean
language plpgsql volatile security definer set search_path = public
as $$
begin
  if not exists (select 1 from classes where id = p_class_id) or not _can_class(_tid(p_token), p_class_id) then raise exception 'Kelas tidak ditemukan'; end if;
  if p_on then insert into duo_allow (class_id) values (p_class_id) on conflict (class_id) do nothing;
  elsif not p_on then delete from duo_allow where class_id = p_class_id; end if;
  return exists (select 1 from duo_allow where class_id = p_class_id);
end $$;

create or replace function public.duo_parent(p_token text, p_on boolean default null) returns boolean
language plpgsql volatile security definer set search_path = public
as $$
declare p text := _pid(p_token);
begin
  if p_on then insert into duo_allow (parent_id) values (p) on conflict (parent_id) do nothing;
  elsif not p_on then delete from duo_allow where parent_id = p; end if;
  return exists (select 1 from duo_allow where parent_id = p);
end $$;

revoke execute on function public.duo_sync(text, text, text, text, jsonb), public.duo_leave(text, text, text), public.duo_class(text, text, boolean), public.duo_parent(text, boolean) from public;
grant execute on function public.duo_sync(text, text, text, text, jsonb), public.duo_leave(text, text, text), public.duo_class(text, text, boolean), public.duo_parent(text, boolean) to anon, authenticated;

insert into public.schema_migrations (version, name) values ('045b', 'main berdua: kemajuan dan sakelar') on conflict (version) do nothing;
notify pgrst, 'reload schema';
