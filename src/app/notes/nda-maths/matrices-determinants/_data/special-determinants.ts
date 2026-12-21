import type { SubtopicNote } from "@/app/notes/_types";

export const SPECIAL_DETERMINANTS_NOTE: SubtopicNote = {
  subtopicName: "Special Determinants — Trig, Complex, Roots of Unity, Polynomial",
  title: "Special Determinants: Trig, Complex, ω, Polynomial",
  oneLineDefinition:
    "Determinants whose entries are trig functions, complex numbers, cube roots of unity, or polynomial/sequence terms — each family has an identity that collapses it, very often to 0.",
  whyItMatters:
    "Twenty PYQs and the joint-hardest area in the chapter (50% HARD). These look intimidating but " +
    "reward pattern recognition: a trig identity, ω's relation 1 + ω + ω² = 0, the powers of i, or " +
    "an AP/GP row that forces two rows to be dependent. The four families below cover them — and the " +
    "answer is 0 far more often than you'd expect.",
  concepts: [
    // C1 — trig
    {
      kind: "formula" as const,
      slug: "trigonometric-determinants",
      name: "Trigonometric determinants",
      intuition:
        "When entries are trig functions, the move is to apply an identity (Pythagorean, sum-to-product, " +
        "or a triangle relation \\(A+B+C = \\pi\\)) so that two rows/columns become equal or proportional " +
        "— and the determinant drops to 0.",
      definition:
        "Use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\), double-angle, and (for triangle problems) " +
        "\\(A + B + C = \\pi\\). Many such determinants are identically 0 because a trig identity makes " +
        "rows dependent. Expand only after simplifying with the identity.\n" +
        "**Triangle reductions you will need:** from \\(A+B+C=\\pi\\), \\(\\sin(B+C) = \\sin(\\pi - A) = \\sin A\\), \\(\\cos(B+C) = -\\cos A\\), \\(\\tan(B+C) = -\\tan A\\) — the sine keeps its sign, cosine and tangent flip. And the **cosine rule** \\(a^2 = b^2 + c^2 - 2bc\\cos A\\) collapses a determinant whose rows mix sides and cosines (see the Properties of Triangle notes for the rule itself).",
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix}\\sin\\theta & \\cos\\theta\\\\ -\\cos\\theta & \\sin\\theta\\end{vmatrix}\\).",
        steps: [
          "\\(= (\\sin\\theta)(\\sin\\theta) - (\\cos\\theta)(-\\cos\\theta) = \\sin^2\\theta + \\cos^2\\theta\\).",
          "By the Pythagorean identity this is \\(1\\) for all \\(\\theta\\).",
        ],
        answer: "\\(1\\).",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix}1 & \\cos^2\\theta & \\sin^2\\theta\\\\ 1 & \\cos^2\\phi & \\sin^2\\phi\\\\ 1 & \\cos^2\\psi & \\sin^2\\psi\\end{vmatrix}\\).",
        steps: [
          "In every row \\(\\cos^2 + \\sin^2 = 1\\), so column 2 \\(+\\) column 3 equals column 1 (all 1s).",
          "Apply \\(C_1 \\to C_1 - C_2 - C_3\\): column 1 becomes all zeros.",
          "A zero column ⇒ determinant 0. (This is the standard move — use a trig identity to force column/row dependence.)",
        ],
        answer: "\\(0\\).",
      },
      practiceSet: [
        { prompt: "\\(\\cos^2\\theta + \\sin^2\\theta = ?\\)", answer: "\\(1\\)" },
        { prompt: "\\(\\cos^2 x - \\sin^2 x = ?\\)", answer: "\\(\\cos 2x\\)" },
        { prompt: "First move on a trig determinant?", answer: "Apply an identity to make rows dependent" },
        { prompt: "In a triangle, \\(A + B + C = ?\\)", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "31f076a7-9082-452c-bb63-e41458f44d03", // 2017 — cos2/sin2 determinant
    },

    // C2 — complex entries
    {
      kind: "formula" as const,
      slug: "complex-entry-determinants",
      name: "Determinants with complex entries",
      intuition:
        "Treat \\(i\\) like any algebraic symbol but reduce its powers with the cycle " +
        "\\(i, -1, -i, 1\\) (period 4). Expand normally; then collect real and imaginary parts to match " +
        "a target \\(A + iB\\).",
      definition:
        "Powers of \\(i\\): \\(i^1 = i,\\ i^2 = -1,\\ i^3 = -i,\\ i^4 = 1\\), repeating every 4. After " +
        "expanding a complex determinant, write it as \\(A + iB\\) and read off \\(A\\) (real) and " +
        "\\(B\\) (imaginary), or solve for unknowns by equating real/imaginary parts.",
      formula: {
        label: "Powers of i (period 4)",
        latex: "i = i,\\quad i^2 = -1,\\quad i^3 = -i,\\quad i^4 = 1",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 1+i & 1-i \\\\ 1-i & 1+i\\end{vmatrix}\\) where \\(i = \\sqrt{-1}\\).",
        steps: [
          "\\(= (1+i)^2 - (1-i)^2\\).",
          "\\((1+i)^2 = 2i\\) and \\((1-i)^2 = -2i\\).",
          "So the determinant \\(= 2i - (-2i) = 4i\\).",
        ],
        answer: "\\(4i\\).",
      },
      selfCheckExample: {
        prompt: "If a complex determinant evaluates to \\(6 + 11i\\) and you must find real unknowns \\(x, y\\) inside it, what's the method?",
        steps: [
          "Expand the determinant symbolically into the form \\((\\text{real expr}) + i(\\text{imag expr})\\).",
          "Equate the real part to 6 and the imaginary part to 11.",
          "Solve the two real equations for \\(x\\) and \\(y\\).",
        ],
        answer: "Expand to \\(A + iB\\), then set \\(A = 6\\) and \\(B = 11\\) and solve.",
      },
      practiceSet: [
        { prompt: "\\(i^2 = ?\\)", answer: "\\(-1\\)" },
        { prompt: "\\(i^{15} = ?\\)", answer: "\\(-i\\)", method: "\\(15 \\bmod 4 = 3\\)" },
        { prompt: "\\(i^{12} = ?\\)", answer: "\\(1\\)" },
        { prompt: "To match \\(A + iB\\), you equate?", answer: "real parts and imaginary parts separately" },
      ],
      pyqExampleId: "6d8c7ec3-fcbe-4a4c-95fd-9a7627149201", // 2020 — i-powers determinant
    },

    // C3 — roots of unity
    {
      kind: "formula" as const,
      slug: "roots-of-unity-determinants",
      name: "Cube-root-of-unity determinants",
      intuition:
        "The non-real cube root \\(\\omega\\) obeys two relations that crush these determinants: " +
        "\\(\\omega^3 = 1\\) and \\(1 + \\omega + \\omega^2 = 0\\). Substitute to reduce powers, then the " +
        "sum-to-zero relation usually makes a row vanish.",
      definition:
        "For a non-real cube root of unity \\(\\omega\\): \\(\\omega^3 = 1\\) and " +
        "\\(1 + \\omega + \\omega^2 = 0\\). Reduce every power of \\(\\omega\\) mod 3, then use the " +
        "sum relation — a row or column summing to \\(1 + \\omega + \\omega^2\\) becomes 0, forcing the " +
        "determinant to 0.",
      formula: {
        label: "Cube roots of unity",
        latex: "\\omega^3 = 1, \\qquad 1 + \\omega + \\omega^2 = 0",
      },
      authoredExample: {
        prompt: "If \\(\\omega = -\\tfrac12 + i\\tfrac{\\sqrt3}{2}\\), evaluate \\(\\begin{vmatrix}1+\\omega & 1+\\omega^2\\\\ \\omega & \\omega^2\\end{vmatrix}\\).",
        steps: [
          "Use \\(1 + \\omega = -\\omega^2\\) and \\(1 + \\omega^2 = -\\omega\\) (from \\(1+\\omega+\\omega^2=0\\)).",
          "Determinant \\(= (-\\omega^2)(\\omega^2) - (-\\omega)(\\omega) = -\\omega^4 + \\omega^2\\).",
          "\\(\\omega^4 = \\omega^3\\cdot\\omega = \\omega\\), so \\(= -\\omega + \\omega^2 = \\omega^2 - \\omega\\).",
        ],
        answer: "\\(\\omega^2 - \\omega\\) (equivalently \\(-i\\sqrt3\\)).",
      },
      practiceSet: [
        { prompt: "\\(1 + \\omega + \\omega^2 = ?\\)", answer: "\\(0\\)" },
        { prompt: "\\(\\omega^3 = ?\\)", answer: "\\(1\\)" },
        { prompt: "\\(1 + \\omega = ?\\)", answer: "\\(-\\omega^2\\)" },
        { prompt: "\\(\\omega^4 = ?\\)", answer: "\\(\\omega\\)" },
      ],
      pyqExampleId: "b030202b-f60b-46d8-b0a4-d6dd23e10ceb", // 2025 — omega root of equation
      tricks: [
        {
          title: "\\(\\omega\\) determinant? Add all three rows first",
          body:
            "If every column holds \\(1\\), \\(\\omega\\), \\(\\omega^2\\) in some order, \\(R_1 \\to R_1 + R_2 + R_3\\) turns row 1 into \\(1 + \\omega + \\omega^2 = 0\\) in every place, so the determinant is 0.",
        },
      ],
    },

    // C4 — polynomial / progression
    {
      kind: "formula" as const,
      slug: "polynomial-progression-determinants",
      name: "Polynomial and progression determinants",
      intuition:
        "When the rows (or columns) are in AP, one is a combination of the others and the determinant " +
        "is 0. A GP is different: rows that are multiples of one another give 0, but rows like " +
        "\\(1, k, k^2\\) give a Vandermonde determinant, which is usually NOT 0. When a determinant is " +
        "set equal to a polynomial \\(ax^4 + \\dots\\), match powers of \\(x\\) (or use the degree) to read off a coefficient.",
      definition:
        "**AP rows or columns:** if the three rows are in AP, \\(R_1 + R_3 = 2R_2\\), so the rows are " +
        "dependent and the determinant is 0. The same holds when every row's entries form an AP across " +
        "the columns: then \\(C_1 + C_3 = 2C_2\\).\n" +
        "**GP: check which kind.** If the rows are in GP as whole rows (\\(R_2 = rR_1\\), \\(R_3 = r^2R_1\\)), " +
        "they are proportional and the determinant is 0. If instead each row reads \\(1, k, k^2\\) for different " +
        "\\(k\\) (\\(a\\), \\(b\\), \\(c\\)), it is the Vandermonde determinant, equal to \\((b-a)(c-b)(c-a)\\), " +
        "which is 0 only when two of \\(a, b, c\\) are equal.\n" +
        "**Determinant as polynomial:** expand to a polynomial in \\(x\\) and equate coefficients, " +
        "or argue the degree to find a specific coefficient.\n" +
        "**The zero-polynomial argument:** a polynomial of degree at most 2 that vanishes at THREE distinct values of \\(x\\) is identically zero — every coefficient is 0. So if a determinant that is quadratic in \\(x\\) is zero at three given points, it is zero for ALL \\(x\\), and any \"find the coefficient\" question about it answers 0.",
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix}1 & 1 & 1\\\\1 & 2 & 3\\\\1 & 4 & 9\\end{vmatrix}\\).",
        steps: [
          "Subtract \\(C_1\\) from \\(C_2\\) and \\(C_3\\): \\(\\begin{vmatrix}1&0&0\\\\1&1&2\\\\1&3&8\\end{vmatrix}\\).",
          "Expand along row 1: \\(1\\cdot\\begin{vmatrix}1&2\\\\3&8\\end{vmatrix} = 1\\cdot(8-6)\\).",
          "\\(= 2\\). (This is a Vandermonde determinant in columns \\(1, k, k^2\\).)",
        ],
        answer: "\\(2\\).",
      },
      selfCheckExample: {
        prompt: "If \\(a, b, c\\) are in AP, what is \\(\\begin{vmatrix}x+1&x+2&x+3\\\\x+2&x+3&x+4\\\\x+a&x+b&x+c\\end{vmatrix}\\)?",
        steps: [
          "Every row is a 3-term AP across the columns (row 1 and row 2 have common difference 1; row 3 has common difference \\(b-a=c-b\\) since \\(a,b,c\\) are in AP).",
          "Apply \\(C_2 \\to C_2 - C_1\\) and \\(C_3 \\to C_3 - C_2\\): the two new columns become \\((1,1,b-a)\\) and \\((1,1,c-b)\\), which are identical because \\(b-a = c-b\\).",
          "Two equal columns ⇒ determinant 0. (Equivalently, each row being an AP forces \\(C_1 - 2C_2 + C_3 = 0\\).)",
        ],
        answer: "\\(0\\).",
      },
      practiceSet: [
        { prompt: "Three rows in AP ⇒ determinant?", answer: "\\(0\\)" },
        { prompt: "Rows \\(1, a, a^2\\); \\(1, b, b^2\\); \\(1, c, c^2\\) with \\(a, b, c\\) distinct: is the determinant 0?", answer: "No: it is \\((b-a)(c-b)(c-a) \\ne 0\\)" },
        { prompt: "To find a coefficient of \\(x^k\\) in a determinant-polynomial?", answer: "Equate coefficients / use the degree" },
        { prompt: "\\(R_1 + R_3 = 2R_2\\) implies the rows are?", answer: "Dependent (det 0)" },
      ],
      pyqExampleId: "9fe11390-d5a8-4b07-9e78-f088497a3fff", // 2019 — factorial determinant
    },
  ],
  related: [
    { label: "Sine & cosine rules (Properties of Triangle)", href: "/notes/nda-maths/properties-of-triangle/pt-sine-cosine-rules" },
    { label: "Compound-angle identities (Trigonometric Identities)", href: "/notes/nda-maths/trigonometric-identities/trig-compound-angle" },
  ],
};
