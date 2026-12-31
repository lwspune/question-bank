import { parabola } from "../algebraFigures";
import { columns, numberLine, numbers, squares } from "../figures";
import { bars, split, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Terms as columns, one for each value. */
const steps = (...values: number[]) => columns(...values.map((v, i): [string, [number, string][]] => [`${i + 1}`, [[v, `${v}`]]]));
/** Terms of a GP in columns, named by the term number. */
const named = (list: [string, number, string][]) => columns(...list.map(([n, v, says]): [string, [number, string][]] => [n, [[v, says]]]));
/** Boxes of terms with some of them marked. */
const marked = (list: string[], ...at: number[]) => numbers(list, (_, i) => at.includes(i));
/** S_1, S_2, ... each built from the terms in it: every step up is the next term. */
const stacked = (...terms: number[]) => columns(...terms.map((_, i): [string, [number, string][]] => [`S${i + 1}`, terms.slice(0, i + 1).map((v): [number, string] => [v, `${v}`])]));
/** S_n of an AP as a curve: it starts at 0 and the sums are its heights. */
const sums = (a: number, b: number, from: number, to: number) => parabola(a, b, 0, { from, to });
/** A sum that halves: the parts come closer and closer to the whole. */
const halving = (whole: number, name: string) =>
  bars(split(name, ...[1, 2, 3, 4].map((k): [number, string] => [whole / 2 ** k, `${whole / 2 ** k}`]), [whole / 16, ""]));

/** NDA Sequence & Series. From /notes/nda-maths/sequences and the past questions. */
export const NDA_SEQUENCES = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Sequence & Series", slug: "nda-sequences" },
  [
    {
      title: "AP: a term, the sum and S_n",
      goal: "Find a term of an AP, and get the terms back from the formula for the sum.",
      recall: [
        ask("Next term", "3, 7, 11, 15, ... What is the 10th term?", "3 + 9 × 4 = 39.", undefined, after(steps(3, 7, 11, 15, 19))),
        ask("Two sums", "The terms are 5, 7, 9, ... What are the first and second sums?", "5 and 12.", undefined, after(steps(5, 7, 9, 11))),
      ],
      basic: [
        ask("Count the steps", "In 2, 5, 8, ... how many steps of 3 take you from the 1st term to the 10th?", "9 steps, so the 10th term is 29.", undefined, after(steps(2, 5, 8, 11))),
        idea("nth term and sum", r`a_n = a + (n-1)d \qquad S_n = \frac n2\,[2a + (n-1)d]`, ["a is the first term and d is the common difference.", "Position n is n − 1 steps after the first term.", r`With the last term $l$: $S_n = \frac n2 (a + l)$.`], steps(3, 7, 11, 15, 19)),
        q("8b271227-6268-4fc5-94fa-4c83927014de", after(numberLine(0, 8, [3, "3"], [5, "5"], [7, "7"])), { faster: "Try a = 2: the terms are 3, 5, 7." }),
        q("926e26f0-bd8d-47f0-99c4-32c410015a4e", { trap: "p + q and p − q lie q steps on each side of p. Their average is the pth term." }),
        q("467b7926-2c25-428a-8ddf-fa4b13877e74", after(numberLine(-10, 18, [-8, "−8"], [4, "4"], [16, "16"])), { trap: "A square equation has two answers: x = 4 and x = −2 both work." }),
      ],
      build: [
        ask("Back from the sum", r`$S_n = n^2$. What are the 1st, 2nd and 3rd terms?`, "1, 3 and 5.", r`$S_1 = 1,\ S_2 = 4,\ S_3 = 9$, then subtract.`, after(steps(1, 3, 5, 7))),
        idea("Terms from the sum", r`a_n = S_n - S_{n-1} \qquad a_1 = S_1`, [r`If $S_n = An^2 + Bn$, it is an AP with $d = 2A$.`, "A constant in the sum changes only the first term."], stacked(2, 4, 6, 8)),
        q("87d4b775-d97b-4cee-b5bc-6af74f603d4d", after(steps(3, 7, 11, 15, 19)), { faster: "Put n = 1: the term is 3. Only the first option gives 3." }),
        q("d9190cd6-55b3-4d21-9871-6dd7fa3d3048", after(steps(8, 14, 20, 26)), { faster: r`$d = 2 \times 3 = 6$ and $a = S_1 = 8$. So $8 + 6(m-1) = 68$.` }),
        q("8d05a091-61a1-43fa-a464-0acd856ee8d5", after(steps(5, 12, 19, 26)), { faster: r`$S_2 = 17$, $S_4 = 62$, and $S_4 - 2S_2 = 4d$.` }),
      ],
      exam: [
        idea("Two conditions on terms", r`a + (p-1)d = \ldots`, ["Write each condition with a and d.", "Subtract the two equations to get d.", "Then find a, then the term asked."]),
        q("29ad76f9-a219-4a6b-a2a9-e6783ba5d55a", { faster: "Try p = 1, q = 2: a = −2d, so the 3rd term is 0." }),
        q("86f97184-8a52-4181-9029-c10ff2c99f85", { trap: "First plus last is 1/50 + 1. Leaving out the first term gives 25, not 25.5.", faster: r`Term $n$ is $\frac{n}{50}$, so the sum is $\frac{50 \times 51}{2 \times 50} = 25.5$.` }),
        challenge("19f82e30-6db2-442a-a3a1-f8a260ab1622", { faster: r`$a = d = \frac1{mn}$, so term $k$ is $\frac{k}{mn}$.` }),
      ],
      close: [
        wrong("n steps instead of n − 1", r`10th term of 2, 5, 8 is $2 + 10 \times 3 = 32$`, r`It is $2 + 9 \times 3 = 29$.`, steps(2, 5, 8, 11)),
        recap("Term: a + (n − 1)d.", "Sum: n/2 times first plus last.", r`Term from sum: $S_n - S_{n-1}$.`, "Two facts give a and d."),
        ...homework("a9e7ef66-0ca9-432d-aab2-75048730a751", "d390f4d3-ed43-4353-9287-66ca8630cc3f", "317bcc56-f33a-4107-91cd-acacae28bc60", "2c4f607e-2ab3-4dcc-9071-f834790615b2", "572659e9-fdad-4960-a594-c654ea60dd8b", "18db0897-320d-4734-b021-d5d4b0556625"),
      ],
    },
    {
      title: "Sums of an AP",
      goal: "Add an AP fast, and use what two sums of one AP tell you.",
      recall: [
        ask("Pair the ends", "Add 1 to 20.", "10 pairs of 21, so 210.", undefined, after(marked(["1", "2", "3", "…", "18", "19", "20"], 0, 6))),
        ask("Middle term", "5 terms in AP add to 100. What is the middle term?", "20.", "The average of an AP is its middle term.", after(steps(16, 18, 20, 22, 24))),
      ],
      basic: [
        ask("Average it", "Add 3, 5, 7, 9, 11 without adding one by one.", "Middle term 7, five terms: 35.", undefined, after(steps(3, 5, 7, 9, 11))),
        idea("Sum from first and last", r`S_n = n \times \frac{a + l}{2}`, ["Number of terms × average of first and last.", "Count the terms: (last − first) ÷ d, then add 1."], marked(["a", "a+d", "…", "l−d", "l"], 0, 4)),
        q("3c4ddc6b-cd7a-46af-b6e0-d7162065fe73", { faster: "10 pairs, each adding to 45." }),
        q("db82ffea-485d-49be-8f25-537e7227a406", after(marked(["11", "14", "17", "…", "95", "98"], 0, 5)), { trap: "(98 − 11) ÷ 3 = 29 counts the gaps. The terms are 30, not 29." }),
        q("5ee7c025-de37-4e2c-a373-bf07a0fae15e", { trap: "The first AP ends at 237 and the second at 241. Stop at 237.", faster: "The common terms start at 19 and go up by lcm(2, 3) = 6." }),
      ],
      build: [
        ask("Equal sums", r`$S_3 = S_5$ for an AP. What is the 4th term plus the 5th term?`, "0.", r`$S_5 - S_3 = a_4 + a_5 = 0$.`, after(sums(-1, 8, 0, 8))),
        idea("Two sums equal", r`S_p = S_q,\ p \ne q \;\Rightarrow\; S_{p+q} = 0`, [r`The graph of $S_n$ is a parabola through 0.`, "Equal heights lie the same distance from the middle."], sums(-1, 8, 0, 8)),
        q("30eb303a-5a11-4faf-9100-b273799150d6", after(marked(["T1", "…", "T9", "T10", "T11", "…", "T20"], 3, 4)), { faster: r`$S_9 = S_{11}$ means terms 10 and 11 add to 0. They are the middle pair of 20.` }),
        q("6bbce6d9-6951-40c6-97cb-4424a24474a8", { faster: r`Try $m = 2, n = 1$: $a = 2$, $d = -3$, so $S_3 = -3$.` }),
      ],
      exam: [
        idea("Ratios of sums", r`S_n = An^2 + Bn`, [r`$\frac{S_p}{S_q} = \frac{p^2}{q^2}$ with $p \ne q$ means $B = 0$: then $d = 2a$.`, r`Ratio of two APs: nth terms come from $S_{2n-1}$.`], stacked(1, 3, 5, 7)),
        q("bfc075e8-676a-49fd-b1a1-06266ceb05e8", after(steps(1, 3, 5, 7)), { faster: r`$S_n = n^2$ gives 1, 3, 5: the difference is twice the first term.` }),
        q("3ca48ae3-df64-4e00-a105-f9177c25abaf", after(marked(["1", "…", "13", "…", "25"], 2)), { faster: "The 13th term is the middle of 25 terms. Put n = 25." }),
        q("25c6f961-7ab0-41ac-a391-bff762cf0d2d", after(stacked(2, 4, 6, 8)), { faster: r`AP 2, 4, 6, 8: $S_1 = 2$ and $S_2 = 6 = 3 \times 2$. So $R = 12$ and $S = 20$.` }),
        challenge("e4a7c388-d352-4166-8978-3ef0c319b424", { faster: "Try the AP 1, 0, −1 with n = 3 and m = 2: the next terms −2, −3 add to −5." }),
      ],
      close: [
        wrong("Not the next five", r`Sum of terms 6 to 10 is $S_{10}$`, r`It is $S_{10} - S_5$.`, marked(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], 5, 6, 7, 8, 9)),
        recap("Sum = count × average of ends.", "Common terms of two APs: step = lcm.", r`$S_p = S_q$ gives $S_{p+q} = 0$.`, "Try small values to check."),
        ...homework("dd1f93e6-cefb-4cd7-8487-41456c6dd236", "19effc3d-ad82-472d-a99d-95bd8ad57f2c", "e8ab6650-afc3-4f0e-a89a-a656453f0a02", "53eba3a7-3f70-4c6c-99c3-937516332730", "36f6b4af-f4ed-4b88-b650-f40e1ace6eba", "ed27705f-ddb0-4c85-8f5c-397f21aacfcd"),
      ],
    },
    {
      title: "GP: terms, sums and endless sums",
      goal: "Find terms and products of a GP, and add a GP that never ends.",
      recall: [
        ask("Times", "3, 6, 12, ... What is the 5th term?", r`$3 \times 2^4 = 48$.`, undefined, after(steps(3, 6, 12, 24, 48))),
        ask("Powers", "Multiply 2, 4 and 8. Write it as a power of 4.", r`$64 = 4^3$.`, undefined, after(named([["1", 2, "2"], ["2", 4, "4"], ["3", 8, "8"]]))),
      ],
      basic: [
        ask("Keep doubling", "2, 4, 8, ... What is the 10th term?", r`$2^{10} = 1024$.`, undefined, after(steps(2, 4, 8, 16))),
        idea("The GP", r`a_n = a\,r^{n-1} \qquad b^2 = ac`, ["r is the ratio of a term to the one before.", r`$S_n = \frac{a(r^n - 1)}{r - 1}$ when $r \ne 1$.`, "Terms equally far from the middle multiply to middle squared."], steps(2, 4, 8, 16, 32)),
        q("7c70cd60-62eb-493b-b0c7-2048a512dd6b", { trap: "The first term is +25, so the sign is (−1) to the power n − 1." }),
        q("3b86772a-3200-4043-95a7-e06f8b6095eb", after(marked(["3/r²", "3/r", "3", "3r", "3r²"], 2)), { faster: r`Product is the middle term to the power 5: $3^5$.` }),
        q("9edb33f0-3f11-4b20-9924-b48e9eacd489", after(marked(["3rd: p", "8th: q", "13th: r"], 1)), { trap: "p + r = 2q is the AP rule. In a GP it is q² = pr." }),
      ],
      build: [
        ask("Forever", r`Add $4 + 2 + 1 + \frac12 + \ldots$ without end.`, "8.", undefined, after(halving(8, "4 + 2 + 1 + …"))),
        idea("Sum of an endless GP", r`S_\infty = \frac{a}{1 - r}, \qquad |r| < 1`, ["It works only when r is between −1 and 1.", "The denominator is 1 − r, not r − 1."], halving(8, "whole = 8")),
        q("ec32a278-b027-4270-a1a7-8f75337c6078", { trap: r`$r = -\frac13$, so $1 - r = \frac43$, not $\frac23$.` }),
        q("428fc102-a217-472b-94f4-ce972b158462", { trap: "In NDA practice, 45 in 100 chose y/(1 − y). Solve y = x/(1 − x) for x.", faster: "Put x = 1/2: y = 1. Only y/(1 + y) gives 1/2." }),
        q("ed6bce78-9d9d-467b-9adb-4a0856972957", after(numberLine(-2, 12, [0, "0"], [10, "10"])), { trap: "r is between −1 and 1, so 1 − r is between 0 and 2." }),
      ],
      exam: [
        ask("Still a GP?", "2, 4, 8 is a GP. Add 1 to each, then square each instead. Which stays a GP?", "Squares: 4, 16, 64. Not 3, 5, 9.", undefined, after(steps(2, 4, 8))),
        q("00d27cc3-2c95-4fc5-82fd-6b8efccf4252", { trap: "Squares, roots and reciprocals keep a GP. Adding a number does not." }),
        q("55502280-b4cf-45ce-b692-a77b5ad79f50", { trap: "r = −1 also works, since both sums are then 0. So there are three values." }),
        challenge("e6a82d35-00eb-4788-8622-79c8f7b5c282", { faster: "x = 2 gives 2, 6, 18 as 3rd, 5th and 7th terms." }),
      ],
      close: [
        wrong("No sum when |r| ≥ 1", r`$2 + 4 + 8 + \ldots = \frac{2}{1 - 2} = -2$`, "Here r = 2, so there is no sum at all.", steps(2, 4, 8, 16, 32)),
        recap(r`Term: $a r^{n-1}$.`, "Middle term rules the product.", "Endless sum: a ÷ (1 − r).", "First check |r| < 1."),
        ...homework("9480a578-112a-43a0-b113-0cd42062a6d0", "f15f46a3-ab24-44fd-a747-ca79d79f9d07", "2706d2e8-1f23-4598-a54b-e2066d2c639b", "22fd156a-0578-47bc-b855-0ee4d9524a5a", "497d773e-49b3-4724-ac52-ed6fc43ad75b", "b05e5dc6-a9da-4e69-8a75-ddf9f6dd6c9a"),
      ],
    },
    {
      title: "Three means and HP",
      goal: "Use AM, GM and HM, and turn an HP into an AP with reciprocals.",
      recall: [
        ask("Two means", "Find the AM and the GM of 4 and 16.", "AM 10 and GM 8.", undefined, after(numberLine(6, 12, [8, "GM 8"], [10, "AM 10"]))),
        ask("Flip them", r`$\frac12, \frac14, \frac16$: take the reciprocals. What do you get?`, "2, 4, 6: an AP.", undefined, after(steps(2, 4, 6))),
      ],
      basic: [
        ask("Three averages", "For 2 and 8, work out half the sum and the root of the product.", "5 and 4.", undefined, after(numberLine(3, 6, [4, "GM 4"], [5, "AM 5"]))),
        idea("Three means", r`A = \frac{a+b}{2}, \quad G = \sqrt{ab}, \quad H = \frac{2ab}{a+b}`, [r`$G^2 = A \times H$.`, "For two different positive numbers, A > G > H."], numberLine(5, 11, [6.4, "HM"], [8, "GM"], [10, "AM"])),
        q("4407e957-ff49-44d0-8717-aa98ac609d41", after(numberLine(0, 10, [1, "b"], [3, "GM"], [5, "AM"], [9, "a"])), { trap: "a : b is 9 : 1. The ratio 3 : 1 is for the square roots.", faster: "9 and 1 have AM 5 and GM 3." }),
        q("4a3d5a56-a2e9-4602-abc9-6837ebaf48b5", { faster: r`$A = \frac{G^2}{H} = 40$, so the numbers add to 80.` }),
      ],
      build: [
        ask("Is it an HP?", "Are 1/3, 1/5, 1/7 in HP?", "Yes. The reciprocals 3, 5, 7 are an AP.", undefined, after(steps(3, 5, 7))),
        idea("HP means flipped AP", r`b = \frac{2ac}{a+c} \iff \frac1a, \frac1b, \frac1c \text{ in AP}`, ["Flip every term, then use AP rules.", "Never average HP terms directly."], numberLine(0, 0.55, [1 / 6, "1/6"], [1 / 3, "1/3"], [1 / 2, "1/2"])),
        q("0e6411c3-b8cb-47d4-a02e-81d5b6ee214b", { faster: "Try a = 2, b = 3, c = 6: 1 − 1/3 = 2/3 = 2/b. That is an HP." }),
        q("f0e6f0c2-b3ce-4682-b74a-e4c08c946447", after(numberLine(0, 0.4, [1 / 6, "1/6"], [1 / 4, "1/4"], [1 / 3, "1/3"])), { faster: "The GP 1, 2, 4 gives 3, 4, 6, which is an HP." }),
        q("378f81e1-0562-41f2-87c7-8738e03c4f12", { trap: "In NDA practice, 46 in 100 chose p, q, r in AP. It is the squares." }),
      ],
      exam: [
        idea("All three at once", r`2b = a + c, \quad b^2 = ac, \quad b = \frac{2ac}{a+c}`, ["Write one line for each AP, GP or HP clause.", "Then put one into the next."]),
        q("746ec34e-8712-4429-8379-8eeb39a5a561", after(numberLine(0, 8, [3, "3"], [6, "6"])), { faster: r`$x + z = 3$, $xz = 9$, so $\frac{2xz}{x+z} = 6$.` }),
        q("079f5a5a-de5c-46fd-b2c5-7dfbba0a007d", { faster: "Take 1, 2, 3, then 9/2 and 9: a, c, e = 1, 3, 9." }),
        q("c9f47630-b267-432a-9fe7-11e04699f5a5", { trap: "1/H is the average of the reciprocals, not the average of the numbers." }),
        challenge("2d4d549a-cabf-4061-92c3-8938e1c949b9", { faster: r`Take two terms: the sum is $a_1a_2$. Only the last option gives that.` }),
      ],
      close: [
        wrong("Averaging an HP", "Middle of the HP 2, b, 6 is 4", r`$b = \frac{2 \times 2 \times 6}{8} = 3$.`, numberLine(2, 5, [3, "HM 3"], [4, "AM 4"])),
        recap("G² = A × H.", "HP: flip to get an AP.", "A ≥ G ≥ H for positives.", "One clause, one equation."),
        ...homework("1f3b1cf3-05f5-49e2-8fa0-ab022c8fb33d", "04e1989c-c1fb-4c7f-ac7d-4a47a99b891e", "e6533f20-e994-4031-b727-546a18fd7c57", "f3f81bfa-8918-43b2-8d87-900ef0598645", "712387ec-d813-4f0d-a0f0-ec1a87362c6e", "8a33bf13-04c5-4c45-a542-b7aaa8884696"),
      ],
    },
    {
      title: "Logs, mixed rules and special sums",
      goal: "Use logs to turn a GP into an AP, and add sums that have a pattern.",
      recall: [
        ask("Log it", r`2, 4, 8 is a GP. What are $\log_2$ of the terms?`, "1, 2, 3: an AP.", undefined, after(steps(1, 2, 3))),
        ask("Sum of squares", r`What is $1^2 + 2^2 + 3^2 + 4^2$?`, "30.", undefined, after(columns(["1", [[1, "1"]]], ["2", [[4, "4"]]], ["3", [[9, "9"]]], ["4", [[16, "16"]]]))),
      ],
      basic: [
        ask("Powers of ten", r`10, 100, 1000 are in GP. What are their logs to base 10?`, "1, 2, 3: an AP.", undefined, after(steps(1, 2, 3))),
        idea("The log bridge", r`x, y, z \text{ in GP} \iff \ln x, \ln y, \ln z \text{ in AP}`, ["It holds for any base, for positive numbers.", "Adding a constant keeps the logs in AP."], numberLine(0, 4, [1, "ln x"], [2, "ln y"], [3, "ln z"])),
        q("32ee872f-accc-46d3-9709-9c322b9ba4e1", { trap: "p, q, r are positive, so both statements are true." }),
        q("a2fa697e-3995-4736-9f30-ded52d6abe7b", after(numberLine(0, 0.6, [0.25, "1/4"], [0.333, "1/3"], [0.5, "1/2"])), { faster: r`Take $\ln x = 1, 2, 3$: you get $\frac12, \frac13, \frac14$.` }),
        q("194e8849-9fb4-4ff5-a7c1-bc360354cf09", { trap: "In NDA practice, 32 in 100 chose both. ln p, ln q, ln r go as 1/x, 1/y, 1/z." }),
        q("6010fe40-65b7-4164-b2ac-8710289e3cee", { trap: "AP logs give y² = xz. So the GM of x and z is y, not y²." }),
      ],
      build: [
        ask("AP then GP", "1, 2, 3 are in AP. Add 0, 0, 1 to them. Is it a GP?", "1, 2, 4 is a GP.", undefined, after(steps(1, 2, 4))),
        q("f4a26e0a-30d4-452a-b5f2-43da315efa4b", after(named([["5th", 2, "2"], ["7th", 6, "6"], ["13th", 18, "18"]])), { faster: "a = −6, d = 2 gives 2, 6, 18: a GP." }),
        q("ba3af742-61d2-4b37-a413-022ccbb939e0", after(steps(1, 2, 3)), { faster: "Both gaps are d, so p = d: take 1, 2, 3." }),
        q("7a6d84ed-4eab-4e0a-993f-539245ceccc4", after(numberLine(0, 28, [1, "1"], [5, "5"], [25, "25"])), { trap: "They need not be next to each other. Any step dividing 4 and 20 works." }),
      ],
      exam: [
        idea("Sums with a pattern", r`\sum k = \frac{n(n+1)}{2}, \quad \sum k^2 = \frac{n(n+1)(2n+1)}{6}`, [r`$\sum k^3 = (\sum k)^2$.`, r`$\frac1{k(k+1)} = \frac1k - \frac1{k+1}$ cancels in a chain.`, r`$k \cdot k! = (k+1)! - k!$ cancels too.`]),
        q("b57bae8c-01a6-4ef9-a764-24e675183c02", after(marked(["2! − 1!", "3! − 2!", "4! − 3!", "…", "11! − 10!"], 0, 4)), { faster: "Two terms add to 1 + 4 = 5 = 3! − 1, so ten terms give 11! − 1." }),
        q("2844863e-d3c7-4698-bc64-622f851f5ea5", { faster: "Put n = 1: the sum is 0.3. Only the first option gives 0.3." }),
        challenge("bf15e9f2-11d3-45b1-be98-9ca4c716cacc", { trap: "The sum starts at 2 × 2!, so it is 10! − 2 before the final + 2." }),
      ],
      close: [
        wrong("Using Σk for Σk²", r`$\sum k^2 = \frac{n(n+1)}{2}$`, r`$\sum k^2 = \frac{n(n+1)(2n+1)}{6}$.`, columns(["1", [[1, "1"]]], ["2", [[4, "4"]]], ["3", [[9, "9"]]])),
        recap("GP to AP: take logs.", "HP to AP: flip.", "Long sums: look for cancelling.", "Check with one or two terms."),
        ...homework("e8ce6cf2-b19d-4fe3-a8c1-49f5e781d02d", "6934ff38-49a6-47b2-a01c-068a19c0746b", "9c100087-b42f-4573-bd37-131e0fa1d555", "aaae67b4-5489-40a9-bfb4-8ad369a03f48", "3df76919-10d7-4eb7-a75b-614225f922f1", "1552f3eb-d87c-48b9-b9c5-401255ae72f2"),
      ],
    },
  ],
);
