import type { LessonPicture } from "../types";
import { box, figure, numberLine, numbers, ring, squares, tree, venn, words } from "../figures";
import { bars, beats, split, withAnswer } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const after = (picture: LessonPicture) => withAnswer(picture);
const digits = (n: string, mark?: (value: string, at: number) => boolean) => numbers(n.split(""), mark);
const upTo = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `${from + i}`);

/** Each set of numbers inside the next. */
const sets = figure(
  "Boxes inside boxes: natural numbers inside whole numbers, inside integers, inside rational numbers, inside real numbers.",
  222,
  box(4, 4, 552, 214, { step: 5 }), words(16, 22, "real: √2, π", { side: "start", step: 5 }),
  box(24, 40, 440, 170, { step: 4 }), words(36, 58, "rational: ½, 0.35", { side: "start", step: 4 }),
  box(44, 76, 330, 126, { step: 3 }), words(56, 94, "integers: −2, −1", { side: "start", step: 3 }),
  box(64, 112, 230, 82, { step: 2 }), words(76, 130, "whole: 0", { side: "start", step: 2 }),
  box(84, 148, 190, 38, { fill: 0, step: 1 }), words(96, 167, "natural: 1, 2, 3", { side: "start", step: 1 }),
);
const share = (name: string, ...parts: [number, string][]) => bars(split(name, ...parts));

/** AFCAT Number System. From /notes/afcat-maths/number-system, shortened. */
export const AFCAT_NUMBER_SYSTEM = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Number System", slug: "afcat-number-system" },
  [
    {
      title: "Kinds of numbers",
      goal: "Name the smallest set a number belongs to, and spot primes, squares and cubes.",
      recall: [
        ask("Count", "You count mangoes. What is the first number you say?", "1. So natural numbers start at 1."),
        ask("Decimal", r`Write $\frac{7}{20}$ as a decimal.`, "0.35."),
      ],
      basic: [
        ask("Which are whole?", r`Look at $-2,\ 0,\ 7,\ \frac12$. Which are whole numbers?`, "0 and 7.", undefined, after(numberLine(-3, 8, [-2, "−2"], [0, "0"], [0.5, "½"], [7, "7"]))),
        idea("Boxes inside boxes", r`\mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}`, ["Natural: 1, 2, 3 and on.", "Whole: add 0.", "Integers: add −1, −2 and on.", "Rational: all fractions. Real: everything on the line."], sets),
        q("03bda561-9a68-4094-93a9-3709645739cc", after(sets)),
        q("cd60c1bc-7a9a-41c6-88a2-efb636c002e2", after(sets)),
        q("29b3f2d3-5faa-4869-8d8b-8649aa685498", after(sets)),
      ],
      build: [
        ask("Fraction or not?", "Is 0.454545… a fraction?", r`Yes: $\frac{5}{11}$. A decimal that repeats is a fraction.`),
        idea("Stops, repeats, or neither", undefined, ["Stops or repeats: rational.", "Goes on with no pattern: irrational, like √2 and π.", "√9 is 3, so it is rational.", r`$\frac{22}{7}$ is rational. It is only close to π.`]),
        worked("Does it stop?", r`Does $\frac{7}{40}$ stop as a decimal? And $\frac{7}{30}$?`, [r`$40 = 2 \times 2 \times 2 \times 5$: only 2s and 5s.`, r`$30 = 2 \times 3 \times 5$: there is a 3.`], r`$\frac{7}{40}$ stops: 0.175. $\frac{7}{30}$ repeats.`, tree(40)),
        ask("Find the odd one", r`Which is irrational: $\sqrt{16},\ \frac{2}{7},\ \sqrt{5},\ 0.333…$?`, r`$\sqrt5$.`),
      ],
      exam: [
        ask("Two factors only", "Write the numbers from 1 to 20 that have exactly two factors.", "2, 3, 5, 7, 11, 13, 17, 19.", undefined, after(numbers(upTo(1, 20), (n) => ["2", "3", "5", "7", "11", "13", "17", "19"].includes(n)))),
        idea("Prime or not", r`\text{test only primes up to } \sqrt{n}`, ["Prime: exactly two factors.", "1 is not prime. 2 is the only even prime.", "For 97 test 2, 3, 5, 7. Then stop."], numbers(upTo(1, 20), (n) => ["2", "3", "5", "7", "11", "13", "17", "19"].includes(n))),
        q("075d1ee8-4c3c-494c-a54f-e0db5f792b78", after(numbers(upTo(1, 20), (n) => ["2", "3", "5", "7", "11", "13", "17", "19"].includes(n)))),
        q("004e14c3-30f4-4fc4-a20a-b713e1ce239f", after(numbers(upTo(91, 100), (n) => n === "97"))),
        ask("Looks prime", "Is 221 prime?", r`No: $221 = 13 \times 17$. $\sqrt{221}$ is under 15, so 13 is the last one to test.`, undefined, after(tree(221))),
        idea("Squares and cubes", undefined, ["Squares: 1, 4, 9, 16, 25, 36 …", "Cubes: 1, 8, 27, 64, 125, 216 …", "A square never ends in 2, 3, 7 or 8."], squares({ across: ["1", "2", "3", "4", "5"], down: ["1", "2", "3", "4", "5"], shade: () => true, note: "5 × 5 = 25" })),
        q("b1ea52ea-34c4-4cbf-8e88-de0f7d258b50"),
      ],
      close: [
        wrong("1 is not a prime", "1 divides only by itself, so it is prime", "A prime has two factors. 1 has one."),
        recap("Natural from 1, whole from 0.", "Stops or repeats: rational.", "Prime: two factors. Test up to the root."),
        ...homework("e637959f-729e-4f69-a3e0-46f58d961392", "10237f96-ee75-4a52-9d62-b8e200c873fe", "2af29066-1293-470c-b07b-d91366331539", "1a12dc56-ad91-499c-b5a5-a5aae4be7bf7"),
      ],
    },
    {
      title: "Divisibility rules",
      goal: "Tell if a number divides without dividing, and count the multiples in a range.",
      recall: [
        ask("Add the digits", "Add the digits of 4572.", "18.", undefined, after(digits("4572"))),
        ask("Last digit", "Which of 245, 348, 4785 is even?", "348."),
      ],
      basic: [
        ask("Only the end matters", "Does 4 divide 3578? You may look at only two digits.", r`No. The last two are 78, and $78 = 4 \times 19 + 2$.`, undefined, after(digits("3578", (_, i) => i >= 2))),
        idea("Rules for the last digits", undefined, ["2, 5, 10: look at one digit.", "4 and 25: look at two digits.", "8: look at three digits."], digits("3578", (_, i) => i >= 2)),
        ask("Why nines?", "Is 45 a multiple of 9? 54? 450? What do the digits add to?", "All are, and each adds to 9."),
        idea("Rules that add the digits", r`4 + 5 + 7 + 2 = 18`, ["3: the sum divides by 3.", "9: the sum divides by 9.", "Missing digit: lift the sum to the next multiple."], digits("4572", () => true)),
        q("52425f74-7183-4986-a4a1-eaae085a26c2", after(digits("4572", () => true))),
        q("b0df7f77-c29c-4580-a4b0-a388d8f84350", after(digits("4518", (_, i) => i === 2))),
      ],
      build: [
        ask("Two rules", "18 divides by 2 and by 6. Does it divide by 12?", "No. 2 and 6 share a 2."),
        idea("Break it into two parts that share nothing", r`6 = 2 \times 3 \qquad 12 = 3 \times 4 \qquad 18 = 2 \times 9`, ["Test both parts.", "12 is 3 and 4, not 2 and 6.", "15 is 3 and 5. 36 is 4 and 9."]),
        q("087121cc-95b7-44b2-86b8-3001e16003a5", after(digits("2346", (_, i) => i === 3))),
        q("d250bbc2-d16c-4b92-931f-2631b74db9f6", after(digits("1248", (_, i) => i >= 2))),
        ask("Rule for 11", "2728: from the right take 8 − 2 + 7 − 2. What do you get?", "11, so 11 divides 2728.", undefined, after(digits("2728", (_, i) => i % 2 === 1))),
        worked("What to add", "What is the least number to add to 100 so that 7 divides it?", [r`$100 = 7 \times 14 + 2$.`, "2 over. The next multiple needs 7 − 2."], "5", share("7", [2, "2"], [5, "add 5"])),
      ],
      exam: [
        ask("Count them", "How many multiples of 6 are there from 1 to 100?", r`16: $6 \times 16 = 96$.`, undefined, after(numbers(upTo(1, 100), (n) => Number(n) % 6 === 0))),
        idea("Count the multiples", r`\text{count} = n - m + 1`, [r`First one is $d \times m$, last one is $d \times n$.`, "The + 1 counts the first one too.", r`Sum = count × (first + last) ÷ 2.`]),
        q("5390ab78-da54-49bf-b84c-64b173f8e0cc", after(numberLine(100, 200, [102, "102"], [198, "198"]))),
        q("7e8a9317-5565-4b6c-bbc5-951f827ea790"),
        q("70d988e1-cfe7-4834-96e8-58fc050fccea", after(numbers(upTo(10, 99), (n) => Number(n) % 7 === 0))),
        q("100731cf-40e4-4aaf-b8b9-0d1fb5fafd26"),
        challenge("f6ddf9ad-21ea-4975-a269-c3c94488a7f2", after(digits("935127", (_, i) => i % 2 === 1))),
      ],
      close: [
        wrong("Count both ends", r`14 to 98 in sevens: $14 - 2 = 12$ of them`, r`$7 \times 2$ to $7 \times 14$: $14 - 2 + 1 = 13$`),
        recap("Last digits: 2, 4, 5, 8, 10, 25.", "Digit sum: 3 and 9.", "Two parts that share nothing: 6, 12, 15.", "Count = last − first + 1."),
        ...homework("d403506b-dde3-484a-8611-f66e5abb7162", "ac57ac90-cf6c-4687-a608-7da2904f692b", "c94ca67a-10ee-409b-8cac-ed346c9c5bfb", "5123f93d-f31b-4bb5-b14b-e0e7a7913fd0"),
      ],
    },
    {
      title: "Prime factors and divisors",
      goal: "Break a number into primes, then read its divisors without listing them.",
      recall: [
        ask("Smallest prime", "What is the smallest prime that divides 45?", "3."),
        ask("Powers", r`Write $2 \times 2 \times 2 \times 5 \times 5$ with powers.`, r`$2^3 \times 5^2$.`),
      ],
      basic: [
        ask("Break it down", "Split 36 again and again. Stop when all parts are prime.", r`$2 \times 2 \times 3 \times 3$.`, undefined, after(tree(36))),
        idea("Prime factorisation", r`36 = 2^2 \times 3^2`, ["Divide by the smallest prime you can.", "Go on till a prime is left.", "Every number has only one such answer."], tree(36)),
        q("2009a5ce-2202-4534-9b54-28e80cb3ad70", after(tree(36))),
        q("071977cf-da68-43bc-8d1b-2ec0f6e112fb", after(tree(120))),
        q("9924be9f-d910-4ee1-ac55-5fc2a2d96290"),
        q("dd8a5942-b722-426d-a38d-eedb0d444d51", after(tree(264))),
      ],
      build: [
        ask("Read the tree", "Here is 360. How many different primes? How many primes in all?", "3 different: 2, 3, 5. 6 in all.", undefined, tree(360)),
        idea("What the powers tell", r`360 = 2^3 \times 3^2 \times 5^1`, ["Different primes: count the bases. 3.", "All primes: add the powers. 3 + 2 + 1 = 6."], tree(360)),
        q("4b000ea7-cb5d-4177-b7f7-91a3d72a1b5a", after(tree(360))),
        q("2cbd1e44-a517-493c-a736-95c7042135b2", after(tree(360))),
        q("fa91dd07-7923-497c-8ee4-38f9f98594c4", after(tree(72))),
      ],
      exam: [
        ask("Make a divisor", r`$36 = 2^2 \times 3^2$. How many ways to pick the power of 2? Of 3?`, "3 ways each: power 0, 1 or 2. So 9 divisors.", undefined, after(squares({ across: ["1", "2", "4"], down: ["1", "3", "9"], inside: (a, d) => `${2 ** a * 3 ** d}` }))),
        idea("Count the divisors", r`p^a q^b r^c \;\Rightarrow\; (a+1)(b+1)(c+1)`, ["Add 1 to each power. Multiply.", "Odd divisors: leave out the 2s.", "Even = all − odd."], squares({ across: ["1", "2", "4"], down: ["1", "3", "9"], inside: (a, d) => `${2 ** a * 3 ** d}` })),
        q("05aa8428-84e5-4276-bae4-2c81085755c9", after(squares({ across: ["1", "2", "4"], down: ["1", "3", "9"], inside: (a, d) => `${2 ** a * 3 ** d}` }))),
        q("8ea90cd1-8cce-4f89-882d-39c4d98bffe2", after(squares({ across: ["1", "3", "9"], down: ["1", "5"], inside: (a, d) => `${3 ** a * 5 ** d}` }))),
        q("865d13b8-f42f-467a-8324-6a8537950b4f", after(squares({ across: ["1", "3", "9", "5", "15", "45"], down: ["2", "4", "8"], inside: (a, d) => `${[1, 3, 9, 5, 15, 45][a] * 2 ** (d + 1)}` }))),
        q("984b468e-070d-4d7b-a553-52b042af577e", after(squares({ across: ["1", "2", "4"], down: ["1", "3"], inside: (a, d) => `${2 ** a * 3 ** d}` }))),
        challenge("cbed4b6c-94de-409a-a40d-76245f783d1d", after(tree(720))),
      ],
      close: [
        wrong("Add 1 before you multiply", r`$2^2 \times 3^2$: $2 \times 2 = 4$ divisors`, r`$(2+1)(2+1) = 9$ divisors`),
        recap("Divide by small primes first.", "Bases: different primes. Powers: all primes.", "Divisors: add 1 to each power, multiply.", "Odd divisors: forget the 2s."),
        ...homework("7359ab5b-ac7b-40c5-ba88-0dcdd73c781a", "9c26ba8f-ed7e-4a42-ada1-02c2af775854", "15a33b47-f664-4938-a78f-dc3bcf4bad51", "212f6377-cecd-4157-9aa7-79d6e8e2c82e"),
      ],
    },
    {
      title: "Common factors and multiples",
      goal: "Choose between HCF and LCM, and find them from the primes.",
      recall: [
        ask("Factors", "Write all factors of 12.", "1, 2, 3, 4, 6, 12.", undefined, after(numbers(upTo(1, 12), (n) => 12 % Number(n) === 0, 12))),
        ask("Multiples", "Write the first five multiples of 5.", "5, 10, 15, 20, 25."),
      ],
      basic: [
        ask("In both lists", "Factors of 24 and of 36. What is the biggest number in both lists?", "12. That is the HCF.", undefined, after(venn(["24", 2], 12, ["36", 3]))),
        idea("HCF: the biggest that divides both", r`24 = 2 \times 12 \qquad 36 = 3 \times 12`, ["Take the primes they share.", "Take the lower power of each.", "HCF 1 means co-prime."], venn(["24", 2], 12, ["36", 3])),
        q("eedc6c75-40cb-436b-a40d-ba5d6fea940a", after(venn(["24", 2], 12, ["36", 3]))),
        q("021c6e22-76f1-4b9e-98e8-2f617cf74151", after(venn(["30", 2], 15, ["45", 3]))),
        q("ab4b9bb9-38f0-4e15-b89c-dda7ad6e0ff5", after(venn(["15", 15], 1, ["28", 28]))),
      ],
      build: [
        ask("Two bells", "One bell rings every 6 seconds, one every 10. They ring together now. When next?", "After 30 seconds.", undefined, after(numbers(upTo(1, 30), (n) => Number(n) % 6 === 0 || Number(n) % 10 === 0))),
        idea("LCM: the smallest both divide", r`12 = 2^2 \times 3 \quad 18 = 2 \times 3^2 \;\Rightarrow\; 2^2 \times 3^2 = 36`, ["Take every prime you see.", "Take the higher power of each.", "“Together again” means LCM."], venn(["12", 2], 6, ["18", 3])),
        q("16753bc1-cad6-4c11-9e0d-37f5aab8e521", after(venn(["12", 2], 6, ["18", 3]))),
        q("91a42791-2664-4f0b-9009-0eb41145b4d6", after(beats(60, 6, 12, 15))),
        idea("HCF × LCM", r`\text{HCF} \times \text{LCM} = a \times b`, ["Only for two numbers.", "One number missing? Divide.", "HCF always divides LCM."], venn(["12", 2], 6, ["18", 3])),
        q("6502440b-a477-42a9-8169-28fce4bc4dac"),
        worked("The other number", "HCF 6, LCM 36. One number is 12. Find the other.", [r`$6 \times 36 = 216$.`, r`$216 \div 12$.`], "18", venn(["12", 2], 6, ["18", 3])),
      ],
      exam: [
        ask("One too many", "What is the smallest number above 1 that leaves 1 when divided by 6 and by 8?", "25: the LCM is 24, and 1 more.", undefined, after(numberLine(0, 26, [6, "6"], [12, "12"], [18, "18"], [24, "24"]))),
        idea("Same remainder", r`N = \text{LCM} + r`, ["Least number leaving r each time: LCM + r.", "Biggest number that leaves r: take r off each, then HCF."]),
        worked("Biggest divisor", "Which is the biggest number that divides 43 and 91 and leaves 7 each time?", ["43 − 7 = 36 and 91 − 7 = 84.", r`$36 = 12 \times 3$, $84 = 12 \times 7$.`], "12", venn(["36", 3], 12, ["84", 7])),
        ask("Can it be?", "HCF 5, LCM 36. Is there such a pair?", "No. 5 does not divide 36."),
        challenge("06511c4f-9dd7-46e9-9273-30aa55e57255", after(venn(["36", 3], 12, ["48", 4]))),
      ],
      close: [
        wrong("Which one do they want?", "Bells ring together: HCF", "A later time is a multiple: LCM"),
        recap("HCF: shared primes, lower powers.", "LCM: all primes, higher powers.", "HCF × LCM = the two multiplied.", "Cut into equal pieces: HCF. Meet again: LCM."),
        ...homework("717e774c-3395-4a3a-9961-defb2436fbc3", "5a154f5e-377e-4d82-ae47-1c2022329825", "90d3bdee-678e-497d-9be2-d20314c8a45c", "09ba216c-65fd-43a3-8965-124cc3defe52"),
      ],
    },
    {
      title: "Remainders",
      goal: "Move between number, quotient and remainder, and find the remainder of a big power.",
      recall: [
        ask("Share out", "47 sweets, 5 in a pack. How many packs, how many left?", "9 packs, 2 left.", undefined, after(share("47", ...Array.from({ length: 9 }, (): [number, string] => [5, "5"]), [2, ""]))),
        ask("Smaller", "You divide by 13. Can the remainder be 14?", "No. It is always less than 13."),
      ],
      basic: [
        ask("Build it back", "6 packs of 8 and 5 loose. How many?", "53.", undefined, after(share("53", ...Array.from({ length: 6 }, (): [number, string] => [8, "8"]), [5, "5"]))),
        idea("Number = divisor × quotient + remainder", r`N = d \times q + r, \quad 0 \le r < d`, ["d is what you divide by.", "q is how many full packs.", "r is what is left."], share("53", ...Array.from({ length: 6 }, (): [number, string] => [8, "8"]), [5, "5"])),
        q("85cb35fd-3772-436b-8461-23885a8060ca", after(share("53", ...Array.from({ length: 6 }, (): [number, string] => [8, "8"]), [5, "5"]))),
        q("82093f74-5b96-4005-a4e1-9a779cd808ce", after(share("98", ...Array.from({ length: 7 }, (): [number, string] => [13, "13"]), [7, "7"]))),
        q("34620b6d-e024-48ef-bbc5-d8ab5c7b52c2"),
        q("82abe65d-0da4-4c80-9e57-366f89316f1c"),
      ],
      build: [
        ask("Then add", "A number leaves 7 when divided by 9. Add 5. What is left now?", "7 + 5 = 12, one more 9 comes out, 3 left.", undefined, after(share("7 + 5", [9, "one more 9"], [3, "3 left"]))),
        idea("Work with remainders only", undefined, ["Adding numbers: add the remainders.", "Multiplying: multiply the remainders.", "Too big? Divide again."], share("7 + 5", [9, "one more 9"], [3, "3 left"])),
        q("c55aa28d-f818-47b3-87a7-11fc70ba0769", after(share("7 + 5", [9, "one more 9"], [3, "3 left"]))),
        q("1ae1ad50-0250-4db8-94df-99c7c793d763", after(share("4 + 3", [7, "one more 7"]))),
        q("41c54406-d069-48b0-b586-784853fce943", after(share("3 × 5", [6, "6"], [6, "6"], [3, "3 left"]))),
        q("7fed26fb-e7e5-4fae-a666-82181e9b301b", after(share("211", [210, "7 × 30"], [1, ""]))),
      ],
      exam: [
        ask("Watch the pattern", "Divide 3, 9, 27, 81 by 5. What is left each time?", "3, 4, 2, 1. Then it starts again.", undefined, after(ring(["3", "4", "2", "1"], "powers of 3 on 5"))),
        idea("Big powers go round", r`3^4 \text{ leaves } 1 \;\Rightarrow\; 3^{100} = (3^4)^{25} \text{ leaves } 1`, ["Make the base small first.", "List remainders until you get 1.", "Divide the power by the steps. Use what is left."], ring(["3", "4", "2", "1"], "powers of 3 on 5")),
        q("0b63187a-235b-48e5-93e7-8e70968a3d42", after(ring(["3", "4", "2", "1"], "powers of 3 on 5"))),
        worked("Not a full round", r`What does $2^{100}$ leave on 7?`, ["Remainders: 2, 4, 1. Three steps.", r`$100 = 3 \times 33 + 1$.`, "One step into the ring."], "2", ring(["2", "4", "1"], "powers of 2 on 7")),
        ask("One less", r`What does $10^7$ leave on 11?`, "10 is −1 here. An odd power gives −1, so 10."),
        q("27607498-c496-40b0-9abe-40e8d6715b5f"),
        challenge("4cc6fb6e-65ec-42a9-919d-92d16ba14b55", after(ring(["7", "5", "2", "3", "10", "4", "6", "9", "8", "1"], "powers of 7 on 11"))),
      ],
      close: [
        wrong("Keep it below the divisor", r`$3 \times 5 = 15$, so 15 is left on 6`, "15 holds two 6s: 3 is left"),
        recap("N = d × q + r.", "r is always less than d.", "Work with remainders, not the numbers.", "Powers go round. Find the 1."),
        ...homework("02fa3696-c021-4fa6-9d53-b6516b22b14f", "73b9e24b-82b0-45ed-9d1b-5e705e72e262", "b1ac1257-b115-4af2-9a12-5b26cdcd0f9a", "d156af81-6177-4aef-a751-eae4fce27cd5", "a57781ab-4a18-4edf-85ee-849252336b8a", "fc2ad833-5013-4118-811f-4d93b53a720e"),
      ],
    },
  ],
);
