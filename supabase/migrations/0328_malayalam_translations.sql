-- 0328: Malayalam translations: DHSE Kerala Plus Two prints every question in
-- English and Malayalam.
--
-- WHY: a student asked for Malayalam PYQs (2026-12-07), and the owner chose
-- Kerala Plus Two (DHSE) bilingual "just like MPSC". The board's booklet prints
-- each English page followed by its Malayalam version, so the Malayalam is
-- READ from the print, never machine-translated. It is stored the way 0118
-- stores Marathi and 0171 Hindi: a presentation of the canonical English row,
-- which keeps content_hash, the key, item stats and papers.
--
-- Only the language CHECKs change. The one-language-per-question trigger and
-- the option-matches-question trigger (0171) apply to 'ml' unchanged, and
-- board_paper_languages (0326) reads whatever language a translation carries.
--
-- Solutions stay English (owner, 2026-12-07), so `solution` stays NULL on the
-- Malayalam rows; nothing here requires it either way.

alter table public.question_translations drop constraint question_translations_lang_check;
alter table public.question_translations
  add constraint question_translations_lang_check check (lang in ('mr', 'hi', 'ml'));

alter table public.option_translations drop constraint option_translations_lang_check;
alter table public.option_translations
  add constraint option_translations_lang_check check (lang in ('mr', 'hi', 'ml'));
