import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 2 Relations and Functions. Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Relations and Functions",
  chapterSlug: "relations-and-functions",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 2",
  keyPoints: [
    {
      term: "Ordered pair",
      text: "A pair of elements grouped together in a particular order. \\((a, b) = (x, y)\\) means \\(a = x\\) and \\(b = y\\); \\((1, 2) \\neq (2, 1)\\).",
    },
    {
      term: "Cartesian product",
      text: "\\(A \\times B = \\{(a, b) : a \\in A, b \\in B\\}\\). If \\(n(A) = p\\) and \\(n(B) = q\\), then \\(n(A \\times B) = pq\\). \\(A \\times \\phi = \\phi\\), and in general \\(A \\times B \\neq B \\times A\\).",
    },
    {
      term: "Ordered triplets",
      text: "\\(A \\times A \\times A = \\{(a, b, c) : a, b, c \\in A\\}\\). \\(R \\times R\\) is the set of points of the plane and \\(R \\times R \\times R\\) the points of space.",
    },
    {
      term: "Relation",
      text: "A relation R from A to B is a **subset of** \\(A \\times B\\), obtained by describing a relationship between the first element and the second element of the ordered pairs. If \\((x, y) \\in R\\), y is the **image** of x.",
    },
    {
      term: "Domain, range, codomain",
      text: "The **domain** of R is the set of all first elements; the **range** is the set of all second elements; the whole set B is the **codomain**. Range ⊆ codomain. An arrow diagram is a visual representation of a relation.",
    },
    {
      term: "Number of relations",
      text: "The relations from A to B are exactly the subsets of \\(A \\times B\\). If \\(n(A) = p\\) and \\(n(B) = q\\), there are \\(2^{pq}\\) relations.",
    },
    {
      term: "Function",
      text: "A function f from A to B is a relation in which **every element of A has one and only one image** in B. We write \\(f : A \\to B\\), \\(f(x) = y\\). A is the domain, B the codomain, and the set of images is the range.",
    },
    {
      term: "Real function",
      text: "A real function has the set of real numbers, or one of its subsets, as both its domain and its range.",
    },
    {
      term: "Identity and constant",
      text: "Identity: \\(f(x) = x\\), a straight line through the origin. Constant: \\(f(x) = c\\), a line parallel to the x-axis; its range is \\(\\{c\\}\\).",
    },
    {
      term: "Polynomial and rational",
      text: "Polynomial: \\(f(x) = a_0 + a_1x + \\ldots + a_nx^n\\) with n a non-negative integer (\\(x^{2/3}\\) is not allowed). Rational: \\(\\frac{f(x)}{g(x)}\\) with f, g polynomials and \\(g(x) \\neq 0\\).",
    },
    {
      term: "Modulus, signum, greatest integer",
      text: "Modulus: \\(|x| = x\\) for \\(x \\ge 0\\), \\(-x\\) for \\(x < 0\\). Signum: 1 for \\(x > 0\\), 0 at 0, −1 for \\(x < 0\\). Greatest integer \\([x]\\): the greatest integer less than or equal to x, so \\([-2.5] = -3\\).",
    },
  ],
  formulas: [
    { label: "Cartesian product", latex: "A \\times B = \\{(a, b) : a \\in A,\\ b \\in B\\}" },
    { label: "Number of ordered pairs", latex: "n(A \\times B) = n(A)\\,n(B) = pq" },
    { label: "Number of relations from A to B", latex: "2^{pq}" },
    {
      label: "Signum function",
      latex: "f(x) = \\begin{cases} 1, & x > 0 \\\\ 0, & x = 0 \\\\ -1, & x < 0 \\end{cases}",
    },
    { label: "Modulus function", latex: "|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}" },
    { label: "Sum and difference", latex: "(f \\pm g)(x) = f(x) \\pm g(x)" },
    { label: "Product and scalar multiple", latex: "(fg)(x) = f(x)\\,g(x), \\quad (kf)(x) = k\\,f(x)" },
    {
      label: "Quotient",
      latex: "\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)}, \\quad g(x) \\neq 0",
    },
  ],
  derivations: [],
  diagrams: [
    {
      title: "Arrow diagram of a relation",
      labels: [
        "Set A on the left, set B on the right",
        "Arrow from x to y for each pair (x, y) in R",
        "Elements reached by arrows form the range",
      ],
    },
    {
      title: "Graphs of standard functions",
      labels: [
        "Identity: line y = x through the origin",
        "Constant: horizontal line y = c",
        "Modulus: V shape with vertex at the origin",
        "Signum: y = 1 right of 0, y = −1 left of 0, (0, 0) itself",
        "Greatest integer: steps of unit width",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Order in a pair",
      body: "\\((a, b)\\) and \\((b, a)\\) are different unless \\(a = b\\), so \\(A \\times B\\) and \\(B \\times A\\) are usually different sets.",
    },
    {
      title: "Range versus codomain",
      body: "The codomain is the whole set B; the range is only the images actually reached. They need not be equal.",
    },
    {
      title: "Not every relation is a function",
      body: "A function needs **every** element of A to have **exactly one** image. An element with no image, or with two images, breaks it.",
    },
    {
      title: "Greatest integer of a negative number",
      body: "\\([x]\\) rounds **down**: \\([-1.2] = -2\\), not −1.",
    },
    {
      title: "Domain of a rational function",
      body: "Leave out every x where the denominator is zero before stating the domain.",
    },
  ],
};

export default sheet;
