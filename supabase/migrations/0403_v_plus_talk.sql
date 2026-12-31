-- V+ Stage 2 (0403, 2027-01-01): V+ reads the student's own working and answers
-- it, at two moments of a lesson (src/lib/plus/tutor.ts has the rules).
--
-- v_plus_members.live: the AI, member by member, OFF until the owner turns it
-- on, because every reply costs money. The code reads a missing column as off,
-- so this is safe in either order with the deploy.
--
-- v_plus_turns: one row for each thing the student sent, written BEFORE the AI
-- is asked, so a call that dies half way is still counted and two taps are one
-- reply (the unique index). `said` is what they typed (email and phone masked),
-- `reply` what V+ said back, `held` what it would have said when the guard
-- stopped a reply that gave the answer away: the owner reads those.
--
-- A photo of working is kept like V's other photos (0364): private v-photos
-- bucket, deleted after 30 days by npm run v:photos:purge; the text stays.
--
-- Service role only, as 0402. New objects and one new column with a default.

alter table public.v_plus_members add column live boolean not null default false;

create table public.v_plus_turns (
  id uuid primary key,
  lesson_id uuid not null references public.v_plus_lessons (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  moment text not null check (moment in ('how', 'teach')),
  -- The question; null while an idea is being taught.
  ref uuid,
  n smallint not null check (n between 1 and 3),
  said text check (said is null or length(said) between 1 and 1500),
  photo boolean not null default false,
  storage_path text,
  photo_deleted_at timestamptz,
  status text not null default 'asked' check (status in ('asked', 'ok', 'failed')),
  reply jsonb check (reply is null or jsonb_typeof(reply) = 'object'),
  held text,
  error text,
  model text,
  tokens_in integer not null default 0 check (tokens_in >= 0),
  tokens_out integer not null default 0 check (tokens_out >= 0),
  created_at timestamptz not null default now(),
  constraint v_plus_turns_sent check (said is not null or photo),
  constraint v_plus_turns_ref check ((moment = 'how') = (ref is not null)),
  constraint v_plus_turns_reply check ((status = 'ok') = (reply is not null)),
  constraint v_plus_turns_photo check (storage_path is null or (photo and photo_deleted_at is null))
);
create unique index v_plus_turns_once on public.v_plus_turns (lesson_id, moment, ref, n) nulls not distinct where status <> 'failed';
create index v_plus_turns_user on public.v_plus_turns (user_id, created_at desc);
create index v_plus_turns_at on public.v_plus_turns (created_at);

alter table public.v_plus_turns enable row level security;
revoke all on public.v_plus_turns from anon, authenticated;
comment on table public.v_plus_turns is 'What a V+ student sent about their working, and the reply (0403, src/lib/plus/talk.ts). Service role only.';

-- What the limits are checked against: this student's replies since p_day, and
-- everyone's tokens since p_month. A failed call counts in the money only.
create function public.get_v_plus_usage(p_user uuid, p_day timestamptz, p_month timestamptz)
returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'today', (select count(*) from public.v_plus_turns t where t.user_id = p_user and t.created_at >= p_day and t.status <> 'failed'),
    'tokensIn', coalesce(sum(t.tokens_in), 0),
    'tokensOut', coalesce(sum(t.tokens_out), 0))
    from public.v_plus_turns t where t.created_at >= p_month
$$;
revoke all on function public.get_v_plus_usage(uuid, timestamptz, timestamptz) from public, anon, authenticated;
grant execute on function public.get_v_plus_usage(uuid, timestamptz, timestamptz) to service_role;
