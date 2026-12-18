import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_RF_EQUIVALENCE_NOTE: SubtopicNote = {
  subtopicName: "Equivalence Relations and Classes",
  title: "Equivalence Relations",
  oneLineDefinition:
    "An equivalence relation is reflexive, symmetric and transitive at once; it sorts a set into classes of elements that count as the same.",
  whyItMatters:
    "17 questions: 4 in 2023, 6 in 2024, 5 in 2025 and 2 in 2026, nearly all of them long proofs. The relation \"a − b is divisible by 5\" (or by 2) on Z came 5 times, books with the same number of pages once. The relation ad = bc on N × N came in 2024 twice and 2026, and a + d = b + c in 2025. Proving R₁ ∩ R₂ an equivalence relation came 4 times, once in 2024 and three times in 2025. The number of equivalence relations on {1, 2, 3} containing (1, 2) was asked in 2024 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmrf-equiv-int",
      name: "Divisibility relations on the integers",
      intuition:
        "\"a − b is divisible by 5\" says a and b leave the same remainder when divided by 5. Every number has the same remainder as itself, the condition reads the same both ways, and two equal remainders in a row stay equal. So it is an equivalence relation, and the template proof works for any divisor and for any \"has the same ...\" relation.",
      definition:
        "- **Reflexive:** \\(a - a = 0 = 5 \\times 0\\), divisible by 5.\n" +
        "- **Symmetric:** if \\(a - b = 5k\\) then \\(b - a = 5(-k)\\), and \\(-k\\) is an integer.\n" +
        "- **Transitive:** if \\(a - b = 5k\\) and \\(b - c = 5l\\), adding gives \\(a - c = 5(k + l)\\).\n" +
        "- Write the multiple as \\(5k\\) with k an integer and say so: that is what makes each step a proof.\n" +
        "- **\"Has the same ...\"** relations (same number of pages, same age, same area) are equivalence relations for the same reason: equality is reflexive, symmetric and transitive.\n" +
        "- The **classes** of \"divisible by n\" are the n remainder classes: for n = 2, the even and the odd integers.",
      formula: {
        label: "The three steps",
        latex: "a - a = 0; \\qquad a - b = nk \\Rightarrow b - a = n(-k); \\qquad a - b = nk,\\ b - c = nl \\Rightarrow a - c = n(k + l)",
      },
      authoredExample: {
        prompt: "On Z, \\(a\\,R\\,b\\) if \\(a - b\\) is divisible by 3. Show R is an equivalence relation and write its classes.",
        steps: [
          "Reflexive: \\(a - a = 0 = 3 \\times 0\\).",
          "Symmetric: \\(a - b = 3k \\Rightarrow b - a = 3(-k)\\).",
          "Transitive: \\(a - b = 3k,\\ b - c = 3l \\Rightarrow a - c = 3(k + l)\\).",
          "Classes: \\([0] = \\{\\dots, -3, 0, 3, \\dots\\}\\), \\([1] = \\{\\dots, -2, 1, 4, \\dots\\}\\), \\([2] = \\{\\dots, -1, 2, 5, \\dots\\}\\).",
        ],
        answer: "An equivalence relation with 3 classes",
      },
      selfCheckExample: {
        prompt: "On the set of students in a school, a R b if a and b were born in the same month. Is R an equivalence relation?",
        steps: ["\"Same month\" is an equality of months: reflexive, symmetric and transitive."],
        answer: "Yes (with 12 classes at most)",
      },
      practiceSet: [
        { prompt: "On Z, a R b if a − b is divisible by 4. Which class contains 10?", answer: "[2] = {…, −2, 2, 6, 10, …}" },
        { prompt: "On Z, a R b if a + b is even. Is R an equivalence relation?", answer: "Yes: a + b even means a and b have the same parity" },
      ],
      pyqExampleId: "b909de31-9f02-446a-ab13-e5915414be76",
      traps: [
        {
          title: "Symmetric step without the minus sign",
          body: "b − a = −(a − b) = 5(−k). Say that −k is an integer; leaving it out is where marks go.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-equiv-pairs",
      name: "Relations on pairs of natural numbers",
      intuition:
        "Here the elements are pairs (a, b), and the rule mixes their parts. Rearrange the rule so each side belongs to one pair: ad = bc is a/b = c/d, and a + d = b + c is a − b = c − d. Then the relation is just \"same fraction\" or \"same difference\", and the three properties follow from equality.",
      definition:
        "- \\((a, b)\\,R\\,(c, d) \\iff ad = bc\\): reflexive since \\(ab = ba\\); symmetric since \\(ad = bc \\Rightarrow cb = da\\).\n" +
        "- Transitive: \\(ad = bc\\) and \\(cf = de\\). Multiply: \\(ad \\cdot cf = bc \\cdot de\\), cancel \\(cd \\ne 0\\) (natural numbers), giving \\(af = be\\).\n" +
        "- \\((a, b)\\,R\\,(c, d) \\iff a + d = b + c\\): reflexive since \\(a + b = b + a\\); symmetric by swapping sides.\n" +
        "- Transitive: add \\(a + d = b + c\\) and \\(c + f = d + e\\) to get \\(a + d + c + f = b + c + d + e\\), so \\(a + f = b + e\\).\n" +
        "- Name the third pair \\((e, f)\\) at the start of the transitive step.",
      formula: {
        label: "Rearranging the rule",
        latex: "ad = bc \\iff \\frac{a}{b} = \\frac{c}{d}; \\qquad a + d = b + c \\iff a - b = c - d",
      },
      authoredExample: {
        prompt: "On \\(N \\times N\\), \\((a, b)\\,R\\,(c, d)\\) if \\(a + b = c + d\\). Show R is an equivalence relation.",
        steps: [
          "Reflexive: \\(a + b = a + b\\).",
          "Symmetric: \\(a + b = c + d \\Rightarrow c + d = a + b\\).",
          "Transitive: \\(a + b = c + d\\) and \\(c + d = e + f\\) give \\(a + b = e + f\\).",
        ],
        answer: "R is an equivalence relation",
      },
      selfCheckExample: {
        prompt: "With \\((a, b)\\,R\\,(c, d) \\iff ad = bc\\), is (2, 3) related to (6, 9)?",
        steps: ["\\(2 \\times 9 = 18\\) and \\(3 \\times 6 = 18\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "With (a, b) R (c, d) iff a + d = b + c, is (5, 2) related to (8, 5)?", answer: "Yes: 5 + 5 = 2 + 8" },
        { prompt: "Why can cd be cancelled in the transitive step for ad = bc?", answer: "c and d are natural numbers, so cd ≠ 0" },
      ],
      pyqExampleId: "706e49d1-2566-4652-9d71-719a278b0a6e",
      traps: [
        {
          title: "Transitivity checked on numbers",
          body: "One example does not prove transitivity. Take general pairs (a, b), (c, d), (e, f) and derive the last condition from the first two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-equiv-intersect",
      name: "The intersection of two equivalence relations",
      intuition:
        "A pair is in R₁ ∩ R₂ when it is in both. Each property can then be borrowed from R₁ and R₂ at the same time: what both relations promise, their common part also keeps. (The union does not work this way, which is why only the intersection is asked.)",
      definition:
        "- **Reflexive:** \\((a, a) \\in R_1\\) and \\((a, a) \\in R_2\\), so \\((a, a) \\in R_1 \\cap R_2\\).\n" +
        "- **Symmetric:** \\((a, b) \\in R_1 \\cap R_2\\) means it is in both; each is symmetric, so \\((b, a)\\) is in both.\n" +
        "- **Transitive:** \\((a, b), (b, c) \\in R_1 \\cap R_2\\) puts both pairs in \\(R_1\\), so \\((a, c) \\in R_1\\); likewise in \\(R_2\\). Hence \\((a, c) \\in R_1 \\cap R_2\\).\n" +
        "- The **union** of two equivalence relations need not be transitive.",
      formula: {
        label: "Membership of the intersection",
        latex: "(a, b) \\in R_1 \\cap R_2 \\iff (a, b) \\in R_1 \\text{ and } (a, b) \\in R_2",
      },
      authoredExample: {
        prompt: "On {1, 2, 3}, \\(R_1\\) relates 1 and 2, and \\(R_2\\) relates 2 and 3 (each also contains all (a, a)). Is \\(R_1 \\cup R_2\\) transitive?",
        steps: [
          "\\((1, 2)\\) and \\((2, 3)\\) are in the union.",
          "\\((1, 3)\\) is in neither \\(R_1\\) nor \\(R_2\\).",
        ],
        answer: "No: the union is not transitive",
      },
      selfCheckExample: {
        prompt: "If (a, b) ∈ R₁ ∩ R₂ and R₁, R₂ are symmetric, why is (b, a) ∈ R₁ ∩ R₂?",
        steps: ["(a, b) ∈ R₁ gives (b, a) ∈ R₁; (a, b) ∈ R₂ gives (b, a) ∈ R₂."],
        answer: "Because it lies in both",
      },
      practiceSet: [
        { prompt: "Is R₁ ∩ R₂ reflexive if R₁ and R₂ are reflexive on A?", answer: "Yes: every (a, a) lies in both" },
      ],
      pyqExampleId: "523409dc-629b-458f-82db-469356c5b11c",
      traps: [
        {
          title: "Proving it for one relation only",
          body: "Each step must say the pair lies in R₁ AND in R₂. Showing it for R₁ alone proves nothing about the intersection.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-equiv-count",
      name: "Building and counting equivalence relations on a small set",
      intuition:
        "An equivalence relation on a small set is fixed by how it groups the elements. Forcing 1 and 2 to be related puts them in one group; what remains is where the other elements go. Count the possible groupings and you have counted the relations.",
      definition:
        "- An equivalence relation on a set is the same thing as a **split into classes** (a partition): elements in one class are all related to each other and to nothing else.\n" +
        "- To count the relations containing a given pair, put that pair in one class, then list every way to place the remaining elements: alone, together, or in an existing class.\n" +
        "- The smallest such relation is \\(\\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\\}\\); the largest is all of \\(A \\times A\\).\n" +
        "- To test a **listed or rule-based** relation, check the three properties; divisibility on a set of numbers is reflexive and transitive but not symmetric.",
      formula: {
        label: "Equivalence relation = partition",
        latex: "\\text{equivalence relations on } A \\;\\longleftrightarrow\\; \\text{ways of splitting } A \\text{ into classes}",
      },
      authoredExample: {
        prompt: "How many equivalence relations on {a, b, c, d} contain the pair (a, b)?",
        steps: [
          "a and b sit in one class. Split the three blocks {a, b}, c, d into classes.",
          "All apart; {a, b, c} with d; {a, b, d} with c; {a, b} with {c, d}; all together. That is 5.",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "On {1, 2, 3}, what is the smallest equivalence relation containing (2, 3)?",
        steps: ["Add the diagonal pairs and the reverse (3, 2)."],
        answer: "{(1, 1), (2, 2), (3, 3), (2, 3), (3, 2)}",
      },
      practiceSet: [
        { prompt: "On {2, 4, 8}, a R b if a divides b. Is R symmetric?", answer: "No: 2 divides 4 but 4 does not divide 2" },
        { prompt: "How many equivalence relations are there on a 2-element set?", answer: "2" },
      ],
      pyqExampleId: "c628c8bc-8e1b-4264-bdcd-34c74c53fb8a",
      traps: [
        {
          title: "Adding (1, 3) without (2, 3)",
          body: "Once 1 and 2 are related, relating 3 to 1 forces 3 related to 2 as well (transitivity). Think in classes and the extra pairs come automatically.",
        },
      ],
    },
  ],
};
