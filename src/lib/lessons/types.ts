/**
 * A one-hour class for the projector (owner, 2026-12-31): slides a teacher
 * opens one part at a time, from basic to exam level. The words are ours,
 * shortened from /notes for a big screen; the questions are the bank's, by id,
 * so a corrected question is corrected here too.
 */
export const STAGE_ORDER = ["recall", "basic", "build", "exam", "close"] as const;
/** The hour has the first five; a chapter opener has "why" and "ready". */
export type StageId = (typeof STAGE_ORDER)[number] | "why" | "ready";

export const STAGE_LABEL: Record<StageId, string> = {
  recall: "Recall",
  basic: "Basic",
  build: "Build",
  exam: "Exam level",
  close: "Close",
  why: "Why it matters",
  ready: "Ready for it?",
};

/** One trip along a road from A to B; `back` draws it from B to A. */
export type RoadLeg = {
  label: string;
  /** Under the arrow. */
  note?: string;
  /** Where the leg starts and ends, as a share of the road (0 to 1). */
  from: number;
  to: number;
  back?: boolean;
  /** How long it takes, in any unit: the traveller moves to this scale. */
  time: number;
  /** In a race: how long after the others it starts. */
  wait?: number;
};
type Shown = {
  /** Opens with the answer, because it shows it. */
  withAnswer?: boolean;
};
/**
 * A road with an arrow for each trip; `oneRow` puts the parts of one trip end
 * to end, `race` sends every trip off side by side.
 */
export type RoadPicture = Shown & { kind: "road"; start: string; end: string; legs: RoadLeg[]; oneRow?: boolean; race?: boolean };
export type BarPart = { size: number; label: string; note?: string; /** A stop or a rest. */ idle?: boolean };
/** Bars to one scale, usually time: the longer part is the part that counts more. */
export type BarsPicture = Shown & { kind: "bars"; rows: { name: string; parts: BarPart[] }[] };
/** `size` draws a train, whose back end is at `from` and `to`; without it the mover is a dot. */
export type Mover = { label: string; from: number; to: number; start: number; end: number; size?: number };
/** People and trains on parallel tracks, all on one clock. */
export type MotionPicture = Shown & {
  kind: "motion";
  length: number;
  marks: { at: number; label: string }[];
  /** A platform or a bridge. */
  zones: { from: number; to: number; label: string }[];
  movers: Mover[];
};
/** A dot on a round track, or a hand of a clock: where it starts and stops, in turns clockwise from the top. */
export type Turner = { label: string; from: number; to: number; hand?: "hour" | "minute" };
export type DialPicture = Shown & { kind: "dial"; marks: { at: number; label: string }[]; turners: Turner[] };
/** The colour a ball is said to have. */
export type Paint = "red" | "blue" | "green" | "yellow" | "white" | "black" | "purple" | "pink" | "orange";
/** `step` is when it comes in (none or 0: there from the start); `away` is how far off it starts, for a shape that moves into place. */
type Entrance = { step?: number; away?: [number, number] };
/** `fill` picks one of the three picture colours, or is a real colour by name. */
/** `ink`: a thick line in the first or second line colour, for curves that must stand out from the axes. */
type Look = Entrance & { fill?: number | Paint; dashed?: boolean; ink?: number };
export type Shape =
  | ({ type: "poly"; at: [number, number][]; /** Rises from its foot, for a column. */ grow?: boolean } & Look)
  | ({ type: "line"; at: [number, number][] } & Look)
  | ({ type: "circle"; x: number; y: number; r: number } & Look)
  | ({ type: "sector"; x: number; y: number; r: number; from: number; to: number } & Look)
  | ({ type: "words"; x: number; y: number; text: string; side?: "start" | "middle" | "end"; bold?: boolean } & Entrance);
/** Any other drawing, placed by its numbers: a shape, a chart, a table of dice. `alt` says it in words. */
export type FigurePicture = Shown & { kind: "figure"; alt: string; height: number; shapes: Shape[] };
export type LessonPicture = RoadPicture | BarsPicture | MotionPicture | DialPicture | FigurePicture;

/** After the working: why a wrong option looks right, and a quicker route. One line each. */
export type QuestionNotes = { trap?: string; faster?: string };

export type Slide =
  | { kind: "idea"; title: string; formula?: string; points: string[]; picture?: LessonPicture }
  | { kind: "worked"; title: string; prompt: string; steps: string[]; answer: string; picture?: LessonPicture }
  /** A short question of our own the class answers aloud or on paper. */
  | { kind: "try"; title: string; prompt: string; answer: string; working?: string; picture?: LessonPicture }
  | ({ kind: "question"; questionId: string; /** For students who finish first. */ challenge?: boolean; picture?: LessonPicture } & QuestionNotes)
  /** A skill the chapter needs, checked by a show of hands. `more` names the session that teaches it. */
  | { kind: "check"; skill: string; prompt: string; answer: string; reminder: string; more?: string; picture?: LessonPicture }
  | { kind: "mistake"; title: string; wrong: string; right: string; picture?: LessonPicture }
  | { kind: "recap"; points: string[] }
  | { kind: "homework"; questionIds: string[] };

export type Stage = { id: StageId; minutes: number; slides: Slide[] };

export type LessonSession = {
  slug: string;
  exam: string;
  subject: string;
  chapter: string;
  /** Its place in the chapter's teaching order; 0 is the chapter opener, before session 1. */
  number: number;
  title: string;
  /** What a student can do after the hour, in one line. */
  goal: string;
  stages: Stage[];
};
