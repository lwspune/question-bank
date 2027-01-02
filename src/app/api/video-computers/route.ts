/**
 * What a school computer making lesson videos calls (migration 0410). Every call but "join" carries
 * its key in x-computer-key, and names the computer it runs on.
 *   GET  ?file=boot.mjs                           -> that file of the program
 *   POST { action: "join", secret }               -> { key, name } once approved, else null
 *        { action: "next", machine, specs, lesson, problem }
 *                                                -> the program's files, and a lesson to draw
 *        { action: "beat", lesson, progress }     -> true to carry on, false to stop
 *        { action: "upload", lesson }             -> signed addresses for the finished files
 *        { action: "finish", lesson, version, seconds, took } -> checks the files, makes it live
 *        { action: "failed", lesson, problem }
 * Reply: { ok: true, data } | { ok: false, error }. 403 and 410 tell the program to stop for good.
 */
import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { VideoError } from "@/lib/learn/videoServer";
import { isHash } from "@/lib/videoComputers/pair";
import { beat, enter, failed, finish, join, next, programFile, upload } from "@/lib/videoComputers/server";

const machine = z.string().refine(isHash);
const lesson = z.uuid();
const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("join"), secret: z.string().refine(isHash) }),
  z.object({ action: z.literal("next"), machine, specs: z.string().max(300).nullish(), lesson: z.boolean().default(true), problem: z.string().max(4000).nullish() }),
  z.object({ action: z.literal("beat"), machine, lesson, progress: z.number().int().min(0).max(100) }),
  z.object({ action: z.literal("upload"), machine, lesson }),
  z.object({
    action: z.literal("finish"),
    machine,
    lesson,
    version: z.string().regex(/^[0-9]{13}$/),
    seconds: z.number().int().min(5).max(3600),
    took: z.number().int().min(0).max(1_000_000),
  }),
  z.object({ action: z.literal("failed"), machine, lesson, problem: z.string().min(1).max(4000) }),
]);

const NO_STORE = { "cache-control": "private, no-store" };
const done = (data: unknown) => NextResponse.json({ ok: true, data }, { headers: NO_STORE });
const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });

function problem(err: unknown) {
  if (err instanceof VideoError) return fail(err.status, err.message);
  console.error("video-computers route error", err instanceof Error ? err.message : err);
  return fail(500, "The server had a problem. Try again.");
}

const keyOf = (request: NextRequest) => {
  const key = request.headers.get("x-computer-key");
  if (!isHash(key)) throw new VideoError(401, "This computer is not on the list.");
  return key;
};

export async function GET(request: NextRequest) {
  try {
    const url = await programFile(keyOf(request), request.nextUrl.searchParams.get("file") ?? "");
    return NextResponse.redirect(url, { status: 302, headers: NO_STORE });
  } catch (err) {
    return problem(err);
  }
}

export async function POST(request: NextRequest) {
  try {
    const parsed = Body.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail(400, "Invalid request.");
    const body = parsed.data;
    if (body.action === "join") return done(await join(body.secret));

    const computer = await enter(keyOf(request), body.machine, body.action === "next" ? (body.specs ?? null) : null);
    switch (body.action) {
      case "next":
        return done(await next(computer, body.lesson, body.problem ?? null));
      case "beat":
        return done(await beat(computer, body.lesson, body.progress));
      case "upload":
        return done(await upload(computer, body.lesson));
      case "finish":
        revalidatePath(await finish(computer, body));
        return done(null);
      case "failed":
        await failed(computer, body.lesson, body.problem);
        return done(null);
    }
  } catch (err) {
    return problem(err);
  }
}
