import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EP_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Potential Energy of a System of Charges",
  title: "Potential Energy of a System of Charges",
  oneLineDefinition:
    "The potential energy of two point charges is the work done in bringing them together from infinity, U = q₁q₂/(4πε₀r): positive for like charges, negative for unlike charges.",
  whyItMatters:
    "4 questions, all MCQs: one from 2024, two from 2025 and one from 2026. Bihar asks the energy of two 1 μC charges a metre apart (2025), the sign of the energy for opposite charges (2025), what happens to the energy when two alpha particles are brought closer (2026), and how the energy of two dipoles depends on their distance (2024, as r⁻³).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpep-two-charges",
      name: "Energy of two point charges",
      intuition:
        "Pushing two like charges together takes work against their repulsion, and the work is stored in the pair, ready to fly them apart again. Two unlike charges pull each other in, so energy is released as they approach and the stored energy is negative: you must put work in to separate them.",
      definition:
        "- **Two charges:** \\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r}\\), the work done to bring them from infinity to separation r.\n" +
        "- Put the charges in with their SIGNS. Like charges: U > 0, and U rises as they come closer. Unlike charges: U < 0 always (a bound pair).\n" +
        "- **Three charges:** add the energy of each pair, \\(U = k\\left(\\dfrac{q_1q_2}{r_{12}} + \\dfrac{q_2q_3}{r_{23}} + \\dfrac{q_1q_3}{r_{13}}\\right)\\).\n" +
        "- **Charge in an external field:** U = qV. **Dipole in a uniform field:** U = −pE cos θ.\n" +
        "- **Two dipoles:** the field of one falls as \\(\\dfrac{1}{r^3}\\), so the energy of the pair goes as \\(r^{-3}\\).",
      formula: {
        label: "Potential energy of two charges",
        latex: "U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r}",
      },
      authoredExample: {
        prompt: "Charges of \\(+3\\ \\mu\\)C and \\(-2\\ \\mu\\)C are 0.6 m apart in air. Find the potential energy of the pair.",
        steps: [
          "\\(U = 9 \\times 10^9 \\times \\dfrac{(3 \\times 10^{-6})(-2 \\times 10^{-6})}{0.6}\\).",
          "\\(U = 9 \\times 10^9 \\times \\dfrac{-6 \\times 10^{-12}}{0.6} = -9 \\times 10^{-2}\\) J.",
        ],
        answer: "−0.09 J",
      },
      selfCheckExample: {
        prompt: "Two charges of \\(2\\ \\mu\\)C each are 0.3 m apart. How much work is needed to bring them to 0.1 m apart?",
        steps: [
          "\\(U_1 = 9 \\times 10^9 \\times \\dfrac{4 \\times 10^{-12}}{0.3} = 0.12\\) J; \\(U_2 = 9 \\times 10^9 \\times \\dfrac{4 \\times 10^{-12}}{0.1} = 0.36\\) J.",
          "\\(W = U_2 - U_1 = 0.24\\) J.",
        ],
        answer: "0.24 J",
      },
      practiceSet: [
        { prompt: "What is the sign of the potential energy of an electron and a proton held apart?", answer: "Negative" },
        { prompt: "Two protons are pushed closer together. Does the potential energy increase or decrease?", answer: "It increases" },
        { prompt: "How does the energy of two dipoles depend on their separation r?", answer: "As 1/r³" },
      ],
      pyqExampleId: "38b3a880-c500-4a13-aca7-c2d06d74eabf",
      traps: [
        {
          title: "Squaring r as in Coulomb's law",
          body: "Force goes as 1/r², but potential energy goes as 1/r. Writing r² in U gives the wrong answer and wrong units.",
        },
        {
          title: "Dropping the signs of the charges",
          body: "For unlike charges q₁q₂ is negative, so U is negative. An option saying \"can be positive or negative\" fits like charges of unknown sign, not opposite ones.",
        },
      ],
    },
  ],
};
