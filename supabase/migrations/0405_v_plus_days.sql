-- V+ Stage 3 (0405, 2027-01-01): how many days a week the student can study,
-- the one thing the plan to the exam (src/lib/plus/plan.ts) cannot work out
-- from their answers. Null = not asked yet. The rest of the plan is worked out
-- each time, so it can never disagree with what they did.
--
-- One nullable column, and the code reads a missing one as "not asked", so
-- this is safe in either order with the deploy.

alter table public.v_plus_members add column days smallint check (days is null or days between 1 and 7);

comment on column public.v_plus_members.days is 'Days a week they said they can study; null = not asked yet (0405).';
