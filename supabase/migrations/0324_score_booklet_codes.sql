-- 0324: booklet codes for the score calculators (RIMC December 2026, Phase 2; 2026-12-06).
--
-- RIMC's GK booklet prints a Test Booklet Code, and each code can print the same
-- 75 questions in a different order. We hold one code (D), so a student with
-- another code cannot be marked until we know that code's order. Students
-- upload photos of their booklet's question pages; the owner's session reads
-- them, writes the code's order here, deletes the photos and emails them.
--
-- score_booklet_orders: one row per (calculator, sitting, code). ref_numbers[i]
-- is the REFERENCE booklet's (code D's) number of this code's question i. The
-- bank keeps one row per question, so a code is only an order. The CHECK is the
-- point: an order that skips or repeats a question would mark every student of
-- that code wrong, so the database refuses it, whatever wrote it. Readable by
-- everyone (the calculator page is cached and reads it signed out); written by
-- the service role only.
--
-- score_booklet_uploads: one row per student upload. user_id NOT NULL: uploads
-- need an account (someone to email when the code is ready, and no anonymous
-- image uploads). Own-row read; writes go through the server (service role),
-- like answer_submissions (0153). photos_deleted_at records the promise on the
-- page that photos are deleted once the code is added.
--
-- booklet-uploads: a private bucket, images only, 10 MB a file.

CREATE FUNCTION public.is_full_order(a int[]) RETURNS boolean
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$
  SELECT a IS NOT NULL
     AND cardinality(a) BETWEEN 1 AND 500
     AND (SELECT count(DISTINCT x) = cardinality(a) AND min(x) = 1 AND max(x) = cardinality(a) FROM unnest(a) AS x);
$$;
REVOKE ALL ON FUNCTION public.is_full_order(int[]) FROM public, anon, authenticated;

CREATE TABLE public.score_booklet_orders (
  calculator  text NOT NULL CHECK (calculator IN ('rimc')),
  sitting     text NOT NULL CHECK (char_length(sitting) BETWEEN 1 AND 40),
  code        text NOT NULL CHECK (code ~ '^[A-Z]$'),
  ref_numbers int[] NOT NULL CHECK (public.is_full_order(ref_numbers)),
  created_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (calculator, sitting, code)
);
-- RIMC GK has 75 questions: a RIMC order of any other length is a mistake.
ALTER TABLE public.score_booklet_orders
  ADD CONSTRAINT score_booklet_orders_rimc_length CHECK (calculator <> 'rimc' OR cardinality(ref_numbers) = 75);

ALTER TABLE public.score_booklet_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY score_booklet_orders_read ON public.score_booklet_orders FOR SELECT TO anon, authenticated USING (true);
GRANT SELECT ON public.score_booklet_orders TO anon, authenticated;

CREATE TABLE public.score_booklet_uploads (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  calculator        text NOT NULL CHECK (calculator IN ('rimc')),
  sitting           text NOT NULL CHECK (char_length(sitting) BETWEEN 1 AND 40),
  code              text NOT NULL CHECK (code ~ '^[A-Z]$'),
  user_id           uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  status            text NOT NULL DEFAULT 'uploading' CHECK (status IN ('uploading', 'submitted', 'mapped', 'rejected')),
  file_count        smallint NOT NULL CHECK (file_count BETWEEN 1 AND 20),
  created_at        timestamptz NOT NULL DEFAULT now(),
  submitted_at      timestamptz,
  mapped_at         timestamptz,
  notified_at       timestamptz,
  photos_deleted_at timestamptz,
  CHECK (status = 'uploading' OR submitted_at IS NOT NULL),
  CHECK (status <> 'mapped' OR mapped_at IS NOT NULL)
);
-- One open upload per student per code: a second "Send" replaces nothing.
CREATE UNIQUE INDEX score_booklet_uploads_one_open
  ON public.score_booklet_uploads (user_id, calculator, sitting, code) WHERE status IN ('uploading', 'submitted');
CREATE INDEX score_booklet_uploads_queue ON public.score_booklet_uploads (calculator, sitting, code, status);

ALTER TABLE public.score_booklet_uploads ENABLE ROW LEVEL SECURITY;
CREATE POLICY score_booklet_uploads_own_read ON public.score_booklet_uploads FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));
GRANT SELECT ON public.score_booklet_uploads TO authenticated;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('booklet-uploads', 'booklet-uploads', false, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic'])
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
