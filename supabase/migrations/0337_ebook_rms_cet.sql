-- 0337_ebook_rms_cet.sql — the RMS CET Class 6 and Class 9 books (2026-12-08)
--
-- WHY: the owner asked for notes and ebooks for the Rashtriya Military School
-- entrance (RMS CET), whose papers (Class 6: 2022-2025, Class 9: 2022-2024)
-- went PUBLIC on 2026-11-18 and 2026-12-08, and whose 82 notes chapters (every
-- chapter with 5+ questions, the two Class 9 Hindi chapters written in Hindi)
-- shipped the same day. Owner, 2026-12-08: "PYQ books + Notes books", on the
-- Homi Bhabha pattern: one Chapter-wise PYQs book and one Notes Book per class.
--
-- WHAT: four rows, all OFF sale (the column's default) until the owner has
-- read the PDFs and switches them on. What each prints is code:
--   * rms-cet-6-chapterwise-pyqs, rms-cet-9-chapterwise-pyqs
--     (src/lib/ebooks/paperBooks.ts): every PUBLIC past question, read from the
--     bank (no homework plan, no stored papers), chapter by chapter in a pinned
--     order, the subjects in the order the paper prints them.
--   * rms-cet-6-notes, rms-cet-9-notes (src/lib/ebooks/catalog.ts): the notes
--     subjects in the same order.
-- Prices are the Homi Bhabha books' (Rs 149 and Rs 49); prices are data and
-- change without a deploy. Sort order follows the Homi Bhabha books (900, 901);
-- the store shelves books by slug (lib/ebooks/shelves).

INSERT INTO public.ebooks (slug, title, subtitle, description, price_paise, kind, sort_order) VALUES
  ('rms-cet-6-chapterwise-pyqs', 'RMS CET Class 6 Chapter-wise PYQs',
   'Every past question, chapter by chapter from English to Mathematics, with a worked solution to each.',
   'Every RMS CET Class 6 question on PYQ Vault, from the papers of 2022 to 2025, chapter by chapter: English, then General Knowledge, Intelligence and Mathematics, in the order the paper sets them. Within each chapter the newest paper comes first, and a line over each question says when it was asked. A worked solution to every question closes its chapter.',
   14900, 'chapterwise', 902),
  ('rms-cet-6-notes', 'RMS CET Class 6 Notes Book',
   'Every chapter taught from the start, subject by subject: the idea, the definition, a worked example and the traps.',
   'Each topic is taught as a short lesson: the idea in plain words, the definition, the facts or the method to know, a worked example step by step, a problem to try (answers at the end of the chapter) and the traps. English, then General Knowledge, Intelligence and Mathematics.',
   4900, 'notes', 903),
  ('rms-cet-9-chapterwise-pyqs', 'RMS CET Class 9 Chapter-wise PYQs',
   'Every past question, chapter by chapter from English to Science, with a worked solution to each.',
   'Every RMS CET Class 9 question on PYQ Vault, from the papers of 2022 to 2024, chapter by chapter: English, then Hindi, Social Science, Mathematics and Science, in the order the paper sets them. Within each chapter the newest paper comes first, and a line over each question says when it was asked. A worked solution to every question closes its chapter.',
   14900, 'chapterwise', 904),
  ('rms-cet-9-notes', 'RMS CET Class 9 Notes Book',
   'Every chapter taught from the start, subject by subject: the idea, the definition, a worked example and the traps.',
   'Each topic is taught as a short lesson: the idea in plain words, the definition, the facts or the method to know, a worked example step by step, a problem to try (answers at the end of the chapter) and the traps. English, then Hindi (taught in Hindi), Social Science, Mathematics and Science.',
   4900, 'notes', 905);
