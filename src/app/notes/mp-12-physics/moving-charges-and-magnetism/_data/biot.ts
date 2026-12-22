import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MC_BIOT_NOTE: SubtopicNote = {
  subtopicName: "Biot-Savart Law and Field of a Circular Loop",
  title: "Biot-Savart Law and Field of a Circular Loop",
  oneLineDefinition:
    "The Biot-Savart law gives the field of a small current element, dB = (μ₀/4π) I dl sin θ / r², at right angles to both dl and r; adding it round a circular coil gives B = μ₀IR²/2(R² + x²)^(3/2) on the axis and μ₀I/2R at the centre.",
  whyItMatters:
    "4 questions, all written answers. MP asked the Biot-Savart law in vector form (2023) and explained in full (2026, an OR), the field 30 cm from a long straight wire (a numerical, 2024, an OR), and the derivation of the field on the axis of a circular coil (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppmc-element",
      name: "Biot-Savart law for a current element",
      intuition:
        "Cut a wire with current into tiny pieces. Each piece adds a little field at a point, more when the current is bigger, less as the square of the distance grows, and nothing at all for a point straight ahead along the piece. The field of the whole wire is the sum of these little bits.",
      definition:
        "- **Statement:** the field dB at a point P due to an element dl carrying current I, P being at a distance r from the element, is \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\), θ being the angle between dl and r.\n" +
        "- **Vector form:** \\(d\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}\\).\n" +
        "- **Constant:** \\(\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\) T m/A, where \\(\\mu_0\\) is the permeability of free space.\n" +
        "- **Proportional to** I, dl and sin θ; **inversely proportional to** r².\n" +
        "- **Direction:** at right angles to the plane holding dl and r, given by the right-hand screw rule for \\(d\\vec{l} \\times \\vec{r}\\).\n" +
        "- **Zero** at points on the line of the element (θ = 0°); **largest** at right angles to it (θ = 90°).\n" +
        "- **Long straight wire:** \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\) at distance r, along circles round the wire (NCERT obtains it from Ampere's circuital law).",
      formula: {
        label: "Biot-Savart law",
        latex: "dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}, \\qquad d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}",
        symbols: [
          { symbol: "\\(d\\vec{l}\\)", meaning: "a small length of the wire, pointing along the current" },
          { symbol: "\\(\\vec{r}\\)", meaning: "the vector from the element to the point" },
          { symbol: "\\(\\theta\\)", meaning: "the angle between the element and r" },
        ],
      },
      authoredExample: {
        prompt: "An element 2 mm long carries 4 A. Find the field it produces at a point 0.2 m away, the line to the point making 30° with the element.",
        steps: [
          "Given: \\(dl = 2 \\times 10^{-3}\\) m, \\(I = 4\\) A, \\(r = 0.2\\) m, \\(\\theta = 30^\\circ\\).",
          "Formula: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\).",
          "\\(dB = 10^{-7} \\times \\dfrac{4 \\times 2 \\times 10^{-3} \\times 0.5}{0.04}\\).",
          "\\(dB = 10^{-7} \\times 0.1 = 10^{-8}\\) T, at right angles to the plane of the element and r.",
        ],
        answer: "10⁻⁸ T",
      },
      selfCheckExample: {
        prompt: "What field does a current element produce at a point that lies on its own line, straight ahead of it?",
        steps: ["On the line of the element θ = 0°, and sin 0° = 0, so dB = 0."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Write the value of μ₀/4π in SI units.", answer: "10⁻⁷ T m/A" },
        { prompt: "Find the field 8 cm from a long straight wire carrying 12 A.", answer: "B = 2 × 10⁻⁷ × 12 / 0.08 = 3 × 10⁻⁵ T" },
        { prompt: "How does the field of a current element change when the distance is doubled?", answer: "It becomes one quarter, since dB ∝ 1/r²" },
      ],
      pyqExampleId: "7b54602d-c60b-426c-8b0d-2bbeb0053365",
      traps: [
        {
          title: "r squared with the full vector",
          body: "With the vector \\(\\vec{r}\\) on top the bottom is r³; with sin θ written out it is r². Mixing them gives the wrong power of distance.",
        },
        {
          title: "Field along the element",
          body: "dB is at right angles to the plane of dl and r, never along the wire. State the right-hand screw rule for its direction to earn the mark.",
        },
        {
          title: "Symbols left unnamed",
          body: "When the paper says explain or write, name every symbol (I, dl, r, θ, μ₀) and give μ₀ = 4π × 10⁻⁷ T m/A. A bare formula is thin for a written answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppmc-axis",
      name: "Field on the axis of a circular coil",
      intuition:
        "Every small piece of a ring is the same distance from a point on its axis, so every piece gives the same size of field there. Their sideways parts point all round the circle and cancel in pairs; their parts along the axis all point the same way and add up.",
      definition:
        "**Derivation** (coil of radius R, current I, point P on the axis at distance x from the centre O):\n" +
        "- Take an element dl of the coil. Its distance from P is \\(r = \\sqrt{R^2 + x^2}\\), and dl is at right angles to r.\n" +
        "- Biot-Savart law: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl}{x^2 + R^2}\\).\n" +
        "- Resolve dB into \\(dB\\cos\\theta\\) along the axis and \\(dB\\sin\\theta\\) at right angles to it, with \\(\\cos\\theta = \\dfrac{R}{\\sqrt{x^2 + R^2}}\\).\n" +
        "- Diametrically opposite elements give equal and opposite perpendicular parts, so these cancel. Only the axial parts add.\n" +
        "- \\(B = \\displaystyle\\oint \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl}{x^2 + R^2}\\cdot\\dfrac{R}{\\sqrt{x^2 + R^2}}\\), and \\(\\oint dl = 2\\pi R\\).\n" +
        "- So \\(B = \\dfrac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}\\), along the axis. For N turns, multiply by N.\n" +
        "- **At the centre** (x = 0): \\(B = \\dfrac{\\mu_0 I}{2R}\\).\n" +
        "- **Direction:** right-hand thumb rule. Curl the fingers of the right hand round the coil along the current; the thumb gives B.",
      formula: {
        label: "Field on the axis of a circular coil",
        latex: "B = \\frac{\\mu_0 N I R^2}{2(x^2 + R^2)^{3/2}}, \\qquad B_{centre} = \\frac{\\mu_0 N I}{2R}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of the coil" },
          { symbol: "\\(x\\)", meaning: "distance of the point from the centre, along the axis" },
          { symbol: "\\(N\\)", meaning: "number of turns" },
        ],
      },
      authoredExample: {
        prompt: "A coil of 20 turns and radius 5 cm carries 0.5 A. Find the field on its axis 12 cm from the centre. (\\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m/A)",
        steps: [
          "Given: \\(N = 20\\), \\(R = 0.05\\) m, \\(I = 0.5\\) A, \\(x = 0.12\\) m.",
          "\\(x^2 + R^2 = 0.0144 + 0.0025 = 0.0169\\), so \\((x^2 + R^2)^{3/2} = 0.13^3 = 2.197 \\times 10^{-3}\\).",
          "\\(B = \\dfrac{\\mu_0 N I R^2}{2(x^2 + R^2)^{3/2}} = \\dfrac{4\\pi \\times 10^{-7} \\times 20 \\times 0.5 \\times 0.0025}{2 \\times 2.197 \\times 10^{-3}}\\).",
          "\\(B = \\dfrac{3.14 \\times 10^{-8}}{4.39 \\times 10^{-3}} = 7.15 \\times 10^{-6}\\) T, along the axis.",
        ],
        answer: "7.15 × 10⁻⁶ T",
      },
      selfCheckExample: {
        prompt: "A coil of 20 turns and radius 5 cm carries 0.5 A. Find the field at its centre.",
        steps: [
          "\\(B = \\dfrac{\\mu_0 N I}{2R} = \\dfrac{4\\pi \\times 10^{-7} \\times 20 \\times 0.5}{2 \\times 0.05}\\).",
          "\\(B = 4\\pi \\times 10^{-5} = 1.26 \\times 10^{-4}\\) T.",
        ],
        answer: "1.26 × 10⁻⁴ T",
      },
      practiceSet: [
        { prompt: "Why do the components of dB at right angles to the axis of a circular coil add up to zero?", answer: "Elements at opposite ends of a diameter give equal and opposite perpendicular components, which cancel in pairs" },
        { prompt: "The radius of a coil is doubled with the same current. What happens to the field at its centre?", answer: "It halves, since B = μ₀I/2R" },
        { prompt: "Which rule gives the direction of the field on the axis of a current loop?", answer: "The right-hand thumb rule: fingers along the current, thumb along B" },
      ],
      pyqExampleId: "7c959fe5-a0d2-4545-9977-1bd1847e3aa0",
      traps: [
        {
          title: "Adding dB straight round the loop",
          body: "The full dB of each element points in a different direction. Only the components along the axis add; say that the perpendicular parts cancel, or the step loses its mark.",
        },
        {
          title: "Power 3/2 dropped",
          body: "The bottom is \\((x^2 + R^2)^{3/2}\\): the r² of the Biot-Savart law gives the power 1, and cos θ adds a half. Writing \\((x^2 + R^2)\\) alone is the usual slip.",
        },
        {
          title: "No figure with the derivation",
          body: "Draw the coil, the point P on the axis, an element dl, the line r to P, and dB with its two components. The labelled figure carries marks in this derivation.",
        },
      ],
    },
  ],
};
