-- 0394_institute_paper_header.sql -- an institute's name and logo on its papers.
--
-- WHY (owner, 2026-12-29): the teacher role is being readied for sale, and a
-- teacher's Word or PDF paper carried no institute name. The teacher site had
-- this for a single teacher (0321, teacher_accounts); institute staff did not.
--
-- ONE HEADER PER INSTITUTE, on organizations, so every teacher's paper matches.
-- NOT on teacher_accounts: a row there means "signed up on the teacher site".
-- Not per branch either: an institute with two brands turns it off per download
-- (the box's switch) until a branch header is asked for.
--
-- WRITTEN ONLY BY THE SERVER (/api/institute/paper-header, service role, after
-- it checks the caller is an ADMIN of this institute and reads the file's real
-- type from its first bytes). organizations has no update policy, so no member
-- can write these directly; members already read their own institute's row.
-- NULL on both = nothing saved, and papers print as they did before.
--
-- The logo lives in the PRIVATE bucket `institute-logos` at <org_id>/logo with
-- no storage policies: only the service role reads it (the 0321 pattern).

SET LOCAL lock_timeout = '3s';

ALTER TABLE public.organizations
  ADD COLUMN paper_name text CHECK (paper_name IS NULL OR char_length(paper_name) BETWEEN 1 AND 80),
  ADD COLUMN logo_path  text CHECK (logo_path IS NULL OR logo_path = id::text || '/logo'),
  ADD COLUMN paper_header_updated_at timestamptz;

COMMENT ON COLUMN public.organizations.paper_name IS
  'The name printed at the top of this institute''s papers (migration 0394). NULL = none saved. Not the same as name, which is the account''s.';

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('institute-logos', 'institute-logos', false, 512000, ARRAY['image/png', 'image/jpeg'])
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
