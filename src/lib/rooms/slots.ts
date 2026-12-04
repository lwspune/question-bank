/**
 * The circle's three question slots a day (owner, 2026-11-30): 07:00, 13:00
 * and 19:00 IST. A slot runs until the next one starts, so a cron run that
 * arrives late still posts its own slot's question, and a re-run inside the
 * slot finds it already posted (post_exam_room_daily_if_missing, 0304).
 * Pure. Spec: tests/rooms-three-a-day.test.ts.
 */

export const DAILY_SLOTS_IST = [7, 13, 19] as const;

const IST_OFFSET_MS = 330 * 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;

/** The start of the slot running at `now`; before 07:00 IST, the previous evening's. */
export function slotStart(now: Date): Date {
  const istMs = now.getTime() + IST_OFFSET_MS;
  const dayStart = Math.floor(istMs / DAY_MS) * DAY_MS;
  const hour = (istMs - dayStart) / HOUR_MS;
  const started = DAILY_SLOTS_IST.filter((h) => h <= hour);
  const startIst = started.length
    ? dayStart + started[started.length - 1] * HOUR_MS
    : dayStart - DAY_MS + DAILY_SLOTS_IST[DAILY_SLOTS_IST.length - 1] * HOUR_MS;
  return new Date(startIst - IST_OFFSET_MS);
}
