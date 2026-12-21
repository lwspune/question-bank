-- 0363_v_tool_results.sql
--
-- V's longer tool results (2026-12-21), kept apart from tool_calls.
--
-- WHY. The 14-day review of V's chats found replies where V wrote a number it
-- may not have been given ("the most repeated type, asked 9 times") and later
-- took it back. Whether the tool said it could not be settled: tool_calls keeps
-- only the first 300 characters of a result (0167), and the count sat past them.
--
-- WHY A NEW COLUMN, not a longer tool_calls. tool_calls is read back on every
-- student message (the chat so far, lib/chat/interactionsAdmin readConversation)
-- and every time the chat opens. Six times the text there would slow V's
-- busiest reads for an audit nobody runs on that path. Nothing in the app reads
-- tool_results: it is for audits, by SQL or a script.
--
-- tool_results: a JSON array, one element per logged call, in the order made:
--   { "name": "top_questions", "result": "<first 2,000 chars>" }
-- Only tools that already log a result (VTool.logResult) appear: my_progress,
-- the student's own results, never does. NULL when no call logged one, and on
-- every row written before this migration.
--
-- Bounded like tool_calls: at most 10 entries and 32,000 bytes. The writer
-- (lib/chat/conversation toolResultsForStorage) cuts every result shorter to
-- stay under 28,000, so a long answer never loses its row to this CHECK.
-- About 130 replies a day carry tool calls: well under 1 MB a day.
--
-- ACCESS unchanged: RLS on, zero policies (service role only).

alter table public.chat_interactions
  add column tool_results jsonb check (
    tool_results is null
    or (
      jsonb_typeof(tool_results) = 'array'
      and jsonb_array_length(tool_results) between 1 and 10
      and octet_length(tool_results::text) <= 32000
    )
  );

comment on column public.chat_interactions.tool_results is
  'V''s tool results, up to 2,000 chars each, for audits only (0363). Never read by the app; tool_calls keeps the first 300.';
