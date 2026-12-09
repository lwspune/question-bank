-- 0339: Telugu translations: APSCHE's AP EAPCET master papers print every
-- question in English and then Telugu.
--
-- WHY: the owner chose AP EAPCET 2026 with its Telugu (2026-12-09). The Telugu
-- is READ from the master paper's own print, never machine-translated, and is
-- stored the way 0118 stores Marathi, 0171 Hindi and 0328 Malayalam: a
-- presentation of the canonical English row, which keeps content_hash, the
-- key, item stats and mocks.
--
-- Only the language CHECKs change. The one-language-per-question trigger and
-- the option-matches-question trigger (0171) apply to 'te' unchanged.
--
-- Solutions stay English, so `solution` stays NULL on the Telugu rows.

alter table public.question_translations drop constraint question_translations_lang_check;
alter table public.question_translations
  add constraint question_translations_lang_check check (lang in ('mr', 'hi', 'ml', 'te'));

alter table public.option_translations drop constraint option_translations_lang_check;
alter table public.option_translations
  add constraint option_translations_lang_check check (lang in ('mr', 'hi', 'ml', 'te'));
