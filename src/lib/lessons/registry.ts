import type { LessonSession } from "./types";
import { AFCAT_SPEED_1 } from "./sessions/afcat-speed-1";
import { AFCAT_SPEED_2 } from "./sessions/afcat-speed-2";
import { AFCAT_SPEED_3 } from "./sessions/afcat-speed-3";
import { AFCAT_PERCENTAGE } from "./sessions/afcat-percentage";
import { AFCAT_SPEED_REST } from "./sessions/afcat-speed-rest";
import { AFCAT_RATIO } from "./sessions/afcat-ratio";
import { AFCAT_AVERAGE } from "./sessions/afcat-average";
import { AFCAT_PROFIT_LOSS } from "./sessions/afcat-profit-loss";

/** Every class session, in teaching order within its chapter. */
export const LESSON_SESSIONS: readonly LessonSession[] = [AFCAT_SPEED_1, AFCAT_SPEED_2, AFCAT_SPEED_3, ...AFCAT_SPEED_REST, ...AFCAT_PERCENTAGE, ...AFCAT_RATIO, ...AFCAT_AVERAGE, ...AFCAT_PROFIT_LOSS];

export function findSession(slug: string): LessonSession | null {
  return LESSON_SESSIONS.find((s) => s.slug === slug) ?? null;
}

export type ChapterSessions = { key: string; exam: string; subject: string; chapter: string; sessions: LessonSession[] };

export function sessionsByChapter(): ChapterSessions[] {
  const groups = new Map<string, ChapterSessions>();
  for (const s of LESSON_SESSIONS) {
    const key = `${s.exam}|${s.subject}|${s.chapter}`;
    const g = groups.get(key) ?? { key, exam: s.exam, subject: s.subject, chapter: s.chapter, sessions: [] };
    g.sessions.push(s);
    groups.set(key, g);
  }
  return [...groups.values()];
}
