# Writing a V+ teaching (step by step)

V+ is one student's own tutor for MHT-CET. A "teaching" teaches ONE idea in 3 or 4 short chat messages, each followed by one quick question with three options. It replaces a page of notes. The student reads it on a phone and may not know the idea at all.

## What good looks like
- Start from something they can see or already know, then build. Never open with the general formula. By the last step they can do the kind of question CET asks on this idea ("CET ASKED" in your pack).
- One new thing per step. `say` is 1 to 3 short sentences. Say WHY it works where that fits in a sentence, not only the rule.
- The question is on what was just said, done in the head or in one line, with small friendly numbers. It must need the new thing: not a repeat of a sentence just read, not a trick.
- Do not give away a step's answer in its own `say` or `ask`. Use different numbers in the example you say and the question you ask.
- Wrong options are the mistakes students really make (COMMON MISTAKES in your pack). `why` says what went wrong in that option, in one short sentence, to the student ("You added 2. Parallel means multiply.").
- `why` and `simpler` must not simply state the right option: the student gets one more try after them. `simpler` says the same thing more simply or starts the working.
- `keep` is the one line to remember.
- Cover the whole idea: if the notes give three cases CET asks about, teach them, the most asked first. Four steps at most, so choose.
- Simple English: short words, short sentences, warm and plain. Say "minus 2" or the number, "the number in front", "turn it over". No "hence", "thus", "respectively", "utilise". No praise, no jokes, no exclamation marks, no "as we know", "clearly", "simply".
- Never mention notes, a textbook, an AI, a pack, how the answer was checked, or how often CET asks it.

## The file
```ts
import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw"; // only what you use
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, <Chapter>: <Topic>. */
export const TEACH: TeachSet = {
  "<idea slug exactly as in the pack>": teaching(
    r`keep`,
    step(r`say`, r`ask`, r`right option`, [[r`wrong`, r`why`], [r`wrong`, r`why`]], r`simpler`, draw(...) /* optional */),
    ...
  ),
};
```
Full example to match in tone and size: `src/lib/plus/teach/mht-cet-maths/vectors-dot.ts` and `vectors-combinations.ts`. Options are shuffled by the code, so never write "option A" or "both of these".

## Rules the checker enforces
- Maths goes in `$..$` (never `\(`), with no maths symbols `\ ^ _` outside it. Inside `$..$` only: `@a` is a vector a, `@{AB}` the vector AB, `#i` a unit vector. A plain `#`, `@` or `$` is not allowed anywhere else. Write rupees as "Rs 50".
- No em or en dashes, no `--`. Use a full stop, comma or colon. A minus in a sentence goes inside `$..$`.
- Length as read: say 330 characters, simpler 300, ask 200, keep 200. Aim for well under.
- 3 or 4 steps, 3 different options each, no two steps with the same ask. Two options must never be equal in value (`$\frac{2}{4}$` and `$\frac{1}{2}$`), and exactly one is right.
- Keep a formula narrow: a phone shows about 30 characters a line. Use `\dfrac` for a fraction on its own, `\frac` inside a line.
- A small table is a pipe table on its own lines in `say` (header row, `|---|---|` row, then rows); at most 4 columns. Put `$..$` around its maths. Never use | inside `$..$` in a table.

## Drawings
At least one idea in three should have a drawing where a picture teaches it (graphs, areas, tangents, triangles, lines, circles, regions, number lines). Never decorate. Never draw 3D, circuits or anything crowded. A drawing must not give the answer to its own step away. `draw(title, points, items, names)` is for points and arrows; for a graph write the object yourself. The checker rejects a label that is not true of the drawing. The format:

You send numbers; our code draws them, sizes it and places the labels. Format:
{"title":"Ladder against a wall","vars":{"d":"10*cos(rad(60))","h":"10*sin(rad(60))"},"points":{"A":[0,"h"],"B":["d",0],"C":[0,0]},"names":{"C":""},"items":[{"kind":"segment","from":"A","to":"C"},{"kind":"segment","from":"B","to":"C","dash":true},{"kind":"segment","from":"A","to":"B","label":"10 m","tone":"brand"},{"kind":"angle","at":"B","from":"C","to":"A","label":"60°"}],"check":["AB = 10","angle ACB = 90"]}
- points: a capital letter, with a digit or ' if needed. Each gets a dot and its letter; "names" changes that ("P(3, 1)") or hides it (""). Let the code work out a point: {"foot":["P","A","B"]} (perpendicular from P to AB), {"between":["A","B",0.4]}, {"touch":["P","O",5]} (tangent from P to the circle of centre O, radius 5; add ,2 for the other one).
- items: segment/arrow {from,to,label,dash}; line {through:[2 points],label} runs right across; polygon {points} is shaded; circle {center,r,label}; arc {center,r,from,to} in degrees, anticlockwise; angle {at,from,to,label}, a right angle draws its square; curve {f:"x^2-4*x+3",x:[-1,5],label}; label {at,text}. Optional tone: fg, muted, brand, amber, good, bad.
- Any place takes a point's letter or [x, y]. Numbers may be formulas of vars (on a graph, never name a var x): write 2*x, sqrt(), sin(rad(30)), pi.
- A graph: "axes":true, or {"x":"t (s)","y":"v (m/s)"}, with "ticks":false when it has no scale.
- Draw to scale: use the question's real numbers as coordinates, so 10 m is 10 units. A label that disagrees with the drawing is refused.
- check: facts from the question that prove the figure right, as formulas and never in words: "AC = 16", "angle ABC = 90", "area ABC = 14".
- Draw everything the question names (its circle, its tangent), and what it asks for. Leave the answer off unless they asked for the solution.
Labels are short plain text, no LaTeX.

Keep labels few and short, and pick a window that shows the point of the picture.

## Before you hand over
1. `npx tsx scripts/plus/check-teach.ts <your files>` from the repo root: no faults.
2. Work out every answer AGAIN yourself, from the ask alone. Then check by computer everything that can be computed: one Python (sympy) file per topic that asserts each right option is right and both wrong options are wrong. Run it with `python`.
3. Read each teaching once as the student: does every step follow from the one before? Is each `why` true of exactly that option? Could anyone argue for a second option?
