-- 0303_download_pass.sql -- a third www pass: the Download Pass (downloads only, short).
--
-- WHY (owner, 2026-11-30): from 3 Nov to 30 Nov, 417 students met a download
-- box's pass offer and 22 bought (5.3%). The ₹499 Premium Pass was the only
-- way to download, and download buyers come for one paper before a test
-- (median 1 answer revealed before paying, 2 after). The Download Pass is the
-- smaller yes: PDF downloads only, for a short time (7 days, ₹79 at launch;
-- the price and length are DATA at /dashboard/pricing).
--
-- It is a SECOND offer, shown only after a student taps a reason for not
-- buying under a download box's Premium offer. The app keeps it off /pricing
-- and out of every wall's first offer (lib/billing/plans SECOND_OFFER_SCOPES),
-- so it cannot take a sale from Premium.
--
-- WHAT IT UNLOCKS, AND WHAT IT DOES NOT. Downloads are checked only in the
-- app, against the request 'downloads', which 'download_pass' covers there
-- (lib/entitlements/access SCOPE_IMPLIES). Every SQL pass check lists the
-- ONLINE passes by name ('all', 'mocks', 'teacher', 'practice':
-- private.user_has_pass, private.user_has_mock_access, 0294's overrun check),
-- so it lifts no online limit without any change here: answers, drill, saves,
-- mocks and V stay free-account. The daily paper limit (0137, 0299) applies to
-- every account, so a holder downloads as many papers a day as a Premium one.
--
-- A plan row with this scope is added at /dashboard/pricing AFTER the code
-- that knows the scope is deployed; before that the app would sell a pass it
-- does not recognise. An entitlement needs no change: only 'downloads' and
-- 'free' are refused there (0212, 0210).

alter table public.plans drop constraint plans_scope_check;
alter table public.plans
  add constraint plans_scope_check check (scope in ('mocks', 'practice', 'teacher', 'imat', 'mcat', 'download_pass'));
