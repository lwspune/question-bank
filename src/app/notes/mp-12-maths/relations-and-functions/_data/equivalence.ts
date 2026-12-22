import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_RF_EQUIVALENCE_NOTE: SubtopicNote = {
  subtopicName: "Equivalence Relations and Classes",
  title: "Equivalence Relations and Classes",
  oneLineDefinition:
    "A relation that is reflexive, symmetric and transitive is an equivalence relation; it splits the set into equivalence classes that do not overlap.",
  whyItMatters:
    "4 questions: 1 in 2024, 1 in 2025 and 2 in 2026. The 1-mark parts ask for the name of a relation that is reflexive, symmetric and transitive (2024 blank), the number of equivalence relations in a three-element set that contain a given pair (2025 blank) and the definition itself (2026). The 2026 Q6 asked you to show that congruence of triangles is an equivalence relation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmrf-equiv",
      name: "Equivalence relation: definition and proof",
      intuition:
        "Think of 'has the same remainder as' or 'is congruent to'. Each thing is like itself, the likeness works both ways, and it passes along a chain. A relation that does all three is an equivalence relation.",
      definition:
        "- A relation R in a set A is an **equivalence relation** if R is **reflexive, symmetric and transitive**.\n" +
        "- To prove it, take general elements and write three lines, one for each property, each ending with what it shows.\n" +
        "- Reflexive: show \\((a, a) \\in R\\) for every a.\n" +
        "- Symmetric: start from \\((a, b) \\in R\\) and reach \\((b, a) \\in R\\).\n" +
        "- Transitive: start from \\((a, b) \\in R\\) and \\((b, c) \\in R\\) and reach \\((a, c) \\in R\\).\n" +
        "- End with the sentence: being reflexive, symmetric and transitive, R is an equivalence relation.",
      formula: {
        label: "Equivalence relation",
        latex: "\\text{equivalence} = \\text{reflexive} + \\text{symmetric} + \\text{transitive}",
      },
      authoredExample: {
        prompt:
          "R is the relation in Z given by \\(R = \\{(a, b) : a \\le b\\}\\). Is R an equivalence relation? Name the property that fails, if any.",
        steps: [
          "Reflexive: \\(a \\le a\\) for every integer a, so \\((a, a) \\in R\\).",
          "Symmetric: \\(2 \\le 9\\), so \\((2, 9) \\in R\\), but \\(9 \\le 2\\) is false, so \\((9, 2) \\notin R\\). Not symmetric.",
          "Transitive: \\(a \\le b\\) and \\(b \\le c\\) give \\(a \\le c\\), so R is transitive.",
        ],
        answer: "No: R is reflexive and transitive but not symmetric, so it is not an equivalence relation",
      },
      selfCheckExample: {
        prompt:
          "Is the relation \\(R = \\{(a, b) : a + b \\text{ is even}\\}\\) in Z an equivalence relation?",
        steps: [
          "Reflexive: \\(a + a = 2a\\) is even.",
          "Symmetric: \\(b + a = a + b\\).",
          "Transitive: \\(a + c = (a + b) + (b + c) - 2b\\), a sum of even numbers.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        {
          prompt: "Is the relation 'a divides b' in N an equivalence relation?",
          answer: "No: 3 divides 12 but 12 does not divide 3, so it is not symmetric",
        },
        {
          prompt:
            "R is the relation in the set of all books in a library given by \\((x, y) \\in R\\) if x and y have the same number of pages. Is R an equivalence relation?",
          answer: "Yes: it is reflexive, symmetric and transitive",
        },
      ],
      pyqExampleId: "bd8ebf69-e08c-4b1f-9e39-13b5dbd00c40",
      traps: [
        {
          title: "A definition with two of the three",
          body: "An equivalence relation is reflexive AND symmetric AND transitive. A 1-mark definition that leaves out one of the three is wrong, and so is a blank filled with 'reflexive' or 'symmetric'.",
        },
        {
          title: "Proving with one example",
          body: "Showing that one particular pair works proves nothing about every pair. Write the proof with general elements such as \\(T_1, T_2, T_3\\) or \\(a, b, c\\), and use one particular pair only to show a property FAILS.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmrf-classes",
      name: "Equivalence classes and counting equivalence relations",
      intuition:
        "An equivalence relation sorts a set into groups: inside a group every element is related to every other, and no element is related to anything outside its group. Choosing the groups is the same as choosing the relation.",
      definition:
        "- The **equivalence class** [a] is the set of all elements of A related to a.\n" +
        "- An equivalence relation divides A into classes that are mutually disjoint and whose union is A.\n" +
        "- Two classes are either equal or have no element in common.\n" +
        "- So to count the equivalence relations that contain a pair \\((x, y)\\), keep x and y in one class and count the ways to group the remaining elements.\n" +
        "- Containing \\((x, y)\\) forces \\((y, x)\\) (symmetric) and every \\((a, a)\\) (reflexive).",
      formula: {
        label: "Equivalence class of a",
        latex: "[a] = \\{x \\in A : (x, a) \\in R\\}",
      },
      authoredExample: {
        prompt:
          "R is the relation in \\(A = \\{10, 11, 12, 13, 14, 15\\}\\) given by \\(R = \\{(a, b) : a - b \\text{ is divisible by } 3\\}\\). Write the equivalence classes of R.",
        steps: [
          "Group the elements by their remainder on division by 3.",
          "Remainder 1: \\(10, 13\\). Remainder 2: \\(11, 14\\). Remainder 0: \\(12, 15\\).",
          "Two elements are related exactly when they are in the same group.",
        ],
        answer: "\\([10] = \\{10, 13\\}\\), \\([11] = \\{11, 14\\}\\), \\([12] = \\{12, 15\\}\\)",
      },
      selfCheckExample: {
        prompt:
          "R is the relation in \\(\\{20, 21, 22, 23, 24, 25\\}\\) given by \\(R = \\{(a, b) : a - b \\text{ is even}\\}\\). Write [21].",
        steps: ["The elements whose difference from 21 is even are the odd ones."],
        answer: "\\(\\{21, 23, 25\\}\\)",
      },
      practiceSet: [
        {
          prompt: "How many equivalence relations are there in the set \\(\\{p, q\\}\\)?",
          answer: "2: \\(\\{(p, p), (q, q)\\}\\) and \\(\\{p, q\\} \\times \\{p, q\\}\\)",
        },
        {
          prompt: "Can two different equivalence classes of one equivalence relation have an element in common?",
          answer: "No: two classes are either equal or disjoint",
        },
      ],
      pyqExampleId: "6a25c7ac-a1bc-4e56-afd1-e41b358f1405",
      traps: [
        {
          title: "Forgetting the universal relation",
          body: "\\(A \\times A\\) is always an equivalence relation and contains every pair, so it is counted in every 'how many equivalence relations contain ...' blank. Leaving it out makes the count one too small.",
        },
        {
          title: "Adding only the given pair",
          body: "A relation in \\(\\{p, q, r\\}\\) with only \\((p, q)\\) is not an equivalence relation. It must also hold \\((q, p)\\) and \\((p, p), (q, q), (r, r)\\); only then is it the smallest one containing \\((p, q)\\).",
        },
      ],
    },
  ],
};
