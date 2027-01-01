import { figure, line, numbers, poly, words, numberLine, circle } from "../figures";
import { withAnswer as after } from "../pictures";
import type { LessonPicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const cell = (x: number, y: number, w: number, h: number, look: object = {}): Shape => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], look);

/** A truth table. `rows` are strings of T and F, one letter a column; `paint` is the column to shade, `rows` come in one by one. */
function truth(heads: string[], rows: string[], paint: number[] = []): LessonPicture {
  const wide = Math.min(140, 552 / heads.length);
  const left = (560 - wide * heads.length) / 2;
  return figure(
    `A truth table with columns ${heads.join(", ")}. Rows: ${rows.map((x) => x.split("").join(" ")).join("; ")}.`,
    46 + rows.length * 36,
    heads.map((h, i) => words(left + wide * (i + 0.5), 20, h, { bold: true })),
    line([left, 40], [left + wide * heads.length, 40]),
    rows.flatMap((row, j) =>
      row.split("").flatMap((v, i) => [
        ...(paint.includes(i) ? [cell(left + wide * i + 4, 44 + j * 36, wide - 8, 32, { fill: v === "T" ? 0 : 1, step: j + 1 })] : []),
        words(left + wide * (i + 0.5), 60 + j * 36, v, paint.includes(i) ? { step: j + 1, bold: true } : {}),
      ]),
    ),
  );
}

/** Each letter with its value in a box; they open one by one, in the order given. */
function values(...list: [name: string, value: "T" | "F", why?: string][]): LessonPicture {
  const wide = 552 / list.length;
  return figure(
    `Values: ${list.map(([n, v, why]) => `${n} is ${v}${why ? ` (${why})` : ""}`).join(", ")}.`,
    130,
    list.flatMap(([name, v, why], i) => {
      const x = 4 + wide * (i + 0.5);
      return [
        words(x, 16, name, { bold: true }),
        cell(x - 32, 34, 64, 52, { fill: v === "T" ? 0 : 1, step: i + 1 }),
        words(x, 60, v, { bold: true, step: i + 1 }),
        ...(why ? [words(x, 112, why, { step: i + 1 })] : []),
      ];
    }),
  );
}

/** Lines of working, one under the other, with an arrow down from each to the next. */
function flow(...steps: string[]): LessonPicture {
  return figure(
    `Steps in order: ${steps.join("; then ")}.`,
    steps.length * 70 - 22,
    steps.flatMap((t, i) => {
      const y = i * 70;
      return [
        cell(20, y + 2, 520, 44, { fill: i % 2, step: i + 1 }),
        words(280, y + 24, t, { step: i + 1 }),
        ...(i ? [line([280, y - 22], [280, y], { step: i + 1 }), poly([[273, y - 8], [280, y + 2], [287, y - 8]], { step: i + 1 })] : []),
      ];
    }),
  );
}

/** The four relatives of an if-then at the corners; `hot` is the one the question is about (0 to 3). */
function relatives(tags: [string, string, string, string] = ["p → q", "q → p", "~p → ~q", "~q → ~p"], hot?: number): LessonPicture {
  const at: [number, number][] = [[100, 40], [460, 40], [100, 210], [460, 210]];
  return figure(
    `Four statements at the corners of a square: ${tags.join(", ")}. The diagonals join the pairs with the same truth value.`,
    252,
    line([190, 40], [370, 40], { dashed: true, step: 1 }),
    words(280, 20, "swap", { step: 1 }),
    line([100, 66], [100, 184], { dashed: true, step: 2 }),
    words(110, 125, "deny", { side: "start", step: 2 }),
    line([190, 60], [370, 190], { ink: 0, step: 3 }),
    line([190, 190], [370, 60], { ink: 1, step: 3 }),
    words(280, 226, "cross: equal", { bold: true, step: 3 }),
    at.flatMap(([x, y], i) => [cell(x - 88, y - 24, 176, 48, hot === i ? { fill: 0 } : {}), words(x, y, tags[i], { bold: true })]),
  );
}

/** A switching circuit: a name, switches in a row (`and`), or branches one under another (`or`). */
type Net = string | { and: Net[] } | { or: Net[] };
const and = (...list: Net[]): Net => ({ and: list });
const or = (...list: Net[]): Net => ({ or: list });
const size = (n: Net): [number, number] => {
  if (typeof n === "string") return [96, 64];
  const parts = ("and" in n ? n.and : n.or).map(size);
  return "and" in n
    ? [parts.reduce((s, p) => s + p[0], 0), Math.max(...parts.map((p) => p[1]))]
    : [Math.max(...parts.map((p) => p[0])) + 48, parts.reduce((s, p) => s + p[1], 0)];
};
function draw(n: Net, x: number, y: number, w: number, step?: number): Shape[] {
  const look = step ? { step } : {};
  if (typeof n === "string") {
    const m = x + w / 2;
    return [line([x, y], [m - 22, y], look), line([m + 22, y], [x + w, y], look), line([m - 22, y], [m + 18, y - 18], { ink: 0, ...look }),
      circle(m - 22, y, 4, look), circle(m + 22, y, 4, look), words(m, y + 20, n, { bold: true, ...look })];
  }
  if ("and" in n) {
    const spare = (w - size(n)[0]) / n.and.length;
    let at = x;
    return n.and.flatMap((part) => {
      const wide = size(part)[0] + spare;
      const shapes = draw(part, at, y, wide, step);
      at += wide;
      return shapes;
    });
  }
  let down = y;
  const ys: number[] = [];
  const out = n.or.flatMap((part) => {
    ys.push(down);
    const shapes = [line([x, down], [x + 24, down], look), ...draw(part, x + 24, down, w - 48, step), line([x + w - 24, down], [x + w, down], look)];
    down += size(part)[1];
    return shapes;
  });
  return [...out, line([x, y], [x, ys[ys.length - 1]], look), line([x + w, y], [x + w, ys[ys.length - 1]], look)];
}
function circuit(says: string, ...nets: [Net, string?][]): LessonPicture {
  let top = 0;
  const shapes = nets.flatMap(([net, name], i) => {
    const [w, h] = size(net);
    const y = top + (name ? 54 : 26);
    const step = i ? i + 1 : undefined;
    top = y + h;
    const x = (560 - w) / 2;
    return [
      ...(name ? [words(280, y - 38, name, { bold: true, ...(step && { step }) })] : []),
      line([x - 30, y], [x, y], step ? { step } : {}),
      ...draw(net, x, y, w, step),
      line([x + w, y], [x + w + 30, y], step ? { step } : {}),
    ];
  });
  return figure(says, top, shapes);
}

/** MHT-CET Maths, Mathematical Logic. From /notes and the past questions. */
export const CET_MATHS_MATHEMATICAL_LOGIC = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Mathematical Logic", slug: "cet-maths-mathematical-logic" },
  [
    {
      title: "Finding truth values",
      goal: "Find the truth value of any compound statement, and work back from a false one.",
      recall: [
        ask("Statement or not?", r`“Close the door.” “$x + 2 = 5$.” “$2 + 2 = 5$.” Which is a statement?`, "Only 2 + 2 = 5. It is false, but it is still a statement."),
        ask("And, or", r`p is true, q is false. What are $p \wedge q$ and $p \vee q$?`, r`$p \wedge q$ is F. $p \vee q$ is T.`, undefined, after(values(["p", "T"], ["q", "F"], ["p ∧ q", "F"], ["p ∨ q", "T"]))),
      ],
      basic: [
        ask("Two false parts", "“If 3 + 2 = 7, then the earth is flat.” True or false?", "True. The front is false, so nothing was broken.", undefined, after(truth(["p", "q", "p → q"], ["TTT", "TFF", "FTT", "FFT"], [2]))),
        idea("When each one is true", undefined, [r`$\wedge$: only when both are true.`, r`$\vee$: false only when both are false.`, r`$\to$: false only for T then F.`, r`$\leftrightarrow$: true when the two match.`], truth(["p", "q", "∧", "∨", "→", "↔"], ["TTTTTT", "TFFTFF", "FTFTTF", "FFFFTT"], [4])),
        q("cd2713b5-8714-407b-b0c3-e0fb976651f6", after(values(["p → ~q", "T"], ["~(p → ~q)", "F"], ["~r ∧ s", "T"], ["p ∧ ~q", "T"], ["T → T", "T"])), { trap: "In MHT-CET practice, 35 in 100 chose T, T: they left out the ~ outside the first bracket." }),
        q("14597045-1163-4665-b312-ce8602ca064f", after(values(["(A) F → F", "T"], ["(B) T → F", "F"], ["(C) F → T", "T"])), { faster: "(A) starts false: true. (B) is T then F: false. So (C) starts false: true. No need to add anything." }),
        q("02ca7ade-0024-4cca-88ab-3c38bc4b9f0f", after(values(["I: T → F", "F"], ["II", "T"], ["III", "T"], ["IV", "T"])), { trap: "In MHT-CET practice, 57 in 100 chose “I and IV”. IV is true: every real number is also a complex number." }),
      ],
      build: [
        ask("All, or at least one", r`$A = \{1, 2, 3, 4, 5\}$. True or false: $\forall x \in A,\ x + 3 \ge 5$. $\ \exists x \in A,\ x + 3 = 8$.`, "First is F: x = 1 fails. Second is T: x = 5 works.", "For all: one failure makes it false. There exists: one success makes it true.", after(numbers(["1", "2", "3", "4", "5"], (v) => v === "1" || v === "5"))),
        idea("The one false arrow", r`X \to Y = F \iff X = T,\ Y = F`, ["A false arrow fixes both sides.", r`A true $\wedge$ fixes every part as T.`, r`A false $\vee$ fixes every part as F.`, "A true arrow fixes nothing."], flow("X → Y is false", "front X is true", "end Y is false")),
        q("c98134d5-4bce-4b1d-9a06-9d241691cbfc", after(values(["p", "T", "front is true"], ["q", "F", "~p ∨ q false"])), { faster: "A false arrow has a true front, so p = T. Then ~p is F and q must be F." }),
        q("14da8968-fdac-4862-8543-34d6f4996413", after(values(["p", "T"], ["q", "T"], ["r", "F"], ["s", "T"])), { trap: "~s is false here, so s is TRUE. Writing s = F gives the wrong option." }),
        q("0360dcc4-a1a9-42ce-a7ff-eb7838195087", after(values(["r", "F", "~r true"], ["q", "F", "q → r true"], ["p", "T", "p ∨ q true"])), { faster: "~r must be true, so r = F. p ∨ q must be true too: only T, F, F is left." }),
      ],
      exam: [
        idea("Which clue first?", undefined, ["First the clue that fixes the most letters.", r`Start: false arrow, true $\wedge$, false $\vee$.`, r`Then $\leftrightarrow$: same or different.`, "Then test the options. The question may not ask for p, q, r."], flow("false →  or  true ∧  or  false ∨", "then ↔ : same or different", "then test each option")),
        q("c3a7046f-e702-4e18-b352-c201526d9e24", after(values(["p", "T"], ["q", "F"], ["r", "T"], ["(p↔q)∧r", "F"], ["~p→~q", "T"])), { trap: "~p is false, so ~p → ~q is true. Do not copy the F from the given arrow." }),
        q("eb442950-c192-42c1-bd5c-2d25b658ad4e", after(values(["p → q", "F", "A"], ["p → r", "F", "B"], ["~q → p", "T", "C"], ["~p ∧ r", "F", "D"])), { trap: "It asks which is NOT true. Three options are correct facts about p, q, r." }),
        challenge("f7e23596-5d60-4a36-87b7-76bb3e663b3e", after(values(["p", "F", "AB ≠ BA"], ["q", "T", "5 ≤ 5"], ["r", "F", "sum 255"], ["s", "T", "⁸C₄ = 70"])), { trap: r`The sum starts at ${"${}^{8}C_1$"}, so it is $2^8 - 1 = 255$, not 256.` }),
      ],
      close: [
        wrong("Judging by sense", "Both parts are nonsense, so the if-then is false.", "Only a true front with a false end makes it false.", values(["3 + 2 = 7", "F"], ["earth is flat", "F"], ["if-then", "T"])),
        recap(r`$\to$ is false only for T then F.`, "Start with the clue that fixes most.", "Mathematical facts: write T or F beside each first.", r`$\forall$: one failure is enough. $\exists$: one success.`),
        ...homework("3dd4d3f9-a1ed-4677-9b6b-3a4e1ba5f00c", "b49525b9-549f-4bc9-9e5b-a90eaffc1675", "15dbc993-cb29-4437-a484-f2ff35967302", "00b2a6f3-2fb7-42f2-b56e-7714beac3769", "201cc81a-84a7-433a-adfd-7b9e53619d5f", "d654a684-639c-4cf6-981b-456e0c1ada94"),
      ],
    },
    {
      title: "Negation and the three forms",
      goal: "Negate any statement, and tell converse, inverse and contrapositive apart.",
      recall: [
        ask("The false row", r`When is $p \to q$ false?`, "Only when p is true and q is false.", undefined, after(truth(["p", "q", "p → q"], ["TTT", "TFF", "FTT", "FFT"], [2]))),
        ask("Not at least", r`What is the negation of $x \ge 5$?`, r`$x < 5$. The number 5 goes to the other side.`, undefined, after(numbers(["3", "4", "5", "6", "7"], (v) => Number(v) < 5))),
      ],
      basic: [
        ask("Say it is false", "“I play cricket and football.” Say the negation.", "I do not play cricket OR I do not play football.", "Failing even one of the two is enough.", after(truth(["p", "q", "~(p∧q)", "~p∨~q"], ["TTFF", "TFTT", "FTTT", "FFTT"], [2, 3]))),
        idea("Three negations", r`\sim(p \to q) \equiv p \wedge \sim q`, [r`$\sim(p \wedge q) \equiv\ \sim p \vee \sim q$`, r`$\sim(p \vee q) \equiv\ \sim p \wedge \sim q$`, "For an arrow: keep the front, deny the end.", "The negation of an arrow has no arrow."], truth(["p", "q", "p → q", "p ∧ ~q"], ["TTTF", "TFFT", "FTTF", "FFTF"], [2, 3])),
        q("e3613ab7-eb0b-4708-b7c7-eab86afeaaab", after(flow("p: greater than 4 and less than 5", "q: a multiple of 3", "negation: p and not q")), { faster: "Keep the front as it is and deny only the end. Only one option does that." }),
        q("2e02d71f-ca07-43b9-961c-b5dda7cb14ff", after(flow("keep the front: p ∧ ~q", "deny the end: ~(~p ∨ r) = p ∧ ~r", "together: p ∧ ~q ∧ ~r")), { trap: "In MHT-CET practice, 39 in 100 chose (~p ∨ q) ∨ (p ∧ ~r): they negated the front too." }),
        q("72eb90f4-4565-409e-aec9-bd36ce0a8118", after(flow("there is a rational x  →  every rational x", "x > 0  →  x ≤ 0", "x is still a rational number in S")), { trap: "One option flips only the sign and keeps “there is”. The first words must change too." }),
      ],
      build: [
        idea("Negating if and only if", r`\sim(p \leftrightarrow q) \equiv p \leftrightarrow\ \sim q`, ["It means the two do NOT match.", r`In words: $(p \wedge \sim q) \vee (q \wedge \sim p)$.`, r`$\sim p \leftrightarrow \sim q$ is NOT the negation.`], truth(["p", "q", "p ↔ q", "p ↔ ~q"], ["TTTF", "TFFT", "FTFT", "FFTF"], [2, 3])),
        q("f750fd10-c12d-4cdd-8e59-19fe9596c485", after(truth(["made", "in time", "negation"], ["TTF", "TFT", "FTT", "FFF"], [2])), { trap: "One option ends “made and finished in time”. That is both true, which is not a mismatch." }),
        idea("Three relatives of p → q", undefined, [r`Converse $q \to p$: swap.`, r`Inverse $\sim p \to \sim q$: deny.`, r`Contrapositive $\sim q \to \sim p$: both.`, "Only the contrapositive is equal to p → q."], relatives()),
        q("d49c3c23-1532-447f-836f-769613b0514d", after(relatives(["p → q", "q → p", "~p → ~q", "~q → ~p"], 2)), { trap: "“If the pressure does not decrease, …” swaps as well: that is the contrapositive." }),
        q("f19f90f5-c0be-4c7f-b646-60b540f16001", after(relatives(["(i)", "(iv)", "(ii)", "(iii)"])), { trap: "In MHT-CET practice, 46 in 100 paired (i) with (iv). Those are converses, not equivalent." }),
      ],
      exam: [
        idea("Other words for p → q", r`p \to q \;\equiv\; \sim p \vee q`, ["“p only if q”", "“q is necessary for p”", "“p is sufficient for q”", "“either not p, or q”"], flow("sufficient: the front p", "p → q", "necessary: the end q")),
        q("01f9b38c-5793-4426-9a75-8ca6f616ef7a", after(relatives(["p → q", "q → p", "~p → ~q", "~q → ~p"], 0)), { trap: "“p only if q” is p → q. Do not read it as q → p." }),
        q("62d77051-580a-4d2f-82ee-347b841e8ca1", after(flow("contrapositive ≡ the statement itself", "negate (p ∨ q) → r", "answer: (p ∨ q) ∧ ~r")), { faster: "The contrapositive equals the original, so just negate (p ∨ q) → r." }),
        challenge("5f557ea3-90a6-4b64-aead-b3ae04be49d9", after(relatives(["p → s", "s → p", "~p → ~s", "~s → ~p"], 2)), { faster: "Inverse ≡ converse. With s = q → r, write (q → r) → p at once." }),
      ],
      close: [
        wrong("Negating an arrow", r`$\sim(p \to q) \equiv\ \sim p \to \sim q$`, r`That is the inverse. $\sim(p \to q) \equiv p \wedge \sim q$.`, truth(["p", "q", "~(p→q)", "~p→~q"], ["TTFT", "TFTT", "FTFF", "FFFT"], [2, 3])),
        recap("Negate: ∧ and ∨ change places.", "Arrow: keep the front, deny the end.", "Converse swaps. Inverse denies. Contrapositive does both.", "Quantifiers swap, and the inside is denied."),
        ...homework("2e5f0d92-25d0-4dcd-93b6-afdc3d491a27", "2ec138f6-91ff-4e26-a73e-be9ca8965864", "9c58d9ae-cb87-43ef-8bb6-643e6972822c", "0de4d810-f563-4ad7-9e3e-2736460023b2", "7380c55d-886f-4ac8-8d66-e323981d5bf8", "920c05ef-19b7-4597-b7c8-bb53786973dd"),
      ],
    },
    {
      title: "Laws, duals and circuits",
      goal: "Simplify a pattern, name a tautology, write a dual and read a switching circuit.",
      recall: [
        ask("Always or never", r`What are $p \vee \sim p$ and $p \wedge \sim p$?`, "Always T, and always F.", undefined, after(truth(["p", "~p", "p∨~p", "p∧~p"], ["TFTF", "FTTF"], [2, 3]))),
        ask("Lose the arrow", r`Write $p \to q$ without an arrow.`, r`$\sim p \vee q$`),
      ],
      basic: [
        ask("Does q matter?", r`What is $p \vee (p \wedge q)$?`, "Just p. This is the absorption law.", undefined, after(truth(["p", "q", "p∧q", "p∨(p∧q)"], ["TTTT", "TFFT", "FTFF", "FFFF"], [0, 3]))),
        idea("How to simplify", r`p \vee (p \wedge q) \equiv p, \quad p \wedge (p \vee q) \equiv p`, ["Remove arrows first.", "Push ~ inside with De Morgan.", "Take the common letter out.", r`$X \vee \sim X = T$, and $X \wedge \sim X = F$.`], flow("remove → and ↔", "push ~ inside", "take out the common part")),
        q("5b91c603-846b-487a-924b-caacbcb9b179", after(flow("~p ∨ ~(p ∧ ~q)", "~p ∨ ~p ∨ q", "~p ∨ q")), { faster: "p = F, q = F gives T. p = T, q = F gives F. Only (~p) ∨ q does both." }),
        q("ba2d704c-14df-4f33-a83e-94f5e9d8c88f", after(flow("~r ∧ ~q = ~(q ∨ r)", "p ∧ [ X ∨ ~X ],  X = q ∨ r", "p ∧ T = p")), { trap: "47 in 100 chose p ∨ r in MHT-CET practice. q and r both go out completely." }),
        q("24bad097-62f6-4ec3-88ae-cff864b08742", after(flow("~(~p ∨ q) = p ∧ ~q", "p ∧ (~q ∨ r)", "with ~q ∧ r:  p ∧ ~q ∧ r")), { faster: "Put p = F, q = F, r = T: the statement is F. Only one option is F there." }),
      ],
      build: [
        idea("Three names and the dual", undefined, ["Tautology: T in every row. Contradiction: F in every row.", "Contingency: some T, some F.", "Dual: swap ∧ and ∨, swap T and F.", "A dual never touches ~. Remove arrows first."], truth(["p", "p∨~p", "p∧~p", "p→~p"], ["TTFF", "FTFT"], [1, 2, 3])),
        q("4da0c65b-9b23-427f-bf20-e01d9cd2d0b0", after(truth(["p", "q", "A", "B", "C", "D"], ["TTTTFF", "TFTTFF", "FTTTFF", "FFTTFF"], [2, 3, 4, 5])), { faster: "C is (p ∨ q) ∧ ~p ∧ ~q, never true. A is always true. One option fits." }),
        q("3a30de98-f0f7-4beb-a6a3-62bbbb1a2edb", after(flow("~p → ~(~p → q)", "p ∨ (~p ∧ ~q)", "dual: p ∧ (~p ∨ ~q)")), { trap: "The dual changes only ∨ and ∧. If you negate the letters too, you get the negation." }),
      ],
      exam: [
        idea("Switches", undefined, ["p: switch S₁ is closed. S₁′ means ~p.", "In a row (series): and.", "One under another (parallel): or.", "Lamp glows means the statement is true."], circuit("Top: two switches in series. Below: two switches in parallel.", [and("S₁", "S₂"), "series: p ∧ q"], [or("S₁", "S₂"), "parallel: p ∨ q"])),
        q("46a47c63-3fbb-4a34-ac9f-8e834d312594", after(circuit("S1 and S2 in one branch, S1 dash and S2 dash in the other.", [or(and("S₁", "S₂"), and("S₁′", "S₂′"))])), { faster: "Try the cases: both ON lights it, both OFF lights it, one ON does not." }),
        q("ca818506-f982-4cce-a97a-55865e068ae5", after(circuit("The simplified circuit: S1 in series with S2 and S3 in parallel.", [and("S₁", or("S₂", "S₃")), "after simplifying"])), { faster: "The lower branch works only when the upper one already works. Drop it." }),
        q("1b8ded86-7257-4d67-878f-d609e241c392", after(circuit("The simplified circuit: S2 and S3 in parallel.", [or("S₂", "S₃"), "after simplifying"])), { trap: "Do not count the switches you see. S₂ and S₂′ can still cancel after factoring." }),
        challenge("6d3e5d0f-912a-4c0f-9d9b-68141db11423", after(truth(["p", "q", "r", "left II", "right II"], ["FFFFT"], [3, 4])), { faster: "p = q = r = F breaks II. p = F, q = T, r = F breaks III. One option is left." }),
      ],
      close: [
        wrong("Dual or negation?", r`Dual of $p \wedge \sim q$ is $\sim p \vee q$.`, r`Dual is $p \vee \sim q$. $\sim p \vee q$ is the negation.`, circuit("Two circuits: S1 with S2 dash in series, and the dual, in parallel.", [and("S₁", "S₂′"), "p ∧ ~q"], [or("S₁", "S₂′"), "dual: p ∨ ~q"])),
        recap("No arrows first, then De Morgan.", "A letter that survives: contingency.", "Dual: swap ∧ and ∨, leave ~ alone.", "Circuit: write it, simplify, then draw."),
        ...homework("7743d491-33a1-42ba-abec-ebfee901d667", "2f202c84-4e9c-413b-8461-29c5126291ba", "9f33b6b9-c863-4865-9e19-b2e1dbcdd3e9", "744a4389-dca2-4a06-865e-c76d2bc7964f", "cb34b79d-2b04-425b-8df1-79da8adeda9c", "39a4905c-965a-41ac-b543-9313fbb3388c"),
      ],
    },
  ],
);
