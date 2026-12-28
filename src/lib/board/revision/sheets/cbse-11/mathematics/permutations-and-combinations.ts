import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 6 Permutations and Combinations. Checked
 * against the NCERT text (the book's own wording, trimmed). Class 11 has no
 * board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Permutations and Combinations",
  chapterSlug: "permutations-and-combinations",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 6",
  keyPoints: [
    {
      term: "Fundamental principle of counting",
      text: "If an event can occur in m different ways, following which another event can occur in n different ways, the total number of occurrences of the events in the given order is \\(m \\times n\\). It extends to any number of events: the **multiplication principle**.",
    },
    {
      term: "Permutation",
      text: "A permutation is an arrangement **in a definite order** of a number of objects taken some or all at a time. ROSE and REOS are different permutations.",
    },
    {
      term: "Factorial",
      text: "\\(n! = 1 \\times 2 \\times 3 \\times \\ldots \\times n\\), and \\(n! = n \\times (n - 1)!\\). By definition \\(0! = 1\\).",
    },
    {
      term: "Distinct objects, no repetition",
      text: "The number of permutations of n different objects taken r at a time, with no repetition, is \\(^nP_r = n(n - 1)\\ldots(n - r + 1) = \\frac{n!}{(n - r)!}\\), \\(0 \\le r \\le n\\).",
    },
    {
      term: "Repetition allowed",
      text: "If repetition is allowed, the number of permutations of n different objects taken r at a time is \\(n^r\\). (4-letter words from ROSE: 24 without repetition, \\(4^4 = 256\\) with it.)",
    },
    {
      term: "Objects not all distinct",
      text: "Permutations of n objects taken all at a time, where \\(p_1\\) are of one kind, \\(p_2\\) of a second kind, ..., \\(p_k\\) of a kth kind and the rest different: \\(\\frac{n!}{p_1!\\,p_2!\\ldots p_k!}\\).",
    },
    {
      term: "Combination",
      text: "A **selection** in which the **order is not important**: the team of X and Y is the same as Y and X. The number of combinations of n different things taken r at a time is \\(^nC_r\\).",
    },
    {
      term: "Permutations from combinations",
      text: "Each combination of r objects can be rearranged in \\(r!\\) ways, so \\(^nP_r = {}^nC_r \\times r!\\).",
    },
    {
      term: "Special values",
      text: "\\(^nC_n = 1\\), and \\(^nC_0 = 1\\) by definition: selecting nothing is the same as leaving all the objects behind, which can be done in one way.",
    },
    {
      term: "Selecting is rejecting",
      text: "\\(^nC_{n-r} = {}^nC_r\\): selecting r objects out of n is the same as rejecting the other \\(n - r\\). So \\(^nC_a = {}^nC_b\\) means \\(a = b\\) or \\(a + b = n\\).",
    },
    {
      term: "Which one to use",
      text: "Arranging (words, numbers, signals, seating) is a **permutation**; choosing (committees, teams, chords, handshakes, cards) is a **combination**. Mixed problems: select first with \\(^nC_r\\), then arrange with \\(r!\\).",
    },
  ],
  formulas: [
    { label: "Factorial", latex: "n! = n(n - 1)!, \\quad 0! = 1" },
    { label: "Permutations without repetition", latex: "^nP_r = \\frac{n!}{(n - r)!}" },
    { label: "Permutations with repetition", latex: "n^r" },
    { label: "Objects of several kinds", latex: "\\frac{n!}{p_1!\\,p_2!\\ldots p_k!}" },
    { label: "Combinations", latex: "^nC_r = \\frac{n!}{r!\\,(n - r)!}, \\quad 0 \\le r \\le n" },
    { label: "Link between P and C", latex: "^nP_r = {}^nC_r \\times r!" },
    { label: "Complementary combinations", latex: "^nC_{n-r} = {}^nC_r" },
    { label: "Sum of two combinations", latex: "^nC_r + {}^nC_{r-1} = {}^{n+1}C_r" },
  ],
  derivations: [
    {
      title: "Formula for nPr",
      steps: [
        "Fill r places from n different objects: n ways for the first, n − 1 for the second, ..., n − r + 1 for the rth.",
        "By the multiplication principle, ⁿPᵣ = n(n − 1)(n − 2)...(n − r + 1).",
        "Multiply and divide by (n − r)(n − r − 1)...2 × 1 = (n − r)!.",
        "So ⁿPᵣ = n!/(n − r)!.",
      ],
    },
    {
      title: "Formula for nCr",
      steps: [
        "Each combination of r objects gives r! permutations, as the r objects can be rearranged in r! ways.",
        "So the total number of permutations is ⁿCᵣ × r!, which is also ⁿPᵣ.",
        "Hence ⁿCᵣ = ⁿPᵣ / r! = n!/(r!(n − r)!).",
      ],
    },
    {
      title: "nCr + nC(r−1) = (n+1)Cr",
      steps: [
        "Write both terms with factorials: n!/(r!(n − r)!) + n!/((r − 1)!(n − r + 1)!).",
        "Take out n!/((r − 1)!(n − r)!): the bracket is 1/r + 1/(n − r + 1) = (n + 1)/(r(n − r + 1)).",
        "This gives (n + 1)!/(r!(n + 1 − r)!) = ⁿ⁺¹Cᵣ.",
      ],
    },
  ],
  diagrams: [],
  mostAsked: [],
  mistakes: [
    {
      title: "Permutation when order does not matter",
      body: "Committees, teams and handshakes are **selections**: use \\(^nC_r\\). Use \\(^nP_r\\) only when the order of the chosen objects matters.",
    },
    {
      title: "Forgetting repeated letters",
      body: "For a word with repeated letters (like ALLAHABAD), divide n! by the factorial of each repeated letter's count.",
    },
    {
      title: "Adding instead of multiplying",
      body: "Events done one after another multiply (m × n). Add only when the cases are separate alternatives, such as \"at least 2 flags\": 2 flags or 3 flags or ...",
    },
    {
      title: "0! and nC0",
      body: "Both equal 1, not 0.",
    },
    {
      title: "Digit problems with 0",
      body: "A number cannot start with 0: fill the first place from the non-zero digits before the others.",
    },
  ],
};

export default sheet;
