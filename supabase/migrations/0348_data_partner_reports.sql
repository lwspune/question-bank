-- 0348: Data API Phase 6b, reports back.
--
-- A partner company tells us a question is wrong through POST /v1/reports,
-- and reads what we did about it through GET /v1/reports and
-- GET /v1/reports/{id}, or on the portal's Reports page. We close a report
-- at /superadmin/data-partners/reports with a status and a note the partner
-- reads; the fix itself reaches them through the changes feed.
--
-- Why a table of its own and not question_reports (0024): that table is a
-- student's report inside an organisation (org_id and reported_by NOT NULL,
-- read at the org-scoped /dashboard/reports). A partner company has no org
-- and no account behind a key, and its reports need a status and note THEY
-- can read, which question_reports never shows its reporter.
--
-- The checking function gains two calls:
--   'report'  sending a report: its own daily cap of 200 per company, so a
--             noisy sync cannot spend the day's lookups and the other way round.
--   'reports' reading reports: shares the 500 a day of exams + question.
-- data_api_authorize is re-created whole from 0344 with only those lines
-- changed (CREATE OR REPLACE keeps its grants).
--
-- question_id carries no foreign key on purpose: a report outlives the
-- question it names (a duplicate we delete is a report we closed), and the
-- partner must still read our answer.

-- ─── The reports ───────────────────────────────────────────────────────────

create table public.data_partner_reports (
  id              uuid primary key default gen_random_uuid(),
  partner_id      uuid not null references public.data_partners(id) on delete cascade,
  key_id          uuid references public.data_api_keys(id) on delete set null,
  question_id     uuid not null,
  exam_id         uuid not null references public.exams(id) on delete cascade,
  category        text not null check (category in (
                    'wrong_answer', 'wrong_solution', 'typo', 'figure',
                    'classification', 'sitting_details', 'other')),
  details         text not null check (length(btrim(details)) between 1 and 2000),
  -- The partner's own ticket id. A retry with the same one returns the report
  -- already filed instead of a second.
  reference       text check (reference is null or length(btrim(reference)) between 1 and 100),
  status          text not null default 'open' check (status in ('open', 'fixed', 'no_change', 'duplicate')),
  resolution_note text check (resolution_note is null or length(btrim(resolution_note)) between 1 and 1000),
  created_at      timestamptz not null default now(),
  resolved_at     timestamptz,
  check ((status = 'open') = (resolved_at is null))
);
create unique index data_partner_reports_reference_key
  on public.data_partner_reports (partner_id, reference) where reference is not null;
create index data_partner_reports_partner_idx on public.data_partner_reports (partner_id, created_at desc, id desc);
create index data_partner_reports_open_idx on public.data_partner_reports (created_at) where status = 'open';

alter table public.data_partner_reports enable row level security;
revoke all on public.data_partner_reports from anon, authenticated;
-- A partner login reads its own company's reports; writes are service-role only.
grant select on public.data_partner_reports to authenticated;
create policy data_partner_reports_own on public.data_partner_reports for select to authenticated
  using (partner_id in (select private.current_user_data_partner_ids()));

-- ─── The two new calls ─────────────────────────────────────────────────────

alter table public.data_api_requests drop constraint data_api_requests_endpoint_check;
alter table public.data_api_requests add constraint data_api_requests_endpoint_check
  check (endpoint in ('exams', 'snapshot', 'changes', 'question', 'reports', 'report'));

create or replace function public.data_api_authorize(
  p_key_hash text, p_endpoint text, p_exam_id uuid default null, p_now timestamptz default null
) returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v_now     timestamptz := coalesce(p_now, now());
  v_local   timestamp   := v_now at time zone 'Asia/Kolkata';
  v_today   date        := (v_now at time zone 'Asia/Kolkata')::date;
  v_day_lo  timestamptz := (v_today::timestamp) at time zone 'Asia/Kolkata';
  v_bucket  text[];
  v_cap     integer;
  k         public.data_api_keys%rowtype;
  p         public.data_partners%rowtype;
  g         public.data_partner_grants%rowtype;
  v_outcome text;
  v_retry   integer;
  v_calls   integer;
  v_oldest  timestamptz;
  v_req     bigint;
begin
  if p_endpoint is null or p_endpoint not in ('exams', 'snapshot', 'changes', 'question', 'reports', 'report') then
    raise exception 'unknown endpoint: %', p_endpoint using errcode = '22023';
  end if;

  select * into k from public.data_api_keys where key_hash = p_key_hash;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'invalid_key');
  end if;
  select * into p from public.data_partners where id = k.partner_id;

  -- One company's calls one at a time, so the counts below cannot race.
  perform pg_advisory_xact_lock(hashtextextended('data_api_partner:' || p.id::text, 0));

  -- 60 calls a minute per key, refused calls included, so a loop that keeps
  -- hitting an error is slowed too.
  select count(*), min(at) into v_calls, v_oldest
    from public.data_api_requests
   where key_id = k.id and at > v_now - interval '60 seconds' and at <= v_now;
  if v_calls >= 60 then
    v_outcome := 'rate_limited';
    v_retry := greatest(1, ceil(extract(epoch from (v_oldest + interval '60 seconds' - v_now)))::integer);
  elsif k.revoked_at is not null then
    v_outcome := 'key_cancelled';
  elsif p.status = 'suspended' then
    v_outcome := 'licence_suspended';
  elsif p.status = 'ended' or (p.licence_ends_on is not null and v_today > p.licence_ends_on) then
    v_outcome := 'licence_ended';
  elsif p_endpoint in ('snapshot', 'changes') and p_exam_id is null then
    v_outcome := 'bad_request';
  end if;

  if v_outcome is null and p_exam_id is not null then
    select * into g from public.data_partner_grants where partner_id = p.id and exam_id = p_exam_id;
    if not found or v_today < g.starts_on then
      v_outcome := 'exam_not_licensed';
    elsif v_today > g.ends_on then
      v_outcome := 'licence_ended';
    end if;
  end if;

  if v_outcome is null and p_endpoint = 'changes'
     and not (v_local::time >= time '01:00' and v_local::time < time '04:00') then
    v_outcome := 'outside_sync_window';
  end if;

  if v_outcome is null then
    -- Daily caps per company, reset at 00:00 IST. exams, question and reading
    -- reports share one; sending reports has its own.
    v_bucket := case p_endpoint
                  when 'changes'  then array['changes']
                  when 'snapshot' then array['snapshot']
                  when 'report'   then array['report']
                  else array['exams', 'question', 'reports'] end;
    v_cap := case p_endpoint when 'snapshot' then 20 when 'report' then 200 else 500 end;
    select count(*) into v_calls
      from public.data_api_requests
     where partner_id = p.id and outcome = 'ok' and endpoint = any(v_bucket)
       and at >= v_day_lo and at < v_day_lo + interval '1 day';
    if v_calls >= v_cap then
      v_outcome := 'daily_limit';
    end if;
  end if;

  insert into public.data_api_requests (key_id, partner_id, endpoint, exam_id, outcome, at)
  values (k.id, p.id, p_endpoint, p_exam_id, coalesce(v_outcome, 'ok'), v_now)
  returning id into v_req;

  if v_outcome is not null then
    return jsonb_strip_nulls(jsonb_build_object(
      'ok', false, 'error', v_outcome, 'retry_after', v_retry, 'request_id', v_req
    ));
  end if;

  update public.data_api_keys set last_used_at = v_now where id = k.id;

  return jsonb_build_object(
    'ok', true,
    'partner_id', p.id,
    'key_id', k.id,
    'request_id', v_req,
    'exams', coalesce((
      select jsonb_agg(jsonb_build_object(
               'exam_id', gr.exam_id, 'starts_on', gr.starts_on, 'ends_on', gr.ends_on,
               'status', case when v_today < gr.starts_on then 'not_started'
                              when v_today > gr.ends_on or p.licence_ends_on < v_today then 'ended'
                              else 'active' end
             ) order by gr.exam_id)
        from public.data_partner_grants gr where gr.partner_id = p.id
    ), '[]'::jsonb)
  );
end $$;
