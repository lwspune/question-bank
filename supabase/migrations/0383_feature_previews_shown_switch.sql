-- 0383: five more feature previews (owner, 2026-12-26) — record both halves'
-- first meeting, and a switch for the new previews.
--
-- 0382 made public.feature_previews one row per account per feature, written
-- only when the popup SHOWED. The half of accounts that gets no popup (the 5th
-- character from the end of the account id even, lib/featurePreview/rules)
-- left no row, so its readout had to find "first met the feature" in each
-- feature's own events. The box has such an event (surface_viewed 'ask_box'
-- shown); Hint, Step by step, the chapter's Fix them line, V's camera button
-- and a Learn lesson do not. So the claim route now writes the first meeting
-- for BOTH halves and says which:
--   shown = true   the popup showed (the popup half, and the owner always)
--   shown = false  the other half met the feature; no popup
-- shown_at keeps its name and means "first met". Rows 0382 wrote were all
-- shown, hence the default. "Once ever" is still the primary key: a second
-- meeting inserts nothing in either half.
--
-- chat_settings.feature_previews holds the five later previews (Hint, Step by
-- step, Fix your mistakes, Photo question, Learn) until the owner turns them
-- on at /dashboard/chat, so the push can go out first. The box's preview keeps
-- riding the box's own switch (ask_how_card). While it is off the claim route
-- answers { off: true }, writes nothing, and the browser keeps no answer, so it
-- asks again once the switch is on.
--
-- Additive, no data rewritten. Rollback: drop both columns.

alter table public.feature_previews
  add column if not exists shown boolean not null default true;

comment on column public.feature_previews.shown is
  'true: the popup showed at shown_at. false: the account is in the no-popup half (lib/featurePreview/rules previewArm) and first met the feature at shown_at (0383).';

comment on column public.feature_previews.shown_at is
  'When the account first met the feature: the popup showing (shown) or, for the no-popup half, the meeting itself (0383).';

alter table public.chat_settings
  add column if not exists feature_previews boolean not null default false;

comment on column public.chat_settings.feature_previews is
  'The five later feature previews (Hint, Step by step, Fix your mistakes, Photo question, Learn; lib/featurePreview/catalog previewSwitch). The box preview rides ask_how_card. Off by default (0383).';
