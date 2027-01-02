/** What /dashboard/video-computers shows (video_computers_state(), 0410). Pure. */
export type Computer = {
  id: string;
  name: string;
  /** It has traded its code or link for a key. */
  joined: boolean;
  /** Its program has run at least once. */
  started: boolean;
  linkUntil: string | null;
  paused: boolean;
  off: boolean;
  seenAt: string | null;
  specs: string | null;
  made: number;
  makingSeconds: number;
  problem: string | null;
  problemAt: string | null;
  lesson: { title: string; progress: number; takenAt: string } | null;
};

export type Lesson = {
  id: string;
  title: string;
  chapter: string;
  slug: string;
  chapterTitle: string;
  status: "waiting" | "making" | "live" | "stopped";
  progress: number;
  failures: number;
  problem: string | null;
  liveAt: string | null;
  computer: string | null;
};

export type State = { now: string; paused: boolean; computers: Computer[]; lessons: Lesson[] };

export type Status = "working" | "waiting" | "paused" | "away" | "off" | "not-started" | "link" | "link-old";

/** A computer speaks every minute or two, so five silent minutes mean it is switched off. */
const AWAY_MS = 5 * 60_000;

export function computerStatus(c: Computer, allPaused: boolean, now: number): Status {
  if (c.off) return "off";
  if (!c.joined) return c.linkUntil && Date.parse(c.linkUntil) > now ? "link" : "link-old";
  if (!c.started) return "not-started";
  if (c.paused || allPaused) return "paused";
  if (!c.seenAt || now - Date.parse(c.seenAt) > AWAY_MS) return "away";
  return c.lesson ? "working" : "waiting";
}

export const averageMinutes = (c: { made: number; makingSeconds: number }): number | null =>
  c.made > 0 ? Math.round(c.makingSeconds / c.made / 60) : null;
