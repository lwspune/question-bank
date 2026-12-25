/**
 * Photo questions in V (V_SPEC.md step 4, migration 0364, 2026-12-21).
 *
 * A signed-in student sends a photo of a question. POST /api/chat/photo checks
 * it, keeps it in the private `v-photos` bucket and has Haiku copy the
 * question out as text (readQuestionPhoto in ./anthropic). The chat window
 * then sends that text as the student's message, with the photo's id, and
 * POST /api/chat/typed answers it the usual way: find_question first, and with
 * no match the concept (explain_concept) plus one of our questions to try.
 * The owner's choice (option a): V never works out the photo's own question.
 *
 * Step 0 (2026-12-21, 19 photos cut from our own source papers, phone-like
 * blur and tilt): every photo read right, maths and Hindi included, at about
 * $0.0003 a read; 12 of the 13 bank questions were found once search took its
 * words from the stem (stemOfPaste in ./questionTools).
 *
 * Photos are kept 30 days (PHOTO_KEEP_DAYS), then deleted by
 * `npm run v:photos:purge`; the text read from them stays.
 * Pure: no I/O. Spec: tests/chat-photo.test.ts.
 */
import type { QuestionMatch } from "./questionToolSet";

export const PHOTO_BUCKET = "v-photos";
export const PHOTO_MAX_BYTES = 2 * 1024 * 1024;
export const PHOTO_KEEP_DAYS = 30;
/** Photos a student may send an hour, apart from V's message limit: a read costs more than a message. */
export const PHOTOS_PER_HOUR = 5;
/** The longest edge the chat window shrinks a photo to before sending (about 1,600 tokens a read). */
export const PHOTO_LONG_EDGE = 1600;

/** What the chat window sends when the student taps "No, it is another one" on a photo's match. */
export const NOT_MINE_MESSAGE = "This is not the question in my photo.";

/** No question in the photo (a selfie, a page of notes, a blur). */
export const NO_QUESTION_LINE =
  "I could not find a question in this photo. Take it again with the whole question in the frame and in good light, or type it.";
/** The read itself failed (the API was down, or the reply was not the shape). */
export const READ_FAILED_LINE = "I could not read this photo just now. Please try again in a minute, or type the question.";

export function photoLimitLine(retryAfterSec: number): string {
  const minutes = Math.max(1, Math.ceil(retryAfterSec / 60));
  return `You've sent ${PHOTOS_PER_HOUR} photos this hour. You can send another in ${minutes} ${minutes === 1 ? "minute" : "minutes"}, or type the question.`;
}

/** What V knows about photos while they are on (CLAUDE.md: V is told about everything a student can see). */
export const PHOTO_V_FACT = `Signed-in students can send you a photo of a question with the camera button beside the message box, up to ${PHOTOS_PER_HOUR} photos an hour. The window reads the photo and sends its text as their message, starting "Question from my photo:". Photos are kept for ${PHOTO_KEEP_DAYS} days and then deleted; the text stays. Signed out, they sign in first. The message "${NOT_MINE_MESSAGE}" comes from the No button on the card of a photo's match.`;
/** While photos are off: V says so, rather than guessing. */
export const NO_PHOTO_V_FACT = "Students cannot send you photos yet: ask them to type the question, or paste it.";

export type PhotoType = "image/jpeg" | "image/png" | "image/webp";
export type PhotoQuestion = { stem: string; options: string[]; englishStem: string };
export type PhotoRead = { questions: PhotoQuestion[]; note: string };

const MAX_QUESTIONS = 3;
const MAX_STEM = 2000;
const MAX_OPTIONS = 6;
const MAX_OPTION = 500;
const MAX_NOTE = 300;
const MESSAGE_MAX = 500;
const NOTE_QUESTION_MAX = 1200;

/** The photo's real type from its first bytes; never trust the file name or the browser's word. */
export function sniffImageType(bytes: Uint8Array): PhotoType | null {
  const at = (i: number) => bytes[i];
  if (bytes.length >= 3 && at(0) === 0xff && at(1) === 0xd8 && at(2) === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((b, i) => at(i) === b)) return "image/png";
  if (
    bytes.length >= 12 &&
    [0x52, 0x49, 0x46, 0x46].every((b, i) => at(i) === b) &&
    [0x57, 0x45, 0x42, 0x50].every((b, i) => at(8 + i) === b)
  ) {
    return "image/webp";
  }
  return null;
}

export function checkPhotoUpload(bytes: Uint8Array, size: number): { ok: true; type: PhotoType } | { ok: false; error: string } {
  if (size <= 0 || bytes.length === 0) return { ok: false, error: "The photo is empty. Please take it again." };
  if (size > PHOTO_MAX_BYTES || bytes.length > PHOTO_MAX_BYTES) return { ok: false, error: "That photo is too big. Please send one under 2 MB." };
  const type = sniffImageType(bytes);
  if (!type) return { ok: false, error: "Please send a photo (JPEG, PNG or WebP)." };
  return { ok: true, type };
}

/** The reader's instructions, as tested in Step 0. */
export const PHOTO_READ_SYSTEM = `You read photos students take of exam questions. Copy out every COMPLETE question in the photo exactly as printed, in the photo's own language: the question text without its number as stem, and each option without its label in options. When the question is not in English, english_stem is its faithful English translation; otherwise repeat the stem. Write maths as LaTeX inside \\( \\). Leave out answers, solutions, page numbers and headers. A question cut off by the edge of the photo is not complete: leave it out, unless it is the only one. If there is no question at all, return an empty list and say what the photo shows.`;

export const PHOTO_READ_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["questions", "note"],
  properties: {
    questions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["stem", "options", "english_stem"],
        properties: {
          stem: { type: "string" },
          options: { type: "array", items: { type: "string" } },
          english_stem: { type: "string" },
        },
      },
    },
    note: { type: "string" },
  },
} as const;

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

/** The reader's JSON as a PhotoRead, trimmed and capped; null when it is not that shape. */
export function parsePhotoRead(text: string): PhotoRead | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  if (!raw || typeof raw !== "object") return null;
  const r = raw as { questions?: unknown; note?: unknown };
  if (!Array.isArray(r.questions)) return null;
  const questions: PhotoQuestion[] = [];
  for (const q of r.questions) {
    if (!q || typeof q !== "object") continue;
    const item = q as { stem?: unknown; options?: unknown; english_stem?: unknown };
    const stem = str(item.stem).slice(0, MAX_STEM);
    if (!stem) continue;
    const options = (Array.isArray(item.options) ? item.options : [])
      .map((o) => str(o).slice(0, MAX_OPTION))
      .filter(Boolean)
      .slice(0, MAX_OPTIONS);
    const englishStem = str(item.english_stem).slice(0, MAX_STEM) || stem;
    questions.push({ stem, options, englishStem });
    if (questions.length === MAX_QUESTIONS) break;
  }
  return { questions, note: str(r.note).slice(0, MAX_NOTE) };
}

const LETTERS = "abcdef";

function questionText(q: PhotoQuestion): string {
  return [q.stem, ...q.options.map((o, i) => `(${LETTERS[i]}) ${o}`)].join("\n");
}

/** `text` cut to `max`, or before a formula the cut would split: half of one shows as raw code. */
function cutBeforeFormula(text: string, max: number): string {
  const cut = text.slice(0, max);
  for (const [open, close] of [["\\(", "\\)"], ["\\[", "\\]"]]) {
    const at = cut.lastIndexOf(open);
    if (at >= 0 && cut.indexOf(close, at) < 0) return cut.slice(0, at).trimEnd();
  }
  // A cut between the "\\" and its bracket.
  return cut.endsWith("\\") ? cut.slice(0, -1).trimEnd() : cut;
}

/** The student's message for the photo: its first question with the options, within V's 500 characters. */
export function photoMessage(read: PhotoRead): string {
  const q = read.questions[0];
  const m = `Question from my photo:\n${q ? questionText(q) : ""}`;
  return m.length > MESSAGE_MAX ? `${cutBeforeFormula(m, MESSAGE_MAX - 3)}...` : m;
}

/** A line for the student when the photo held more than one question; null otherwise. */
export function photoStudentNote(read: PhotoRead): string | null {
  const n = read.questions.length;
  return n > 1 ? `Your photo has ${n} questions. I took the first one. Crop the photo to one question to ask about another.` : null;
}

/** What to look for in the bank: the first question's stem, then its English when that differs. */
export function photoSearchTexts(read: PhotoRead): string[] {
  const q = read.questions[0];
  if (!q) return [];
  return q.englishStem && q.englishStem !== q.stem ? [q.stem, q.englishStem] : [q.stem];
}

type Search = (text: string, chapterId: string | null) => Promise<QuestionMatch[]>;

/**
 * V's find_question search, made photo-aware: V's own text first, then the
 * photo's stem and its English (the Hindi CBSE question in Step 0 was found
 * by one and not the other). A question the student said is not theirs is
 * never offered again.
 */
export function photoAwareSearch(search: Search, read: PhotoRead, exclude: readonly string[]): Search {
  const skip = new Set(exclude);
  return async (text, chapterId) => {
    for (const t of [text, ...photoSearchTexts(read).filter((s) => s !== text)]) {
      const found = (await search(t, chapterId)).filter((m) => !skip.has(m.id));
      if (found.length > 0) return found;
    }
    return [];
  };
}

/** What V alone is told about the photo, before the student's message (like a Reply's context). */
export function photoNote(read: PhotoRead, opts: { notMine: boolean }): string {
  const q = read.questions[0];
  const body = q ? questionText(q) : "";
  const english = q && q.englishStem !== q.stem ? `\nIn English: ${q.englishStem}` : "";
  const reads = `${body}${english}`.slice(0, NOTE_QUESTION_MAX);
  const noSolve =
    "Do not work out this question's answer yourself, even a numeric one, and do not write a question of your own: when we have a question on the same idea, it is shown under your reply.";
  if (opts.notMine) {
    return `[The student says the question you matched is not the one in their photo. The photo reads:\n${reads}\nDo not call find_question again. Call explain_concept with this question's topic in a few key words and explain the idea only. ${noSolve}]`;
  }
  return `[The student sent a photo of a question. It reads:\n${reads}\nLook for it with find_question, using its stem. If find_question finds it, ask whether the match is theirs, as rule 7 says. If it finds nothing, call explain_concept with the question's topic in a few key words and explain the idea only. ${noSolve}]`;
}

export function isNotMine(message: string): boolean {
  return message.trim() === NOT_MINE_MESSAGE;
}

/** Photos sent before this moment are deleted (their text is kept). */
export function photoPurgeCutoff(now: Date): Date {
  return new Date(now.getTime() - PHOTO_KEEP_DAYS * 24 * 60 * 60 * 1000);
}

const EXT: Record<PhotoType, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

/** The photo's path in the bucket: under its owner, named by its row's id. */
export function photoStoragePath(userId: string, photoId: string, type: PhotoType): string {
  return `${userId}/${photoId}.${EXT[type]}`;
}

/** A photo's size once its longer edge is at most `max`, shape kept; a smaller photo is left as it is. */
export function shrinkSize(width: number, height: number, max: number): { width: number; height: number } {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

// Haiku 5.5 list price, per token (lib/chat/interactions.ts prices V's answers the same way).
const READ_IN_USD = 0.1 / 1e6;
const READ_OUT_USD = 0.5 / 1e6;

/** What a photo read cost at list price. */
export function photoReadCostUsd(tokensIn: number, tokensOut: number): number {
  return tokensIn * READ_IN_USD + tokensOut * READ_OUT_USD;
}
