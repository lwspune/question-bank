-- 0359_ebook_aissee.sql — the AISSEE Class 6 and Class 9 books (2026-12-16)
--
-- WHY: the owner asked for AISSEE (Sainik School entrance) notes on 2026-12-16,
-- every chapter with 5+ PUBLIC questions in both classes (98 chapters), and
-- "4 books like RMS": one Chapter-wise PYQs book and one Notes Book per class,
-- on the RMS CET pattern (0337). AISSEE 2027 sits on 31 Jan 2027.
--
-- WHAT: four rows, all OFF sale (the column's default) until the owner has
-- read the PDFs and switches them on. What each prints is code:
--   * aissee-6-chapterwise-pyqs, aissee-9-chapterwise-pyqs
--     (src/lib/ebooks/paperBooks.ts): every PUBLIC past question, read from the
--     bank, chapter by chapter in a pinned order (the RMS CET order), the
--     subjects in the order the paper prints them.
--   * aissee-6-notes, aissee-9-notes (src/lib/ebooks/catalog.ts): the notes
--     subjects in the same order.
-- Prices are the RMS CET books' (Rs 149 and Rs 49); prices are data and change
-- without a deploy. Sort order follows the RMS CET books (902-905).

INSERT INTO public.ebooks (slug, title, subtitle, description, price_paise, kind, sort_order) VALUES
  ('aissee-6-chapterwise-pyqs', 'AISSEE Class 6 Chapter-wise PYQs',
   'Every past question, chapter by chapter from English to General Knowledge, with a worked solution to each.',
   'Every AISSEE Class 6 question on PYQ Vault, from the papers of 2020 and 2022 to 2026, chapter by chapter: English, then Mathematics, Intelligence and General Knowledge, in the order the paper sets them. Within each chapter the newest paper comes first, and a line over each question says when it was asked. A worked solution to every question closes its chapter.',
   14900, 'chapterwise', 906),
  ('aissee-6-notes', 'AISSEE Class 6 Notes Book',
   'Every chapter taught from the start, subject by subject: the idea, the definition, a worked example and the traps.',
   'Each topic is taught as a short lesson: the idea in plain words, the definition, the facts or the method to know, a worked example step by step, a problem to try (answers at the end of the chapter) and the traps. English, then Mathematics, Intelligence and General Knowledge.',
   4900, 'notes', 907),
  ('aissee-9-chapterwise-pyqs', 'AISSEE Class 9 Chapter-wise PYQs',
   'Every past question, chapter by chapter from Mathematics to Social Science, with a worked solution to each.',
   'Every AISSEE Class 9 question on PYQ Vault, from the papers of 2020 to 2022 and 2024 to 2026, chapter by chapter: Mathematics, then Intelligence, English, General Science and Social Science, in the order the paper sets them. Within each chapter the newest paper comes first, and a line over each question says when it was asked. A worked solution to every question closes its chapter.',
   14900, 'chapterwise', 908),
  ('aissee-9-notes', 'AISSEE Class 9 Notes Book',
   'Every chapter taught from the start, subject by subject: the idea, the definition, a worked example and the traps.',
   'Each topic is taught as a short lesson: the idea in plain words, the definition, the facts or the method to know, a worked example step by step, a problem to try (answers at the end of the chapter) and the traps. Mathematics, then Intelligence, English, General Science and Social Science.',
   4900, 'notes', 909);
