"use client";

import { type DragEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, BookOpen, Check, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { lessonHref } from "@/lib/learn/links";
import { clock, LEARN_VIDEOS_BUCKET, VIDEO_TYPES, type VideoPart, type VideoRow, videoRows } from "@/lib/learn/video";
import type { VideoLesson } from "@/lib/learn/videoServer";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { readVideo, type VideoFacts } from "./readVideo";

/**
 * The upload page's working part: drop files, check each found its lesson, press one button. The
 * browser reads each video's length and takes its opening picture, then sends the files straight to
 * storage one video at a time, so one that fails leaves the others live.
 */

const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

async function call<T>(body: object): Promise<T> {
  const res = await fetch("/api/admin/learn-videos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const reply = (await res.json().catch(() => null)) as { ok: true; data: T } | { ok: false; error: string } | null;
  if (!reply?.ok) throw new Error(reply?.error ?? `The server did not answer (${res.status}).`);
  return reply.data;
}

export default function LearnVideosClient({ course, courses, lessons }: { course: string; courses: { slug: string; name: string }[]; lessons: VideoLesson[] }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [chosen, setChosen] = useState<Record<string, string>>({});
  // What the browser read from each video, by file name; "bad" is one it cannot play.
  const [facts, setFacts] = useState<Record<string, VideoFacts | "bad">>({});
  const [over, setOver] = useState(false);
  const [sending, setSending] = useState<string | null>(null);
  const [failures, setFailures] = useState<Record<string, string>>({});
  const [removing, setRemoving] = useState<{ id: string; busy: boolean } | null>(null);

  const byId = useMemo(() => new Map(lessons.map((l) => [l.id, l])), [lessons]);
  const { rows, ignored } = useMemo(() => videoRows(files, lessons, chosen), [files, lessons, chosen]);
  const problemOf = (r: VideoRow<File>) => r.problem ?? (facts[r.name] === "bad" ? "This browser cannot play it. It must be an MP4 (H.264)" : null);
  const ready = rows.filter((r) => !problemOf(r) && typeof facts[r.name] === "object");
  const reading = rows.some((r) => !r.problem && facts[r.name] === undefined);
  const live = lessons.filter((l) => l.video).length;
  const chapters = useMemo(() => {
    const out: { title: string; lessons: VideoLesson[] }[] = [];
    for (const l of lessons) {
      const last = out[out.length - 1];
      if (last?.title === l.courseChapter) last.lessons.push(l);
      else out.push({ title: l.courseChapter, lessons: [l] });
    }
    return out;
  }, [lessons]);

  // A tab closed halfway leaves a video unsent.
  useEffect(() => {
    if (!sending) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [sending]);

  async function add(list: FileList | null) {
    const added = Array.from(list ?? []);
    if (added.length === 0) return;
    const names = new Set(added.map((f) => f.name));
    const without = <T,>(o: Record<string, T>) => Object.fromEntries(Object.entries(o).filter(([k]) => !names.has(k)));
    // The same name again is a newer copy of the file.
    setFiles((old) => [...old.filter((f) => !names.has(f.name)), ...added]);
    setFacts(without);
    setFailures(without);
    for (const file of added) {
      if (!/\.mp4$/i.test(file.name)) continue;
      const read = await readVideo(file).catch((e) => {
        console.error("lesson videos: reading a file failed", file.name, e);
        return "bad" as const;
      });
      setFacts((old) => ({ ...old, [file.name]: read }));
    }
  }

  async function send(row: VideoRow<File>, read: VideoFacts) {
    const lessonId = row.lessonId as string;
    const captions = row.captions !== null;
    const started = await call<{ version: string; uploads: { part: VideoPart; path: string; token: string }[] }>({ action: "start", lessonId, captions });
    const body: Record<VideoPart, Blob | null> = { mp4: row.file, webp: read.poster, vtt: row.captions };
    const storage = createSupabaseBrowserClient().storage.from(LEARN_VIDEOS_BUCKET);
    await Promise.all(
      started.uploads.map(async ({ part, path, token }) => {
        // Windows gives a .vtt no type, and the bucket takes only the three it knows.
        const file = new Blob([body[part] as Blob], { type: VIDEO_TYPES[part] });
        const { error } = await storage.uploadToSignedUrl(path, token, file, { contentType: VIDEO_TYPES[part], cacheControl: "31536000" });
        if (error) throw new Error(`The upload stopped: ${error.message}`);
      }),
    );
    await call({ action: "finish", lessonId, version: started.version, captions, seconds: read.seconds });
  }

  async function sendAll() {
    let done = 0;
    for (const row of ready) {
      setSending(row.name);
      try {
        await send(row, facts[row.name] as VideoFacts);
        done++;
        setFiles((old) => old.filter((f) => f !== row.file && f !== row.captions));
      } catch (e) {
        console.error("lesson videos: upload failed", row.name, e);
        setFailures((old) => ({ ...old, [row.name]: e instanceof Error ? e.message : "The upload failed." }));
      }
    }
    setSending(null);
    const failed = ready.length - done;
    if (done > 0) toast.success(`${done} ${done === 1 ? "video is" : "videos are"} live.`);
    if (failed > 0) toast.error(`${failed} did not upload. The reason is beside each one.`);
    router.refresh();
  }

  async function remove(lesson: VideoLesson) {
    setRemoving({ id: lesson.id, busy: true });
    try {
      await call({ action: "remove", lessonId: lesson.id });
      toast.success(`${lesson.title} is back to its slides.`);
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not remove it.");
    } finally {
      setRemoving(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-medium" htmlFor="course">
          Course
        </label>
        <select
          id="course"
          value={course}
          disabled={sending !== null}
          onChange={(e) => router.push(`/dashboard/learn-videos?course=${e.target.value}`)}
          className="mt-1 h-11 w-full max-w-sm rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {courses.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <p className="mt-3 text-muted-foreground">
          {live} of {lessons.length} lessons {live === 1 ? "has" : "have"} a video. A lesson without one keeps its slides.
        </p>
      </div>

      <div
        onDragOver={(e: DragEvent) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e: DragEvent) => {
          e.preventDefault();
          setOver(false);
          if (!sending) void add(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center ${over ? "border-brand bg-brand/5" : "border-input bg-card"}`}
      >
        <Upload className="h-6 w-6" aria-hidden="true" />
        <p className="mt-1">
          Drop videos here, or{" "}
          <Button type="button" variant="tertiary" className="h-11 px-0 text-base" disabled={sending !== null} onClick={() => inputRef.current?.click()}>
            choose files
          </Button>
        </p>
        <p className="text-sm text-muted-foreground">
          MP4 files named after their lesson, like <span className="break-all font-medium">{lessons[0] ? `${lessons[0].chapter}__${lessons[0].slug}.mp4` : "chapter__lesson.mp4"}</span>. Subtitle files (.vtt) can go in together.
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".mp4,.vtt,video/mp4,text/vtt"
          className="sr-only"
          tabIndex={-1}
          aria-label="Choose video files"
          onChange={(e) => {
            void add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {(rows.length > 0 || ignored.length > 0) && (
        <section aria-labelledby="ready-heading">
          <h2 id="ready-heading" className="text-lg font-semibold">
            Ready to upload
          </h2>
          <div className="mt-3 overflow-hidden rounded-2xl border bg-card">
            <ul className="divide-y">
              {rows.map((row) => {
                const read = facts[row.name];
                const problem = problemOf(row);
                const lesson = row.lessonId ? byId.get(row.lessonId) : undefined;
                return (
                  <li key={row.name} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
                    {typeof read === "object" ? (
                      // eslint-disable-next-line @next/next/no-img-element -- a picture made in this browser a moment ago
                      <img src={read.posterUrl} alt="" className="aspect-video w-20 rounded border object-cover" />
                    ) : (
                      <span className="aspect-video w-20 rounded border bg-muted" />
                    )}
                    <div className="min-w-0 flex-1 basis-48">
                      <p className="font-medium">{lesson?.title ?? "No lesson yet"}</p>
                      <p className="break-all text-sm text-muted-foreground">
                        {row.name} · {mb(row.file.size)}
                        {typeof read === "object" && ` · ${clock(read.seconds)}`} · {row.captions ? "subtitles included" : "no subtitles"}
                      </p>
                      {failures[row.name] && <p className="text-sm text-destructive">{failures[row.name]}</p>}
                    </div>
                    {sending === row.name ? (
                      <Status icon="busy" text="Uploading" />
                    ) : problem ? (
                      <Status icon="warn" text={`${problem}. Will not upload.`} />
                    ) : read === undefined ? (
                      <Status icon="busy" text="Checking" />
                    ) : lesson?.video ? (
                      <Status icon="warn" text="Replaces the live video" />
                    ) : (
                      <Status icon="ok" text="Ready" />
                    )}
                    {!row.lessonId && (
                      <select
                        aria-label={`Choose the lesson for ${row.name}`}
                        value=""
                        onChange={(e) => setChosen((old) => ({ ...old, [row.name]: e.target.value }))}
                        className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-56"
                      >
                        <option value="" disabled>
                          Choose lesson
                        </option>
                        {chapters.map((c) => (
                          <optgroup key={c.title} label={c.title}>
                            {c.lessons.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.title}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    )}
                  </li>
                );
              })}
              {ignored.length > 0 && <li className="break-all px-4 py-3 text-sm text-muted-foreground">Not used: {ignored.join(", ")}. A subtitle file needs its video beside it.</li>}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/40 px-4 py-3">
              <Button type="button" variant="tertiary" className="h-11 px-0" disabled={sending !== null} onClick={() => setFiles([])}>
                Clear the list
              </Button>
              <Button type="button" variant="brand" className="h-11" disabled={sending !== null || reading || ready.length === 0} onClick={() => void sendAll()}>
                <Upload className="h-4 w-4" aria-hidden="true" />
                {sending ? "Uploading" : reading ? "Checking the files" : `Upload ${ready.length} and make live`}
              </Button>
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Students see a video within a minute of its upload.</p>
        </section>
      )}

      {chapters.map((c) => (
        <section key={c.title} aria-label={c.title}>
          <h2 className="text-lg font-semibold">{c.title}</h2>
          <ul className="mt-3 divide-y overflow-hidden rounded-2xl border bg-card">
            {c.lessons.map((l) => (
              <li key={l.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
                <div className="min-w-0 flex-1 basis-56">
                  <Link
                    href={lessonHref(l.chapter, l.slug, { course })}
                    prefetch={false}
                    target="_blank"
                    className="font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {l.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {l.video
                      ? `Added ${day(l.video.uploadedAt)} · ${clock(l.video.seconds)} · watched ${l.video.visits} ${l.video.visits === 1 ? "time" : "times"}, ${l.video.reached} reached the questions`
                      : "No video yet"}
                  </p>
                </div>
                {!l.video ? <Status icon="slides" text="Slides" /> : l.video.changed ? <Status icon="warn" text="Lesson text changed" /> : <Status icon="ok" text="Video live" />}
                {l.video &&
                  (removing?.id === l.id ? (
                    <span className="flex gap-2">
                      <Button type="button" variant="destructive" className="h-11" disabled={removing.busy} onClick={() => void remove(l)}>
                        {removing.busy ? "Removing" : "Show the slides again"}
                      </Button>
                      <Button type="button" variant="outline" className="h-11" disabled={removing.busy} onClick={() => setRemoving(null)}>
                        Keep
                      </Button>
                    </span>
                  ) : (
                    <Button type="button" variant="tertiary" className="h-11 px-0" disabled={sending !== null} onClick={() => setRemoving({ id: l.id, busy: false })} aria-label={`Remove the video of ${l.title}`}>
                      Remove
                    </Button>
                  ))}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const ICONS = { ok: Check, warn: AlertTriangle, slides: BookOpen, busy: Loader2 } as const;
const TONES = {
  // The green is for shapes only (3:1): the words stay in the text colour.
  ok: "text-foreground [&>svg]:text-result-right",
  warn: "text-amber-800 dark:text-amber-300",
  slides: "text-muted-foreground",
  busy: "text-muted-foreground",
} as const;

function Status({ icon, text }: { icon: keyof typeof ICONS; text: string }) {
  const Icon = ICONS[icon];
  return (
    <p className={`flex items-center gap-1.5 text-sm font-medium ${TONES[icon]}`}>
      <Icon className={`h-4 w-4 shrink-0 ${icon === "busy" ? "animate-spin" : ""}`} aria-hidden="true" />
      {text}
    </p>
  );
}
