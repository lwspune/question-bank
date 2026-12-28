import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 7 Binomial Theorem. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Binomial Theorem",
  chapterSlug: "binomial-theorem",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 7",
  keyPoints: [
    {
      term: "Number of terms",
      text: "The total number of terms in the expansion of \\((a + b)^n\\) is **one more than the index**: \\(n + 1\\).",
    },
    {
      term: "Indices in each term",
      text: "The index of a goes on decreasing by unity, from n to 0, while the index of b increases by unity, from 0 to n. In every term the **sum of the indices** of a and b is n.",
    },
    {
      term: "Pascal's triangle",
      text: "The coefficients arranged in a triangle with 1 at the top and down both slanting sides; each inner number is the sum of the two above it. It is also known as **Meru Prastara** by Pingla.",
    },
    {
      term: "Coefficients as combinations",
      text: "The row for index n is \\(^nC_0, {}^nC_1, \\ldots, {}^nC_n\\), so any row can be written without the earlier rows. These \\(^nC_r\\) are the **binomial coefficients**; \\(^nC_0 = {}^nC_n = 1\\).",
    },
    {
      term: "Binomial theorem",
      text: "For any positive integer n, \\((a + b)^n = {}^nC_0a^n + {}^nC_1a^{n-1}b + {}^nC_2a^{n-2}b^2 + \\ldots + {}^nC_nb^n\\). It is proved by the principle of mathematical induction.",
    },
    {
      term: "Difference of two terms",
      text: "Taking b = −y: \\((x - y)^n\\) has the same coefficients with **alternating signs**, the last term being \\((-1)^n\\,{}^nC_ny^n\\).",
    },
    {
      term: "Sum of coefficients",
      text: "Taking a = 1, b = x gives \\((1 + x)^n = \\sum {}^nC_rx^r\\). Putting x = 1: \\(^nC_0 + {}^nC_1 + \\ldots + {}^nC_n = 2^n\\).",
    },
    {
      term: "Uses",
      text: "Write a number as a sum or difference of easy numbers: \\(98^5 = (100 - 2)^5\\). The first few terms also compare large powers, such as \\((1.01)^{1000000}\\) with 10,000, and prove divisibility results like \\(6^n - 5n\\) leaving remainder 1 on division by 25.",
    },
  ],
  formulas: [
    {
      label: "Binomial theorem",
      latex: "(a + b)^n = \\sum_{k=0}^{n} {}^nC_k\\,a^{n-k}b^k",
    },
    {
      label: "Difference",
      latex: "(x - y)^n = {}^nC_0x^n - {}^nC_1x^{n-1}y + {}^nC_2x^{n-2}y^2 - \\ldots + (-1)^n\\,{}^nC_ny^n",
    },
    { label: "One plus x", latex: "(1 + x)^n = {}^nC_0 + {}^nC_1x + {}^nC_2x^2 + \\ldots + {}^nC_nx^n" },
    { label: "One minus x", latex: "(1 - x)^n = {}^nC_0 - {}^nC_1x + {}^nC_2x^2 - \\ldots + (-1)^n\\,{}^nC_nx^n" },
    { label: "Sum of binomial coefficients", latex: "{}^nC_0 + {}^nC_1 + \\ldots + {}^nC_n = 2^n" },
    { label: "Binomial coefficient", latex: "{}^nC_r = \\frac{n!}{r!\\,(n - r)!}" },
  ],
  derivations: [
    {
      title: "Proof by mathematical induction",
      steps: [
        "P(n): (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ... + ⁿCₙbⁿ. For n = 1, (a + b)¹ = ¹C₀a + ¹C₁b, so P(1) is true.",
        "Assume P(k) true. Then (a + b)ᵏ⁺¹ = (a + b)(a + b)ᵏ; multiply the expansion of (a + b)ᵏ by a and by b.",
        "Collect like terms: the coefficient of aᵏ⁺¹⁻ʳbʳ is ᵏCᵣ + ᵏCᵣ₋₁ = ᵏ⁺¹Cᵣ.",
        "So P(k + 1) is true, and by induction P(n) holds for every positive integer n.",
      ],
    },
    {
      title: "Computing 98⁵",
      steps: [
        "Write 98 = 100 − 2.",
        "(100 − 2)⁵ = ⁵C₀100⁵ − ⁵C₁100⁴·2 + ⁵C₂100³·2² − ⁵C₃100²·2³ + ⁵C₄100·2⁴ − ⁵C₅2⁵.",
        "= 10000000000 − 1000000000 + 40000000 − 800000 + 8000 − 32 = 9039207968.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Pascal's triangle",
      labels: [
        "1 at the top vertex",
        "1s down the two slanting sides",
        "Each inner number is the sum of the two above it",
        "Row for index 5: 1 5 10 10 5 1",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "n terms instead of n + 1",
      body: "\\((a + b)^n\\) has **n + 1** terms. \\((a + b)^5\\) has 6.",
    },
    {
      title: "Dropping powers of the coefficient",
      body: "In \\((2x + 3y)^5\\) raise the **whole** term: \\((2x)^4(3y) = 16x^4 \\cdot 3y\\), not \\(2x^4 \\cdot 3y\\).",
    },
    {
      title: "Signs in (x − y)ⁿ",
      body: "Odd powers of \\(-y\\) are negative, so the signs alternate. Keep the minus inside the bracket when expanding.",
    },
    {
      title: "Mixing up a and b",
      body: "In \\(^nC_ra^{n-r}b^r\\) the power of the **second** term is r. Fix which is a and which is b before expanding.",
    },
  ],
};

export default sheet;
