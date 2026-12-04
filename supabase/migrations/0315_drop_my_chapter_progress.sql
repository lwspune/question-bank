-- 0315: drop get_my_chapter_progress (2026-12-04, owner OK).
--
-- 0311 added it for the PYQs chapter page's progress line. 0312's
-- get_my_pyq_progress replaced it (one read for every exam or one, with the
-- last answer and the exam), and 0313 added the graded count it lacked. After
-- the PYQs tab work merged, nothing in src/ or scripts/ calls it: the page reads
-- get_my_pyq_progress and get_my_chapter_answers. Keeping an unused
-- SECURITY INVOKER read granted to `authenticated` is surface with no use.
--
-- 0311's other two reads (get_chapter_topic_page / _more) were already
-- replaced in 0312 by versions with a year range; nothing of 0311 is left.
--
-- Reversible: 0311_pyqs_tab_reads.sql holds the full definition.

drop function if exists public.get_my_chapter_progress(uuid, public.question_kind);
