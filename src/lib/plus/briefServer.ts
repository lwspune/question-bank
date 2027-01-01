import "server-only";
/** The reads behind brief.ts. Null for anyone who does not have V+. */
import type { SupabaseClient } from "@supabase/supabase-js";
import { daysUntilIst } from "@/lib/exam/calendar";
import { plusBrief } from "./brief";
import { nameOf } from "./names";
import { openCards } from "./pick";
import { mondayOf, revising } from "./plan";
import { loadEvents, loadLastLessons, loadMember, loadOpenLesson, todayOf } from "./query";
import { examOnFor, getBelief } from "./service";
import { lessonEnd } from "./session";
import { istDayKey } from "@/lib/email/dueNudge";

/** Lessons looked back over; more than a week of them. */
const LOOK_BACK = 10;
const TAUGHT = 3;

export async function plusBriefFor(admin: SupabaseClient, userId: string, now: Date): Promise<string | null> {
  const member = await loadMember(admin, userId);
  if (!member) return null;
  const [rows, examOn, open, last] = await Promise.all([
    getBelief(member, now),
    examOnFor(member, now),
    loadOpenLesson(admin, userId, now),
    loadLastLessons(admin, userId, LOOK_BACK),
  ]);
  const events = await loadEvents(admin, last.map((l) => l.id));
  const name = (idea: string) => nameOf(rows.find((r) => r.idea === idea) ?? { idea, name: null });
  const today = todayOf(rows, now, revising(examOn, now)).idea;
  const stateOf = (idea: string) => rows.find((r) => r.idea === idea)?.reading.state;
  /** The newest lesson on each idea. */
  const taught = new Map<string, string>();
  for (const l of last) if (!taught.has(l.gap ?? l.idea)) taught.set(l.gap ?? l.idea, l.finishedAt!);
  const slipped = [...new Set(last.flatMap((l) => lessonEnd(l, events.get(l.id) ?? []).slipped))].filter((i) => stateOf(i) !== "knows" && rows.find((r) => r.idea === i)?.card.choice !== "out");
  const wanted = openCards(rows.map((r) => r.card), now).filter((c) => c.choice === "in");
  const monday = mondayOf(now);
  return plusBrief({
    now,
    exam: member.exam,
    daysLeft: examOn ? daysUntilIst(examOn, now) : null,
    days: member.days,
    doneThisWeek: last.filter((l) => istDayKey(new Date(l.finishedAt!)) >= monday).length,
    today: today && { name: await name(today.idea), chapter: today.chapter, state: today.reading.state, lastRight: today.reading.lastRight, marks: today.card.marks },
    open: open && (await name(open.gap ?? open.idea)),
    taught: await Promise.all([...taught].slice(0, TAUGHT).map(async ([idea, at]) => ({ name: await name(idea), at, state: stateOf(idea) ?? "unseen" }))),
    wanted: await Promise.all(wanted.slice(0, TAUGHT).map((c) => name(c.idea))),
    slipped: await Promise.all(slipped.slice(0, TAUGHT).map(name)),
  });
}
