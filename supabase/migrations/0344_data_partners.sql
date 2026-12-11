-- 0344_data_partners.sql
--
-- Data API, phase 1: the database layer for DATA PARTNERS, companies that
-- license the PYQ bank for their own apps (2026-12-11). They log in at
-- data.pyqvault.com, see their exams and keys, and pull questions by API:
-- one snapshot file per exam, then a nightly feed of what changed. The API
-- itself (phase 2), the snapshot files (phase 3) and the portal (phase 4)
-- come later; this migration is the part every one of them leans on.
--
-- WHAT IS SHARED: past-year questions (question_kind 'pyq') that are PUBLIC,
-- not publish_blocked, and not matched by a data_never_shared rule. That
-- table ships EMPTY: the owner decides its rows later (2026-12-11). Until
-- then the exam grants alone decide what a partner gets.
--
-- THE CHANGE LOG is written by TRIGGERS, not by the code that edits, because
-- the bank is written by many paths (ingest scripts over psql, the admin
-- edit page, bulk fixes like 2026-12-11's dollar-sign repair) and an API
-- that missed one would leave a partner serving a wrong answer forever.
-- The triggers react ONLY to what a partner receives. answer stats, search
-- text, plain_text, derived_* and animated solutions change daily and are
-- ignored, so the UPDATE trigger is ROW-level with a column list: an update
-- that touches none of those columns never queues it. (A statement-level
-- UPDATE trigger would need transition tables, which Postgres captures for
-- EVERY update of the table, including a bulk plain_text backfill of the
-- whole bank on this 1 GB instance.) INSERT and DELETE are statement-level,
-- set-based, so a 3,000-question ingest is one insert into the log.
--
-- THE FEED ORDER is (xid, id), read only below the oldest transaction still
-- running (pg_snapshot_xmin). An identity id alone is NOT a safe cursor:
-- ids are handed out at insert, transactions commit in another order, so a
-- reader could pass id 105 while 104's transaction is still open and never
-- see 104. Every row below xmin is committed, and every row not yet visible
-- has an xid at or above it, so the stream has no gaps. A long transaction
-- delays the feed; it never loses a change.
--
-- VERSIONS: the partner guide promises each question a version that goes
-- up by 1 per change, and an updated_at. The bank has neither, so
-- data_question_versions keeps them, bumped by a trigger on the log itself.
--
-- KEYS are stored as a sha256 hash plus a short prefix for display; the raw
-- key is shown once, at creation, and never stored. Every API call goes
-- through data_api_authorize, which checks key, licence, exam grant, the
-- 01:00-04:00 IST sync window for the feed, 60 calls a minute per key and
-- the daily caps per company, and logs the call. The error codes and limits
-- are the partner guide's: https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
--
-- Spec: tests/data-api.integration.test.ts.

-- ─── Partners, logins, grants, keys ────────────────────────────────────────

create table public.data_partners (
  id              uuid primary key default gen_random_uuid(),
  name            text not null check (length(btrim(name)) between 1 and 120),
  contact_email   text not null check (contact_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  -- suspended = paused (an unpaid invoice): keep the data. ended = delete it.
  status          text not null default 'active' check (status in ('active', 'suspended', 'ended')),
  licence_ends_on date,
  notes           text check (notes is null or length(notes) <= 2000),
  created_at      timestamptz not null default now()
);

create table public.data_partner_members (
  partner_id uuid not null references public.data_partners(id) on delete cascade,
  user_id    uuid not null references auth.users(id) on delete cascade,
  role       text not null default 'member' check (role in ('owner', 'member')),
  created_at timestamptz not null default now(),
  primary key (partner_id, user_id)
);
create index data_partner_members_user_idx on public.data_partner_members (user_id);

create table public.data_partner_grants (
  id         uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.data_partners(id) on delete cascade,
  exam_id    uuid not null references public.exams(id) on delete restrict,
  starts_on  date not null default current_date,
  ends_on    date not null,
  created_at timestamptz not null default now(),
  check (ends_on >= starts_on),
  unique (partner_id, exam_id)
);

create table public.data_api_keys (
  id           uuid primary key default gen_random_uuid(),
  partner_id   uuid not null references public.data_partners(id) on delete cascade,
  name         text not null check (length(btrim(name)) between 1 and 60),
  key_prefix   text not null check (key_prefix ~ '^[A-Za-z0-9_]{8,16}$'),
  key_hash     text not null unique check (key_hash ~ '^[0-9a-f]{64}$'),
  created_by   uuid references auth.users(id) on delete set null,
  created_at   timestamptz not null default now(),
  last_used_at timestamptz,
  revoked_at   timestamptz
);
create index data_api_keys_partner_idx on public.data_api_keys (partner_id);

-- Every call that came with a known key. An unknown key is not logged: it
-- belongs to nobody, and logging it would let anyone write rows here.
create table public.data_api_requests (
  id         bigint generated always as identity primary key,
  key_id     uuid references public.data_api_keys(id) on delete set null,
  partner_id uuid not null references public.data_partners(id) on delete cascade,
  endpoint   text not null check (endpoint in ('exams', 'snapshot', 'changes', 'question')),
  exam_id    uuid,
  outcome    text not null,
  rows       integer check (rows is null or rows >= 0),
  at         timestamptz not null default now()
);
create index data_api_requests_key_at_idx on public.data_api_requests (key_id, at);
create index data_api_requests_partner_at_idx on public.data_api_requests (partner_id, endpoint, at);

-- ─── What is never shared ──────────────────────────────────────────────────

create table public.data_never_shared (
  id         uuid primary key default gen_random_uuid(),
  exam_id    uuid not null references public.exams(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete cascade,
  year_from  integer,
  year_to    integer,
  reason     text not null check (length(btrim(reason)) between 1 and 300),
  created_at timestamptz not null default now(),
  check (year_from is null or year_to is null or year_to >= year_from)
);

create function private.data_rule_matches(
  r_exam uuid, r_subject uuid, r_from integer, r_to integer,
  q_exam uuid, q_subject uuid, q_year integer
) returns boolean language sql immutable as $$
  select r_exam = q_exam
     and (r_subject is null or r_subject = q_subject)
     and (r_from is null or q_year >= r_from)
     and (r_to is null or q_year <= r_to)
$$;

create function private.data_is_shared(
  p_kind public.question_kind, p_visibility public.visibility, p_blocked text,
  p_exam uuid, p_subject uuid, p_year integer
) returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select p_kind = 'pyq' and p_visibility = 'PUBLIC' and p_blocked is null
     and not exists (
       select 1 from public.data_never_shared r
        where private.data_rule_matches(r.exam_id, r.subject_id, r.year_from, r.year_to, p_exam, p_subject, p_year)
     )
$$;

-- What a snapshot may contain (phase 3). Service role only.
create view public.data_shared_questions with (security_invoker = true) as
  select q.id, q.exam_id, q.subject_id
    from public.questions q
   where private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year);

-- ─── The change log ────────────────────────────────────────────────────────

create table public.data_changes (
  id          bigint generated always as identity primary key,
  xid         xid8 not null default pg_current_xact_id(),
  question_id uuid not null,  -- no FK: a deleted question keeps its remove row
  exam_id     uuid not null,
  action      text not null check (action in ('upsert', 'remove')),
  reasons     text[] not null check (
    cardinality(reasons) >= 1
    and reasons <@ array['added', 'answer_changed', 'text_changed', 'solution_changed', 'figure_changed',
                         'classification_changed', 'details_changed', 'free_mark', 'no_longer_shared']
  ),
  changed_at  timestamptz not null default clock_timestamp()
);
create index data_changes_feed_idx on public.data_changes (exam_id, xid, id);

create table public.data_question_versions (
  question_id uuid primary key,
  version     integer not null check (version >= 1),
  updated_at  timestamptz not null
);

-- The newest feed position ever pruned: a cursor below it has lost changes.
create table public.data_feed_floor (
  singleton boolean primary key default true check (singleton),
  xid       xid8 not null,
  change_id bigint not null
);

create function private.data_bump_versions() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  insert into public.data_question_versions as v (question_id, version, updated_at)
  select question_id, count(*), max(changed_at)
    from new_changes where action = 'upsert'
   group by question_id
  on conflict (question_id) do update
     set version = v.version + excluded.version, updated_at = excluded.updated_at;
  return null;
end $$;
create trigger data_changes_bump_versions
  after insert on public.data_changes referencing new table as new_changes
  for each statement execute function private.data_bump_versions();

-- questions: INSERT (statement-level)
create function private.data_log_question_insert() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  insert into public.data_changes (question_id, exam_id, action, reasons)
  select n.id, n.exam_id, 'upsert', array['added']
    from new_rows n
   where private.data_is_shared(n.question_kind, n.visibility, n.publish_blocked, n.exam_id, n.subject_id, n.pyq_year)
   order by n.id;
  return null;
end $$;
create trigger questions_data_log_insert
  after insert on public.questions referencing new table as new_rows
  for each statement execute function private.data_log_question_insert();

-- questions: DELETE (statement-level)
create function private.data_log_question_delete() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  insert into public.data_changes (question_id, exam_id, action, reasons)
  select o.id, o.exam_id, 'remove', array['no_longer_shared']
    from old_rows o
   where private.data_is_shared(o.question_kind, o.visibility, o.publish_blocked, o.exam_id, o.subject_id, o.pyq_year)
   order by o.id;
  return null;
end $$;
create trigger questions_data_log_delete
  after delete on public.questions referencing old table as old_rows
  for each statement execute function private.data_log_question_delete();

-- questions: UPDATE (row-level, payload columns only)
create function private.data_log_question_update() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_was boolean := private.data_is_shared(old.question_kind, old.visibility, old.publish_blocked, old.exam_id, old.subject_id, old.pyq_year);
  v_now boolean := private.data_is_shared(new.question_kind, new.visibility, new.publish_blocked, new.exam_id, new.subject_id, new.pyq_year);
  v_reasons text[];
begin
  if v_was and (not v_now or old.exam_id <> new.exam_id) then
    insert into public.data_changes (question_id, exam_id, action, reasons)
    values (old.id, old.exam_id, 'remove', array['no_longer_shared']);
  end if;
  if v_now and (not v_was or old.exam_id <> new.exam_id) then
    insert into public.data_changes (question_id, exam_id, action, reasons)
    values (new.id, new.exam_id, 'upsert', array['added']);
  elsif v_was and v_now then
    v_reasons := array_remove(array[
      case when (old.text, old.context) is distinct from (new.text, new.context) then 'text_changed' end,
      case when old.solution is distinct from new.solution then 'solution_changed' end,
      case when (old.image_url, old.solution_image_url) is distinct from (new.image_url, new.solution_image_url)
           then 'figure_changed' end,
      case when (old.numeric_answer, old.numeric_answer_max) is distinct from (new.numeric_answer, new.numeric_answer_max)
           then 'answer_changed' end,
      case when (old.subject_id, old.chapter_id, old.subtopic_id, old.difficulty)
                is distinct from (new.subject_id, new.chapter_id, new.subtopic_id, new.difficulty)
           then 'classification_changed' end,
      -- The sitting and the format are all a partner receives of these; marks,
      -- question numbers and set ids are not in the payload, so they log nothing.
      case when (old.pyq_year, old.pyq_month, old.pyq_note, old.question_format)
                is distinct from (new.pyq_year, new.pyq_month, new.pyq_note, new.question_format)
           then 'details_changed' end,
      case when old.cancelled_note is distinct from new.cancelled_note then 'free_mark' end
    ], null);
    if cardinality(v_reasons) > 0 then
      insert into public.data_changes (question_id, exam_id, action, reasons)
      values (new.id, new.exam_id, 'upsert', v_reasons);
    end if;
  end if;
  return null;
end $$;
create trigger questions_data_log_update
  after update of text, context, solution, image_url, solution_image_url, numeric_answer, numeric_answer_max,
                  subject_id, chapter_id, subtopic_id, difficulty, pyq_year, pyq_month, pyq_note,
                  question_format, cancelled_note,
                  exam_id, visibility, question_kind, publish_blocked
  on public.questions
  for each row execute function private.data_log_question_update();

-- options: INSERT and DELETE (statement-level), UPDATE (row-level)
create function private.data_log_option_set() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  -- An option added or dropped changes what the question says. Options
  -- written in the SAME transaction as their question's own log row (an
  -- ingest in one transaction) add nothing a partner needs.
  insert into public.data_changes (question_id, exam_id, action, reasons)
  select q.id, q.exam_id, 'upsert', array['text_changed']
    from public.questions q
   where q.id in (select question_id from changed_options)
     and private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year)
     and not exists (
       select 1 from public.data_changes c
        where c.exam_id = q.exam_id and c.xid = pg_current_xact_id() and c.question_id = q.id
     )
   order by q.id;
  return null;
end $$;
create trigger options_data_log_insert
  after insert on public.options referencing new table as changed_options
  for each statement execute function private.data_log_option_set();
create trigger options_data_log_delete
  after delete on public.options referencing old table as changed_options
  for each statement execute function private.data_log_option_set();

create function private.data_log_option_update() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_reasons text[] := array_remove(array[
    case when old.is_correct is distinct from new.is_correct then 'answer_changed' end,
    case when (old.text, old.label, old.question_id) is distinct from (new.text, new.label, new.question_id)
         then 'text_changed' end,
    case when old.image_url is distinct from new.image_url then 'figure_changed' end
  ], null);
begin
  if cardinality(v_reasons) = 0 then return null; end if;
  insert into public.data_changes (question_id, exam_id, action, reasons)
  select q.id, q.exam_id, 'upsert', v_reasons
    from public.questions q
   where q.id in (old.question_id, new.question_id)
     and private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year);
  return null;
end $$;
create trigger options_data_log_update
  after update of text, label, is_correct, image_url, question_id on public.options
  for each row execute function private.data_log_option_update();

-- taxonomy renames: every shared question under the renamed node
-- One branch per table, each led by exam_id (or subtopic_id) so it rides an
-- existing index (questions_public_chapter_idx, questions_subtopic_kind_idx):
-- a CASE in the WHERE would scan every question on any rename. A shared
-- question is always PUBLIC, which the partial index needs to hear.
create function private.data_log_taxonomy_rename() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_ids uuid[];
begin
  if tg_table_name = 'exams' then
    select array_agg(q.id order by q.id) into v_ids from public.questions q
     where q.visibility = 'PUBLIC' and q.exam_id = new.id;
  elsif tg_table_name = 'subjects' then
    select array_agg(q.id order by q.id) into v_ids from public.questions q
     where q.visibility = 'PUBLIC' and q.exam_id = new.exam_id and q.subject_id = new.id;
  elsif tg_table_name = 'chapters' then
    select array_agg(q.id order by q.id) into v_ids from public.questions q
     where q.visibility = 'PUBLIC' and q.chapter_id = new.id
       and q.exam_id = (select s.exam_id from public.subjects s where s.id = new.subject_id);
  else
    select array_agg(q.id order by q.id) into v_ids from public.questions q where q.subtopic_id = new.id;
  end if;
  if v_ids is null then return null; end if;

  insert into public.data_changes (question_id, exam_id, action, reasons)
  select q.id, q.exam_id, 'upsert', array['classification_changed']
    from public.questions q
   where q.id = any(v_ids)
     and private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year)
   order by q.id;
  return null;
end $$;
create trigger exams_data_log_rename after update of name on public.exams
  for each row when (old.name is distinct from new.name)
  execute function private.data_log_taxonomy_rename();
create trigger subjects_data_log_rename after update of name on public.subjects
  for each row when (old.name is distinct from new.name)
  execute function private.data_log_taxonomy_rename();
create trigger chapters_data_log_rename after update of name, subject_id on public.chapters
  for each row when (old.name is distinct from new.name or old.subject_id is distinct from new.subject_id)
  execute function private.data_log_taxonomy_rename();
create trigger subtopics_data_log_rename after update of name, chapter_id on public.subtopics
  for each row when (old.name is distinct from new.name or old.chapter_id is distinct from new.chapter_id)
  execute function private.data_log_taxonomy_rename();

-- never-shared rules: adding one removes its questions, lifting one adds them back
create function private.data_log_rule_added() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  insert into public.data_changes (question_id, exam_id, action, reasons)
  select q.id, q.exam_id, 'remove', array['no_longer_shared']
    from public.questions q
   where q.exam_id in (select exam_id from new_rules)
     and q.question_kind = 'pyq' and q.visibility = 'PUBLIC' and q.publish_blocked is null
     and exists (select 1 from new_rules r
                  where private.data_rule_matches(r.exam_id, r.subject_id, r.year_from, r.year_to, q.exam_id, q.subject_id, q.pyq_year))
     and not exists (select 1 from public.data_never_shared r
                      where r.id not in (select id from new_rules)
                        and private.data_rule_matches(r.exam_id, r.subject_id, r.year_from, r.year_to, q.exam_id, q.subject_id, q.pyq_year))
   order by q.id;
  return null;
end $$;
create trigger data_never_shared_added
  after insert on public.data_never_shared referencing new table as new_rules
  for each statement execute function private.data_log_rule_added();

create function private.data_log_rule_lifted() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  insert into public.data_changes (question_id, exam_id, action, reasons)
  select q.id, q.exam_id, 'upsert', array['added']
    from public.questions q
   where q.exam_id in (select exam_id from old_rules)
     and exists (select 1 from old_rules r
                  where private.data_rule_matches(r.exam_id, r.subject_id, r.year_from, r.year_to, q.exam_id, q.subject_id, q.pyq_year))
     and private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year)
   order by q.id;
  return null;
end $$;
create trigger data_never_shared_lifted
  after delete on public.data_never_shared referencing old table as old_rules
  for each statement execute function private.data_log_rule_lifted();

create function private.data_rule_no_edit() returns trigger language plpgsql as $$
begin
  raise exception 'a never-shared rule cannot be edited: delete the rule and add a new one'
    using errcode = '22023';
end $$;
create trigger data_never_shared_no_edit before update on public.data_never_shared
  for each row execute function private.data_rule_no_edit();

-- ─── The feed reader and pruning ───────────────────────────────────────────

create function public.data_api_changes(
  p_exam_id uuid, p_after_xid xid8, p_after_id bigint, p_limit integer default 500
) returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v_horizon xid8 := pg_snapshot_xmin(pg_current_snapshot());
  v_floor    record;
  v_rows     jsonb;
  v_count    integer;
  v_last_xid text;
  v_last_id  bigint;
begin
  if p_exam_id is null or p_after_xid is null or p_after_id is null then
    raise exception 'exam and cursor are required' using errcode = '22023';
  end if;
  if p_limit is null or p_limit < 1 or p_limit > 1000 then
    raise exception 'p_limit must be 1 to 1000' using errcode = '22023';
  end if;

  select xid, change_id into v_floor from public.data_feed_floor;
  if found and (p_after_xid, p_after_id) < (v_floor.xid, v_floor.change_id) then
    return jsonb_build_object('ok', false, 'error', 'cursor_expired');
  end if;

  -- One page plus one row: the extra row only says whether there is more.
  select coalesce(jsonb_agg(jsonb_build_object(
           'question_id', question_id, 'action', action, 'reasons', to_jsonb(reasons), 'changed_at', changed_at
         ) order by rn) filter (where rn <= p_limit), '[]'::jsonb),
         count(*),
         (array_agg(xid::text order by rn desc) filter (where rn <= p_limit))[1],
         (array_agg(id order by rn desc) filter (where rn <= p_limit))[1]
    into v_rows, v_count, v_last_xid, v_last_id
    from (
      select c.*, row_number() over (order by c.xid, c.id) rn
        from (
          select d.id, d.xid, d.question_id, d.action, d.reasons, d.changed_at
            from public.data_changes d
           where d.exam_id = p_exam_id
             and (d.xid, d.id) > (p_after_xid, p_after_id)
             and d.xid < v_horizon
           order by d.xid, d.id
           limit p_limit + 1
        ) c
    ) p;

  return jsonb_build_object(
    'ok', true,
    'changes', v_rows,
    'has_more', v_count > p_limit,
    'next_xid', coalesce(v_last_xid, p_after_xid::text),
    'next_id', coalesce(v_last_id, p_after_id)
  );
end $$;

create function public.data_prune_logs(p_before timestamptz default now() - interval '90 days')
returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_changes  integer;
  v_requests integer;
begin
  with del as (
    delete from public.data_changes where changed_at < p_before returning xid, id
  ), top as (
    select xid, id from del order by xid desc, id desc limit 1
  ), floor_up as (
    insert into public.data_feed_floor (singleton, xid, change_id)
    select true, xid, id from top
    on conflict (singleton) do update
       set xid = excluded.xid, change_id = excluded.change_id
     where (excluded.xid, excluded.change_id) > (data_feed_floor.xid, data_feed_floor.change_id)
  )
  select count(*) into v_changes from del;

  delete from public.data_api_requests where at < p_before;
  get diagnostics v_requests = row_count;

  return jsonb_build_object('changes', v_changes, 'requests', v_requests);
end $$;

-- ─── The checking function ─────────────────────────────────────────────────

create function public.data_api_authorize(
  p_key_hash text, p_endpoint text, p_exam_id uuid default null, p_now timestamptz default null
) returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v_now     timestamptz := coalesce(p_now, now());
  v_local   timestamp   := v_now at time zone 'Asia/Kolkata';
  v_today   date        := (v_now at time zone 'Asia/Kolkata')::date;
  v_day_lo  timestamptz := (v_today::timestamp) at time zone 'Asia/Kolkata';
  v_bucket  text[];
  v_cap     integer;
  k         public.data_api_keys%rowtype;
  p         public.data_partners%rowtype;
  g         public.data_partner_grants%rowtype;
  v_outcome text;
  v_retry   integer;
  v_calls   integer;
  v_oldest  timestamptz;
  v_req     bigint;
begin
  if p_endpoint is null or p_endpoint not in ('exams', 'snapshot', 'changes', 'question') then
    raise exception 'unknown endpoint: %', p_endpoint using errcode = '22023';
  end if;

  select * into k from public.data_api_keys where key_hash = p_key_hash;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'invalid_key');
  end if;
  select * into p from public.data_partners where id = k.partner_id;

  -- One company's calls one at a time, so the counts below cannot race.
  perform pg_advisory_xact_lock(hashtextextended('data_api_partner:' || p.id::text, 0));

  -- 60 calls a minute per key, refused calls included, so a loop that keeps
  -- hitting an error is slowed too.
  select count(*), min(at) into v_calls, v_oldest
    from public.data_api_requests
   where key_id = k.id and at > v_now - interval '60 seconds' and at <= v_now;
  if v_calls >= 60 then
    v_outcome := 'rate_limited';
    v_retry := greatest(1, ceil(extract(epoch from (v_oldest + interval '60 seconds' - v_now)))::integer);
  elsif k.revoked_at is not null then
    v_outcome := 'key_cancelled';
  elsif p.status = 'suspended' then
    v_outcome := 'licence_suspended';
  elsif p.status = 'ended' or (p.licence_ends_on is not null and v_today > p.licence_ends_on) then
    v_outcome := 'licence_ended';
  elsif p_endpoint in ('snapshot', 'changes') and p_exam_id is null then
    v_outcome := 'bad_request';
  end if;

  if v_outcome is null and p_exam_id is not null then
    select * into g from public.data_partner_grants where partner_id = p.id and exam_id = p_exam_id;
    if not found or v_today < g.starts_on then
      v_outcome := 'exam_not_licensed';
    elsif v_today > g.ends_on then
      v_outcome := 'licence_ended';
    end if;
  end if;

  if v_outcome is null and p_endpoint = 'changes'
     and not (v_local::time >= time '01:00' and v_local::time < time '04:00') then
    v_outcome := 'outside_sync_window';
  end if;

  if v_outcome is null then
    -- Daily caps per company, reset at 00:00 IST. exams and question share one.
    v_bucket := case p_endpoint
                  when 'changes'  then array['changes']
                  when 'snapshot' then array['snapshot']
                  else array['exams', 'question'] end;
    v_cap := case p_endpoint when 'snapshot' then 20 else 500 end;
    select count(*) into v_calls
      from public.data_api_requests
     where partner_id = p.id and outcome = 'ok' and endpoint = any(v_bucket)
       and at >= v_day_lo and at < v_day_lo + interval '1 day';
    if v_calls >= v_cap then
      v_outcome := 'daily_limit';
    end if;
  end if;

  insert into public.data_api_requests (key_id, partner_id, endpoint, exam_id, outcome, at)
  values (k.id, p.id, p_endpoint, p_exam_id, coalesce(v_outcome, 'ok'), v_now)
  returning id into v_req;

  if v_outcome is not null then
    return jsonb_strip_nulls(jsonb_build_object(
      'ok', false, 'error', v_outcome, 'retry_after', v_retry, 'request_id', v_req
    ));
  end if;

  update public.data_api_keys set last_used_at = v_now where id = k.id;

  return jsonb_build_object(
    'ok', true,
    'partner_id', p.id,
    'key_id', k.id,
    'request_id', v_req,
    'exams', coalesce((
      select jsonb_agg(jsonb_build_object(
               'exam_id', gr.exam_id, 'starts_on', gr.starts_on, 'ends_on', gr.ends_on,
               'status', case when v_today < gr.starts_on then 'not_started'
                              when v_today > gr.ends_on or p.licence_ends_on < v_today then 'ended'
                              else 'active' end
             ) order by gr.exam_id)
        from public.data_partner_grants gr where gr.partner_id = p.id
    ), '[]'::jsonb)
  );
end $$;

-- ─── Who can read what ─────────────────────────────────────────────────────

create function private.current_user_data_partner_ids() returns setof uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select partner_id from public.data_partner_members where user_id = auth.uid()
$$;
-- (authenticated already has USAGE on schema private.)
revoke all on function private.current_user_data_partner_ids() from public, anon;
grant execute on function private.current_user_data_partner_ids() to authenticated;

alter table public.data_partners          enable row level security;
alter table public.data_partner_members   enable row level security;
alter table public.data_partner_grants    enable row level security;
alter table public.data_api_keys          enable row level security;
alter table public.data_api_requests      enable row level security;
alter table public.data_never_shared      enable row level security;
alter table public.data_changes           enable row level security;
alter table public.data_question_versions enable row level security;
alter table public.data_feed_floor        enable row level security;

revoke all on public.data_partners, public.data_partner_members, public.data_partner_grants,
              public.data_api_keys, public.data_api_requests, public.data_never_shared,
              public.data_changes, public.data_question_versions, public.data_feed_floor,
              public.data_shared_questions
  from anon, authenticated;

-- A partner login reads its own company's rows; writes are service-role only.
grant select on public.data_partners, public.data_partner_members, public.data_partner_grants,
                public.data_api_requests to authenticated;
-- Keys without their hash.
grant select (id, partner_id, name, key_prefix, created_at, last_used_at, revoked_at)
  on public.data_api_keys to authenticated;

create policy data_partners_own on public.data_partners for select to authenticated
  using (id in (select private.current_user_data_partner_ids()));
create policy data_partner_members_own on public.data_partner_members for select to authenticated
  using (partner_id in (select private.current_user_data_partner_ids()));
create policy data_partner_grants_own on public.data_partner_grants for select to authenticated
  using (partner_id in (select private.current_user_data_partner_ids()));
create policy data_api_keys_own on public.data_api_keys for select to authenticated
  using (partner_id in (select private.current_user_data_partner_ids()));
create policy data_api_requests_own on public.data_api_requests for select to authenticated
  using (partner_id in (select private.current_user_data_partner_ids()));

revoke all on function public.data_api_authorize(text, text, uuid, timestamptz) from public, anon, authenticated;
revoke all on function public.data_api_changes(uuid, xid8, bigint, integer) from public, anon, authenticated;
revoke all on function public.data_prune_logs(timestamptz) from public, anon, authenticated;
grant execute on function public.data_api_authorize(text, text, uuid, timestamptz) to service_role;
grant execute on function public.data_api_changes(uuid, xid8, bigint, integer) to service_role;
grant execute on function public.data_prune_logs(timestamptz) to service_role;
grant usage on schema private to service_role;
grant execute on function private.data_is_shared(public.question_kind, public.visibility, text, uuid, uuid, integer) to service_role;
grant execute on function private.data_rule_matches(uuid, uuid, integer, integer, uuid, uuid, integer) to service_role;
