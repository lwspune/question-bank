import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_RF_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Relations",
  title: "Types of Relations",
  oneLineDefinition:
    "A relation in a set A is a set of ordered pairs picked from A × A by a rule; its domain is the set of first entries, its range the set of second entries, and it may be reflexive, symmetric or transitive.",
  whyItMatters:
    "3 questions, all from 2025 and 2026. The 2025 paper opened with an MCQ on the range of a relation on N given by a rule, and its Q3(iii) asked for the graph of the modulus function (1 mark). The 2026 paper set the 2-mark Q4: prove that the relation a ≤ b on the real numbers is reflexive and transitive but not symmetric.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmrf-roster",
      name: "Listing a relation, its domain and its range",
      intuition:
        "A rule like \"b is twice a\" is hard to judge in your head. Write the pairs out one by one: once the list is on paper, the domain is the first numbers and the range is the second numbers. Most marks lost here come from a pair that should not be in the list at all.",
      definition:
        "- A **relation** R in a set A is a subset of \\(A \\times A\\). A pair \\((a, b)\\) is in R only when it passes **every** condition of the rule.\n" +
        "- **Roster form**: list every pair of R inside braces.\n" +
        "- **Domain** of R: the set of first entries \\(a\\). **Range** of R: the set of second entries \\(b\\).\n" +
        "- When the set is N, every entry must be a natural number: a value of 0 or a negative value knocks that pair out.\n" +
        "- The two extreme relations are the **empty relation** \\(R = \\phi\\) (no pair passes) and the **universal relation** \\(R = A \\times A\\) (every pair passes).",
      formula: {
        label: "Domain and range of a relation",
        latex:
          "\\text{Domain} = \\{a : (a, b) \\in R\\}, \\qquad \\text{Range} = \\{b : (a, b) \\in R\\}",
      },
      authoredExample: {
        prompt:
          "In the set \\(A = \\{1, 2, 3, 4, 5, 6\\}\\), \\(R = \\{(a, b) : b \\text{ is a multiple of } a,\\ a \\ne b\\}\\). Write R in roster form and find its domain and range.",
        steps: [
          "Take \\(a = 1\\): every element is a multiple of 1, so \\((1, 2), (1, 3), (1, 4), (1, 5), (1, 6)\\).",
          "Take \\(a = 2\\): the multiples of 2 in A, other than 2, are 4 and 6, so \\((2, 4), (2, 6)\\).",
          "Take \\(a = 3\\): only 6, so \\((3, 6)\\). For \\(a = 4, 5, 6\\) no larger multiple lies in A.",
          "\\(R = \\{(1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (2, 4), (2, 6), (3, 6)\\}\\).",
          "Domain = first entries = \\(\\{1, 2, 3\\}\\). Range = second entries = \\(\\{2, 3, 4, 5, 6\\}\\).",
        ],
        answer: "Domain \\(\\{1, 2, 3\\}\\), range \\(\\{2, 3, 4, 5, 6\\}\\)",
      },
      selfCheckExample: {
        prompt:
          "R is the relation on N given by \\(R = \\{(x, y) : x + y = 5\\}\\). Find the range of R.",
        steps: [
          "Both x and y are natural numbers, so the pairs are \\((1, 4), (2, 3), (3, 2), (4, 1)\\).",
          "Read off the second entries.",
        ],
        answer: "\\(\\{1, 2, 3, 4\\}\\)",
      },
      practiceSet: [
        {
          prompt:
            "Write in roster form the relation \\(R = \\{(a, b) : a, b \\in N,\\ b = a^2,\\ a < 4\\}\\).",
          answer: "\\(R = \\{(1, 1), (2, 4), (3, 9)\\}\\)",
        },
        {
          prompt:
            "Find the domain of \\(R = \\{(x, y) : y = x + 1\\}\\) in the set \\(\\{1, 2, 3, 4\\}\\).",
          answer: "\\(R = \\{(1, 2), (2, 3), (3, 4)\\}\\), so the domain is \\(\\{1, 2, 3\\}\\)",
        },
      ],
      pyqExampleId: "5b147617-ca59-4743-819f-93b55dba4bd3",
      traps: [
        {
          title: "Keeping a pair whose entry is not natural",
          body: "For \\(R = \\{(a, b) : a = b - 7,\\ b < 10\\}\\) on N, the value \\(b = 7\\) gives \\(a = 0\\), which is not a natural number, so \\((0, 7)\\) is not in R. Only \\(b = 8\\) and \\(b = 9\\) survive, giving \\(R = \\{(1, 8), (2, 9)\\}\\).",
        },
        {
          title: "Giving the domain when the range is asked",
          body: "The range is the set of SECOND entries. In an MCQ the set of first entries is always printed as one of the options, so read which set the question wants before you tick.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmrf-rst",
      name: "Proving a relation reflexive, symmetric or transitive",
      intuition:
        "A property that HOLDS must be shown for every element, so you argue with letters a, b, c. A property that FAILS needs only one pair that breaks it, so you name real numbers. Keep the two kinds of argument apart and each line earns its mark.",
      definition:
        "- **Reflexive**: \\((a, a) \\in R\\) for every a in the set.\n" +
        "- **Symmetric**: \\((a, b) \\in R\\) implies \\((b, a) \\in R\\).\n" +
        "- **Transitive**: \\((a, b) \\in R\\) and \\((b, c) \\in R\\) together imply \\((a, c) \\in R\\).\n" +
        "- A relation that is all three is an **equivalence relation**.\n" +
        "- Write the answer as three short paragraphs, one per property. To prove one that holds, start with general elements; to show one that fails, write a pair in R whose reverse (or whose chain) is not in R.",
      formula: {
        label: "Symmetric",
        latex: "(a, b) \\in R \\;\\Rightarrow\\; (b, a) \\in R",
      },
      authoredExample: {
        prompt:
          "R is the relation in the set of real numbers given by \\(R = \\{(a, b) : a - b \\ge 2\\}\\). Check whether R is reflexive, symmetric or transitive.",
        steps: [
          "Reflexive: \\(a - a = 0\\), and \\(0 \\ge 2\\) is false, so \\((a, a) \\notin R\\). For example \\((4, 4) \\notin R\\). Not reflexive.",
          "Symmetric: \\((5, 1) \\in R\\) since \\(5 - 1 = 4 \\ge 2\\), but \\((1, 5) \\notin R\\) since \\(1 - 5 = -4\\). Not symmetric.",
          "Transitive: let \\((a, b) \\in R\\) and \\((b, c) \\in R\\). Then \\(a - b \\ge 2\\) and \\(b - c \\ge 2\\).",
          "Adding, \\(a - c \\ge 4 \\ge 2\\), so \\((a, c) \\in R\\). Transitive.",
        ],
        answer: "R is transitive, but neither reflexive nor symmetric",
      },
      selfCheckExample: {
        prompt:
          "Is the relation \\(R = \\{(a, b) : a \\text{ divides } b\\}\\) in the set N symmetric?",
        steps: ["2 divides 6, so \\((2, 6) \\in R\\); 6 does not divide 2, so \\((6, 2) \\notin R\\)."],
        answer: "No, it is not symmetric",
      },
      practiceSet: [
        {
          prompt: "Is the relation \\(R = \\{(a, b) : a = b\\}\\) in the set of real numbers transitive?",
          answer: "Yes: \\(a = b\\) and \\(b = c\\) give \\(a = c\\)",
        },
        {
          prompt:
            "Is the relation \\(R = \\{(4, 5), (5, 4)\\}\\) in the set \\(\\{4, 5, 6\\}\\) reflexive?",
          answer: "No: \\((4, 4)\\) is not in R",
        },
      ],
      pyqExampleId: "c634f3fd-981a-427c-8240-d0a217af99ab",
      traps: [
        {
          title: "Proving a property with one example",
          body: "Showing \\((3, 3) \\in R\\) does not prove R reflexive. A property that holds must be argued for a general element: \"for every real a, ...\". A single example proves only that a property fails.",
        },
        {
          title: "Testing symmetry with a pair like (a, a)",
          body: "The pair \\((7, 7)\\) reverses to itself, so it can never show that a relation is not symmetric. Pick two DIFFERENT elements, such as \\((7, 9)\\), and check whether \\((9, 7)\\) is in R.",
        },
        {
          title: "Not symmetric, with no pair written",
          body: "\"R is not symmetric\" on its own earns nothing. The mark is for the line that names a pair in R and says that its reverse is not in R.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmrf-modgraph",
      name: "The modulus function and its graph",
      intuition:
        "The modulus keeps a number's size and throws away its sign. So the right half of the graph is the line y = x, and the left half is that line folded up above the x-axis: two straight arms meeting at the origin in a V.",
      definition:
        "- The **modulus function** \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = |x|\\), is \\(x\\) when \\(x \\ge 0\\) and \\(-x\\) when \\(x < 0\\).\n" +
        "- Its graph is two straight lines: \\(y = x\\) for \\(x \\ge 0\\) and \\(y = -x\\) for \\(x < 0\\). They meet at the origin, which is the lowest point.\n" +
        "- The graph never goes below the x-axis, and it is symmetric about the y-axis, since \\(|-x| = |x|\\).\n" +
        "- Its range is the set of non-negative real numbers. It is not one-one (\\(|-k| = |k|\\)) and not onto (a negative number is never an image).\n" +
        "- To draw it in the answer book: label both axes, mark the origin, plot two points on each arm, and join them with straight lines.",
      formula: {
        label: "Modulus function",
        latex: "|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}",
      },
      authoredExample: {
        prompt: "Describe the graph of \\(f(x) = |x - 2|\\) and give three points on it.",
        steps: [
          "For \\(x \\ge 2\\), \\(f(x) = x - 2\\); for \\(x < 2\\), \\(f(x) = 2 - x\\).",
          "The arms meet where \\(x - 2 = 0\\), at \\((2, 0)\\), the lowest point.",
          "\\(f(0) = |0 - 2| = 2\\) and \\(f(4) = |4 - 2| = 2\\), so \\((0, 2)\\) and \\((4, 2)\\) are on the graph.",
          "So the graph is the V of \\(y = |x|\\) moved 2 units to the right, symmetric about the line \\(x = 2\\).",
        ],
        answer: "A V with vertex \\((2, 0)\\), passing through \\((0, 2)\\) and \\((4, 2)\\)",
      },
      selfCheckExample: {
        prompt: "Where does the graph of \\(f(x) = |x| + 1\\) meet the y-axis?",
        steps: ["Put \\(x = 0\\): \\(f(0) = 0 + 1 = 1\\)."],
        answer: "At \\((0, 1)\\)",
      },
      practiceSet: [
        {
          prompt: "Is the modulus function \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = |x|\\), one-one?",
          answer: "No: \\(f(-6) = f(6) = 6\\)",
        },
        {
          prompt: "Find \\(f(-3.5)\\) for \\(f(x) = |x|\\).",
          answer: "\\(3.5\\)",
        },
      ],
      pyqExampleId: "ff854438-76a1-4e6a-a1df-89ae084a3446",
      traps: [
        {
          title: "Drawing a U instead of a V",
          body: "Both arms of \\(y = |x|\\) are straight lines, and they meet in a sharp corner at the origin. A rounded curve there is the graph of \\(y = x^2\\), not of \\(|x|\\).",
        },
        {
          title: "Taking the left arm below the x-axis",
          body: "For \\(x < 0\\) the graph is \\(y = -x\\), which is positive: at \\(x = -4\\), \\(y = 4\\). Drawing \\(y = x\\) on the left as well gives a straight line through the origin, which is wrong.",
        },
      ],
    },
  ],
};
