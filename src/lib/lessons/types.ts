/**
 * A one-hour class for the projector (owner, 2026-12-31): slides a teacher
 * opens one part at a time, from basic to exam level. The words are ours,
 * shortened from /notes for a big screen; the questions are the bank's, by id,
 * so a corrected question is corrected here too.
 */
export const STAGE_ORDER = ["recall", "basic", "build", "exam", "close"] as const;
export type StageId = (typeof STAGE_ORDER)[number];

export const STAGE_LABEL: Record<StageId, string> = {
  recall: "Recall",
  basic: "Basic",
  build: "Build",
  exam: "Exam level",
  close: "Close",
};

/** One trip along a road from A to B; `back` draws it from B to A. */
export type RoadLeg = {
  label: string;
  /** Where the leg starts and ends, as a share of the road (0 to 1). */
  from: number;
  to: number;
  back?: boolean;
};
export type RoadPicture = { start: string; end: string; legs: RoadLeg[]; alt: string };

export type Slide =
  | { kind: "idea"; title: string; formula?: string; points: string[]; picture?: RoadPicture }
  | { kind: "worked"; title: string; prompt: string; steps: string[]; answer: string; picture?: RoadPicture }
  /** A short question of our own the class answers aloud or on paper. */
  | { kind: "try"; title: string; prompt: string; answer: string; working?: string }
  | { kind: "question"; questionId: string; /** For students who finish first. */ challenge?: boolean }
  | { kind: "mistake"; title: string; wrong: string; right: string }
  | { kind: "recap"; points: string[] }
  | { kind: "homework"; questionIds: string[] };

export type Stage = { id: StageId; minutes: number; slides: Slide[] };

export type LessonSession = {
  slug: string;
  exam: string;
  subject: string;
  chapter: string;
  /** Its place in the chapter's teaching order. */
  number: number;
  title: string;
  /** What a student can do after the hour, in one line. */
  goal: string;
  stages: Stage[];
};
