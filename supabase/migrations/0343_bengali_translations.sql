-- 0343: Bengali translations: WBJEEB's WBJEE booklets print every question in
-- English and then Bengali.
--
-- WHY: the owner chose WBJEE with its Bengali (2026-12-10). The Bengali is
-- READ from the booklet's own print, never machine-translated, and is stored
-- the way 0118 stores Marathi, 0171 Hindi, 0328 Malayalam and 0339 Telugu: a
-- presentation of the canonical English row, which keeps content_hash, the
-- key, item stats and mocks.
--
-- Only the language CHECKs change. The one-language-per-question trigger and
-- the option-matches-question trigger (0171) apply to 'bn' unchanged.
--
-- Solutions stay English, so `solution` stays NULL on the Bengali rows.

alter table public.question_translations drop constraint question_translations_lang_check;
alter table public.question_translations
  add constraint question_translations_lang_check check (lang in ('mr', 'hi', 'ml', 'te', 'bn'));

alter table public.option_translations drop constraint option_translations_lang_check;
alter table public.option_translations
  add constraint option_translations_lang_check check (lang in ('mr', 'hi', 'ml', 'te', 'bn'));
