-- 0364_v_photos.sql
--
-- Photo questions in V (owner 2026-12-21, V_SPEC.md step 4). A signed-in
-- student sends a photo of a question; POST /api/chat/photo keeps it in the
-- private v-photos bucket and has Haiku copy the question out as text. The
-- chat window sends that text as the student's message, and V looks for it in
-- the bank: a match is offered on a card to confirm, and with no match (or
-- after "No, it is another one") V explains the concept and one of our
-- questions on it is offered to try. V never works out the photo's own
-- question (owner's option a). lib/chat/photo.ts.
--
-- public.v_photos: one row per photo read. `read` is what the reader returned
-- (questions, options, English stem, note), kept for good; the photo itself
-- is kept 30 days (owner), then `npm run v:photos:purge` deletes the file and
-- sets photo_deleted_at. The CHECK ties the two: a row has a file path
-- exactly until its file is deleted, so a half-done purge cannot leave a row
-- pointing at nothing. A read that found no question deletes the file at
-- once and is stored the same way. tokens_in / tokens_out price the read;
-- the answer's own cost stays on its chat_interactions row (interaction_id).
-- matched_question_id: the bank question V offered as the photo's;
-- rejected_question_id: one the student said is not theirs;
-- similar_question_id: the question offered to try with no match.
-- Server only: RLS on and no policy, so nothing reaches it but the service
-- role. Deleted with the account.
--
-- storage bucket v-photos: private, 2 MB, JPEG, PNG or WebP only (the route
-- checks the bytes too). Files at <user id>/<photo id>.<ext>.
--
-- chat_settings.photo_enabled: the switch, at /dashboard/chat. Default false:
-- switched on by the owner after the push. GET /api/chat/features reports it
-- on only while the AI and explanations are on too.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- photo_enabled, and a failed read falls back to the defaults, which switch
-- V's AI off for everyone.

create table if not exists public.v_photos (
  id                   uuid        primary key default gen_random_uuid(),
  user_id              uuid        not null references auth.users(id) on delete cascade,
  storage_path         text,
  read                 jsonb       not null,
  tokens_in            integer     not null default 0 check (tokens_in >= 0),
  tokens_out           integer     not null default 0 check (tokens_out >= 0),
  interaction_id       uuid        references public.chat_interactions(id) on delete set null,
  matched_question_id  uuid        references public.questions(id) on delete set null,
  rejected_question_id uuid        references public.questions(id) on delete set null,
  similar_question_id  uuid        references public.questions(id) on delete set null,
  created_at           timestamptz not null default now(),
  photo_deleted_at     timestamptz,
  constraint v_photos_file_until_deleted check ((storage_path is null) = (photo_deleted_at is not null)),
  constraint v_photos_read_is_object check (jsonb_typeof(read) = 'object')
);

comment on table public.v_photos is
  'Photo questions in V (0364): one row per photo a student sent, with the text read from it (kept) and the photo''s file path (kept 30 days, then purged). Server only.';

alter table public.v_photos enable row level security;

-- The purge reads photos still on file by age; the readout reads by day.
create index if not exists v_photos_on_file_idx on public.v_photos (created_at) where photo_deleted_at is null;
create index if not exists v_photos_user_idx on public.v_photos (user_id, created_at desc);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('v-photos', 'v-photos', false, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

alter table public.chat_settings add column if not exists photo_enabled boolean not null default false;

comment on column public.chat_settings.photo_enabled is
  'Photo questions in V (0364): a signed-in student may send a photo of a question. Needs ai_enabled and explain_enabled.';
