-- 0388_tracker_paper_sources.sql
--
-- Question papers that institutes attach to MCQ exams in their nda-tracker, pulled
-- into PYQ Vault to be read into the bank (owner, 2026-12-27). Contract:
-- nda-tracker CROSS_APP_SYNC.md section 3; runbook scripts/tracker-qp/README.md.
--
-- The flow: `npm run tracker-qp:pull` asks each tracker (tracker_sync_targets) for
-- waiting papers, copies every file into the private bucket `tracker-papers`
-- (`<org_id>/<tracker_exam_id>/01.pdf` …) and records one row here, then tells the
-- tracker it has a copy. The owner reads the paper through the practice-paper lane
-- (commit-paper links the paper here), and `npm run tracker-qp:send` posts the tags
-- back. The owner keeps every paper here for future reference (decision 4), so the
-- files are never deleted with the tracker's copy.
--
-- `answer_key` is the exam's stored key in the tracker: Evalbee's, which graded the
-- students. It sits here, not in the reading inbox's brief, so whoever derives
-- answers blind never sees it; send.ts compares only afterwards.
--
-- Every question committed from these papers belongs to LWS Pune and stays PRIVATE
-- (owner, 2026-12-27): flip-public.ts refuses a paper that names a tracker exam.
--
-- RLS enabled with NO policies (the tracker_sync_targets pattern): service role only.
-- The bucket has no policies either, so only the service role reads or writes it.

create table tracker_paper_sources (
  id               uuid primary key default gen_random_uuid(),
  org_id           uuid not null references organizations(id) on delete cascade,
  tracker_exam_id  text not null check (tracker_exam_id ~ '^[A-Za-z0-9_-]+$'),
  exam_name        text not null check (length(btrim(exam_name)) between 1 and 300),
  exam_date        date,
  tracker_subject  text,
  bank_exam_id     uuid not null references exams(id),
  question_count   integer not null check (question_count between 1 and 500),
  marking          jsonb,
  answer_key       jsonb not null default '{}'::jsonb check (jsonb_typeof(answer_key) = 'object'),
  -- [{ path, name, type, size }] in page order; path is in the tracker-papers bucket.
  files            jsonb not null check (jsonb_typeof(files) = 'array' and jsonb_array_length(files) between 1 and 30),
  uploaded_by      text,
  status           text not null default 'pulled' check (status in ('pulled', 'ingested', 'sent')),
  paper_id         uuid references papers(id) on delete set null,
  -- What the last send reported: [{ q, tracker, vault }].
  mismatches       jsonb not null default '[]'::jsonb,
  pulled_at        timestamptz not null default now(),
  ingested_at      timestamptz,
  sent_at          timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  unique (org_id, tracker_exam_id)
);

create index tracker_paper_sources_status_idx on tracker_paper_sources (status);

alter table tracker_paper_sources enable row level security;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tracker-papers', 'tracker-papers', false, 20971520, array['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
