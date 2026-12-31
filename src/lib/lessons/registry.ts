import type { LessonSession } from "./types";
import { AFCAT_SPEED_1 } from "./sessions/afcat-speed-1";
import { AFCAT_SPEED_2 } from "./sessions/afcat-speed-2";
import { AFCAT_SPEED_3 } from "./sessions/afcat-speed-3";
import { AFCAT_PERCENTAGE } from "./sessions/afcat-percentage";
import { AFCAT_SPEED_REST } from "./sessions/afcat-speed-rest";
import { AFCAT_RATIO } from "./sessions/afcat-ratio";
import { AFCAT_AVERAGE } from "./sessions/afcat-average";
import { AFCAT_PROFIT_LOSS } from "./sessions/afcat-profit-loss";
import { AFCAT_INTEREST } from "./sessions/afcat-interest";
import { AFCAT_TIME_WORK } from "./sessions/afcat-time-work";
import { AFCAT_MIXTURE } from "./sessions/afcat-mixture";
import { AFCAT_NUMBER_SYSTEM } from "./sessions/afcat-number-system";
import { AFCAT_LCM_HCF } from "./sessions/afcat-lcm-hcf";
import { AFCAT_DECIMALS } from "./sessions/afcat-decimals";
import { AFCAT_SQUARES } from "./sessions/afcat-squares";
import { AFCAT_INDICES } from "./sessions/afcat-indices";
import { AFCAT_CLOCK } from "./sessions/afcat-clock";
import { AFCAT_PROBABILITY } from "./sessions/afcat-probability";
import { AFCAT_SEQUENCE } from "./sessions/afcat-sequence";
import { AFCAT_STATISTICS } from "./sessions/afcat-statistics";
import { AFCAT_AREA } from "./sessions/afcat-area";
import { AFCAT_VOLUME } from "./sessions/afcat-volume";
import { AFCAT_HEIGHTS } from "./sessions/afcat-heights";
import { CDS_NUMBER_SYSTEM } from "./sessions/cds-number-system";
import { CDS_LINES_ANGLES } from "./sessions/cds-lines-angles";
import { CDS_TRIANGLES } from "./sessions/cds-triangles";

/** Every class session, in teaching order within its chapter. */
export const LESSON_SESSIONS: readonly LessonSession[] = [AFCAT_SPEED_1, AFCAT_SPEED_2, AFCAT_SPEED_3, ...AFCAT_SPEED_REST, ...AFCAT_PERCENTAGE, ...AFCAT_RATIO, ...AFCAT_AVERAGE, ...AFCAT_PROFIT_LOSS, ...AFCAT_INTEREST, ...AFCAT_TIME_WORK, ...AFCAT_MIXTURE, ...AFCAT_NUMBER_SYSTEM, ...AFCAT_LCM_HCF, ...AFCAT_DECIMALS, ...AFCAT_SQUARES, ...AFCAT_INDICES, ...AFCAT_CLOCK, ...AFCAT_PROBABILITY, ...AFCAT_SEQUENCE, ...AFCAT_STATISTICS, ...AFCAT_AREA, ...AFCAT_VOLUME, ...AFCAT_HEIGHTS, ...CDS_NUMBER_SYSTEM, ...CDS_LINES_ANGLES, ...CDS_TRIANGLES];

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
