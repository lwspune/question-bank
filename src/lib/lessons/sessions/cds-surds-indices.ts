import { nest, numberLine, numbers, squareCut, squares, tree } from "../figures";
import { equalParts, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** The same letter written n times, the first few marked. */
const times = (what: string, n: number, mark = 0) => numbers(Array.from({ length: n }, () => what), (_, i) => i < mark);
/** One number raised to each power along the top. */
const toThe = (base: string, tops: string[], values: string[], mark: number) =>
  squares({ across: tops, down: [`${base} to the`], inside: (a) => values[a], shade: (a) => a === mark });
/** Two brackets multiplied out, piece by piece. */
const product = (across: [string, string], down: [string, string], cells: [[string, string], [string, string]]) =>
  squares({ across, down, inside: (a, d) => cells[d][a], shade: (a, d) => a !== d });
/** Terms in boxes, the two that stay after cancelling marked. */
const ends = (list: string[]) => numbers(list, (_, i) => i === 0 || i === list.length - 1);

/** CDS Surds, Indices and Simplification. From /notes/cds-maths/surds-indices and the past questions. */
export const CDS_SURDS_INDICES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Surds, Indices and Simplification", slug: "cds-surds-indices" },
  [
    {
      title: "Fractions, decimals and long fractions",
      goal: "Turn repeating decimals into fractions and work out fractions inside fractions.",
      recall: [
        ask("Which is bigger?", r`$\frac45$ or $\frac78$?`, r`$\frac78$, because $4 \times 8 = 32$ is less than $7 \times 5 = 35$.`, undefined, after(numberLine(0.75, 0.9, [0.8, "4/5"], [0.875, "7/8"]))),
        ask("Part of the rest", "A class has 80. A quarter are away. Half of those present passed. How many passed?", "60 are present, so 30 passed.", undefined, after(equalParts(["all", 4, "20"], ["present", 3, "20"]))),
      ],
      basic: [
        ask("It never ends", r`What fraction is $0.7777\ldots$?`, r`$\frac79$. Ten times it minus it is 7.`, undefined, after(times("7", 6, 1))),
        idea("Repeating decimals", r`0.\overline{ab} = \frac{ab}{99} \qquad 0.a\overline{b} = \frac{ab - a}{90}`, ["One 9 for each repeating digit.", "One 0 for each digit that does not repeat.", "Top: all the digits minus the ones that do not repeat."], squares({ across: ["first", "second"], down: ["value"], inside: (a) => (a ? "48/90" : "53/99"), shade: (a) => a === 1 })),
        q("8acb2f68-d967-46f4-9b01-97ceed904de1", after(numberLine(0.6, 0.85, [28 / 45, "Q"], [5 / 6, "P"])), { trap: "0.62 with a bar on the 2 is 56/90, not 62/99.", faster: r`$\frac{75 - 56}{90}$.` }),
        q("98e63d62-eefb-4112-96d4-bdcd934b7994", after(numberLine(0.5, 0.8, [17 / 30, "Q"], [11 / 15, "P"])), { trap: "Do not subtract 0.73 and 0.56 as they stand. The 3 and 6 go on for ever." }),
        q("395c081b-3d04-47b0-a772-74dc2c4b1c9f", { trap: "0.53 bar repeats both digits (53/99). 0.53 with a bar on 3 repeats only the 3 (48/90).", faster: "Add the first digits: 0.5353... + 0.5333... = 1.0686..." }),
        q("be74a02e-7a90-40da-9c71-2b56180fc180", after(numberLine(0.075, 0.115, [0.09, "0.09"], [0.1, "0.1"])), { faster: r`$0.0\overline{9}$ is exactly $0.1$. Then $0.7 + 4.3 - 5 = 0$.` }),
      ],
      build: [
        ask("One inside another", r`$1 + \frac{1}{1 + \frac12}$?`, r`$1 + \frac23 = \frac53$.`, "Work out the bottom first.", after(nest("1 + 1/2 = 3/2", "1 ÷ 3/2 = 2/3", "1 + 2/3 = 5/3"))),
        idea("Long fractions", undefined, ["Going forward: start at the bottom and climb.", "Going backwards: take the whole number out, turn over the rest, repeat.", r`A fraction below 1 first turns over: $\frac{16}{23}$ becomes $\frac{23}{16}$.`], nest("inside first", "then the next", "the top line last")),
        q("355c4afa-74ef-44d6-8405-80f643e87b10", after(nest("2 + 1/3 = 7/3", "1 + 3/7 = 10/7", "x = 2 − 7/10")), { trap: "7/10 is the value of the fraction, not of x. x is 2 minus it." }),
        q("69f8eff0-3ffd-4003-8ef8-f91f82d6fce0", after(nest("36/11 = 3 + 3/11", "11/3 = 3 + 2/3", "3/2 = 1 + 1/2")), { faster: "Take out whole numbers: 3, then 3, then 1, then 2." }),
      ],
      exam: [
        q("c97f0b5f-7d59-4395-8a50-d57ba88d9578", after(nest("972/421 = 2 + 130/421", "421/130 = 3 + 31/130", "130/31 = 4 + 6/31", "31/6 = 5 + 1/6, then 6")), { trap: "Turn 421/972 over first. Its whole part is 2, not 0." }),
        q("3fa0656d-7aed-4897-a2f8-6462cd26d7c4", after(numberLine(0.6, 0.95, [0.667, "2/3"], [0.833, "5/6"])), { trap: "Adding 3 moves every fraction up. The one nearest to 1 moves least.", faster: "5/6 is closest to 1, so it has the least room to move." }),
        q("7ffb966a-65a6-44bc-a1c0-76721321e085", { faster: "Put the options in. Only x = 2 makes 5 − x = 3, and every layer divides." }),
        challenge("18f46fda-6e07-4dc5-8540-a8cd95419376", { faster: "Turn it over: 60/17 = 3 + 9/17. Keep taking out whole numbers: 3, 1, 1, 8." }),
      ],
      close: [
        wrong("Where does the bar start?", r`$0.5\overline{3} = \frac{53}{99}$`, r`Only the 3 repeats: $\frac{53 - 5}{90} = \frac{48}{90}$.`, squares({ across: ["wrong", "right"], down: ["0.5333..."], inside: (a) => (a ? "48/90" : "53/99"), shade: (a) => a === 1 })),
        recap("Repeating part gives 9s. The rest gives 0s.", "Long fraction: bottom up.", "Backwards: whole number, turn over, again.", "Fraction of the rest, not of the whole."),
        ...homework("02b17d9f-b91f-4f1e-ba0a-2d46be73e541", "28b1b63b-d745-43c0-8669-4b2e9b31d8a3", "de515b09-052d-47a4-a120-b5a6a288ac2d", "496bbb86-8db8-4fd3-81b2-0e866da94169"),
      ],
    },
    {
      title: "Laws of indices and big powers",
      goal: "Use the index laws and compare huge powers without working them out.",
      recall: [
        ask("Count the 2s", r`$2^3 \times 2^4$. How many 2s?`, r`Seven, so $2^7$.`, undefined, after(times("2", 7, 3))),
        ask("Power of a power", r`$(a^2)^3$?`, r`$a^6$.`, undefined, after(times("a", 6, 2))),
      ],
      basic: [
        ask("Which is larger?", r`$2^{30}$ or $3^{20}$?`, r`$2^{30} = 8^{10}$ and $3^{20} = 9^{10}$, so $3^{20}$.`, undefined, after(squares({ across: ["2³⁰", "3²⁰"], down: ["is"], inside: (a) => (a ? "9¹⁰" : "8¹⁰"), shade: (a) => a === 1 }))),
        idea("The laws", r`a^m a^n = a^{m+n} \quad \frac{a^m}{a^n} = a^{m-n} \quad (a^m)^n = a^{mn}`, [r`$a^0 = 1$ and $a^{-n} = \frac{1}{a^n}$.`, r`$\sqrt[n]{a} = a^{1/n}$.`, "To compare, give both the same power or the same base."], times("a", 6, 2)),
        q("2f341a89-2388-4372-9101-4ca88673faa7", { faster: r`$5^{x-1}(25 - 1) = 600$, so $5^{x-1} = 25$.`, trap: "x is 3, but the question asks for 10 to the 2x, not x." }),
        q("37a9178d-6cad-4f1a-997f-40d5c728d761", after(nest("√x = x^1/2", "x√x = x^3/2, its root x^3/4", "x · x^3/4 = x^7/4", "14th root: x^1/8")), { trap: "Work from the inside out. Do not add all the powers in one go." }),
        q("0c6ebc83-fc8f-4144-b148-a63513f9a714", after(numberLine(1.3, 1.5, [1.348, "z"], [1.414, "x"], [1.442, "y"])), { faster: r`Sixth powers: $x^6 = 8$, $y^6 = 9$, $z^6 = 6$.` }),
        q("197dcb5c-84b9-4475-8601-f1bb233883f2", { trap: "The biggest base does not win. 2 to the 2222 has far more digits than 22 to the 222." }),
      ],
      build: [
        ask("Add the fractions", r`$p + q + r = 0$. What is $p^3 + q^3 + r^3$?`, r`$3pqr$.`, undefined, after(equalParts(["p³+q³+r³", 3, "pqr"]))),
        idea("Cyclic powers", r`x^a \cdot x^b \cdot x^c = x^{a+b+c}`, ["Same base: add the three powers.", "The sum often turns into 0 or 3.", r`If $p + q + r = 0$ then $p^3 + q^3 + r^3 = 3pqr$.`], equalParts(["p³+q³+r³", 3, "pqr"])),
        q("3f04f847-8461-4e00-8efc-ae64af223603", after(toThe("z", ["1", "2", "3"], ["z", "z²", "z³"], 2)), { faster: r`Try $p = 1, q = 1, r = -2$: powers are $-\frac12, -\frac12, 4$, total 3.` }),
        q("4fa06fd1-e69d-4b95-81ca-5a1b6701c083", { faster: "Take a = b = c and x = y = z: every power is 0, so the value is 1." }),
        q("21aa8cfc-4cae-4598-87ac-4836352825f6", { faster: "Try x = 2, y = 3: 81 × 27 = 2187 and 64 × 64 = 4096. So x + y = 5." }),
      ],
      exam: [
        q("59f7ac2a-49f9-4cb2-bfa3-ddd84763865f", after(squares({ across: ["x^y", "y^x"], down: ["value"], inside: () => "16", shade: () => true })), { faster: "Try t = 2: x = 2 and y = 4. Now x^y = 16 = y^x." }),
        q("4e6da436-b43a-4cf2-b5b1-c1b8088fab37", { faster: r`Try $a = 2, b = 4$: the top is $\frac{1}{\sqrt2}\cdot 2$ and the bottom is $2^{1/2}$. Value 1.` }),
        q("ac74465f-b01f-4fe9-9a8c-a6c3456ddd55", { trap: "12 = 3 × 4, so the RECIPROCAL powers add: 1/z = 1/x + 1/y." }),
        challenge("317a9a16-ca07-4c7e-b56a-5560a850646d", { faster: "x = 1 works. With n = 2, test 4: 4² = 16 and √(4⁴) = 16. So 1 and n²." }),
      ],
      close: [
        wrong("Add the powers, not the bases", r`$2^3 \times 2^4 = 4^7$`, r`The base stays: $2^7$.`, times("2", 7, 3)),
        recap("Same base: add or subtract powers.", "To compare, make the powers or the bases equal.", r`$p + q + r = 0$ gives $p^3 + q^3 + r^3 = 3pqr$.`, "Try small numbers in a letter question."),
        ...homework("c72ff02d-afc1-48b1-b0d7-a883c6c89a35", "4e70d61f-87af-4e78-9c9c-8547034deb22", "1dd0dddf-6401-49e6-a8c4-d923f03e55d8", "3cd7b208-6f45-49ce-bb83-011baf7eb927"),
      ],
    },
    {
      title: "Surds: remove the root from the bottom",
      goal: "Rationalise, use a surd and its partner, and cancel long sums of surds.",
      recall: [
        ask("Partner", r`$(\sqrt5 + \sqrt3)(\sqrt5 - \sqrt3)$?`, "5 − 3 = 2.", undefined, after(product(["√5", "√3"], ["√5", "−√3"], [["5", "√15"], ["−√15", "−3"]]))),
        ask("Square it", r`$(7 + 3)(7 - 3)$, the quick way?`, "49 − 9 = 40.", undefined, after(squareCut(7, 3, "difference"))),
      ],
      basic: [
        ask("Turn it over", r`$x = 2 + \sqrt3$. What is $\frac1x$?`, r`$2 - \sqrt3$, because $x(2 - \sqrt3) = 4 - 3 = 1$.`, undefined, after(product(["2", "√3"], ["2", "−√3"], [["4", "2√3"], ["−2√3", "−3"]]))),
        idea("Rationalise", r`\frac{1}{\sqrt a - \sqrt b} = \frac{\sqrt a + \sqrt b}{a - b}`, ["Multiply top and bottom by the partner.", "The partner is the same two terms with the other sign.", "If x times y is 1, use x + y and xy."], product(["√a", "√b"], ["√a", "−√b"], [["a", "√ab"], ["−√ab", "−b"]])),
        q("b6b88f5c-4bd1-4035-9fd5-441c71783c77", after(numberLine(0, 8.5, [0.127, "4−√15"], [7.873, "4+√15"])), { trap: "Small minus large is negative. The wrong sign, 2√15, is offered too.", faster: r`$(4 - \sqrt{15}) - (4 + \sqrt{15}) = -2\sqrt{15}$.` }),
        q("e90f77dd-0d51-4eca-be29-e09af9b04583", { trap: "p and q multiply to 1, so p/q + q/p is p² + q², which is large.", faster: r`$p + q = 18$, so $p^2 + q^2 = 18^2 - 2$.` }),
        q("19c60d43-df5f-4adb-a3ce-f486ef7997bc", after(numberLine(0, 4.2, [0.268, "y"], [3.732, "x"])), { faster: r`$x - y = 2\sqrt3$, $x + y = 4$, $xy = 1$: $x^3 - y^3 = 2\sqrt3 (16 - 1)$.` }),
      ],
      build: [
        ask("A pair to use", r`$x + y = 22$ and $xy = 1$. What is $x^2 + y^2$?`, "22² − 2 = 482.", undefined, after(numberLine(0, 24, [0.05, "y"], [21.95, "x"]))),
        idea("Two numbers that multiply to 1", r`x^2 + y^2 = (x+y)^2 - 2 \qquad x - y = \sqrt{(x+y)^2 - 4}`, ["Work out x + y once.", "Then every other expression follows.", r`$x^2 - y^2 = (x-y)(x+y)$.`, "Use the plus root for x − y only when x is bigger."], squareCut(7, 3, "sum")),
        q("f8421cc9-f6f2-4a87-9b13-c86bd536a0a7", { faster: r`$x = 11 + 2\sqrt{30}$, $y = 11 - 2\sqrt{30}$: $x + y = 22$, $x - y = 4\sqrt{30}$.` }),
        q("ce654ef1-7fe4-476e-b171-904db9a99ecf", { trap: "x² + y² is 482 and xy is 1, so take 1 away once.", faster: "22² − 3xy = 484 − 3 = 481." }),
        q("43a99004-5a89-4ebe-a03a-074d608349e4", after(equalParts(["first pair", 2, "√6"], ["second pair", 2, "√6"])), { faster: r`Pair them: $(5 + 2\sqrt6 - 5)$ and $(5 - (\sqrt3 - \sqrt2)^2)$. Both are $2\sqrt6$.` }),
      ],
      exam: [
        idea("Long sums cancel", r`\frac{1}{\sqrt n + \sqrt{n+1}} = \sqrt{n+1} - \sqrt n`, ["Write every term this way.", "Neighbours cancel.", "Only the last root and the first root stay."], ends(["−√1", "√2", "−√2", "√3", "−√3", "√4"])),
        q("281fedae-ff27-4426-8d49-5084d3ceee0a", after(ends(["−1", "√2", "−√2", "…", "−√99", "√100"])), { faster: r`$\sqrt{100} - \sqrt1 = 9$.` }),
        q("a3121d22-8a97-4180-a81d-bb74714e78c2", { trap: "It starts at √9, not √10. Read the first term's two roots.", faster: r`$\sqrt{196} - \sqrt9$.` }),
        q("b99ca130-6320-4ea6-97e6-66854bdf8454", { faster: r`Last root minus first: $\sqrt{2021} - 1$.` }),
        q("6d53e0e5-68b3-47be-836c-947fc982d1fb", after(ends(["1/2", "−1/√5", "1/√5", "…", "−1/3"])), { trap: "These cancel as 1 ÷ root, not as roots.", faster: r`$\frac{1}{(n+1)\sqrt n + n\sqrt{n+1}} = \frac{1}{\sqrt n} - \frac{1}{\sqrt{n+1}}$.` }),
        challenge("e5a17cb4-ae80-4167-870d-d396c85a5ab3", { faster: r`$\frac{x}{2\sqrt2} = \frac{2\sqrt3}{\sqrt3 + \sqrt2}$, so fraction one is $\frac{3\sqrt3 + \sqrt2}{\sqrt3 - \sqrt2}$. Swap 2 and 3 for the next.` }),
      ],
      close: [
        wrong("Same sign as the bottom", r`Multiply $\frac{1}{3 - \sqrt2}$ by $3 - \sqrt2$`, r`Use $3 + \sqrt2$. Then the root goes.`, product(["3", "−√2"], ["3", "√2"], [["9", "−3√2"], ["3√2", "−2"]])),
        recap("Partner: same terms, other sign.", "If xy = 1, work from x + y.", "Long surd sums: only the ends stay.", "Check the sign of the answer."),
        ...homework("d51a38a6-559f-4f0a-9aa6-14d5be5e0f1d", "c28144d7-d136-42b8-b242-51de7a6d5a61", "b5eb3d75-9516-4ea2-bdc9-5d7237922a4f"),
      ],
    },
    {
      title: "The square root of a surd",
      goal: "Find the square root of a number like 15 − 4√14, and use it.",
      recall: [
        ask("Sum and product", "Two numbers add to 16 and multiply to 63. Which?", "9 and 7.", undefined, after(tree(63))),
        ask("Square", r`$(\sqrt8 - \sqrt7)^2$?`, r`$15 - 2\sqrt{56}$.`, undefined, after(product(["√8", "−√7"], ["√8", "−√7"], [["8", "−√56"], ["−√56", "7"]]))),
      ],
      basic: [
        ask("Go backwards", r`What squared gives $5 + 2\sqrt6$?`, r`$\sqrt3 + \sqrt2$, because $3 + 2 = 5$ and $3 \times 2 = 6$.`, undefined, after(product(["√3", "√2"], ["√3", "√2"], [["3", "√6"], ["√6", "2"]]))),
        idea("The method", r`\sqrt{a \pm 2\sqrt b} = \sqrt m \pm \sqrt n`, ["Make the middle number 2 times a root.", "Find m + n = a and mn = b.", "Put the bigger root first, so the answer is positive."], product(["√m", "√n"], ["√m", "√n"], [["m", "√mn"], ["√mn", "n"]])),
        q("7a1ff136-c414-4e46-8e33-c4691d73c4f9", { trap: "√x is √6 + √5 here. Do not add x and 1/x.", faster: r`$\sqrt x = \sqrt6 + \sqrt5$, and its reciprocal is $\sqrt6 - \sqrt5$.` }),
        q("088df040-f719-483a-97d2-2f61ef279a45", { trap: "4√14 = 2√56, so m and n are 8 and 7, not 14 and 1.", faster: r`$15 - 4\sqrt{14}$ is about 0.03, so its root is about 0.18. Only $2\sqrt2 - \sqrt7$ fits.` }),
        q("ec9c2d8d-30d3-423f-91ca-3f1b29105d82", { trap: "Do the first square root first: 25 − 18 = 7, so α is √7.", faster: r`$(\sqrt7 + 1)^2 = 8 + 2\sqrt7$.` }),
      ],
      build: [
        ask("Root it twice", r`$(2 + \sqrt3)^4$: what is its fourth root?`, r`$2 + \sqrt3$.`, undefined, after(nest("(2 + √3)² = 7 + 4√3", "(7 + 4√3)² = 97 + 56√3"))),
        idea("Then add the reciprocal", r`(2+\sqrt3)(2-\sqrt3) = 1`, ["First take the root of x.", r`If $p^2 - q = 1$, then $\frac{1}{p + \sqrt q} = p - \sqrt q$.`, "So the roots cancel in the sum."], numberLine(0, 4.2, [0.268, "2−√3"], [3.732, "2+√3"])),
        q("910fd330-4851-48b1-a207-4373721698b3", { trap: "a is already a square root. Do not use 7 + 4√3 as a.", faster: r`$a = 2 + \sqrt3$, so the sum is 4.` }),
        q("594d1e3b-225c-4dca-920e-af30b82601e8", after(nest("∜x = 2 + √3", "1/∜x = 2 − √3", "sum = 4")), { faster: r`$97 + 56\sqrt3 = (2+\sqrt3)^4$.` }),
      ],
      exam: [
        q("1191a127-88b6-459e-a6db-10ad12d43c39", { trap: "Keep each root positive: the root of 8 − 2√15 is √5 − √3, not √3 − √5.", faster: "About 1.73: √1.51 + √0.254 = 1.229 + 0.504." }),
        q("5ba19166-43d1-4bda-8c32-a3dc7fd54668", { trap: "Do not rationalise. The bottom is (2 + √3) − (√3 + 1) = 1." }),
        challenge("ebd66c33-fcfa-4ced-b5d1-25a4de931594", { faster: r`$x^2 + \frac{4}{x^2} = 12$, then $12^2 - 8$.` }),
      ],
      close: [
        wrong("The negative root", r`$\sqrt{9 - 4\sqrt5} = 2 - \sqrt5$`, r`$\sqrt5 - 2$. A square root is never negative.`, numberLine(-1, 1, [-0.236, "2−√5"], [0.236, "√5−2"])),
        recap("Make it a + 2√b.", "m + n = a, mn = b.", "Take the root before adding the reciprocal.", "The answer is positive."),
        ...homework("a6e9bf81-4e22-4dec-b539-0696573bf2b6", "674c929c-69b6-470d-929b-632279380e31"),
      ],
    },
    {
      title: "Equations with powers and surds",
      goal: "Solve for x when it sits in a power, under a root or in a chain that never ends.",
      recall: [
        ask("Quadratic", r`Solve $t^2 - \frac{26}{5}t + 1 = 0$. Hint: the two roots multiply to 1.`, "The roots are 5 and 1/5.", undefined, after(numberLine(0, 5.5, [0.2, "1/5"], [5, "5"]))),
        ask("A root of itself", r`$x = \sqrt{6 + x}$. Which x?`, "3, because 9 = 6 + 3.", undefined, after(numberLine(-3, 4, [-2, "−2 ✗"], [3, "3 ✓"]))),
      ],
      basic: [
        ask("Never ending", r`$\sqrt{2 + \sqrt{2 + \sqrt{2 + \ldots}}}$`, "2, because y² = 2 + y.", undefined, after(nest("√2 = 1.41", "√(2+1.41) = 1.85", "√(2+1.85) = 1.96", "→ 2"))),
        idea("Name the whole chain y", r`y = \sqrt{a + y} \;\Rightarrow\; y^2 - y - a = 0`, ["The chain inside is the whole again.", "Keep the positive root.", r`$y = \sqrt{a\,y}$ gives $y = a$.`], nest("the same chain", "under the same root", "so call it y")),
        q("852eb0f5-ab31-4749-81ed-416cdcde3f67", { trap: "x² = 4x gives x = 4, not 0.", faster: "In a chain of one number multiplied under roots, the value is that number." }),
        q("7610ba03-55a9-43f3-96b7-34c6e72e166c", { trap: "The 2 in front is outside the first root. Find the root, then add 2." }),
        q("874b877a-cbd6-4a50-997f-daa78a5a5201", after(numberLine(0, 6.5, [4.47, "2√5"], [5, "5"])), { faster: "The chain is 5, so x² = 25." }),
      ],
      build: [
        ask("Turn the power into t", r`$5^{1+x}$ with $t = 5^x$?`, "5t.", undefined, after(toThe("5", ["x − 1", "x", "x + 1"], ["t/5", "t", "5t"], 2))),
        idea("Exponential equation", r`t = a^x \;\Rightarrow\; a^{1+x} = at,\quad a^{1-x} = \frac{a}{t}`, ["Make a quadratic in t.", "A power is never negative. Drop t below 0.", r`Then $x = \log_a t$.`], toThe("5", ["x − 1", "x", "x + 1"], ["t/5", "t", "5t"], 1)),
        q("07a82f70-095b-4d21-8c84-b02ae2d5ab4c", after(toThe("5", ["x = −1", "x = 1"], ["0.2", "5"], 1)), { faster: "Put x = 1: 25 + 1 = 26. It is true for −1 too." }),
        q("ca063dc9-9d20-4e04-822a-8065d84ca36f", { faster: "Put x = 0: 9 + 1 = 10. Only one option also has −2." }),
        q("5a435f7c-d4f1-4b16-9c18-455896e72b8d", after(toThe("3", ["x − 1", "3 − x"], ["3", "3"], 0)), { faster: "Put x = 2: 3 + 3 = 6. Then 2 + 2 = 4." }),
        q("3b9cd3e2-e450-4522-801e-9863f466708b", { trap: "A number plus its reciprocal is 2 only when it is 1. So x = 0.", faster: "Put x = 0." }),
      ],
      exam: [
        idea("Componendo and dividendo", r`\frac{\sqrt A + \sqrt B}{\sqrt A - \sqrt B} = k \;\Rightarrow\; \frac{\sqrt A}{\sqrt B} = \frac{k+1}{k-1}`, ["Then square both sides.", "Do not turn the fraction over.", "Put the answer back to check."], equalParts(["√A", 7 + 3, ""], ["√B", 7 - 3, ""])),
        q("0f09e98b-2021-4c0d-a6a2-ce1bfc5a8543", after(equalParts(["√(x+20)", 5, ""], ["√(x−1)", 2, ""])), { trap: "The ratio is (7+3) : (7−3), not 7 : 3.", faster: "x = 5 gives roots 5 and 2, and (5+2)/(5−2) = 7/3. So the product is 10." }),
        q("8566bb80-b4be-491c-a2e9-6cc2a1a9249f", { faster: "Put p = 3: the left side gives x/p = 3/5, so x = 9/5 = 2p²/(p²+1)." }),
        q("14581fd8-723c-4879-80cc-77c4fc969a71", { faster: "Try a = 5, b = 4: x = 1/2, and 4(1/4) − 5 + 4 = 0." }),
        q("5f676286-c9d7-4432-83b6-1123fb61cef7", { faster: r`Move the 2 first: $x - 2 = u^2 + u$ with $u^3 = 2$. Then cube.` }),
        q("14613357-2f91-47b0-973f-51dcd4929d76", { faster: r`$x(x-3)(x-6) = (x-3)^3 - 9(x-3)$, and $(x-3)^3 = -12 + 9(x-3)$.` }),
        challenge("6903f289-4fa5-49af-a8e8-16c689aa584e", { faster: "Put y = −x: the product is 1. So x + y = 0." }),
      ],
      close: [
        wrong("Root of a negative t", r`$t^2 - t - 12 = 0$, so $t = 4$ or $-3$`, "A square root or a power is never negative. Keep 4.", numberLine(-5, 6, [-3, "−3 ✗"], [4, "4 ✓"])),
        recap("Chain: call it y and square.", "Power in x: put t = a to the x.", r`Componendo: $\frac{k+1}{k-1}$.`, "Cube roots: move the number over, then cube."),
        ...homework("74dec8c6-1d56-4210-88ff-89970baf6638", "1dd318a9-0547-41f7-b5f9-0814204e82a0", "1ddd4d6a-5bb8-41ae-bf01-46b70fc04727", "abdf3b0e-6583-4fd6-9809-a5ef0ecb652d"),
      ],
    },
  ],
);
