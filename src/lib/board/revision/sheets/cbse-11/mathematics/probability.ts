import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 14 Probability. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Probability",
  chapterSlug: "probability",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 14",
  keyPoints: [
    {
      term: "Event",
      text: "Any subset E of a sample space S is an **event**. If the outcome of the experiment is in E, we say E has occurred.",
    },
    {
      term: "Impossible and sure events",
      text: "The empty set \\(\\phi\\) is the **impossible event** (a multiple of 7 on a die); the whole sample space S is the **sure event** (odd or even on a die).",
    },
    {
      term: "Simple and compound events",
      text: "An event with only one sample point is a **simple** (elementary) event; a sample space of n elements has exactly n simple events. An event with more than one sample point is a **compound** event.",
    },
    {
      term: "Algebra of events",
      text: "Not A: \\(A' = S - A\\). A or B: \\(A \\cup B\\) (either A or B or both). A and B: \\(A \\cap B\\). A but not B: \\(A - B = A \\cap B'\\).",
    },
    {
      term: "Mutually exclusive events",
      text: "A and B are mutually exclusive if \\(A \\cap B = \\phi\\): they cannot occur together. Simple events of a sample space are always mutually exclusive.",
    },
    {
      term: "Exhaustive events",
      text: "\\(E_1, E_2, \\ldots, E_n\\) are exhaustive if \\(E_1 \\cup E_2 \\cup \\ldots \\cup E_n = S\\). If also \\(E_i \\cap E_j = \\phi\\) for \\(i \\neq j\\), they are mutually exclusive and exhaustive.",
    },
    {
      term: "Axiomatic approach",
      text: "Probability P is a real valued function on the events of S with range [0, 1] such that (i) \\(P(E) \\ge 0\\), (ii) \\(P(S) = 1\\), (iii) if E and F are mutually exclusive, \\(P(E \\cup F) = P(E) + P(F)\\). It follows that \\(P(\\phi) = 0\\).",
    },
    {
      term: "Probability of outcomes",
      text: "Each sample point \\(\\omega_i\\) gets \\(P(\\omega_i)\\) with \\(0 \\le P(\\omega_i) \\le 1\\) and \\(\\sum P(\\omega_i) = 1\\). For any event A, \\(P(A) = \\sum P(\\omega_i)\\) over the points of A.",
    },
    {
      term: "Equally likely outcomes",
      text: "If all outcomes have equal probability in a finite sample space, \\(P(A) = \\frac{n(A)}{n(S)}\\).",
    },
    {
      term: "A or B",
      text: "For any two events \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\). If A and B are mutually exclusive, \\(P(A \\cup B) = P(A) + P(B)\\).",
    },
    {
      term: "Not A",
      text: "\\(P(\\text{not } A) = P(A') = 1 - P(A)\\). Often the easiest route for \"at least one\" questions.",
    },
    {
      term: "Counting with combinations",
      text: "For cards and selections, count with \\(^nC_r\\): the probability that 7 cards from 52 hold all 4 kings is \\(\\frac{^4C_4 \\times {}^{48}C_3}{^{52}C_7}\\).",
    },
  ],
  formulas: [
    { label: "Axioms", latex: "P(E) \\ge 0, \\quad P(S) = 1, \\quad P(E \\cup F) = P(E) + P(F) \\text{ if } E \\cap F = \\phi" },
    { label: "Impossible event", latex: "P(\\phi) = 0" },
    { label: "Equally likely outcomes", latex: "P(A) = \\frac{n(A)}{n(S)}" },
    { label: "Addition rule", latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)" },
    { label: "Mutually exclusive events", latex: "P(A \\cup B) = P(A) + P(B)" },
    { label: "Complement", latex: "P(A') = 1 - P(A)" },
    { label: "A but not B", latex: "P(A \\cap B') = P(A) - P(A \\cap B)" },
    { label: "Range of a probability", latex: "0 \\le P(A) \\le 1" },
  ],
  derivations: [
    {
      title: "P(φ) = 0 from the axioms",
      steps: [
        "E and φ are disjoint, and E ∪ φ = E.",
        "Axiom (iii): P(E) = P(E) + P(φ).",
        "So P(φ) = 0.",
      ],
    },
    {
      title: "P(not A) = 1 − P(A)",
      steps: [
        "A and A′ are mutually exclusive and A ∪ A′ = S.",
        "Axiom (iii) and (ii): P(A) + P(A′) = P(S) = 1.",
        "So P(A′) = 1 − P(A).",
      ],
    },
    {
      title: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
      steps: [
        "P(A ∪ B) is the sum of P(ωᵢ) over all points in A ∪ B.",
        "P(A) + P(B) counts the points of A ∩ B twice.",
        "Subtract P(A ∩ B) once to get P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Events as Venn diagrams",
      labels: [
        "Rectangle: sample space S",
        "A ∪ B: both circles; A ∩ B: the overlap",
        "Mutually exclusive: circles that do not meet",
        "A′: the part of S outside A",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Adding when events overlap",
      body: "\\(P(A) + P(B)\\) is P(A or B) only for mutually exclusive events. Otherwise subtract \\(P(A \\cap B)\\).",
    },
    {
      title: "Exclusive versus exhaustive",
      body: "Mutually exclusive means no overlap; exhaustive means together they cover S. A set of events can be one without the other.",
    },
    {
      title: "Probability outside 0 to 1",
      body: "Any answer below 0 or above 1 signals a counting slip.",
    },
    {
      title: "Ordered versus unordered counting",
      body: "Count the favourable and total cases the **same** way: both with combinations or both with arrangements.",
    },
    {
      title: "Writing the sample space",
      body: "For two dice, S has 36 ordered pairs: (1, 2) and (2, 1) are different outcomes.",
    },
  ],
};

export default sheet;
