-- 0336_karnataka_sslc_free.sql -- Karnataka SSLC needs no pass.
--
-- Why: the Class 9-10 exams are free (0210, owner 2026-11-02): those students
-- buy a year or two later, in Class 11-12. Karnataka SSLC (KSEAB Class 10,
-- scripts/kseab-sslc, ingested 2026-12-08) is a Class 10 exam, so it joins
-- them, as Bihar (0332), Rajasthan (0334) and MP (0335) Board Class 10 did.
-- Karnataka II PUC keeps the www Premium Pass ('mocks').
--
-- The app mirrors this: EXAM_REGISTRY passScope 'free' on karnataka-10, kept
-- in step by tests/billing-exam-pass.test.ts. Undo: set pass_scope back to
-- 'mocks'.

update public.exams set pass_scope = 'free' where name = 'Karnataka SSLC';
