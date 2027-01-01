import { parabola, shadedLine } from "../algebraFigures";
import { box, figure, line, numberLine, numbers, poly, squares, words } from "../figures";
import { graph, type Graph } from "../graphFigures";
import { mapping } from "../ndaFunctionsFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, LessonSession, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const plot = (alt: string, from: number, to: number, low: number, high: number, curves: Graph["curves"], more: Partial<Graph> = {}) => graph(alt, { from, to, low, high, curves, ...more });

/** A chain of machines: each value goes into the next function, one step at a time. */
function chain(values: string[], machines: string[]): FigurePicture {
  const [wide, tall] = [Math.min(150, 420 / values.length), 54];
  const gap = (540 - wide * values.length) / (values.length - 1);
  const shapes: Shape[] = values.flatMap((v, i): Shape[] => {
    const x = 10 + i * (wide + gap);
    const step = i || undefined;
    const own = [box(x, 34, wide, tall, { step }), words(x + wide / 2, 34 + tall / 2, v, { bold: true, step })];
    if (!i) return own;
    const [a, b, y] = [x - gap + 6, x - 6, 34 + tall / 2];
    return [line([a, y], [b, y], { step }), poly([[b, y], [b - 12, y - 7], [b - 12, y + 7]], { fill: 1, step }), words((a + b) / 2, y - 22, machines[i - 1], { bold: true, step }), ...own];
  });
  return figure(`A chain: ${values.map((v, i) => (i ? `${machines[i - 1]} gives ${v}` : v)).join(", then ")}.`, 100, shapes);
}

/** Names for level lines, at the left end of each, just above it. */
function named(picture: FigurePicture, low: number, high: number, names: [y: number, says: string][]): FigurePicture {
  return { ...picture, shapes: [...picture.shapes, ...names.map(([y, says]) => words(62, 16 + ((high - y) / (high - low)) * 210 - 17, says, { bold: true }))] };
}

type Row = [says: string, low: number, high: number, lowIn: boolean, highIn: boolean];
/** One number line for each condition, the last one for what is in all of them. */
function overlap(from: number, to: number, rows: Row[]): FigurePicture {
  const at = (v: number) => 150 + ((v - from) / (to - from)) * 380;
  const shapes: Shape[] = rows.flatMap(([says, low, high, lowIn, highIn], i): Shape[] => {
    const y = 30 + i * 58;
    const step = i + 1;
    return [
      words(12, y, says, { side: "start", bold: true }),
      line([140, y], [548, y]),
      box(at(Math.max(low, from)), y - 7, at(Math.min(high, to)) - at(Math.max(low, from)), 14, { fill: i === rows.length - 1 ? 1 : 0, step }),
      ...([[low, lowIn], [high, highIn]] as const).filter(([v]) => Number.isFinite(v)).flatMap(([v, closed]): Shape[] => [
        { type: "circle", x: at(v), y, r: 8, fill: closed ? 1 : undefined, step },
        words(at(v), y + 26, `${v}`.replace("-", "−"), { step }),
      ]),
    ];
  });
  return figure(`${rows.map(([says, low, high]) => (Number.isFinite(low + high) ? `${says}: from ${low} to ${high}` : says)).join(". ")}.`, 30 + rows.length * 58, shapes);
}

const floorCurve = (from: number, to: number, low: number, high: number) =>
  plot("The greatest integer function: flat steps, each closed on the left and open on the right.", from, to, low, high, [{ f: Math.floor, breaks: [-2, -1, 0, 1, 2, 3, 4] }], {
    dots: [[0, 0, ""], [1, 1, ""], [2, 2, ""], [3, 3, ""], [4, 4, ""]],
    holes: [[1, 0], [2, 1], [3, 2], [4, 3]],
    across: [[1.2, "1"], [2, "2"], [3, "3"], [4, "4"]],
    up: [[1, "1"], [2, "2"], [3, "3"]],
  });

/** MHT-CET Maths, Sets, Relations and Functions. From the notes and the past questions. */
export const CET_MATHS_SETS_RELATIONS_AND_FUNCTIONS: LessonSession[] = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Sets, Relations and Functions", slug: "cet-maths-sets-relations-and-functions" },
  [
    {
      title: "Domain of a function",
      goal: "Find every x a formula allows: roots, denominators, logs and inverse sine.",
      recall: [
        ask("A quadratic sign", r`When is $(x-1)(x-3) \le 0$?`, r`Between the roots: $1 \le x \le 3$.`, undefined, after(parabola(1, -4, 3, { from: 0, to: 4 }))),
        ask("Inside a log", r`Which $x$ can go into $\log(x+3)$?`, r`$x + 3 > 0$, so $x > -3$.`, undefined, after(plot("The curve log(x + 3) exists only to the right of −3.", -5, 5, -3, 3, [{ f: (x) => (x > -3 ? Math.log(x + 3) : NaN) }], { upright: [-3], across: [[-3.5, "−3"]] }))),
      ],
      basic: [
        ask("First try", r`For which $x$ is $\sqrt{x-2}$ a real number?`, r`$x \ge 2$. The domain is $[2, \infty)$.`, undefined, after(plot("The curve √(x − 2) starts at x = 2.", 0, 8, -1, 3, [{ f: (x) => Math.sqrt(x - 2) }], { dots: [[2, 0, "2"]] }))),
        idea("One rule for each piece", undefined, [r`$\sqrt{u}$ needs $u \ge 0$.`, r`$\frac{1}{u}$ needs $u \ne 0$, and $\frac{1}{\sqrt u}$ needs $u > 0$.`, r`$\log u$ needs $u > 0$.`, "Two pieces: take the x that obey both."], overlap(0, 7, [["x ≥ 1", 1, Infinity, true, false], ["x ≤ 5", -Infinity, 5, false, true], ["both", 1, 5, true, true]])),
        q("95f7c6bc-52d3-4ecb-add8-89e13ba480fe", after(plot("√(x − 1) + √(3 − x) exists only from 1 to 3.", 0, 4, -0.5, 2.5, [{ f: (x) => Math.sqrt(x - 1) + Math.sqrt(3 - x) }], { across: [[1, "1"], [3, "3"]] })), { faster: "x = 0 fails, so drop the first two. x = 1 works, so [2, 2] is too small." }),
        q("468aec00-8394-4022-abcd-3e5be2659f4d", after(parabola(-2, 5, -3, { from: 0, to: 2.5, says: ["1", "3/2"] })), { faster: "x = 0 fails and x = 1 works. Only [1, 3/2] agrees with both." }),
      ],
      build: [
        idea("A fraction under a root", r`\frac{p}{q} \ge 0`, ["Top and bottom have the same sign, or the top is 0.", "Never multiply across by a bottom of unknown sign.", "The zero of the bottom always stays open."], plot("(x − 2)/(x + 1) breaks at x = −1. It is positive left of −1 and from 2 onwards.", -6, 6, -4, 5, [{ f: (x) => (x - 2) / (x + 1), breaks: [-1] }], { upright: [-1], across: [[-1.5, "−1"], [2.4, "2"]] })),
        q("4ebb2c7b-e305-4e17-888e-7056d8c139ff", after(shadedLine(-4, 4, [[-Infinity, -1, "open", "open"], [0, Infinity, "closed", "open"]])), { faster: "x = −2 works. x = −1 fails. Only the first option agrees.", trap: "A square bracket at −1 makes the bottom 0." }),
        q("31cc1fd3-27b1-475c-b2d8-4e839fe379be", after(plot("|x| − x is 0 for x ≥ 0 and positive for x < 0.", -4, 4, -1, 8, [{ f: (x) => Math.abs(x) - x }], { across: [[-2, "−2"], [2, "2"]] })), { trap: "At x = 0 the bottom is 0, so the bracket at 0 must be open." }),
        q("74e968f3-21f0-489e-9f3e-99f006ec0f73", after(plot("y = log to base 2 of (2 − 2ˣ) exists only for x < 1.", -4, 3, -4, 2, [{ f: (x) => (x < 1 ? Math.log2(2 - 2 ** x) : NaN) }], { upright: [1], across: [[1.25, "1"]] })), { trap: "At x = 1, 2ʸ would have to be 0. A power of 2 is never 0." }),
        q("b2aab943-cc86-43b1-836b-f308f4ab3493", after(numbers(["6", "7", "8", "9", "10"], (v) => +v <= 8)), { trap: "[6, 8] holds 6.5 too. In nCr both numbers are whole." }),
      ],
      exam: [
        ask("Inverse sine", r`Which $u$ can go into $\sin^{-1}u$?`, r`$-1 \le u \le 1$.`, undefined, after(plot("The curve sin⁻¹ u runs only from −1 to 1.", -2, 2, -2, 2, [{ f: Math.asin }], { across: [[-1.18, "−1"], [1.15, "1"]], upright: [-1, 1] }))),
        q("ee5e6248-98ae-4b0d-8872-e8363c285126", after(plot("log to base 2 of x/2 lies between −1 and 1 for x from 1 to 4.", 0, 6, -2.5, 2, [{ f: (x) => (x > 0 ? Math.log2(x / 2) : NaN) }], { level: [-1, 1], dots: [[1, -1, "1"], [4, 1, "4"]] })), { faster: "x = 2 works and x = 0.5 fails. Only 1 ≤ x ≤ 4 agrees." }),
        q("71cef164-15d7-4f06-8f59-d84ba554475a", after(overlap(-4, 5, [["sin⁻¹", 2, 4, true, true], ["root", -3, 3, false, false], ["both", 2, 3, true, false]])), { trap: "[2, 3] closes at 3, where the bottom is 0." }),
        challenge("9f905de7-b3cc-48e1-90c3-6741432cbdd0", after(shadedLine(-3, 3, [[-2, -1, "closed", "closed"], [1, 2, "closed", "closed"]])), { faster: "x = 2 works and x = 0.5 fails. Only the first option agrees.", trap: "Using only log ≥ −1 gives x² ≤ 4, the last option. Use both ends." }),
      ],
      close: [
        wrong("Closing a root in the bottom", r`$\frac{1}{\sqrt{9-x^2}}$: $-3 \le x \le 3$`, r`$-3 < x < 3$. At $\pm 3$ the bottom is 0.`, plot("1/√(9 − x²) shoots up at −3 and 3.", -4, 4, -0.5, 2, [{ f: (x) => 1 / Math.sqrt(9 - x * x) }], { upright: [-3, 3], across: [[-3.4, "−3"], [3.3, "3"]] })),
        recap("One condition for each piece, then the overlap.", "Root in the bottom: strictly greater than 0.", r`$\sin^{-1}u$: keep $u$ from −1 to 1.`, "Test one x to throw out options."),
        ...homework("ecfb4e88-d981-46e9-ba51-317cc39f97f5", "701729b3-e2f5-4285-a703-1f3fb0a03559", "34716d92-7117-4d1e-b35f-ccc6aee16a98", "a0259568-03b2-4a53-bdd4-84d8182beee9"),
      ],
    },
    {
      title: "Range, [x] and kinds of function",
      goal: "Solve equations in [x], find all values a function takes, and count sets.",
      recall: [
        ask("Smallest value", r`What is the smallest value of $x^2+x+1$?`, r`$\left(x+\frac12\right)^2+\frac34$, so $\frac34$.`, undefined, after(plot("The curve x² + x + 1 is lowest at x = −1/2, where it is 3/4.", -3, 2, -0.5, 5, [{ f: (x) => x * x + x + 1 }], { dots: [[-0.5, 0.75, "3/4"]] }))),
        ask("Greatest integer", r`$[x]$ is the greatest integer not above $x$. Find $[2.7]$ and $[-2.3]$.`, r`$2$ and $-3$.`, undefined, numberLine(-4, 4, [2.7, "2.7"], [-2.3, "−2.3"])),
      ],
      basic: [
        ask("Which x?", r`For which $x$ is $[x] = 3$?`, r`$3 \le x < 4$.`, undefined, after(shadedLine(0, 6, [[3, 4, "closed", "open"]]))),
        idea("Solve for [x] first", r`[x] = k \iff k \le x < k+1`, [r`Put $t = [x]$ and solve for $t$.`, r`$t$ must be an integer.`, "Then widen each t to its interval."], floorCurve(0, 5, -0.5, 4.4)),
        q("7edf9654-014b-4ef4-bdc9-8dd219fb2c58", after(shadedLine(0, 6, [[2, 4, "closed", "open"]])), { trap: "At x = 4, [x] = 4 and 16 − 20 + 6 is not 0.", faster: "x = 3.5 works and x = 4 fails. Only [2, 4) agrees." }),
        q("f4d779ba-2d96-442c-ae8f-84e97b86a485", after(shadedLine(3, 6, [[4.5, 5, "closed", "open"]], [[4.5, "9/2"]])), { faster: "x = 4 gives 2[3] − 1 = 5, not 7, so drop the first two. [11/2, 5) is empty." }),
        q("350f10e1-58eb-45ad-a60a-d241c4af284b", after(plot("The fractional part of x: rising teeth from 0 up to 1, starting again at every integer.", -2, 3, -0.3, 1.6, [{ f: (x) => x - Math.floor(x), breaks: [-1, 0, 1, 2] }], { level: [1], across: [[-1, "−1"], [1, "1"], [2, "2"]] })), { faster: "Try x = 0.3: {0.3} + {−0.3} = 0.3 + 0.7 = 1.", trap: "{−x} is not −{x}, so the two do not cancel to 0." }),
      ],
      build: [
        ask("Can it reach 1?", r`Can $\frac{x^2}{x^2+1}$ ever equal 0? Can it equal 1?`, "0 yes, at x = 0. 1 never: the top is always 1 less.", undefined, after(named(plot("x²/(x² + 1) starts at 0 and climbs towards 1 without reaching it.", -6, 6, -0.3, 1.4, [{ f: (x) => (x * x) / (x * x + 1) }], { level: [1], dots: [[0, 0, ""]] }), -0.3, 1.4, [[1, "1"]]))),
        idea("Range: ask for a real x", r`y=f(x)\ \Rightarrow\ ax^2+bx+c=0,\quad b^2-4ac \ge 0`, [r`Write $y = f(x)$ and cross multiply.`, r`Arrange it as a quadratic in $x$.`, r`A real $x$ needs $D \ge 0$. That limits $y$.`, "Check each end: is it really reached?"]),
        q("50bcff7d-b292-4e1b-ae1e-ea8bc7740610", { faster: "x = 0 gives 0, so 0 is in. 1 is never reached." }),
        q("d627b4b1-9588-478b-9d2e-8943c305e27a", after(named(plot("x/(1 + x²) stays between −1/2 and 1/2.", -6, 6, -0.9, 0.9, [{ f: (x) => x / (1 + x * x) }], { level: [0.5, -0.5] }), -0.9, 0.9, [[0.5, "1/2"], [-0.5, "−1/2"]])), { faster: r`$1 + x^2 \ge 2|x|$, so the size is never more than $\frac12$.` }),
        q("dca6bba7-f0ce-4894-9898-3507a1aa3849", after(named(plot("1 + 1/(x² + x + 1) has its top at 7/3 and comes close to 1 far away.", -7, 6, 0, 2.9, [{ f: (x) => 1 + 1 / (x * x + x + 1) }], { level: [1, 7 / 3] }), 0, 2.9, [[1, "1"], [7 / 3, "7/3"]])), { faster: r`It is $1 + \frac{1}{x^2+x+1}$: more than 1, at most $1+\frac43$.`, trap: "1 is only approached, never reached, so it stays open." }),
      ],
      exam: [
        q("d944890f-925e-4f45-a34b-435f27105a8c", after(named(plot("The curve stays between two levels, near 0.85 and 3.15.", -7, 6, 0, 3.8, [{ f: (x) => (x * x + 2 * x + 3) / (x * x + x + 1) }], { level: [2 - 2 / Math.sqrt(3), 2 + 2 / Math.sqrt(3)] }), 0, 3.8, [[2 - 2 / Math.sqrt(3), "a"], [2 + 2 / Math.sqrt(3), "b"]])), { faster: r`a and b are the roots of $3y^2-12y+8=0$. Their sum is $\frac{12}{3}=4$.`, trap: r`$\frac{4}{\sqrt3}$ is $b-a$, not $a+b$.` }),
        idea("One-one and onto", undefined, ["One-one: different x give different values.", "A function that always rises is one-one.", "Onto: every value in the second set is reached."], mapping(["1", "2", "3"], ["a", "b", "c", "d"], [[0, 0], [1, 2], [2, 3]])),
        q("82ff2b9c-0928-4ba2-a6fa-63cd36551f6d", after(plot("x³ + x − 1 always rises, so it cuts the axis once, between 0 and 1.", -1.5, 1.5, -4, 3, [{ f: (x) => x ** 3 + x - 1 }], { across: [[1, "1"]] })), { faster: "It always rises, and goes from −1 at 0 to 1 at 1. One root." }),
        q("6e3e039a-38da-451d-aff4-97a068138bb5", squares({ across: ["a", "b", "c", "d"], down: ["1", "2"] }), { trap: "256 counts every subset. Sizes 0, 1 and 2 must go: 1 + 8 + 28 = 37." }),
      ],
      close: [
        wrong("Closing the right end", r`$[x] = 2$ or $3$, so $x \in [2, 4]$`, r`$x \in [2, 4)$. At 4, $[x]$ is already 4.`, shadedLine(0, 6, [[2, 4, "closed", "open"]])),
        recap("Solve for [x], then widen to an interval.", "Range: put y = f(x) and ask D ≥ 0.", "Check whether each end is reached.", r`$m$ elements give $2^m$ subsets.`),
        ...homework("70a922bd-9dad-426b-b1a1-5a74a5b459cb", "9ef4cd1e-ae70-4a79-ae27-334769232061", "b52dd38a-6814-4e0a-a507-e2ce96247d63", "5f7626b1-c56d-4743-8029-4b1309c9dd35", "690f17a5-cacd-4616-84c2-dee311c89fbb"),
      ],
    },
    {
      title: "Composite and inverse functions",
      goal: "Work a chain of functions from the inside, and undo a function.",
      recall: [
        ask("Two machines", r`$f(x)=x+3$ and $g(x)=2x$. Find $f(g(5))$.`, "g(5) = 10, then f(10) = 13.", undefined, after(chain(["5", "10", "13"], ["g", "f"]))),
        ask("Go backwards", r`$y = 2x+1$. Write $x$ in terms of $y$.`, r`$x = \frac{y-1}{2}$.`, undefined, after(chain(["x", "2x", "2x + 1"], ["× 2", "+ 1"]))),
      ],
      basic: [
        ask("Which first?", r`$f(x)=x^2$, $g(x)=x+1$. Are $f(g(2))$ and $g(f(2))$ equal?`, "No. f(g(2)) = 9 but g(f(2)) = 5.", undefined, after(chain(["2", "3", "9"], ["g", "f"]))),
        idea("Composite: inside first", r`(f\circ g)(x) = f(g(x))`, ["Work from the innermost bracket outwards.", "For a number, find one value at a time.", "For a formula, put all of g(x) in place of x in f."], chain(["x", "g(x)", "f(g(x))"], ["g", "f"])),
        q("ec78841d-fcd0-43bc-9aee-e1f419b19a78", after(chain(["1", "1/8", "−13/29"], ["f", "f"])), { trap: "3 × ⅛ − 2 is negative, so the answer is too." }),
        q("f7f3c206-f329-4fb6-83d2-b99a497724fa", after(chain(["1", "2", "1/2", "2", "5"], ["f", "g", "g", "f"])), { faster: "g undoes itself, so this is just f(f(1)) = f(2)." }),
        q("b036ac9b-b88b-4d17-846a-05f3bd1d9e06", after(chain(["x", "g(x)", "x"], ["g", "f"])), { trap: "41x is only the top. The bottom is 41 too, so f(g(x)) = x." }),
      ],
      build: [
        ask("Undo it", r`$f(x) = 2x+1$. Which $x$ gives $f(x) = 7$?`, r`$x = 3$, so $f^{-1}(7) = 3$.`, undefined, after(plot("y = 2x + 1 and its inverse are mirror images in the line y = x.", -2, 8, -2, 8, [{ f: (x) => 2 * x + 1, says: "f" }, { f: (x) => (x - 1) / 2, says: "f⁻¹" }, { f: (x) => x, dashed: true }], { dots: [[3, 7, ""], [7, 3, ""]], square: true }))),
        idea("Inverse of a fraction", r`f(x)=\frac{ax+b}{cx+d}\ \Rightarrow\ f^{-1}(x)=\frac{dx-b}{-cx+a}`, ["Swap a and d.", "Change the signs of b and c.", r`$f^{-1}$ is not $\frac{1}{f}$.`, r`$a + d = 0$ means $f$ is its own inverse.`]),
        q("971209a4-284a-4a2a-b92c-62423ea2cb88", { faster: "f(1) = 1, so the inverse must give 1 at x = 1. Only the first does." }),
        q("54650add-c55b-4f1a-a600-03248c5e9352", after(chain(["x = −4", "1"], ["f"])), { trap: "f(1) = 8/3 is an option. g(1) asks which x gives f(x) = 1." }),
        q("cfe3c449-c331-4b5a-b48a-3dad1f4f7a9e", after(plot("(1 − x)/(1 + x) is its own mirror image in the line y = x.", -0.8, 4, -0.8, 4, [{ f: (x) => (1 - x) / (1 + x) }, { f: (x) => x, dashed: true }], { square: true })), { faster: "Self-inverse needs a + d = 0: −1 + a = 0, so a = 1." }),
        q("7c99da8a-4d4a-4d57-91ad-0015b28661df", after(chain(["3", "15/14", "3"], ["f", "f"])), { faster: "a + d = 4 − 4 = 0, so f(f(x)) = x. g does nothing." }),
      ],
      exam: [
        q("bca4c989-47d9-4af8-9bc7-2c006aaa752d", chain(["x", "1 + √x", "x+2√x+3"], ["g", "f"]), { faster: r`$3+2\sqrt x+x = (1+\sqrt x)^2+2$, so $f(x)=x^2+2$.` }),
        q("100a54f2-b0ec-420a-a0f0-7c302a47f064", { faster: "For tiny x, f(x) ≈ 2x and g(x) ≈ 3x, so f(g(x)) ≈ 6x = 3f(x)." }),
        challenge("9327e511-a899-4b8b-98de-f21e5403587c", after(plot("f⁻¹(x) + g⁻¹(x) meets the level 19/6 at x = −1/2 and x = 3.", -3, 5, -1, 6, [{ f: (x) => (2 * x - 3) / (x - 1) + (x + 2) / 3, breaks: [1] }], { level: [19 / 6], upright: [1], dots: [[-0.5, 19 / 6, "−1/2"], [3, 19 / 6, "3"]] })), { faster: r`From $2x^2-5x-3=0$ the sum is $\frac52$. No need to find the roots.` }),
      ],
      close: [
        wrong("Turning it upside down", r`$f^{-1}(x) = \frac{1}{f(x)}$`, r`$f^{-1}$ undoes $f$: $f^{-1}(f(x)) = x$.`, chain(["3", "7", "3"], ["f", "f⁻¹"])),
        recap("Composite: inside first.", "Inverse of a fraction: swap a, d and change b, c.", r`$a+d=0$: applying $f$ twice gives $x$.`, r`$f^{-1}(k)$: solve $f(x)=k$.`),
        ...homework("d3afb7b2-11ca-46c1-8f6b-bfbe0d481aaa", "c464993a-24df-4b4e-b703-0876cdb8dad6", "4a391fc6-ca5f-460a-b75a-6b22f3638969", "d3a4c8d7-f555-4a36-b9d6-ba0548d6fb7f", "4c084aac-ca3e-47cf-964f-b0c5a598c5a2", "f3c46faa-2282-4d8d-889b-1830217bdec7"),
      ],
    },
  ]
);
