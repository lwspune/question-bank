import { balls, box, branches, circle, columns, figure, numbers, pie, squares, venn, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const count = (from: number, to: number, mark: (n: number) => boolean, across = 10) =>
  numbers(Array.from({ length: to - from + 1 }, (_, i) => `${from + i}`), (v) => mark(+v), across);
const prime = (n: number) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((d) => n % d);
const die = (mark: (n: number) => boolean) => count(1, 6, mark, 6);

const SIX = ["1", "2", "3", "4", "5", "6"];
/** The 36 results of two dice with their sums, the ones that count shaded. */
const dice = (mark: (a: number, b: number) => boolean = () => false) =>
  squares({ across: SIX, down: SIX, shade: (a, d) => mark(a + 1, d + 1), inside: (a, d) => `${a + d + 2}` });

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
/** The 52 cards, one square each; suits from the top: spades, clubs, hearts, diamonds. */
const deck = (mark: (rank: string, suit: string) => boolean) =>
  squares({ across: RANKS, down: ["♠", "♣", "♥", "♦"], shade: (a, d) => mark(RANKS[a], "SCHD"[d]) });

/** People or letters in a row, the ones to watch marked. */
const row = (letters: string, watch: string) => numbers(letters.split(""), (v) => watch.includes(v), letters.length);

/** A point inside a circle: the half-radius disc is the part nearer the centre. */
const inner = () =>
  figure(
    "A circle of radius r with a smaller circle of radius r over 2 shaded inside it.",
    230,
    circle(280, 115, 110),
    circle(280, 115, 55, { fill: 0, step: 1 }),
    words(280, 115, "r/2", { bold: true, step: 2 }),
    words(410, 40, "radius r", { side: "start" }),
  );

/** A bar of all cases cut into the good and the bad, as two boxes. */
const share = (good: number, all: number, says: string) =>
  figure(
    `A bar cut to scale: ${good} of ${all}, ${says}.`,
    90,
    box(10, 20, 540, 40),
    box(10, 20, (540 * good) / all, 40, { fill: 0, step: 1 }),
    words(280, 76, says, { step: 1 }),
  );

/** First a bag, then a ball from it: each branch with its chance. */
const tree = (list: [string, string, [string, string][]][], mark: (a: string, b: string) => boolean = () => false) =>
  branches(list, mark);
const bayes = (causes: [string, string, string, string][]) =>
  tree(causes.map(([name, chance, yes, no]) => [name, chance, [["yes", yes], ["no", no]]]), (_, b) => b === "yes");

/** NDA Probability. From /notes/nda-maths/probability and the past questions. */
export const NDA_PROBABILITY = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Probability", slug: "nda-probability" },
  [
    {
      title: "Counting the chance",
      goal: "Count what you want and count everything, then divide.",
      recall: [
        ask("Primes", "Which numbers from 1 to 12 are prime?", "2, 3, 5, 7, 11.", undefined, after(count(1, 12, prime, 6))),
        ask("Simplify", r`$\frac{34}{50}$ in simplest form?`, r`$\frac{17}{25}$.`, undefined, after(share(17, 25, "17 of 25 parts"))),
      ],
      basic: [
        ask("One die", "A die is rolled once. What is the chance of a number more than 4?", r`$\frac13$.`, "5 and 6 are 2 of the 6 faces.", after(die((n) => n > 4))),
        idea("Count, then divide", r`P(E)=\frac{n(E)}{n(S)}`, ["All results must be equally likely.", "$P$ lies from 0 to 1.", "Odds against a : b means lose : win."], die((n) => n > 4)),
        q("4687b434-944f-4e7e-956b-288d72a96773", after(deck((k) => k === "A"))),
        q("79246897-e1cc-4edb-a675-5db7500632fd", after(deck((k) => k === "A")), { trap: "Cards are put back, so the 14th draw is like the first. Do not take away 13 cards." }),
        q("67e5923b-97ca-4507-aeb9-925bd47ae9fc", after(count(1, 50, (n) => n > 1 && !prime(n))), { trap: "1 is neither prime nor composite. Counting it gives 35 of 50.", faster: "Composites = 50 − 15 primes − the number 1 = 34." }),
      ],
      build: [
        ask("Or, without double count", "From 1 to 20, how many are multiples of 2 or 5?", "12.", "10 even, 4 fives, 2 in both (10 and 20): 10 + 4 − 2.", after(count(1, 20, (n) => n % 2 === 0 || n % 5 === 0))),
        idea("Neither, or a length", r`P(\text{not }A)=1-P(A)`, ["Neither: take away A or B from 1.", "A or B: add, then subtract both.", "A point in a shape: compare areas or lengths."], inner()),
        q("23f441bc-42fa-4fb2-9362-d2aaef087066", after(count(1, 50, (n) => n % 5 === 0 || n % 9 === 0)), { trap: "45 is divisible by 5 and by 9. Take it away only once.", faster: "Not allowed: 10 + 5 − 1 = 14. So 36 of 50." }),
        q("40ef1a76-c227-448c-bae7-03a5024e627d", after(inner()), { trap: "Nearer the centre is a smaller DISC. Compare areas: (1/2)² = 1/4, not 1/2." }),
        q("c03ad551-936e-4659-afbf-472f31cecbea", after(numbers(["M", "T", "W", "Th", "F", "S", "Su"], () => false, 7)), { trap: "31 days are 4 weeks and 3 days. So 3 of the 7 starting days work, not 2." }),
      ],
      exam: [
        q("44acb2c6-2d4d-4c9b-830e-d2b57f387274", after(count(1, 10, (n) => n > 1)), { trap: "At x = 1 the value is exactly 2, not more than 2.", faster: "Take n = 1: the only number fails, so the chance is 0. Only (n − 1)/n gives 0." }),
        q("5b92f476-1e7d-4399-88ec-a878de712ae6", after(share(94, 100, "94 numbers work")), { faster: "The first x that works is 7 (49 + 7 = 56). So 7 to 100: 94 numbers." }),
        q("7d52a203-8d35-4c5c-8fc5-e15db94bec2d", after(deck((k, s) => s === "S" || k === "A")), { trap: "Odds against are lose : win, so 9 : 4. The winning chance is 4/13.", faster: "13 spades + 3 other aces = 16 winning cards." }),
        challenge("d45daf7b-de88-4788-914d-87b4b0b8c91f", after(count(1, 50, (n) => n >= 2 && n <= 48)), { trap: "n = 1, 49 and 50 all fail. Dropping only 1 and 50 gives 24/25." }),
      ],
      close: [
        wrong("Counting one card twice", r`Spade or ace: $13+4=17$ cards`, r`The ace of spades is in both: $13+4-1=16$.`, deck((k, s) => s === "S" || k === "A")),
        recap("Chance = wanted ÷ all.", "Or: add, then subtract both.", "Neither: 1 minus the or.", "For a point, compare areas."),
        ...homework("174f7b4e-ed5f-4ea7-9115-0905903cdbe1", "177578a5-5b2f-4a8d-be28-825484ebd5b4", "fc62bfb9-a9a1-4f3d-9601-b529d1472ad8", "9f05e2ac-02e3-489d-975b-8f34649272f0", "625e21e8-8ea6-4873-90a1-28f2764a93ba"),
      ],
    },
    {
      title: "Dice",
      goal: "Read any two-dice or three-dice question from a count of ways.",
      recall: [
        ask("How many?", "Two dice are thrown. How many results are there?", "36.", "Each die has 6 faces: 6 × 6.", after(dice())),
        ask("Sum of 4", "Which results give a sum of 4?", "(1,3), (2,2), (3,1): 3 of them.", undefined, after(dice((a, b) => a + b === 4))),
      ],
      basic: [
        ask("Best sum", "Which sum of two dice comes most often, and how often?", "7, six times.", undefined, after(dice((a, b) => a + b === 7))),
        idea("The table of 36", r`n(S)=6^2=36`, ["(2,3) and (3,2) are two results.", "Ways of sum 2 to 12: 1,2,3,4,5,6,5,4,3,2,1.", "Count the ways, divide by 36."], dice()),
        q("711f2a02-ef39-4c5f-b9df-06ade1921ac6", after(dice((a, b) => a + b === 7))),
        q("0908d1e4-d45d-42b2-9747-da903b0574f4", after(dice((a, b) => a + b === 8 || a + b === 9)), { faster: "Count what you do not want: 5 + 4 = 9 results. So 27/36." }),
        q("224e66e5-038e-4e71-b396-8d056f36b036", after(dice((a, b) => a + b > 7)), { trap: "Strictly greater than 7 leaves 7 out. With 7 in you get 21/36." }),
      ],
      build: [
        ask("Neither one", "Ways to get a sum of 5? And of 7?", "4 and 6.", undefined, after(dice((a, b) => a + b === 5 || a + b === 7))),
        q("9b36dbd5-e618-403e-8192-d36eeb06a0ce", after(dice((a, b) => a + b !== 5 && a + b !== 7)), { faster: "5 has 4 ways, 7 has 6 ways. So 26 of 36 are left." }),
        q("6bf359fa-b3e8-4dd3-94b6-10b0bf1adb92", after(dice((a, b) => prime(a + b))), { trap: "Do not forget sum 2 (one way). The primes are 2, 3, 5, 7, 11.", faster: "Ways: 1 + 2 + 4 + 6 + 2 = 15 of 36." }),
        q("841cf73b-50e8-498e-9057-a10a7cbd4495", after(squares({ across: ["R", "R", "B", "B", "Y", "W"], down: ["R", "R", "B", "B", "Y", "W"], shade: (a, d) => "RRBBYW"[a] === "RRBBYW"[d] })), { trap: "Same colour can happen four ways: add red, black, yellow and white.", faster: "Faces per colour are 2, 2, 1, 1: 4 + 4 + 1 + 1 = 10 of 36." }),
        q("8db32b86-9f54-4e3b-a515-2427066b9006", after(dice((a, b) => b > a)), { trap: "6 doubles are neither higher nor lower, so it is not 1/2.", faster: "36 − 6 doubles = 30, half go each way: 15/36." }),
      ],
      exam: [
        idea("Three or four dice", r`n(S)=6^3=216,\quad 6^4=1296`, ["Count from the end: 18 has 1 way, 17 has 3, 16 has 6, 15 has 10.", "The low end is the same: 3 has 1, 4 has 3."], columns(["18", [[1, "1"]]], ["17", [[3, "3"]]], ["16", [[6, "6"]]], ["15", [[10, "10"]]])),
        q("067c3c32-1bdc-41ab-a913-5bb7b178db2d", after(columns(["18", [[1, "1"]]], ["17", [[3, "3"]]], ["16", [[6, "6"]]], ["15", [[10, "10"]]])), { faster: "From the top: 1 + 3 + 6 + 10 = 20 of 216." }),
        q("df016e2e-f8f6-4ecf-bc66-05c5737a5b11", after(share(20, 1296, "20 of 1296")), { trap: "Four dice have 6⁴ = 1296 results, not 216.", faster: "Give each die 1, share 3 more among 4 dice: C(6,3) = 20." }),
        q("e07be138-b52e-4827-856c-a9a2b2e536ba", after(columns(["4", [[3, "3"]]], ["9", [[25, "25"]]], ["16", [[6, "6"]]])), { trap: "The squares from 3 to 18 are 4, 9 and 16. Do not miss 16." }),
        challenge("d2118447-3a73-4eae-8aa5-14395cface6d", after(die((n) => n === 1)), { trap: "1 is neither prime nor composite, so one die must show 1.", faster: "3 primes × 2 composites × 1, in 6 orders: 36 of 216." }),
      ],
      close: [
        wrong("Unordered pairs", r`$(2,3)$ and $(3,2)$ are one result: 21 results`, "They are different results. There are 36.", dice((a, b) => a + b === 5)),
        recap("Two dice: 36 ordered results.", "Sum 7 has the most ways, 6.", "Neither: subtract what you do not want.", "3 dice: count from the ends."),
        ...homework("60ef8f84-afba-49bf-9445-73868e6bc12d", "af54fbb2-37dc-451d-8614-c073e8a4cc23", "5a7b8ed1-427b-4e99-b161-c4deae9db151", "a2b58297-cace-4399-9835-20d7acad7ab2", "30894999-f75e-4b31-b583-d1affac8bc11"),
      ],
    },
    {
      title: "Choosing together",
      goal: "When things are picked together, use combinations above and below.",
      recall: [
        ask("Choose 2", "How many ways to choose 2 of 5?", "10.", r`$\frac{5\times4}{2}$.`, after(numbers(["12", "13", "14", "15", "23", "24", "25", "34", "35", "45"], () => false, 5))),
        ask("Choose 2 of 15", "What is $^{15}C_2$?", "105.", r`$\frac{15\times14}{2}$.`, after(balls(["balls", 15]))),
      ],
      basic: [
        ask("Pick two", "3 red and 2 blue balls. You pick two together. Chance both are red?", r`$\frac{3}{10}$.`, "3 red pairs of 10 pairs.", balls(["red", 3], ["blue", 2])),
        idea("Choose, then divide", r`P=\frac{{}^aC_r}{{}^nC_r}`, ["Picked together: order does not count.", "Use the same kind of count above and below.", "Two kinds: multiply their choices."], balls(["red", 3], ["blue", 2])),
        q("87c35551-91ac-4f6c-be25-bb0e46b24645", after(numbers(["M1 M2", "M1 W1", "M1 W2", "M2 W1", "M2 W2", "W1 W2"], (v) => v === "W1 W2", 3))),
        q("42754a09-d149-48c5-8089-bedaf230e6ca", after(numbers(["M1 M2", "M1 W1", "M1 W2", "M2 W1", "M2 W2", "W1 W2"], (v) => v.includes("M") && v.includes("W"), 3)), { faster: "One man and one woman: 2 × 2 = 4 of the 6 pairs." }),
        q("c47687bf-2230-4093-85ae-1e93995a5f7b", balls(["boys", 2], ["girls", 2])),
        q("6f767ca5-0587-40f8-bf2e-63eff43a2f7c", balls(["white", 10], ["red", 5]), { faster: "One by one: 5/15 × 4/14 = 2/21." }),
      ],
      build: [
        ask("All of one kind", "A bag has 5 good and 5 bad bulbs. Three are picked. Chance all three are good?", r`$\frac1{12}$.`, r`$\frac{10}{120}$.`, balls(["good", 5], ["bad", 5])),
        q("246968b0-3542-48fd-95e9-3985dd189272", balls(["meet", 5], ["fail", 5]), { trap: "None will meet: all three must come from the 5 failing trucks.", faster: "5/10 × 4/9 × 3/8 = 1/12." }),
        q("ac46abfd-5238-4db6-b0ca-9770f10cc35a", balls(["real", 9], ["fake", 6]), { faster: "6/15 × 5/14 × 4/13 × 3/12 = 1/91." }),
        q("e870cc5d-ea0c-4cba-86df-1d57afaff8a7", balls(["black", 5], ["white", 4]), { trap: "Same colour means both black OR both white. Add the two counts." }),
        q("adf18aa7-9525-4e6c-b696-4c23e9662e37", balls(["white", 5], ["red", 6], ["blue", 4]), { trap: "One of each: multiply 5 × 6 × 4. Do not add them." }),
      ],
      exam: [
        q("596ed879-5ea8-4dbb-92dd-8fdc18329352", after(count(1, 10, prime)), { trap: "1 is not a prime. The primes are 2, 3, 5 and 7.", faster: "4/10 × 3/9 = 2/15." }),
        q("e81eef51-5295-4c88-9855-8fe774aa1c59", after(deck((k) => k === "7")), { faster: "After the first card, 3 of the other 51 have its value: 3/51." }),
        q("7b45bb44-aca3-4bce-b52a-dd1e0e5e6cfb", after(share(25, 49, "25 of the 49 left")), { trap: "Half is not right. Without putting back, it is a little more than half.", faster: "25 of the 49 numbers left have the other kind." }),
        challenge("4b80dbfa-83e4-4219-bbe4-7e5ee5be31e7", after(balls(["red", 3], ["other", 1])), { trap: "Two socks together: the total drops to n − 1 on the second.", faster: "Try the options: n = 4 gives 3/4 × 2/3 = 1/2." }),
      ],
      close: [
        wrong("Picking the same person twice", r`Both women: $\frac24\times\frac24=\frac14$`, r`$\frac24\times\frac13=\frac16$: one woman is already picked.`, balls(["men", 2], ["women", 2])),
        recap("Together: use combinations.", "Same colour: add the colours.", "One of each: multiply.", "Without putting back, the totals drop."),
        ...homework("e480e81d-caa3-430b-bd61-e4ccad4216b6", "373b075f-919a-4ea4-9e3e-97669c785e44", "e67d4760-5b1b-408a-9ec4-c16f5fcd437f", "94a7c37a-45d3-40e9-973f-f2dd05617619", "f94eaedd-a49a-45fc-9388-40d2378d1a24"),
      ],
    },
    {
      title: "Rows and orders",
      goal: "Chances for people and letters placed in a random order.",
      recall: [
        ask("In a row", "In how many ways can 4 people sit in a row?", "24.", r`$4!=4\times3\times2\times1$.`, after(row("ABCD", ""))),
        ask("Glue two", "A and B must sit together among A, B, C, D. How many ways?", "12.", "3! for the block, times 2 orders inside.", after(row("ABCD", "AB"))),
      ],
      basic: [
        ask("Side by side", "A, B, C, D sit in a row at random. Chance that A and B are together?", r`$\frac12$.`, r`$\frac{12}{24}$.`, after(row("ABCD", "AB"))),
        idea("Glue them into a block", r`P(\text{two together})=\frac{2(n-1)!}{n!}=\frac2n`, ["Glue them: one block.", "Multiply by the orders inside the block.", "Same letters: no order inside."], row("ABCD", "AB")),
        q("e1537b28-cd2b-479b-b465-68153b671c46", row("PQABCD", "PQ"), { faster: "Take n = 2: P and Q must be together, chance 1. Only 2/n gives 1." }),
        q("fe1840dd-b6ac-4294-bfbc-096521fc3d16", after(row("TTIIRUPA", "T")), { trap: "The two Ts are alike, and so are the two Is. Divide by 2! for each." }),
      ],
      build: [
        ask("No two together", "3 white balls in a row make how many places for black balls so no two blacks touch?", "4 places.", "One before, one after and two between.", after(row("BWBWBWB", "B"))),
        idea("No two together: use gaps", r`\text{gaps}={}^{(w+1)}C_b`, ["Place the others first.", "Choose different gaps for the ones kept apart.", "Divide by all ways of choosing places."], row("BWBWBWB", "B")),
        q("d5df120b-25a0-491e-ba6e-7c3f9e567c96", after(row("BWBWWBWWWW", "B")), { faster: "7 white make 8 gaps: C(8,3) ÷ C(10,3) = 56/120." }),
        q("6067bed0-195b-4a4a-883c-a27ef185fb73", after(row("137", "")), { trap: "1 + 3 + 7 = 11, so no number made from them divides by 3." }),
        q("0c8298cd-838c-44c8-a64b-5f8fe6893a40", after(row("1234", "1234")), { trap: "All correct is 1 way of 24. In NDA practice, 34 in 100 chose 23/24." }),
      ],
      exam: [
        q("6407ba8c-6f89-41f0-9f14-4999c0246adc", after(row("CVCVCVC", "V")), { trap: "Y is a consonant here: 4 consonants and 3 vowels, so it starts with a consonant.", faster: "Only places matter: vowels in 2, 4, 6. That is 1 of C(7,3) = 35." }),
        q("cff0dd34-2df0-45a6-9470-450a91ab307f", after(share(17, 72, "at least two share a month")), { trap: "At least two share = 1 − all three different.", faster: "1 − (11/12)(10/12) = 1 − 110/144 = 17/72." }),
        q("94310278-bf16-4eab-872f-b268dd57c776", after(row("HTHTHHTT", "H")), { faster: "Strings with no HH for 1, 2, 3, 4 tosses: 2, 3, 5, 8. So 8 of 16." }),
        q("cca686a8-b337-4350-9355-f496107f3983", after(row("TTTTH", "H")), { trap: "Only one order here: T T T T H. No 5C1 factor." }),
        challenge("82812244-4798-4991-8c1f-6d4b92156c02", after(columns(["2", [[8, "8/32"]]], ["3", [[4, "4/32"]]], ["4", [[4, "4/32"]]], ["5", [[3, "3/32"]]])), { trap: "Less than 6 means stopping at toss 2, 3, 4 or 5." }),
      ],
      close: [
        wrong("Same letters", r`TIRUPATI with TT glued: multiply by $2!$`, r`The two Ts are alike, so there is no $2!$.`, row("TTIIRUPA", "T")),
        recap("Together: glue into a block.", "Apart: use gaps.", "Alike letters: divide, never multiply.", "At least two the same: use 1 minus."),
        ...homework("1c525afc-b895-44b8-a1a9-4e9dcb24bcb1", "30a66ee9-3e26-4c91-9a3b-8b7abcdf28ad", "83c51ef6-344c-4daa-a1ed-f3de463005f4", "c082249f-6204-4258-a695-ba97880a498d", "5e364f29-fa2b-4385-b813-ca6891d23fe7"),
      ],
    },
    {
      title: "Not, or, neither",
      goal: "Build any event from P(A), P(B) and P(A and B).",
      recall: [
        ask("Not A", "P(A) = 0.4. What is P(not A)?", "0.6.", undefined, after(share(6, 10, "not A"))),
        ask("Club", "10 like tea, 8 like coffee, 3 like both. How many like at least one?", "15.", "10 + 8 − 3.", after(venn(["tea", 7], 3, ["coffee", 5]))),
      ],
      basic: [
        ask("Neither", "Of 20 students, 12 like Maths, 9 like Science, 5 like both. How many like neither?", "4.", "12 + 9 − 5 = 16, so 20 − 16.", after(venn(["Maths", 7], 5, ["Science", 4], 4))),
        idea("The union", r`P(A\cup B)=P(A)+P(B)-P(A\cap B)`, [r`Neither: $P(A'\cap B')=1-P(A\cup B)$.`, r`Disjoint events: the overlap is 0.`, "Draw two circles and fill the parts."], venn(["A", 7], 5, ["B", 4], 4)),
        q("175a05ca-d501-478f-80bc-c4c429bc3fe5", after(venn(["A", 4], 0, ["B", 3], 5, "/12"))),
        q("25a19b3d-c658-45d3-8ff9-8857a3bd734f", after(venn(["A", 1], 3, ["B", 3], 5, "/12")), { faster: "In twelfths: 1 − (4 + 6 − 3)/12 = 5/12." }),
        q("6fe6cb61-a8c1-45be-8579-f5e7b7a1a2cc", after(venn(["A", 1], 4, ["B", 2], 3, "/10"))),
      ],
      build: [
        ask("Only one of them", "In the tea and coffee club, how many like exactly one of the two?", "12.", "7 only tea and 5 only coffee.", after(venn(["tea", 7], 3, ["coffee", 5]))),
        idea("One part at a time", r`P(A\cap B')=P(A)-P(A\cap B)`, [r`Exactly one: $P(A)+P(B)-2P(A\cap B)$`, "Only B = union minus A."], venn(["A", 2], 3, ["B", 4], 1)),
        q("66fbab01-4b04-48aa-bcee-761821f5a9ae", after(venn(["A", 2], 1, ["B", 1], 2, "/6")), { faster: "B without A = union − A = 2/3 − 1/2." }),
        q("4230e7f4-f924-4168-83ac-4bc30f26c57b", after(venn(["A", 2], 3, ["B", 4], 1, "/10")), { faster: "The three parts are everything but both: 1 − 0.3 = 0.7." }),
        q("6d6bb23f-6207-45dc-b727-21b481e63ce1", after(venn(["A", 1], 3, ["B", 3], 5, "/12")), { trap: "A' or B misses only one part: A without B." }),
        q("b31e511a-0345-4770-9efb-e23a87fdd82a", after(venn(["laptop", 20], 48, ["desktop", 8], 24, "%"))),
      ],
      exam: [
        idea("Exclusive and exhaustive", r`P(A)+P(B)+P(C)=1`, ["Exclusive: no two happen together.", "Exhaustive: one of them must happen.", "Given ratios, share 1 in parts."], pie(["A", 9], ["B", 12], ["C", 8])),
        q("7705d2f2-6370-4bfc-8851-5e7097022bb2", after(pie(["A 9", 9], ["B 12", 12], ["C 8", 8])), { trap: "3P(C) = 2P(B) compares C with B, not with A.", faster: "Take P(A) as 9. Then B is 12 and C is 8. So 9/29." }),
        q("b4faca73-53c5-4637-8579-6e2763d88b47", after(pie(["A 4", 4], ["B 6", 6], ["C 3", 3])), { faster: "Take A = 4: B = 6 and C = 3. Total 13, so 4/13." }),
        challenge("9df462d8-dfd7-4e19-a646-86fe336c039d", after(pie(["A 30", 30], ["B 20", 20], ["C 15", 15], ["D 12", 12])), { faster: "LCM 60: parts 30, 20, 15, 12 of 77. So 77 P(A) = 30." }),
      ],
      close: [
        wrong("Adding without subtracting", r`$P(A\cup B)=P(A)+P(B)$ always`, r`Only when A and B are disjoint. Otherwise subtract $P(A\cap B)$.`, venn(["A", 2], 3, ["B", 4])),
        recap("Union = A + B − both.", "Neither = 1 − union.", "Exactly one takes both away twice.", "Exhaustive and exclusive: add to 1."),
        ...homework("e9f9e787-1df9-438d-97e1-8c18ec670c5e", "91afc2e8-b901-4fa3-977b-915e0536f09a", "6da3eca2-967e-4711-8e99-b5f5a550ef9e", "3a1f4dea-346a-4b34-b827-3a2f000c5bb9"),
      ],
    },
    {
      title: "Given that",
      goal: "When something is known, the list of results shrinks.",
      recall: [
        ask("Even only", "Among the even numbers from 1 to 10, what fraction are more than 4?", r`$\frac35$.`, "Even: 2, 4, 6, 8, 10. More than 4: 6, 8, 10.", after(count(1, 10, (n) => n % 2 === 0 && n > 4))),
        ask("A small division", "P(A and B) = 0.2 and P(B) = 0.5. What is P(A and B) ÷ P(B)?", "0.4.", undefined, after(share(4, 10, "0.4 of B"))),
      ],
      basic: [
        ask("The list shrinks", "A die shows an even number. What is the chance it is a 6?", r`$\frac13$.`, "Only 2, 4 and 6 are left.", after(die((n) => n === 6))),
        idea("Divide by what is known", r`P(A\mid B)=\frac{P(A\cap B)}{P(B)}`, ["The known event goes below.", r`$P(A\mid B)$ and $P(B\mid A)$ differ.`, "Find the overlap first."], die((n) => n % 2 === 0)),
        q("1a48c5c6-1c71-4bd1-a838-663c20493686", after(venn(["Maths", 2], 5, ["Stats", 0], 3, "/10"))),
        q("849ae393-e763-4251-9028-923c883a9c85", { trap: "First find the overlap: 0.5 × 0.4 = 0.2. Then divide by P(A) = 0.3." }),
        q("8e479860-7488-45ab-ac0d-1013490d3599", { trap: "“Not A” is given: P(A) = 0.3 and P(B) = 0.7." }),
      ],
      build: [
        ask("Given not A", "In a class 3 of 10 play chess. Of the 7 others, 4 play carrom. Chance of carrom, given no chess?", r`$\frac47$.`, "Look only at the 7.", after(share(4, 7, "4 of 7"))),
        idea("Outside a set", r`P(B\mid A')=\frac{P(B)-P(A\cap B)}{1-P(A)}`, ["Top: B without A.", "Bottom: everything outside A."], venn(["A", 1], 1, ["B", 3], 3, "/8")),
        q("f7fbf435-c86e-47f7-b4d4-8e300c0ae97c", after(venn(["A", 1], 3, ["B", 3], 5, "/12"))),
        q("7dea642f-7227-4310-b158-df633beb8e62", after(venn(["A", 3], 1, ["B", 1], 7, "/12"))),
        q("70844118-eebd-4561-9c53-c8d85e8f3cc8", after(venn(["A", 4], 1, ["B", 5], 0, "/10")), { trap: "A' and B' never together: A or B is sure, so the overlap is 0.1." }),
        q("5e49d3d1-b5f6-4fce-bc15-42d4b2949aa3", after(venn(["B", 3], 2, ["A", 0], 5, "/10")), { faster: "A is inside B: once A happens, B is sure, so P(B|A) = 1." }),
      ],
      exam: [
        idea("Dice given a condition", r`P(E\mid C)=\frac{n(E\cap C)}{n(C)}`, ["Keep only the results where C happens.", "Count E among them."], dice((a, b) => a + b === 8)),
        q("61731eaf-3347-41f1-9bad-7b820ea2eb38", after(dice((a, b) => a + b === 8)), { trap: "Divide by the 5 results with sum 8, not by 36." }),
        q("cf9da122-b2ee-4ce8-9173-8fe0c2299c92", after(dice((a, b) => a === 5 || b === 5)), { trap: "At least one 5 is 11 results, not 12: (5,5) counts once." }),
        q("9b067b56-4c17-4c18-ae60-a5f03a585d58", after(die((n) => n === 1)), { faster: "Three different faces out of six: a chosen face is in with chance 3/6." }),
        q("dce3763d-29e5-4f46-b504-f5a5edc8b335", after(die((n) => n === 6)), { faster: "Three of the six faces show: 6 is one of them with chance 3/6." }),
        challenge("f15ef72d-dedf-46fe-8eeb-cfa930124b28", { faster: "P(A|B) < P(A) means P(AB) < P(A)P(B). The same line gives P(B|A) < P(B)." }),
      ],
      close: [
        wrong("The wrong bottom", r`$P(A\mid B)=\dfrac{P(A\cap B)}{P(A)}$`, r`The known event goes below: $\dfrac{P(A\cap B)}{P(B)}$.`, die((n) => n % 2 === 0)),
        recap("Known event goes below.", "Find the overlap first.", "Dice: count inside the condition.", "A inside B: P(B|A) = 1."),
        ...homework("0d5c030b-d113-4671-86fb-b944133d47c7", "e712f6b6-799b-4d31-8a0f-f8d5d275f573", "a998b87a-6ea7-4c13-a193-e5eb17d27890", "1784d38a-4c5f-4000-9b0f-aaa4bce146bc"),
      ],
    },
    {
      title: "Bounds and statements",
      goal: "How big or small a chance can be, and how to judge statements.",
      recall: [
        ask("Disjoint", "A and B cannot happen together. What is P(A and B)?", "0.", undefined, after(venn(["A", 3], 0, ["B", 2]))),
        ask("Can they?", "P(A) = 0.7 and P(B) = 0.6. Can A and B be disjoint?", "No. 1.3 is more than 1.", undefined, after(venn(["A", 4], 3, ["B", 3], 0, "/10"))),
      ],
      basic: [
        ask("Must overlap", "In 10 students, 7 play cricket and 6 play chess. At least how many play both?", "3.", "7 + 6 − 10.", after(venn(["cricket", 4], 3, ["chess", 3], 0))),
        idea("Lowest and highest", r`\max(0,P(A)+P(B)-1)\le P(A\cap B)\le \min(P(A),P(B))`, ["Union is at least the bigger of the two.", "Union is at most P(A) + P(B), and never above 1."], venn(["A", 4], 3, ["B", 3], 0, "/10")),
        q("e8868ece-90da-469c-ac61-3d97b554dce8", after(venn(["A", 1], 5, ["B", 0], 2, "/8")), { trap: "Least union is the bigger one. Greatest overlap is the smaller one.", faster: "Put B inside A: union = P(A) = 3/4 and overlap = P(B) = 5/8." }),
        q("76ffef24-a655-458e-9b10-21b1b7f5854f", after(venn(["E", 2], 3, ["F", 4], 1, "/10")), { trap: "The union subtracts the overlap. Line 2 adds it." }),
      ],
      build: [
        ask("Can it be more?", "Is P(A or B) ever bigger than P(A) + P(B)?", "No. The overlap is only taken away.", undefined, after(venn(["A", 2], 3, ["B", 4]))),
        idea("Three events", r`P(\text{at least two})=\textstyle\sum P(A\cap B)-2P(A\cap B\cap C)`, [r`$\sum P(A\cap B)$ counts the middle three times.`, "We want it once, so take it off twice.", r`Also $P(A\cap B)\ge P(A)+P(B)-1$.`], venn(["A", 3], 2, ["B", 3])),
        q("8a8ce8d0-35d7-4b03-b9c4-8ec82dda1e03", after(venn(["A", 2], 3, ["B", 2], 0)), { trap: "Divide by P(B) = M, not by L." }),
        q("a0c4cef8-09fb-4ea4-833f-d06ccec303d4", { trap: "Both signs are flipped. Line I wants ≥ and line II wants ≤.", faster: "All three impossible: I says 0 ≤ −2. All sure: II says 1 ≥ 3. Both false." }),
        q("499c5d5e-492f-4f81-9888-eacec21bc2c0", { trap: "In NDA practice, 52 in 100 subtracted the triple once, not twice.", faster: "Make A, B, C sure: at least two has chance 1, and 3 − 2 × 1 = 1." }),
      ],
      exam: [
        q("0e9bc8db-5744-45aa-a450-a0cc6cb9c5b7", after(venn(["A", 2], 3, ["B", 4])), { trap: "A alone or B alone is exactly one: take the overlap twice." }),
        q("1781db50-479a-42c6-ae29-1913cddb6f51", after(venn(["A", 2], 3, ["B", 4])), { trap: "A without B is P(A) − P(A and B): take the overlap from A." }),
        q("231635ab-b2bc-43a5-affc-a2419520c300", { trap: "Disjoint events cannot add to more than 1: 0.6 + 0.6 = 1.2." }),
        q("1197f296-c85e-4c77-b8ee-7d11338b284a", { faster: "Set II is a set met with its own complement. It is empty, so II is false." }),
        q("48fd2332-42d2-4d6f-afb1-1ac1aba686db", after(venn(["A", 2], 4, ["B", 1], 3, "/10")), { trap: "Statement 1 is 1 − 0.2 = 0.8, not 0.9." }),
        challenge("907a197d-eac9-41fb-9101-79a99866283b", after(venn(["A", 2], 1, ["B", 3], 4, "/10"))),
      ],
      close: [
        wrong("A negative lower bound", r`$P(A)=0.3,\ P(B)=0.4$: least overlap $=-0.3$`, r`A chance cannot be below 0. The least overlap is $\max(0,\ -0.3)=0$.`, venn(["A", 3], 0, ["B", 4], 3, "/10")),
        recap("Overlap: from max(0, a+b−1) to min(a, b).", "Union: from the bigger one to a+b.", "At least two: take the triple off twice.", "Test a statement on sure or impossible events."),
        ...homework("03f08909-d732-4bb2-9722-5c955ab07768", "7f284e5e-9723-4abf-9978-2237a8542bb4", "98f7719d-639d-4ce7-8756-058debdad98a", "de49bfad-c5fd-4fa0-8f9d-791bc7386fc7"),
      ],
    },
    {
      title: "Independent events",
      goal: "Multiply chances that do not touch each other.",
      recall: [
        ask("Two coins", "Two coins are tossed. What is the chance of two heads?", r`$\frac14$.`, "HH is 1 of HH, HT, TH, TT.", after(numbers(["HH", "HT", "TH", "TT"], (v) => v === "HH", 4))),
        ask("Both", "A and B are independent, P(A) = 1/2, P(B) = 1/3. What is P(both)?", r`$\frac16$.`, undefined, after(share(1, 6, "one sixth"))),
      ],
      basic: [
        ask("Both miss", "A hits with chance 1/2, B with 1/3. They shoot alone. Chance both miss?", r`$\frac13$.`, r`$\frac12\times\frac23$.`, after(tree([["A hits", "1/2", [["B hits", "1/3"], ["B miss", "2/3"]]], ["A miss", "1/2", [["B hits", "1/3"], ["B miss", "2/3"]]]], (a, b) => a === "A miss" && b === "B miss"))),
        idea("Multiply", r`P(A\cap B)=P(A)\,P(B)`, ["Independent: one does not change the other.", "At least one: 1 minus all fail.", "Not A and B are independent too."], tree([["A yes", "p", [["B yes", "q"], ["B no", "1−q"]]], ["A no", "1−p", [["B yes", "q"], ["B no", "1−q"]]]])),
        q("2f81f939-8cb4-4625-9a2b-e20377bce02b", after(share(216, 1000, "0.216"))),
        q("ed1d3f00-5579-4e3e-abe5-d3f6807fa32f", after(numbers(["HH", "HT", "TH", "TT"], (v) => v.includes("H"), 4)), { faster: "1 − P(two tails) = 1 − 1/4." }),
        q("3816d58a-dc1f-42ce-a192-ada8606a4379", after(venn(["husband", 6], 1, ["wife", 4], 24)), { trap: "11/35 is at least one. Exactly one is 10/35." }),
        q("38b6aa6d-8a89-4ab1-bea7-5ed529f48649", after(share(3, 4, "solved: 3/4")), { faster: "They work alone, so all fail: 1/2 × 2/3 × 3/4 = 1/4. So 3/4." }),
      ],
      build: [
        q("9447471e-fd42-447f-b002-66d138a922f6", after(share(29, 32, "solved: 29/32")), { faster: "All fail: 1/2 × 1/4 × 3/4 = 3/32. So 29/32." }),
        q("ac85dfaa-be39-4187-8a78-3ea3ee32f718", { trap: "Work with fail chances: (1/2)(1/4)(1 − p) = 3/32." }),
        q("4739a578-de05-4d18-b2ae-03dceeeb1aad", { trap: "Odds against Y are 6 : 5, so Y solves with chance 5/11, not 6/11." }),
        q("b9d9ee0a-51b8-42c1-91a3-79c34a7cd09b", after(share(1, 8, "1 of 8"))),
        q("ed51a24a-c162-46ef-a72b-8f8cdaa6d8b9", after(tree([["X true", "4/5", [["Y true", "5/6"], ["Y false", "1/6"]]], ["X false", "1/5", [["Y true", "5/6"], ["Y false", "1/6"]]]], (x, y) => (x === "X true") !== (y === "Y true"))), { trap: "They disagree in two ways. Add both of them." }),
        q("6912848f-2634-4d96-8b63-fae03dcf1207", { trap: "In NDA practice, 55 in 100 chose 1/5. Find P(A) first from 0.6 = a + 0.4 − 0.4a." }),
      ],
      exam: [
        q("80b23020-9b3f-40b8-a0b9-438e49ffff3a", after(share(2, 10, "neither: 0.2")), { faster: "Neither = 0.2 = 0.7 × k. So k = 2/7." }),
        q("ed3dfbdf-a356-4272-aa20-81501d30c2d7", after(venn(["A", 2], 1, ["B", 1], 2, "/6")), { faster: "Sum 5/6 and product 1/6: 1/2 and 1/3. P(B) is the smaller." }),
        q("bb1309a0-e404-4ffe-9695-882609e3bd2c", after(venn(["A", 1], 1, ["B", 3], 3, "/8"))),
        q("6cdd16c2-6604-4480-8b51-8c60a2987399", after(venn(["X", 2], 1, ["Y", 3], 4)), { trap: "The two formulas are swapped. Exactly one takes pq off twice." }),
        challenge("f43ad3b1-2c0b-48ce-bdcd-31ec71c210b1", after(venn(["A", 4], 16, ["B", 64], 16, "%")), { faster: "P(AB) = 0.04 ÷ 0.25 = 0.16 = 4a², so a = 0.2 and b = 0.8." }),
      ],
      close: [
        wrong("Independent is not disjoint", "Independent events cannot happen together", r`Disjoint means $P(A\cap B)=0$. Independent means $P(A\cap B)=P(A)P(B)$.`, venn(["A", 2], 3, ["B", 4])),
        recap("Independent: multiply.", "At least one: 1 − all fail.", "Odds against a : b give b/(a+b).", "Two ways to disagree: add both."),
        ...homework("3986ef54-afdd-44be-9a36-754486880419", "acbd03b2-dd64-4c1e-9d73-6f173ae0004d", "9ca445a0-a52f-4acf-bed7-258f476317be", "e679ec60-e229-4312-b3c8-946ab2ca8ef6", "30993d13-0e4e-4249-9419-df91d439facd"),
      ],
    },
    {
      title: "Total chance and Bayes",
      goal: "Add the chances of every route, then turn the question round.",
      recall: [
        ask("Bag and ball", "You pick bag 1 with chance 1/2. From it, white has chance 3/5. Chance of bag 1 and white?", r`$\frac3{10}$.`, undefined, after(tree([["bag 1", "1/2", [["white", "3/5"], ["black", "2/5"]]]], (_, b) => b === "white"))),
        ask("Both at once", "P(B) = 0.6 and P(A|B) = 0.5. What is P(A and B)?", "0.3.", undefined, after(share(3, 10, "0.3"))),
      ],
      basic: [
        ask("Two bags", "Bag I: 1 white, 1 black. Bag II: 3 white, 1 black. Pick a bag, then a ball. Chance of white?", r`$\frac58$.`, r`$\frac12\cdot\frac12+\frac12\cdot\frac34$.`, after(tree([["bag I", "1/2", [["white", "1/2"], ["black", "1/2"]]], ["bag II", "1/2", [["white", "3/4"], ["black", "1/4"]]]], (_, b) => b === "white"))),
        idea("Add every route", r`P(A)=\sum P(B_i)\,P(A\mid B_i)`, ["One term for each cause.", "The causes add to 1.", "Multiply along a route, add the routes."], tree([["cause 1", "p₁", [["yes", "a₁"], ["no", "1−a₁"]]], ["cause 2", "p₂", [["yes", "a₂"], ["no", "1−a₂"]]]], (_, b) => b === "yes")),
        q("aef4ff5f-10cf-4cb5-b4ea-f50ee6e9524d", after(tree([["bag I", "1/2", [["white", "3/5"], ["black", "2/5"]]], ["bag II", "1/2", [["white", "5/8"], ["black", "3/8"]]]], (_, b) => b === "white"))),
        q("613a6ca1-4ab4-40e1-a2f0-cebd45f31907", after(bayes([["strike", "0.6", "0.65", "0.35"], ["none", "0.4", "0.15", "0.85"]])), { trap: "Use NOT on time: 0.65 and 0.15. The on-time numbers give 0.55." }),
        q("de5122c4-6e6d-4810-be7b-ca540086ab49", after(tree([["W in", "1/2", [["white", "4/6"], ["black", "2/6"]]], ["B in", "1/2", [["white", "3/6"], ["black", "3/6"]]]], (_, b) => b === "white")), { faster: "B has 3 + 1/2 = 3.5 white out of 6 on average." }),
      ],
      build: [
        idea("Turn it round (Bayes)", r`P(B_i\mid A)=\frac{P(B_i)\,P(A\mid B_i)}{P(A)}`, ["Top: the one route you want.", "Bottom: all routes that give A.", "Or count in whole numbers."], bayes([["X", "0.5", "0.02", "0.98"], ["Y", "0.3", "0.03", "0.97"], ["Z", "0.2", "0.05", "0.95"]])),
        q("35b1df9f-8c53-4b10-b3f5-7b4c209e5620", after(bayes([["X", "0.25", "0.02", "0.98"], ["Y", "0.35", "0.04", "0.96"], ["Z", "0.40", "0.05", "0.95"]])), { faster: "25×2 = 50, 35×4 = 140, 40×5 = 200. So 50/390 = 5/39." }),
        q("cc2d9eac-05a9-4a61-9027-c55ae285d2a5", after(bayes([["X", "0.5", "0.02", "0.98"], ["Y", "0.3", "0.03", "0.97"], ["Z", "0.2", "0.05", "0.95"]])), { faster: "50×2 = 100, 30×3 = 90, 20×5 = 100. So 100/290." }),
        q("06ff5d77-2531-4fdd-a390-847af5cc13c7", after(bayes([["faulty", "0.1", "0.95", "0.05"], ["good", "0.9", "0.45", "0.55"]])), { trap: "0.95 is the fall chance given faulty. The question asks the reverse.", faster: "In 1000 buildings: 95 faulty fall, 405 good fall. 95/500 = 0.19." }),
      ],
      exam: [
        q("545e9940-31f7-41fc-b517-ba4cdb378ba0", after(bayes([["knows", "0.9", "1", "0"], ["guess", "0.1", "1/4", "3/4"]])), { trap: "It asks for guessing, not knowing. 36/37 is the wrong way round." }),
        q("2b520d2f-2561-4c6d-bdc6-9832c7169e10", after(bayes([["fair", "1/2", "1/2", "1/2"], ["biased", "1/2", "3/4", "1/4"]])), { trap: "In NDA practice, 52 in 100 chose 1/2: that is before seeing heads." }),
        q("c4065546-a021-4ad4-ad06-cb1082686eeb", after(bayes([["2-head", "1/3", "1", "0"], ["fair", "1/3", "1/2", "1/2"], ["biased", "1/3", "3/4", "1/4"]])), { faster: "Coins are equally likely: head chances 4 : 2 : 3, so 4/9." }),
        challenge("569ef085-b8f1-4ea0-bed0-6190954cf1da", after(bayes([["knows", "p", "1", "0"], ["guess", "1−p", "1/m", "1−1/m"]])), { faster: "Put p = 1: he knows, so the answer is 1. Only mp/(1 + (m−1)p) gives 1." }),
      ],
      close: [
        wrong("The reverse chance", r`P(faulty | fell) = P(fell | faulty) $=0.95$`, "Divide the faulty route by all routes: 0.095 ÷ 0.5 = 0.19.", bayes([["faulty", "0.1", "0.95", "0.05"], ["good", "0.9", "0.45", "0.55"]])),
        recap("Multiply along a route.", "Add the routes for the total.", "Bayes: your route ÷ all routes.", "Whole numbers make it quicker."),
        ...homework("7b91a230-1ea7-4eee-a56e-4787f0ea262c", "d13f0ba1-d53f-4b83-8c98-59d7e533d121", "9fff6c64-8f60-4bed-9cc1-1d46a4d12c7d", "e6ec7fde-87be-41e5-b45c-c0f5e3100817", "3242fc62-b0b1-4359-ba2f-c96993575826"),
      ],
    },
  ],
);
