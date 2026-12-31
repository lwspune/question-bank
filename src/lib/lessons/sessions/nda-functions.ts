import { shadedLine } from "../algebraFigures";
import { nest, numberLine, numbers } from "../figures";
import { graph, type Graph } from "../graphFigures";
import { mapping } from "../ndaFunctionsFigures";
import { bars, split, withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** One plan with its window: curves and marks come in the options. */
const plot = (alt: string, from: number, to: number, low: number, high: number, curves: Graph["curves"], more: Partial<Graph> = {}) => graph(alt, { from, to, low, high, curves, ...more });
const floor = (x: number) => Math.floor(x);

/** NDA Functions. From /notes/nda-maths/functions and the past questions. */
export const NDA_FUNCTIONS: LessonSession[] = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Functions", slug: "nda-functions" },
  [
    {
      title: "What is a function, and its domain",
      goal: "Tell a function from a relation, and find where a formula is allowed.",
      recall: [
        ask("Put it in", r`$f(x) = x^2 + 1$. Find $f(2)$.`, "4 + 1 = 5.", undefined, after(mapping(["1", "2", "3"], ["2", "5", "10"], [[0, 0], [1, 1], [2, 2]]))),
        ask("Not allowed", r`Which $x$ cannot go into $\frac{1}{x-3}$?`, "x = 3: it would divide by 0.", undefined, after(plot("The curve 1/(x − 3) breaks at x = 3.", -1, 7, -6, 6, [{ f: (x) => 1 / (x - 3), breaks: [3] }], { upright: [3] }))),
      ],
      basic: [
        ask("Function or not?", r`From $\{1,2,3\}$ to $\{a,b\}$: $1\to a$, $2\to a$, $3\to b$. A function?`, "Yes: every element has exactly one image.", undefined, mapping(["1", "2", "3"], ["a", "b"], [[0, 0], [1, 0], [2, 1]])),
        idea("A function", r`f: A\to B`, ["EVERY element of A gets an image.", "It gets ONLY ONE image.", "Two elements may share an image.", "Some elements of B may stay unused."], mapping(["1", "2", "3"], ["a", "b", "c"], [[0, 0], [1, 0], [2, 1]])),
        q("3b747c74-054b-4fc0-82ff-31538b145bf9", after(mapping(["1", "3", "5"], ["2", "4", "6", "8"], [[0, 2], [1, 0], [2, 0]])), { trap: "In I and II, 3 has two images. In III, 5 has none. Sharing is fine." }),
        q("e2408b9e-a1da-4e32-8c3e-0fe3eb7c4ae3", after(plot("g is x² up to 4 and 3x from 4: at x = 4 there are two values, 16 and 12.", 0, 8, 0, 26, [{ f: (x) => (x < 4 ? x * x : NaN) }, { f: (x) => (x > 4 ? 3 * x : NaN) }], { dots: [[4, 16, "16"], [4, 12, "12"]] })), { trap: "At x = 4 both pieces apply. They give 16 and 12." }),
        q("f3031b8a-80d9-4207-a8ad-1890b348bb21", after(plot("The unit circle: the upright line x = 0.5 cuts it twice.", -1.6, 1.6, -1.2, 1.2, [{ f: (x) => Math.sqrt(1 - x * x) }, { f: (x) => -Math.sqrt(1 - x * x) }], { upright: [0.5], square: true })), { faster: "A circle: one x in the middle has two y values." }),
      ],
      build: [
        idea("Where is it allowed?", undefined, [r`Under a root: $\ge 0$. In a denominator: $\neq 0$.`, r`Inside a log: $> 0$.`, r`Base of a log: $> 0$ and $\neq 1$.`, "A root in a denominator: > 0."], plot("log x exists only for x > 0.", -1, 6, -3, 3, [{ f: (x) => (x > 0 ? Math.log(x) : NaN) }], { upright: [0] })),
        ask("First try", r`Domain of $\sqrt{x-2}$?`, r`$x \ge 2$.`, undefined, after(plot("The curve √(x − 2) starts at x = 2.", 0, 8, -1, 3, [{ f: (x) => Math.sqrt(x - 2) }], { dots: [[2, 0, "2"]] }))),
        q("0966e9fe-7685-461b-b63a-2f75a36f780d", after(plot("The curve (2 − x)(x − 3) is above the axis only from 2 to 3.", 0, 5, -3, 1, [{ f: (x) => (2 - x) * (x - 3) }], { dots: [[2, 0, "2"], [3, 0, "3"]] })), { faster: "x = 4 is not allowed: drop A and B. x = 2 is allowed: drop the open (2, 3)." }),
        q("15c4935c-e293-4068-b4fa-b303d07e4082", after(plot("The curve √(1 − (x − 1)²) runs from 0 to 2.", -1, 3, -0.5, 1.5, [{ f: (x) => Math.sqrt(1 - (x - 1) ** 2) }], { dots: [[0, 0, "0"], [2, 0, "2"]] })), { faster: "x = 0 and x = 2 both work. Only [0, 2] holds both." }),
        q("8993e54e-2344-4844-a509-c1603935b3dd", { trap: "In NDA practice, 42 in 100 chose all reals but 4. The root also needs x ≥ 1." }),
      ],
      exam: [
        q("3b3f691c-6e23-4d88-a2ed-60d796ef0915", after(plot("log of 10 to base x, broken at x = 1.", 0, 6, -10, 10, [{ f: (x) => (x > 0 ? Math.log(10) / Math.log(x) : NaN), breaks: [1] }], { upright: [1] })), { trap: "In NDA practice, 53 in 100 chose x ≥ 10. It is the base x that is limited." }),
        q("fca60a82-71a6-4c9f-8bc3-2e943962dc4d", after(shadedLine(-4, 4, [[-Infinity, 0, "open", "open"]])), { faster: "x = −1 gives |x| − x = 2. x = 0 gives 0, which fails. Only (−∞, 0) fits." }),
        challenge("f7f8b00b-4c5b-47c8-878d-4c5b41cde6eb", after(plot("x − |x| is 0 for positive x and negative for negative x: it is never above 0.", -4, 4, -8, 2, [{ f: (x) => x - Math.abs(x) }])), { trap: "x − |x| is never positive, so g has no domain at all." }),
      ],
      close: [
        wrong("A root in the bottom", r`$\frac{1}{\sqrt{x-2}}$: $x \ge 2$`, r`$x > 2$. At 2 the bottom is 0.`, plot("The curve 1/√(x − 2) shoots up as x nears 2.", 0, 8, -1, 4, [{ f: (x) => 1 / Math.sqrt(x - 2) }], { upright: [2] })),
        recap("One image for every element.", "Root ≥ 0, denominator ≠ 0, log > 0.", "Root in the bottom: strictly > 0.", "Test end values to cut options."),
        ...homework("721e9476-897d-41c8-add8-004c26347bb9", "6a7f1798-c168-4b90-ab29-7e60f292231d", "ed844fd0-6c7c-428e-9873-90c453c69db1", "c6bc0dd2-78ca-4675-b5a1-351bcc921465"),
      ],
    },
    {
      title: "Range and least values",
      goal: "Find all the values a function takes, and its smallest one.",
      recall: [
        ask("Sine", r`Between which values does $\sin x$ lie?`, "From −1 to 1.", undefined, after(plot("The sine curve between −1 and 1.", -6.3, 6.3, -1.5, 1.5, [{ f: Math.sin }], { level: [1, -1] }))),
        ask("Least", r`Least value of $x^2 + 3$?`, "3, at x = 0.", undefined, after(plot("The curve x² + 3 has its lowest point at (0, 3).", -3, 3, 0, 12, [{ f: (x) => x * x + 3 }], { dots: [[0, 3, "3"]] }))),
      ],
      basic: [
        ask("Shift it", r`Range of $5 + \sin x$?`, "[4, 6].", undefined, after(plot("5 + sin x stays between 4 and 6.", -6.3, 6.3, 0, 7, [{ f: (x) => 5 + Math.sin(x) }], { level: [4, 6] }))),
        idea("Sine and cosine", r`a\sin x + b\cos x \in [-\sqrt{a^2+b^2},\ \sqrt{a^2+b^2}]`, [r`$\sin x$ and $\cos x$ lie in $[-1, 1]$.`, "A number added moves both ends.", "Onto means the set S is exactly the range."], plot("3 sin x + 4 cos x swings between −5 and 5.", -6.3, 6.3, -7, 7, [{ f: (x) => 3 * Math.sin(x) + 4 * Math.cos(x) }], { level: [5, -5] })),
        q("88933fc5-11fb-4fcd-a9fe-1111aaef8069", after(plot("2 + cos x stays between 1 and 3.", -6.3, 6.3, 0, 4, [{ f: (x) => 2 + Math.cos(x) }], { level: [1, 3] })), { trap: "In NDA practice, 33 in 100 chose [−1, 1]. Add the 2 to both ends." }),
        q("bc93cc41-4262-44bb-a51f-e7c7f8824368", after(plot("1 − sin x stays between 0 and 2.", -6.3, 6.3, -1, 3, [{ f: (x) => 1 - Math.sin(x) }], { level: [2] }))),
        q("65446d62-c7a7-47d0-b7cc-99e38cd7f4c2", after(plot("4 sin x − 3 cos x + 1 swings between −4 and 6.", -6.3, 6.3, -7, 8, [{ f: (x) => 4 * Math.sin(x) - 3 * Math.cos(x) + 1 }], { level: [6, -4] })), { faster: "√(4² + 3²) = 5, so 1 ± 5: that is [−4, 6]." }),
      ],
      build: [
        idea("Check the ends", undefined, ["Write it as a square plus a number.", "Look at the point where the square is 0.", "Check if each end of the domain is included.", "Range is only the values really taken."], plot("A parabola with its lowest point, over an open interval.", 0, 5, 0, 6, [{ f: (x) => (x > 1 && x < 4 ? (x - 2) ** 2 + 1 : NaN) }])),
        q("b9d9ad23-4384-40ea-990e-c88e8d77e559", after(plot("x² − 4x + 5 on (1, 4): lowest value 1, approaching 5.", 0, 5, 0, 6, [{ f: (x) => (x > 1 && x < 4 ? x * x - 4 * x + 5 : NaN) }], { dots: [[2, 1, "1"]], holes: [[1, 2], [4, 5]] })), { trap: "The least value 1 is at x = 2, inside (1, 4), so it is included. 5 is not." }),
        q("cb99aa28-7b96-4493-a00c-5857f35e9f38", after(plot("log₁₀(x² + 2x + 11) has lowest point (−1, 1).", -6, 4, 0.8, 1.7, [{ f: (x) => Math.log10(x * x + 2 * x + 11) }], { dots: [[-1, 1, "1"]] })), { faster: "(x + 1)² + 10 is least at 10, and log₁₀ 10 = 1." }),
        q("25ecae02-2b44-4241-9486-1b5dfd8a244a", after(plot("x²/(1 + x²) starts at 0 and never reaches 1.", -5, 5, -0.2, 1.3, [{ f: (x) => (x * x) / (1 + x * x) }], { level: [1], dots: [[0, 0, "0"]] })), { trap: "1 is never reached: the bottom is always 1 more than the top." }),
        q("7535cf61-10a4-4f8d-a8d5-34cae406c3f5", after(plot("x + |x| is 0 on the left and 2x on the right.", -4, 4, -1, 8, [{ f: (x) => x + Math.abs(x) }])), { trap: "In NDA practice, 48 in 100 chose all reals. For x < 0 the two parts give 0." }),
      ],
      exam: [
        idea("Sums of distances", undefined, [r`$|x-a|$ is the distance of x from a.`, "For three points, the sum is least at the middle one.", "For two points, it is least all along the gap between them."], numberLine(0, 8, [1, "1"], [4, "4"], [6, "6"])),
        q("b6985a76-e581-4528-847f-6d80bcff8b64", after(plot("|x − 2| + |3 − x| + |4 − x| is lowest at x = 3.", 0, 6, 0, 8, [{ f: (x) => Math.abs(x - 2) + Math.abs(3 - x) + Math.abs(4 - x) }], { dots: [[3, 2, "(3, 2)"]] })), { faster: "Three points: stand on the middle one, 3." }),
        q("6cf6f5b1-75d6-437b-82ee-d519e32a88c4", after(plot("|x − 4| + |x − 7| meets 15 at −2 and 13.", -6, 17, 0, 20, [{ f: (x) => Math.abs(x - 4) + Math.abs(x - 7) }], { level: [15], dots: [[-2, 15, "−2"], [13, 15, "13"]] })), { trap: "Between 4 and 7 the sum is only 3. So 15 happens once on each side." }),
        challenge("de6011e3-03ae-415b-a52a-8de41b353945", after(numbers(["7", "2", "3", "5", "11", "3", "13", "7", "5", "2"], (v, i) => ["7", "2", "3", "5", "11", "13"].includes(v) && i <= 6 && i !== 5, 5)), { trap: "Count different values only. 7, 3, 5 and 2 come twice." }),
      ],
      close: [
        wrong("Ends of the range", r`Range of $x^2 - 4x + 5$ on $(1,4)$ is $(2,5)$`, r`The lowest point $x = 2$ is inside: range $[1, 5)$.`, plot("x² − 4x + 5 over (1, 4).", 0, 5, 0, 6, [{ f: (x) => (x > 1 && x < 4 ? x * x - 4 * x + 5 : NaN) }], { dots: [[2, 1, "1"]] })),
        recap("a sin x + b cos x swings by √(a² + b²).", "Find the lowest point, then check the ends.", "|x − a| is a distance.", "Range is what is really reached."),
        ...homework("7ea08bd1-49ff-44a0-8064-12db8b25b965", "98542c43-8f6d-4d41-b75d-7b1d1bf1fed3", "bf9634c6-9986-47d4-a46d-76a3ea2eca28", "4f53c1fb-f48c-4376-9c4b-0968bb10d247"),
      ],
    },
    {
      title: "Composition of functions",
      goal: "Work from the inside out, and recover a function from a composition.",
      recall: [
        ask("Inside first", r`$f(x) = 2x$, $g(x) = x+1$. Find $f(g(3))$ and $g(f(3))$.`, "8 and 7. The order matters.", undefined, after(nest("x = 3", "g gives 4", "f gives 8"))),
        ask("Back one step", r`If $u = x + 1$, what is $x$?`, r`$x = u - 1$.`, undefined, numberLine(0, 6, [3, "x"], [4, "x + 1"])),
      ],
      basic: [
        ask("Two different things", r`$f(x)=x^2$, $g(x)=x+1$. Find $(fg)(2)$ and $(f\circ g)(2)$.`, "(fg)(2) = 4 × 3 = 12. f(g(2)) = f(3) = 9.", undefined, after(numbers(["12", "9"], () => false))),
        idea("Two symbols", r`(f\circ g)(x) = f(g(x))`, [r`$(fg)(x) = f(x)\,g(x)$ is a product.`, "g acts first, then f.", "Usually f∘g is not g∘f."], nest("x", "g(x)", "f(g(x))")),
        q("ff17cef5-0c7c-419b-abab-39c75ec326c3", after(numbers(["f(1) = 3", "g(1) = −1", "3 × (−1)"], (_, i) => i === 2, 3)), { trap: "(fg)(1) is the product f(1)g(1), not f(g(1))." }),
        q("06a63ebd-0df7-4773-ac32-3a0b5adbfd5c", after(numbers(["−1", "−1", "−1", "−1"], () => false, 4)), { faster: "f(−1) = −1, so applying f again changes nothing." }),
        q("8390d73a-c1d8-4766-b0ba-0aae25046f3b", after(numbers(["1", "−2", "1", "−2"], (_, i) => i === 3, 4))),
      ],
      build: [
        ask("Undo the shift", r`If $f(x+1) = x^2$, what is $f(x)$?`, r`Put $x-1$ for $x$: $f(x) = (x-1)^2$.`, undefined, after(plot("The curve x² and the same curve moved 1 to the right.", -3, 4, -1, 8, [{ f: (x) => x * x, dashed: true }, { f: (x) => (x - 1) ** 2 }]))),
        q("7176d419-e3fc-4752-90df-e84ca0e16ac7", after(plot("f(x) = x² − 5x + 6 meets the axis at 2 and 3.", 0, 5, -1, 6, [{ f: (x) => x * x - 5 * x + 6 }], { dots: [[2, 0, "2"], [3, 0, "3"]] })), { trap: "In NDA practice, 39 in 100 chose x² − 3x + 1. Put x − 1 in EVERY x.", faster: "f(1) is the given value at x = 0, that is 2. Only x² − 5x + 6 gives 2." }),
        q("192c1d33-9ea6-4467-86c9-7738cc820f94", after(numbers(["4kx + 9", "4kx + k + 2", "k = 7"], (_, i) => i === 2, 3)), { faster: "Put x = 0: f(g(0)) = 9 and g(f(0)) = k + 2. So k = 7." }),
        q("d006d014-6601-46c3-9056-671b677718f6", after(nest("(e − 1)/(e + 1)", "g gives ln e = 1", "f(1) = 5/5 = 1")), { faster: "Work the inside first: g gives 1, then f(1) = 1." }),
        q("add0a84e-a0cb-487c-a56d-1222c01938ab", { trap: "In NDA practice, 39 in 100 chose f(d) = g(b). Expand both sides first.", faster: "Try a = c = 1, b = 1, d = 2: f and g just add. Only f(d) + g(b) = 2d holds." }),
      ],
      exam: [
        idea("Find the outside function", undefined, ["Write the answer in terms of the inside function.", r`Put $t$ for the inside and solve for $x$.`, "Then check with one number."], nest("x", "inside g(x)", "outside f")),
        q("ea54fa40-fafd-489f-be3d-f5730b905253", after(nest("x", "g(x) = x − 1/x", "f(t) = t³ + 3t")), { trap: "Write x³ − 1/x³ as g³ + 3g before you read off f." }),
        q("dd50af9a-2722-4442-985c-1b46f36bacf3", { faster: "x = 4: f = 15, so g(15) = 4 − 2 + 1 = 3. Only B gives 3." }),
        challenge("746f1c46-73df-48a9-a23f-5f1460fcb404", after(plot("|cos x|, the value of g(f(x)).", -6.3, 6.3, -0.3, 1.5, [{ f: (x) => Math.abs(Math.cos(x)) }])), { faster: "g∘f = |cos x| = √(cos² x), and f∘g has √x inside: so g = √x and f = cos² x." }),
      ],
      close: [
        wrong("Product is not composition", r`$(f\circ g)(x) = f(x)\,g(x)$`, r`$(f\circ g)(x) = f(g(x))$. g acts first.`, nest("x", "g(x)", "f(g(x))")),
        recap("Inside first, then outside.", "fg is a product, f∘g is a chain.", "To undo f(x + 1), put x − 1.", "Test one number against the options."),
        ...homework("ec1f0882-531a-45ba-bb04-66322416035b", "4ab8eaca-6dee-41fb-835f-48cf74391426", "b7a2422b-f3c1-4e6b-9241-c6372a8ce2b5", "0dc00de4-f98c-4f84-824d-e15da2a5446f", "145f7e66-60d6-4a49-b88f-eec400ebc1be", "58e09c79-09e4-41e8-8f5b-e75916e4ad87"),
      ],
    },
    {
      title: "One-one, onto and inverse",
      goal: "Test one-one and onto, find inverses, and count functions.",
      recall: [
        ask("Same image?", r`Is $1\to a$, $2\to a$ one-one?`, "No. Two elements share an image.", undefined, mapping(["1", "2"], ["a", "b"], [[0, 0], [1, 0]])),
        ask("Undo", r`What undoes $y = x + 3$?`, r`$y = x - 3$.`, undefined, plot("y = x + 3, y = x − 3 and the mirror line y = x.", -5, 5, -5, 5, [{ f: (x) => x + 3 }, { f: (x) => x - 3 }, { f: (x) => x, dashed: true }], { square: true })),
      ],
      basic: [
        ask("Parabola", r`Is $f(x) = x^2$ on $\mathbb{R}$ one-one?`, "No: 2 and −2 both give 4.", undefined, after(plot("x² has the same value at −2 and 2.", -3, 3, -1, 8, [{ f: (x) => x * x }], { level: [4], dots: [[-2, 4, "−2"], [2, 4, "2"]] }))),
        idea("One-one and onto", undefined, ["One-one: different inputs, different outputs.", "Onto: every element of the codomain is reached.", "Both together: bijective."], mapping(["1", "2", "3"], ["p", "q", "r"], [[0, 1], [1, 2], [2, 0]])),
        q("54c319fd-4b22-4d87-97ea-e4db6c457889", after(mapping(["1", "2", "3"], ["1", "2", "3", "4"], [[0, 1], [1, 2], [2, 3]])), { trap: "On N, nothing maps to 1. Onto depends on the codomain." }),
        q("28f9e37f-edcd-4b6c-925e-58c2cc158306", after(mapping(["1", "2", "3"], ["1", "4", "11", "30"], [[0, 1], [1, 2], [2, 3]])), { trap: "In NDA practice, 38 in 100 chose onto too. n³ + 3 misses 1, 2 and 3." }),
        q("099bf774-15a3-48af-b34b-8ae7758e8304", after(plot("cos x falls from 1 to −1 between 0 and π.", -0.3, 3.5, -1.4, 1.4, [{ f: (x) => (x >= 0 && x <= Math.PI ? Math.cos(x) : NaN) }], { level: [1, -1] })), { faster: "On [0, π], cos falls from 1 to −1 without turning." }),
      ],
      build: [
        idea("Inverse", r`y = f(x) \iff x = f^{-1}(y)`, ["Only a one-one onto function has an inverse.", "Solve y = f(x) for x, then swap names.", r`$f^{-1}$ undoes f. It is not $\frac1f$.`], plot("y = 2x + 1 and its inverse are mirror images in y = x.", -4, 4, -4, 4, [{ f: (x) => 2 * x + 1 }, { f: (x) => (x - 1) / 2 }, { f: (x) => x, dashed: true }], { square: true })),
        q("2c47d961-02c7-4607-82dd-90875c2c7e2c", after(plot("f(x) = (x − 2)/(x + 2) and its inverse.", -6, 6, -6, 6, [{ f: (x) => (x - 2) / (x + 2), breaks: [-2] }, { f: (x) => (2 * (1 + x)) / (1 - x), breaks: [1] }, { f: (x) => x, dashed: true }], { square: true })), { trap: "In NDA practice, 38 in 100 chose (x+2)/(x−2). That is only 1/f.", faster: "f(0) = −1, so the inverse sends −1 to 0. Only 2(1 + x)/(1 − x) does." }),
        q("96daf187-92cd-4736-9603-d5f126d0856b", { trap: "y = x^(ln 5) with x > 0 is positive, so y > 0." }),
        q("06ca7e0e-670c-4f3b-953d-62034ddc82dc", after(plot("(2x + 3)/(3x + 5) never takes the value 2/3.", -7, 3, -3, 4, [{ f: (x) => (2 * x + 3) / (3 * x + 5), breaks: [-5 / 3] }], { level: [2 / 3], upright: [-5 / 3] })), { trap: "In NDA practice, 36 in 100 chose B = R − {−2/3}. The missed value is +2/3." }),
        q("b76e0e26-8280-44ec-b510-12236fe8e9f4", after(plot("(3x + 2)/(5x − 3) is its own mirror image in y = x.", -4, 5, -4, 5, [{ f: (x) => (3 * x + 2) / (5 * x - 3), breaks: [0.6] }, { f: (x) => x, dashed: true }], { square: true })), { faster: "(ax + b)/(cx − a), with a² + bc not 0, is its own inverse. Here a = 3." }),
      ],
      exam: [
        q("99f007c4-1d8a-4235-8b7a-8be60ea40b7c", after(plot("x|x| climbs all the way; cos πx comes back down.", -1, 1, -1.3, 1.3, [{ f: (x) => x * Math.abs(x) }, { f: (x) => Math.cos(Math.PI * x), dashed: true }])), { trap: "cos πx takes the same value at x and −x, so it is not one-one." }),
        q("a9ff826f-fa9f-49da-82f5-85f401afecf7", after(plot("f − g is x on rationals and −x on irrationals: two lines.", -3, 3, -3, 3, [{ f: (x) => x }, { f: (x) => -x, dashed: true }], { square: true })), { trap: "In NDA practice, 50 in 100 chose many-one. A rational and an irrational never meet." }),
        idea("Counting functions", r`\text{functions } A\to B = n(B)^{n(A)}`, ["Each element of A picks an image in B.", r`Onto a 2 element set: $2^m - 2$.`, "One-one needs B at least as big as A."], mapping(["1", "2", "3"], ["6", "7"], [[0, 0], [1, 1], [2, 0]])),
        challenge("43643430-e597-486a-8c1d-2431b18f1231", after(bars(split("32", [30, "30 onto"], [2, ""]))), { trap: "In NDA practice, 50 in 100 chose 10. There are 32 functions; take away 2." }),
      ],
      close: [
        wrong("Inverse is not reciprocal", r`$f^{-1}(x) = \frac{1}{f(x)}$`, r`$f^{-1}$ undoes f: swap x and y and solve.`, plot("y = x³ and its inverse, mirrored in y = x.", -2, 2, -2, 2, [{ f: (x) => x ** 3 }, { f: Math.cbrt }, { f: (x) => x, dashed: true }], { square: true })),
        recap("One-one: no shared images.", "Onto: range equals codomain.", "Inverse: solve for x.", "Functions from A to B: n(B) to the n(A)."),
        ...homework("0fe1574c-16e6-458d-b5c1-69e7af93422f", "d9a889d9-aa92-40b5-b18e-d78ba55d1c2b", "f1db831e-2a97-4691-b75d-94281e3fc75e", "8ec8eac7-911a-4e38-becb-5aa2cd5913f1"),
      ],
    },
    {
      title: "Even, odd and periodic",
      goal: "Check symmetry with f(−x), and find the period of a wave.",
      recall: [
        ask("Flip the sign", r`What is $(-x)^2$ and $(-x)^3$?`, r`$x^2$ and $-x^3$.`, undefined, after(plot("x² and x³ on one plan.", -2, 2, -4, 4, [{ f: (x) => x * x }, { f: (x) => x ** 3, dashed: true }]))),
        ask("One full wave", r`After what gap does $\sin x$ repeat?`, r`$2\pi$.`, undefined, plot("Two full waves of sin x.", 0, 12.6, -1.5, 1.5, [{ f: Math.sin }], { across: [[6.28, "2π"], [12.57, "4π"]] })),
      ],
      basic: [
        ask("Modulus", r`Is $|x|$ even or odd?`, "Even: |−x| = |x|.", undefined, after(plot("|x| is a V, the same on both sides.", -3, 3, -1, 3, [{ f: Math.abs }]))),
        idea("Even and odd", r`f(-x) = f(x) \text{ even},\quad f(-x) = -f(x) \text{ odd}`, ["Even: mirror image in the y axis.", "Odd: the graph turns half round about O.", "Most functions are neither."], plot("Even x² and odd x³.", -2, 2, -4, 4, [{ f: (x) => x * x }, { f: (x) => x ** 3, dashed: true }])),
        q("4140f59f-5c7e-4a4f-bd94-efefd2a2b2b4", after(plot("x²(x − 3) has no symmetry.", -3, 4, -8, 6, [{ f: (x) => x * x * (x - 3) }])), { trap: "In NDA practice, 36 in 100 chose |x|, but |x| is even.", faster: "At x = 1 and −1, x²(x − 3) gives −2 and −4: not equal, not opposite." }),
        q("bab3a9b5-5cdf-4085-8486-a77679b26170", after(plot("|x| − x³ is lopsided.", -2, 2, -5, 8, [{ f: (x) => Math.abs(x) - x ** 3 }])), { faster: "f(1) = 0 but f(−1) = 2. Neither equal nor opposite." }),
        q("93d6d9ed-e74f-4672-86a1-9011c5285d32", after(plot("sin πx is odd with period 2: it is 0 at x = 4.", -1, 5, -1.5, 1.5, [{ f: (x) => Math.sin(Math.PI * x) }], { dots: [[4, 0, "4"]] })), { trap: "Period 2 gives f(4) = f(0), and an odd f has f(0) = 0. So not 2 or 4.", faster: "sin πx is odd with period 2, and sin 4π = 0." }),
      ],
      build: [
        q("706adf3d-9d02-4679-a4a4-69dacdd76f38", after(plot("ln(√(x² + 1) − x) is odd: it turns about O.", -5, 5, -3, 3, [{ f: (x) => Math.log(Math.sqrt(x * x + 1) - x) }])), { faster: "f(x) + f(−x) = ln(x² + 1 − x²) = ln 1 = 0." }),
        q("307167a3-fb9e-48a0-9155-2e14c017f104", after(plot("f and g = tan f both turn about O.", -1.5, 1.5, -3, 3, [{ f: (x) => Math.log(x + Math.sqrt(1 + x * x)) }, { f: (x) => Math.tan(Math.log(x + Math.sqrt(1 + x * x))), dashed: true }])), { trap: "tan(−u) = −tan u, so an odd f keeps g odd." }),
      ],
      exam: [
        idea("Period", r`\text{period of } \sin kx = \frac{2\pi}{|k|}`, [r`$\sin kx$, $\cos kx$: $\frac{2\pi}{|k|}$. $\tan kx$: $\frac{\pi}{|k|}$.`, r`$\sin^2 x$ has period $\pi$.`, "For a sum, find the first common repeat."], plot("sin x and sin 2x: the faster wave repeats twice as often.", 0, 12.6, -1.5, 1.5, [{ f: Math.sin }, { f: (x) => Math.sin(2 * x), dashed: true }])),
        q("c95aa5a9-87d2-4b80-9ad3-6ebaa206443a", after(plot("ln(2 + sin² x) repeats every π.", 0, 12.6, 0, 1.5, [{ f: (x) => Math.log(2 + Math.sin(x) ** 2) }], { across: [[3.14, "π"], [6.28, "2π"]] })), { trap: "sin² x repeats every π, not 2π." }),
        q("8f06d358-a97e-4597-b931-c9f54729e672", after(plot("π + sin² x repeats every π.", 0, 12.6, 0, 5, [{ f: (x) => Math.PI + Math.sin(x) ** 2 }], { across: [[3.14, "π"], [6.28, "2π"]] })), { trap: "Adding π only lifts the graph. The period is that of sin² x, which is π." }),
        challenge("28e89060-a03c-404a-83d7-f4f88c2530d6", after(bars(["g: every 8π", Array.from({ length: 5 }, (): [number, string] => [8, "8π"])], ["h: every 5π/2", Array.from({ length: 16 }, (): [number, string] => [2.5, ""])])), { faster: "40π = 5 × 8π = 16 × 5π/2. Both fit exactly." }),
      ],
      close: [
        wrong("Through O is not odd", "f(0) = 0, so f is odd.", "Check f(−x) = −f(x) for every x. x² passes through O and is even.", plot("x² passes through O but is even.", -2, 2, -1, 4, [{ f: (x) => x * x }])),
        recap("Even: f(−x) = f(x). Odd: f(−x) = −f(x).", "Test x = 1 and x = −1 first.", "Period of sin kx is 2π/k.", "sin² x repeats every π, not 2π."),
        ...homework("27ac52bc-dfa8-4db9-a18e-fb4f9913a30e", "e031772a-e8d9-4cc2-a050-b1f05237e797", "fdab4e44-b80f-4250-8b5f-67d062cdabae", "7006c85d-8547-456e-865e-cee5db8709f7", "cb741275-4c2c-44bd-a3b2-980cda2d105d"),
      ],
    },
    {
      title: "Function rules and the greatest integer",
      goal: "Use f(x + y), f(x) with f(1/x), and the step function [x].",
      recall: [
        ask("Round down", r`Find $[2.7]$ and $[-2.7]$.`, "2 and −3: always go down.", undefined, after(numberLine(-4, 4, [-3, "−3"], [-2.7, ""], [2, "2"], [2.7, ""]))),
        ask("Powers", r`If $f(x) = 3^x$, what is $f(2)\,f(3)$?`, r`$3^5 = f(5)$.`, undefined, after(numbers(["9", "× 27", "= 243"], () => false, 3))),
      ],
      basic: [
        ask("Spot the form", r`$f(x+y) = f(x)f(y)$ and $f(1) = 2$. Find $f(3)$.`, r`$f(x) = 2^x$, so $f(3) = 8$.`, undefined, after(bars(split("f(3)", [2, "2"], [2, "2"], [2, "2"], [2, "2"])))),
        idea("Rules that fix the form", undefined, [r`$f(x+y) = f(x)f(y)$ gives $a^x$.`, r`$f(xy) = f(x)f(y)$ gives $x^k$.`, r`$f(x+y) = f(x)+f(y)$ gives $cx$.`], plot("The curves 2ˣ, x² and 2x.", 0, 3, 0, 8, [{ f: (x) => 2 ** x }, { f: (x) => x * x, dashed: true }, { f: (x) => 2 * x }])),
        q("47a9c1fc-07dc-4bd1-82f2-3f534332bf69", after(plot("x² fits f(2) = 4.", -3, 3, 0, 8, [{ f: (x) => x * x }], { dots: [[2, 4, "4"], [0.5, 0.25, ""]] })), { trap: "f(xy) = f(x)f(y) means a power x², not a multiple 2x.", faster: "x² fits f(2) = 4, so f(1/2) = 1/4." }),
        q("35482460-2fde-4684-819e-2f2230a2a8b1", after(bars(split("64 parts", [16, "16"], [8, "8"], [4, "4"], [2, ""], [1, ""], [33, ""]))), { faster: "f(n) = (1/2)ⁿ. In 64ths: 16 + 8 + 4 + 2 + 1 = 31." }),
      ],
      build: [
        idea("Make a second equation", undefined, [r`Swap $x$ with $1-x$ or with $\frac1x$.`, "Now you have two equations in two unknowns.", "Remove the one you do not want."], numbers(["f(x)", "f(1 − x)"], () => true, 2)),
        q("0ba2a8b1-3171-4db7-99bc-e36a4fcad3df", after(plot("f(x) = x − 1/3 is a straight line.", -1, 2, -2, 2, [{ f: (x) => x - 1 / 3 }])), { faster: "x = 0 and x = 1 give f(0) = −1/3. Only x − 1/3 does." }),
        q("f00a8299-db1c-4578-b1c7-4b9257a5161a", after(numbers(["x = 2", "x = 1/2"], () => false, 2)), { trap: "f(2) also brings in f(1/2). Write both equations." }),
        q("d96faf9a-3bee-4585-9c88-1669faf3ee57", after(plot("x/(x − 1) with its break at 1.", -4, 6, -4, 6, [{ f: (x) => x / (x - 1), breaks: [1] }], { upright: [1] })), { trap: "In NDA practice, 32 in 100 chose f(1/a). Simplify the ratio fully.", faster: "a = 2: f(2)/f(3) = 2/1.5 = 4/3 = f(4). Only f(a²) fits." }),
      ],
      exam: [
        idea("Greatest integer [x]", undefined, ["The largest integer that is not above x.", "Negatives go further down: [−0.3] = −1.", "x − [x] lies from 0 up to 1."], plot("The graph of [x] is a flight of steps.", -3, 3, -4, 3, [{ f: floor, breaks: [-2, -1, 0, 1, 2] }], { holes: [[-2, -3], [-1, -2], [0, -1], [1, 0], [2, 1], [3, 2]] })),
        q("8f6e39ef-3d6a-4f1a-a70e-8b74899e6bcc", after(numberLine(-2, 1, [-1, "−1"], [-0.5, "−0.5"], [0, "0"])), { trap: "In NDA practice, 51 in 100 chose 0. y is between −1 and 0, so [y] = −1." }),
        q("7180afe3-e132-4ef7-905b-f82e67356ead", after(plot("x² − 4x + [x] on [0, 2] jumps at 1 and touches 0 only at x = 0.", -0.3, 2.3, -4, 1, [{ f: (x) => (x >= 0 && x <= 2 ? x * x - 4 * x + floor(x) : NaN), breaks: [1, 2] }], { dots: [[0, 0, "0"], [1, -2, ""], [2, -2, ""]], holes: [[1, -3], [2, -3]] })), { trap: "In NDA practice, 51 in 100 chose two. x² − 4x + 1 = 0 has no root in [1, 2)." }),
        q("23a57a18-2a62-41dc-bdbe-204e3f0ad6df", after(numberLine(10, 20, [13, "13"], [17, "17"])), { faster: "The two values of [x] are 13 and 17, adding to 30." }),
        challenge("3a9146fd-938d-4d67-a675-54718636fb25", after(bars(split("1000 terms", [749, "0 each"], [251, "1"]))), { trap: "From 750 to 1000 there are 251 terms, not 250." }),
      ],
      close: [
        wrong("Cutting off is not rounding down", r`$[-2.3] = -2$`, r`$[-2.3] = -3$. Go to the integer below.`, numberLine(-4, 0, [-3, "−3"], [-2.3, "−2.3"])),
        recap("Sum rule: aˣ. Product rule: xᵏ.", "Two unknowns need two equations.", "[x] always goes down.", "Try a small number on the options."),
        ...homework("7465ba37-4712-4572-8dab-ecf0b92fe4d2", "22733b3b-4e43-4ec6-9668-914a5b723497", "66cf92c4-e11c-43bb-867f-729c601cda29", "622e12f7-6ff3-46c3-bc08-65aadd0b7f21", "a76549a4-9d2a-480f-b957-654b0a1f9223", "c59eb8a7-3517-42ff-9d28-8440f5836d8d"),
      ],
    },
  ]
);
