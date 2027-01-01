/**
 * What every written teaching must pass before a student sees it: short, plain
 * to read on a phone, three different options, maths and drawings that render.
 * Shared by tests/plus-teach.test.ts and `npx tsx scripts/plus/check-teach.ts`.
 */
import katex from "katex";
import { mathClosed } from "@/lib/chat/checkLine";
import { figureShapes, parseFigure } from "@/lib/visuals/figure";
import type { Teaching } from "./core";

/** Length as read, without the LaTeX words. */
const read = (s: string) => s.replace(/\\[a-zA-Z]+|[{}\\]/g, "").length;

export function teachingFaults(t: Teaching): string[] {
  const out: string[] = [];
  const no = (bad: boolean, what: string) => void (bad && out.push(what));
  no(t.steps.length < 3 || t.steps.length > 4, `${t.steps.length} steps, not 3 or 4`);
  no(new Set(t.steps.map((s) => s.ask)).size !== t.steps.length, "two steps ask the same thing");
  for (const s of [t.keep, ...t.steps.flatMap((s) => [s.say, s.ask, s.simpler, ...s.options.flatMap((o) => [o.text, ...(o.why === null ? [] : [o.why])])])]) {
    no(!s.trim(), "an empty line");
    no(/[\u2014\u2013$]|\s--\s|@|#/.test(s), `a dash, or a stray $ @ #: ${s}`);
    no(!mathClosed(s), `maths not closed: ${s}`);
    no(/[\\^_]/.test(s.replace(/\\\(.+?\\\)/g, "")), `maths outside $..$: ${s}`);
    for (const [, tex] of s.matchAll(/\\\((.+?)\\\)/g)) {
      try {
        katex.renderToString(tex, { throwOnError: true });
      } catch (e) {
        out.push(`${(e as Error).message}: ${s}`);
      }
    }
  }
  const short = (s: string, max: number, what: string) => no(read(s) > max, `${what} is ${read(s)} long, over ${max}: ${s}`);
  for (const s of t.steps) {
    short(s.say, 330, "say");
    short(s.simpler, 300, "simpler");
    short(s.ask, 200, "ask");
    no(s.options.length !== 3 || s.options.filter((o) => o.why === null).length !== 1 || s.options[s.right]?.why !== null, `not one right answer of three: ${s.ask}`);
    no(new Set(s.options.map((o) => o.text.replace(/\s/g, ""))).size !== 3, `two options are the same: ${s.ask}`);
    if (!s.figure) continue;
    const f = parseFigure(s.figure);
    if ("error" in f) out.push(`drawing: ${f.error}`);
    else no(figureShapes(f).shapes.length === 0, "an empty drawing");
  }
  short(t.keep, 200, "keep");
  return out;
}
