import { numbers, venn } from "../figures";
import { withAnswer as after } from "../pictures";
import { venn3 } from "../setsFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const subsets = (mark: (at: number) => boolean) => numbers(["{ }", "{1}", "{2}", "{3}", "{12}", "{13}", "{23}", "{123}"], (_, i) => mark(i), 8);
const list = (values: string[], mark: number[] = []) => numbers(values, (_, i) => mark.includes(i));
/** Pass and fail in two subjects, out of 100. */
const two = (a: string, onlyA: number, both: number, b: string, onlyB: number, none: number, unit = "%") => venn([a, onlyA], both, [b, onlyB], none, unit);
const exam = () => venn3(["Physics", "Biology", "Chemistry"], { a: 11, b: 6, c: 6, ab: 21, ac: 26, bc: 24, all: 4 }, 2, "%");
/** A small example with its own numbers, so no picture answers a later question. */
const sample = () => venn3(["Physics", "Biology", "Chemistry"], { a: 10, b: 8, c: 7, ab: 14, ac: 9, bc: 5, all: 6 }, 3);

/** CDS Sets. From /notes/cds-maths/sets and the past questions. */
export const CDS_SETS = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Sets", slug: "cds-sets" },
  [
    {
      title: "Sets, subsets and two groups",
      goal: "Read a set, count its subsets, and solve a two-group question.",
      recall: [
        ask("Members", r`How many members has $\{2, 4, 6\}$?`, "3.", undefined, after(list(["2", "4", "6"]))),
        ask("Subsets", r`List all subsets of $\{1, 2\}$.`, "Four: empty, {1}, {2}, {1, 2}.", undefined, after(list(["{ }", "{1}", "{2}", "{12}"]))),
      ],
      basic: [
        ask("A set inside a set", r`$A = \{\{1,2,3\}\}$. How many members has $A$, and how many subsets?`, "1 member, so 2 subsets: empty and A.", undefined, after(list(["{ }", "{{123}}"]))),
        idea("Sets and subsets", r`n \text{ members} \Rightarrow 2^n \text{ subsets}`, [r`$A - B$: in A, not in B. $A \cap B$: in both. $A \cup B$: in either.`, "The empty set has no member. {0} has one.", "A set can be a member of another set."], subsets(() => false)),
        q("4059fa26-4a2b-4f92-93b4-329570978a77", { trap: "x + 5 = 5 gives x = 0. So the set is {0}, not empty." }),
        q("723ae557-a27e-4151-be2b-91bc6ae2259d", after(list(["8", "9", "11", "12", "14", "15"], [0, 1, 2, 3])), { faster: "Cross out 7 and 10, the common ones. Count the rest on each side." }),
        q("e278f1b8-a2d2-4f20-9a74-b5c54d6f8058", { trap: "{b} and b are different. Braces make a new object." }),
        q("55a73583-0659-46a3-b43a-3e318eb565fa", { trap: "None is empty: {2}, {−1} and {0} each have one member." }),
      ],
      build: [
        ask("Two games", "30 play cricket, 20 play football, 10 play both. All play something. How many in all?", "30 + 20 − 10 = 40.", undefined, after(two("Cricket", 20, 10, "Football", 10, 0, ""))),
        idea("Two groups", r`|A \cup B| = |A| + |B| - |A \cap B|`, ["Both were counted twice, so take them once.", "Neither = total − union.", "Only A = A − both."], two("A", 20, 10, "B", 10, 0, "")),
        q("835285ef-2c87-4004-b931-1d3e9adf796a", { faster: "The universal set has nothing outside it, so its complement is empty, not one element." }),
        q("552ff809-1429-4d41-8dfa-07ebf45d0eb6", { faster: "A and B together are the multiples of 35, which is C. So (A ∩ B) − C is empty." }),
        q("32024fc6-922e-4fe2-9dce-1d9c8bbc3ba4", after(two("Chess", 30, 15, "Carrom", 15, 0, "")), { trap: "30 play carrom. 15 of them also play chess." }),
        q("ce2de0bb-95d6-4f1a-83fe-c45e8d982fe5", after(two("Physics", 15, 35, "Maths", 40, 160, "")), { faster: "50 + 75 − 35 = 90, and 250 − 90 = 160." }),
      ],
      exam: [
        ask("Fail and pass", "35% failed in Hindi, 45% in English, 20% in both. How many failed in something?", "35 + 45 − 20 = 60%.", undefined, after(two("Hindi", 15, 20, "English", 25, 40))),
        idea("Passed in both", r`\text{passed in both} = 100 - \text{failed in at least one}`, ["First join the two failed sets.", "Then take the union from 100.", "Do not take only 'both failed' from 100."], two("Fail 1", 15, 20, "Fail 2", 25, 40)),
        q("034f3103-651a-4d79-a68a-181ec734a237", after(two("Hindi", 15, 20, "English", 25, 40)), { trap: "20% is failed in both. Passed in both is outside both circles: 40." }),
        q("6f378ca7-e0d3-4f45-805f-67004c3edb2a", after(two("English", 35, 17, "Maths", 25, 23)), { faster: "52 + 42 − 17 = 77, so 23 passed." }),
        q("36dacc32-12c5-465f-b317-a50252b0e4e5", after(two("Tea", 50, 25, "Coffee", 25, 100, "")), { trap: "n is in the tea group and in the coffee group. Count it once: 5n − n + 4n = 8n." }),
      ],
      close: [
        wrong("Proper and non-empty", r`Non-empty proper subsets of $\{1,2,3\}$: 7. In NDA, 54 in 100 chose 7.`, "Take away the empty set AND the set itself: 6.", subsets((i) => i > 0 && i < 7)),
        recap("n members: 2 to the n subsets.", "{0} is not empty.", "Union = A + B − both.", "Passed in both is outside both failed sets."),
        ...homework("a4049486-2aa3-406a-9ba1-c80fbe0e7fc0", "016aa057-8ee5-4b06-8b2c-201558928adb"),
      ],
    },
    {
      title: "Three groups",
      goal: "Fill all the parts of three circles, from the centre out.",
      recall: [
        ask("Two groups", "A and B have 20 and 15 members and 5 are common. How many in A or B?", "30.", undefined, after(two("A", 15, 5, "B", 10, 0, ""))),
        ask("Only one", "In that picture, how many are in exactly one?", "25.", undefined, after(two("A", 15, 5, "B", 10, 0, ""))),
      ],
      basic: [
        ask("Start in the middle", "Three circles. 6 are in all three, 20 are in Physics and Biology. How many are in P and B only?", "20 − 6 = 14.", undefined, after(sample())),
        idea("Fill from the centre", r`\text{only two} = \text{pair} - \text{all three}`, ["First the centre.", "Then each pair minus the centre.", "Then each single minus its three parts."], sample()),
        q("5d86fd68-1aad-47a3-a71a-e986048896d4", { trap: "No one takes tea and milk, so all three is 0.", faster: "Tea + coffee − both = 120. Milk only = 150 − 120." }),
        q("b394c790-7272-4ff6-9130-6d3474aac87d", after(venn3(["English", "Hindi", "Sanskrit"], { a: 30, b: 20, c: 10, ab: 0, ac: 0, bc: 0, all: 100 }, 0)), { faster: "Extra counts: 360 − 160 = 200. Each all-three student adds 2." }),
      ],
      build: [
        ask("Exactly one", "100 students all like some game. 30 like all three and nobody likes just two. How many like just one?", "70.", undefined, after(venn3(["A", "B", "C"], { a: 30, b: 20, c: 20, ab: 0, ac: 0, bc: 0, all: 30 }, 0))),
        idea("The counting rules", r`\text{at least two} = \sum\text{pairs} - 2x`, ["x is the number in all three.", "Exactly two = pairs − 3x.", "Exactly one = singles − 2 pairs + 3x."], sample()),
        q("f127a690-2415-4bae-8af1-cfa6bdf61d93", after(exam()), { trap: "The 2% failed everything, so the union is 98, not 100.", faster: "98 = 177 − 83 + x, so x = 4." }),
        q("de33068a-8d40-4023-98dc-c12651fb3cd9", after(exam()), { faster: "177 − 2 × 83 + 3 × 4 = 23." }),
        q("e380cfb7-064d-47e8-8b56-269c18423422", after(exam()), { trap: "Turn % into students at the end. 75% of 360 is 270.", faster: "83 − 2 × 4 = 75%." }),
        q("2467b783-7dbd-479c-a7a4-8e23262691fe", { trap: "'Biology and Physics but not Chemistry' is 25 − 4 = 21." }),
      ],
      exam: [
        q("d3bda49f-72bb-48ac-acac-b55461404a21", { faster: "Pairs 14% − 2 × 1% = 12%." }),
        q("094d3f64-a10e-4d4f-84c5-32813b566e2a", { faster: "45 − 28 + 3 = 20%." }),
        q("0de62af5-ed2e-42ac-bf1e-9f18a6363c1b", { faster: "45 − 14 + 1 = 32% read something, so 68%." }),
        challenge("613d40f6-8fdc-46eb-a8e2-1edc4ae244c3", { faster: "Boys 50, girls 35. Both: 12 in all, 5 boys, so 7 girls." }),
      ],
      close: [
        wrong("The pair includes the centre", "25 in Physics and Biology means only those two", "Those in all three are inside the 25. Only the two is 21.", exam()),
        recap("Start from the centre.", "Each pair minus the centre.", "Failed everything is outside all circles.", "Exactly one = singles − 2 pairs + 3x."),
        ...homework("ba03e9fe-8be7-460e-b5ce-3b7a8dcb499f", "c9ca1db9-8f03-426b-8f4c-3df388418b2b"),
      ],
    },
  ],
);
