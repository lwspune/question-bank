-- scripts/games/split-science-fits.sql — run ONCE, right after the deploy that
-- split the "science" exam goal (2026-12-14: NEET -> medical; IISER IAT, NEST,
-- ISI, CMI, UCEED -> research; CUET UG -> university).
--
-- WHY: learning_games.fits stores { goal, exams[] } and the code checks each
-- exam belongs to that goal (src/lib/games/model.ts fitSchema). A "science" fit
-- that lists NEET fails that check once the registry moves NEET, and
-- /dashboard/games refuses the row. This moves each moved exam out of its
-- "science" fit into a copy of that fit under the exam's new goal (same
-- subject, strength and why). Exams left behind keep the "science" fit; a fit
-- left with none is dropped. The catalogue is private, so nothing here names a
-- game, and the database is its source of truth (0268): no file to update.
--
-- Idempotent: a second run finds no moved exam under "science" and changes
-- nothing. Run:  psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f scripts/games/split-science-fits.sql
-- then:        npm run games:smoke  (reads every row through the page's own check)
begin;

with moved(slug, goal) as (
  values ('neet', 'medical'), ('iiser-iat', 'research'), ('nest', 'research'), ('isi-bstat-bmath', 'research'),
         ('cmi-entrance', 'research'), ('uceed', 'research'), ('cuet-ug', 'university')
),
fit as (
  select g.id, e.ord, e.f
  from public.learning_games g
  cross join lateral jsonb_array_elements(g.fits) with ordinality as e(f, ord)
),
piece as (
  -- One row per (fit, goal its exams now belong to). A fit with no exams keeps one row.
  select fit.id, fit.ord, fit.f,
         coalesce(m.goal, fit.f->>'goal') as goal,
         jsonb_agg(t.ex order by t.i) filter (where t.ex is not null) as exams,
         bool_or(m.goal is not null) as moved_any
  from fit
  left join lateral jsonb_array_elements_text(fit.f->'exams') with ordinality as t(ex, i) on true
  left join moved m on m.slug = t.ex and fit.f->>'goal' = 'science'
  group by fit.id, fit.ord, fit.f, coalesce(m.goal, fit.f->>'goal')
),
rebuilt as (
  select id,
         jsonb_agg(f || jsonb_build_object('goal', goal, 'exams', coalesce(exams, '[]'::jsonb))
                   order by ord, goal) as fits
  from piece
  group by id
)
update public.learning_games g
set fits = r.fits
from rebuilt r
where r.id = g.id and r.fits is distinct from g.fits;

commit;
