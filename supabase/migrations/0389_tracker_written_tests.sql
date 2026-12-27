-- 0389_tracker_written_tests.sql
--
-- Written tests that institutes upload in their nda-tracker for PYQ Vault to
-- grade (owner, 2026-12-27; contract nda-tracker CROSS_APP_SYNC.md section 4;
-- runbook scripts/tracker-grade/README.md).
--
-- The flow: `npm run tracker-grade:pull` asks each tracker (tracker_sync_targets)
-- for waiting tests, lays each one out as a grading:offline folder under the
-- gitignored grading-inbox/ and records one row in tracker_written_tests. The
-- owner grades it with grading:offline (the ONE grader: decision 1), and
-- `npm run tracker-grade:send` posts the report. A teacher then accepts or
-- changes every question; `npm run tracker-grade:feedback` brings their changes
-- back into tracker_grading_feedback, one row per changed question, per unsure
-- reading they accepted, per sheet they marked by hand. That table is how the
-- grader gets better (decision 2), so it is kept; the scans are not copied here
-- (the tracker keeps them 600 days, the local folder goes once feedback is in).
--
-- A test the teacher SENDS BACK reappears in the queue; pull updates its row
-- (round + 1) and the folder is graded again.
--
-- RLS enabled with NO policies (the tracker_sync_targets pattern): service role only.

create table tracker_written_tests (
  id               uuid primary key default gen_random_uuid(),
  org_id           uuid not null references organizations(id) on delete cascade,
  tracker_test_id  text not null check (tracker_test_id ~ '^[A-Za-z0-9_-]+$'),
  name             text not null check (length(btrim(name)) between 1 and 300),
  test_date        date,
  subject          text,
  batch            text,
  max_marks        numeric not null check (max_marks > 0 and max_marks <= 1000),
  sheet_count      integer not null check (sheet_count between 1 and 500),
  absent_count     integer not null default 0 check (absent_count >= 0),
  uploaded_by      text,
  status           text not null default 'pulled' check (status in ('pulled', 'sent', 'reviewed')),
  -- 1 on the first pull; each send-back adds one.
  round            integer not null default 1 check (round >= 1),
  sent_back_reason text,
  -- What the last send reported: { graded, unreadable, grader, spent }.
  report           jsonb,
  -- The tracker's review summary: { reviewed, approvedAt, approvedBy, scheme }.
  review           jsonb,
  pulled_at        timestamptz not null default now(),
  sent_at          timestamptz,
  reviewed_at      timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  unique (org_id, tracker_test_id)
);

create index tracker_written_tests_status_idx on tracker_written_tests (status);

alter table tracker_written_tests enable row level security;

create table tracker_grading_feedback (
  id               uuid primary key default gen_random_uuid(),
  org_id           uuid not null references organizations(id) on delete cascade,
  tracker_test_id  text not null,
  lws_id           text not null,
  -- The printed question number; empty for a typed total (the whole sheet).
  label            text not null default '',
  kind             text not null check (kind in ('changed', 'flagged_accepted', 'typed_total')),
  max_marks        numeric,
  ai_outcome       text,
  ai_awarded       numeric,
  outcome          text,
  awarded          numeric,
  cause            text,
  topic            text,
  check_this       text,
  -- The teacher's comment: private to us, never shown to a student.
  comment          text,
  student_note     text,
  received_at      timestamptz not null default now(),
  unique (org_id, tracker_test_id, lws_id, label, kind),
  foreign key (org_id, tracker_test_id) references tracker_written_tests (org_id, tracker_test_id) on delete cascade
);

create index tracker_grading_feedback_kind_idx on tracker_grading_feedback (kind);

alter table tracker_grading_feedback enable row level security;
