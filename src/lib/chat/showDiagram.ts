/**
 * show_diagram (owner, 2026-12-28): V shows a real drawing under its reply.
 *
 * About 30 students in 45 days asked V to draw. It answered with keyboard
 * sketches, said it could not, or linked a /visuals page that did not exist.
 * We already hold most of what they asked for, so the tool looks, in order:
 *   1. the question's own figure: its solution's stays behind explain_question
 *      (which counts the free answer and already shows it), the printed one is
 *      shown;
 *   2. a notes picture (the Visuals gallery) or the answer figure of a past
 *      question that asked for that very drawing, the student's exam first;
 *   3. nothing: the team is asked for it (user_feedback) and V describes it in
 *      words.
 * Matching is strict (every word of the topic): a wrong drawing teaches a wrong
 * thing. The drawing is never stored on the reply: the tool's result says what
 * was shown, and shownDiagram reads it back for the window and the history.
 *
 * Pure, and safe in client code; the reads are lib/chat/showDiagramServer.ts.
 * Spec: tests/chat-show-diagram.test.ts.
 */
import type { ToolCallLog, VTool } from "./anthropic";
import { conceptWords } from "./conceptSearch";

export type GalleryName = {
  slug: string;
  name: string;
  subtopicTitle: string;
  subjectRoute: string;
  examName: string;
  subjectName: string;
};
/** A PUBLIC question whose solution has a figure. */
export type AnswerFigure = { id: string; examName: string; subjectName: string; text: string };
/** A notes picture under a reply. */
export type ShownPicture = { subjectRoute: string; slug: string; name: string };
export type ShownDiagram = { kind: "question" | "answer"; id: string } | { kind: "picture"; picture: ShownPicture };

export type ShowDiagramDeps = {
  /** The page's exam, then the student's own. */
  ownExams: readonly string[];
  pageSubject: string | null;
  /** The question the student tapped Ask V on. */
  tappedId: string | null;
  examNames: (exam: string) => Promise<string[]>;
  loadPictures: () => Promise<readonly GalleryName[]>;
  /** Questions with an answer figure holding every word; throws on a failed read. */
  searchAnswerFigures: (words: readonly string[]) => Promise<readonly AnswerFigure[]>;
  loadQuestion: (id: string) => Promise<{ hasFigure: boolean; hasSolutionFigure: boolean } | null>;
  /** Asks the team for a missing drawing; null when signed out. */
  request: ((message: string) => Promise<boolean>) | null;
  onPaths: (paths: string[]) => void;
};

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const UUID_RE = new RegExp(`^${UUID}$`, "i");
const SHOWN_QUESTION_RE = new RegExp(`^Shown: (question|answer) (${UUID})(?:\\s|$)`, "i");
const SHOWN_PICTURE_RE = /^Shown: picture ([a-z0-9-]+)\/([a-z0-9-]+) (.+)/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const NAME_MAX = 160;
const TOPIC_MAX = 150;
/** A longer question can ask for two things: the topic must be in the sentence that asks for the drawing. */
const LONG_STEM = 160;

const DRAWING_WORDS = new Set(
  "draw drawing drawn diagram diagrams figure figures picture pictures image images sketch sketches labelled labeled label neat clean structure show showing shown visual visuals depict schematic".split(" ")
);
const ASKS_DRAWING_RE = /\b(draw|sketch|diagram|labelled|labeled)/i;

export function topicWords(topic: string): string[] {
  const kept = (topic.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !DRAWING_WORDS.has(w));
  return conceptWords(kept.join(" "));
}

/** One name for a subject the exams call differently, so a picture is never taken from another subject. */
export function subjectFamily(subject: string): string {
  const s = subject.toLowerCase();
  if (/computer|information tech/.test(s)) return "computer";
  if (/geograph/.test(s)) return "geography";
  if (/math|algebra|geometry|quantitative|numerical/.test(s)) return "maths";
  if (/physics/.test(s)) return "physics";
  if (/chem/.test(s)) return "chemistry";
  if (/biolog|botany|zoolog/.test(s)) return "biology";
  if (/^(general )?science\b/.test(s.trim())) return "science";
  return s.trim();
}

const SCIENCES = new Set(["physics", "chemistry", "biology"]);
function sameSubject(a: string | null, b: string): boolean {
  if (a === null || a === b) return true;
  return (a === "science" && SCIENCES.has(b)) || (b === "science" && SCIENCES.has(a));
}

const tokens = (s: string): string[] => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const plural = (a: string, b: string) => b === `${a}s` || b === `${a}es`;

/** Equal, singular or plural, or one root with a short ending: "refraction" and "refracted", never "transformer" and "transfer". */
function wordHit(w: string, t: string): boolean {
  if (w === t || plural(w, t) || plural(t, w)) return true;
  let same = 0;
  while (same < w.length && w[same] === t[same]) same++;
  return same >= Math.max(6, Math.max(w.length, t.length) - 3);
}
const hits = (w: string, ts: readonly string[]) => ts.some((t) => wordHit(w, t));

const ownFirst = (own: readonly string[], exam: string) => {
  const i = own.indexOf(exam);
  return i < 0 ? own.length : i;
};

export function rankPictures(words: readonly string[], family: string | null, all: readonly GalleryName[], own: readonly string[]): GalleryName[] {
  if (words.length === 0) return [];
  return all
    .filter((p) => {
      if (!sameSubject(family, subjectFamily(p.subjectName))) return false;
      const name = tokens(`${p.name} ${p.slug}`);
      const wide = [...name, ...tokens(p.subtopicTitle)];
      return words.every((w) => hits(w, wide)) && words.some((w) => hits(w, name));
    })
    .sort((a, b) => ownFirst(own, a.examName) - ownFirst(own, b.examName) || tokens(a.name).length - tokens(b.name).length);
}

export function rankAnswerFigures(words: readonly string[], family: string | null, all: readonly AnswerFigure[], own: readonly string[]): AnswerFigure[] {
  if (words.length === 0) return [];
  return all
    .filter((q) => {
      if (!sameSubject(family, subjectFamily(q.subjectName)) || !ASKS_DRAWING_RE.test(q.text)) return false;
      const parts = q.text.length <= LONG_STEM ? [q.text] : q.text.split(/[.?!;\n]+|\((?:[a-e]|i{1,3}|iv|v)\)/).filter((p) => ASKS_DRAWING_RE.test(p));
      return parts.some((p) => words.every((w) => hits(w, tokens(p))));
    })
    .sort((a, b) => ownFirst(own, a.examName) - ownFirst(own, b.examName) || a.text.length - b.text.length);
}

/** What the window shows under a reply, from the reply's own tool calls. */
export function shownDiagram(toolCalls: readonly ToolCallLog[] | null | undefined): ShownDiagram | null {
  let found: ShownDiagram | null = null;
  for (const c of toolCalls ?? []) {
    if (c.name !== "show_diagram" || !c.result) continue;
    const q = SHOWN_QUESTION_RE.exec(c.result);
    if (q) found = { kind: q[1].toLowerCase() as "question" | "answer", id: q[2] };
    const p = SHOWN_PICTURE_RE.exec(c.result);
    if (p) found = { kind: "picture", picture: { subjectRoute: p[1], slug: p[2], name: p[3].trim() } };
  }
  return found;
}

/** The stored figure of a shown question: its answer's, or its own printed one. */
export function shownFigure(
  shown: ShownDiagram | null,
  answers: ReadonlyMap<string, string> | undefined,
  questions: ReadonlyMap<string, string> | undefined
): string | undefined {
  if (!shown || shown.kind === "picture") return undefined;
  return (shown.kind === "answer" ? answers : questions)?.get(shown.id);
}

/** The questions whose figures a chat needs: answers (with the explained ones) and printed. */
export function shownFigureIds(calls: readonly (readonly ToolCallLog[] | null | undefined)[]): { answers: string[]; questions: string[] } {
  const out = { answers: [] as string[], questions: [] as string[] };
  for (const c of calls) {
    const s = shownDiagram(c);
    if (s?.kind === "answer") out.answers.push(s.id);
    else if (s?.kind === "question") out.questions.push(s.id);
  }
  return out;
}

/** A picture on a turn the device kept, or null: it can be edited there, and its two slugs go into an address. */
export function parseShownPicture(raw: unknown): ShownPicture | null {
  const p = raw as Partial<ShownPicture> | null;
  if (!p || typeof p !== "object") return null;
  if (typeof p.subjectRoute !== "string" || typeof p.slug !== "string" || typeof p.name !== "string") return null;
  if (!SLUG_RE.test(p.subjectRoute) || !SLUG_RE.test(p.slug) || p.name.length === 0 || p.name.length > NAME_MAX) return null;
  return { subjectRoute: p.subjectRoute, slug: p.slug, name: p.name };
}

const UNDER = "It is shown under your reply; you cannot see it. Say in one line what it shows; if it is not exactly what they asked for, say it is the closest we have. Then explain only what they asked. Do not describe details of the drawing you were not given.";
const text = (v: unknown) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");

export function showDiagramTool(d: ShowDiagramDeps): VTool {
  return {
    name: "show_diagram",
    logResult: true,
    description:
      "Show a real diagram under your reply. Use it whenever the student asks for a diagram, drawing, figure, graph or picture. It shows a drawing we have, or asks the team to add it. Never draw with keyboard characters.",
    input_schema: {
      type: "object",
      properties: {
        topic: { type: "string", description: "The thing drawn, 1 to 4 words: \"human heart\", \"convex lens\"." },
        subject: { type: "string" },
        exam: { type: "string", description: "Only if they named one." },
        question_id: { type: "string", description: "When the diagram is for a question, its id." },
      },
      required: ["topic", "subject"],
    },
    run: async (input) => {
      const i = (input ?? {}) as Record<string, unknown>;
      const topic = text(i.topic).slice(0, TOPIC_MAX);
      const subject = text(i.subject) || d.pageSubject || "";
      const given = text(i.question_id);
      const questionId = UUID_RE.test(given) ? given.toLowerCase() : given ? d.tappedId : null;
      const words = topicWords(topic);
      if (!questionId && words.length === 0) return "Call this again with the topic: the thing to be drawn, in a few words. If you do not know it, ask the student.";

      try {
        const q = questionId ? await d.loadQuestion(questionId) : null;
        if (q?.hasSolutionFigure) {
          return `This question's solution has a figure. Call explain_question with id ${questionId}: the window then shows it under your reply. Never say there is no diagram.`;
        }
        if (q?.hasFigure) return `Shown: question ${questionId}\nThe question's own printed figure. ${UNDER}`;

        const family = subject ? subjectFamily(subject) : null;
        const named = text(i.exam) ? await d.examNames(text(i.exam)) : [];
        const own = [...new Set([...named, ...d.ownExams])];
        const [pictures, figures] = await Promise.all([d.loadPictures(), words.length > 0 ? d.searchAnswerFigures(words) : []]);
        const picture = rankPictures(words, family, pictures, own)[0];
        const figure = rankAnswerFigures(words, family, figures, own)[0];
        // The student's own exam first. Level there, the notes picture, which has its own page; outside it, the
        // question, which asked for this very drawing where a picture's name may only mention it.
        const pictureAt = picture ? ownFirst(own, picture.examName) : Infinity;
        const figureAt = figure ? ownFirst(own, figure.examName) : Infinity;
        if (picture && (pictureAt < figureAt || (pictureAt === figureAt && pictureAt < own.length))) {
          const page = `/visuals/${picture.subjectRoute}`;
          d.onPaths([page]);
          return `Shown: picture ${picture.subjectRoute}/${picture.slug} ${picture.name}\nFrom our ${picture.examName} ${picture.subjectName} notes. ${UNDER} More pictures: ${page}`;
        }
        if (figure) {
          return `Shown: answer ${figure.id}\nThe answer figure of a ${figure.examName} ${figure.subjectName} question: "${figure.text.replace(/\s+/g, " ").slice(0, 200)}". ${UNDER}`;
        }
      } catch (err) {
        console.error("V: show_diagram failed", err);
        return "The drawings could not be searched just now. Say so in one line, then describe the diagram in words. Do not say we have none.";
      }

      const where = [text(i.exam) || d.ownExams[0], subject].filter(Boolean).join(", ");
      const message = `Diagram wanted: ${topic || "this question"}${where ? ` (${where})` : ""}${questionId ? `, question ${questionId}` : ""}`;
      const told = d.request ? await d.request(message).catch(() => false) : false;
      return (
        "We have no drawing of this. Say so in one short line" +
        (told ? ", and that you have passed the request to the team (never promise when). " : ". The team has not been told, so do not say it was. ") +
        "Then describe how to draw it in at most 6 numbered steps, with the labels to write. Never make a sketch from keyboard characters, and do not send them to /visuals for it."
      );
    },
  };
}
