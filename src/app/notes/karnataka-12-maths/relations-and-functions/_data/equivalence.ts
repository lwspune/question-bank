import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_RF_EQUIVALENCE_NOTE: SubtopicNote = {
  subtopicName: "Equivalence Relations and Classes",
  title: "Equivalence Relations and Classes",
  oneLineDefinition:
    "An equivalence relation is reflexive, symmetric and transitive; it sorts the set into equivalence classes that do not overlap.",
  whyItMatters:
    "2 questions, both in 2026 and both the 3-mark Q30: show that congruence of triangles is an equivalence relation (March) and that 'is parallel to' on the lines of a plane is one (April). Both are proofs from the NCERT chapter, so the three-line proof with general elements is the whole skill.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamrf-equiv-proof",
      name: "Proving an equivalence relation with general elements",
      intuition:
        "Relations like 'is congruent to' or 'leaves the same remainder as' describe things that are alike. Anything is alike to itself, likeness works both ways, and it passes along a chain. Proving all three makes the relation an equivalence relation.",
      definition:
        "- A relation R in a set A is an **equivalence relation** if R is **reflexive, symmetric and transitive**.\n" +
        "- Write the proof in three labelled lines, with general elements such as \\(T_1, T_2, T_3\\) or \\(a, b, c\\).\n" +
        "- **Reflexive**: show \\((a, a) \\in R\\) for every a.\n" +
        "- **Symmetric**: start from \\((a, b) \\in R\\) and reach \\((b, a) \\in R\\).\n" +
        "- **Transitive**: start from \\((a, b) \\in R\\) and \\((b, c) \\in R\\) and reach \\((a, c) \\in R\\).\n" +
        "- Finish with the sentence: R is reflexive, symmetric and transitive, so R is an equivalence relation.",
      formula: {
        label: "Equivalence relation",
        latex: "\\text{reflexive} \\;+\\; \\text{symmetric} \\;+\\; \\text{transitive}",
      },
      authoredExample: {
        prompt:
          "Show that the relation \\(R = \\{(a, b) : a - b \\text{ is divisible by } 7\\}\\) in \\(\\mathbb{Z}\\) is an equivalence relation.",
        steps: [
          "Reflexive: \\(a - a = 0 = 7 \\times 0\\), so \\((a, a) \\in R\\) for every integer a.",
          "Symmetric: if \\((a, b) \\in R\\), then \\(a - b = 7k\\) for an integer k.",
          "So \\(b - a = 7(-k)\\), which is divisible by 7, and \\((b, a) \\in R\\).",
          "Transitive: if \\(a - b = 7k\\) and \\(b - c = 7m\\), then \\(a - c = (a - b) + (b - c) = 7(k + m)\\).",
          "So \\((a, c) \\in R\\).",
          "R is reflexive, symmetric and transitive, so R is an equivalence relation.",
        ],
        answer: "R is an equivalence relation",
      },
      selfCheckExample: {
        prompt:
          "Is the relation \\(R = \\{(a, b) : a - b \\text{ is an integer}\\}\\) in \\(\\mathbb{R}\\) an equivalence relation?",
        steps: [
          "Reflexive: \\(a - a = 0\\), an integer.",
          "Symmetric: \\(b - a = -(a - b)\\), an integer.",
          "Transitive: \\(a - c = (a - b) + (b - c)\\), a sum of integers.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        {
          prompt:
            "R is the relation in the set of all people given by \\((x, y) \\in R\\) if x is taller than y. Is R an equivalence relation?",
          answer: "No: nobody is taller than themself, so R is not reflexive (it is not symmetric either)",
        },
        {
          prompt:
            "Is the relation \\(R = \\{(L_1, L_2) : L_1 \\text{ is perpendicular to } L_2\\}\\) in the set of lines of a plane an equivalence relation?",
          answer: "No: no line is perpendicular to itself, so R is not reflexive",
        },
      ],
      pyqExampleId: "e841e2e3-fa96-49b5-8ee9-0d1c140e7f3e",
      traps: [
        {
          title: "Leaving out the closing sentence",
          body: "Three correct lines without 'so R is an equivalence relation' answer a different question. Name all three properties in the last line; the 3-mark answer is not complete without it.",
        },
        {
          title: "Perpendicular treated like parallel",
          body: "'Is perpendicular to' is symmetric, but it is not reflexive, and it is not transitive: if \\(L_1 \\perp L_2\\) and \\(L_2 \\perp L_3\\), then \\(L_1\\) is parallel to \\(L_3\\), not perpendicular to it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamrf-equiv-lines",
      name: "Parallel lines and the equivalence class of a line",
      intuition:
        "An equivalence relation sorts the set into groups of alike things. For 'is parallel to', a group is all the lines that point the same way, which means all the lines with one slope.",
      definition:
        "- The **equivalence class** \\([a]\\) is the set of all elements of A related to a.\n" +
        "- Two classes are either equal or have no element in common, and together they make up the whole set.\n" +
        "- For lines, a line is taken as parallel to itself, so 'is parallel to' is reflexive.\n" +
        "- Parallel lines have equal slopes, so the class of the line \\(y = mx + c\\) is every line \\(y = mx + k\\), \\(k \\in \\mathbb{R}\\).\n" +
        "- The class of a vertical line \\(x = p\\) is every vertical line \\(x = q\\), \\(q \\in \\mathbb{R}\\).",
      formula: {
        label: "Equivalence class of a",
        latex: "[a] = \\{x \\in A : (x, a) \\in R\\}",
      },
      authoredExample: {
        prompt:
          "R is the relation in the set of all lines in the XY plane given by \\((L_1, L_2) \\in R\\) if \\(L_1\\) is parallel to \\(L_2\\). Find the set of all lines related to the line \\(y = -3x + 5\\).",
        steps: [
          "A line is related to \\(y = -3x + 5\\) exactly when it is parallel to it.",
          "Parallel lines have equal slopes, and the slope here is \\(-3\\).",
          "So the related lines are \\(y = -3x + k\\) for every real k.",
          "\\(k = 5\\) gives the line itself, which belongs to its own class.",
        ],
        answer: "\\(\\{L : L \\text{ is the line } y = -3x + k,\\ k \\in \\mathbb{R}\\}\\)",
      },
      selfCheckExample: {
        prompt:
          "For the relation 'is parallel to', which line is in the class of \\(y = 4x - 1\\): \\(y = 4x + 9\\) or \\(y = -4x - 1\\)?",
        steps: ["Only \\(y = 4x + 9\\) has the same slope, 4."],
        answer: "\\(y = 4x + 9\\)",
      },
      practiceSet: [
        {
          prompt:
            "In \\(A = \\{2, 3, 4, 5, 6, 7, 8, 9\\}\\), \\(R = \\{(a, b) : a - b \\text{ is divisible by } 4\\}\\). Write \\([3]\\).",
          answer: "\\(\\{3, 7\\}\\)",
        },
        {
          prompt:
            "For the relation 'is parallel to', are the classes of \\(y = x + 2\\) and \\(y = x - 6\\) different?",
          answer: "No: both lines have slope 1, so they are in the same class",
        },
      ],
      pyqExampleId: "92808604-0f0c-4983-bb9f-b027565a2836",
      traps: [
        {
          title: "Giving one line as the class",
          body: "The class of \\(y = -3x + 5\\) is not one line such as \\(y = -3x + 2\\). It is the whole family \\(y = -3x + k\\), and it includes the given line itself.",
        },
        {
          title: "Skipping the reflexive line",
          body: "In the parallel-lines proof, write that every line is taken as parallel to itself. Without it the reflexive step has no reason, and the step carries its own mark.",
        },
      ],
    },
  ],
};
