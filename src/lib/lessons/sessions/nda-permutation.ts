import { branches, circle, columns, figure, line, numbers, squares, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = [number, number];

/** Boxes in a row (places to fill, or letters), some of them marked. */
const boxes = (list: string[], ...at: number[]) => numbers(list, (_, i) => at.includes(i));
/** n points evenly round a circle, the first at the top. */
const round = (n: number): Pt[] => Array.from({ length: n }, (_, i): Pt => [280 + 100 * Math.sin((2 * Math.PI * i) / n), 118 - 100 * Math.cos((2 * Math.PI * i) / n)]);
/** Points of a polygon with some of the joins drawn. `note` is written under a drawing that leaves lines out. */
const joins = (n: number, pairs: Pt[], says: string, note?: string) => {
  const at = round(n);
  return figure(
    `${n} points round a circle: ${says}.`,
    note ? 264 : 236,
    pairs.map(([a, b], i) => line(at[a], at[b], { step: 1 + Math.min(i, 7) })),
    at.map(([x, y]) => circle(x, y, 6, { fill: 0 })),
    note ? [words(280, 248, note)] : [],
  );
};
const sides = (n: number): Pt[] => Array.from({ length: n }, (_, i): Pt => [i, (i + 1) % n]);
const diagonals = (n: number): Pt[] => Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b): Pt => [a, b])).flat().filter(([a, b]) => b > a + 1 && !(a === 0 && b === n - 1));
/** Points on a line and points off it: three on the line make no triangle. */
const onLine = (on: number, off: number) =>
  figure(
    `${on} points on one line and ${off} points off it.`,
    150,
    line([30, 118], [530, 118], { step: 1 }),
    Array.from({ length: on }, (_, i) => circle(60 + (440 / Math.max(on - 1, 1)) * i, 118, 7, { fill: 0, step: 2 })),
    Array.from({ length: off }, (_, i) => circle(90 + (380 / Math.max(off - 1, 1)) * i, 30 + (i % 2) * 28, 7, { fill: 1, step: 3 })),
  );
/** Two circles that cross in two points. */
const twoCircles = () =>
  figure("Two circles that cross at two points.", 200, circle(230, 100, 90, { step: 1 }), circle(330, 100, 90, { step: 2 }), circle(280, 25, 7, { fill: 0, step: 3 }), circle(280, 175, 7, { fill: 0, step: 3 }));
/** Items split between boxes by bars: stars and bars. */
const stars = (list: string[]) => numbers(list, (v) => v === "|");
/** The values of C(n, r) for one n, as columns. */
const row = (...values: number[]) => columns(...values.map((v, i): [string, [number, string][]] => [`r=${i}`, [[v, `${v}`]]]));

/** NDA Permutation & Combination. From /notes/nda-maths/permutation-combination and the past questions. */
export const NDA_PERMUTATION = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Permutation & Combination", slug: "nda-permutation" },
  [
    {
      title: "The counting rule and numbers from digits",
      goal: "Count numbers by filling places one by one, with and without repeated digits.",
      recall: [
        ask("Shirts and trousers", "3 shirts and 4 pairs of trousers. How many outfits?", "3 × 4 = 12.", undefined, after(squares({ across: ["T1", "T2", "T3", "T4"], down: ["S1", "S2", "S3"], shade: () => true }))),
        ask("Factorial", r`What is $4!$?`, "24.", r`$4 \times 3 \times 2 \times 1$.`, after(boxes(["4", "3", "2", "1"]))),
      ],
      basic: [
        ask("Two places", "How many 2-digit numbers use 1, 2, 3 with no digit twice?", "3 × 2 = 6.", undefined, after(branches([["1", "first", [["2", "second"], ["3", "second"]]], ["2", "first", [["1", "second"], ["3", "second"]]], ["3", "first", [["1", "second"], ["2", "second"]]]]))),
        idea("Fill the places", r`\text{ways} = m \times n \times \ldots`, ["Choices in one place times choices in the next.", "Count the hardest place first.", "A number cannot start with 0."], boxes(["5", "4", "3"])),
        q("c82e2c8c-526f-4128-b63a-02f6519c3c1b", after(boxes(["5", "4", "3"])), { faster: "Three places from 5 digits: 5 × 4 × 3." }),
        q("2a51acda-e184-40e5-b742-ea5cf57959a8", after(boxes(["3", "6", "5"], 0)), { trap: "Below 500 means the first digit is only 2, 3 or 4." }),
        q("1a12f338-b656-45af-9b54-81026fc2e01f", after(boxes(["3", "3", "2", "1"], 0)), { trap: "0 cannot be first, so the first place has 3 choices, not 4." }),
      ],
      build: [
        ask("Digits repeat", "How many 2-digit numbers use only odd digits, repeats allowed?", "5 × 5 = 25.", undefined, after(boxes(["5", "5"]))),
        idea("Repeats and not", r`\text{same choices again, or one fewer}`, ["With repetition the choices stay the same.", "Without it they drop by one each time.", "At least one repeat: total minus all different."], boxes(["4", "4", "4", "4"])),
        q("6a70d5a2-cc24-43b3-b64c-3842e9cf4a6c", after(boxes(["4", "5", "5", "5"], 0)), { trap: "The first digit cannot be 0, so it has 4 choices.", faster: "4 × 5³ = 500." }),
        q("310ccd04-7be2-4e46-96e7-3ee80622a256", after(columns(["all", [[256, "256"]]], ["all different", [[24, "24"]]])), { faster: r`Total minus all different: $4^4 - 4!$.` }),
        q("1ab52e3d-21d0-4d1a-927c-62aaa7605eca", after(boxes(["5", "4", "3", "2", "1"], 0)), { faster: "0 cannot lead, so 4 digits can start a number. Only 5 is big: 1 in 4." }),
      ],
      exam: [
        idea("Count the opposite", r`\text{wanted} = \text{total} - \text{unwanted}`, ["Use it when the question says at least.", "Count all, then take away the bad ones."], columns(["all", [[5001, "5001"]]], ["all different", [[2520, "2520"]]])),
        q("e74e8756-6f0d-4937-bf97-fd136a8ff0c7", { trap: "One digit must appear twice. Pick it, then divide by 2 for the pair." }),
        q("c3b61afe-d1a4-4de1-a36e-6961384aa46d", { faster: "Integers from 3000 to 8000 number 5001. All different ones: 5 × 9 × 8 × 7." }),
        challenge("5e3def6b-aa5e-4a81-bfaf-290831b7788c", after(boxes(["1", "8", "4"], 2)), { trap: "3 is used in the hundreds place, so the units digit is 1, 5, 7 or 9." }),
      ],
      close: [
        wrong("A number starting with 0", "Digits 0,1,2,3: 4! = 24 four-digit numbers", "0 cannot lead: 3 × 3 × 2 × 1 = 18.", boxes(["3", "3", "2", "1"], 0)),
        recap("Multiply the choices.", "Fill the hardest place first.", "0 cannot be first.", "At least one: take away from all."),
        ...homework("e9330747-dbd7-4ebd-a927-b212865d8cdf", "eaf03367-e66f-4daf-9bc6-297c40468112", "00f7aff0-293d-4797-8d86-a71903f9788b", "d3d57bfd-4019-4d94-8787-c3182b0b9d37", "004fbc91-a6f2-487c-b6f1-67e550943169", "9c3e8429-fca5-461a-b462-0b39fbbbcc33"),
      ],
    },
    {
      title: "Divisible numbers, sums and factorials",
      goal: "Use the divisibility rules, add all the numbers from some digits, and count zeros in a factorial.",
      recall: [
        ask("By 4", "Is 316 divisible by 4?", "Yes: 16 is divisible by 4.", undefined, boxes(["3", "1", "6"], 1, 2)),
        ask("By 3", "Is 4125 divisible by 3?", "Yes: 4 + 1 + 2 + 5 = 12.", undefined, boxes(["4", "1", "2", "5"])),
      ],
      basic: [
        ask("Last two digits", "From 1, 2, 3, make the 2-digit numbers divisible by 4.", "12 and 32.", undefined, after(squares({ across: ["1", "2", "3"], down: ["1", "2", "3"], inside: (a, d) => `${d + 1}${a + 1}`, shade: (a, d) => [12, 32].includes(10 * (d + 1) + a + 1) }))),
        idea("Divisibility rules", r`4: \text{last two digits} \qquad 3: \text{sum of digits}`, ["2: last digit even. 5: last digit 0 or 5. 10: last digit 0.", "6 means divisible by both 2 and 3.", "Fix the last places first, then fill the rest."], boxes(["any", "any", "1", "2"], 2, 3)),
        q("ee8edfff-bc24-4d61-adae-7a61f3c69710", after(boxes(["2", "1", "12, 24, 32"], 2)), { trap: "In NDA practice, 35 in 100 chose 12. Fill the last two digits first." }),
        q("2b960d0f-365c-46de-b825-c73e57ba0f62", after(boxes(["2", "1", "12, 32, 52"], 2)), { faster: "3 endings, and the other two digits in 2 ways." }),
        q("7ce1f1e5-1787-45b7-9542-d9bca0b21c12", after(boxes(["5", "4", "3", "2", "1", "0"], 5)), { trap: "Units 0 gives 120. Units 2 or 4 gives only 96 each, as 0 cannot lead." }),
      ],
      build: [
        ask("Two numbers", "Make all 2-digit numbers from 1 and 2 once each. Add them.", "12 + 21 = 33.", undefined, after(boxes(["12", "21"]))),
        idea("Sum of all numbers", r`\text{Sum} = (n-1)! \times (\text{sum of digits}) \times 11\ldots1`, ["Every digit sits in every place equally often.", "With 0: take away the numbers that start with 0."], squares({ across: ["100s", "10s", "1s"], down: ["1", "2", "3"], inside: () => "2×" })),
        q("048bb201-79c2-4c1c-8435-84b633fd82b5", after(squares({ across: ["100s", "10s", "1s"], down: ["1", "2", "3"], inside: () => "2×" })), { faster: "Middle of 123 to 321 is 222, and there are 6 numbers." }),
        q("8d21250a-cb4a-449d-98a8-d6d7b8ceca3e", after(columns(["all 24", [[66660, "66660"]]], ["start 0", [[2220, "2220"]]])), { trap: "Numbers starting with 0 are not 4-digit. Take them away." }),
      ],
      exam: [
        idea("Zeros at the end", r`Z(n!) = \left\lfloor\tfrac n5\right\rfloor + \left\lfloor\tfrac n{25}\right\rfloor + \ldots`, ["Each zero needs a 2 and a 5. Count the fives.", "There are always enough twos."], columns(["25!", [[6, "6"]]], ["75!", [[18, "18"]]], ["100!", [[24, "24"]]])),
        q("55610089-3a30-43ca-9c3d-2e4e78d78845", after(boxes(["30!", "×", "5m + 1"], 0)), { trap: "The bracket is 1 more than a multiple of 5, so it gives no more 5s." }),
        q("9593f395-b028-438d-8bc3-837e3cb8beb2", after(columns(["74!", [[16, "16"]]], ["75!", [[18, "18"]]])), { trap: "75! jumps from 16 zeros to 18, so 17 never happens." }),
        challenge("0df9e2d4-b400-4be7-b918-614fbef8cbb5", { trap: "26 = 2 × 13, and 25! is a multiple of 13, so 25! + 1 is not." }),
      ],
      close: [
        wrong("Adding without 0 care", r`Digits 0, 1, 4, 5: sum $= 3! \times 10 \times 1111$`, "Also take away the sum of the numbers that start with 0.", boxes(["0", "1", "4", "5"], 0)),
        recap("4: last two digits. 3: digit sum.", "Fix the last places first.", "Sum: every digit in every place equally.", "Zeros: count the fives."),
        ...homework("96cb221c-edea-4bcc-a8a6-ef9abe7b7227", "56c676d4-50bf-4e09-bee4-feb8a72ca694", "97ceda01-cb27-4d68-9b34-6015e64ff139", "1ed91ebc-2507-4bd6-92bd-294552cb7db6"),
      ],
    },
    {
      title: "Words: repeats, together and positions",
      goal: "Arrange letters with repeats, keep a group together, and put vowels in set places.",
      recall: [
        ask("Three letters", "In how many ways can A, B, C be arranged?", "3! = 6.", undefined, after(branches([["A", "first", [["BC", ""], ["CB", ""]]], ["B", "first", [["AC", ""], ["CA", ""]]], ["C", "first", [["AB", ""], ["BA", ""]]]]))),
        ask("A repeat", "In how many ways can A, A, B be arranged?", "3: AAB, ABA, BAA.", undefined, after(boxes(["AAB", "ABA", "BAA"]))),
      ],
      basic: [
        ask("Why fewer?", "Why do A, A, B give 3 words and not 6?", "Swapping the two A's gives the same word.", r`$\frac{3!}{2!} = 3$.`, after(boxes(["A₁A₂B", "A₂A₁B"]))),
        idea("Repeated letters", r`\frac{n!}{p!\,q!\ldots}`, ["n letters, one repeated p times, another q times.", "Count every repeated letter before you divide."], boxes(["M", "A", "M", "M"], 0, 2, 3)),
        q("7ae8bc42-2b67-476c-9182-9d13c627b592", after(numbers(["P", "E", "R", "M", "U", "T", "A", "T", "I", "O", "N"], (_, i) => i === 5 || i === 7, 11)), { trap: "Only T is repeated, so divide by 2 once." }),
        q("f1f1e246-df47-44a1-a7fe-170ee66f845e", after(boxes(["O", "O", "I", "I", "N", "N"], 0, 1, 2, 3, 4, 5)), { faster: r`Both have 12 letters. $\frac xy = \frac{2!\,2!\,2!}{2!} = 4$.` }),
      ],
      build: [
        ask("Glue them", "How many ways to arrange A, B, C, D with A and B together?", "3! × 2 = 12.", undefined, after(boxes(["AB", "C", "D"], 0))),
        idea("Together means one block", r`\text{block} \times \text{inside}`, ["Join the letters that must be together into one.", "Arrange the units, then arrange inside the block."], boxes(["CPTL", "A", "I", "A"], 0)),
        q("fa1037d8-e285-47f0-b703-7fb01ded743c", after(boxes(["CPTL", "A", "I", "A"], 0)), { trap: "The two A's repeat, so the units give 4!/2, not 4!." }),
        q("b75344a4-cbb4-4b5f-b46b-5854b25b222c", after(boxes(["EUAIO", "QTN"])), { faster: "2 orders of the blocks × 5! × 3!." }),
        q("3bb9ec95-0cc5-45ec-83bc-ec7506ac1ff4", after(boxes(["C", "…", "…", "…", "…", "…", "…", "C"], 0, 7)), { trap: "Only the 3 consonants Q, T, N can sit at the two ends." }),
        q("a8088368-2ba4-47ff-9ea8-ee97a1f7688b", { trap: "In NDA practice, 41 in 100 chose 24. P before Q is half of all orders." }),
      ],
      exam: [
        idea("Fixed places", r`\text{fill the restricted places first}`, ["Find where the vowels may go.", "Arrange the vowels there, then the rest."], boxes(["1", "2", "3", "4", "5"], 0, 2, 4)),
        q("254cf562-a34d-4ded-b57d-234a100afbc7", after(boxes(["1", "2", "3", "4", "5"], 0, 2, 4)), { trap: "Vowels avoid places 2 and 4, so they have 3 places to use." }),
        q("71b6d490-2b0c-480c-88c9-eeef323f8a8b", after(boxes(["V", "C", "V", "C", "V"], 0, 2, 4)), { trap: "The two I's are alike, so vowels give 3 ways, not 6." }),
        challenge("64698671-e082-4bf7-a45f-4f3af13c7f95", { faster: "Only words starting with A come before C. A, then the other 10 letters." }),
      ],
      close: [
        wrong("Forgetting repeats", r`MATHEMATICS has $11!$ words`, r`M, A, T repeat: $\frac{11!}{2!\,2!\,2!}$.`, boxes(["M", "A", "T", "M", "A", "T"], 0, 1, 2, 3, 4, 5)),
        recap("Repeats: divide by their factorials.", "Together: one block.", "Restricted places first.", "Before or after: half of all."),
        ...homework("7c0c76a0-ac2d-45ef-8823-3ed7364b9493", "e3ebd48a-9032-473d-af4e-6fbea7253282", "eb7b91ca-9667-40e7-97cb-26ff86a72de6", "d0e35f23-3cc8-4fd5-9ae6-d0820f0fa0d6", "7432044b-607d-45d6-bb67-3ef45bd8b7c5"),
      ],
    },
    {
      title: "Choosing: combinations and teams",
      goal: "Choose without order, use C(n, a) = C(n, b), and pick teams with conditions.",
      recall: [
        ask("Choose 2", "How many ways to choose 2 of 5 players?", "10.", r`$\frac{5 \times 4}{2}$.`, after(joins(5, sides(5).concat(diagonals(5)), "10 joins"))),
        ask("Handshakes", "4 people all shake hands once. How many handshakes?", "6.", undefined, after(joins(4, sides(4).concat(diagonals(4)), "6 joins"))),
      ],
      basic: [
        ask("Order or not?", "A chairman and a secretary from 5 people. And a team of 2?", "20 and 10.", "Order matters only for the two posts.", after(columns(["posts", [[20, "20"]]], ["team", [[10, "10"]]]))),
        idea("Combinations", r`{}^nC_r = \frac{n!}{r!\,(n-r)!} = {}^nC_{n-r}`, ["Order matters: P. Order does not matter: C.", r`$ {}^nP_r = {}^nC_r \times r!$.`, r`$C(n,a) = C(n,b)$ means $a = b$ or $a + b = n$.`], row(1, 5, 10, 10, 5, 1)),
        q("2f3ff01e-5715-4768-9213-e82423ab69ea", after(row(1, 4, 6, 4, 1)), { faster: "The two lower numbers add to 20." }),
        q("b4509988-9247-432c-9857-bd3af66c5d34", { faster: r`$2n + (2n-7) = 3n$, so $n = 7$.` }),
      ],
      build: [
        ask("Must be in", "A team of 3 from 6 players, one of them always in. How many teams?", "10.", r`Choose 2 of the other 5.`, after(boxes(["in", "?", "?"], 0))),
        idea("Include and exclude", r`\text{always in: choose the rest} \qquad \text{never in: remove it first}`, ["At least one: total minus none.", "Several cases: count each and add."]),
        q("ed8034ae-da8d-46e8-abac-8d973ef6d053", after(boxes(["?", "?", "?", "?", "?"])), { trap: "Remove the player, then choose 5 from 7." }),
        q("11d9c946-f6b2-46a3-bb49-34337de44fc0", after(boxes(["3 bowlers", "8 others"], 0)), { trap: "Choose 3 of the 5 bowlers AND 8 of the 12 others." }),
        q("24d1c6ed-90df-4008-ae0d-931ec7dd0dca", after(columns(["all", [[252, "252"]]], ["no typist", [[6, "6"]]])), { faster: r`$ {}^{10}C_5 - {}^6C_5 = 252 - 6$.` }),
        q("0ec810a7-c5b1-4287-9c8e-1d2abb833b1b", after(squares({ across: ["0", "1", "2", "3"], down: ["ways"], inside: (a) => ["1", "144", "324", "16"][a] })), { trap: "Count 0, 1, 2 and 3 women from his side, then add." }),
      ],
      exam: [
        idea("Adding neighbours", r`{}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r \qquad \sum {}^nC_r = 2^n`, ["Pascal joins two into one, again and again.", "Odd ones add to half of all."], row(1, 4, 6, 4, 1)),
        q("c66653f3-1409-495d-899b-4e02269f1788", { faster: r`Pascal: $C(47,4) + C(47,3) = C(48,4)$, and so on up to $C(52,4)$.` }),
        q("2eabae93-573b-4381-9437-e9ac91547eb4", { trap: r`In NDA practice, 31 in 100 chose $2^{14} - 1$. Take away $ {}^{15}C_1 = 15$.` }),
        challenge("a846c906-ddc7-4ee2-ac0f-dd7ed7212fa4", { faster: r`Try $m = 3$: $n = 3$, so $C(3,2) = 3$. Only $3 \times C(4,4)$ gives 3.` }),
      ],
      close: [
        wrong("Order when there is none", r`A team of 2 from 5: $ {}^5P_2 = 20$`, r`A team has no order: $ {}^5C_2 = 10$.`, joins(5, sides(5).concat(diagonals(5)), "10 pairs")),
        recap("Order matters: P, else C.", "C(n, a) = C(n, b): a + b = n.", "At least one: total minus none.", "Cases: count each, then add."),
        ...homework("fb9f9bdf-f889-437a-8184-f32c867e922c", "0ab2f2f3-9a7d-4173-8040-bb21ac4a54d6", "17c5f073-a5f1-416b-8e28-5fb3193e6867", "fb1da918-4573-425f-ad29-7bdc02b5a74e", "b8439bb3-dfcb-4aee-8e7f-2d6b8130cd3a", "a27602ef-7482-4a3c-a4ef-bab44d610919"),
      ],
    },
    {
      title: "Lines, triangles, circles and sharing",
      goal: "Count lines, triangles and meeting points, and share items with bars.",
      recall: [
        ask("Lines", "4 points, no three in a line. How many straight lines join them?", r`$ {}^4C_2 = 6$.`, undefined, after(joins(4, sides(4).concat(diagonals(4)), "6 lines"))),
        ask("Triangles", "How many triangles from those 4 points?", r`$ {}^4C_3 = 4$.`, undefined, after(joins(4, sides(4), "4 points"))),
      ],
      basic: [
        ask("Diagonals", "How many diagonals does a pentagon have?", "5: 10 joins minus 5 sides.", undefined, after(joins(5, diagonals(5), "5 diagonals"))),
        idea("From n points", r`\text{lines} = {}^nC_2 \qquad \text{triangles} = {}^nC_3 \qquad \text{diagonals} = \frac{n(n-3)}{2}`, ["This holds when no three points are in a line.", "Diagonals: all joins minus the n sides."], joins(6, diagonals(6), "9 diagonals")),
        q("b9d16d23-e6a4-439b-bb11-d22b308f1a33", after(joins(10, diagonals(10).slice(0, 12).concat(sides(10)), "some of the lines", "Only some of the lines are drawn")), { faster: "10 × 9 ÷ 2 = 45." }),
        q("1cbb33fb-f641-4b4b-8c6e-1262bff5e9e9", { trap: "Lines are 190, not 380: AB and BA are one line." }),
      ],
      build: [
        ask("On one line", "3 points on a line and 1 off it. How many triangles?", "3.", r`$ {}^4C_3 - {}^3C_3$.`, after(onLine(3, 1))),
        idea("Points in a line", r`\text{triangles} = {}^nC_3 - {}^kC_3`, ["k points on one line make no triangle among themselves.", "Take away each line's own triples."], onLine(5, 3)),
        q("c434c6f1-80fd-4fcb-a7ee-5e8a471be282", after(onLine(7, 5)), { trap: "Take away 35 for the line of 7 points." }),
        q("a4dda453-7b70-4404-baa3-d1a8658cdf47", { trap: "In NDA practice, 39 in 100 chose 8. The change is C(n,2) = 10." }),
        q("445c48fe-564e-4590-a82e-e943440c957c", after(joins(10, sides(10), "10 sides")), { faster: r`$\frac{n(n-4)(n-5)}{6} = 50$.` }),
      ],
      exam: [
        idea("Meeting points of circles", r`\max = 2 \times {}^nC_2`, ["Two circles meet in at most 2 points.", "Two lines meet in 1 point.", "A line and a circle meet in 2."], twoCircles()),
        q("7c6aef5f-0b6f-4ad2-b984-66927e2360ce", after(twoCircles()), { faster: "10 pairs × 2 points = 20." }),
        q("16bd34fa-d0c6-4755-a0af-122bf13d7199", { trap: "Add the line pairs (6) and the line-circle meetings (8)." }),
        q("8c821298-fc15-4716-a230-db7e6c0b255c", after(row(1, 5, 10, 10, 5, 1)), { faster: r`Subsets up to $n$ are half of all: $4096 = 2^{2n}$.` }),
        challenge("e18dc70e-c34c-4f2a-b160-3b1258c1e237", { trap: "Do not forget 1: 1, y, z with yz = 210 gives 7 more sets." }),
      ],
      close: [
        wrong("Ignoring the line", r`12 points, 7 on a line: $ {}^{12}C_3$ triangles`, r`Take away $ {}^7C_3$: 220 − 35 = 185.`, onLine(7, 5)),
        recap("Lines C(n,2), triangles C(n,3).", "Diagonals: n(n − 3) ÷ 2.", "Points in a line: take away C(k,3).", "Circles: 2 points a pair."),
        ...homework("e3c83c3e-1f2e-4719-81aa-ec2e0992d2f9", "aacbd7c6-f6ed-4052-8218-b341acb42a1a", "f38046f2-e736-457b-8384-5ce83731cd32", "3f151275-74d7-4ea8-ad77-4d3831f2ad9f", "4e3c1f0c-9f89-44a2-824a-4c9b0d79bdd3", "0bb1e5e5-9eca-447d-882a-256c7c9cad27"),
      ],
    },
  ],
);
