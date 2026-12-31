import { columns, numberLine, numbers } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const lg = (b: number) => (x: number) => Math.log(x) / Math.log(b);
/** The curve of log to a base, with the points it passes marked. */
const curve = (b: number, ...dots: [number, number, string][]) =>
  graph(`The curve y = log to the base ${b} of x.`, { from: 0, to: 17, low: -3, high: 5, curves: [{ f: lg(b), says: "" }], dots });
const cols = (...values: [string, number][]) => columns(...values.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));
/** Powers of a base in a row, with one of them marked. */
const powers = (base: number, upto: number, mark: number) =>
  numbers(Array.from({ length: upto + 1 }, (_, i) => `${base ** i}`), (_, i) => i === mark, upto + 1);
/** A function of x on a plan, with the values where it meets a level marked. */
const plan = (alt: string, f: (x: number) => number, box: { from: number; to: number; low: number; high: number }, extra: { level?: number[]; dots?: [number, number, string][]; other?: (x: number) => number } = {}) =>
  graph(alt, { ...box, curves: [{ f, says: "" }, ...(extra.other ? [{ f: extra.other, says: "", dashed: true }] : [])], level: extra.level, dots: extra.dots });

/** NDA Logarithms. From /notes/nda-maths/logarithms and the past questions. */
export const NDA_LOGARITHMS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Logarithms", slug: "nda-logarithms" },
  [
    {
      title: "Laws and change of base",
      goal: "Read a log as a power, then combine, split and change the base.",
      recall: [
        ask("Powers", "2 to what power gives 32?", "5.", undefined, after(powers(2, 5, 5))),
        ask("Tens", "10 to what power gives 1000?", "3.", undefined, after(powers(10, 3, 3))),
      ],
      basic: [
        ask("A log is a power", "What is log of 81 to the base 3?", "4, because 3⁴ = 81.", r`$\log_3 81 = 4$`, after(powers(3, 4, 4))),
        idea("What a log says", r`\log_a N = x \iff a^x = N`, ["Base a > 0 and not 1. N must be positive.", r`$\log_a 1 = 0$ and $\log_a a = 1$.`, "A log can be negative: that means N is between 0 and 1."], curve(2, [1, 0, "1"], [2, 1, "2"], [4, 2, "4"], [8, 3, "8"])),
        q("c1e10023-331b-460f-b092-5f45a82445f4", { faster: r`Write both in one prime: $\frac32 + \frac53$.` }, after(cols(["log₉ 27", 1.5], ["log₈ 32", 1.67]))),
        q("006dc2a0-baaa-4e93-9736-a64716529c82", { trap: "In NDA practice, 33 in 100 chose −2. A square root is never negative." }, after(plan("log to the base one half of x falls, and at 4 it is -2.", lg(0.5), { from: 0, to: 9, low: -4, high: 3 }, { dots: [[4, -2, "−2"]] }))),
        q("65c95015-1b32-4b9a-99c8-33bbfcd0d7bd", { faster: r`One log: $\frac98 \times \frac{32}{27} \times \frac34 = 1$.` }),
      ],
      build: [
        idea("Three laws", r`\log MN = \log M + \log N,\; \log \tfrac MN = \log M - \log N,\; \log M^k = k\log M`, ["One base for the whole line.", "log(M + N) does NOT split.", "A power inside comes to the front."]),
        q("e2ac4105-59e5-479b-96ac-530dcaceeac5", { faster: r`$\log_5 1024 = 10\log_5 2$ and $\log_5 3125 = 5$.` }),
        q("52e00907-f562-4fb4-b960-e4b84383935c", after(plan("The graph of log10 (1 + x), with f(1) and f(4) marked.", (x) => Math.log10(1 + x), { from: 0, to: 6, low: 0, high: 1 }, { dots: [[1, Math.log10(2), "log 2"], [4, Math.log10(5), "log 5"]] }))),
        idea("Change of base", r`\log_a b = \frac{\log b}{\log a} = \frac{1}{\log_b a}`, ["The old base goes downstairs.", r`$\log_{a^m} b = \frac1m \log_a b$.`, "A chain cancels, one link at a time."], cols(["log 9", 0.954], ["log 3", 0.477])),
        q("30c16bff-ceac-478f-afff-29512c8932df", { faster: "The chain cancels to log₃ 9." }),
        q("b41109fb-38c9-4fec-8407-bf2abb660772", { trap: "7/8 is inside a second log. Do not stop there." }, after(cols(["one root", 0.5], ["two roots", 0.75], ["three roots", 0.875]))),
      ],
      exam: [
        q("cb1f9b40-3253-4f01-8635-8fea785b498a", { faster: r`Each term is $\log_n k$, so the sum is $\log_n (100!)$.` }),
        q("5e9e89d9-e3b4-4f80-8346-c4fde719149b", { faster: r`$0.05 = 20^{-1}$ and the base is $20^{1/2}$: the exponent becomes $-2$.` }),
        challenge("0a9d6c48-0a9e-41af-974b-38bfcd905672", { faster: r`$\frac{1}{\log_5 3} = \log_3 5$, so the first term is $5^4$.` }, after(cols(["first", 625], ["second", 216], ["third", 49]))),
      ],
      close: [
        wrong("Splitting a sum", r`$\log(M+N) = \log M + \log N$`, r`Only a product splits: $\log MN = \log M + \log N$.`, cols(["log 2 + log 3", 0.778], ["log 5", 0.699])),
        recap("A log is a power.", "Product, quotient, power: add, subtract, multiply.", "Change base: new log over old.", "Positive arguments only."),
        ...homework("7e905c3f-a487-4381-88f6-960092f6ce70", "62b0da07-c8d2-43ce-8b0c-2be8736dea43", "e37187e6-7133-4ad3-bc5a-9bb67d000095", "4217a742-485e-47ba-bb41-b26f14b3711c", "a95947d1-265f-46cd-b4af-f91198f06bf9", "03ff7fd7-5a48-4f8f-bcbb-5d390fdf5d3c"),
      ],
    },
    {
      title: "Log equations and uses",
      goal: "Solve equations with logs, check the domain, and use logs on big powers.",
      recall: [
        ask("Undo it", "Solve 2ˣ = 8.", "x = 3.", undefined, after(powers(2, 3, 3))),
        ask("Allowed values", "For which x is log(x − 3) defined?", "x > 3.", undefined, after(numberLine(0, 8, [3, "not 3"], [5, "allowed"]))),
      ],
      basic: [
        ask("Remove the log", "Solve log₂ x = 3.", "x = 8.", undefined, after(curve(2, [8, 3, "8"]))),
        idea("Solving", r`\log_a X = k \Rightarrow X = a^k`, ["Join the logs, then remove them.", "Every argument must be positive.", "Test each root in the first equation."], curve(2, [1, 0, "1"], [8, 3, "8"])),
        q("fb3c3e0d-04f9-4791-bbd3-c8ab9c4c3e1e", { faster: r`Try $x = 2$: $\log_3 1 = 0$ and $2 - 2 = 0$.` }, after(powers(3, 2, 2))),
        q("91f54f2f-222b-4976-b9df-5a50497ea029", { faster: "1 − log 2 = log 5, so the five terms make 5: every one is 1." }, after(cols(["5⁰", 1], ["4⁰", 1], ["3⁰", 1], ["2⁰", 1], ["1", 1]))),
        q("96f19014-9e10-4efc-b79a-d54157e0be47", after(plan("0.2 to the power x meets 2 at about x = -0.4.", (x) => 0.2 ** x, { from: -1, to: 1, low: 0, high: 4 }, { level: [2], dots: [[-0.43, 2, "−0.4"]] }))),
      ],
      build: [
        idea("Put t for the power", r`t = a^x > 0`, ["The equation becomes a quadratic in t.", "A negative t gives no x: drop it.", "Logs in AP: twice the middle is the sum of the ends."], plan("t = 2 to the power x is always above 0.", (x) => 2 ** x, { from: -3, to: 3, low: 0, high: 8 })),
        q("041f166d-bf0b-4070-87e8-40d5a59d5e83", { faster: r`Test x = 1: both sides are $\log 30$.` }),
        q("ec700dcc-2911-4312-8c86-8208d2fdf47f", { trap: "t = −1 is not possible for 2ˣ. Only t = 5 is left.", faster: r`Test $\log_2 5$: the values are $\log 2, \log 4, \log 8$.` }, after(cols(["log 2", 0.301], ["log 4", 0.602], ["log 8", 0.903]))),
        q("e0244426-f13f-4475-a9fa-32198825fe25", { trap: "x = 2 fails: log₂(x − 3) is not defined there." }, after(plan("x - 1 and (x - 3) squared meet at x = 2 and x = 5; only x = 5 is allowed.", (x) => x - 1, { from: 0, to: 7, low: 0, high: 8 }, { other: (x) => (x - 3) ** 2, dots: [[5, 4, "x = 5"]] }))),
        q("c9bc689a-de81-4760-bd6a-f935b88e8e18", { trap: "10 is the least value inside. Its log is 1." }, after(plan("x squared + 2x + 11 is least, 10, at x = -1.", (x) => x * x + 2 * x + 11, { from: -5, to: 3, low: 0, high: 30 }, { dots: [[-1, 10, "10"]] }))),
      ],
      exam: [
        q("bef7e30a-fee3-4616-b9c9-f3aef5205905", { trap: "(log x)² > 1 has two sides: log x > 1 or log x < −1.", faster: "x = 1 gives 1 > 7, false. Only the third option leaves out 1." }, after(plan("The square of log base 7 of x is above 1 outside 1/7 to 7.", (x) => lg(7)(x) ** 2, { from: 0.05, to: 14, low: 0, high: 3 }, { level: [1], dots: [[7, 1, "7"]] }))),
        q("c9b5f5b2-0569-4245-b76a-9ff79642aba3", { trap: "Digits = whole part of the log, plus 1." }),
        q("8002f7a6-0f96-4a53-912e-25772003671b", { faster: r`$k = 2 - (t + \frac1t)$ with $t = \log_y x \ge 1$, so $k \le 0$.` }, after(plan("2 - (t + 1/t) is never above 0 for t from 1.", (t) => 2 - t - 1 / t, { from: 1, to: 5, low: -4, high: 1 }, { dots: [[1, 0, "t = 1"]] }))),
        challenge("977040d6-bbdc-4259-a66d-a1272eea98a4", { trap: "Keep the half: a²ˣ = log_b a, so 2x, not x, is log_a (log_b a)." }),
      ],
      close: [
        wrong("Keeping a bad root", r`$\log_4(x-1) = \log_2(x-3)$ has x = 2 and 5`, "x = 2 makes x − 3 negative. Only 5 is a root.", numberLine(0, 7, [2, "no"], [5, "yes"])),
        recap("Remove logs, then test the roots.", "t = aˣ must be positive.", "Least log: least argument first.", "Digits of N: whole part of log N, plus 1."),
        ...homework("d42ad0e1-e69c-4255-8cf6-29942a49c980", "1ab46ae6-25ad-465c-a0d0-91baebcb0356", "480cc697-4879-4634-90b6-26dc6c911b35", "daa2c4d7-b102-493b-9ad8-cff503d48332", "7e43272f-146e-4444-8a84-b600f511dcec"),
      ],
    },
  ],
);
