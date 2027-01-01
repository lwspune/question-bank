/**
 * The picture under V+'s words (owner, 2027-01-01). Three judges, none of them
 * the one who wants to draw:
 *
 *   before  each idea was marked by two reviewers who write no replies and did
 *           not see each other's marks (pictureMarks.ts); nobody looked = never
 *   now     V+ says what the picture shows that its words do not, and our code
 *           refuses one that is wrong, crowded, already on the screen, or gives
 *           a hidden answer away
 *   after   did they get the step right more often? scripts/plus/pictures-readout.sql
 *
 * A refused picture never costs the reply: the words are complete without it.
 * Server only in practice: it reads lib/visuals/figure.ts. Spec: tests/plus-picture.test.ts.
 */
import { figureShapes, parseFigure, type Figure } from "@/lib/visuals/figure";
import { IDEA_MARKS } from "./pictureMarks";
import { VALUE_MIN, bare, saysShort, spaced, type Picture, type PictureMark, type TutorFacts, type TutorReply } from "./tutor";

export { IDEA_MARKS };
export const pictureMark = (idea: string | null): PictureMark => (idea !== null && Object.hasOwn(IDEA_MARKS, idea) ? IDEA_MARKS[idea] : "never");

/** More than this does not read on a phone; the prompt asks for 10 and 6. */
const PARTS_MAX = 12;
const WORDS_MAX = 8;

/** `heldBack`: the words gave the answer away and were replaced, so the picture is not trusted either. */
export function judgePicture(reply: TutorReply, f: TutorFacts, heldBack = false): TutorReply {
  const p = reply.picture;
  if (!p || "dropped" in p) return reply;
  const dropped = heldBack ? "its words were held back" : refusal(p, f);
  return { ...reply, picture: dropped === null ? p : { shows: p.shows, dropped } };
}

function refusal(p: Extract<Picture, { figure: unknown }>, f: TutorFacts): string | null {
  if ((f.pictures ?? "never") === "never") return "this idea is marked never";
  if (!p.shows.trim()) return "no reason given";
  const fig = parseFigure(p.figure);
  if ("error" in fig) return fig.error;
  if (figureShapes(fig).shapes.length === 0) return "an empty picture";
  const words = wordsOn(fig);
  if (fig.items.length + fig.points.length > PARTS_MAX || words.length > WORDS_MAX) return "too crowded for a phone";
  if ((f.onScreen ?? []).some((other) => same(other, p.figure))) return "already on their screen";
  if (f.open && f.key) {
    const key = f.key.text;
    const value = bare(key);
    if ([p.shows, fig.title, ...words].some((w) => bare(w) === value || (value.length >= VALUE_MIN ? bare(w).includes(value) : saysShort(w, key) || spaced(w).endsWith(`= ${spaced(key)}`)))) return "it carries the answer";
    const theirs = numbersIn(f.question ?? "");
    const drawn = numbersIn(JSON.stringify(drawing(p.figure)));
    if ([...theirs].filter((n) => drawn.has(n)).length >= 2) return "it uses the question's numbers";
  }
  return null;
}

const wordsOn = (fig: Figure): string[] =>
  [...fig.points.map((q) => q.name), ...fig.items.map((i) => ("label" in i && i.label ? i.label : i.kind === "label" ? i.text : "")), ...fig.circleLabels.map((l) => l ?? "")].filter(Boolean);

/** What is drawn, without what it is called. */
function drawing(raw: unknown): unknown {
  const o = (raw ?? {}) as Record<string, unknown>;
  return { points: o.points, vars: o.vars, items: o.items };
}
const same = (a: unknown, b: unknown) => JSON.stringify(drawing(a)) === JSON.stringify(drawing(b));

/** 0, 1 and the usual turns are in every drawing; a power is not a length. */
const COMMON = new Set(["0", "1", "90", "180", "360"]);
function numbersIn(s: string): Set<string> {
  const found = s.replace(/\^\{?\d+\}?/g, "").match(/\d+(?:\.\d+)?/g) ?? [];
  return new Set(found.map((n) => String(Number(n))).filter((n) => !COMMON.has(n)));
}
