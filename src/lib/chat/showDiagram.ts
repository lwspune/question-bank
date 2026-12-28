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
 *   3. nothing: V draws a simple figure itself, sending numbers our own code
 *      checks and draws (lib/visuals/figure.ts); one it cannot draw is asked of
 *      the team (user_feedback) and described in words.
 * Matching is strict (every word of the topic): a wrong drawing teaches a wrong
 * thing. Short of that, V is given the near ones by name and picks one or says
 * none fits ("pick: ..."), before anything counts as missing. The drawing is never stored on the reply: the tool's result says what
 * was shown, and shownDiagram reads it back for the window and the history.
 *
 * Pure, and safe in client code; the reads are lib/chat/showDiagramServer.ts.
 * Spec: tests/chat-show-diagram.test.ts.
 */
import type { ToolCallLog, VTool } from "./anthropic";
import { conceptWords } from "./conceptSearch";
import { parseFigure } from "@/lib/visuals/figure";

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
export type ShownDiagram = { kind: "question" | "answer"; id: string } | { kind: "picture"; picture: ShownPicture } | { kind: "drawn"; figure: unknown };

export type ShowDiagramDeps = {
  /** The page's exam, then the student's own. */
  ownExams: readonly string[];
  pageSubject: string | null;
  /** The question the student tapped Ask V on. */
  tappedId: string | null;
  examNames: (exam: string) => Promise<string[]>;
  loadPictures: () => Promise<readonly GalleryName[]>;
  /** Questions with an answer figure holding every word (`near`: all but one); throws on a failed read. */
  searchAnswerFigures: (words: readonly string[], near?: boolean) => Promise<readonly AnswerFigure[]>;
  loadQuestion: (id: string) => Promise<{ hasFigure: boolean; hasSolutionFigure: boolean; text?: string } | null>;
  /** Asks the team for a missing drawing; null when signed out. */
  request: ((message: string) => Promise<boolean>) | null;
  onPaths: (paths: string[]) => void;
};

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const UUID_RE = new RegExp(`^${UUID}$`, "i");
const SHOWN_QUESTION_RE = new RegExp(`^Shown: (question|answer) (${UUID})(?:\\s|$)`, "i");
const SHOWN_PICTURE_RE = /^Shown: picture ([a-z0-9-]+)\/([a-z0-9-]+) (.+)/;
const DRAWN_RE = /^Drawn by V: /;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const NAME_MAX = 160;
const TOPIC_MAX = 150;
const QUESTION_MAX = 900;
/** A longer question can ask for two things: the topic must be in the sentence that asks for the drawing. */
const LONG_STEM = 160;
const NEAR_MAX = 6;
/** Fewer pictures than this is no gallery to send a student to (HSC Physics had 1). */
export const GALLERY_MIN = 5;
const PICK_RE = /^pick:\s*(\S+)/i;
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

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

/** A text's words, and each two neighbours written as one: "black body" is also "blackbody". */
function tokens(s: string): string[] {
  const ws = s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return [...ws, ...ws.slice(1).map((w, i) => ws[i] + w)];
}
const plural = (a: string, b: string) => b === `${a}s` || b === `${a}es`;

/** Equal, singular or plural, or one root with a short ending: "refraction" and "refracted", never "transformer" and "transfer". */
function wordHit(w: string, t: string, loose: boolean): boolean {
  if (w === t || plural(w, t) || plural(t, w)) return true;
  let same = 0;
  while (same < w.length && w[same] === t[same]) same++;
  return same >= Math.max(6, loose ? 0 : Math.max(w.length, t.length) - 3);
}

/** How many of the topic's words a text holds. Two neighbours written as one there count as both. */
function heldWords(words: readonly string[], ts: readonly string[], loose = false): number {
  const has = (w: string) => ts.some((t) => wordHit(w, t, loose));
  return words.filter((w, i) => has(w) || (i > 0 && ts.includes(words[i - 1] + w)) || (i + 1 < words.length && ts.includes(w + words[i + 1]))).length;
}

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
      return heldWords(words, wide) === words.length && heldWords(words, name) > 0;
    })
    .sort((a, b) => ownFirst(own, a.examName) - ownFirst(own, b.examName) || tokens(a.name).length - tokens(b.name).length);
}

export function rankAnswerFigures(words: readonly string[], family: string | null, all: readonly AnswerFigure[], own: readonly string[]): AnswerFigure[] {
  if (words.length === 0) return [];
  return all
    .filter((q) => {
      if (!sameSubject(family, subjectFamily(q.subjectName)) || !ASKS_DRAWING_RE.test(q.text)) return false;
      return drawingParts(q.text).some((p) => heldWords(words, tokens(p)) === words.length);
    })
    .sort((a, b) => ownFirst(own, a.examName) - ownFirst(own, b.examName) || a.text.length - b.text.length);
}

function drawingParts(stem: string): string[] {
  if (stem.length <= LONG_STEM) return [stem];
  return stem.split(/[.?!;\n]+|\((?:[a-e]|i{1,3}|iv|v)\)/).filter((p) => ASKS_DRAWING_RE.test(p));
}

/** A drawing close to the topic, for V to judge by its name. */
export type NearDrawing = { key: string; label: string; picture?: GalleryName; figure?: AnswerFigure };

/** Drawings holding at least half the topic's words (two of them outside the student's exams), best first. */
export function nearDrawings(
  words: readonly string[],
  family: string | null,
  pictures: readonly GalleryName[],
  figures: readonly AnswerFigure[],
  own: readonly string[]
): NearDrawing[] {
  const found: (NearDrawing & { held: number; at: number })[] = [];
  const add = (held: number, exam: string, d: NearDrawing) => {
    const at = ownFirst(own, exam);
    if (held >= Math.max(Math.ceil(words.length / 2), at < own.length ? 1 : 2)) found.push({ ...d, held, at });
  };
  for (const p of pictures) {
    if (!sameSubject(family, subjectFamily(p.subjectName))) continue;
    add(heldWords(words, tokens(`${p.name} ${p.slug} ${p.subtopicTitle}`), true), p.examName, {
      key: `${p.subjectRoute}/${p.slug}`,
      label: `${p.name} (${p.subtopicTitle}; ${p.examName} notes)`,
      picture: p,
    });
  }
  for (const q of figures) {
    if (!sameSubject(family, subjectFamily(q.subjectName)) || !ASKS_DRAWING_RE.test(q.text)) continue;
    const parts = drawingParts(q.text).map((p) => ({ p, held: heldWords(words, tokens(p), true) }));
    const best = parts.sort((a, b) => b.held - a.held)[0];
    if (best) add(best.held, q.examName, { key: q.id, label: `${oneLine(best.p).slice(0, 160)} (${q.examName})`, figure: q });
  }
  return found
    .sort((a, b) => b.held - a.held || a.at - b.at || a.label.length - b.label.length)
    .slice(0, NEAR_MAX)
    .map(({ held: _held, at: _at, ...d }) => d);
}

/** The figure V sent with a call, as an object; models send one as text now and then. */
export function drawOf(input: unknown): Record<string, unknown> | null {
  let d = (input as { draw?: unknown } | null | undefined)?.draw;
  if (typeof d === "string") {
    try {
      d = JSON.parse(d);
    } catch {
      return null;
    }
  }
  return d && typeof d === "object" && !Array.isArray(d) ? (d as Record<string, unknown>) : null;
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
    // V's own figure is in the call itself: nothing else holds it.
    const draw = drawOf(c.input);
    if (DRAWN_RE.test(c.result) && draw) found = { kind: "drawn", figure: draw };
  }
  return found;
}

/** The stored figure of a shown question: its answer's, or its own printed one. */
export function shownFigure(
  shown: ShownDiagram | null,
  answers: ReadonlyMap<string, string> | undefined,
  questions: ReadonlyMap<string, string> | undefined
): string | undefined {
  if (!shown || shown.kind === "picture" || shown.kind === "drawn") return undefined;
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

const UNDER = "It is shown under your reply, so call it the drawing below; you cannot see it. Say in one line what it shows, then explain only what they asked. Only when it is of something else (a frog's for a human's), say it is the closest we have and call send_feedback once for the one they wanted. Do not describe details of the drawing you were not given.";
const text = (v: unknown) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");

/** Subjects whose drawings are shapes to know, not numbers to plot: V never draws them. */
const NEVER_DRAWN = new Set(["biology", "geography", "computer", "history", "history & culture"]);

/** How V writes a figure (lib/visuals/figure.ts). Sent only when we hold no drawing, so an ordinary answer never pays for it. */
const DRAW_GUIDE = `If it is a simple figure, draw it: call this again with the same topic and "draw". Simple means a graph, triangle, quadrilateral, circle and tangent, heights and distances, vectors or forces, a plain ray diagram. NOT living things, apparatus, circuits, molecules, 3D solids or anything crowded.
You send numbers; our code draws them, sizes it and places the labels. Format:
{"title":"Ladder against a wall","vars":{"d":"10*cos(rad(60))","h":"10*sin(rad(60))"},"points":{"A":[0,"h"],"B":["d",0],"C":[0,0]},"names":{"C":""},"items":[{"kind":"segment","from":"A","to":"C"},{"kind":"segment","from":"B","to":"C","dash":true},{"kind":"segment","from":"A","to":"B","label":"10 m","tone":"brand"},{"kind":"angle","at":"B","from":"C","to":"A","label":"60°"}],"check":["AB = 10","angle ACB = 90"]}
- points: a capital letter, with a digit or ' if needed. Each gets a dot and its letter; "names" changes that ("P(3, 1)") or hides it (""). Let the code work out a point: {"foot":["P","A","B"]} (perpendicular from P to AB), {"between":["A","B",0.4]}, {"touch":["P","O",5]} (tangent from P to the circle of centre O, radius 5; add ,2 for the other one).
- items: segment/arrow {from,to,label,dash}; line {through:[2 points],label} runs right across; polygon {points} is shaded; circle {center,r,label}; arc {center,r,from,to} in degrees, anticlockwise; angle {at,from,to,label}, a right angle draws its square; curve {f:"x^2-4*x+3",x:[-1,5],label}; label {at,text}. Optional tone: fg, muted, brand, amber, good, bad.
- Any place takes a point's letter or [x, y]. Numbers may be formulas of vars (on a graph, never name a var x): write 2*x, sqrt(), sin(rad(30)), pi.
- A graph: "axes":true, or {"x":"t (s)","y":"v (m/s)"}, with "ticks":false when it has no scale.
- Draw to scale: use the question's real numbers as coordinates, so 10 m is 10 units. A label that disagrees with the drawing is refused.
- check: facts from the question that prove the figure right, as formulas and never in words: "AC = 16", "angle ABC = 90", "area ABC = 14".
- Draw everything the question names (its circle, its tangent), and what it asks for. Leave the answer off unless they asked for the solution.
Labels are short plain text, no LaTeX.`;

export function showDiagramTool(d: ShowDiagramDeps): VTool {
  // The near drawings V was given in this answer, and what they were for: only these can be picked.
  let offered = new Map<string, NearDrawing>();
  let wanted = "";
  let refused = 0;

  const showPicture = (p: GalleryName, all: readonly GalleryName[]) => {
    const page = `/visuals/${p.subjectRoute}`;
    const more = all.filter((x) => x.subjectRoute === p.subjectRoute).length >= GALLERY_MIN;
    if (more) d.onPaths([page]);
    return `Shown: picture ${p.subjectRoute}/${p.slug} ${p.name}\nFrom our ${p.examName} ${p.subjectName} notes. ${UNDER}${more ? ` More pictures: ${page}` : ""}`;
  };
  const showFigure = (q: AnswerFigure) =>
    `Shown: answer ${q.id}\nThe answer figure of a ${q.examName} ${q.subjectName} question: "${oneLine(q.text).slice(0, 200)}". ${UNDER}`;
  const missing = async (message: string) => {
    const told = d.request ? await d.request(message).catch(() => false) : false;
    return (
      "We have no drawing of this. Say so in one short line" +
      (told ? ", and that you have passed the request to the team: this call sent it, so do not call send_feedback for it (never promise when). " : ". The team has not been told, so do not say it was. ") +
      "Then describe how to draw it in at most 6 numbered steps that name its real parts, shapes and labels. General advice (draw the outline, label the parts) teaches nothing: if the topic is a group of things, name the ones to draw. " +
      "Never make a sketch from keyboard characters, and do not send them to /visuals for it."
    );
  };

  const drawFigure = async (figure: Record<string, unknown>) => {
    const f = parseFigure(figure);
    if ("error" in f) {
      refused++;
      if (refused > 1) return missing(wanted);
      return `Not drawn: ${f.error}. Correct it and call this once more with "draw". If you cannot, call it with topic "pick: none".`;
    }
    return (
      `Drawn by V: ${f.title}\nYour figure is under your reply, with your name on it, so call it the figure below and do not say who drew it. ` +
      "Say in one line what it shows, then explain only what they asked. Never sketch it again in characters, and never call it the question's printed figure."
    );
  };

  return {
    name: "show_diagram",
    logResult: true,
    description:
      "Show a diagram under your reply, whenever the student asks for a diagram, drawing, figure, graph or picture: one we have, or a simple one you draw. If they want only the diagram, do not call explain_question first: it uses a free answer. Never draw with keyboard characters.",
    input_schema: {
      type: "object",
      properties: {
        topic: { type: "string", description: "What to draw, 1 to 4 words: \"human heart\", \"convex lens\"." },
        subject: { type: "string" },
        exam: { type: "string", description: "If they named one." },
        question_id: { type: "string", description: "The question it is for." },
        own_numbers: { type: "boolean", description: "They gave their own equation or values." },
        draw: { type: "object", description: "Only in the format this gives." },
      },
      required: ["topic", "subject"],
    },
    run: async (input) => {
      const i = (input ?? {}) as Record<string, unknown>;
      const topic = text(i.topic).slice(0, TOPIC_MAX);
      const draw = drawOf(i);
      // The search was made earlier in this answer and found nothing to show.
      if (draw && wanted) return drawFigure(draw);
      const pick = PICK_RE.exec(topic)?.[1];
      if (pick) {
        if (pick.toLowerCase() === "none" && wanted) return missing(wanted);
        const near = offered.get(pick);
        if (near?.picture) return showPicture(near.picture, await d.loadPictures());
        if (near?.figure) return showFigure(near.figure);
        return "That is not one of the drawings listed. Call this again with the topic.";
      }
      const subject = text(i.subject) || d.pageSubject || "";
      const given = text(i.question_id);
      const questionId = UUID_RE.test(given) ? given.toLowerCase() : given ? d.tappedId : null;
      const words = topicWords(topic);
      if (!questionId && words.length === 0 && !draw) return "Call this again with the topic: the thing to be drawn, in a few words. If you do not know it, ask the student.";

      const drawable = !NEVER_DRAWN.has(subjectFamily(subject));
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
        // A question's own figure, or one of the student's own numbers, is not a general picture of the topic: V picks or draws.
        const ownFigure = (!!q || i.own_numbers === true) && drawable;
        const picture = ownFigure ? undefined : rankPictures(words, family, pictures, own)[0];
        const figure = ownFigure ? undefined : rankAnswerFigures(words, family, figures, own)[0];
        // The student's own exam first. Level there, the notes picture, which has its own page; outside it, the
        // question, which asked for this very drawing where a picture's name may only mention it.
        const pictureAt = picture ? ownFirst(own, picture.examName) : Infinity;
        const figureAt = figure ? ownFirst(own, figure.examName) : Infinity;
        if (picture && (pictureAt < figureAt || (pictureAt === figureAt && pictureAt < own.length))) {
          return showPicture(picture, pictures);
        }
        if (figure) return showFigure(figure);

        const where = [text(i.exam) || d.ownExams[0], subject].filter(Boolean).join(", ");
        wanted = `Diagram wanted: ${topic || "this question"}${where ? ` (${where})` : ""}${questionId ? `, question ${questionId}` : ""}`;
        if (draw && drawable) return drawFigure(draw);
        // V may know the question by its id alone.
        const guide = q?.text ? `${DRAW_GUIDE}\nThe whole question, so do not look it up: "${oneLine(q.text).slice(0, QUESTION_MAX)}"` : DRAW_GUIDE;
        const near = nearDrawings(words, family, pictures, words.length > 1 ? await d.searchAnswerFigures(words, true) : ownFigure ? figures : [], own);
        if (near.length > 0) {
          offered = new Map(near.map((n) => [n.key, n]));
          return (
            "No exact match. If one of these shows what they asked for, call this again with its line as the topic (\"pick: ...\"). A drawing of something else is worse than none: then call it with topic \"pick: none\".\n" +
            near.map((n) => `pick: ${n.key} = ${n.label}`).join("\n") +
            (drawable ? `\nWhen none fits: ${guide}` : "")
          );
        }
        if (drawable) return `We have no drawing of this. ${guide}\nIf it is not a simple figure, call this with topic "pick: none": that asks the team for it.`;
      } catch (err) {
        console.error("V: show_diagram failed", err);
        return "The drawings could not be searched just now. Say so in one line, then describe the diagram in words. Do not say we have none.";
      }

      return missing(wanted);
    },
  };
}
