/**
 * A Learn lesson's video (2027-01-01, migration 0409): a lesson with one shows it in place of its
 * slides, then its questions. Uploading on /dashboard/learn-videos puts it live; no deploy.
 *
 * Pure: names, addresses, matching files to lessons. Spec: tests/learn-video.test.ts.
 */
export const LEARN_VIDEOS_BUCKET = "learn-videos";
/** The bucket's own limit (0409). */
export const MAX_VIDEO_BYTES = 60 * 1024 * 1024;
export const MAX_CAPTION_BYTES = 200 * 1024;

/** What a viewer's page needs to play one: `id` is the lesson's (concept's) id. */
export type LessonVideo = { id: string; version: string; captions: boolean; seconds: number };

export type VideoPart = "mp4" | "webp" | "vtt";
export const VIDEO_TYPES: Record<VideoPart, string> = { mp4: "video/mp4", webp: "image/webp", vtt: "text/vtt" };

export const videoObjectPath = (v: { id: string; version: string }, part: VideoPart): string => `${v.id}/${v.version}.${part}`;

export const videoUrl = (v: { id: string; version: string }, part: VideoPart, supabaseUrl: string): string =>
  `${supabaseUrl.replace(/\/+$/, "")}/storage/v1/object/public/${LEARN_VIDEOS_BUCKET}/${videoObjectPath(v, part)}`;

const NAME = /^([a-z0-9]+(?:-[a-z0-9]+)*)__([a-z0-9]+(?:-[a-z0-9]+)*)(?: ?\(\d+\))?\.(mp4|vtt)$/i;

/** "vectors__dot-product.mp4" -> its lesson. A browser's " (1)" on a second download is ignored. */
export function parseVideoFileName(name: string): { chapter: string; slug: string; part: "mp4" | "vtt" } | null {
  const m = NAME.exec(name.trim());
  return m ? { chapter: m[1].toLowerCase(), slug: m[2].toLowerCase(), part: m[3].toLowerCase() as "mp4" | "vtt" } : null;
}

export const videoFileName = (lesson: { chapter: string; slug: string }): string => `${lesson.chapter}__${lesson.slug}.mp4`;

type FileLike = { name: string; size: number };
type LessonLike = { id: string; chapter: string; slug: string; video: unknown };

export type VideoRow<F extends FileLike> = {
  /** The video's file name, unique in the list. */
  name: string;
  file: F;
  captions: F | null;
  lessonId: string | null;
  problem: string | null;
};

const stem = (name: string) => name.replace(/(?: ?\(\d+\))?\.[a-z0-9]+$/i, "").trim().toLowerCase();

/**
 * Dropped files as upload rows: each MP4 finds its lesson by name, each .vtt joins the MP4 of the
 * same name. `chosen` is a lesson picked by hand for a file whose name matched none.
 * `ignored` names files that are neither, or subtitles with no video beside them.
 */
export function videoRows<F extends FileLike>(
  files: readonly F[],
  lessons: readonly LessonLike[],
  chosen: Readonly<Record<string, string>> = {},
): { rows: VideoRow<F>[]; ignored: string[] } {
  const byKey = new Map(lessons.map((l) => [`${l.chapter}/${l.slug}`, l.id]));
  const ids = new Set(lessons.map((l) => l.id));
  const isVideo = (f: F) => /\.mp4$/i.test(f.name);
  const captions = new Map(files.filter((f) => /\.vtt$/i.test(f.name)).map((f) => [stem(f.name), f]));
  const used = new Set<string>();
  const taken = new Set<string>();
  const rows = files.filter(isVideo).map((file) => {
    const parsed = parseVideoFileName(file.name);
    const pick = chosen[file.name];
    const lessonId = (pick && ids.has(pick) ? pick : null) ?? (parsed && byKey.get(`${parsed.chapter}/${parsed.slug}`)) ?? null;
    const vtt = captions.get(stem(file.name)) ?? null;
    if (vtt) used.add(vtt.name);
    let problem: string | null = null;
    if (file.size === 0) problem = "The file is empty";
    else if (file.size > MAX_VIDEO_BYTES) problem = `Over ${MAX_VIDEO_BYTES / 1024 / 1024} MB`;
    else if (vtt && vtt.size > MAX_CAPTION_BYTES) problem = "The subtitle file is too large";
    else if (!lessonId) problem = "No lesson here has this name";
    else if (taken.has(lessonId)) problem = "Another file is for the same lesson";
    if (lessonId && !problem) taken.add(lessonId);
    return { name: file.name, file, captions: vtt, lessonId, problem };
  });
  const ignored = files.filter((f) => !isVideo(f) && !used.has(f.name)).map((f) => f.name);
  return { rows, ignored };
}

/** 375.4 -> "6:15". */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Seconds actually played, from a video's `played` ranges: skipping ahead is not watching. */
export function secondsPlayed(ranges: { length: number; start(i: number): number; end(i: number): number }): number {
  let sum = 0;
  for (let i = 0; i < ranges.length; i++) sum += Math.max(0, ranges.end(i) - ranges.start(i));
  return Math.floor(sum);
}

/**
 * Whether Play fills the screen (owner, 2027-01-01): on a phone, where the picture's writing is too
 * small upright; never on a computer or tablet, where it reads well in the page.
 */
export const fillsOnPlay = (o: { coarse: boolean; shortSide: number }): boolean => o.coarse && o.shortSide < 600;

/** The reply of learn_video() (0409), or null when it is not one. */
export function parseLessonVideo(raw: unknown): LessonVideo | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || !/^[0-9a-f-]{36}$/i.test(r.id)) return null;
  if (typeof r.version !== "string" || !/^[0-9]{13}$/.test(r.version)) return null;
  if (typeof r.seconds !== "number" || !(r.seconds > 0)) return null;
  return { id: r.id, version: r.version, captions: r.captions === true, seconds: r.seconds };
}

/** What a lesson shows: its video, its slides, or its questions come to from the video. */
export type Surface = "video" | "slides" | "questions";

/**
 * Without a video, the slides (which end in the questions, as before). With one, what the student
 * chose; until they choose, the video, or the questions for a student who has answered here before.
 */
export function lessonSurface(o: { hasVideo: boolean; chosen: Surface | null; resumes: boolean }): Surface {
  if (!o.hasVideo) return "slides";
  return o.chosen ?? (o.resumes ? "questions" : "video");
}
