-- 0334_rajasthan_board_10_free.sql -- Rajasthan Board Class 10 needs no pass.
--
-- Why: the Class 9-10 exams are free (0210, owner 2026-11-02): those students
-- buy a year or two later, in Class 11-12. Rajasthan Board Class 10
-- (scripts/rbse-10, ingested 2026-12-07) is a Class 10 exam, so it joins
-- them, as UP Board Class 10 (0270) and Bihar Board Class 10 (0332) did.
-- Rajasthan Board Class 12 keeps the www Premium Pass ('mocks').
--
-- The app mirrors this: EXAM_REGISTRY passScope 'free' on rajasthan-10, kept
-- in step by tests/billing-exam-pass.test.ts. Undo: set pass_scope back to 'mocks'.

update public.exams set pass_scope = 'free' where name = 'Rajasthan Board Class 10';
