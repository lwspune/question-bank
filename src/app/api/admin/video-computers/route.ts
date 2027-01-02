/**
 * /dashboard/video-computers and the phone's "Add this computer" (migration 0410). Superadmin only.
 *   GET -> everything the page shows (lib/videoComputers/status State)
 *   POST { action: "approve", code, name } | { action: "links", names } | { action: "renew", id }
 *        | { action: "pause", id, on } | { action: "pauseAll", on } | { action: "off", id }
 *        | { action: "remove", id } | { action: "retry", lesson }
 * Reply: { ok: true, data } | { ok: false, error }.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { HttpError, requireSuperadmin } from "@/lib/auth";
import { VideoError } from "@/lib/learn/videoServer";
import { boundedArray } from "@/lib/validation/boundedArray";
import { isHash } from "@/lib/videoComputers/pair";
import { approve, createLinks, pause, pauseAll, readState, removeComputer, renewLink, retryLesson, switchOff } from "@/lib/videoComputers/server";

const id = z.uuid();
const name = z.string().trim().min(1).max(40);
const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("approve"), code: z.string().refine(isHash), name }),
  z.object({ action: z.literal("links"), names: boundedArray(name, 40).min(1) }),
  z.object({ action: z.literal("renew"), id }),
  z.object({ action: z.literal("pause"), id, on: z.boolean() }),
  z.object({ action: z.literal("pauseAll"), on: z.boolean() }),
  z.object({ action: z.literal("off"), id }),
  z.object({ action: z.literal("remove"), id }),
  z.object({ action: z.literal("retry"), lesson: id }),
]);

const done = (data: unknown) => NextResponse.json({ ok: true, data });
const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

function problem(err: unknown) {
  if (err instanceof HttpError || err instanceof VideoError) return fail(err.status, err.message);
  console.error("admin video-computers route error", err instanceof Error ? err.message : err);
  return fail(500, "Could not save. Try again.");
}

export async function GET() {
  try {
    await requireSuperadmin();
    return done(await readState());
  } catch (err) {
    return problem(err);
  }
}

async function act(body: z.infer<typeof Body>): Promise<unknown> {
  switch (body.action) {
    case "approve":
      return approve(body.code, body.name);
    case "links":
      return createLinks(body.names);
    case "renew":
      return renewLink(body.id);
    case "pause":
      return pause(body.id, body.on);
    case "pauseAll":
      return pauseAll(body.on);
    case "off":
      return switchOff(body.id);
    case "remove":
      return removeComputer(body.id);
    case "retry":
      return retryLesson(body.lesson);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireSuperadmin();
    const parsed = Body.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail(400, "Invalid request.");
    return done((await act(parsed.data)) ?? null);
  } catch (err) {
    return problem(err);
  }
}
