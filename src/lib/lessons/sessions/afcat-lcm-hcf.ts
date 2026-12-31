import type { LessonPicture } from "../types";
import { numberLine, numbers, tiles, tree, venn } from "../figures";
import { bars, beats, equalParts, split, withAnswer } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const after = (picture: LessonPicture) => withAnswer(picture);
const upTo = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `${from + i}`);
const share = (name: string, ...parts: [number, string][]) => bars(split(name, ...parts));
/** AFCAT LCM and HCF. From /notes/afcat-maths/lcm-and-hcf, shortened. */
export const AFCAT_LCM_HCF = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "LCM and HCF", slug: "afcat-lcm-hcf" },
  [
    {
      title: "Finding HCF and LCM",
      goal: "Find the HCF and LCM from primes, and use one to find the other number.",
      recall: [
        ask("Primes", "Break 24 into primes.", r`$2^3 \times 3$.`, undefined, after(tree(24))),
        ask("Which divides?", r`Does $2^3$ divide $2^2 \times 9$?`, r`No. It has only two 2s.`),
      ],
      basic: [
        ask("Shared part", r`$24 = 2^3 \times 3$ and $36 = 2^2 \times 3^2$. What is the biggest number that divides both?`, r`$2^2 \times 3 = 12$.`, undefined, after(venn(["24", 2], 12, ["36", 3]))),
        idea("Low for HCF, high for LCM", r`\text{HCF} = 2^2 \times 3 = 12 \qquad \text{LCM} = 2^3 \times 3^2 = 72`, ["HCF: shared primes, lowest power.", "LCM: every prime, highest power.", "In the picture: HCF is the middle. LCM is all three multiplied."], venn(["24", 2], 12, ["36", 3])),
        q("e743b348-bdc2-4349-ba40-9db7957e14aa"),
        q("d8b4e7c2-da5f-4b1a-82a8-e372bda8df3b", after(equalParts(["1056", 16, ""], ["1584", 24, ""], ["2178", 33, ""]))),
        q("ae9efd05-34fd-4b0b-9e98-75181c4816bc"),
      ],
      build: [
        ask("From a ratio", "Two numbers are 3 : 4. Their HCF is 4. What are they?", "12 and 16.", undefined, after(equalParts(["3 parts", 3, "4"], ["4 parts", 4, "4"]))),
        idea("Numbers = HCF × parts", r`Ha,\; Hb \;\Rightarrow\; \text{LCM} = H \times a \times b`, ["The ratio gives a and b.", "The HCF is the size of one part.", "a and b share nothing."], equalParts(["3 parts", 3, "4"], ["4 parts", 4, "4"])),
        q("fb75defd-729d-46c7-a5c5-5da9cc49b664", after(equalParts(["3 parts", 3, "4"], ["4 parts", 4, "4"]))),
        q("2aeffdb6-764d-4475-b731-0f52c7dce73a", after(equalParts(["first", 3, "40"], ["second", 4, "40"], ["third", 5, "40"]))),
        idea("HCF × LCM = product", r`a \times b = \text{HCF} \times \text{LCM}`, ["Only for two numbers.", "One number missing? Multiply, then divide."], venn(["24", 2], 12, ["36", 3])),
        q("7b9e3fba-9dfa-4209-a1eb-b953f95c3c33", after(venn(["52", 13], 4, ["40", 10]))),
        q("1ac5f3b8-0f62-46b1-9e49-8325a87aac83", after(equalParts(["first", 2, "75"], ["second", 3, "75"]))),
      ],
      exam: [
        ask("Possible or not?", "The HCF is 6. Can the LCM be 45?", "No. The HCF always divides the LCM."),
        q("477c0eab-2b81-4edf-830c-91b50e46ce25"),
        q("dcbe5f83-2373-4f73-b6df-a56b2bfae429", after(venn(["51", 3], 17, ["34", 2]))),
        q("7279621f-62c3-44da-85aa-8aace437a418", after(venn(["132", 11], 12, ["96", 8]))),
        q("674ab8cf-884c-4647-8bf1-79746dd156b2", after(venn(["240", 4], 60, ["420", 7]))),
        idea("Fractions", r`\text{HCF} = \dfrac{\text{HCF of tops}}{\text{LCM of bottoms}} \quad \text{LCM} = \dfrac{\text{LCM of tops}}{\text{HCF of bottoms}}`, ["First write each in lowest terms.", "For the LCM, the bottoms swap to HCF."]),
        q("b63ed550-a18e-414e-b803-580ab02354e9"),
        challenge("6637cd09-422f-40dc-87a2-da3a63fdd9b1"),
      ],
      close: [
        wrong("Low or high?", r`LCM of $2^3 \times 3$ and $2^2 \times 3^2$: $2^2 \times 3$`, r`LCM takes the high powers: $2^3 \times 3^2 = 72$`, venn(["24", 2], 12, ["36", 3])),
        recap("HCF: shared, lowest. LCM: all, highest.", "HCF × LCM = product of two numbers.", "Ratio a : b gives Ha and Hb.", "HCF divides LCM, always."),
        ...homework("3ea5346c-5349-499d-9783-79c9a0bfc4c9", "081629f4-c5cf-4fd4-b251-fcdc3a8973a3", "7cb48d98-5f08-4485-929e-98b52843e275", "cc859c21-b155-4012-b9eb-710dba3a6586"),
      ],
    },
    {
      title: "Tiles, tins and bells",
      goal: "Read a story and decide: biggest piece that fits, or first time together?",
      recall: [
        ask("Equal pieces", "Ropes of 12 m and 18 m are cut into equal pieces, as long as possible. How long?", "6 m.", undefined, after(equalParts(["12 m", 2, "6"], ["18 m", 3, "6"]))),
        ask("Which one?", "Two lights blink together now. When next? HCF or LCM?", "LCM. It is a later time, so it is bigger."),
      ],
      basic: [
        ask("Biggest tile", "A floor is 12 by 8. What is the biggest square tile that covers it with no cutting? How many?", "Side 4. 3 × 2 = 6 tiles.", undefined, after(tiles(12, 8, 4))),
        idea("Biggest that fits: HCF", r`\text{tiles} = \dfrac{l}{\text{HCF}} \times \dfrac{b}{\text{HCF}}`, ["Largest tile, tin, rope, measure: HCF.", "Put all lengths in one unit first.", "Fewest tiles means the biggest tile."], tiles(12, 8, 4)),
        q("397dc39d-7429-4436-a08a-0a744e0ed0dc", after(equalParts(["345 L", 23, ""], ["120 L", 8, ""], ["225 L", 15, ""]))),
        worked("Count the tiles", "A hall is 6 m by 4 m 50 cm. Fewest square tiles?", ["600 cm and 450 cm. HCF 150.", r`$600 \div 150 = 4$ and $450 \div 150 = 3$.`], "12 tiles", tiles(600, 450, 150)),
        q("9bdfb43e-78e7-4c3a-9aa0-f7613c74ae98"),
      ],
      build: [
        ask("Something is left", "A number divides 50 and 74 and leaves 2 each time. What does it divide exactly?", "48 and 72. The biggest is 24.", undefined, after(bars(["50", [[24, "24"], [24, "24"], [2, ""]]], ["74", [[24, "24"], [24, "24"], [24, "24"], [2, ""]]]))),
        idea("Take the remainder off first", r`\text{HCF}(a - r,\; b - r,\; c - r)`, ["Different remainders? Take off each its own.", "The answer must be bigger than r."], bars(["50", [[24, "24"], [24, "24"], [2, ""]]], ["74", [[24, "24"], [24, "24"], [24, "24"], [2, ""]]])),
        q("4c4e5843-3a03-4769-ab17-ca1cbd2eb14b", after(equalParts(["1344", 21, ""], ["1856", 29, ""], ["2752", 43, ""]))),
        idea("Same remainder, but not told", r`\text{HCF}(b - a,\; c - b)`, ["Subtract the numbers. The remainder goes away.", "Then take the HCF of the differences."], numberLine(0, 100, [25, "25"], [73, "73"], [97, "97"])),
        q("526a0367-0954-4ccc-81d2-b619f0de4b0a", after(bars(["25", [[24, "24"], [1, ""]]], ["73", [[24, "24"], [24, "24"], [24, "24"], [1, ""]]], ["97", [[24, "24"], [24, "24"], [24, "24"], [24, "24"], [1, ""]]]))),
      ],
      exam: [
        ask("Two bells", "One rings every 4 minutes, one every 6. They ring together at 10:00. When next?", "10:12.", undefined, after(beats(12, 4, 6))),
        idea("Together again: LCM", r`\text{next} = \text{start} + \text{LCM}`, ["Bells, lights, laps: LCM of the times.", "In a long time T they meet T ÷ LCM times.", "Turn seconds into minutes at the end."], beats(12, 4, 6)),
        q("7b6aebda-13f5-4a56-9ca2-4bf730eb9cc6", after(beats(120, 20, 30, 40))),
        q("ee294c0b-24cb-4395-bd00-ad5b827ad51c", after(beats(432, 48, 72, 108))),
        challenge("14d76c1e-0ba3-4d64-b406-002c0185d181"),
      ],
      close: [
        wrong("Bigger or smaller?", "Bells of 4 and 6 minutes meet after 2 minutes", "They meet after 12. A meeting time cannot be less than 6.", beats(12, 4, 6)),
        recap("Biggest piece that fits: HCF.", "First time together: LCM.", "Left over? Take it off first.", "One unit for all lengths."),
        ...homework("59fa7138-e375-4df6-8472-a9236c9ce8f7", "98f0419c-a830-4dc3-9b2c-b48ac618e7a4"),
      ],
    },
    {
      title: "The least number that…",
      goal: "Find the least or greatest number that divides, or leaves given remainders.",
      recall: [
        ask("LCM", "LCM of 12, 18, 21 and 28?", "252."),
        ask("What is left", "Divide 1000 by 24. What is left?", r`16: $24 \times 41 = 984$.`),
      ],
      basic: [
        ask("First with three digits", "What is the smallest 3-digit multiple of 24?", r`120. $24 \times 4 = 96$ is too small.`, undefined, after(numberLine(70, 125, [72, "72"], [96, "96"], [120, "120"]))),
        idea("Multiples of the LCM", r`\text{divides by all} \;\Rightarrow\; \text{multiple of the LCM}`, ["Find the LCM first.", "Least: go up to the next multiple.", "Greatest: come down to the last one."], numberLine(70, 125, [72, "72"], [96, "96"], [120, "120"])),
        q("e0e15154-e7ed-4178-9862-5bd8512fe71c", after(numbers(["252", "504", "756", "1008"], (n) => n === "1008"))),
        worked("What to add", "What is the least number to add to 1000 so that 24 divides it?", [r`$1000 = 24 \times 41 + 16$.`, r`Short by $24 - 16$.`], "8", share("24", [16, "16 left"], [8, "add 8"])),
        q("e764a867-1191-489a-9e38-d474b0613f38", after(share("10000", [9136, "take away 9136"], [864, ""]))),
      ],
      build: [
        ask("Leaves 5", "A number leaves 5 when divided by 24, by 30 and by 54. Take 5 off. What do you have?", "A multiple of all three: 1080."),
        idea("Same remainder: LCM + r", r`N = \text{LCM} \times m + r`, ["m = 1 gives the least.", "4 and 6 both leave 1: 12 + 1 = 13.", "Greatest with n digits: biggest multiple that fits, then + r."], share("13", [12, "LCM 12"], [1, "1"])),
        q("b53c3bc4-a44f-463a-973d-80495f27ca9e"),
        q("1ab9eb1f-7ee0-43f1-ba10-352f4be7896b"),
        ask("Look at the gap", "Divide by 20, 14 is left. Divide by 25, 19 is left. How much short of a full one, each time?", "6 short, both times.", undefined, after(bars(["20", [[14, "14"], [6, "6"]]], ["25", [[19, "19"], [6, "6"]]]))),
        idea("Same shortage: LCM − k", r`N = \text{LCM} - k`, ["Remainders look different.", "Divisor − remainder is the same: k.", "Add k and all divide it."], bars(["20", [[14, "14"], [6, "6"]]], ["25", [[19, "19"], [6, "6"]]])),
        q("290bb747-6704-48a2-81e8-d93d9345b83a"),
      ],
      exam: [
        ask("Make it a square", r`$90 = 2 \times 3^2 \times 5$. What is the least number to multiply by for a square?`, r`10. The 2 and the 5 need a partner: $900 = 30^2$.`, undefined, after(tree(90))),
        idea("Square and a multiple", undefined, ["Take the LCM. Write its primes.", "Every power must be even.", "Multiply by the primes that are alone."], tree(90)),
        q("65dfe119-909b-463c-b6be-60408c453327", after(tree(900))),
        worked("One more condition", "Leaves 1 on 4 and on 6, and 7 divides it. Least number?", ["LCM 12: try 13, 25, 37, 49.", "Test each by 7."], "49", numbers(upTo(41, 60), (n) => n === "49")),
        challenge("0056ddab-abac-443a-a58d-00e81024d09c"),
      ],
      close: [
        wrong("Plus or minus?", "Leaves 14 on 20 and 19 on 25: LCM + 14", "6 short each time: LCM − 6", bars(["20", [[14, "14"], [6, "6"]]], ["25", [[19, "19"], [6, "6"]]])),
        recap("Divides by all: multiple of the LCM.", "Same remainder: LCM + r.", "Same shortage: LCM − k.", "Square: make each power even."),
        ...homework("d6b02bbe-9ced-4e23-a998-46e52e7221ff", "2a95a4bf-0731-4af9-9db0-db107df5d990", "3c13f0c0-cdc2-48b4-826b-38ad721629ff"),
      ],
    },
  ],
);
