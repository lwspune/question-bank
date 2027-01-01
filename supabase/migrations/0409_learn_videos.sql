-- 0409_learn_videos.sql: a video in place of a Learn lesson's slides (2027-01-01).
--
-- WHAT: learn_videos holds one row per lesson that has a video. A lesson with a
-- row shows the video (then its questions, unchanged); a lesson without one
-- keeps its slides. So uploading on /dashboard/learn-videos IS the publish step,
-- with no deploy, and removing a row brings the slides back.
--
-- storage bucket learn-videos: PUBLIC (lessons are open to guests), 60 MB a
-- file, MP4 + WebP (the poster) + WebVTT (the subtitles). Files sit at
-- <concept id>/<version>.mp4|.webp|.vtt. A replacement gets a new version, so a
-- file never changes under its address and can be cached for good.
--
-- Keyed by concept id, not by slug: a lesson renamed in Concept Ladder keeps its
-- id through `npm run learn:import` (it upserts), so it keeps its video. The
-- import never touches this table.
--
-- lesson_hash: the lesson's text when the video went up. The upload page compares
-- it with the text now, and says "Lesson text changed" when an import has since
-- rewritten the lesson the video reads out.
--
-- READS: learn_video() for everyone, for approved lessons only, like the other
-- learn_* functions. The table is granted to no API role. learn_video_lessons()
-- (the upload page: a course's lessons, their videos and how they are watched)
-- and learn_video_save() are service role only; the page and its route check for
-- a superadmin first.
--
-- REJECTED: a column on learn_concepts or a key inside body. Both are the
-- import's to write, and the next import would wipe the video.

create table public.learn_videos (
  concept_id uuid primary key references public.learn_concepts (id) on delete cascade,
  version text not null constraint learn_videos_version_format check (version ~ '^[0-9]{13}$'),
  captions boolean not null default false,
  duration_seconds integer not null constraint learn_videos_duration check (duration_seconds between 5 and 3600),
  bytes bigint not null constraint learn_videos_bytes check (bytes between 1 and 62914560),
  lesson_hash text not null,
  uploaded_at timestamptz not null default now()
);

alter table public.learn_videos enable row level security;
revoke all on public.learn_videos from anon, authenticated;
grant all on public.learn_videos to service_role;

create function public.learn_lesson_hash(p_title text, p_body jsonb) returns text
language sql immutable
set search_path = ''
as $$ select md5(coalesce(p_title, '') || '|' || coalesce(p_body::text, '')) $$;

create function public.learn_video(p_chapter text, p_concept text) returns jsonb
language sql stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('id', v.concept_id, 'version', v.version, 'captions', v.captions, 'seconds', v.duration_seconds)
  from public.learn_videos v
  join public.learn_concepts c on c.id = v.concept_id
  join public.learn_chapters ch on ch.id = c.chapter_id
  where ch.slug = p_chapter and c.slug = p_concept and c.status = 'approved'
$$;

create function public.learn_video_save(
  p_concept uuid, p_version text, p_captions boolean, p_seconds integer, p_bytes bigint
) returns void
language plpgsql
set search_path = ''
as $$
begin
  insert into public.learn_videos (concept_id, version, captions, duration_seconds, bytes, lesson_hash)
  select c.id, p_version, p_captions, p_seconds, p_bytes, public.learn_lesson_hash(c.title, c.body)
  from public.learn_concepts c
  where c.id = p_concept and c.status = 'approved'
  on conflict (concept_id) do update set
    version = excluded.version,
    captions = excluded.captions,
    duration_seconds = excluded.duration_seconds,
    bytes = excluded.bytes,
    lesson_hash = excluded.lesson_hash,
    uploaded_at = now();
  if not found then
    raise exception 'no such lesson';
  end if;
end;
$$;

-- One jsonb array, not rows: PostgREST would cut a long course at 1,000.
-- A visit writes several rows (0288), so visits are counted by their id. Only
-- visits that played this video count: videoLength is absent on slide visits.
create function public.learn_video_lessons(p_course text) returns jsonb
language sql stable
set search_path = ''
as $$
  with lessons as (
    select distinct on (c.id)
      c.id, ch.slug as chapter, c.slug, c.title, c.body,
      cc.title as course_chapter, cc.position as chapter_position, x.part, x.position
    from public.learn_courses co
    join public.learn_course_chapters cc on cc.course_id = co.id
    join public.learn_course_concepts x on x.course_chapter_id = cc.id
    join public.learn_concepts c on c.id = x.concept_id
    join public.learn_chapters ch on ch.id = c.chapter_id
    where co.slug = p_course and c.status = 'approved'
    order by c.id, cc.position, x.part, x.position
  ),
  watched as (
    select l.id,
      count(distinct a.metadata->>'visit') as visits,
      count(distinct a.metadata->>'visit') filter (where a.metadata->'questions' = 'true'::jsonb) as reached
    from lessons l
    join public.learn_videos v on v.concept_id = l.id
    join public.user_activity a
      on a.kind = 'learn_visit'
      and a.created_at >= v.uploaded_at
      and a.metadata ? 'videoLength'
      and a.metadata->>'path' = '/learn/lesson/' || l.chapter || '/' || l.slug
    group by l.id
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', l.id, 'chapter', l.chapter, 'slug', l.slug, 'title', l.title, 'courseChapter', l.course_chapter,
    'video', case when v.concept_id is null then null else jsonb_build_object(
      'version', v.version, 'captions', v.captions, 'seconds', v.duration_seconds, 'bytes', v.bytes,
      'uploadedAt', v.uploaded_at,
      'changed', v.lesson_hash <> public.learn_lesson_hash(l.title, l.body),
      'visits', coalesce(w.visits, 0), 'reached', coalesce(w.reached, 0)
    ) end
  ) order by l.chapter_position, l.part, l.position), '[]'::jsonb)
  from lessons l
  left join public.learn_videos v on v.concept_id = l.id
  left join watched w on w.id = l.id
$$;

revoke execute on function public.learn_lesson_hash(text, jsonb), public.learn_video(text, text),
  public.learn_video_save(uuid, text, boolean, integer, bigint), public.learn_video_lessons(text)
  from public, anon, authenticated;
grant execute on function public.learn_video(text, text) to anon, authenticated, service_role;
grant execute on function public.learn_lesson_hash(text, jsonb),
  public.learn_video_save(uuid, text, boolean, integer, bigint), public.learn_video_lessons(text)
  to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('learn-videos', 'learn-videos', true, 62914560, array['video/mp4', 'image/webp', 'text/vtt'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
