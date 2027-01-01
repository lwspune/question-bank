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
import { CDS_MENSURATION_2D } from "./sessions/cds-mensuration-2d";
import { CDS_MENSURATION_3D } from "./sessions/cds-mensuration-3d";
import { CDS_TRIGONOMETRY } from "./sessions/cds-trigonometry";
import { CDS_IDENTITIES } from "./sessions/cds-identities";
import { CDS_QUADRATIC } from "./sessions/cds-quadratic";
import { CDS_POLYNOMIALS } from "./sessions/cds-polynomials";
import { CDS_SURDS_INDICES } from "./sessions/cds-surds-indices";
import { CDS_LOGARITHMS } from "./sessions/cds-logarithms";
import { CDS_LINEAR_EQUATIONS } from "./sessions/cds-linear-equations";
import { CDS_INEQUALITIES } from "./sessions/cds-inequalities";
import { CDS_SEQUENCES } from "./sessions/cds-sequences";
import { CDS_SETS } from "./sessions/cds-sets";
import { CDS_CIRCLES } from "./sessions/cds-circles";
import { CDS_QUADRILATERALS } from "./sessions/cds-quadrilaterals";
import { CDS_HEIGHTS } from "./sessions/cds-heights";
import { CDS_STATISTICS } from "./sessions/cds-statistics";
import { CDS_DATA_INTERPRETATION } from "./sessions/cds-data-interpretation";
import { CDS_RATIO } from "./sessions/cds-ratio";
import { CDS_SPEED } from "./sessions/cds-speed";
import { CDS_AVERAGES } from "./sessions/cds-averages";
import { CDS_PERCENTAGE } from "./sessions/cds-percentage";
import { CDS_INTEREST } from "./sessions/cds-interest";
import { CDS_TIME_WORK } from "./sessions/cds-time-work";
import { CDS_OPENERS } from "./sessions/cds-openers";
import { NDA_SETS } from "./sessions/nda-sets";
import { NDA_FUNCTIONS } from "./sessions/nda-functions";
import { NDA_QUADRATIC } from "./sessions/nda-quadratic";
import { NDA_INEQUALITIES } from "./sessions/nda-inequalities";
import { NDA_LOGARITHMS } from "./sessions/nda-logarithms";
import { NDA_BINARY } from "./sessions/nda-binary";
import { NDA_COMPLEX } from "./sessions/nda-complex";
import { NDA_SEQUENCES } from "./sessions/nda-sequences";
import { NDA_PERMUTATION } from "./sessions/nda-permutation";
import { NDA_BINOMIAL_THEOREM } from "./sessions/nda-binomial-theorem";
import { NDA_MATRICES } from "./sessions/nda-matrices";
import { NDA_TRIGONOMETRY } from "./sessions/nda-trigonometry";
import { NDA_TRIG_EQUATIONS } from "./sessions/nda-trig-equations";
import { NDA_INVERSE_TRIG } from "./sessions/nda-inverse-trig";
import { NDA_TRIANGLE } from "./sessions/nda-triangle";
import { NDA_HEIGHTS } from "./sessions/nda-heights";
import { NDA_LINES } from "./sessions/nda-lines";
import { NDA_CIRCLES } from "./sessions/nda-circles";
import { NDA_CONICS } from "./sessions/nda-conics";
import { NDA_THREE_D } from "./sessions/nda-3d";
import { NDA_VECTORS } from "./sessions/nda-vectors";
import { NDA_LIMITS } from "./sessions/nda-limits";
import { NDA_DIFFERENTIATION } from "./sessions/nda-differentiation";
import { NDA_DERIVATIVES } from "./sessions/nda-derivatives";
import { NDA_INDEFINITE } from "./sessions/nda-indefinite";
import { NDA_DEFINITE } from "./sessions/nda-definite";
import { NDA_AREAS } from "./sessions/nda-areas";
import { NDA_DIFF_EQUATIONS } from "./sessions/nda-diff-equations";
import { NDA_STATISTICS } from "./sessions/nda-statistics";
import { NDA_PROBABILITY } from "./sessions/nda-probability";
import { NDA_BINOMIAL_DIST } from "./sessions/nda-binomial-dist";
import { NDA_OPENERS } from "./sessions/nda-openers";
import { CET_SESSIONS } from "./sessions/cet";
import { CET_OPENERS } from "./sessions/cet-openers";

/** Every class session, in teaching order within its chapter. */
export const LESSON_SESSIONS: readonly LessonSession[] = [AFCAT_SPEED_1, AFCAT_SPEED_2, AFCAT_SPEED_3, ...AFCAT_SPEED_REST, ...AFCAT_PERCENTAGE, ...AFCAT_RATIO, ...AFCAT_AVERAGE, ...AFCAT_PROFIT_LOSS, ...AFCAT_INTEREST, ...AFCAT_TIME_WORK, ...AFCAT_MIXTURE, ...AFCAT_NUMBER_SYSTEM, ...AFCAT_LCM_HCF, ...AFCAT_DECIMALS, ...AFCAT_SQUARES, ...AFCAT_INDICES, ...AFCAT_CLOCK, ...AFCAT_PROBABILITY, ...AFCAT_SEQUENCE, ...AFCAT_STATISTICS, ...AFCAT_AREA, ...AFCAT_VOLUME, ...AFCAT_HEIGHTS, ...CDS_NUMBER_SYSTEM, ...CDS_LINES_ANGLES, ...CDS_TRIANGLES, ...CDS_MENSURATION_2D, ...CDS_MENSURATION_3D, ...CDS_TRIGONOMETRY, ...CDS_IDENTITIES, ...CDS_QUADRATIC, ...CDS_POLYNOMIALS, ...CDS_SURDS_INDICES, ...CDS_LOGARITHMS, ...CDS_LINEAR_EQUATIONS, ...CDS_INEQUALITIES, ...CDS_SEQUENCES, ...CDS_SETS, ...CDS_CIRCLES, ...CDS_QUADRILATERALS, ...CDS_HEIGHTS, ...CDS_STATISTICS, ...CDS_DATA_INTERPRETATION, ...CDS_RATIO, ...CDS_SPEED, ...CDS_AVERAGES, ...CDS_PERCENTAGE, ...CDS_INTEREST, ...CDS_TIME_WORK, ...NDA_SETS, ...NDA_FUNCTIONS, ...NDA_QUADRATIC, ...NDA_INEQUALITIES, ...NDA_LOGARITHMS, ...NDA_BINARY, ...NDA_COMPLEX, ...NDA_SEQUENCES, ...NDA_PERMUTATION, ...NDA_BINOMIAL_THEOREM, ...NDA_MATRICES, ...NDA_TRIGONOMETRY, ...NDA_TRIG_EQUATIONS, ...NDA_INVERSE_TRIG, ...NDA_TRIANGLE, ...NDA_HEIGHTS, ...NDA_LINES, ...NDA_CIRCLES, ...NDA_CONICS, ...NDA_VECTORS, ...NDA_THREE_D, ...NDA_LIMITS, ...NDA_DIFFERENTIATION, ...NDA_DERIVATIVES, ...NDA_INDEFINITE, ...NDA_DEFINITE, ...NDA_AREAS, ...NDA_DIFF_EQUATIONS, ...NDA_STATISTICS, ...NDA_PROBABILITY, ...NDA_BINOMIAL_DIST, ...CET_SESSIONS];

/** The ten minutes before a chapter's first session. */
export const LESSON_OPENERS: readonly LessonSession[] = [...CDS_OPENERS, ...NDA_OPENERS, ...CET_OPENERS];

export function findSession(slug: string): LessonSession | null {
  return [...LESSON_OPENERS, ...LESSON_SESSIONS].find((s) => s.slug === slug) ?? null;
}

export type ChapterSessions = { key: string; exam: string; subject: string; chapter: string; opener?: LessonSession; sessions: LessonSession[] };

export function sessionsByChapter(): ChapterSessions[] {
  const groups = new Map<string, ChapterSessions>();
  for (const s of LESSON_SESSIONS) {
    const key = `${s.exam}|${s.subject}|${s.chapter}`;
    const g = groups.get(key) ?? { key, exam: s.exam, subject: s.subject, chapter: s.chapter, opener: LESSON_OPENERS.find((o) => o.exam === s.exam && o.subject === s.subject && o.chapter === s.chapter), sessions: [] };
    g.sessions.push(s);
    groups.set(key, g);
  }
  return [...groups.values()];
}
