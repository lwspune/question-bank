import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 4 Complex Numbers and Quadratic Equations.
 * Checked against the NCERT text (the book's own wording, trimmed). Class 11
 * has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Complex Numbers and Quadratic Equations",
  chapterSlug: "complex-numbers-and-quadratic-equations",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 4",
  keyPoints: [
    {
      term: "Why complex numbers",
      text: "\\(x^2 + 1 = 0\\), or any \\(ax^2 + bx + c = 0\\) with \\(D = b^2 - 4ac < 0\\), has no solution in the real numbers. We bring in \\(i = \\sqrt{-1}\\), so \\(i^2 = -1\\).",
    },
    {
      term: "Complex number",
      text: "A number \\(z = a + ib\\) with a, b real. a is the **real part**, Re z, and b the **imaginary part**, Im z. Two complex numbers are equal if their real parts are equal and their imaginary parts are equal.",
    },
    {
      term: "Addition",
      text: "\\((a + ib) + (c + id) = (a + c) + i(b + d)\\). It obeys closure, commutative and associative laws; 0 + i0 is the additive identity and \\(-a + i(-b)\\) the additive inverse \\(-z\\). \\(z_1 - z_2 = z_1 + (-z_2)\\).",
    },
    {
      term: "Multiplication",
      text: "\\((a + ib)(c + id) = (ac - bd) + i(ad + bc)\\). It obeys closure, commutative, associative and distributive laws; 1 + i0 is the multiplicative identity.",
    },
    {
      term: "Multiplicative inverse",
      text: "Every non-zero \\(z = a + ib\\) has \\(z^{-1} = \\frac{a}{a^2 + b^2} + i\\frac{-b}{a^2 + b^2} = \\frac{\\bar z}{|z|^2}\\). Division: \\(\\frac{z_1}{z_2} = z_1 \\cdot \\frac{1}{z_2}\\).",
    },
    {
      term: "Powers of i",
      text: "For any integer k: \\(i^{4k} = 1\\), \\(i^{4k+1} = i\\), \\(i^{4k+2} = -1\\), \\(i^{4k+3} = -i\\). Divide the power by 4 and use the remainder.",
    },
    {
      term: "Square roots of negatives",
      text: "The square roots of −1 are i and −i; of −3 they are \\(\\sqrt{3}\\,i\\) and \\(-\\sqrt{3}\\,i\\). For a > 0, \\(\\sqrt{-a} = \\sqrt{a}\\,i\\). \\(\\sqrt{a}\\sqrt{b} = \\sqrt{ab}\\) fails when **both** a and b are negative.",
    },
    {
      term: "Modulus and conjugate",
      text: "For \\(z = a + ib\\): \\(|z| = \\sqrt{a^2 + b^2}\\), a non-negative real number, and the conjugate \\(\\bar z = a - ib\\). \\(z\\bar z = |z|^2\\).",
    },
    {
      term: "Argand plane",
      text: "The plane with a complex number assigned to each point. \\(x + iy\\) is the point (x, y); the x-axis is the **real axis** and the y-axis the **imaginary axis**. \\(|z|\\) is the distance of P(x, y) from the origin.",
    },
    {
      term: "Conjugate on the plane",
      text: "\\(z = x + iy\\) and \\(\\bar z = x - iy\\) are the points (x, y) and (x, −y): the conjugate is the **mirror image** of z in the real axis.",
    },
    {
      term: "Identities",
      text: "Identities true for real numbers hold for complex numbers too: \\((z_1 + z_2)^2 = z_1^2 + 2z_1z_2 + z_2^2\\), \\(z_1^2 - z_2^2 = (z_1 + z_2)(z_1 - z_2)\\), and the cube expansions.",
    },
  ],
  formulas: [
    { label: "Sum", latex: "(a + ib) + (c + id) = (a + c) + i(b + d)" },
    { label: "Product", latex: "(a + ib)(c + id) = (ac - bd) + i(ad + bc)" },
    {
      label: "Multiplicative inverse",
      latex: "z^{-1} = \\frac{a - ib}{a^2 + b^2} = \\frac{\\bar z}{|z|^2}",
    },
    { label: "Powers of i", latex: "i^{4k} = 1,\\ i^{4k+1} = i,\\ i^{4k+2} = -1,\\ i^{4k+3} = -i" },
    { label: "Modulus", latex: "|a + ib| = \\sqrt{a^2 + b^2}" },
    { label: "Conjugate", latex: "\\overline{a + ib} = a - ib, \\quad z\\bar z = |z|^2" },
    {
      label: "Modulus of product and quotient",
      latex: "|z_1 z_2| = |z_1||z_2|, \\quad \\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}",
    },
    {
      label: "Conjugate of sum, product, quotient",
      latex: "\\overline{z_1 \\pm z_2} = \\bar z_1 \\pm \\bar z_2, \\quad \\overline{z_1 z_2} = \\bar z_1 \\bar z_2, \\quad \\overline{\\left(\\frac{z_1}{z_2}\\right)} = \\frac{\\bar z_1}{\\bar z_2}",
    },
  ],
  derivations: [
    {
      title: "Dividing two complex numbers",
      steps: [
        "To find (a + ib)/(c + id), multiply numerator and denominator by the conjugate c − id.",
        "The denominator becomes (c + id)(c − id) = c² + d², a real number.",
        "Expand the numerator and split into real and imaginary parts.",
      ],
    },
    {
      title: "Why √a √b ≠ √ab when a, b < 0",
      steps: [
        "Suppose √a √b = √ab held for all real a and b.",
        "Then i² = √(−1) √(−1) = √((−1)(−1)) = √1 = 1.",
        "This contradicts i² = −1, so the rule fails when both are negative.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Argand plane",
      labels: [
        "Horizontal real axis, vertical imaginary axis",
        "Point P(x, y) for z = x + iy",
        "OP = |z| = √(x² + y²)",
        "Q(x, −y) for the conjugate, mirror image in the real axis",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Wrong sign in the product",
      body: "\\(i \\cdot i = -1\\), so the real part of \\((a + ib)(c + id)\\) is \\(ac - bd\\), not \\(ac + bd\\).",
    },
    {
      title: "Multiplying square roots of negatives",
      body: "\\(\\sqrt{-4}\\sqrt{-9} = (2i)(3i) = -6\\), not \\(\\sqrt{36} = 6\\). Write each as a multiple of i first.",
    },
    {
      title: "Modulus is not a + b",
      body: "\\(|a + ib| = \\sqrt{a^2 + b^2}\\), always non-negative. Square both parts, including a negative b.",
    },
    {
      title: "Leaving i in the denominator",
      body: "Give the answer in the form \\(a + ib\\): multiply by the conjugate of the denominator.",
    },
    {
      title: "High powers of i",
      body: "For \\(i^{n}\\) use the remainder of n on division by 4. For negative n, \\(i^{-1} = -i\\) since \\(i \\cdot (-i) = 1\\).",
    },
  ],
};

export default sheet;
