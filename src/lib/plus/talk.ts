import "server-only";
/**
 * V+ Stage 2 (0403): takes what the student sent, asks the AI, keeps both. The
 * rules are in tutor.ts. A "no" of any kind (off, over a limit, the AI down)
 * is `away`, and the lesson goes on as it does without the AI.
 */
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { ConceptUnit } from "@/app/notes/_types";
import { getIdeaNote } from "@/lib/basics/checkService";
import { maskPersonal } from "@/lib/chat/maskPersonal";
import { removePhotoFiles, uploadPhotoFile } from "@/lib/chat/photoAdmin";
import type { PhotoType } from "@/lib/chat/photo";
import { istDayKey, istDayStartIso } from "@/lib/email/dueNudge";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { lessonNow, type Member } from "./query";
import { questionStep, type PlusEvent, type PlusLesson, type Reason } from "./session";
import { getTeaching } from "./teach";
import { teachText } from "./teach/core";
import { guard, mayTalk, parseTutor, patternLine, turnCostUsd, tutorSystem, tutorText, type Moment, type Turn, type TutorFacts, type TutorReply } from "./tutor";
import { askTutor } from "./tutorAi";

/** A row still waiting after this long belongs to a call that died. */
const DEAD_MS = 70_000;

export type TurnRow = Turn & { lessonId: string; status: "asked" | "ok" | "failed"; held: string | null; error: string | null; storagePath: string | null; costUsd: number };
type Raw = { id: string; lesson_id: string; moment: Moment; ref: string | null; said: string | null; photo: boolean; storage_path: string | null; status: TurnRow["status"]; reply: TutorReply | null; held: string | null; error: string | null; tokens_in: number; tokens_out: number; created_at: string };

export async function loadTurns(admin: SupabaseClient, lessonIds: readonly string[]): Promise<TurnRow[]> {
  if (lessonIds.length === 0) return [];
  const { data, error } = await admin
    .from("v_plus_turns")
    .select("id, lesson_id, moment, ref, said, photo, storage_path, status, reply, held, error, tokens_in, tokens_out, created_at")
    .in("lesson_id", [...lessonIds])
    .order("created_at")
    .limit(1000);
  if (error) throw new Error(`v+ turns: ${error.message}`);
  return (data as Raw[]).map((r) => ({
    id: r.id, lessonId: r.lesson_id, moment: r.moment, ref: r.ref, said: r.said, photo: r.photo, storagePath: r.storage_path, status: r.status,
    reply: r.reply, held: r.held, error: r.error, costUsd: turnCostUsd(r.tokens_in, r.tokens_out), at: r.created_at,
  }));
}

export async function loadUsage(admin: SupabaseClient, userId: string, now: Date): Promise<{ today: number; monthUsd: number }> {
  const month = istDayStartIso(new Date(`${istDayKey(now).slice(0, 7)}-01T00:00:00+05:30`));
  const { data, error } = await admin.rpc("get_v_plus_usage", { p_user: userId, p_day: istDayStartIso(now), p_month: month });
  if (error) throw new Error(`v+ usage: ${error.message}`);
  const u = data as { today: number; tokensIn: number; tokensOut: number };
  return { today: u.today, monthUsd: turnCostUsd(u.tokensIn, u.tokensOut) };
}

/** What the student sees of one turn. */
export type SeenTurn = { id: string; said: string | null; photo: boolean; say: string; kind: Reason; done: boolean };
const seen = (t: { id: string; said: string | null; photo: boolean }, r: TutorReply): SeenTurn => ({ id: t.id, said: t.said, photo: t.photo, say: r.say, kind: r.kind, done: r.done });
export type TalkState = { live: boolean; turns: SeenTurn[] };
const OFF: TalkState = { live: false, turns: [] };

/** For the page: may they talk here, and what has been said so far. An error is "off", so the lesson still opens. */
export async function talkState(admin: SupabaseClient, m: Member, lessonId: string, moment: Moment, ref: string | null, now: Date): Promise<TalkState> {
  if (!m.live) return OFF;
  try {
    const [all, usage] = await Promise.all([loadTurns(admin, [lessonId]), loadUsage(admin, m.userId, now)]);
    const turns = all.filter((t) => t.moment === moment && t.ref === ref).flatMap((t) => (t.reply ? [seen(t, t.reply)] : []));
    return { live: mayTalk({ live: true, turns: turns.length, ...usage }), turns };
  } catch (e) {
    console.error("v+ talk state", e instanceof Error ? e.message : e);
    return OFF;
  }
}

export type TalkInput = { moment: Moment; questionId: string | null; said: string | null; photo: { bytes: Uint8Array; type: PhotoType } | null };
export type TalkResult = { status: "said"; turn: SeenTurn } | { status: "away" };

/** Null when the lesson is not at this moment (another tab moved it on, or a second tap). */
export async function talk(admin: SupabaseClient, m: Member, lesson: PlusLesson, i: TalkInput, now: Date): Promise<TalkResult | null> {
  if (!m.live) return { status: "away" };
  const [state, all, usage] = await Promise.all([lessonNow(admin, m, lesson, now), loadTurns(admin, [lesson.id]), loadUsage(admin, m.userId, now)]);
  const { step } = state;
  let picked: string[] = [];
  if (i.moment === "teach") {
    if (step.step !== "teach") return null;
  } else {
    const at = i.questionId ? questionStep(i.questionId, state.events) : null;
    if ((step.step !== "try" && step.step !== "recall") || step.questionId !== i.questionId || at?.status !== "how") return null;
    picked = at.struck;
  }
  const ref = i.moment === "how" ? i.questionId : null;
  const here = all.filter((t) => t.moment === i.moment && t.ref === ref && t.status !== "failed");
  const waiting = here.filter((t) => t.status === "asked");
  if (waiting.some((t) => now.getTime() - Date.parse(t.at) < DEAD_MS)) return null;
  const before = here.filter((t) => t.reply);
  if (before.some((t) => t.reply!.done)) return null;
  if (!mayTalk({ live: true, turns: before.length, ...usage })) return { status: "away" };
  if (waiting.length > 0) await must(admin.from("v_plus_turns").update({ status: "failed", error: "no reply came" }).in("id", waiting.map((t) => t.id)), "clear");

  const said = i.said ? maskPersonal(i.said) : null;
  const id = randomUUID();
  const claim = await admin.from("v_plus_turns").insert({ id, lesson_id: lesson.id, user_id: m.userId, moment: i.moment, ref, n: before.length + 1, said, photo: i.photo !== null });
  if (claim.error?.code === "23505") return null;
  if (claim.error) throw new Error(`v+ turn: ${claim.error.message}`);

  try {
    const facts = i.moment === "how" ? await questionFacts(admin, m, i.questionId!, picked) : await ideaFacts(admin, m, step.step === "teach" ? step.idea : lesson.idea, lesson.chapterId, state.events);
    const [got, path] = await Promise.all([
      askTutor({
        system: tutorSystem(i.moment),
        text: tutorText(facts, before, said, i.photo !== null),
        photo: i.photo && { base64: Buffer.from(i.photo.bytes).toString("base64"), mediaType: i.photo.type },
        figure: facts.figure,
      }),
      i.photo ? keepPhoto(admin, m.userId, id, i.photo) : null,
    ]);
    const raw = got.text ? parseTutor(got.text) : null;
    const working = [...before.flatMap((t) => [t.said, t.reply?.read]), said].filter(Boolean).join("\n");
    const reply = raw && guard(raw, facts, working);
    if (!reply) console.error("v+ tutor", got.error ?? "not the agreed shape");
    const saved = await admin.from("v_plus_turns").update({
      status: reply ? "ok" : "failed",
      reply,
      held: reply && reply.say !== raw!.say ? raw!.say : null,
      error: reply ? null : (got.error ?? "not the agreed shape"),
      storage_path: path,
      model: got.model,
      tokens_in: got.tokensIn,
      tokens_out: got.tokensOut,
    }).eq("id", id);
    if (saved.error) {
      // A file no row names would never be deleted.
      if (path) await removePhotoFiles(admin, [path]).catch(() => {});
      throw new Error(`v+ turn save: ${saved.error.message}`);
    }
    return reply ? { status: "said", turn: seen({ id, said, photo: i.photo !== null }, reply) } : { status: "away" };
  } catch (e) {
    await admin.from("v_plus_turns").update({ status: "failed", error: "our side failed" }).eq("id", id).eq("status", "asked");
    throw e;
  }
}

async function must(p: PromiseLike<{ error: { message: string } | null }>, what: string) {
  const { error } = await p;
  if (error) throw new Error(`v+ ${what}: ${error.message}`);
}

/** Kept for the owner to read; the reply does not wait on it going well. */
async function keepPhoto(admin: SupabaseClient, userId: string, id: string, photo: NonNullable<TalkInput["photo"]>): Promise<string | null> {
  const path = `${userId}/plus-${id}.${{ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[photo.type]}`;
  try {
    await uploadPhotoFile(admin, path, photo.bytes, photo.type);
    return path;
  } catch (e) {
    console.error("v+ photo", e instanceof Error ? e.message : e);
    return null;
  }
}

type Facts = TutorFacts & { figure: string | null };
type QuestionRow = {
  text: string; context: string | null; solution: string | null; image_url: string | null;
  options: { label: string; text: string; is_correct: boolean }[];
  exams: { name: string }; subjects: { name: string }; chapters: { name: string };
};

async function questionFacts(admin: SupabaseClient, m: Member, id: string, picked: string[]): Promise<Facts> {
  const [q, how] = await Promise.all([
    admin.from("questions").select("text, context, solution, image_url, options(label, text, is_correct), exams(name), subjects(name), chapters(name)").eq("id", id).single().overrideTypes<QuestionRow, { merge: false }>(),
    admin.from("v_plus_events").select("reason").eq("user_id", m.userId).eq("kind", "how").order("id", { ascending: false }).limit(10),
  ]);
  if (q.error) throw new Error(`v+ question: ${q.error.message}`);
  if (how.error) throw new Error(`v+ reasons: ${how.error.message}`);
  const r = q.data;
  const options = [...r.options].sort((a, b) => a.label.localeCompare(b.label)).map((o) => ({ label: o.label, text: o.text }));
  const right = r.options.find((o) => o.is_correct);
  return {
    moment: "how",
    exam: r.exams.name,
    subject: r.subjects.name,
    chapter: r.chapters.name.trim(),
    question: [r.context, r.text].filter(Boolean).join("\n\n"),
    options,
    key: right ? { label: right.label, text: right.text } : null,
    picked,
    solution: r.solution,
    idea: null,
    pattern: patternLine((how.data as { reason: Reason }[]).map((h) => h.reason)),
    figure: r.image_url ? publicImageUrl(process.env.NEXT_PUBLIC_SUPABASE_URL!, r.image_url) : null,
  };
}

async function ideaFacts(admin: SupabaseClient, m: Member, idea: string, chapterId: string, events: readonly PlusEvent[]): Promise<Facts> {
  const [note, teaching, ch] = await Promise.all([getIdeaNote(idea), getTeaching(idea), admin.from("chapters").select("name, subjects(name, exams(name))").eq("id", chapterId).single().overrideTypes<{ name: string; subjects: { name: string; exams: { name: string } } }, { merge: false }>()]);
  if (!note) throw new Error(`v+ note: none for ${idea}`);
  if (ch.error) throw new Error(`v+ chapter: ${ch.error.message}`);
  const c = ch.data;
  return { moment: "teach", exam: c.subjects.exams.name, subject: c.subjects.name, chapter: c.name.trim(), question: null, options: [], key: null, picked: [], solution: null, idea: { name: note.name, note: noteText(note), steps: teaching && teachText(teaching, events) }, pattern: null, figure: null };
}

/** The note as the student sees it (components/basics/IdeaNote). */
function noteText(n: ConceptUnit): string {
  const trap = n.traps?.[0];
  return [
    n.intuition,
    n.definition,
    n.kind === "formula" && n.formula ? `Formula: ${n.formula.latex}` : null,
    n.kind === "reference" ? JSON.stringify(n.table) : null,
    trap ? `Watch out: ${trap.title} ${trap.body}` : null,
  ].filter(Boolean).join("\n\n");
}

