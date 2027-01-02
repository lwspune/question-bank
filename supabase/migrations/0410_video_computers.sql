-- 0410_video_computers.sql: the school's computers make the lesson videos (2027-01-02).
--
-- WHAT: a lesson's voice and timing are made and checked on the owner's side.
-- Drawing the picture takes 10 to 40 minutes of a computer and nothing else, so
-- the school's desktops do it: each takes a lesson from a list, draws it, and
-- sends the video back, which puts it live (0409).
--
--   video_computers  one row per computer that may do this. Managed on
--                    /dashboard/video-computers.
--   video_jobs       one row per lesson on the list.
--   video_work       one row: the program's files, and the switch that pauses all.
--   storage bucket video-work: PRIVATE, the program and each lesson's voice +
--                    timing. A computer reads them through signed addresses.
--
-- HOW A COMPUTER GETS IN: it holds a secret it made itself (or the one inside a
-- link made on the dashboard). pair_hash is that secret's SHA-256. The superadmin
-- approves the hash, by scanning it from the computer's screen or by making the
-- link; the computer then trades the secret, ONCE, for a key (key_hash). Nothing
-- is written before the approval, so opening the page leaves no row. The key can
-- take lessons and hand back videos, nothing else.
--
-- ONE KEY, ONE COMPUTER: machine_hash is set by the first computer to use the
-- key, and every other computer is refused. A new link clears both.
--
-- NO TWO COMPUTERS ON ONE LESSON: video_job_take() picks with FOR UPDATE SKIP
-- LOCKED. A computer that stops half way (school closed) keeps its lesson and
-- carries on from its saved pieces; once it has been silent 30 minutes another
-- may take the lesson, but only when no fresh lesson is waiting. Every later
-- call names the computer, so the slower of the two is told to stop.
--
-- A LESSON STOPS after 3 reported failures, or after 6 computers went silent on
-- it, and waits for a person. lesson_hash: a lesson rewritten since its voice was
-- made must not go live with the old words, so it stops too.
--
-- All of it is service role only; the routes check the key or the superadmin.
--
-- REJECTED: signing each computer in as a user (a school desktop would hold an
-- account's session), and a pairing row per page view (anyone could fill it).

create table public.video_computers (
  id uuid primary key default gen_random_uuid(),
  name text not null constraint video_computers_name check (char_length(btrim(name)) between 1 and 40),
  pair_hash text unique constraint video_computers_pair_hash check (pair_hash ~ '^[A-Za-z0-9_-]{43}$'),
  pair_until timestamptz,
  key_hash text unique constraint video_computers_key_hash check (key_hash ~ '^[A-Za-z0-9_-]{43}$'),
  machine_hash text constraint video_computers_machine check (char_length(machine_hash) between 16 and 128),
  specs text constraint video_computers_specs check (char_length(specs) <= 300),
  paused boolean not null default false,
  off_at timestamptz,
  seen_at timestamptz,
  videos_made integer not null default 0,
  making_seconds bigint not null default 0,
  problem text constraint video_computers_problem check (char_length(problem) <= 1000),
  problem_at timestamptz,
  created_at timestamptz not null default now(),
  constraint video_computers_pair check ((pair_hash is null) = (pair_until is null))
);

create table public.video_jobs (
  concept_id uuid primary key references public.learn_concepts (id) on delete cascade,
  package text not null constraint video_jobs_package check (package ~ '^[0-9]{13}$'),
  lesson_hash text not null,
  seconds numeric not null constraint video_jobs_seconds check (seconds between 5 and 3600),
  position integer not null default 0,
  status text not null default 'waiting' constraint video_jobs_status check (status in ('waiting', 'making', 'live', 'stopped')),
  computer_id uuid references public.video_computers (id) on delete set null,
  taken_at timestamptz,
  beat_at timestamptz,
  progress smallint not null default 0 constraint video_jobs_progress check (progress between 0 and 100),
  failures smallint not null default 0,
  lost smallint not null default 0,
  problem text constraint video_jobs_problem check (char_length(problem) <= 1000),
  live_at timestamptz,
  added_at timestamptz not null default now()
);
-- One lesson at a time per computer.
create unique index video_jobs_one_each on public.video_jobs (computer_id) where status = 'making';

create table public.video_work (
  only_row boolean primary key default true constraint video_work_one check (only_row),
  paused boolean not null default false,
  files jsonb not null default '[]'::jsonb
);
insert into public.video_work default values;

alter table public.video_computers enable row level security;
alter table public.video_jobs enable row level security;
alter table public.video_work enable row level security;
revoke all on public.video_computers, public.video_jobs, public.video_work from anon, authenticated;
grant all on public.video_computers, public.video_jobs, public.video_work to service_role;

-- The secret for a key, once. Null when it is unknown, used or too old.
create function public.video_computer_pair(p_pair_hash text, p_key_hash text) returns text
language sql
set search_path = ''
as $$
  update public.video_computers
  set key_hash = p_key_hash, pair_hash = null, pair_until = null, machine_hash = null, off_at = null
  where pair_hash = p_pair_hash and pair_until > now()
  returning name
$$;

-- Who is calling. 'other' = this key belongs to another computer.
create function public.video_computer_enter(p_key_hash text, p_machine text, p_specs text) returns jsonb
language plpgsql
set search_path = ''
as $$
declare
  c public.video_computers;
begin
  update public.video_computers set
    machine_hash = coalesce(machine_hash, p_machine),
    specs = coalesce(p_specs, specs),
    seen_at = now()
  where key_hash = p_key_hash and off_at is null and (machine_hash is null or machine_hash = p_machine)
  returning * into c;
  if found then
    return jsonb_build_object('id', c.id, 'name', c.name,
      'paused', c.paused or (select w.paused from public.video_work w));
  end if;
  if exists (select 1 from public.video_computers x where x.key_hash = p_key_hash and x.off_at is null) then
    return jsonb_build_object('refused', 'other');
  end if;
  return jsonb_build_object('refused', 'off');
end;
$$;

create function public.video_job_take(p_computer uuid) returns jsonb
language plpgsql
set search_path = ''
as $$
declare
  j public.video_jobs;
begin
  -- Two calls from one computer go one after the other.
  perform 1 from public.video_computers c
  where c.id = p_computer and c.off_at is null and not c.paused and not (select w.paused from public.video_work w)
  for update;
  if not found then
    return null;
  end if;

  update public.video_jobs v set status = 'stopped', computer_id = null,
    problem = 'The lesson''s text changed after its voice was made.'
  from public.learn_concepts c
  where c.id = v.concept_id and v.status in ('waiting', 'making')
    and (v.status = 'waiting' or v.computer_id = p_computer)
    and (c.status <> 'approved' or v.lesson_hash <> public.learn_lesson_hash(c.title, c.body));

  update public.video_jobs set beat_at = now()
  where status = 'making' and computer_id = p_computer
  returning * into j;

  if not found then
    update public.video_jobs set status = 'stopped', computer_id = null,
      problem = 'Six computers stopped while making this lesson.'
    where status = 'making' and beat_at < now() - interval '30 minutes' and lost >= 5;

    update public.video_jobs v set
      status = 'making', computer_id = p_computer, taken_at = now(), beat_at = now(), progress = 0,
      lost = v.lost + case when v.status = 'making' then 1 else 0 end
    where v.concept_id = (
      select x.concept_id from public.video_jobs x
      where x.status = 'waiting' or (x.status = 'making' and x.beat_at < now() - interval '30 minutes')
      order by (x.status = 'making'), x.failures, x.position, x.added_at, x.concept_id
      limit 1
      for update skip locked
    )
    returning * into j;
    if not found then
      return null;
    end if;
  end if;

  return (
    select jsonb_build_object('lesson', j.concept_id, 'package', j.package, 'seconds', j.seconds,
      'name', ch.slug || '__' || c.slug, 'title', c.title)
    from public.learn_concepts c join public.learn_chapters ch on ch.id = c.chapter_id
    where c.id = j.concept_id
  );
end;
$$;

-- Still this computer's lesson, and nobody paused it? Otherwise it stops drawing.
create function public.video_job_beat(p_computer uuid, p_lesson uuid, p_progress integer) returns boolean
language plpgsql
set search_path = ''
as $$
begin
  update public.video_computers set seen_at = now() where id = p_computer;
  update public.video_jobs set beat_at = now(), progress = least(greatest(p_progress, 0), 100)
  where concept_id = p_lesson and computer_id = p_computer and status = 'making';
  return found and not exists (
    select 1 from public.video_computers c, public.video_work w
    where c.id = p_computer and (c.paused or w.paused or c.off_at is not null)
  );
end;
$$;

-- 'yes', 'no' (not this computer's any more) or 'changed'. Asked before a video goes live.
create function public.video_job_mine(p_computer uuid, p_lesson uuid) returns text
language sql stable
set search_path = ''
as $$
  select coalesce((
    select case when v.lesson_hash = public.learn_lesson_hash(c.title, c.body) then 'yes' else 'changed' end
    from public.video_jobs v join public.learn_concepts c on c.id = v.concept_id
    where v.concept_id = p_lesson and v.computer_id = p_computer and v.status = 'making'
  ), 'no')
$$;

create function public.video_job_live(p_computer uuid, p_lesson uuid, p_making_seconds integer) returns boolean
language plpgsql
set search_path = ''
as $$
begin
  update public.video_jobs set status = 'live', live_at = now(), progress = 100, problem = null
  where concept_id = p_lesson and computer_id = p_computer and status = 'making';
  if not found then
    return false;
  end if;
  update public.video_computers
  set videos_made = videos_made + 1, making_seconds = making_seconds + greatest(p_making_seconds, 0), seen_at = now(), problem = null, problem_at = null
  where id = p_computer;
  return true;
end;
$$;

-- p_stop: no use trying again elsewhere (the lesson's text changed).
create function public.video_job_failed(p_computer uuid, p_lesson uuid, p_problem text, p_stop boolean default false) returns void
language plpgsql
set search_path = ''
as $$
begin
  update public.video_jobs set
    failures = failures + 1,
    status = case when p_stop or failures + 1 >= 3 then 'stopped' else 'waiting' end,
    computer_id = null, progress = 0, problem = left(p_problem, 1000)
  where concept_id = p_lesson and computer_id = p_computer and status = 'making';
  if found then
    update public.video_computers set problem = left(p_problem, 1000), problem_at = now(), seen_at = now() where id = p_computer;
  end if;
end;
$$;

-- Puts a lesson on the list, or back on it with a new voice.
create function public.video_job_add(p_lesson uuid, p_package text, p_seconds numeric, p_position integer) returns void
language plpgsql
set search_path = ''
as $$
begin
  insert into public.video_jobs (concept_id, package, seconds, position, lesson_hash)
  select c.id, p_package, p_seconds, p_position, public.learn_lesson_hash(c.title, c.body)
  from public.learn_concepts c where c.id = p_lesson and c.status = 'approved'
  on conflict (concept_id) do update set
    package = excluded.package, seconds = excluded.seconds, position = excluded.position, lesson_hash = excluded.lesson_hash,
    status = 'waiting', computer_id = null, taken_at = null, beat_at = null, progress = 0,
    failures = 0, lost = 0, problem = null, live_at = null, added_at = now();
  if not found then
    raise exception 'no such lesson';
  end if;
end;
$$;

-- Everything /dashboard/video-computers shows.
create function public.video_computers_state() returns jsonb
language sql stable
set search_path = ''
as $$
  select jsonb_build_object(
    'now', now(),
    'paused', (select w.paused from public.video_work w),
    'computers', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', c.id, 'name', c.name, 'joined', c.key_hash is not null, 'started', c.machine_hash is not null,
        'linkUntil', c.pair_until, 'paused', c.paused, 'off', c.off_at is not null, 'seenAt', c.seen_at, 'specs', c.specs,
        'made', c.videos_made, 'makingSeconds', c.making_seconds, 'problem', c.problem, 'problemAt', c.problem_at,
        'lesson', (
          select jsonb_build_object('title', l.title, 'progress', v.progress, 'takenAt', v.taken_at)
          from public.video_jobs v join public.learn_concepts l on l.id = v.concept_id
          where v.computer_id = c.id and v.status = 'making'
        )
      ) order by c.name, c.created_at) from public.video_computers c), '[]'::jsonb),
    'lessons', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', v.concept_id, 'title', l.title, 'chapter', ch.slug, 'slug', l.slug, 'chapterTitle', ch.title,
        'status', v.status, 'progress', v.progress, 'failures', v.failures, 'problem', v.problem,
        'liveAt', v.live_at, 'computer', c.name
      ) order by ch.title, v.position, v.added_at)
      from public.video_jobs v
      join public.learn_concepts l on l.id = v.concept_id
      join public.learn_chapters ch on ch.id = l.chapter_id
      left join public.video_computers c on c.id = v.computer_id), '[]'::jsonb)
  )
$$;

do $$
declare f text;
begin
  foreach f in array array[
    'video_computer_pair(text, text)', 'video_computer_enter(text, text, text)', 'video_job_take(uuid)',
    'video_job_beat(uuid, uuid, integer)', 'video_job_mine(uuid, uuid)', 'video_job_live(uuid, uuid, integer)',
    'video_job_failed(uuid, uuid, text, boolean)', 'video_job_add(uuid, text, numeric, integer)', 'video_computers_state()'
  ] loop
    execute format('revoke execute on function public.%s from public, anon, authenticated', f);
    execute format('grant execute on function public.%s to service_role', f);
  end loop;
end;
$$;

insert into storage.buckets (id, name, public, file_size_limit)
values ('video-work', 'video-work', false, 62914560)
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit;
