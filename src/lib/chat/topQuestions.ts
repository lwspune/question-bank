/**
 * "Give me important questions of electrochemistry" (owner, 2026-12-07): V
 * shows the chapter's Top 10 in the chat, one question at a time, instead of
 * linking away. 38 of 3,967 typed messages (9 Oct to 6 Dec) asked for "imp
 * questions", "most repeated" or "top 10", and every reply was a link; one
 * student said they could not find the page.
 *
 * V never picks the questions: the tool finds the chapter, and the server reads
 * the subject's Most Asked plan, the same list as the chapter's Top 10 tab
 * (lib/homework/chapterTop.ts). The lines between questions come from the
 * plan's own data (topStepLine), not from the model.
 *
 * Pure. Spec: tests/chat-top-questions.test.ts. Reads: topQuestionsServer.ts.
 */
import type { VTool } from "./anthropic";
import { chapterPath, findChapters, type ChapterSearchRow } from "./chapterSearch";
import type { VPageContext } from "./pageContext";
import type { HomeworkSlot } from "@/lib/homework/dayView";
import type { BoardQuestion } from "@/lib/board/query";

/** What the tool needs to know about a chapter's Top 10 before the card loads it. */
export type TopQuestionsSummary = {
  chapterId: string;
  chapterName: string;
  examName: string;
  planTitle: string;
  /** Slots in the list: 10, or fewer in a small chapter. */
  count: number;
  /** The first slot's group label, from the plan's review ("Faraday's laws: ..."), or null. */
  firstLabel: string | null;
  /** The first slot's "asked" phrase ("This type asked 7 times"), or null. */
  firstAsked: string | null;
};

/** The card's payload (GET /api/chat/top): the slots ready to draw, and each slot's plan-group label. */
export type VTopPayload = {
  chapterId: string;
  chapterName: string;
  examName: string;
  planSlug: string;
  planTitle: string;
  slots: HomeworkSlot<BoardQuestion>[];
  /** Group number -> the reviewer's label ("Faraday's laws: ..."). */
  labels: Record<number, string>;
};

/** The card under V's reply: the chapter whose Top 10 it shows. */
export type VTopCard = { chapterId: string };

export type TopQuestionsDeps = {
  loadChapters: () => Promise<readonly ChapterSearchRow[]>;
  /** The page the student is on, for "this chapter" and an unnamed exam. */
  page: VPageContext | null;
  /** The chapter's Top 10, or null when its subject has no published plan or the chapter no slots. */
  loadTop: (chapterId: string) => Promise<TopQuestionsSummary | null>;
  onTop: (card: VTopCard) => void;
  /** Paths V may link in its reply. */
  onPaths: (paths: string[]) => void;
};

function distinctExams(hits: readonly ChapterSearchRow[]): string[] {
  return [...new Set(hits.map((h) => h.examName))];
}

export function topQuestionsTool(d: TopQuestionsDeps): VTool {
  return {
    name: "top_questions",
    logResult: true,
    description:
      "Show the student a chapter's most asked past questions (its Top 10) as a card in the chat, one at a time. Use when they ask " +
      "for important questions, most repeated or most asked questions, top 10, imp or vvi questions of a chapter, in any language " +
      "('electrochemistry imp questions', 'most repeated questions ray optics', 'is chapter ke important questions'). Give the " +
      "chapter in full words (chapter) and the exam if known (exam); leave chapter out when they mean the chapter of the page they are on.",
    input_schema: {
      type: "object",
      properties: {
        chapter: { type: "string", description: "The chapter name in full words, e.g. 'electrochemistry' or 'ray optics'." },
        exam: { type: "string", description: "The student's exam if known, e.g. 'MH HSC 12', 'CBSE Class 12', 'NEET'." },
      },
    },
    run: async (input) => {
      const i = (input ?? {}) as { chapter?: unknown; exam?: unknown };
      const chapter = typeof i.chapter === "string" ? i.chapter.trim() : "";
      const named = typeof i.exam === "string" && i.exam.trim() ? i.exam.trim() : undefined;

      let target: { chapterId: string; row: ChapterSearchRow | null } | null = null;
      if (!chapter) {
        if (!d.page?.chapterId) return "No chapter given and the page has none. Ask the student which chapter they want the important questions of.";
        target = { chapterId: d.page.chapterId, row: null };
      } else {
        const exam = named ?? d.page?.examName;
        const { hits, missedExam } = findChapters(await d.loadChapters(), { query: chapter, exam });
        if (hits.length === 0) return "No chapter matched. Ask the student which chapter and exam they mean.";
        if (missedExam) {
          return `Nothing matched in ${missedExam}. The chapter is in: ${distinctExams(hits).join(", ")}. Tell them, and ask which exam they mean.`;
        }
        if (!exam && distinctExams(hits).length > 1) {
          return `This chapter is in several exams: ${distinctExams(hits).join(", ")}. Ask which exam they are preparing for first.`;
        }
        const hit = hits[0];
        if (!hit.chapterId) return noTopList(d, hit);
        target = { chapterId: hit.chapterId, row: hit };
      }

      let top: TopQuestionsSummary | null;
      try {
        top = await d.loadTop(target.chapterId);
      } catch (err) {
        console.error("V: top_questions read failed", target.chapterId, err);
        return "The chapter's most asked questions could not be read just now. Say so, and offer the chapter's questions page instead if you have its path.";
      }
      if (!top || top.count === 0) {
        return target.row ? noTopList(d, target.row) : "This chapter has no Top 10 list yet. Say so, and offer a practice test or the chapter's questions instead.";
      }

      d.onTop({ chapterId: top.chapterId });
      const first = [top.firstLabel ? clean(top.firstLabel) : null, top.firstAsked].filter(Boolean).join(", ");
      return (
        `A card BELOW your reply now shows the student the ${top.count} questions asked most often in ${top.chapterName} (${top.planTitle}), ` +
        `from the ${top.examName} past papers, one at a time with Next and See all, starting with number 1` +
        (first ? ` (${first})` : "") +
        ". In one or two short sentences, in the student's language, say what the card below is and invite them to try number 1 first. " +
        "Do not list the questions and do not answer them: the card does both. Only if they asked about a future paper, add that these are past questions, not a prediction."
      );
    },
  };
}

function noTopList(d: TopQuestionsDeps, row: ChapterSearchRow): string {
  const path = chapterPath(row);
  d.onPaths([path]);
  return (
    `${row.chapterName} (${row.examName}) has no Top 10 list yet. Say so plainly, and offer its past questions at ${path} ` +
    "or a practice test built from them."
  );
}

/** A group label without its closing full stop, so a sentence can follow it. */
function clean(label: string): string {
  return label.trim().replace(/[.\s]+$/, "");
}

/** "This type asked 4 times." / "Asked 3 times." / "Asked once, in 2018. This type asked 2 times." / null. */
function askedPhrase(note: string): string | null {
  const n = note.trim();
  const type = /^This type asked (\d+) times/.exec(n);
  if (type) return `This type asked ${type[1]} times.`;
  const again = /^Asked (\d+) times/.exec(n);
  if (again) return `Asked ${again[1]} times.`;
  const once = /^Asked once:\s*(.*?)(?:\s*\(same type asked (\d+) times\))?\s*$/.exec(n);
  if (once) {
    const where = once[1].trim();
    const base = where ? `Asked once, in ${where}.` : "Asked once.";
    return once[2] ? `${base} This type asked ${once[2]} times.` : base;
  }
  return null;
}

/** V's line before question `n` of `total`, from the slot's plan data only. */
export function topStepLine(n: number, total: number, slot: { label: string | null; note: string }): string {
  const head = `Number ${n} of ${total}`;
  const asked = askedPhrase(slot.note);
  if (slot.label) return asked ? `${head}: ${clean(slot.label)}. ${asked}` : `${head}: ${clean(slot.label)}.`;
  if (asked) return `${head}: ${asked.charAt(0).toLowerCase()}${asked.slice(1)}`;
  return `${head}.`;
}

/** V's line after the last question. It names no count it cannot know (what was marked is the buttons' own). */
export function topClosingLine(total: number, chapterName: string): string {
  return `That's all ${total} most asked questions in ${chapterName}. Anything you marked Review later waits for you in Fix your mistakes.`;
}

/** The list's "N×" badge: how often the slot's question, or its type, was asked. Null when the note says nothing. */
export function askedCount(note: string): number | null {
  const n = note.trim();
  const many = /^(?:This type asked|Asked) (\d+) times/.exec(n);
  if (many) return Number(many[1]);
  if (/^Asked once/.test(n)) {
    const type = /same type asked (\d+) times/.exec(n);
    return type ? Number(type[1]) : 1;
  }
  return null;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The reply's `topQuestions` as the chat window reads it: a card, or undefined for anything else. */
export function parseTopCard(raw: unknown): VTopCard | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const id = (raw as { chapterId?: unknown }).chapterId;
  return typeof id === "string" && UUID_RE.test(id) ? { chapterId: id } : undefined;
}
