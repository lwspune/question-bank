-- 0345_data_snapshots.sql
--
-- Data API, phase 3: the nightly SNAPSHOT FILE of each licensed exam
-- (2026-12-11). A partner loads an exam once from its snapshot, then applies
-- /v1/changes every night (partner guide, "Keeping in sync":
-- https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX).
--
-- ONE FILE PER EXAM, shared by every partner licensed for it (owner,
-- 2026-12-11): the shared set does not depend on the partner, so one build a
-- night serves them all. Per-partner copies wait for leak markers (phase 6).
--
-- THE FILES live in a PRIVATE Supabase Storage bucket, not S3 (owner,
-- 2026-12-11): a Supabase signed link lasts its full 24 hours, where an S3
-- link signed with the server's temporary AWS credentials dies with them, and
-- the AWS toolkit would not fit the server bundle (244 of 249 MB). The bucket
-- has no policies, so only the service role reads it; partners get signed links.
--
-- THE CURSOR a file carries is the feed position taken BEFORE its questions
-- are read (data_snapshot_head). Every change below it is in the file; an
-- edit made while the file was being read sits above it and arrives again in
-- /v1/changes, where replaying an upsert is harmless. Taken AFTER the read,
-- an edit made during it could fall below the cursor and never reach the
-- partner. The head is the exam's last change below the oldest running
-- transaction (the feed's own horizon, migration 0344), never below the
-- prune floor, so a fresh cursor is never already expired.
--
-- WHICH EXAMS are built each night: data_snapshot_due, those an ACTIVE
-- partner holds today (IST) with no file built since 00:00 IST. The build
-- runs at 00:30 IST from the AWS stack (scripts/aws/prod-template.mjs,
-- DataSnapshotRule); `npm run data:snapshots` builds by hand.
--
-- The last 3 files per exam are kept (lib/dataApi/snapshot.ts SNAPSHOT_KEEP).
-- Spec: tests/data-api-snapshot.integration.test.ts.

create table public.data_snapshots (
  id             bigint generated always as identity primary key,
  exam_id        uuid not null references public.exams(id) on delete cascade,
  built_at       timestamptz not null,
  path           text not null unique
                 check (path ~ '^[0-9a-f-]{36}/[0-9]{8}T[0-9]{6}Z\.jsonl\.gz$'),
  question_count integer not null check (question_count >= 0),
  bytes          bigint not null check (bytes > 0),
  sha256         text not null check (sha256 ~ '^[0-9a-f]{64}$'),
  cursor_xid     xid8 not null,
  cursor_id      bigint not null check (cursor_id >= 0),
  created_at     timestamptz not null default now()
);

create index data_snapshots_exam_built on public.data_snapshots (exam_id, built_at desc, id desc);

alter table public.data_snapshots enable row level security;
revoke all on public.data_snapshots from anon, authenticated;

-- The feed position a snapshot starts from.
create function public.data_snapshot_head(p_exam_id uuid)
returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v_horizon xid8 := pg_snapshot_xmin(pg_current_snapshot());
  v_xid     xid8   := '0'::xid8;
  v_id      bigint := 0;
  r         record;
begin
  if p_exam_id is null then
    raise exception 'exam is required' using errcode = '22023';
  end if;

  select d.xid, d.id into r
    from public.data_changes d
   where d.exam_id = p_exam_id and d.xid < v_horizon
   order by d.xid desc, d.id desc
   limit 1;
  if found then
    v_xid := r.xid;
    v_id := r.id;
  end if;

  select f.xid, f.change_id as id into r from public.data_feed_floor f;
  if found and (r.xid, r.id) > (v_xid, v_id) then
    v_xid := r.xid;
    v_id := r.id;
  end if;

  return jsonb_build_object('xid', v_xid::text, 'id', v_id);
end $$;

-- The exams to build tonight.
create function public.data_snapshot_due(p_now timestamptz default null)
returns setof uuid
language sql stable security definer set search_path = public, pg_temp as $$
  with t as (
    select (coalesce(p_now, now()) at time zone 'Asia/Kolkata')::date as today
  )
  select distinct g.exam_id
    from public.data_partner_grants g
    join public.data_partners p on p.id = g.partner_id
    cross join t
   where p.status = 'active'
     and (p.licence_ends_on is null or p.licence_ends_on >= t.today)
     and t.today between g.starts_on and g.ends_on
     and not exists (
       select 1 from public.data_snapshots s
        where s.exam_id = g.exam_id
          and s.built_at >= (t.today::timestamp at time zone 'Asia/Kolkata')
     )
   order by 1
$$;

revoke all on function public.data_snapshot_head(uuid) from public, anon, authenticated;
revoke all on function public.data_snapshot_due(timestamptz) from public, anon, authenticated;
grant execute on function public.data_snapshot_head(uuid) to service_role;
grant execute on function public.data_snapshot_due(timestamptz) to service_role;

-- The files. 100 MB each at most: the biggest exam measured 4.3 MB (SSC CGL, 2026-12-11).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('data-snapshots', 'data-snapshots', false, 104857600, array['application/gzip'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
