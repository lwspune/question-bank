import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MC_BIOT_NOTE: SubtopicNote = {
  subtopicName: "Biot-Savart Law and Field of a Circular Loop",
  title: "Biot-Savart Law and Field of a Circular Loop",
  oneLineDefinition:
    "The Biot-Savart law gives the field of a tiny piece of current, dB = (μ₀/4π) I dl sin θ / r²; adding it round a circular loop gives B = μ₀I/2R at the centre, along the axis, at right angles to the loop.",
  whyItMatters:
    "2 questions, both MCQs: the vector form of the Biot-Savart law (2022) and the direction of the field at the centre of a circular coil (perpendicular to its plane, 2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmc-biot-savart",
      name: "Biot-Savart law and the field at the centre of a loop",
      intuition:
        "Every little piece of a wire with current adds a little field around it, strongest at right angles to the piece and fading as the square of the distance. In a ring, every piece makes its field point the same way through the centre, so they all add up along the axis.",
      definition:
        "- **Biot-Savart law:** \\(d\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l} \\times \\hat{r}}{r^2} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}\\). Size: \\(dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}\\).\n" +
        "- \\(\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\) T m A⁻¹.\n" +
        "- **Centre of a circular loop** (radius R): \\(B = \\dfrac{\\mu_0 I}{2R}\\); for N turns \\(B = \\dfrac{\\mu_0 NI}{2R}\\).\n" +
        "- **Direction:** along the axis, perpendicular to the plane of the loop, by the right-hand thumb rule (curl the fingers along the current; the thumb gives B).\n" +
        "- **On the axis** at distance x: \\(B = \\dfrac{\\mu_0 IR^2}{2(x^2 + R^2)^{3/2}}\\).",
      formula: {
        label: "Biot-Savart law and loop field",
        latex: "d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec{l} \\times \\hat{r}}{r^2}, \\qquad B_{centre} = \\frac{\\mu_0 NI}{2R}",
      },
      authoredExample: {
        prompt: "A coil of 50 turns and radius 10 cm carries 2 A. Find the field at its centre. (μ₀ = 4π × 10⁻⁷ T m A⁻¹)",
        steps: [
          "\\(B = \\dfrac{\\mu_0 NI}{2R} = \\dfrac{4\\pi \\times 10^{-7} \\times 50 \\times 2}{2 \\times 0.1}\\).",
          "\\(B = 2\\pi \\times 10^{-4} = 6.28 \\times 10^{-4}\\) T, along the axis.",
        ],
        answer: "6.28 × 10⁻⁴ T",
      },
      selfCheckExample: {
        prompt: "The current in a loop is doubled and its radius halved. By what factor does the field at the centre change?",
        steps: ["\\(B \\propto \\dfrac{I}{R}\\), so \\(B' = \\dfrac{2}{1/2}B = 4B\\)."],
        answer: "4 times",
      },
      practiceSet: [
        { prompt: "Write the value of μ₀/4π.", answer: "10⁻⁷ T m A⁻¹" },
        { prompt: "What rule gives the direction of the field at the centre of a loop?", answer: "The right-hand thumb rule" },
      ],
      pyqExampleId: "edcf6505-67a4-4262-ad33-47f9f7575b95",
      traps: [
        {
          title: "Unit vector with r³",
          body: "With the UNIT vector \\(\\hat{r}\\) the denominator is r²; with the full vector \\(\\vec{r}\\) it is r³. \\(d\\vec{l} \\times \\hat{r}\\) over r³ has the wrong dimensions.",
        },
        {
          title: "Field in the plane of the loop",
          body: "At the centre every element's field points along the axis, so B is perpendicular to the plane of the coil, not in it.",
        },
      ],
    },
  ],
};
