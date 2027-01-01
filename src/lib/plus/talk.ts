import "server-only";
/**
 * V+ (0403, every step since 0407): takes what the student sent, asks the AI,
 * keeps both. The rules are in tutor.ts, where they are in point.ts. A "no" of
 * any kind (off, over a limit, the AI down) is `away`, and the lesson goes on
 * as it does without the AI.
 */
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { ConceptUnit } from "@/app/notes/_types";
import { getIdeaNote } from "@/lib/basics/checkService";
import { maskPersonal } from "@/lib/chat/maskPersonal";
import { removePhotoFiles, uploadPhotoFile } from "@/lib/chat/photoAdmin";
import type { PhotoType } from "@/lib/chat/photo";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { loadFreshStepsMany } from "@/lib/steps/service";
import { loadUsage } from "./day";
import { pointOf, type AskOn, type Point } from "./point";
import { judgePicture, pictureMark } from "./picture";
import { loadEvents, type Member } from "./query";
import { questionStep, type PlusEvent, type PlusLesson, type Reason } from "./session";
import { getTeaching } from "./teach";
import { tapsOn, teachText, type Teaching } from "./teach/core";
import { MESSAGES_A_DAY, guard, mayTalk, parseTutor, patternLine, turnCostUsd, tutorSystem, tutorText, type Moment, type Turn, type TutorFacts, type TutorReply } from "./tutor";
import { askTutor } from "./tutorAi";

/** A row still waiting after this long belongs to a call that died. */
const DEAD_MS = 70_000;

export type TurnRow = Turn & { lessonId: string; status: "asked" | "ok" | "failed"; held: string | null; error: string | null; storagePath: string | null; costUsd: number };
type Raw = { id: string; lesson_id: string; moment: Moment; ref: string | null; step: number | null; said: string | null; photo: boolean; storage_path: string | null; status: TurnRow["status"]; reply: TutorReply | null; held: string | null; error: string | null; tokens_in: number; tokens_out: number; created_at: string };

export async function loadTurns(admin: SupabaseClient, lessonIds: readonly string[]): Promise<TurnRow[]> {
  if (lessonIds.length === 0) return [];
  const { data, error } = await admin
    .from("v_plus_turns")
    .select("id, lesson_id, moment, ref, step, said, photo, storage_path, status, reply, held, error, tokens_in, tokens_out, created_at")
    .in("lesson_id", [...lessonIds])
    .order("created_at")
    .limit(1000);
  if (error) throw new Error(`v+ turns: ${error.message}`);
  return (data as Raw[]).map((r) => ({
    id: r.id, lessonId: r.lesson_id, moment: r.moment, ref: r.ref, step: r.step, said: r.said, photo: r.photo, storagePath: r.storage_path, status: r.status,
    reply: r.reply, held: r.held, error: r.error, costUsd: turnCostUsd(r.tokens_in, r.tokens_out), at: r.created_at,
  }));
}

/** What the student sees of one turn. */
export type SeenTurn = Pick<Point, "moment" | "ref" | "step"> & { id: string; said: string | null; photo: boolean; say: string; kind: Reason; done: boolean; /** Null: words only. */ figure: unknown };
const figureOf = (r: TutorReply | null) => (r?.picture && "figure" in r.picture ? r.picture.figure : null);
const seen = (t: Omit<SeenTurn, "say" | "kind" | "done" | "figure">, r: TutorReply): SeenTurn => ({ id: t.id, moment: t.moment, ref: t.ref, step: t.step, said: t.said, photo: t.photo, say: r.say, kind: r.kind, done: r.done, figure: figureOf(r) });
export type TalkState = { live: boolean; /** Today's messages are used up. */ full: boolean; turns: SeenTurn[] };
export const OFF: TalkState = { live: false, full: false, turns: [] };

/** For the page: may they write, and all that was said in this lesson. An error is "off", so the lesson still opens. */
export async function talkState(admin: SupabaseClient, m: Member, lessonId: string, now: Date): Promise<TalkState> {
  if (!m.live) return OFF;
  try {
    const [all, usage] = await Promise.all([loadTurns(admin, [lessonId]), loadUsage(admin, m.userId, now)]);
    // Turns at a step are counted there (useTalk, and again in `talk`).
    return { live: mayTalk({ live: true, moment: "try", turns: 0, ...usage }), full: usage.today >= MESSAGES_A_DAY, turns: all.flatMap((t) => (t.reply ? [seen(t, t.reply)] : [])) };
  } catch (e) {
    console.error("v+ talk state", e instanceof Error ? e.message : e);
    return OFF;
  }
}

export type TalkInput = { on: AskOn; said: string | null; photo: { bytes: Uint8Array; type: PhotoType } | null };
export type TalkResult = { status: "said"; turn: SeenTurn } | { status: "away"; /** Because today's messages are used up. */ full?: boolean };

/**
 * Null when the lesson is not at this step (another tab moved it on, or a second
 * tap). Reads the lesson without moving it: asking about the last solution must
 * not end the lesson under the student.
 */
export async function talk(admin: SupabaseClient, m: Member, lesson: PlusLesson, i: TalkInput, now: Date): Promise<TalkResult | null> {
  if (!m.live) return { status: "away" };
  const idea = lesson.gap ?? lesson.idea;
  const [byLesson, all, usage, teaching] = await Promise.all([loadEvents(admin, [lesson.id]), loadTurns(admin, [lesson.id]), loadUsage(admin, m.userId, now), i.on.at === "teach" ? getTeaching(idea) : null]);
  const events = byLesson.get(lesson.id) ?? [];
  const at = pointOf(lesson, events, i.on, teaching);
  if (!at) return null;
  const { moment, ref, step } = at;
  const here = all.filter((t) => t.moment === moment && t.ref === ref && t.step === step && t.status !== "failed");
  const waiting = here.filter((t) => t.status === "asked");
  if (waiting.some((t) => now.getTime() - Date.parse(t.at) < DEAD_MS)) return null;
  const before = here.filter((t) => t.reply);
  // Their working is settled once; a question may always be followed by another.
  if (moment === "how" && before.some((t) => t.reply!.done)) return null;
  if (!mayTalk({ live: true, moment, turns: before.length, ...usage })) return { status: "away", full: usage.today >= MESSAGES_A_DAY };
  if (waiting.length > 0) await must(admin.from("v_plus_turns").update({ status: "failed", error: "no reply came" }).in("id", waiting.map((t) => t.id)), "clear");

  const said = i.said ? maskPersonal(i.said) : null;
  const id = randomUUID();
  const claim = await admin.from("v_plus_turns").insert({ id, lesson_id: lesson.id, user_id: m.userId, moment, ref, step, n: before.length + 1, said, photo: i.photo !== null });
  if (claim.error?.code === "23505") return null;
  if (claim.error) throw new Error(`v+ turn: ${claim.error.message}`);

  try {
    const asked =
      moment === "teach" ? await ideaFacts(admin, idea, lesson.chapterId, at, events, teaching)
      : moment === "check" ? await checkFacts(admin, lesson, at, events)
      : await questionFacts(admin, m, at, events);
    const facts = {
      ...asked,
      // What they ask about, not always what the lesson set out to fix.
      pictures: pictureMark(moment === "check" ? lesson.checks.find((c) => c.checkId === ref)!.idea : (lesson.recall.find((r) => r.questionId === ref)?.idea ?? idea)),
      onScreen: [...(moment === "teach" ? (teaching?.steps.slice(0, step! + 1).flatMap((s) => s.figure ?? []) ?? []) : []), ...before.flatMap((t) => figureOf(t.reply) ?? [])],
    };
    const [got, path] = await Promise.all([
      askTutor({
        moment,
        system: tutorSystem(moment, at.open, facts.pictures),
        text: tutorText(facts, before, said, i.photo !== null),
        photo: i.photo && { base64: Buffer.from(i.photo.bytes).toString("base64"), mediaType: i.photo.type },
        figure: facts.figure,
      }),
      i.photo ? keepPhoto(admin, m.userId, id, i.photo) : null,
    ]);
    const raw = got.text ? parseTutor(got.text) : null;
    const working = [...before.flatMap((t) => [t.said, t.reply?.read]), said].filter(Boolean).join("\n");
    const guarded = raw && guard(raw, facts, working);
    const reply = guarded && judgePicture(guarded, facts, guarded.say !== raw!.say);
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
    // Helped before their first answer: a right one now is not "right first time".
    if (reply && moment === "try" && reply.say === raw!.say) {
      const kept = await admin.from("v_plus_events").insert({ lesson_id: lesson.id, user_id: m.userId, kind: "ask", ref });
      if (kept.error && kept.error.code !== "23505") throw new Error(`v+ asked: ${kept.error.message}`);
    }
    return reply ? { status: "said", turn: seen({ id, moment, ref, step, said, photo: i.photo !== null }, reply) } : { status: "away" };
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

async function questionFacts(admin: SupabaseClient, m: Member, at: Point, events: readonly PlusEvent[]): Promise<Facts> {
  const id = at.ref!;
  const [q, how] = await Promise.all([
    admin.from("questions").select("text, context, solution, image_url, options(label, text, is_correct), exams(name), subjects(name), chapters(name)").eq("id", id).single().overrideTypes<QuestionRow, { merge: false }>(),
    admin.from("v_plus_events").select("reason").eq("user_id", m.userId).eq("kind", "how").order("id", { ascending: false }).limit(10),
  ]);
  if (q.error) throw new Error(`v+ question: ${q.error.message}`);
  if (how.error) throw new Error(`v+ reasons: ${how.error.message}`);
  const r = q.data;
  const options = [...r.options].sort((a, b) => a.label.localeCompare(b.label)).map((o) => ({ label: o.label, text: o.text }));
  const right = r.options.find((o) => o.is_correct);
  const s = questionStep(id, events);
  const wrong = events.flatMap((e) => (e.kind === "pick" && e.ref === id && e.correct === false && e.label ? [e.label] : []));
  return {
    moment: at.moment,
    open: at.open,
    exam: r.exams.name,
    subject: r.subjects.name,
    chapter: r.chapters.name.trim(),
    question: [r.context, r.text].filter(Boolean).join("\n\n"),
    options,
    key: right ? { label: right.label, text: right.text } : null,
    picked: wrong,
    outcome: s.status !== "closed" ? null : wrong.length > 1 ? "They missed it twice, then saw the solution." : wrong.length === 1 ? "They got it right on the second try." : "They got it right at once.",
    solution: r.solution,
    idea: null,
    pattern: at.moment === "after" ? null : patternLine((how.data as { reason: Reason }[]).map((h) => h.reason)),
    figure: r.image_url ? publicImageUrl(process.env.NEXT_PUBLIC_SUPABASE_URL!, r.image_url) : null,
  };
}

const placeFacts = (admin: SupabaseClient, chapterId: string) =>
  admin.from("chapters").select("name, subjects(name, exams(name))").eq("id", chapterId).single().overrideTypes<{ name: string; subjects: { name: string; exams: { name: string } } }, { merge: false }>();

async function ideaFacts(admin: SupabaseClient, idea: string, chapterId: string, at: Point, events: readonly PlusEvent[], teaching: Teaching | null): Promise<Facts> {
  const [note, ch] = await Promise.all([getIdeaNote(idea), placeFacts(admin, chapterId)]);
  if (!note) throw new Error(`v+ note: none for ${idea}`);
  if (ch.error) throw new Error(`v+ chapter: ${ch.error.message}`);
  const c = ch.data;
  const s = teaching?.steps[at.step!];
  return {
    moment: "teach", open: at.open, exam: c.subjects.exams.name, subject: c.subjects.name, chapter: c.name.trim(),
    question: s ? s.ask : null,
    options: s ? s.options.map((o) => ({ label: "", text: o.text })) : [],
    key: s ? { label: "", text: s.options[s.right].text } : null,
    picked: s ? tapsOn(events, at.step!).map((p) => s.options[p].text) : [],
    outcome: s ? `This is step ${at.step! + 1} of the steps below.` : null,
    solution: null,
    idea: { name: note.name, note: noteText(note), steps: teaching && teachText(teaching, events, at.step!) },
    pattern: null, figure: null,
  };
}

async function checkFacts(admin: SupabaseClient, lesson: PlusLesson, at: Point, events: readonly PlusEvent[]): Promise<Facts> {
  const c = lesson.checks.find((k) => k.checkId === at.ref)!;
  const [hosts, ch, note] = await Promise.all([loadFreshStepsMany(admin, [c.questionId]), placeFacts(admin, lesson.chapterId), at.open ? null : getIdeaNote(c.idea)]);
  const card = hosts.get(c.questionId)?.set.steps[c.step]?.check;
  if (!card) throw new Error(`v+ quick question: none at ${c.checkId}`);
  if (ch.error) throw new Error(`v+ chapter: ${ch.error.message}`);
  const done = events.find((e) => e.kind === "check" && e.ref === c.checkId);
  return {
    moment: "check", open: at.open, exam: ch.data.subjects.exams.name, subject: ch.data.subjects.name, chapter: ch.data.name.trim(),
    question: card.question,
    options: card.options.map((o) => ({ label: "", text: o.text })),
    key: { label: "", text: card.options[card.right].text },
    picked: [],
    outcome: !done ? null : done.correct === null ? "They tapped Skip." : done.correct ? "They got it right." : "They got it wrong.",
    solution: null,
    idea: note && { name: note.name, note: noteText(note) },
    pattern: null, figure: null,
  };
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

