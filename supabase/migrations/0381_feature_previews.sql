-- 0381_feature_previews.sql — which feature previews each account has been shown.
--
-- WHAT IT IS (owner, 2026-12-26). A feature preview is a short animated popup
-- shown the first time a student meets a feature (the first: the "How did you
-- get it?" box on the question card). Each one shows ONCE PER ACCOUNT, EVER,
-- across phones and laptops. The owner chose this over a weekly cap; never two
-- previews on one visit is kept in the browser (lib/featurePreview/rules).
--
-- WHY A TABLE AND NOT user_activity. "Once ever" has to be decided and
-- recorded in one step, or two tabs can both show it. POST
-- /api/feature-preview/claim inserts (user_id, feature) with ON CONFLICT DO
-- NOTHING: a row coming back means "show it", none means "already shown". The
-- primary key is what makes it once; user_activity has no such key per feature
-- and its dedupe keys are per day for the box's own events.
--
-- WHY THE ID IS CHECKED BY SHAPE, NOT BY A LIST. The feature list lives in code
-- (lib/featurePreview/catalog.ts, the one list the popups and the coming
-- /features page read), and the route accepts only ids on it. A list in this
-- CHECK would need a migration for every new feature; the shape CHECK keeps
-- junk out and mirrors FEATURE_ID_RE.
--
-- WHO WRITES. Only the claim route, with the service role, after it has
-- checked the session and the split. No insert, update or delete policy: a
-- student cannot mark a preview seen or unseen. A student reads their own rows
-- (nothing reads them today; it keeps the door the same as user_activity's).
--
-- THE SPLIT. Half of accounts get no popup (experiment feature-preview-ask-box)
-- and get no row: the readout finds both halves from user_id, see
-- scripts/chat/feature-preview-readout.sql.

create table public.feature_previews (
  user_id uuid not null references auth.users (id) on delete cascade,
  feature text not null check (feature ~ '^[a-z][a-z_]{1,39}$'),
  shown_at timestamptz not null default now(),
  primary key (user_id, feature)
);

comment on table public.feature_previews is
  'One row per account per feature preview shown (once ever). Written only by POST /api/feature-preview/claim (service role). Migration 0381.';

alter table public.feature_previews enable row level security;

create policy feature_previews_select_own on public.feature_previews
  for select to authenticated
  using (user_id = (select auth.uid()));
