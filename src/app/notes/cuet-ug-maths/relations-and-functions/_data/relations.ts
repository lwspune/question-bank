import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_RF_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Relations: Reflexive, Symmetric, Transitive and Equivalence",
  title: "Relations: Reflexive, Symmetric, Transitive and Equivalence",
  oneLineDefinition:
    "A relation on a set is a set of ordered pairs from it; testing it means checking three properties one by one, and an equivalence relation has all three.",
  whyItMatters:
    "This page has 4 questions, one in every year from 2023 to 2026. Two ask which properties a given relation has (less than or equal to on the reals, and a rule on a finite set where domain and range are asked too). Two are about equivalence: parallel lines, and counting the relations on a small set that are reflexive and symmetric but not transitive.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmrf-types",
      name: "Reflexive, symmetric and transitive: the three tests",
      intuition:
        "A relation R on a set A is just a list of ordered pairs (a, b) from A × A, read as a is related to b. Each property is a promise about that list. Reflexive promises every element is related to itself. Symmetric promises every pair comes with its reverse. Transitive promises that two linked pairs always bring the shortcut pair. To show a property fails you need one counterexample; to show it holds you need an argument that covers every case.",
      definition:
        "- **Reflexive:** \\((a, a) \\in R\\) for every a in A. One missing element breaks it.\n" +
        "- **Symmetric:** \\((a, b) \\in R \\Rightarrow (b, a) \\in R\\).\n" +
        "- **Transitive:** \\((a, b) \\in R\\) and \\((b, c) \\in R \\Rightarrow (a, c) \\in R\\).\n" +
        "- The **domain** of R is the set of first entries, the **range** the set of second entries that actually occur.\n" +
        "- A rule such as y = kx on a finite set keeps only the pairs whose second entry stays inside the set, so list the pairs first.\n" +
        "- The **empty relation** relates nothing; the **universal relation** A × A relates everything and is an equivalence relation.",
      formula: {
        label: "The three properties",
        latex:
          "\\text{Reflexive: } (a,a) \\in R \\ \\forall a, \\qquad \\text{Symmetric: } (a,b) \\in R \\Rightarrow (b,a) \\in R, \\qquad \\text{Transitive: } (a,b),(b,c) \\in R \\Rightarrow (a,c) \\in R",
      },
      authoredExample: {
        prompt:
          "On A = {1, 2, 3, 4, 5, 6, 7} let \\(R = \\{(x, y) : y = x + 4\\}\\). Find the domain and range of R, and say which of the three properties it has.",
        steps: [
          "y must stay in A, so x + 4 ≤ 7 and x ≤ 3: \\(R = \\{(1, 5), (2, 6), (3, 7)\\}\\).",
          "Domain {1, 2, 3}, range {5, 6, 7}.",
          "\\((1, 1) \\notin R\\): not reflexive. \\((1, 5) \\in R\\) but \\((5, 1) \\notin R\\): not symmetric.",
          "No pair starts where another ends (no x of R is a y of R), so the transitive promise is never tested: R is transitive.",
        ],
        answer: "Domain {1, 2, 3}, range {5, 6, 7}; transitive only",
      },
      selfCheckExample: {
        prompt: "On the real numbers let a R b mean a < b. Which of the three properties does R have?",
        steps: [
          "a < a is false, so R is not reflexive.",
          "a < b rules out b < a, so R is not symmetric.",
          "a < b and b < c give a < c: transitive.",
        ],
        answer: "Transitive only",
      },
      practiceSet: [
        { prompt: "On {p, q, r}, is R = {(p, p), (q, q)} reflexive?", answer: "No: (r, r) is missing" },
        { prompt: "On the integers, a R b means a − b is even. Is R symmetric?", answer: "Yes: if a − b is even, so is b − a" },
        { prompt: "On the set of people, a R b means a is the brother of b. Is R symmetric?", answer: "No: a can be the brother of his sister b, who is not his brother" },
      ],
      pyqExampleId: "c4dbc0f2-8612-4806-94e2-20ae2a816c8b",
      traps: [
        {
          title: "Reflexive means every element",
          body: "A relation that holds some (a, a) pairs is not reflexive unless it holds (a, a) for every a in the set. List the elements and check each one.",
        },
        {
          title: "An untested promise holds",
          body: "If no two pairs chain together, transitivity can never fail, so the relation is transitive. The empty relation is symmetric and transitive for the same reason.",
        },
        {
          title: "Cut the pairs to the set first",
          body: "On a finite set, a rule like y = kx drops every pair whose y falls outside the set. The domain is then smaller than the set, so find the pairs before naming the domain or range.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmrf-equivalence",
      name: "Equivalence relations, classes and forced pairs",
      intuition:
        "An equivalence relation sorts a set into separate boxes, called equivalence classes: everything in one box is related to everything else in it, and nothing across boxes. Congruence modulo n and being parallel are the standard examples. When you build a relation with given properties, each property forces extra pairs in: symmetry brings the reverse, transitivity brings the shortcut. Counting such relations means following those forced pairs until they stop.",
      definition:
        "- **Equivalence relation** = reflexive + symmetric + transitive.\n" +
        "- Its **equivalence classes** split the set into disjoint pieces whose union is the whole set; the class of a is \\([a] = \\{x : (x, a) \\in R\\}\\).\n" +
        "- Congruence modulo n on the integers, a R b when n divides a − b, has exactly n classes: [0], [1], ..., [n − 1].\n" +
        "- Lines in a plane with l₁ R l₂ when l₁ is parallel to l₂ (a line taken as parallel to itself) form an equivalence relation; perpendicularity is symmetric only.\n" +
        "- **Forcing:** start from the pairs you must have, add all (a, a), add reverses, and see which further pair transitivity would demand. Adding one pair can force a chain of others.",
      formula: {
        label: "Congruence modulo n",
        latex: "a \\equiv b \\pmod n \\text{ when } n \\mid (a - b), \\qquad [a] = \\{x : (x, a) \\in R\\}",
      },
      authoredExample: {
        prompt: "How many equivalence relations on {a, b, c} contain the pair (a, b)?",
        steps: [
          "Reflexive: (a, a), (b, b), (c, c) are in. Symmetric: (b, a) is in. This much is already an equivalence relation, with classes {a, b} and {c}.",
          "Add anything more, say (b, c): symmetry adds (c, b), and transitivity then forces (a, c) and (c, a). The result is all of A × A.",
          "Any other extra pair leads to the same universal relation, so there are no more.",
        ],
        answer: "2: the classes {a, b}, {c}, and the universal relation",
      },
      selfCheckExample: {
        prompt: "On the integers let a R b mean 4 divides a − b. Is R an equivalence relation, and how many classes does it have?",
        steps: [
          "a − a = 0 is divisible by 4: reflexive. If 4 divides a − b it divides b − a: symmetric.",
          "a − c = (a − b) + (b − c), a sum of two multiples of 4: transitive.",
          "The classes are the remainders on division by 4: [0], [1], [2], [3].",
        ],
        answer: "Yes; 4 classes",
      },
      practiceSet: [
        { prompt: "Is 'is perpendicular to' on lines in a plane an equivalence relation?", answer: "No: it is symmetric, but neither reflexive nor transitive" },
        { prompt: "How many equivalence classes does congruence modulo 7 have on the integers?", answer: "7" },
        { prompt: "On {p, q}, what is the smallest equivalence relation containing (p, q)?", answer: "{(p, p), (q, q), (p, q), (q, p)}, which is all of A × A" },
      ],
      pyqExampleId: "a9ff2f26-89ed-493b-a13b-e8ee59face73",
      traps: [
        {
          title: "Symmetric and transitive do not give reflexive",
          body: "The argument 'a R b gives b R a, so a R a' needs some b related to a. An element related to nothing breaks it, so check reflexivity on its own.",
        },
        {
          title: "Classes never overlap",
          body: "Two equivalence classes are either identical or share no element. If an answer shows overlapping classes, the relation is not an equivalence relation.",
        },
        {
          title: "Follow every forced pair",
          body: "Adding one pair to a symmetric relation adds its reverse too, and the two can switch on transitivity for a third pair. Count only after the forcing has stopped.",
        },
      ],
    },
  ],
};
