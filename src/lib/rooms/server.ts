/**
 * Exam rooms: the service-role reads and writes behind /api/rooms/* (migration
 * 0289). Every function takes the service-role client; the ROUTE checks the
 * session first, and these check what the route cannot know from the session
 * alone: the room is one of the student's exams, and they joined it. The
 * guard triggers hold the rest (rate, mute, closed, V cap) whatever calls.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamBySlug } from "@/lib/exam/examContext";
import { buildRoomList, type RoomListItem } from "./list";
import { joinDecision, waitingCount } from "./alert";
import { loadStoredGuess } from "@/lib/profile/examGuessServer";
import { checkNickname } from "./nickname";
import { cardLangDefault } from "./lang";
import { cardTranslations, embeddedName, questionLabel, toMessageView, type RoomMessageRow, type RoomMessageView, type RoomQuestionView } from "./view";
import type { RoomReportReason } from "./validate";
import { tallyReactions, type ReactionKey, type ReactionView } from "./reactions";
import { loadRepeatLinesSafe } from "@/lib/questions/repeatQuery";
import { loadRoomPctLines } from "./pctServer";

export const ROOM_PAGE = 50;

const MESSAGE_COLUMNS = "id, author_kind, user_id, display_name, body, reply_to, question_id, pinned, created_at, system_event, image_path, image_alt";

export class RoomAccessError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

export function roomName(slug: string): string | null {
  return getExamBySlug(slug)?.displayName ?? null;
}

async function profileOf(db: SupabaseClient, userId: string): Promise<{ targets: string[]; hiddenUntil: string | null }> {
  const { data, error } = await db
    .from("student_profiles")
    .select("target_exams, rooms_button_hidden_until")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`rooms profile: ${error.message}`);
  return {
    targets: ((data?.target_exams as string[] | null) ?? []).slice(),
    hiddenUntil: (data?.rooms_button_hidden_until as string | null | undefined) ?? null,
  };
}

async function targetExams(db: SupabaseClient, userId: string): Promise<string[]> {
  return (await profileOf(db, userId)).targets;
}

const TAKEN = "That name is taken in this circle. Try another.";

/** Postgres unique violation on the nickname index (migration 0290). */
function nicknameTaken(err: { code?: string; message: string } | null): boolean {
  return !!err && err.code === "23505" && err.message.includes("exam_room_members_nickname_uniq");
}

export type RoomSummary = RoomListItem & { last: { name: string; body: string; at: string } | null };

const IST_DAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" });

/** Of these circles, the ones whose pinned (morning) question was posted today, IST. */
async function pinnedTodayOf(db: SupabaseClient, slugs: readonly string[], now: Date): Promise<Set<string>> {
  if (slugs.length === 0) return new Set();
  const { data, error } = await db
    .from("exam_room_messages")
    .select("exam_slug, created_at")
    .in("exam_slug", [...slugs])
    .eq("pinned", true)
    .is("hidden_at", null);
  if (error) throw new Error(`rooms pinned today: ${error.message}`);
  const today = IST_DAY.format(now);
  return new Set(
    (data ?? []).filter((r) => IST_DAY.format(new Date(r.created_at as string)) === today).map((r) => r.exam_slug as string)
  );
}

export async function loadRoomList(
  db: SupabaseClient,
  userId: string,
  now: Date = new Date()
): Promise<{ joined: RoomSummary[]; others: RoomListItem[]; guessed: RoomListItem[]; waiting: number; hiddenUntil: string | null }> {
  const [profile, summaries, closedRows] = await Promise.all([
    profileOf(db, userId),
    db.rpc("exam_room_summaries", { p_user_id: userId }),
    db.from("exam_rooms").select("exam_slug").eq("open", false),
  ]);
  if (summaries.error) throw new Error(`rooms summaries: ${summaries.error.message}`);
  if (closedRows.error) throw new Error(`rooms closed: ${closedRows.error.message}`);
  const rows = (summaries.data ?? []) as {
    exam_slug: string;
    unread: number;
    last_name: string | null;
    last_body: string | null;
    last_at: string | null;
  }[];
  // The guess matters only while nothing is chosen (lib/rooms/list).
  const guessExam = profile.targets.length === 0 ? (await loadStoredGuess(db, userId))?.exam ?? null : null;
  const joinedSlugs = new Set(rows.map((r) => r.exam_slug));
  const notJoined = [...profile.targets, ...(guessExam ? [guessExam] : [])].filter((s) => !joinedSlugs.has(s));
  const pinnedToday = await pinnedTodayOf(db, notJoined, now);
  const list = buildRoomList({
    targetExams: profile.targets,
    guessExam,
    nameOf: roomName,
    joined: joinedSlugs,
    closed: new Set((closedRows.data ?? []).map((r) => r.exam_slug as string)),
    unread: new Map(rows.map((r) => [r.exam_slug, r.unread])),
    pinnedToday,
  });
  const bySlug = new Map(rows.map((r) => [r.exam_slug, r]));
  return {
    joined: list.joined.map((item) => {
      const r = bySlug.get(item.slug);
      return { ...item, last: r?.last_at ? { name: r.last_name ?? "", body: r.last_body ?? "", at: r.last_at } : null };
    }),
    others: list.others,
    guessed: list.guessed,
    waiting: waitingCount(list),
    hiddenUntil: profile.hiddenUntil,
  };
}

async function requireMember(db: SupabaseClient, userId: string, slug: string): Promise<{ displayName: string; lastReadId: number }> {
  const { data, error } = await db
    .from("exam_room_members")
    .select("display_name, last_read_id")
    .eq("exam_slug", slug)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`rooms member: ${error.message}`);
  if (!data) throw new RoomAccessError("Join this circle first.", 403);
  return { displayName: data.display_name as string, lastReadId: Number(data.last_read_id) };
}

/**
 * Join a room of one of the student's exams, or, while they have chosen none,
 * of their guessed exam (owner, 2026-11-27), which then becomes a chosen exam.
 * Idempotent. Returns whether the guess was made a chosen exam.
 */
export async function joinRoom(db: SupabaseClient, userId: string, slug: string, rawNickname: string): Promise<{ promoted: boolean }> {
  if (!roomName(slug)) throw new RoomAccessError("There is no circle for that exam.", 404);
  const nick = checkNickname(rawNickname);
  if (!nick.ok) throw new RoomAccessError(nick.error, 400);
  const targets = await targetExams(db, userId);
  const guess = targets.length === 0 ? (await loadStoredGuess(db, userId))?.exam ?? null : null;
  const decision = joinDecision({ targets, guess, slug });
  if (!decision.ok) throw new RoomAccessError("Add this exam to your profile to join its circle.", 403);

  const room = await db.from("exam_rooms").upsert({ exam_slug: slug }, { onConflict: "exam_slug", ignoreDuplicates: true });
  if (room.error) throw new Error(`rooms create: ${room.error.message}`);
  const { data: roomRow, error: openErr } = await db.from("exam_rooms").select("open").eq("exam_slug", slug).single();
  if (openErr) throw new Error(`rooms open: ${openErr.message}`);
  if (!roomRow.open) throw new RoomAccessError("This circle is closed for now.", 403);

  // Start unread at today's latest message: history is there to scroll, not a badge of 50.
  const { data: latest } = await db.from("exam_room_messages").select("id").eq("exam_slug", slug).order("id", { ascending: false }).limit(1);
  const member = await db.from("exam_room_members").upsert(
    {
      exam_slug: slug,
      user_id: userId,
      display_name: nick.name,
      last_read_id: latest?.[0]?.id ?? 0,
    },
    { onConflict: "exam_slug,user_id", ignoreDuplicates: true }
  );
  if (nicknameTaken(member.error)) throw new RoomAccessError(TAKEN, 409);
  if (member.error) throw new Error(`rooms join: ${member.error.message}`);

  if (!decision.promote) return { promoted: false };
  // The guessed exam becomes a chosen one, only while nothing is chosen: a
  // choice saved meanwhile (another tab) is never overwritten. A guessed
  // student may have no profile row yet (the saveIntlTargets pattern).
  const row = await db.from("student_profiles").upsert({ user_id: userId }, { onConflict: "user_id", ignoreDuplicates: true });
  if (row.error) throw new Error(`rooms profile row: ${row.error.message}`);
  const promote = await db
    .from("student_profiles")
    .update({ target_exams: [slug], updated_at: new Date().toISOString() })
    .eq("user_id", userId)
    .eq("target_exams", "{}");
  if (promote.error) throw new Error(`rooms promote guess: ${promote.error.message}`);
  return { promoted: true };
}

/** A new room nickname for new messages; old ones keep the name they were sent under. */
export async function renameInRoom(db: SupabaseClient, userId: string, slug: string, rawNickname: string): Promise<string> {
  await requireMember(db, userId, slug);
  const nick = checkNickname(rawNickname);
  if (!nick.ok) throw new RoomAccessError(nick.error, 400);
  const { error } = await db.from("exam_room_members").update({ display_name: nick.name }).eq("exam_slug", slug).eq("user_id", userId);
  if (nicknameTaken(error)) throw new RoomAccessError(TAKEN, 409);
  if (error) throw new Error(`rooms rename: ${error.message}`);
  return nick.name;
}

/** Hide or show the rooms button (lib/rooms/button), on the student's profile. */
export async function setButtonHidden(db: SupabaseClient, userId: string, until: string | null): Promise<void> {
  const { data, error } = await db
    .from("student_profiles")
    .update({ rooms_button_hidden_until: until })
    .eq("user_id", userId)
    .select("user_id");
  if (error) throw new Error(`rooms button: ${error.message}`);
  if (data && data.length > 0) return;
  const ins = await db.from("student_profiles").insert({ user_id: userId, rooms_button_hidden_until: until });
  if (ins.error) throw new Error(`rooms button insert: ${ins.error.message}`);
}

export async function leaveRoom(db: SupabaseClient, userId: string, slug: string): Promise<void> {
  const { error } = await db.from("exam_room_members").delete().eq("exam_slug", slug).eq("user_id", userId);
  if (error) throw new Error(`rooms leave: ${error.message}`);
}

/**
 * The question cards of these messages. `insights` adds the two lines under an
 * answered question (repeat + share right): on the page load and the answer,
 * never on a poll, which re-reads the pinned question every few seconds.
 */
async function loadQuestions(
  db: SupabaseClient,
  userId: string,
  slug: string,
  rows: readonly RoomMessageRow[],
  insights: boolean
): Promise<Map<number, RoomQuestionView>> {
  const withQ = rows.filter((r) => r.question_id);
  const out = new Map<number, RoomQuestionView>();
  if (withQ.length === 0) return out;
  const qIds = [...new Set(withQ.map((r) => r.question_id as string))];
  const [qs, opts, answers, repeats, pcts] = await Promise.all([
    db.from("questions").select("id, text, context, solution, pyq_year, subject:subjects(name), chapter:chapters(name), question_translations(lang, text, context, solution)").in("id", qIds),
    db.from("options").select("id, question_id, label, text, is_correct, option_translations(lang, text)").in("question_id", qIds).order("label"),
    db.from("exam_room_answers").select("message_id, option_id, correct").eq("user_id", userId).in("message_id", withQ.map((r) => r.id)),
    insights ? loadRepeatLinesSafe(db, qIds) : null,
    insights ? loadRoomPctLines(db, qIds) : null,
  ]);
  if (qs.error || opts.error || answers.error) throw new Error(`rooms questions: ${(qs.error ?? opts.error ?? answers.error)!.message}`);
  const qById = new Map((qs.data ?? []).map((q) => [q.id as string, q]));
  type OptionRow = { id: string; label: string; text: string; is_correct: boolean; option_translations: { lang: string; text: string }[] | null };
  const optsByQ = new Map<string, OptionRow[]>();
  for (const o of opts.data ?? []) {
    const list = optsByQ.get(o.question_id as string) ?? [];
    list.push(o as OptionRow);
    optsByQ.set(o.question_id as string, list);
  }
  const answerByMsg = new Map((answers.data ?? []).map((a) => [Number(a.message_id), a]));
  const langDefault = cardLangDefault(slug);
  for (const r of withQ) {
    const q = qById.get(r.question_id as string);
    if (!q) continue;
    const options = optsByQ.get(q.id as string) ?? [];
    const a = answerByMsg.get(r.id);
    out.set(r.id, {
      id: q.id as string,
      label: questionLabel({ subject: embeddedName(q.subject), chapter: embeddedName(q.chapter), year: (q.pyq_year as number | null) ?? null }),
      text: q.text as string,
      context: (q.context as string | null) ?? null,
      options: options.map((o) => ({ id: o.id, label: o.label, text: o.text })),
      translations: cardTranslations(
        q.question_translations as { lang: string; text: string; context: string | null; solution: string | null }[] | null,
        options,
        Boolean(a)
      ),
      langDefault,
      // The key and the solution only after this student answered.
      answered: a
        ? {
            optionId: a.option_id as string,
            correct: Boolean(a.correct),
            correctOptionId: options.find((o) => o.is_correct)?.id ?? null,
            solution: (q.solution as string | null) ?? null,
            ...(insights ? { repeat: repeats?.get(q.id as string) ?? null, pct: pcts?.get(q.id as string) ?? null } : {}),
          }
        : null,
    });
  }
  return out;
}

/**
 * Reaction counts for these messages of one circle (0298), aggregated in
 * Postgres: at most 6 rows a message, so never near the 1,000-row cap.
 */
async function reactionCounts(db: SupabaseClient, userId: string, slug: string, ids: readonly number[]): Promise<Map<number, ReactionView[]>> {
  if (ids.length === 0) return new Map();
  const { data, error } = await db.rpc("exam_room_reaction_counts", { p_exam_slug: slug, p_message_ids: [...ids], p_user_id: userId });
  if (error) throw new Error(`rooms reactions: ${error.message}`);
  return tallyReactions((data ?? []) as { message_id: number; reaction: string; n: number; mine: boolean }[]);
}

async function viewsOf(db: SupabaseClient, userId: string, slug: string, rows: RoomMessageRow[], insights: boolean): Promise<RoomMessageView[]> {
  if (rows.length === 0) return [];
  const ids = rows.map((r) => r.id);
  const missingParents = [...new Set(rows.map((r) => r.reply_to).filter((id): id is number => id != null && !ids.includes(id)))];
  const [vReplies, parents, questions, reactions] = await Promise.all([
    db.from("exam_room_messages").select("reply_to").eq("author_kind", "v").in("reply_to", ids),
    missingParents.length
      ? db.from("exam_room_messages").select("id, display_name, body").in("id", missingParents).is("hidden_at", null)
      : Promise.resolve({ data: [], error: null }),
    loadQuestions(db, userId, slug, rows, insights),
    reactionCounts(db, userId, slug, rows.filter((r) => r.author_kind !== "system").map((r) => r.id)),
  ]);
  if (vReplies.error) throw new Error(`rooms v replies: ${vReplies.error.message}`);
  if (parents.error) throw new Error(`rooms parents: ${parents.error.message}`);
  const byId = new Map<number, Pick<RoomMessageRow, "id" | "display_name" | "body">>();
  for (const r of rows) byId.set(r.id, r);
  for (const p of (parents.data ?? []) as { id: number; display_name: string; body: string }[]) byId.set(Number(p.id), p);
  const repliedByV = new Set((vReplies.data ?? []).map((v) => Number(v.reply_to)));
  return rows.map((r) => toMessageView(r, { viewerId: userId, repliedByV, byId, question: questions.get(r.id) ?? null, supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL, reactions }));
}

function normalise(rows: unknown[] | null): RoomMessageRow[] {
  return ((rows ?? []) as RoomMessageRow[]).map((r) => ({ ...r, id: Number(r.id), reply_to: r.reply_to == null ? null : Number(r.reply_to) }));
}

/**
 * The room's latest page (no cursor), the messages after `after` (polling), or
 * an older page before `before`. Oldest first. Marks what it returns as read.
 * A poll also names the messages it shows (`reactionIds`, lib/rooms/reactions
 * reactionWindowIds) and gets their fresh reaction counts back (0298).
 */
export async function loadMessages(
  db: SupabaseClient,
  userId: string,
  slug: string,
  cursor: { after?: number | null; before?: number | null },
  reactionIds: readonly number[] = []
): Promise<{
  messages: RoomMessageView[];
  pinned: RoomMessageView | null;
  hasMore: boolean;
  nickname: string;
  reactions: { ids: number[]; byId: Record<number, ReactionView[]> } | null;
}> {
  const member = await requireMember(db, userId, slug);
  let q = db.from("exam_room_messages").select(MESSAGE_COLUMNS).eq("exam_slug", slug).is("hidden_at", null);
  if (cursor.after) q = q.gt("id", cursor.after);
  if (cursor.before) q = q.lt("id", cursor.before);
  const { data, error } = await q.order("id", { ascending: false }).limit(ROOM_PAGE + 1);
  if (error) throw new Error(`rooms messages: ${error.message}`);
  const all = normalise(data);
  const hasMore = !cursor.after && all.length > ROOM_PAGE;
  const rows = all.slice(0, ROOM_PAGE).reverse();

  const pinRes = await db.from("exam_room_messages").select(MESSAGE_COLUMNS).eq("exam_slug", slug).eq("pinned", true).is("hidden_at", null).maybeSingle();
  if (pinRes.error) throw new Error(`rooms pin: ${pinRes.error.message}`);
  const pinRow = pinRes.data ? normalise([pinRes.data])[0] : null;
  const pinInPage = pinRow ? rows.some((r) => r.id === pinRow.id) : false;

  const [views, polled] = await Promise.all([
    viewsOf(db, userId, slug, pinRow && !pinInPage ? [...rows, pinRow] : rows, !cursor.after),
    reactionIds.length ? reactionCounts(db, userId, slug, reactionIds) : Promise.resolve(null),
  ]);
  const pinned = pinRow ? views.find((v) => v.id === pinRow.id) ?? null : null;
  const messages = pinRow && !pinInPage ? views.filter((v) => v.id !== pinRow.id) : views;

  const maxId = rows.length ? rows[rows.length - 1].id : 0;
  if (maxId > member.lastReadId) {
    const { error: readErr } = await db
      .from("exam_room_members")
      .update({ last_read_id: maxId })
      .eq("exam_slug", slug)
      .eq("user_id", userId)
      .lt("last_read_id", maxId);
    if (readErr) console.error("rooms mark read failed:", readErr.message);
  }
  return {
    messages,
    pinned,
    hasMore,
    nickname: member.displayName,
    reactions: polled ? { ids: [...reactionIds], byId: Object.fromEntries(polled) } : null,
  };
}

export async function postMessage(
  db: SupabaseClient,
  userId: string,
  slug: string,
  body: string,
  replyTo: number | null
): Promise<{ view: RoomMessageView } | { dbError: string }> {
  const member = await requireMember(db, userId, slug);
  if (replyTo != null) {
    const { data: parent } = await db
      .from("exam_room_messages")
      .select("id")
      .eq("id", replyTo)
      .eq("exam_slug", slug)
      .neq("author_kind", "system")
      .maybeSingle();
    if (!parent) throw new RoomAccessError("That message is not in this circle.", 400);
  }
  const { data, error } = await db
    .from("exam_room_messages")
    .insert({ exam_slug: slug, author_kind: "student", user_id: userId, display_name: member.displayName, body, reply_to: replyTo })
    .select(MESSAGE_COLUMNS)
    .single();
  if (error) return { dbError: error.message };
  const [view] = await viewsOf(db, userId, slug, normalise([data]), false);
  return { view };
}

async function messageInRoom(db: SupabaseClient, slug: string, messageId: number): Promise<RoomMessageRow> {
  const { data, error } = await db
    .from("exam_room_messages")
    .select(MESSAGE_COLUMNS)
    .eq("id", messageId)
    .eq("exam_slug", slug)
    .is("hidden_at", null)
    .maybeSingle();
  if (error) throw new Error(`rooms message: ${error.message}`);
  if (!data) throw new RoomAccessError("That message is not in this circle.", 404);
  return normalise([data])[0];
}

export async function reportMessage(
  db: SupabaseClient,
  userId: string,
  slug: string,
  messageId: number,
  reason: RoomReportReason
): Promise<{ dbError: string } | { ok: true }> {
  await requireMember(db, userId, slug);
  const target = await messageInRoom(db, slug, messageId);
  if (target.author_kind === "system") throw new RoomAccessError("That line can't be reported.", 400);
  const { error } = await db
    .from("exam_room_reports")
    .upsert({ message_id: messageId, user_id: userId, reason }, { onConflict: "message_id,user_id", ignoreDuplicates: true });
  return error ? { dbError: error.message } : { ok: true };
}

export async function answerDaily(
  db: SupabaseClient,
  userId: string,
  slug: string,
  messageId: number,
  optionId: string
): Promise<{ dbError: string } | { question: RoomQuestionView }> {
  await requireMember(db, userId, slug);
  const msg = await messageInRoom(db, slug, messageId);
  if (!msg.question_id) throw new RoomAccessError("That message has no question.", 400);
  const { error } = await db
    .from("exam_room_answers")
    .upsert({ message_id: messageId, user_id: userId, option_id: optionId, correct: false }, { onConflict: "message_id,user_id", ignoreDuplicates: true });
  if (error) return { dbError: error.message };
  const q = (await loadQuestions(db, userId, slug, [msg], true)).get(msg.id);
  if (!q) throw new Error("rooms answer: question vanished");
  return { question: q };
}

/** What V needs to answer a doubt: the doubt, what it replies to, the room's pinned question. */
export async function loadAskVContext(
  db: SupabaseClient,
  userId: string,
  slug: string,
  messageId: number
): Promise<{ doubt: RoomMessageRow; repliesTo: string | null; question: { text: string; options: string[] } | null }> {
  await requireMember(db, userId, slug);
  const doubt = await messageInRoom(db, slug, messageId);
  if (doubt.author_kind !== "student") throw new RoomAccessError("V answers students' doubts.", 400);
  const parent = doubt.reply_to != null ? await messageInRoom(db, slug, doubt.reply_to).catch(() => null) : null;
  const { data: pin } = await db.from("exam_room_messages").select("question_id").eq("exam_slug", slug).eq("pinned", true).maybeSingle();
  let question: { text: string; options: string[] } | null = null;
  if (pin?.question_id) {
    const [q, o] = await Promise.all([
      db.from("questions").select("text").eq("id", pin.question_id).maybeSingle(),
      db.from("options").select("text").eq("question_id", pin.question_id).order("label"),
    ]);
    if (q.data) question = { text: q.data.text as string, options: (o.data ?? []).map((x) => x.text as string) };
  }
  return { doubt, repliesTo: parent?.body ?? null, question };
}

export async function postVReply(
  db: SupabaseClient,
  userId: string,
  slug: string,
  replyTo: number,
  body: string
): Promise<{ view: RoomMessageView } | { dbError: string }> {
  const { data, error } = await db
    .from("exam_room_messages")
    .insert({ exam_slug: slug, author_kind: "v", user_id: userId, display_name: "V", body, reply_to: replyTo })
    .select(MESSAGE_COLUMNS)
    .single();
  if (error) return { dbError: error.message };
  const [view] = await viewsOf(db, userId, slug, normalise([data]), false);
  return { view };
}

/**
 * Set or take away the student's reaction on a message (0298): one per
 * student per message, so a new one replaces the old. The guard trigger holds
 * member, mute, open circle, no grey line and the daily cap; this checks the
 * message is in this circle. Returns the message's counts after the change.
 */
export async function reactToMessage(
  db: SupabaseClient,
  userId: string,
  slug: string,
  messageId: number,
  reaction: ReactionKey | null
): Promise<{ dbError: string } | { reactions: ReactionView[] }> {
  await requireMember(db, userId, slug);
  const target = await messageInRoom(db, slug, messageId);
  if (target.author_kind === "system") throw new RoomAccessError("You can't react to that.", 400);
  const { error } = reaction
    ? await db
        .from("exam_room_reactions")
        .upsert({ message_id: messageId, user_id: userId, reaction }, { onConflict: "message_id,user_id" })
    : await db.from("exam_room_reactions").delete().eq("message_id", messageId).eq("user_id", userId);
  if (error) return { dbError: error.message };
  const counts = await reactionCounts(db, userId, slug, [messageId]);
  return { reactions: counts.get(messageId) ?? [] };
}
