import "server-only";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { createTypedAdminClient } from "@/lib/supabase/admin";
import { lessonHref } from "./links";
import { LEARN_VIDEOS_BUCKET, type LessonVideo, MAX_VIDEO_BYTES, parseLessonVideo, type VideoPart, videoObjectPath } from "./video";

/** Lesson videos on the server (migration 0409): the viewer's read, and the superadmin page's writes. */

/** This lesson's video, or null. Throws when the read fails. */
export async function getLessonVideo(chapter: string, concept: string): Promise<LessonVideo | null> {
  const { data, error } = await createSupabaseAnonClient().rpc("learn_video", { p_chapter: chapter, p_concept: concept });
  if (error) throw new Error(`learn_video: ${error.message}`);
  return parseLessonVideo(data);
}

/** One lesson of a course on /dashboard/learn-videos, as learn_video_lessons() returns it. */
export type VideoLesson = {
  id: string;
  chapter: string;
  slug: string;
  title: string;
  courseChapter: string;
  video: {
    version: string;
    captions: boolean;
    seconds: number;
    bytes: number;
    uploadedAt: string;
    /** The lesson's text changed after this video went up. */
    changed: boolean;
    visits: number;
    reached: number;
  } | null;
};

export async function listVideoLessons(course: string): Promise<VideoLesson[]> {
  const { data, error } = await createTypedAdminClient().rpc("learn_video_lessons", { p_course: course });
  if (error) throw new Error(`learn_video_lessons: ${error.message}`);
  return (data ?? []) as VideoLesson[];
}

/** A rule the caller broke, in words for the page. */
export class VideoError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

type LessonRow = { id: string; path: string };

async function lessonRow(id: string): Promise<LessonRow> {
  const { data, error } = await createTypedAdminClient()
    .from("learn_concepts")
    .select("id, slug, status, learn_chapters!inner(slug)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data || data.status !== "approved") throw new VideoError(404, "No such lesson.");
  return { id: data.id, path: lessonHref(data.learn_chapters.slug, data.slug) };
}

const partsOf = (captions: boolean): VideoPart[] => (captions ? ["mp4", "webp", "vtt"] : ["mp4", "webp"]);

/** Signed addresses the browser uploads straight to, so a video never passes through our server. */
export async function startVideoUpload(lessonId: string, captions: boolean, now: number) {
  await lessonRow(lessonId);
  const version = String(now);
  const bucket = createTypedAdminClient().storage.from(LEARN_VIDEOS_BUCKET);
  const uploads = await Promise.all(
    partsOf(captions).map(async (part) => {
      const { data, error } = await bucket.createSignedUploadUrl(videoObjectPath({ id: lessonId, version }, part));
      if (error) throw new Error(`signing ${part}: ${error.message}`);
      return { part, path: data.path, token: data.token, url: data.signedUrl };
    }),
  );
  return { version, uploads };
}

/**
 * The files are up: check they are, then make the video live. The version it replaces is kept (a
 * student may be halfway through it); anything older goes. Returns the lesson page's address.
 */
export async function finishVideoUpload(o: { lessonId: string; version: string; captions: boolean; seconds: number }): Promise<string> {
  const lesson = await lessonRow(o.lessonId);
  const db = createTypedAdminClient();
  const bucket = db.storage.from(LEARN_VIDEOS_BUCKET);
  const { data: files, error } = await bucket.list(o.lessonId, { limit: 1000 });
  if (error) throw new Error(`listing: ${error.message}`);
  const sizes = new Map(files.map((f) => [f.name, Number(f.metadata?.size ?? 0)]));
  for (const part of partsOf(o.captions)) {
    if (!sizes.get(`${o.version}.${part}`)) throw new VideoError(409, "The upload did not finish. Try this file again.");
  }
  const bytes = sizes.get(`${o.version}.mp4`) as number;
  if (bytes > MAX_VIDEO_BYTES) throw new VideoError(422, "The video is too large.");

  const { data: before, error: be } = await db.from("learn_videos").select("version").eq("concept_id", o.lessonId).maybeSingle();
  if (be) throw new Error(be.message);
  const { error: se } = await db.rpc("learn_video_save", {
    p_concept: o.lessonId,
    p_version: o.version,
    p_captions: o.captions,
    p_seconds: o.seconds,
    p_bytes: bytes,
  });
  if (se) throw new Error(`learn_video_save: ${se.message}`);

  const keep = new Set([o.version, before?.version]);
  await removeFiles(o.lessonId, files.map((f) => f.name).filter((name) => !keep.has(name.split(".")[0])));
  return lesson.path;
}

/** Take a lesson's video away: its slides return. Returns the lesson page's address. */
export async function removeVideo(lessonId: string): Promise<string> {
  const lesson = await lessonRow(lessonId);
  const db = createTypedAdminClient();
  const { error } = await db.from("learn_videos").delete().eq("concept_id", lessonId);
  if (error) throw new Error(error.message);
  const { data: files, error: le } = await db.storage.from(LEARN_VIDEOS_BUCKET).list(lessonId, { limit: 1000 });
  if (le) console.error("learn videos: listing files to remove failed", lessonId, le.message);
  await removeFiles(lessonId, (files ?? []).map((f) => f.name));
  return lesson.path;
}

/** Files nobody points at any more. A failure leaves them in storage, harmless: logged, not thrown. */
async function removeFiles(lessonId: string, names: string[]) {
  if (names.length === 0) return;
  const { error } = await createTypedAdminClient().storage.from(LEARN_VIDEOS_BUCKET).remove(names.map((n) => `${lessonId}/${n}`));
  if (error) console.error("learn videos: removing old files failed", lessonId, error.message);
}
