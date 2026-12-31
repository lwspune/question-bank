import { balls, branches, numbers, squares } from "../figures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const count = (from: number, to: number, mark: (n: number) => boolean, across = 10) =>
  numbers(Array.from({ length: to - from + 1 }, (_, i) => `${from + i}`), (v) => mark(+v), across);
const prime = (n: number) => [2, 3, 5, 7, 11, 13, 17, 19, 23].includes(n);

/** Every result of n coins, the ones that count shaded. */
const coins = (n: number, mark: (heads: number, s: string) => boolean = () => false) => {
  const all = Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, k) => ((i >> (n - 1 - k)) & 1 ? "T" : "H")).join(""));
  return numbers(all, (s) => mark(s.replaceAll("T", "").length, s), n < 4 ? 4 : 6);
};
/** Five coins: how many of the 32 results have 0, 1, ... 5 heads. */
const five = (mark: (heads: number) => boolean) =>
  squares({ across: ["0", "1", "2", "3", "4", "5"], down: ["ways"], inside: (h) => `${[1, 5, 10, 10, 5, 1][h]}`, shade: mark });
/** The 36 results of two dice, the ones that count shaded. */
const dice = (mark: (a: number, b: number) => boolean = () => false, inside?: (a: number, b: number) => number) =>
  squares({ across: ["1", "2", "3", "4", "5", "6"], down: ["1", "2", "3", "4", "5", "6"], shade: (a, d) => mark(a + 1, d + 1), inside: inside && ((a, d) => `${inside(a + 1, d + 1)}`) });
const die = (mark: (n: number) => boolean) => count(1, 6, mark);

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const face = (k: string) => "JQK".includes(k);
/** The 52 cards, one square each; suits from the top: spades, clubs, hearts, diamonds. */
const deck = (mark: (rank: string, suit: string, value: number) => boolean) =>
  squares({ across: RANKS, down: ["♠", "♣", "♥", "♦"], shade: (a, d) => mark(RANKS[a], "SCHD"[d], a + 1) });
const red = (s: string) => "HD".includes(s);

/** Two balls one after the other from a bag of two colours. */
const twoDraws = (a: [string, number], b: [string, number], back: boolean, mark: (x: string, y: string) => boolean) => {
  const all = a[1] + b[1];
  const left = back ? all : all - 1;
  const gone = back ? 0 : 1;
  return branches(
    [
      [a[0], `${a[1]}/${all}`, [[a[0], `${a[1] - gone}/${left}`], [b[0], `${b[1]}/${left}`]]],
      [b[0], `${b[1]}/${all}`, [[a[0], `${a[1]}/${left}`], [b[0], `${b[1] - gone}/${left}`]]],
    ],
    mark,
  );
};

/** AFCAT Probability. From /notes/afcat-maths/probability, shortened. */
export const AFCAT_PROBABILITY = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Probability", slug: "afcat-probability" },
  [
    {
      title: "Chance of one pick",
      goal: "Find a chance by counting, and use not, or, and.",
      recall: [
        ask("Simplify", r`$\frac{5}{20}$ in its simplest form?`, r`$\frac14$.`, undefined, after(count(1, 20, (n) => n <= 5))),
        ask("Primes", "Which numbers from 1 to 10 are prime?", "2, 3, 5, 7.", undefined, after(count(1, 10, prime))),
      ],
      basic: [
        ask("Pick one", "A bag has 3 red balls and 1 blue. You pick without looking. What is the chance of red?", r`$\frac34$.`, "3 of the 4 balls are red.", balls(["red", 3], ["blue", 1])),
        idea("Count, then divide", r`P = \frac{\text{results you want}}{\text{all results}}`, ["All results must be equally likely.", "0: cannot happen. 1: sure to happen.", "It is never more than 1."], balls(["red", 3], ["blue", 1])),
        q("7718de4a-67b0-4cef-bc75-fea772bdd9a0"),
        q("d4bd910d-fe93-4923-a39a-674898640b33", after(count(1, 8, (n) => n % 2 === 0))),
        q("f9ef614d-5cf7-43b4-aa64-dde8efb4e2b2", balls(["men", 10], ["women", 5])),
        q("6214972c-482a-4104-bf79-62f5c3c3f895", after(count(1, 20, (n) => n % 5 === 0))),
        q("2c96df5e-d72c-466d-a374-62c24de16073", after(count(1, 25, (n) => Number.isInteger(Math.sqrt(n)), 9))),
        q("466e2b45-31f5-4ceb-96ed-61bac161f761", after(count(2, 10, prime))),
      ],
      build: [
        ask("Rain", "The chance of rain is 0.3. What is the chance of no rain?", "0.7. The two add to 1.", undefined, after(bars(["1", [[3, "rain 0.3"], [7, "no rain 0.7"]]]))),
        idea("Not, or", r`P(\text{not } A) = 1 - P(A)`, ["Not: take it from 1.", "Or: add, when both cannot happen together.", "Neither: count what is left."], bars(["1", [[3, "rain 0.3"], [7, "no rain 0.7"]]])),
        q("e7910d1e-e937-46ae-b5cd-165f52247d37", after(bars(["1", [[1, "0.25"], [3, "happens"]]]))),
        q("32f4da55-54df-48de-a675-1399cd983083", balls(["red", 5], ["blue", 3])),
        q("248de565-7967-4729-98bf-0b487bcb162b", balls(["green", 4], ["yellow", 6], ["white", 2])),
        q("fb2fe03b-2cd7-4473-aca4-7addd2e4bbc8", balls(["green", 4], ["yellow", 5], ["red", 6])),
        q("1c4e4c37-96ef-405b-acec-0c3e98882d70", balls(["white", 4], ["black", 5], ["red", 6])),
        q("cd426f9c-c261-47ec-ae92-602584df401a", balls(["red", 3], ["blue", 4], ["green", 5])),
      ],
      exam: [
        ask("Counted twice", "From 1 to 20, how many are multiples of 2 or 5?", "12: 10 + 4 − 2.", "10 and 20 are in both.", after(count(1, 20, (n) => n % 2 === 0 || n % 5 === 0))),
        idea("Or, and", r`P(A \text{ or } B) = P(A) + P(B) - P(\text{both})`, ["Cannot happen together: nothing to take off.", "And, when one does not change the other: multiply.", "At least one: 1 − none."], count(1, 20, (n) => n % 2 === 0 || n % 5 === 0)),
        q("58194879-faad-45bc-94dc-fe95a5d22ea9", after(bars(["1", [[4, "A 0.4"], [5, "B 0.5"], [1, ""]]]))),
        q("6bdcf091-58b7-454a-b25b-cd245fa55732", after(squares({ across: ["B 0.7", "", "", "", "", "", "", "", "", ""], down: ["A", "", "", "", "", "", "", "", "", ""], shade: (a, d) => a < 7 && d < 6 }))),
        worked("At least one", r`Two students solve a sum with chances $\frac12$ and $\frac13$. Chance that it is solved?`, [r`Both fail: $\frac12 \times \frac23 = \frac13$.`, r`Solved: $1 - \frac13$.`], r`$\frac23$`, after(squares({ across: ["A", "", ], down: ["B", "", ""], shade: (a, d) => a === 0 || d === 0, inside: (a, d) => (a === 0 || d === 0 ? "yes" : "no") }))),
        worked("Exactly one", "A passes with chance 0.8, B with 0.5. Chance that exactly one passes?", [r`Only A: $0.8 \times 0.5 = 0.4$.`, r`Only B: $0.2 \times 0.5 = 0.1$.`], "0.5", after(branches([["A yes", "0.8", [["B yes", "0.5"], ["B no", "0.5"]]], ["A no", "0.2", [["B yes", "0.5"], ["B no", "0.5"]]]], (a, b) => a.endsWith("yes") !== b.endsWith("yes")))),
      ],
      close: [
        wrong("All results", r`5 women, 10 men: $\frac{5}{10}$`, r`$\frac{5}{15} = \frac13$. Count everyone.`, balls(["men", 10], ["women", 5])),
        recap("Wanted ÷ all.", "Not: 1 − it.", "Or: add, take off both.", "And: multiply."),
        ...homework("c0fd3f72-f835-4cc5-9ad8-656282fc4bd6", "39f69be7-1b63-4845-8709-e5795f5f604e", "c2243f94-4e4f-4750-b40e-75f55c975eef"),
      ],
    },
    {
      title: "Coins",
      goal: "List or count the results of up to five coins.",
      recall: [
        ask("One coin", "What can one coin show?", "Head or tail: 2 results."),
        ask("Chance", "The chance of a head?", r`$\frac12$.`),
      ],
      basic: [
        ask("Two coins", "Toss two coins. How many different results?", "4. HT and TH are different.", undefined, after(coins(2))),
        idea("List them all", r`\text{all results} = 2^n`, ["2 coins: 4. 3 coins: 8. 4 coins: 16.", "Coins together or one after another: the same.", "Exactly, at least, at most: read twice."], coins(3)),
        q("f999c872-f932-4f9d-a509-0749a856ac5b", after(coins(2, (h) => h === 1))),
        q("95a37fa5-2c76-4b2b-a0d5-8a1b8f3bf922", after(coins(2, (h) => h >= 1))),
        q("a7d2337a-631d-4ded-bb3e-99a0198b0636", after(coins(2, (h) => h !== 1))),
        q("1361331a-d8ba-44fd-adc4-303cb8fc3fd3", after(coins(3, (h) => h === 1))),
        q("9d898932-449c-4281-b23d-01521ae19f02", after(coins(3, (h) => h > 1))),
      ],
      build: [
        ask("One tail", "4 coins, exactly 3 heads. How many ways?", "4. The one tail can be on any of 4 coins.", undefined, after(coins(4, (h) => h === 3))),
        idea("Choose the heads", r`P(k \text{ heads}) = \frac{{}^nC_k}{2^n}`, ["Choose which coins are heads.", r`$^4C_2 = 6$, $^5C_2 = 10$.`, "At least 3 of 4: add 3 and 4."], coins(4, (h) => h === 3)),
        q("7c95cd99-f8cb-43af-a72f-ff3aed8b6632", after(coins(4, (h) => h === 3))),
        q("6163da00-30d9-45b3-a7bd-50ba66fbbdc2", after(coins(4, (h) => h === 2))),
        q("1b41038f-e144-4915-8432-6dbcf08fb88f", after(coins(4, (h) => h >= 3))),
        q("07316352-c23d-4df4-8d6e-e56869f349a6", after(five((h) => h === 4))),
        q("c2bb4621-183e-47ff-a9fa-07fe58a056cb", after(five((h) => h >= 3))),
      ],
      exam: [
        ask("Only one is bad", "5 coins, at least one tail. How many of the 32 results fail?", "1: all heads.", undefined, after(five((h) => h < 5))),
        idea("Shortcuts", r`P(\text{at least one}) = 1 - \left(\tfrac12\right)^n`, ["A fixed order: multiply the halves.", "First head on toss 3: T, T, H.", "Given that: count only inside the condition.", "Unfair coin: use its own chances."], five((h) => h < 5)),
        q("a1f24da1-9fe3-4faa-bfe9-2b97c2379f0f"),
        q("e3735b18-8278-426b-8a93-47d408a872e3"),
        q("ccaf44c3-dd17-449e-843f-030590e932b7", after(coins(3, (_, s) => s === "TTH"))),
        q("3218cfce-cc2d-4101-b1db-f6adf1dedc71", after(branches([["H", "1/3", [["H", "1/3"], ["T", "2/3"]]], ["T", "2/3", [["H", "1/3"], ["T", "2/3"]]]], (a, b) => a !== b))),
        q("2f7c29e1-4d69-41fa-a449-793024aae2b9", after(coins(3, (h) => h >= 2))),
        challenge("672bd011-b6a1-44e9-a43b-016e90953a80", after(coins(4, (_, s) => s.endsWith("THH") && !s.startsWith("HHT")))),
      ],
      close: [
        wrong("HT is not TH", r`One head from two coins: $\frac13$`, r`HT and TH: $\frac24 = \frac12$`, coins(2, (h) => h === 1)),
        recap(r`$2^n$ results.`, "Exactly k: choose the places.", "At least one: 1 − none.", "Given: count inside."),
        ...homework("5b9b1ae6-8274-4778-a3c4-058f81181c2d", "eb2d7d9f-5003-492b-b442-b295110830d8", "10d84361-81c5-4f6a-bfaf-1c36b525d55c", "2ba12bcc-a71e-49da-9d00-173449aaf526", "4a68b92b-a0f0-4673-9b96-0702c51c9125", "1fe034be-b978-4c1b-9c7c-b292a9e117c5"),
      ],
    },
    {
      title: "Dice",
      goal: "Read any two-dice question off the 6 by 6 table.",
      recall: [
        ask("One die", "Which faces are prime?", "2, 3 and 5.", undefined, after(die(prime))),
        ask("Pairs", "Two dice: how many results?", "6 × 6 = 36.", undefined, after(dice())),
      ],
      basic: [
        ask("More than 4", "Which faces are more than 4? At least 4?", "5, 6. At least 4 adds the 4.", undefined, after(die((n) => n > 4))),
        idea("One die", r`P = \frac{\text{faces that fit}}{6}`, ["Write the six faces.", "Mark the ones that fit.", "1 is not a prime. 1 is a square."], die((n) => n > 4)),
        q("068b8b47-a661-48d2-882f-882d25af76c0", after(die((n) => n === 1 || n === 4))),
        q("fc58576d-d241-46d0-b8ec-59c252fa8eb3", after(die(prime))),
        q("0fd60227-3145-48e1-a4a5-2cdfc2c52959", after(die((n) => n % 3 === 0))),
      ],
      build: [
        ask("Sum 7", "How many ways can two dice add to 7?", "6: one in every row.", undefined, after(dice((a, b) => a + b === 7, (a, b) => a + b))),
        idea("The table of 36", r`\text{ways to make } s = 6 - |s - 7|`, ["(2, 5) and (5, 2) are two ways.", "7 has the most ways: 6.", "Doublet: both the same, 6 ways.", "Range of sums: add the ways."], dice((a, b) => a + b === 7, (a, b) => a + b)),
        q("a1034639-ae0e-484d-a0e5-c0acffd869ef", after(dice((a, b) => a + b === 7, (a, b) => a + b))),
        q("e7050989-285e-49bd-bbbb-437d1bfc10d1", after(dice((a, b) => a + b === 10, (a, b) => a + b))),
        q("cff8ce4e-626a-46e7-ac5e-9ab51f0524fe", after(dice((a, b) => a === b))),
        q("ce037a93-bc65-4e59-a04f-0b359a36d32a", after(dice((a, b) => a + b > 8, (a, b) => a + b))),
        q("400f3a8d-66b3-4b0e-a71d-e075d069bf4e", after(dice((a, b) => a * b === 12, (a, b) => a * b))),
        q("798f97cf-0056-4d4c-ac18-6848d3fc9e13", after(dice((a, b) => Math.abs(a - b) === 2, (a, b) => Math.abs(a - b)))),
      ],
      exam: [
        ask("No six", "Two dice. In how many results is there no 6?", "5 × 5 = 25.", undefined, after(dice((a, b) => a < 6 && b < 6))),
        idea("Die by die", r`P(\text{at least one 6}) = 1 - \left(\tfrac56\right)^n`, ["No 6: multiply 5/6 for each die.", "Exactly one: one row or one column, not both.", "Three dice: 216 results."], dice((a, b) => a === 6 || b === 6)),
        q("5b0f00a8-b6b4-4ff6-8dce-7649a5c65661", after(dice((a, b) => a === 6 || b === 6))),
        q("21a397a7-915b-41d8-9038-713d6a869ca7", after(dice((a, b) => a % 2 === 1 || b % 2 === 1))),
        q("eaf190f6-b8b0-443f-a7bc-b18a290f5af1", after(dice((a, b) => (a === 5) !== (b === 5)))),
        q("17fa22c8-fd07-4510-821e-257cd705026f"),
        q("a6c7be85-029a-44cc-9f89-62991d965555"),
        q("5247f57a-3869-48f6-9e6a-6d030003405d"),
        challenge("b735e077-8328-44e0-8e85-d85015ed664f"),
      ],
      close: [
        wrong("Two ways, not one", "Sum 3 has 1 way: 1 and 2", "2 ways: (1, 2) and (2, 1)", dice((a, b) => a + b === 3, (a, b) => a + b)),
        recap("One die: out of 6.", "Two dice: out of 36.", "Sum 7: 6 ways.", "At least one: 1 − none."),
        ...homework("5401cdec-a9fe-4546-916b-3cd3562447c5", "3b5a977e-0c5e-408f-a4a3-2473992dc501", "563f3e1d-26e9-43d1-81df-0e20c0405a6a", "94e7503e-dd22-49c5-91cf-778d647be8e0", "8d9e080d-cb43-4a0e-bed1-6188d0f74ddd", "67371690-9a58-4839-8671-84f205692e6b"),
      ],
    },
    {
      title: "Playing cards",
      goal: "Know the 52 cards, count without repeats, and draw two.",
      recall: [
        ask("The pack", "How many cards? How many suits? How many in a suit?", "52, 4 and 13.", undefined, after(deck(() => false))),
        ask("Colours", "Which suits are red?", "Hearts and diamonds.", undefined, after(deck((_, s) => red(s)))),
      ],
      basic: [
        ask("Count", "How many kings? How many red cards?", "4 kings, 26 red cards.", undefined, after(deck((k) => k === "K"))),
        idea("The pack as a table", r`\text{cards} = \text{suits} \times \text{ranks}`, ["Each rank: 4 cards.", "Face cards: J, Q, K. 12 in all.", "Ace: check if it counts as 1 or 14."], deck((k) => face(k))),
        q("da347c12-0e3c-483b-8079-88ce44b9b4a6", after(deck((k) => face(k)))),
        q("89b0aed7-35f3-4448-bf75-9d11945f5c21", after(deck((_, s) => !red(s)))),
        q("bbae8598-8d7a-4fff-8718-537d637ff85a", after(deck((_, __, v) => [2, 3, 5, 7].includes(v)))),
        q("b78e1f6b-652b-41e2-9ecc-3e4bf8ac10ef", after(deck((_, __, v) => v < 5))),
        q("c150a9f7-16b2-4089-9100-a402f2b33c7f", after(deck((k, s) => face(k) && red(s)))),
        q("d93c92a3-c474-410c-82b7-14c3f6d5a41a", after(deck((k, s) => s === "S" && !face(k)))),
      ],
      build: [
        ask("King or heart", "How many cards are a king or a heart?", "16, not 17. The king of hearts is one card.", undefined, after(deck((k, s) => k === "K" || s === "H"))),
        idea("Or", r`n(A \text{ or } B) = n(A) + n(B) - n(\text{both})`, ["Ask: can one card be both?", "Yes: take those off once.", "No: just add."], deck((k, s) => k === "K" || s === "H")),
        q("b74e503d-e6a2-43d1-bcb5-39fd1d1a92ff", after(deck((k) => k === "K" || k === "Q"))),
        q("474f7419-3ebd-48c8-bef5-cbba9132a314", after(deck((k, s) => k === "7" || s === "S"))),
        q("edbd7e51-35fb-45d0-9937-ecff97e96874", after(deck((k, s) => face(k) || s === "H"))),
        q("3eece08e-fe8c-4ddc-9bc6-6909a6e95f6a", after(deck((_, s) => s === "D" || !red(s)))),
        q("3fa3989c-7e12-4fc9-8f0e-198581b2d166", after(deck((k, s) => (k === "A" && !red(s)) || (k === "K" && red(s))))),
      ],
      exam: [
        ask("One ace gone", "The first card is an ace and stays out. Chance that the next is an ace?", r`$\frac{3}{51}$.`, "3 aces left in 51 cards.", after(branches([["ace", "4/52", [["ace", "3/51"], ["other", "48/51"]]]], (_, b) => b === "ace"))),
        idea("Two cards, or a smaller pack", r`P(A \text{ then } B) = P(A) \times P(B \text{ after } A)`, ["Put back: the second is still out of 52.", "Not put back: out of 51.", "Given a face card: the pack is now 12 cards."], branches([["ace", "4/52", [["ace", "3/51"], ["other", "48/51"]]]], (_, b) => b === "ace")),
        q("6b30df1f-9a2b-4695-ac43-4838fcc978a5", after(deck((k) => face(k)))),
        q("22912dbb-4d45-4b33-ba56-1a996450a789", after(deck((k, s) => k !== "A" && s === "H"))),
        q("c0dd6a4b-d8f3-4f75-83a7-3e67b4c88ed0", after(branches([["black", "1/2", [["black", "1/2"], ["red", "1/2"]]], ["red", "1/2", [["black", "1/2"], ["red", "1/2"]]]], (a, b) => a === "black" && b === "black"))),
        q("1d77d807-504d-482b-ab76-6d3b145f07a3", after(branches([["ace", "4/52", [["ace", "3/51"], ["other", "48/51"]]]], (_, b) => b === "ace"))),
        q("0529e0d5-9ca9-4311-a4f3-d97049d9493e", after(branches([["heart", "13/52", [["heart", "12/51"], ["other", "39/51"]]]], (_, b) => b === "heart"))),
        q("1c5c4536-0c8b-49a3-8e7e-5ff1601dd415"),
        challenge("5d966e70-acbf-4ebf-9b18-af9eb0f3ae79", after(branches([["club", "13/52", [["club", "12/51"], ["other", "39/51"]]]], (_, b) => b === "other"))),
      ],
      close: [
        wrong("One card, counted once", "7 or spade: 4 + 13 = 17", "4 + 13 − 1 = 16", deck((k, s) => k === "7" || s === "S")),
        recap("4 suits, 13 ranks.", "12 face cards.", "Or: take off the overlap.", "Not put back: 51 left."),
        ...homework("5ac448f8-a946-467c-88f1-27b477a306b0", "69ff56d2-2e47-49c1-96cd-71762b6cd70b", "40a6efe9-7c4e-40cb-bdf2-ef8888e00556", "75bb6cbc-0925-47bb-a53b-788d5a9d97b6", "31904c97-23f9-479b-a3c6-404a3fa0b775", "2c1bcea7-def7-44ec-bc90-b0c4f9926715"),
      ],
    },
    {
      title: "Balls one after another",
      goal: "Draw two or three balls, with and without putting back.",
      recall: [
        ask("One ball", "5 red, 3 blue. Chance of red?", r`$\frac58$.`, undefined, balls(["red", 5], ["blue", 3])),
        ask("And", r`Two coins, both heads?`, r`$\frac12 \times \frac12 = \frac14$.`),
      ],
      basic: [
        ask("One gone", "5 red, 3 blue. A red ball is taken out and kept. Chance of red now?", r`$\frac47$.`, "4 red in 7 balls.", after(balls(["red", 4], ["blue", 3]))),
        idea("Not put back", r`P(\text{red, then blue}) = \frac{r}{n} \times \frac{b}{n - 1}`, ["Second draw: one ball less.", "Same colour again: one less of it too.", "Multiply along the branch."], twoDraws(["red", 5], ["blue", 3], false, (x, y) => x === "red" && y === "blue")),
        q("d774f683-29b7-4de9-b607-da326783f57d", after(twoDraws(["red", 8], ["green", 4], false, (x, y) => x === "red" && y === "green"))),
        q("2f6ec4dc-16d5-4e71-a2b5-f2d32eec33cf", after(twoDraws(["red", 8], ["blue", 7], false, (x, y) => x === "red" && y === "blue"))),
        q("4abd99ae-099c-4b28-989d-cbc45c3025fe", after(twoDraws(["black", 7], ["red", 5], false, (x, y) => x === "black" && y === "black"))),
        q("f2845e31-68f9-475f-b9ed-8f7227e49c96", balls(["red", 5], ["blue", 5], ["green", 5])),
      ],
      build: [
        ask("Put it back", "5 red, 3 blue. A red ball is taken out and put back. Chance of red now?", r`Still $\frac58$.`, undefined, after(balls(["red", 5], ["blue", 3]))),
        idea("Put back", r`P(\text{red, } k \text{ times}) = \left(\frac rn\right)^k`, ["The bag is the same each time.", "One red and one blue: two orders, so add."], twoDraws(["red", 5], ["blue", 3], true, (x, y) => x !== y)),
        q("2f3ccb0b-68dd-4d8e-940e-63efc0f0a62f", after(twoDraws(["black", 5], ["white", 4], true, (x, y) => x === "black" && y === "black"))),
        q("d9e63487-363a-4651-b232-6ec0066214b7", balls(["white", 6], ["black", 4])),
        q("1ecc8a22-9afe-42de-a72e-3c53e35360d0", balls(["green", 7], ["yellow", 8])),
        q("da40071e-9462-4791-b0d6-23c4ceeee868", after(twoDraws(["red", 9], ["blue", 6], true, (x, y) => x !== y))),
      ],
      exam: [
        ask("Both blue", "3 red, 2 blue, two drawn and not put back. Chance that no red comes?", r`$\frac25 \times \frac14 = \frac{1}{10}$.`, undefined, after(twoDraws(["red", 3], ["blue", 2], false, (x, y) => x === "blue" && y === "blue"))),
        idea("At least one", r`P(\text{at least one red}) = 1 - P(\text{no red})`, ["Three ways count, one does not.", "So find the one and take it from 1.", "Told the first one? Start from there."], twoDraws(["red", 3], ["blue", 2], false, (x, y) => x === "red" || y === "red")),
        q("220c7550-0b96-4628-8c94-709be795febe", after(twoDraws(["white", 5], ["black", 7], false, (x, y) => x === "white" || y === "white"))),
        q("48906fff-ad85-4ac2-86d0-6e22862603ca", balls(["red", 6], ["green", 4])),
        q("3faf8ce8-aa58-41f2-864c-36430af0f112", after(balls(["red", 4], ["blue", 2], ["green", 3]))),
        challenge("e79b32ab-a9cb-4368-ad33-3fd927f0702a", balls(["white", 7], ["red", 5])),
      ],
      close: [
        wrong("One ball less", r`Both red of 5 in 8, not put back: $\frac58 \times \frac58$`, r`$\frac58 \times \frac47 = \frac{5}{14}$`, twoDraws(["red", 5], ["blue", 3], false, (x, y) => x === "red" && y === "red")),
        recap("Not put back: one less.", "Put back: the same.", "Any order: add the orders.", "At least one: 1 − none."),
        ...homework("f84117d3-6346-4270-9fa8-34a848e07609", "c101731d-24c0-4f4f-b513-95314248571e"),
      ],
    },
    {
      title: "Balls taken together",
      goal: "Use combinations for exactly, same, different and at least.",
      recall: [
        ask("Choose 2", r`$^5C_2$?`, r`$\frac{5 \times 4}{2 \times 1} = 10$.`),
        ask("Choose 3", r`$^6C_3$?`, r`$\frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$.`),
      ],
      basic: [
        ask("Pick a pair", "Balls A, B, C, D. How many pairs can you take?", r`6. That is $^4C_2$.`, "The order does not matter.", after(numbers(["AB", "AC", "AD", "BC", "BD", "CD"], () => true, 6))),
        idea("Choose from each colour", r`P = \frac{{}^aC_x \times {}^bC_y}{{}^nC_r}`, ["Bottom: choose r from all n.", "Top: choose from each colour, multiply.", "Together = one after another, not put back."], balls(["red", 6], ["blue", 4])),
        q("284dfe52-8466-41ab-af74-3f76d92bb7c3", balls(["white", 6], ["black", 4])),
        q("6443b098-9254-412f-960b-d8d71448baa0", balls(["red", 4], ["blue", 4], ["green", 3])),
        q("fa822493-794f-4202-a829-cc8094a68459", balls(["red", 4], ["blue", 3], ["green", 3])),
        q("8f9db4d9-95c2-4396-88e4-57d41b5ee305", balls(["yellow", 8], ["purple", 7])),
        q("043a9ad4-68a5-433b-866f-72574965c03d", balls(["red", 6], ["blue", 4], ["yellow", 4])),
      ],
      build: [
        ask("Same colour", "2 red, 2 blue. Take two. In how many ways are they the same colour?", "2: both red, or both blue.", undefined, balls(["red", 2], ["blue", 2])),
        idea("Same or different", r`P(\text{different}) = 1 - P(\text{same})`, ["Same: add over the colours.", "One of each: multiply the counts.", "Two balls: different = 1 − same."], balls(["red", 2], ["blue", 2])),
        q("1f509a39-2fbb-4b0e-ac7c-f54c45c0c023", balls(["red", 5], ["blue", 6], ["yellow", 4])),
        q("b6275575-edd8-4e8a-b3cf-60ebb529224b", balls(["red", 3], ["blue", 3], ["green", 3], ["white", 3])),
        q("7707d041-c774-4303-84c6-7ef8dc51b109", balls(["red", 3], ["blue", 3], ["green", 3])),
        q("326a5763-c9dd-40c5-a79b-d56da7a87d8b", balls(["blue", 6], ["red", 5], ["green", 4])),
        q("af1cd9f6-bb61-46fd-808e-44849438dae3", balls(["red", 5], ["green", 3], ["yellow", 2])),
      ],
      exam: [
        ask("At least 2", "Take 3 balls. 'At least 2 red' means which cases?", "2 red and 1 other, or 3 red.", undefined, after(bars(["exactly 2", [[2, "red red"], [1, "other", undefined, "idle"]]], ["all 3", [[3, "red red red"]]]))),
        idea("At least", r`P(\text{at least one}) = 1 - \frac{{}^{n-a}C_r}{{}^nC_r}`, ["Add the exact cases.", "Or 1 − the rest, if that is shorter.", "Do not cancel too early."], bars(["exactly 2", [[2, "red red"], [1, "other", undefined, "idle"]]], ["all 3", [[3, "red red red"]]])),
        q("dfccc3f6-9720-46dd-9f50-34034dfa3c51", balls(["red", 6], ["blue", 5], ["yellow", 4])),
        q("59d801ec-f5af-4a8c-bfc3-f96525e8b100", balls(["red", 6], ["blue", 5], ["green", 5])),
        q("a9e8ee9f-ff18-463a-9590-2afb413444d4", balls(["white", 7], ["black", 5])),
        q("8593a4b8-4892-4e91-a284-ed20989d8ec8", balls(["red", 7], ["blue", 5])),
        q("665b6a30-0fca-4648-a973-c7f8309e49d3", balls(["red", 4], ["blue", 4], ["green", 4])),
        challenge("b706af1b-aebd-4fe0-a640-18306526e35d", balls(["red", 4], ["white", 4], ["blue", 4])),
      ],
      close: [
        wrong("Multiply, do not add", r`1 red of 4 and 1 blue of 3: $4 + 3 = 7$ ways`, r`$4 \times 3 = 12$ ways`, squares({ across: ["B1", "B2", "B3"], down: ["R1", "R2", "R3", "R4"], shade: () => true })),
        recap("Bottom: choose from all.", "Top: choose from each colour.", "Same: add the colours.", "At least: add cases, or 1 − rest."),
        ...homework("35ea546f-d682-48ce-8126-a049444b3f97", "eed6c306-3095-430f-b08a-9a557611d4e8", "e7b64765-f1bf-41a4-9012-0dff58be4b8f", "c8264950-92b8-4405-b471-f54603913f48", "c148518d-fc67-4ded-bcc8-847c7b2e79f4", "6cc624b9-f907-45fa-8eeb-eba15eb91be4"),
      ],
    },
  ],
);
