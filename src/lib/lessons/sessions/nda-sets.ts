import { shadedLine } from "../algebraFigures";
import { nest, numberLine, numbers, squares, venn } from "../figures";
import { graph } from "../graphFigures";
import { vennShade, type Part } from "../ndaSetsFigures";
import { bars, split, withAnswer as after } from "../pictures";
import { venn3 } from "../setsFigures";
import type { LessonSession } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const two = (...shade: Part[]) => vennShade(["A", "B"], shade);
/** A part of a bar that is not in the set. */
const rest = (size: number): Part3 => [size, "", undefined, "idle"];
type Part3 = [number, string, string?, "idle"?];
/** A × B as a table, with the pairs of a relation shaded. */
const pairs = (a: number[], b: number[], inR: (x: number, y: number) => boolean, note?: string) =>
  squares({ across: a.map(String), down: b.map(String), shade: (i, j) => inR(a[i], b[j]), note });
const list = (...items: string[]) => numbers(items, () => false, 4);

/** NDA Sets & Relations. From /notes/nda-maths/sets-relations and the past questions. */
export const NDA_SETS: LessonSession[] = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Sets & Relations", slug: "nda-sets" },
  [
    {
      title: "Sets, subsets and power sets",
      goal: "Read a set correctly, and count its subsets with powers of 2.",
      recall: [
        ask("Same or not?", r`Are $\{1,2,3\}$ and $\{3,1,2,2\}$ the same set?`, "Yes. Order and repeats do not count.", undefined, list("1", "2", "3")),
        ask("Count the members", r`How many elements has $\{1, \{2, 3\}\}$?`, r`2: the number 1 and the set $\{2,3\}$.`, undefined, list("1", "{2, 3}")),
      ],
      basic: [
        ask("All the subsets", r`Write every subset of $\{a, b\}$.`, r`$\emptyset$, $\{a\}$, $\{b\}$, $\{a,b\}$: 4 of them.`, undefined, after(list("∅", "{a}", "{b}", "{a, b}"))),
        idea("Counting subsets", r`|P(A)| = 2^n`, ["Each element is in or out: 2 choices each.", r`Proper subsets: $2^n - 1$ (all but the set itself).`, r`Non-empty proper subsets: $2^n - 2$.`], squares({ across: ["a out", "a in"], down: ["b out", "b in"], inside: (a, b) => ["∅", "{a}", "{b}", "{a, b}"][a + 2 * b] })),
        q("86e5cae6-ea2a-4fea-ab4d-68431c522a5d", after(numbers(["∅", "{1}", "{2}", "{3}", "{1,2}", "{1,3}", "{2,3}", "{1,2,3}"], (v) => v !== "∅" && v !== "{1,2,3}", 4)), { trap: "In NDA practice, 54 in 100 chose 7: they removed only one of the two." }),
        q("4706be57-dc2e-47a2-906d-0bf9e6ed0bd7", after(numbers(["2", "4", "8", "16", "32", "64", "128", "256", "512", "1024"], (_, i) => i === 9))),
        q("e80a81b1-aa06-4ccf-bac0-ce95722eb4b7", after(numbers(["{4}", "{1,4}", "{2,4}", "{3,4}", "{1,2,4}", "{1,3,4}", "{2,3,4}", "{1,2,3,4}"], () => true, 4)), { faster: r`4 is fixed in. The other three are free: $2^3 = 8$.` }),
      ],
      build: [
        ask("Empty or not?", r`Which is empty: $x^2 + 4 = 0$ or $x^2 - 4 = 0$ (x real)?`, r`$x^2 + 4 = 0$ has no real root.`, undefined, after(graph("The curves x² + 4 and x² − 4: only the lower one meets the x axis.", { from: -3, to: 3, low: -5, high: 10, curves: [{ f: (x) => x * x + 4 }, { f: (x) => x * x - 4 }], dots: [[-2, 0, "−2"], [2, 0, "2"]] }))),
        q("c1b99e13-9de9-4ba6-919f-70e538b82c9e", after(graph("The curve x² + 1 stays above the x axis.", { from: -3, to: 3, low: -1, high: 10, curves: [{ f: (x) => x * x + 1 }] }))),
        q("8bedc8d4-24cb-446b-aaad-58145d773b64", after(squares({ across: ["1st", "2nd", "3rd"], down: ["A", "B"], inside: (a, b) => `${[[1, 3, 5], [2, 4, 7]][b][a]}` })), { trap: "Equal is about WHICH elements. Equivalent is about HOW MANY." }),
        q("9bb05cd7-718a-4644-a199-82d2ec871ccb", after(numberLine(-9, 9, [-7, "−7"], [-5, "−5"], [-3, "−3"], [-1, "−1"], [1, "1"], [3, "3"], [5, "5"], [7, "7"])), { trap: "Odd INTEGERS below 1000 run down without end: …, −3, −1, 1, 3." }),
        q("318dc6c0-c0f4-4fed-8f8c-f0eeffbe801f", after(list("∅", "{λ}", "{{λ, μ}}", "A")), { trap: "{λ, μ} is ONE element of A. So A has 2 elements, not 3." }),
      ],
      exam: [
        q("e9e1fb9f-0fa4-49ac-9941-259f3e447b03", after(bars(split("S", [6, "6 from X"], [4, "4 from Z"]))), { trap: "In NDA practice, 31 in 100 chose 1024, which counts S itself." }),
        q("ce550594-74ed-4599-864a-9fa5744c58fd", after(numbers(["1", "10", "45", "120", "210"], (_, i) => i === 2 || i === 3, 5)), { faster: r`$\binom{10}{2}+\binom{10}{3} = \binom{11}{3} = 165$.` }),
        challenge("c7c6f37e-6da4-4270-b80e-082254a1218e", after(numbers(["1", "5", "10", "10", "5", "1"], (_, i) => i < 3, 6)), { trap: "In NDA practice, 45 in 100 chose 10. That is 2n, not n.", faster: r`"At most n" is exactly half of all subsets: $2^{2n} = 1024$.` }),
      ],
      close: [
        wrong("Counting the wrong things", r`$A = \{\{1,2,3\}\}$ has 3 elements, so 8 subsets.`, r`A has ONE element. So 2 subsets: $\emptyset$ and A.`, list("∅", "{{1, 2, 3}}")),
        recap("Equal: same members. Equivalent: same number.", r`n elements give $2^n$ subsets.`, "A set inside braces counts as one element.", "Fix an element in or out, then count the rest."),
        ...homework("86c285e4-4bc4-4aa5-9302-e510e1f9355c", "f4faa372-4d30-4e07-bb33-bc7f8406a319", "c46ae671-09cf-499f-b24b-84bc6de23c0c", "37a66b12-c2ff-462c-9caa-94ead44629d3", "3461c901-4350-46c0-8917-5cec51fa8bd3"),
      ],
    },
    {
      title: "Operations and identities",
      goal: "Use the three parts of two circles to check any set statement.",
      recall: [
        ask("Three operations", r`$A = \{1,2,3\}$, $B = \{3,4\}$. Find $A\cup B$, $A\cap B$, $A - B$.`, r`$\{1,2,3,4\}$, $\{3\}$, $\{1,2\}$.`, undefined, after(venn(["A", 2], 1, ["B", 1]))),
        ask("Twice", r`What is $(A')'$?`, "A. The complement of the complement comes back.", undefined, after(two("a", "both"))),
      ],
      basic: [
        ask("Which part?", r`On two circles, which part is $A - B$?`, "Only in A.", undefined, after(two("a"))),
        idea("Three parts", r`A\cup B = (A-B)\cup(A\cap B)\cup(B-A)`, [r`$A - B = A \cap B'$. It never meets B.`, r`$(A-B)\cup(A\cap B) = A$.`, "De Morgan: a complement swaps ∪ and ∩."], two("a", "both", "b")),
        q("1b2b9fd7-2adf-4649-8fb7-e406c761ae31", after(two("a", "both", "b")), { faster: "Shade each side on two circles. Statement 1 gives A ∪ B, not A." }),
        ask("Exactly one", r`$C = (A\cap B')\cup(A'\cap B)$. Write C using only $A\cup B$ and $A\cap B$.`, r`$C = (A\cup B) - (A\cap B)$: take away the middle.`, undefined, after(two("a", "b"))),
        q("7847127c-3651-487c-bb83-d72e74769154", after(two("a", "both")), { faster: "Try A = {1}, B = {2}: statement 1 gives {1, 2}, not A. Only one option drops it." }),
      ],
      build: [
        ask("Two brackets", r`What is $E-(E-A)$, where E is the universal set?`, "A.", undefined, after(two("a", "both"))),
        q("d031dd73-3ad7-488a-980f-b481c1180842", after(numbers(["A′", "A", "A′", "A", "A′"], (_, i) => i === 4, 5)), { trap: "Five E − is an odd number, so A′ = B′ ∩ C′ is left." }),
        q("afad1256-da90-4506-b58e-98e8e12c93a1", { faster: "The three pieces in the braces make the whole of A ∪ B." }),
        q("69fd4eb0-a3c1-49ac-a116-b18a0dabe672", after(two("a", "both")), { faster: "The first bracket is A, the second is B. So it is (A − B) ∪ A = A." }),
        q("e93e5e27-9bb8-4b64-b637-704297f4897a", after(two("a")), { trap: "In NDA practice, 45 in 100 chose both. A − Bᶜ is A ∩ B." }),
      ],
      exam: [
        idea("Is the statement true?", undefined, ["One example that fails is enough to say false.", r`$x\notin A\cup B$: x is outside A AND outside B.`, r`$x\notin A\cap B$: outside A OR outside B.`], two("both")),
        q("bd3068d7-fb0e-4eee-83a3-4e767d2c5416", after(two("a", "b")), { trap: "Not in A ∩ B means missing from at least one, not from both." }),
        q("dc622bc5-d9f0-4574-8173-d9eba166ab8e", after(vennShade(["A", "C"], ["a", "b"], { both: "∅" })), { trap: "In NDA practice, 32 in 100 chose I only. C only has to avoid A and B.", faster: "A = B = {1}, C = {2} fits: C is not empty, A ∪ B is not C. Only II is left." }),
        challenge("0c6a7abe-96bb-469f-acdd-bcadfc4261e7", { trap: "In NDA practice, 32 in 100 chose B. Both sides of B are the whole universe.", faster: "Take A = C = empty and B = everything. Only option C breaks." }),
      ],
      close: [
        wrong("Not in the middle", r`$x\notin A\cap B$, so $x\notin A$ and $x\notin B$`, r`It may still be in one of them. Say "or".`, two("a", "b")),
        recap("Check identities on the three parts.", r`$A - B = A\cap B'$, and it is not $B - A$.`, "An odd number of complements leaves one.", "One failing example kills a statement."),
        ...homework("0d4c17cd-33cb-49cb-9e8e-16136cd169e4", "ee2f770c-09c5-4259-ba85-bb00ab899191", "a9b88cbb-c631-42a6-baeb-19f4d1fff9cb", "dddd2978-81b3-4141-9f27-47b8ad854d1d", "efd97b0b-e6f5-42cc-a564-d64650d8941a", "4f3ab0d9-7c65-4da1-be6c-57ebb3f89f70"),
      ],
    },
    {
      title: "Counting with circles",
      goal: "Count the union, the overlap and the exactly-one parts, for two and three sets.",
      recall: [
        ask("Union", r`$n(A)=5$, $n(B)=4$, $n(A\cap B)=2$. Find $n(A\cup B)$.`, "5 + 4 − 2 = 7.", undefined, after(venn(["A", 3], 2, ["B", 2]))),
        ask("Both at once", "Which numbers are multiples of both 2 and 3?", "Multiples of 6.", undefined, after(numbers(Array.from({ length: 18 }, (_, i) => `${i + 1}`), (v) => +v % 6 === 0, 9))),
      ],
      basic: [
        ask("Both games", "30 students: 18 play cricket, 15 football, 6 neither. How many play both?", "24 play something, so 18 + 15 − 24 = 9.", undefined, after(venn(["Cricket", 9], 9, ["Football", 6], 6))),
        idea("Two sets", r`n(A\cup B) = n(A)+n(B)-n(A\cap B)`, ["Exactly one = union − both.", "Count the middle once, not twice.", "Multiples of two numbers: use their LCM."], venn(["A", 9], 9, ["B", 6])),
        q("f195de0d-31dc-43dd-b724-3ced0c0e821a", after(venn(["Cricket", 19], 15, ["Football", 11])), { trap: "45 is 'at least one'. Exactly one drops the 15 who play both.", faster: "No one is outside, so exactly one = (45 − 26) + (45 − 34) = 30." }),
        q("ee27ec67-5d65-459a-8af4-20c810ec38d7", after(venn(["Set A", 184], 66, ["Set B", 134])), { trap: "Common ones are multiples of 6 up to 400, the smaller limit." }),
        q("c95859db-ad76-4a2e-aff3-618b83cd0913", after(bars(["Music", [[635, "635"], [45, ""], rest(170)]], ["Dance", [rest(635), [45, ""], [170, "170"]]])), { faster: "Least both = 680 + 215 − 850 = 45." }),
      ],
      build: [
        idea("Least and most", r`n(A\cap B) \ge n(A)+n(B)-n(U)`, ["Least overlap: spread the two groups apart.", "Most overlap: the smaller set sits inside.", "Least union: the smaller set sits inside."], nest("smaller set", "bigger set")),
        q("56c2cb37-8e59-4844-9dfd-b92f03663820", after(bars(["X", [[370, "370"], rest(130)]], ["Y", [rest(260), [240, "240"]]])), { trap: "240 is the MOST who can like both, not the least." }),
        q("fc4d0e77-00cd-45c5-a543-aceefd2a7799", after(nest("A: 3 elements", "B: 6 elements")), { trap: "The least union is not 3 + 6. Put A inside B." }),
        q("0f2fb580-95ae-4ee5-ba37-23d3cade454c", after(vennShade(["X", "Y"], ["a", "b"], { a: "2n", both: "n", b: "n" })), { trap: "X − Y has 2n and Y − X has n. Multiply them, do not add." }),
      ],
      exam: [
        idea("Three sets", r`\text{exactly two} = \textstyle\sum\text{pairs} - 3\,(\text{all three})`, ["Adding the three totals counts one part once.", "It counts two parts twice and the middle three times.", "Total = one + two + three + none."], venn3(["A", "B", "C"], { a: 1, b: 1, c: 1, ab: 2, ac: 2, bc: 2, all: 3 })),
        q("91aae553-31cf-4e55-bea4-e4f5574d6783", after(bars(["240", [[60, "one"], [110, "two"], [60, "three"], rest(10)]])), { faster: "240 − 10 − 60 − 110 = 60. The three pass totals are not needed." }),
        q("096b96a4-58b6-4cc4-8f70-5f9db7fa8c98", after(bars(split("Medals", [80, "80 medals"]), ["Students", [[60, "60 students"], rest(20)]])), { faster: "Put x = 4: 80 medals, 60 students, 4 got three. Exactly two is 12. Only C gives 12." }),
        challenge("6b73bdf6-b722-4f1b-9382-a019f0fa0708", after(bars(["x = 4", [[44, "one"], [12, "two"], [4, ""]]])), { trap: "At least two includes the ones with all three." }),
      ],
      close: [
        wrong("Sum of the pairs", "Exactly two = sum of the three pairs.", "Each all-three student is in all 3 pairs. Take away 3 × all three.", venn3(["A", "B", "C"], { a: 4, b: 4, c: 4, ab: 3, ac: 3, bc: 3, all: 2 })),
        recap("Union = A + B − both.", "Least overlap = A + B − total, never below 0.", "Exactly two = pairs − 3 × all three.", "Draw the circles and fill from the middle."),
        ...homework("58c94746-5d6f-4b2a-995a-4628007f2071", "9c7080ef-7e00-4574-8148-766210fae778", "4d2a05e6-3783-4252-9486-8975a859beaf", "7c024b88-cbc0-49be-9f7a-56d52e14c558", "22cbc16d-d881-4233-a240-4aab7e621733"),
      ],
    },
    {
      title: "Relations",
      goal: "List a relation from its rule, and test reflexive, symmetric and transitive.",
      recall: [
        ask("All pairs", r`$A = \{1,2\}$, $B = \{3\}$. Write $A\times B$.`, r`$\{(1,3), (2,3)\}$.`, undefined, after(pairs([1, 2], [3], () => true))),
        ask("How many?", r`A has 4 elements. How many pairs are in $A\times A$?`, r`$4 \times 4 = 16$.`, undefined, after(pairs([1, 2, 3, 4], [1, 2, 3, 4], () => true))),
      ],
      basic: [
        ask("Pick the pairs", r`On $\{1,2,3\}$, list $R = \{(x,y): x<y\}$.`, "(1,2), (1,3), (2,3).", "Column is x, row is y.", after(pairs([1, 2, 3], [1, 2, 3], (x, y) => x < y))),
        idea("Relation", r`R \subseteq A\times B`, ["Domain: the first numbers that are used.", "Range: the second numbers that are used.", "Codomain: the whole of B."], pairs([1, 2, 3], [1, 2, 3], (x, y) => y === x + 1)),
        q("a0742227-84ec-4983-88dc-11c6ea3942b2", after(nest("Functions", "Relations: subsets of A × B")), { trap: "In NDA practice, 38 in 100 chose all three. Not every relation is a function." }),
        q("1c431386-3947-436c-8343-52b2581f7ce0", after(numbers(["(1,1)", "(4,5)", "(7,9)", "(10,13)", "(13,17)", "(16,21)"], (_, i) => i < 5, 3)), { trap: "x = 16 gives y = 21, outside A. Both numbers must lie in A." }),
        q("a820c6d4-6ebb-43be-a4ab-bf467822afb6", after(pairs([-3, -2, -1, 0, 1, 2, 3], [0, 1, 4, 9], (x, y) => Math.abs(x) < y, "15")), { faster: "y = 0 gives none, y = 1 only x = 0, y = 4 and y = 9 give all seven." }),
      ],
      build: [
        ask("Look for yourself", r`$R = \{(1,1),(2,2),(3,3),(1,2)\}$ on $\{1,2,3\}$. Is (2,1) in R?`, "No. So R is not symmetric.", undefined, pairs([1, 2, 3], [1, 2, 3], (x, y) => x === y || (x === 1 && y === 2))),
        idea("Three properties", undefined, ["Reflexive: (a, a) is in R for EVERY a.", "Symmetric: (a, b) in R gives (b, a) in R.", "Transitive: (a, b) and (b, c) give (a, c).", "Equivalence: all three."], pairs([1, 2, 3], [1, 2, 3], (x, y) => x === y || (x < 3 && y < 3))),
        q("3fd9aa88-763f-4835-a146-4cb28272308d", after(pairs([1, 4, 16], [1, 4, 16], (x, y) => x === y || x === 4 * y)), { faster: "(x − y)(x − 4y) = 0, so x = y or x = 4y. Test (4, 1) and (16, 4)." }),
        q("77370722-65a8-4c48-bf51-3366436fe241", after(numbers(["(1,1)", "(8,2)", "(27,3)", "(64,4)"], () => false, 4)), { trap: "(8, 2) is in R but (2, 8) is not." }),
      ],
      exam: [
        q("371fd0fa-795d-429d-91bc-f431d0cb5b37", after(graph("The V shaped curve y = |x|: the pairs (x, y) with |x| ≤ y lie on or above it.", { from: -3, to: 3, low: -1, high: 3, curves: [{ f: Math.abs }], areas: [{ f: () => 3, g: Math.abs, from: -3, to: 3 }] })), { trap: "Reflexive fails for a negative x: |−1| ≤ −1 is false." }),
        q("b4d79bae-5459-43be-a184-e8140182c509", after(shadedLine(-2, 2, [[-1, 1, "open", "open"]])), { trap: "For x, y in (−1, 1), |x + y| < 2 always. Every pair is in R." }),
        q("39a97237-061e-4ad4-b941-36371e9e2db1", after(pairs([1, 2, 3], [1, 2, 3], (x, y) => x === y || x + y === 3)), { trap: "A union of two TRANSITIVE relations may fail. III uses ∩." }),
        challenge("61df89e1-7ed5-4ce5-aba4-dda75b2efe8a", after(pairs([1, 2, 3, 5, 6], [1, 2, 3, 5, 6], (x, y) => (x === 3 && y === 1) || (x === 6 && y === 2) || (x === 5 && y === 3))), { trap: "25 pairs means A has 5 elements. The pairs give all five." }),
      ],
      close: [
        wrong("Reflexive on the pairs you see", "(1,1), (2,2), (3,3) are there, so R is reflexive.", "If the set is {1, 2, 3, 4}, then (4,4) must be there too.", pairs([1, 2, 3, 4], [1, 2, 3, 4], (x, y) => x === y && x < 4)),
        recap("A relation is a set of pairs.", "Reflexive needs every element of the set.", "To break a property, find one pair.", r`Factor the rule first.`),
        ...homework("a22e5afd-40cd-48dd-a397-eafbbb755e60", "e8a7ed2c-5698-4584-baa0-cbb560eb14ee", "e735cdd7-a853-48c5-a4b6-0568f8b51931", "aff1dea2-b201-4129-a0ff-a34b12e3f8af", "8f40915b-47a1-4380-b5c7-48efce8973c5", "145966d2-8bc2-4579-abce-abaee02a43b4"),
      ],
    },
  ]
);
