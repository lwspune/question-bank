import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 1 Units and Measurement. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Units and Measurement",
  chapterSlug: "units-and-measurement",
  source: "NCERT Physics Part I (CBSE Class 11), Chapter 1",
  keyPoints: [
    {
      term: "Base and derived units",
      text: "Base quantities are measured against a standard called a **unit**. Quantities built from them have **derived units** (newton, joule, watt). A complete set of base and derived units is a **system of units**.",
    },
    {
      term: "SI units",
      text: "The **International System (SI)** has **seven base units**: metre (length), kilogram (mass), second (time), ampere (current), kelvin (temperature), mole (amount of substance), candela (luminous intensity). Plane angle is measured in **radian (rad)**, solid angle in **steradian (sr)**.",
    },
    {
      term: "Angles",
      text: "**Plane angle** dθ = arc ds / radius r, in radians. **Solid angle** dΩ = area dA / r², in steradians. Both are dimensionless.",
    },
    {
      term: "Significant figures",
      text: "The reliable digits plus the **first uncertain digit**. They show the **precision** of a measurement. Changing units does not change the count: 2.308 cm = 23.08 mm = 0.02308 m, four significant figures each. The position of the decimal point does not matter.",
    },
    {
      term: "Counting rules",
      text: "All **non-zero digits** count. **Zeros between** non-zero digits count. In a number **less than 1**, zeros after the decimal point but before the first non-zero digit **do not** count. **Trailing zeros** count only if there is a **decimal point** (4.700 m has four). Scientific notation a × 10ᵇ removes the doubt.",
    },
    {
      term: "Arithmetic with significant figures",
      text: "**Multiplication or division:** keep as many significant figures as the number with the **fewest significant figures**. **Addition or subtraction:** keep as many **decimal places** as the number with the **fewest decimal places**. Subtraction can reduce the significant figures: 12.9 g - 7.06 g = 5.8 g.",
    },
    {
      term: "Rounding off",
      text: "Drop the uncertain digit: if it is **more than 5**, raise the preceding digit by 1; **less than 5**, leave it. If it is **exactly 5**, raise the preceding digit only if it is **odd** (2.745 → 2.74, 2.735 → 2.74). Exact numbers in formulas (2, π) have infinite significant figures.",
    },
    {
      term: "Error in a product",
      text: "In a product or quotient the **relative (percentage) errors add**. Example: l = 16.2 cm ± 0.6%, b = 10.1 cm ± 1%; area = 163.62 cm² ± 1.6%, quoted as **164 ± 3 cm²**.",
    },
    {
      term: "Dimensions",
      text: "The **dimensions** of a quantity are the powers of the base quantities that represent it, written in square brackets: [M], [L], [T], [A], [K], [mol], [cd]. Velocity [L T-1], force [M L T-2], energy [M L² T-2]. The **dimensional formula** shows how the base quantities make up the quantity.",
    },
    {
      term: "Principle of homogeneity",
      text: "Quantities can be added, subtracted or equated only if they have the **same dimensions**. So every term of a correct equation has the same dimensions. Arguments of trigonometric, logarithmic and exponential functions must be **dimensionless**.",
    },
    {
      term: "Uses of dimensional analysis",
      text: "**Check** the consistency of an equation; **convert** units between systems; **deduce** a relation when a quantity depends on up to three others as a product (pendulum period from l, m and g).",
    },
    {
      term: "Limits of dimensional analysis",
      text: "A **dimensionally consistent equation need not be correct**, but an inconsistent one must be wrong. It cannot find **dimensionless constants** (½, 2π), cannot handle sums of terms, and fails when a quantity depends on more than three others.",
    },
  ],
  formulas: [
    { label: "Plane angle", latex: "d\\theta = \\frac{ds}{r}\\ \\text{rad}" },
    { label: "Solid angle", latex: "d\\Omega = \\frac{dA}{r^2}\\ \\text{sr}" },
    {
      label: "Relative error in a product or quotient",
      latex: "Z = \\frac{AB}{C} \\Rightarrow \\frac{\\Delta Z}{Z} = \\frac{\\Delta A}{A} + \\frac{\\Delta B}{B} + \\frac{\\Delta C}{C}",
    },
    { label: "Force", latex: "[F] = [\\text{M L T}^{-2}]" },
    { label: "Energy, work", latex: "[E] = [\\text{M L}^2\\,\\text{T}^{-2}]" },
    { label: "Pressure", latex: "[P] = [\\text{M L}^{-1}\\,\\text{T}^{-2}]" },
    { label: "Light year", latex: "1\\ \\text{ly} = 9.47 \\times 10^{15}\\ \\text{m}" },
  ],
  derivations: [
    {
      title: "Period of a simple pendulum by dimensions",
      steps: [
        "Assume \\(T = k\\,l^x g^y m^z\\), with \\(k\\) dimensionless.",
        "Dimensions: \\([\\text{T}] = [\\text{L}]^x[\\text{L T}^{-2}]^y[\\text{M}]^z = [\\text{L}^{x+y}\\,\\text{T}^{-2y}\\,\\text{M}^z]\\).",
        "Compare powers: \\(x + y = 0\\), \\(-2y = 1\\), \\(z = 0\\), so \\(y = -\\tfrac{1}{2}\\), \\(x = \\tfrac{1}{2}\\).",
        "\\(T = k\\sqrt{l/g}\\); dimensions cannot give \\(k\\) (it is \\(2\\pi\\)), and the period does not depend on the mass.",
      ],
    },
    {
      title: "Ruling out formulas for kinetic energy",
      steps: [
        "Kinetic energy has dimensions \\([\\text{M L}^2\\,\\text{T}^{-2}]\\).",
        "\\(m^2v^3\\) gives \\([\\text{M}^2\\text{L}^3\\text{T}^{-3}]\\) and \\(ma\\) gives \\([\\text{M L T}^{-2}]\\): ruled out.",
        "\\(\\tfrac{1}{2}mv^2\\) and \\(\\tfrac{3}{16}mv^2\\) both pass; dimensions alone cannot pick the right number.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Plane angle and solid angle",
      labels: ["arc ds on a circle of radius r", "dθ = ds/r", "area dA on a sphere", "dΩ = dA/r²"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Trailing zeros",
      body: "1200 m has two significant figures but 1200.0 m has five. Write 1.20 × 10³ m if three are meant.",
    },
    {
      title: "Wrong rule for addition",
      body: "In addition and subtraction count decimal places, not significant figures.",
    },
    {
      title: "Dimensionally correct is not correct",
      body: "s = ut + at² passes the dimension check but is wrong: dimensions cannot test the ½.",
    },
    {
      title: "Units of dimensionless quantities",
      body: "Angle, strain and refractive index have no dimensions, though angle still has a unit (radian).",
    },
  ],
};

export default sheet;
