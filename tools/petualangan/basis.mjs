// Basis data uji di komputer ini: semua berkas supabase/*.sql dijalankan di PGlite (Postgres dalam Node). Tidak menyentuh data asli.
import { PGlite } from '@electric-sql/pglite'; import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export async function makeDb() {
  const db = new PGlite({ extensions: { pgcrypto } }), fail = [];
  await db.exec(`create role anon; create role authenticated; create role service_role; create schema if not exists extensions; create schema if not exists auth; create table auth.users(id uuid primary key, email text, raw_user_meta_data jsonb, raw_app_meta_data jsonb, email_confirmed_at timestamptz);
    create function auth.uid() returns uuid language sql stable as 'select null::uuid'; create function auth.jwt() returns jsonb language sql stable as $$ select '{}'::jsonb $$; create extension if not exists pgcrypto schema extensions; create schema net; create table net._http_response(id bigint, status_code int, content text, content_type text, timed_out boolean, error_msg text, created timestamptz); create function net.http_post(url text, body jsonb default null, params jsonb default null, headers jsonb default null, timeout_milliseconds int default 0) returns bigint language sql as 'select 0::bigint';`);
  const d = path.join(ROOT, 'supabase'), files = ['schema.sql', ...fs.readdirSync(d).filter((f) => /^\d.*\.sql$/.test(f) && !/^(010|011|023)_/.test(f)).sort()];
  for (const f of files) try { await db.exec(fs.readFileSync(path.join(d, f), 'utf8').replace(/create extension[^;]*pg_(net|cron)[^;]*;/gi, '')); } catch (e) { fail.push(f + ': ' + e.message); await db.exec('rollback').catch(() => {}); }
  return { db, fail };
}
