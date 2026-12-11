-- Read-only export for scripts/reviews/escape-dollar-signs.ts: every row holding a `$`
-- in a long-form text field, as one JSON object keyed by table. Run with psql -At.
select json_build_object(
  'questions', (select coalesce(json_agg(json_build_object(
      'id', id, 'text', text, 'context', context, 'solution', solution) order by id), '[]')
    from public.questions
    where text like '%$%' or context like '%$%' or solution like '%$%'),
  'options', (select coalesce(json_agg(json_build_object('id', id, 'text', text) order by id), '[]')
    from public.options where text like '%$%'),
  'question_translations', (select coalesce(json_agg(json_build_object(
      'question_id', question_id, 'lang', lang, 'text', text, 'context', context, 'solution', solution)
      order by question_id, lang), '[]')
    from public.question_translations
    where text like '%$%' or context like '%$%' or solution like '%$%'),
  'option_translations', (select coalesce(json_agg(json_build_object(
      'option_id', option_id, 'lang', lang, 'text', text) order by option_id, lang), '[]')
    from public.option_translations where text like '%$%')
);
