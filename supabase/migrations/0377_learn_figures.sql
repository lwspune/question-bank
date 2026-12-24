-- 0377_learn_figures.sql
--
-- Textbook pictures in Learn lessons (2026-12-25). Concept Ladder now draws
-- textbook figures in its biology lessons: an `image` element whose src is
-- "/figures/<chapter>/<name>.webp", with the figure's credit ("Balbharati Std
-- XII Biology, Fig. 8.18") printed under it. Its export copies each picture
-- beside bundle.json and lists them in manifest.json `images`.
--
-- storage bucket learn-figures: PUBLIC (a lesson page is a cached copy for
-- everyone, so its pictures need no sign-in), 1 MB a file, WebP or PNG only.
-- SVG is left out on purpose: an SVG can carry a script, and a tap opens the
-- picture full size in its own tab. Files at <chapter>/<name>.<ext>, the src
-- without its "/figures/" prefix.
--
-- Written only by `npm run learn:import -- --apply` with the service role
-- (upsert, so a re-import replaces a re-cropped picture at the same path).
-- No storage.objects policy is added: a public bucket is readable by URL
-- without one, and writes stay with the service role.
--
-- Read at render by src/components/learn/FigureView.tsx through
-- lib/learn/figures/imageSrc.ts, which refuses any src not of the
-- "/figures/<chapter>/<name>" shape, so stored lesson content can never point
-- a picture at another site.
--
-- Why not public/ in the repo: the import writes lessons to the database at
-- once, and a picture committed to the repo would show only after the next
-- deploy (a broken picture in the gap), and every re-crop would be a commit.
-- Why not the question-images bucket: it takes PNG and JPEG only, and its
-- files are question figures; keeping lesson pictures apart lets them be
-- found, counted or switched off as one set.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('learn-figures', 'learn-figures', true, 1048576, array['image/webp', 'image/png'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
