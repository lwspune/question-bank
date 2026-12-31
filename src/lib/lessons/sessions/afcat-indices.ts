import { areas, numbers, rootCut, squareCut, squares, tree, columns, numberLine, nest } from "../figures";
import { bars, equalParts, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const times = (what: string, n: number, mark = 0) => numbers(Array.from({ length: n }, () => what), (_, i) => i < mark);

/** One number raised to each power along the top. */
const toThe = (base: string, tops: string[], values: string[], mark: number) =>
  squares({ across: tops, down: [`${base} to the`], inside: (a) => values[a], shade: (a) => a === mark });
/** Each step to the right divides by 2: the powers go down by one, through zero. */
const down = toThe("2", ["3", "2", "1", "0", "−1", "−2"], ["8", "4", "2", "1", "1/2", "1/4"], 3);
/** Two brackets multiplied out, piece by piece; the shaded pieces cancel or join. */
const product = (across: [string, string], down: [string, string], cells: [[string, string], [string, string]]) =>
  squares({ across, down, inside: (a, d) => cells[d][a], shade: (a, d) => a !== d });
/** AFCAT Indices and Surds. From /notes/afcat-maths/indices-and-surds, shortened. */
export const AFCAT_INDICES = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Indices and Surds", slug: "afcat-indices" },
  [
    {
      title: "Laws of indices",
      goal: "Add, subtract and multiply powers, and handle zero and minus.",
      recall: [
        ask("What it means", r`What is $2^5$?`, r`$2 \times 2 \times 2 \times 2 \times 2 = 32$.`, undefined, after(times("2", 5))),
        ask("Order", r`Is $2^3$ the same as $3^2$?`, "No. 8 and 9."),
      ],
      basic: [
        ask("Count the 2s", r`$2^3 \times 2^4$. How many 2s in all?`, r`7. So $2^7$.`, undefined, after(times("2", 7, 3))),
        idea("Three laws", r`a^m a^n = a^{m+n} \quad \frac{a^m}{a^n} = a^{m-n} \quad (a^m)^n = a^{mn}`, ["Multiply: add the powers.", "Divide: subtract the powers.", "Power of a power: multiply.", "The base must be the same."], times("2", 7, 3)),
        q("934f8562-ffe5-46fc-b7d4-b478209ae0fe", after(times("2", 10, 5))),
        q("f0bec85e-4dcd-40fa-9114-cfe66e304142", after(times("3", 7, 4))),
        q("cbeb14c1-c91c-4ab8-95c2-e36cc1ce8a33"),
        q("aefa6187-5a95-4f84-90ea-e47cb52df347"),
      ],
      build: [
        ask("Keep halving", r`$2^3 = 8$, $2^2 = 4$, $2^1 = 2$. What comes next?`, r`$2^0 = 1$, then $2^{-1} = \frac12$.`, undefined, after(down)),
        idea("Zero and minus", r`a^0 = 1 \qquad a^{-n} = \frac{1}{a^n} \qquad \left(\frac ab\right)^{-n} = \left(\frac ba\right)^n`, ["Minus power: turn it over.", "It does not make the number negative.", "Decimal base: make it a fraction first."], down),
        q("efbc7359-659e-4d3d-8c06-245237fefb82", after(toThe("2", ["1", "0", "−1", "−2", "−3"], ["2", "1", "1/2", "1/4", "1/8"], 4))),
        q("8ffb8618-3327-460d-a9da-8250a9d94f59"),
        q("822b8f4e-647d-432e-90f6-7813ea966a6f"),
        q("9d674bd8-da34-4d90-876b-964fae378936"),
        worked("Decimal and minus", r`$(0.2)^{-3}$`, [r`$0.2 = \frac15$.`, "Turn it over: 5³."], "125", toThe("5", ["1", "2", "3"], ["5", "25", "125"], 2)),
      ],
      exam: [
        ask("One letter at a time", r`$\frac{a^5}{a^2}$?`, r`$a^3$.`, undefined, after(times("a", 5, 2))),
        idea("Letters", r`\frac{p^4}{p^{-4}} = p^{4 - (-4)} = p^8`, ["Do each letter alone: top minus bottom.", "Minus of a minus is plus.", "A power outside multiplies every power inside."], numberLine(-5, 5, [-4, "−4"], [0, "0"], [4, "4"])),
        q("70879112-b8aa-453a-97a0-f0db22e7fc35"),
        q("acfaa3c8-eb2f-4c31-8a59-9ff832789b5d"),
        q("bb3dbdb2-95a2-4032-8bbf-058931aab9ae"),
        q("c77d0378-e245-4723-a597-169f8b56a5c8"),
        challenge("7d25cf39-77ad-4ee0-b46a-7582347543fc"),
      ],
      close: [
        wrong("Add, do not multiply", r`$2^3 \times 2^4 = 2^{12}$`, r`$2^{3+4} = 2^7$`, times("2", 7, 3)),
        recap("× add. ÷ subtract.", "Power of a power: multiply.", "Power 0 gives 1.", "Minus power: turn it over."),
        ...homework("2cfef450-56d3-4817-aa70-b203b51e5cfb", "e7e7e285-66cf-4446-a626-6aae37d6ef96", "50d56141-2a16-4063-8baf-9b7e9bd305ac"),
      ],
    },
    {
      title: "Fractional powers",
      goal: "Read a power like 3/4, and solve for a power.",
      recall: [
        ask("Roots", r`$\sqrt[3]{64}$ and $\sqrt[4]{16}$?`, "4 and 2."),
        ask("Law", r`$(a^3)^2$?`, r`$a^6$.`, undefined, after(times("a", 6, 3))),
      ],
      basic: [
        ask("Three times", r`$8^{?} \times 8^{?} \times 8^{?} = 8^1$. Which power?`, r`$\frac13$. So $8^{\frac13} = 2$.`, undefined, after(numbers(["2", "2", "2"]))),
        idea("A root is a power", r`\sqrt[n]{a} = a^{\frac1n}`, [r`$\sqrt a = a^{\frac12}$.`, r`$32^{\frac15} = 2$, as $2^5 = 32$.`, "Root of a root: multiply the bottoms."], toThe("2", ["1", "2", "3", "4", "5"], ["2", "4", "8", "16", "32"], 4)),
        q("1739eea0-d0fc-43c8-9b2c-09a5a9d450c4"),
        q("165cb6ba-b377-4cec-aaef-413f0b8489c5"),
        q("c1ccf399-faf9-416f-a6cc-08b298123d7f", after(tree(81))),
        q("9da92ed4-aefe-4b0d-ab3f-21af8114a886", after(nest("√64 = 8", "∛8 = 2"))),
      ],
      build: [
        ask("Two jobs", r`$81^{\frac34}$: which number is the root?`, "The 4. Fourth root 3, then cube: 27.", undefined, after(toThe("81", ["0", "1/4", "1/2", "3/4", "1"], ["1", "3", "9", "27", "81"], 3))),
        idea("Bottom root, top power", r`a^{\frac mn} = \left(\sqrt[n]{a}\right)^m`, ["Root first, then power.", r`Decimals: $0.25 = \frac14$, $1.5 = \frac32$, $2.5 = \frac52$.`, r`$2^{3.5} = 2^3 \times \sqrt2$.`], toThe("81", ["0", "1/4", "1/2", "3/4", "1"], ["1", "3", "9", "27", "81"], 3)),
        q("8d81c7a5-c85c-4a6d-b0ea-ba3fb7add589", after(toThe("16", ["0", "1/4", "1/2", "3/4", "1"], ["1", "2", "4", "8", "16"], 3))),
        q("0cc76b40-93d3-4b83-a85e-2eaf952ba0eb", after(toThe("8", ["0", "1/3", "2/3", "1"], ["1", "2", "4", "8"], 2))),
        q("f0d64a99-6a8e-48bf-998a-5a412ce01827", after(toThe("27", ["0", "1/3", "2/3", "1"], ["1", "3", "9", "27"], 2))),
        q("b687f958-cb5e-4658-a982-998ff91ffeab"),
        q("04e2b048-affd-4803-b634-00b7082ac97c"),
      ],
      exam: [
        ask("Match", r`$4^x = 8$. Write both with 2.`, r`$2^{2x} = 2^3$, so $x = 1.5$.`, undefined, after(toThe("4", ["1/2", "1", "1 1/2", "2"], ["2", "4", "8", "16"], 2))),
        idea("Same base, then match", r`a^x = a^k \;\Rightarrow\; x = k`, ["Write every number as a power of one prime.", r`$\sqrt2$ is $2^{\frac12}$.`, "x under a root: free it, then square."], toThe("4", ["1/2", "1", "1 1/2", "2"], ["2", "4", "8", "16"], 2)),
        q("f25facd3-bd11-4b33-931c-1008bea2e7a3"),
        q("8dc4b9d9-3b11-47d1-8630-9da5af28bb43"),
        q("44576ba1-651c-4ead-b9da-936aa24141d7"),
        q("f944ae0f-1ca1-4fee-9da8-09245f5b31a1"),
        q("09a3d0e4-a55e-475a-b83b-3e4b7b2b2a80"),
        challenge("1951e28d-4081-44f1-a532-677f1d66b260"),
      ],
      close: [
        wrong("A half is a root", r`$16^{\frac12} = 8$`, r`$16^{\frac12} = \sqrt{16} = 4$`, areas([["16", 4, 4, "4", "4"]], "true shape")),
        recap("Bottom: root. Top: power.", "Root first.", "Decimals: make fractions.", "One base, then match."),
        ...homework("c214fdd6-bb68-472b-bce6-96ee8d2e5ece", "68273b11-dd5d-40e3-a438-3ba2abfd51a9"),
      ],
    },
    {
      title: "Simplify surds",
      goal: "Take out the biggest square, then add, multiply and divide surds.",
      recall: [
        ask("Biggest square", "Which is the biggest square that divides 72?", "36.", undefined, after(tree(72))),
        ask("Rational?", r`Is $\sqrt{16}$ rational? Is $\sqrt5$?`, r`$\sqrt{16} = 4$ is. $\sqrt5$ is not.`),
      ],
      basic: [
        ask("Cut the square", r`A square has area 12. It is cut into 4 equal squares. How long is its side?`, r`Two sides of $\sqrt3$: $2\sqrt3$.`, undefined, after(rootCut(2, 3))),
        idea("A surd in its simplest form", r`\sqrt{k^2 a} = k\sqrt a`, ["Surd: a root that is not a rational number.", "Take out the biggest square.", "Put back: square it, then multiply in."], rootCut(2, 3)),
        q("8d39e44c-1bb2-489b-9040-fdafa0a2f88d"),
        q("697a7055-eef3-47d2-bde0-443f1cd66e34"),
        q("18f08e10-ae5d-43bd-b39d-de59e5f6a3dc", after(rootCut(5, 3))),
        q("a2cef89d-aa87-47cb-b6c6-dcf24b20cab5", after(rootCut(4, 3))),
        q("8cd85f57-e99f-4d31-9f21-aaa92d68a52b", after(rootCut(3, 2))),
      ],
      build: [
        ask("Apples and apples", r`$2\sqrt5 + 3\sqrt5$?`, r`$5\sqrt5$, not $5\sqrt{10}$.`, undefined, after(equalParts(["2√5", 2, "√5"], ["3√5", 3, "√5"]))),
        idea("Like surds add", r`m\sqrt a + n\sqrt a = (m + n)\sqrt a`, ["Simplify each one first.", "Same number inside: add the fronts.", "Different inside: leave them."], equalParts(["2√5", 2, "√5"], ["3√5", 3, "√5"])),
        q("e525af80-6dd4-4bb1-8e1a-b93adff33986"),
        q("92944652-49b2-4a3c-80ce-fe62e2b0f004", after(equalParts(["√50", 5, "√2"], ["√18", 3, "√2"], ["√8", 2, "√2"]))),
        q("0e3fa569-2c44-4d87-a106-35488e3e23ec", after(bars(["2√12", Array.from({ length: 4 }, (): [number, string] => [1, "√3"])], ["3√27", Array.from({ length: 9 }, (): [number, string] => [1, ""])]))),
        worked("Three surds", r`$\sqrt{45} + \sqrt{20} - \sqrt{5}$`, [r`$3\sqrt5 + 2\sqrt5 - \sqrt5$.`, "3 + 2 − 1."], r`$4\sqrt5$`, equalParts(["√45", 3, "√5"], ["√20", 2, "√5"], ["√5", 1, "√5"])),
      ],
      exam: [
        ask("Outside and inside", r`$2\sqrt3 \times 4\sqrt5$?`, r`$8\sqrt{15}$.`),
        idea("Multiply and divide", r`m\sqrt a \times n\sqrt b = mn\sqrt{ab}`, ["Outside with outside, inside with inside.", r`$\sqrt a \times \sqrt a = a$.`, "Divide under one root. Cancel first."]),
        q("46669005-c09d-4263-9559-15031ebdfcb0"),
        q("45a5a143-8997-431c-ae78-fc0e90ef523e", after(equalParts(["√8", 2, "√2"], ["√18", 3, "√2"]))),
        q("de5dcc82-cc87-4bae-9c01-20beab9a98a6"),
        worked("Simplify at the end", r`$3\sqrt6 \times 2\sqrt3$`, [r`$6\sqrt{18}$.`, r`$\sqrt{18} = 3\sqrt2$.`], r`$18\sqrt2$`, rootCut(3, 2)),
        worked("Compare", r`Which is more: $3\sqrt5$ or $5\sqrt2$?`, [r`$3\sqrt5 = \sqrt{45}$.`, r`$5\sqrt2 = \sqrt{50}$.`], r`$5\sqrt2$`, numberLine(43, 52, [45, "3√5"], [50, "5√2"])),
        challenge("b1d63de3-e64c-4210-a439-ba4c9ddfc79a"),
      ],
      close: [
        wrong("The biggest square", r`$\sqrt{72} = \sqrt{9 \times 8} = 3\sqrt8$, done`, r`$\sqrt{36 \times 2} = 6\sqrt2$`, rootCut(6, 2)),
        recap("Take out the biggest square.", "Like surds add.", "Outside × outside, inside × inside.", "To compare, put it all inside."),
        ...homework("24a69d4e-14c1-4937-954c-03fb8c3fcaa0", "b0e076fc-bd5a-4819-9e5d-a4414ca9b63e"),
      ],
    },
    {
      title: "Clear the root from the bottom",
      goal: "Rationalise a denominator, and find the root of a surd like 3 + 2√2.",
      recall: [
        ask("Square it", r`$(a + b)^2$?`, r`$a^2 + 2ab + b^2$.`, undefined, after(squareCut(7, 3, "sum"))),
        ask("Difference", r`$(7 + 3)(7 - 3)$, the quick way?`, "49 − 9 = 40.", undefined, after(squareCut(7, 3, "difference"))),
      ],
      basic: [
        ask("Where do the roots go?", r`$(\sqrt7 + 2)(\sqrt7 - 2)$?`, r`$7 - 4 = 3$. The roots are gone.`, undefined, after(product(["√7", "2"], ["√7", "−2"], [["7", "2√7"], ["−2√7", "−4"]]))),
        idea("Two products to know", r`(\sqrt p + \sqrt q)(\sqrt p - \sqrt q) = p - q`, ["Same terms, other sign: the roots go.", r`$(\sqrt p + \sqrt q)^2 = p + q + 2\sqrt{pq}$.`, "A square keeps its middle term."], product(["√p", "√q"], ["√p", "−√q"], [["p", "√pq"], ["−√pq", "−q"]])),
        q("41310850-a038-499b-89c2-d613b3428365", after(product(["√5", "√3"], ["√5", "−√3"], [["5", "√15"], ["−√15", "−3"]]))),
        q("be3547cd-59d1-4695-a754-9f2df9ff0b9a", after(product(["2", "√3"], ["2", "√3"], [["4", "2√3"], ["2√3", "3"]]))),
        worked("A square", r`$(\sqrt5 - \sqrt2)^2$`, [r`$5 + 2 - 2\sqrt{5 \times 2}$.`], r`$7 - 2\sqrt{10}$`, product(["√5", "−√2"], ["√5", "−√2"], [["5", "−√10"], ["−√10", "2"]])),
      ],
      build: [
        ask("One root below", r`Multiply top and bottom of $\frac{6}{\sqrt3}$ by $\sqrt3$.`, r`$\frac{6\sqrt3}{3} = 2\sqrt3$.`),
        idea("Rationalise", r`\frac{1}{a - \sqrt b} = \frac{a + \sqrt b}{a^2 - b}`, ["One root below: multiply by it.", "Two terms: multiply by the same two with the other sign.", "Do it to the top as well."]),
        q("151dcbab-651b-48ca-80bb-790688c90d1a"),
        q("fa47568e-60b5-45c7-9ad2-490b1af6ddab"),
        worked("Two terms", r`$\frac{1}{3 - \sqrt2}$`, [r`Multiply by $3 + \sqrt2$.`, r`Bottom: $9 - 2 = 7$.`], r`$\frac{3 + \sqrt2}{7}$`, product(["3", "−√2"], ["3", "√2"], [["9", "−3√2"], ["3√2", "−2"]])),
        q("1334aee3-ce74-45d5-9ba6-d70625b5da1c"),
      ],
      exam: [
        ask("Find two numbers", "Two numbers: sum 7, product 12. Which?", "3 and 4.", undefined, after(equalParts(["7", 7, ""], ["3", 3, ""], ["4", 4, ""]))),
        idea("Root of a surd", r`\sqrt{x \pm 2\sqrt y} = \sqrt m \pm \sqrt n`, ["m + n = x and mn = y.", "Make the middle term 2√y first.", "Keep the bigger one first."]),
        worked("Go backwards", r`$\sqrt{7 + 2\sqrt{12}}$`, ["Sum 7, product 12: 4 and 3.", r`$\sqrt4 + \sqrt3$.`], r`$2 + \sqrt3$`, product(["√4", "√3"], ["√4", "√3"], [["4", "√12"], ["√12", "3"]])),
        worked("No 2 in front", r`$\sqrt{11 - 6\sqrt2}$`, [r`$6\sqrt2 = 2\sqrt{18}$.`, "Sum 11, product 18: 9 and 2."], r`$3 - \sqrt2$`),
        worked("Its opposite", r`$x = 2 + \sqrt3$. Find $x + \frac1x$.`, [r`$\frac1x = \frac{2 - \sqrt3}{4 - 3} = 2 - \sqrt3$.`, "Add: the roots go."], "4", numberLine(0, 4.4, [0.268, "1/x"], [3.732, "x"])),
        challenge("c45201e6-9446-4482-9c27-37ecd9685e11"),
      ],
      close: [
        wrong("Change the sign", r`Multiply $\frac{1}{3 - \sqrt2}$ by $3 - \sqrt2$`, r`Use $3 + \sqrt2$, so the root goes`, product(["3", "−√2"], ["3", "√2"], [["9", "−3√2"], ["3√2", "−2"]])),
        recap("Other sign: the roots go.", "Top and bottom both.", "Root of a surd: sum and product."),
        ...homework("378fc4e4-0842-47f9-b217-9bffe5d2c3a6"),
      ],
    },
  ],
);
