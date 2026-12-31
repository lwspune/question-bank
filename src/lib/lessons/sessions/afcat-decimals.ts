import { areas, box, figure, grid, line, nest, numberLine, numbers, ring, squareCut, squares, tank, tree, words } from "../figures";
import { bars, equalParts, split, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const share = (name: string, ...parts: [number, string][]) => bars(split(name, ...parts));
/** Numbers written one under the other, each digit under its place. */
const places = (across: string[], rows: [name: string, digits: string[]][], shade?: (a: number, d: number) => boolean) =>
  squares({ across, down: rows.map(([name]) => name), inside: (a, d) => rows[d][1][a], shade });
const thousandths = ["1", "1/10", "1/100", "1/1000"];
/** Decimals lined up at the point, padded with zeros. */
const lined = (...list: string[]) => places(thousandths, list.map((n) => [n, [n.split(".")[0], ...n.split(".")[1].padEnd(3, "0")]]));
/** Some of the equal parts of one whole. */
const partOf = (some: number, all: number) =>
  bars([`${some} of ${all}`, Array.from({ length: all }, (_, i): [number, string, string, "idle"?] => (i < some ? [1, "", ""] : [1, "", "", "idle"]))]);
/** Tenths by tenths, cut out of one whole made of a hundred small squares. */
const tenths = (a: number, d: number) =>
  figure(
    `One whole cut into 100 small squares. A piece ${a / 10} across and ${d / 10} down covers ${a * d} of them.`,
    232,
    box(60, 28, 200, 200),
    Array.from({ length: 9 }, (_, i) => [line([80 + 20 * i, 28], [80 + 20 * i, 228]), line([60, 48 + 20 * i], [260, 48 + 20 * i])]).flat(),
    box(60, 28, 20 * a, 20 * d, { fill: 0, step: 1 }),
    words(60 + 10 * a, 14, `${a / 10}`, { step: 1 }),
    words(52, 28 + 10 * d, `${d / 10}`, { side: "end", step: 1 }),
    words(280, 128, `${a * d} of 100`, { side: "start", bold: true, step: 2 }),
  );
const tail = (a: number) => a > 0;

/** AFCAT Decimal and Fractions. From /notes/afcat-maths/decimal-and-fractions, shortened. */
export const AFCAT_DECIMALS = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Decimal and Fractions", slug: "afcat-decimals" },
  [
    {
      title: "Decimals, fractions and per cents",
      goal: "Read the place of a digit, and move between decimal, fraction and per cent.",
      recall: [
        ask("Paise", "Write 7 rupees 5 paise in rupees.", "₹7.05. Five paise is 5 hundredths."),
        ask("Shade", "A square has 100 boxes. 35 are shaded. What part is that?", r`$\frac{35}{100}$, or 0.35.`, undefined, after(grid([35, "shaded"]))),
      ],
      basic: [
        ask("Same digit, different value", "In 5.55, is each 5 worth the same?", "No. 5 ones, 5 tenths, 5 hundredths.", undefined, after(places(["1", "1/10", "1/100"], [["5.55", ["5", "5", "5"]]]))),
        idea("Places after the point", r`0.375 = \frac{3}{10} + \frac{7}{100} + \frac{5}{1000}`, ["First place: tenths. Then hundredths, thousandths.", "A zero holds a place. Count it.", "The last digit gives the name: 0.053 is 53 thousandths."], lined("0.375")),
        q("4a2a387b-00d5-4749-8435-d192e1becd04", after(places(thousandths, [["12.374", ["12", "3", "7", "4"]]], (a) => a === 2))),
        q("62c3be2f-b366-4dc2-adc8-627a81950413", after(places(["1/10", "1/100", "1/1000"], [["0.0345", ["0", "3", "4"]]], (a) => a === 1))),
        q("f08af067-0654-4433-82d0-9cd901bb169f", after(lined("0.053"))),
        q("7ff356ca-a1fb-4823-aaba-8d6dd9523125"),
      ],
      build: [
        ask("Half of a quarter", r`$\frac14 = 0.25$. What is half of it?`, r`$\frac18 = 0.125$.`, undefined, after(partOf(1, 8))),
        idea("Two ways to change", r`\frac{3}{25} = \frac{12}{100} = 0.12`, ["Fraction to decimal: make the bottom 10, 100 or 1000.", "Decimal to fraction: digits over 10, 100, 1000. Then cancel.", r`Know by heart: $\frac18 = 0.125$. The others are 3, 5, 7 times it.`], grid([12, "3 of 25"])),
        q("1f64a46c-3581-4e9f-82c5-4006813276bd", after(partOf(7, 8))),
        q("c4f66b75-22db-457b-91af-a0cabe2ebd16", after(partOf(3, 8))),
        q("bfc4e5da-afd5-481a-b5de-d6da0b3fecf3", after(partOf(5, 8))),
        worked("Cancel fully", "Write 2.36 as a fraction.", [r`$0.36 = \frac{36}{100} = \frac{9}{25}$.`, "The 2 stays in front."], r`$2\frac{9}{25}$`, grid([36, "9 of 25"])),
      ],
      exam: [
        ask("Of a hundred", "0.07 is how many per cent?", "7%. Not 70%.", undefined, after(grid([7, "0.07"]))),
        idea("Per cent means of 100", r`\text{change \%} = \frac{\text{change}}{\text{old}} \times 100`, ["Decimal to per cent: × 100, two places.", "Per cent to decimal: ÷ 100, two places.", "A change is always on the old value."], share("old 100", [100, "100"], [20, "+20"])),
        q("0a11e68a-5202-425d-a300-035784e01076", after(share("200", [25, "25"], [175, ""]))),
        q("16c06d3b-95e0-42d4-ad26-0e6591e6fc0c", after(share("300", [180, "180"], [120, ""]))),
        q("924d840e-89d9-4776-b7f4-04f15650be1d", after(share("200", [170, "170 left"], [30, "30"]))),
        q("be61242c-c36e-4dac-a4d5-797b20e894d3", after(bars(["old", [[400, "₹400"]]], ["new", [[320, "₹320"], [80, "−₹80", "", "idle"]]]))),
        challenge("7404a0dc-203b-4ad3-8b3d-711d5efa57ab", after(bars(["old", [[50, "50"]]], ["new", [[50, "50"], [25, "+25"]]]))),
      ],
      close: [
        wrong("Two places, not one", "0.05 = 50%", r`$0.05 = \frac{5}{100} = 5\%$`, grid([5, "0.05"])),
        recap("Tenths, hundredths, thousandths.", "Bottom 10, 100, 1000. Then cancel.", "Per cent: two places.", "Change is on the old value."),
        ...homework("321e9d83-42fd-4014-8d96-f6321dcb3a29", "0b9d0617-af56-424a-935f-0e4b6531e865", "de034a6b-9c3d-43c2-895f-fb75ba52d07b", "23a76a2d-8947-4e19-940c-485f6ccf1865", "f5fce0e7-53dd-4ba9-a5b4-71e9a4ac118e", "3a586b26-dc38-4c29-bc7e-dc575d1609e0"),
      ],
    },
    {
      title: "Recurring decimals",
      goal: "Tell if a fraction stops, and turn a repeating decimal into a fraction.",
      recall: [
        ask("Break it", "Which primes make 40?", "2 and 5 only.", undefined, after(tree(40))),
        ask("Divide", r`Divide 1 by 3. When does it stop?`, "It never stops: 0.333…"),
      ],
      basic: [
        ask("Stops or not", r`$\frac14$ and $\frac16$. Which one stops?`, r`$\frac14 = 0.25$ stops. $\frac16 = 0.1666…$ does not.`),
        idea("Look at the bottom", r`b = 2^m \times 5^n \;\Rightarrow\; \frac{a}{b} \text{ stops}`, ["Cancel first.", "Only 2s and 5s at the bottom: it stops.", "Any other prime: a block repeats for ever."], tree(20)),
        q("84a19f26-39d4-49f9-b389-d7c260907d5c", after(tree(8))),
        q("7f7dc22a-2805-4ae2-bb33-408780308ad4"),
        q("a928e91a-c303-4a52-8245-c68e934a1c38"),
        q("12156e2c-21a5-4670-93e8-9d4c622a949e", after(ring(["1", "4", "2", "8", "5", "7"], "1 ÷ 7 goes round"))),
      ],
      build: [
        ask("Make the tail go", "x = 0.777… What is 10x? Now take x away.", "10x = 7.777…, so 9x = 7.", undefined, after(places(thousandths, [["10x", ["7", "7", "7", "7"]], ["x", ["0", "7", "7", "7"]]], tail))),
        idea("Repeats from the start: over 9s", r`0.\overline{7} = \frac{7}{9} \qquad 0.\overline{36} = \frac{36}{99}`, ["The tails are the same, so they cancel.", "One digit repeats: 9. Two: 99. Three: 999.", "Then cancel the fraction."], places(thousandths, [["10x", ["7", "7", "7", "7"]], ["x", ["0", "7", "7", "7"]]], tail)),
        q("34aad1e9-eccb-429d-bae5-cac0790406d3", after(places(thousandths, [["10x", ["4", "4", "4", "4"]], ["x", ["0", "4", "4", "4"]]], tail))),
        q("1e8c73cd-ef4f-48fb-bd73-e3292691fa20", after(places(thousandths, [["100x", ["45", "4", "5", "4"]], ["x", ["0", "4", "5", "4"]]], tail))),
        q("09c04b3f-51e5-4d7a-a0f0-9aedde7ff81d", after(places(thousandths, [["100x", ["127", "2", "7", "2"]], ["x", ["1", "2", "7", "2"]]], tail))),
        q("118dd88a-8e7b-45bc-8316-820e4e6544be", after(ring(["1", "4", "2", "8", "5", "7"], "six digits repeat"))),
      ],
      exam: [
        ask("One digit stands still", "In 0.5888…, which digit does not repeat?", "The 5. So over 9 will not work."),
        idea("Some repeat, some do not", r`0.5\overline{8} = \frac{58 - 5}{90}`, ["Top: all digits once, minus the ones that stand still.", "Bottom: a 9 for each digit that repeats.", "Then a 0 for each digit that stands still."], places(["1", "1/10", "1/100", "1/1000"], [["100x", ["58", "8", "8", "8"]], ["10x", ["5", "8", "8", "8"]]], tail)),
        worked("Use it", r`Write $0.5888…$ as a fraction.`, [r`Top: $58 - 5 = 53$.`, "Bottom: one 9, one 0."], r`$\frac{53}{90}$`, places(["1", "1/10", "1/100", "1/1000"], [["100x", ["58", "8", "8", "8"]], ["10x", ["5", "8", "8", "8"]]], tail)),
        q("0272bb18-3886-4bcb-9dff-4f2c1acc1c9f", after(places(thousandths, [["100x", ["47", "7", "7", "7"]], ["10x", ["4", "7", "7", "7"]]], tail))),
        q("2e743251-82ed-493a-a2c8-c211986d7594", after(places(thousandths, [["100x", ["16", "6", "6", "6"]], ["10x", ["1", "6", "6", "6"]]], tail))),
        q("92c938fb-4e04-4e3b-a9f3-9cd227e4b9f7", after(places(thousandths, [["100x", ["83", "3", "3", "3"]], ["10x", ["8", "3", "3", "3"]]], tail))),
        worked("Two repeat, one does not", r`Write $0.1\overline{23}$ as a fraction.`, [r`Top: $123 - 1 = 122$.`, "Bottom: two 9s, one 0: 990.", "Cancel by 2."], r`$\frac{61}{495}$`),
      ],
      close: [
        wrong("Count the 0 as well", r`$0.5\overline{8} = \frac{58}{99}$`, r`$0.5\overline{8} = \frac{58 - 5}{90} = \frac{53}{90}$`),
        recap("Only 2s and 5s: it stops.", "All repeat: over 9s.", "Some stand still: take them off, add a 0."),
        ...homework("0ce5d170-f1be-4c22-a759-e77899af9269", "0fdf0733-d128-4a10-b7b3-a9196d49ae6b", "1397325b-6bb8-4cb2-acfc-10cc401fa8bc", "5a845102-5694-4e8a-b49d-b55779ca0bd6", "96c189f2-7a40-4f7d-85a3-96e5eb7bb330"),
      ],
    },
    {
      title: "Compare, multiply, divide",
      goal: "Put decimals and fractions in order, and never lose the point.",
      recall: [
        ask("Place", "What is the 4 worth in 0.047?", r`$\frac{4}{100}$.`, undefined, after(lined("0.047"))),
        ask("Longer", "Is 0.45 more than 0.5?", "No. 0.45 is less than 0.50."),
      ],
      basic: [
        ask("Which is more?", "Which is more: 0.3 or 0.299?", "0.3. It is 0.300.", undefined, after(lined("0.3", "0.299"))),
        idea("Pad with zeros", undefined, ["Give all the same number of places.", "Compare from the left, place by place.", "Longer does not mean bigger."], lined("0.3", "0.299")),
        q("05583317-1e54-4b9e-b8c4-fafe2d59b343", after(lined("0.123", "0.132"))),
        q("58f7c309-6143-4cf6-b7b8-7f6527262e73", after(lined("0.7", "0.77", "0.707", "0.077"))),
        q("0fb24902-bda6-4859-ba34-0e5d5b7ae4ce", after(lined("0.4", "0.44", "0.404", "0.444"))),
        q("396fca37-4354-4118-bd30-2017d4e43bd8", after(lined("0.7", "0.07", "0.77", "0.007"))),
      ],
      build: [
        ask("Two fractions", r`Which is more: $\frac25$ or $\frac37$?`, r`$2 \times 7 = 14$, $3 \times 5 = 15$. So $\frac37$.`, undefined, after(bars(["2 of 5", [[2 / 5, ""], [3 / 5, "", "", "idle"]]], ["3 of 7", [[3 / 7, ""], [4 / 7, "", "", "idle"]]]))),
        idea("Cross multiply, or make decimals", r`ad > bc \;\Rightarrow\; \frac{a}{b} > \frac{c}{d}`, ["Two fractions: cross multiply.", "Many fractions: write two or three places of each.", "Read the order asked: ascending goes up."], numberLine(0.35, 0.45, [0.4, "2/5"], [0.4286, "3/7"])),
        q("33b111c4-447f-451d-ba5b-5a516c2d9935", after(numberLine(0.25, 0.5, [0.3, "3/10"], [0.4, "2/5"], [0.4667, "7/15"]))),
        worked("Very close", r`Which is more: $\frac58$ or $\frac{7}{11}$?`, [r`$5 \times 11 = 55$.`, r`$7 \times 8 = 56$.`], r`$\frac{7}{11}$`),
        q("530e73de-4d5c-4b58-8c0b-45d9456d7681", after(numberLine(0.55, 0.93, [0.6, "3/5"], [0.6667, "2/3"], [0.7778, "7/9"], [0.8182, "9/11"], [0.8889, "8/9"]))),
        q("20fa6f40-8fdf-4dad-857d-00a535fc008a", after(numberLine(0.3, 0.44, [0.32, "0.32"], [0.37, "0.37"], [0.42, "0.42"]))),
      ],
      exam: [
        ask("Smaller, not bigger", "What is 0.3 × 0.2?", "0.06. Tenths of tenths are hundredths.", undefined, after(tenths(3, 2))),
        idea("Where does the point go?", r`0.\underbrace{3}_{1} \times 0.\underbrace{02}_{2} = 0.\underbrace{006}_{3}`, ["Add, subtract: points in one line.", "Multiply: add up the places.", "Divide: move both points until the divisor is whole."], tenths(3, 2)),
        q("28ff24ef-1a60-4ab4-8d2e-769a0f74388e", after(tenths(5, 5))),
        q("0688470c-9fb5-40c5-ad79-b83a73764db8", after(equalParts(["10 in halves", 20, ""]))),
        worked("Move both points", r`$3.6 \div 0.012$`, ["Move both three places.", r`$3600 \div 12$.`], "300"),
        q("e071aefe-da95-47ce-8d6d-9d8ab324ab7e"),
        q("1a134609-7b70-469d-9cd4-581b13d3966b", after(places(["1", "1/10", "1/100"], [["8.04", ["8", "0", "4"]], ["2.34", ["2", "3", "4"]]]))),
        q("76591801-e7ac-4a02-b82e-9172915519cf", after(lined("1.0", "0.1", "0.01", "0.001"))),
      ],
      close: [
        wrong("Longer is not bigger", "0.299 is more than 0.3, as 299 is more than 3", "0.3 = 0.300, and 300 is more than 299", lined("0.3", "0.299")),
        recap("Pad, then compare.", "Cross multiply two fractions.", "Multiply: add the places.", "Divide: move both points."),
        ...homework("7dd3d257-b184-4a08-a65b-e1618287f03b", "839f02d0-8ac0-40bf-8120-4d75d992ed19", "44de28fd-e022-4def-ac07-7359e47defc9", "1e89c29d-cb81-42b5-a997-c5a8068c9f4e", "0d1c8dce-452b-4a1b-84fd-dd0b0b284702", "de06cc6c-0178-4ccd-a826-5d56045099b8"),
      ],
    },
    {
      title: "Fraction problems",
      goal: "Find the whole from a part, and undo a wrong step.",
      recall: [
        ask("Mixed number", r`Write $2\frac34$ as one fraction.`, r`$\frac{11}{4}$.`, undefined, after(equalParts(["2 and 3/4 in quarters", 11, ""]))),
        ask("Flip", r`What is $6 \div \frac12$?`, "12. There are 12 halves in 6.", undefined, after(equalParts(["6 in halves", 12, ""]))),
      ],
      basic: [
        ask("Part of a part", r`Three quarters of a roti is left. You eat half of that. What part is it?`, r`$\frac12 \times \frac34 = \frac38$.`, undefined, after(partOf(3, 8))),
        idea("“Of” means multiply", r`\frac12 \text{ of } \frac34 = \frac12 \times \frac34`, ["Cancel before you multiply.", "Mixed numbers: make them one fraction first.", "Dividing: flip and multiply."], partOf(3, 8)),
        q("8661c722-2189-4190-801e-af7c0843c9ea"),
        q("c5cb2d0d-5bc9-4544-b77c-e157772279f5"),
        q("7f391e0c-117a-4feb-b816-1e990aca308e"),
        q("3369aa8e-d639-4038-961a-a654c9c7507a", after(share("₹3300", [2200, "₹2200"], [1100, "₹1100"]))),
      ],
      build: [
        ask("Fill the tank", "A tank is half full. Pour 5 L: it is three quarters full. How much does it hold?", "A quarter is 5 L, so 20 L.", undefined, after(tank(20, [[10, "half"], [5, "+5 L"]]))),
        idea("The gap is the amount", r`\text{whole} = \frac{\text{amount}}{\text{gap in fractions}}`, ["Subtract the two fractions.", "That gap is the litres you are given.", "Divide to get the whole."], tank(20, [[10, "half"], [5, "+5 L"]])),
        q("7fa696cd-596e-48e5-9e12-ad1f9cbcdc8e", after(tank(40, [[8, "1/5"], [22, "+22 L"]]))),
        q("db32938b-1d0c-4086-8642-3522ba434446", after(tank(180, [[105, "7/12 left"], [30, "30 L out"]]))),
        q("0bd96068-bfe3-4004-b825-4a362c6244ee", after(bars(["1/7 of it", [[175, "175"], [100, "+100"]]], ["1/11 of it", [[175, "175"]]]))),
        worked("Part of the rest", r`I spend $\frac13$, then $\frac14$ of the rest. ₹300 is left. How much did I have?`, [r`Rest: $\frac23$. Kept: $\frac34 \times \frac23 = \frac12$.`, "Half is ₹300."], "₹600", share("₹600", [200, "1/3"], [100, "1/4"], [300, "₹300 left"])),
      ],
      exam: [
        ask("Wrong fraction", r`I had to take $\frac12$ of a number. I took $\frac34$ and got 10 more. The number?`, r`$\frac14$ is 10, so 40.`, undefined, after(share("40", [20, "half"], [10, "+10"], [10, ""]))),
        idea("Wrong step, known gap", r`x \times (\text{wrong} - \text{right}) = \text{gap}`, ["Write both as fractions of x.", "Divide by a fraction means multiply by its flip.", "No number given? Take one that cancels, like 20."], share("40", [20, "half"], [10, "+10"], [10, ""])),
        q("8895f575-0287-4c5b-a06e-644644b72b99", after(share("280", [60, "60"], [150, "150 more"], [70, ""]))),
        q("466d7aa9-bb53-43fa-b743-41d023aba171", after(bars(["girls, 6 of 10", [[2, "2 here"], [4, "4 away", "", "idle"]]], ["boys, 4 of 10", [[3, "3 here"], [1, "1 away", "", "idle"]]]))),
        worked("Multiply or divide", r`I had to multiply by $\frac23$. I divided, and got 15 more. The number?`, [r`Wrong: $\frac32 x$. Right: $\frac23 x$.`, r`Gap: $\frac96 - \frac46 = \frac56$.`, r`$\frac56 x = 15$.`], "18", bars(["right", [[12, "12"]]], ["wrong", [[12, "12"], [15, "+15"]]])),
        challenge("d05ea9f5-f2e4-41f5-a3f5-29ff4410d479"),
      ],
      close: [
        wrong("Of what?", r`Spend $\frac13$, then $\frac14$ of the rest: $\frac13 + \frac14$`, r`The second is $\frac14$ of $\frac23$, only $\frac16$`, share("whole", [2, "1/3"], [1, "1/6"], [3, "left"])),
        recap("Of means multiply.", "Amount ÷ gap = whole.", "Wrong step: write both, subtract.", "Always ask: a part of what?"),
        ...homework("88e034b2-a637-44a7-bd54-01aae8ceed9a", "c2d1335e-1c16-4d61-a622-a1c77486be8b", "644d5557-a9f0-41b5-be6b-d707c7dd1795", "69e743e3-dd8f-46e7-9c2c-996e0f8c0797"),
      ],
    },
    {
      title: "Simplification",
      goal: "Work in the right order, and spot the identity that saves the working.",
      recall: [
        ask("Two answers?", "6 + 4 × 2. Is it 20 or 14?", "14. Multiply first."),
        ask("Quick", "What is 0.6 × 0.1?", "0.06.", undefined, after(tenths(6, 1))),
      ],
      basic: [
        ask("Inside first", "10 − [8 − {5 − (3 − 1)}]. Where do you start?", "At 3 − 1. The answer is 5.", undefined, after(nest("3 − 1 = 2", "5 − 2 = 3", "8 − 3 = 5", "10 − 5 = 5"))),
        idea("The order", undefined, ["Brackets, from the inside out.", "Then “of”.", "Then ÷ and ×, from left to right.", "Then + and −, from left to right."], nest("3 − 1 = 2", "5 − 2 = 3", "8 − 3 = 5", "10 − 5 = 5")),
        q("b88cd30b-6bd4-4b83-b41e-774e52110c07"),
        q("ce73287a-ea6f-409a-b307-b8d0620444ff"),
        q("dd65c2ca-f42c-433c-a50c-f5136e937ecc", after(nest("37 − 15 + x = 22 + x", "28 − (22 + x) = 6 − x", "45 − (6 − x) = 39 + x"))),
        q("d97ae1da-32c9-46f1-8e05-a3d2b160d4b2", after(nest("3/4 of 136 = 102", "102 − 15.75 = 86.25", "1035 ÷ 86.25 = 12"))),
      ],
      build: [
        ask("Fraction on a fraction", r`How much is $\cfrac{\frac34}{\frac18}$?`, r`6. There are six eighths in $\frac34$.`, undefined, after(partOf(6, 8))),
        idea("Top, bottom, then flip", r`\cfrac{\frac{a}{b}}{\frac{c}{d}} = \frac{a}{b} \times \frac{d}{c}`, ["Finish the top alone.", "Finish the bottom alone.", "A tower of fractions: start at the lowest step."], nest("3 + 1/2 = 7/2", "1 + 2/7 = 9/7")),
        q("474f5c72-b6c9-49ab-8a71-59b9ad96dc99"),
        q("82475ce9-2330-4df5-b039-d16e7e869e7b", after(nest("3 + 1/3 = 10/3", "3 + 3/10 = 33/10", "3 + 30/33 = 43/11"))),
        q("a7fe334f-32a3-4c39-8934-2384f5a2a443"),
      ],
      exam: [
        ask("No long working", r`What is $12^2 - 8^2$?`, r`$(12 - 8)(12 + 8) = 4 \times 20 = 80$.`, undefined, after(squareCut(12, 8, "difference"))),
        idea("Three to spot", r`a^2 - b^2 = (a - b)(a + b)`, [r`$a^2 + 2ab + b^2 = (a + b)^2$.`, r`$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.`, r`If $a + b + c = 0$, then $a^3 + b^3 + c^3 = 3abc$.`], squareCut(12, 8, "difference")),
        q("6bffd79c-bd64-4f04-8bba-3640505fe88e", after(squareCut(256, 144, "difference"))),
        q("ddbf0ae9-3d79-4770-84ff-b730f7fe9e92", after(squareCut(8.7, 1.3, "sum"))),
        q("77e73c89-2955-409c-b705-87bbcf19bf3b"),
        q("c10d5c24-7efe-46a7-a2be-c62c4ecb996a"),
        challenge("93b04390-f693-48a0-b363-99d84b249a70"),
      ],
      close: [
        wrong("Left to right", r`$12 \div 3 \times 2 = 12 \div 6 = 2$`, r`$12 \div 3 \times 2 = 4 \times 2 = 8$`),
        recap("Brackets, of, ÷ ×, + −.", "Inside brackets first.", "Tower: start at the bottom.", "Look for a² − b² before you multiply."),
        ...homework("2a2b151a-0cee-4b09-8869-094e4e4d0893", "32f794cb-bb9a-4bf7-b3b9-6a74b9ed8a27", "89975363-7008-4ba8-97f6-8509a25221d7", "6571129a-6eaf-4570-bb52-a5c3e54d5ea2"),
      ],
    },
    {
      title: "Squares, cubes and roots",
      goal: "Find roots by heart, place the point in a root, and open a root inside a root.",
      recall: [
        ask("Say them", "Say the squares of 11 to 15.", "121, 144, 169, 196, 225.", undefined, after(numbers(["121", "144", "169", "196", "225"]))),
        ask("Cubes", "Say the cubes of 1 to 5.", "1, 8, 27, 64, 125.", undefined, after(numbers(["1", "8", "27", "64", "125"]))),
      ],
      basic: [
        ask("Square garden", "A square garden has an area of 196 sq m. How long is a side?", "14 m.", undefined, after(areas([["196", 14, 14, "14 m", "14 m"]], "true shape"))),
        idea("Root = the side", r`\sqrt{196} = 14 \qquad \sqrt[3]{216} = 6`, ["Know squares up to 30, cubes up to 15.", "Even root, even number. Odd root, odd number.", "Find every root first. Then simplify."], areas([["196", 14, 14, "14", "14"]], "true shape")),
        q("4b654145-00fe-4736-ba3f-67bc0ef59c17"),
        q("b0d5a497-3774-447f-b74c-f0f7f0b8609a"),
        q("3f76b94c-f966-464c-9e66-741ffa16db67"),
        q("785c22e4-4fd5-45d0-864a-f5178c58e4b9"),
      ],
      build: [
        ask("Root of a decimal", r`What is $\sqrt{0.09}$?`, r`0.3, as $0.3 \times 0.3 = 0.09$.`, undefined, after(tenths(3, 3))),
        idea("Half the places", r`\sqrt{0.0009} = 0.03 \qquad \sqrt[3]{0.008} = 0.2`, ["Square root: half as many places.", "Cube root: a third as many places.", "Next square: find the root just above, and square it."], numberLine(95, 125, [100, "10²"], [110, "110"], [121, "11²"])),
        q("e5339d2f-a145-4ae9-ac1d-52aa57948467", after(numberLine(250, 295, [256, "16²"], [269, "269"], [289, "17²"]))),
        q("88374381-865c-4228-81e5-ee9462fc448a", after(numberLine(7550, 7760, [7569, "87²"], [7700, "7700"], [7744, "88²"]))),
        q("0b96e6bc-d8b6-4549-b350-26e1fb9bd197", after(areas([["8100", 90, 90, "90", "90"]], "true shape"))),
        q("a1985dd6-9433-4724-b914-b8b8a5f8a2f7"),
        q("7d5d9847-ee23-4e61-bec8-1e8d654d3d4a"),
      ],
      exam: [
        ask("Root in a root", r`What is $\sqrt{7 + \sqrt4}$?`, "3.", undefined, after(nest("√4 = 2", "√(7 + 2) = 3"))),
        idea("Inside first. No end? Call it x", r`x = \sqrt{6 + \sqrt{6 + \cdots}} \;\Rightarrow\; x = \sqrt{6 + x}`, ["If it ends, start from the innermost root.", "If it never ends, the inside is x again.", "Square both sides and solve."], nest("√4 = 2", "√(7 + 2) = 3")),
        q("f0c1a9fc-3f13-4ee2-86d6-87bd48616dc3", after(nest("√49 = 7", "√(29 + 7) = 6", "√(19 + 6) = 5", "√(11 + 5) = 4", "√(5 + 4) = 3"))),
        q("0f3378e8-46ea-4034-b853-32612a8dfbe7", after(nest("√169 = 13", "√(36 + 13) = 7", "√(3018 + 7) = 55"))),
        q("7bbef876-1a1c-4db6-8cb4-f9e68b8ed4e1"),
        q("c85ad3a2-cbfd-4548-99f8-8c120be79c3d"),
        challenge("56977571-15aa-4520-a79e-e67f00b365b9", after(numberLine(77.5, 81.5, [78.36, "√6140"], [80.96, "√6554"]))),
      ],
      close: [
        wrong("Check by squaring", r`$\sqrt{0.4} = 0.2$`, r`$0.2 \times 0.2 = 0.04$, so $\sqrt{0.04} = 0.2$`, tenths(2, 2)),
        recap("Squares to 30, cubes to 15.", "Root: half the places.", "Inside root first.", "No end: call it x."),
        ...homework("ea72c560-b510-4e1a-b8fc-d468f02d1b0b", "872d6a52-1ec1-4cac-983f-e07a067a0f4e", "148833fe-ea36-441b-a6bb-f4cf196a4d43", "19c1ed81-92ea-4115-8012-f5b8656e921a"),
      ],
    },
  ],
);
