import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EP_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Potential Energy of a System of Charges",
  title: "Potential Energy of a System of Charges",
  oneLineDefinition:
    "The potential energy of a system of charges is the work done in assembling them from infinity, U = q₁q₂/(4πε₀r) for a pair; the work to move a charge q between two points is q times the change in potential.",
  whyItMatters:
    "2 questions, both written. A 2-mark answer (2025) asks for the definition of the potential energy of a system of charges and what happens to it when two unlike charges are pulled apart. A 5-mark Part E numerical (2026 Exam 2) asks for the work done to move a small charge from one corner of a square, with charges at the other three corners, to its centre.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapep-pair-energy",
      name: "Potential energy of two or three charges",
      intuition:
        "Two like charges push each other apart, so you must do work to bring them close, and that work is stored as positive energy. Two unlike charges pull together: they come in by themselves, so the stored energy is negative. To separate them again you have to put work back in.",
      definition:
        "- **Definition:** the electric potential energy of a system of charges is the work done by an external agent in assembling the charges at their places, bringing them in one by one from infinity, slowly (without acceleration).\n" +
        "- **Two charges** a distance r apart: bring \\(q_1\\) first (no work, no field yet), then \\(q_2\\) against the field of \\(q_1\\): \\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r}\\).\n" +
        "- **Sign:** like charges give U > 0; unlike charges give U < 0.\n" +
        "- **Unlike charges pulled apart:** U is negative and becomes less negative, so the potential energy **increases**; work is done against their attraction.\n" +
        "- **Three charges:** add one term for every pair, \\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1q_2}{r_{12}} + \\dfrac{q_1q_3}{r_{13}} + \\dfrac{q_2q_3}{r_{23}}\\right)\\). The order of assembly does not change U.",
      formula: {
        label: "Potential energy of a pair of charges",
        latex: "U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r}",
        symbols: [
          { symbol: "\\(q_1, q_2\\)", meaning: "the two charges, each with its sign" },
          { symbol: "\\(r\\)", meaning: "distance between them" },
        ],
      },
      authoredExample: {
        prompt: "Charges of \\(+5\\ \\mu\\)C and \\(-4\\ \\mu\\)C are held 0.3 m apart in air. Find their potential energy, and the work needed to pull them to 0.6 m apart.",
        steps: [
          "Given: \\(q_1 = 5 \\times 10^{-6}\\) C, \\(q_2 = -4 \\times 10^{-6}\\) C, \\(r = 0.3\\) m.",
          "Formula: \\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r}\\).",
          "Substitution: \\(U = \\dfrac{9 \\times 10^9 \\times (-2 \\times 10^{-11})}{0.3} = \\dfrac{-0.18}{0.3} = -0.6\\) J.",
          "At 0.6 m: \\(U' = \\dfrac{-0.18}{0.6} = -0.3\\) J.",
          "Work needed: \\(W = U' - U = -0.3 - (-0.6) = +0.3\\) J.",
        ],
        answer: "U = −0.6 J; work needed = 0.3 J",
      },
      selfCheckExample: {
        prompt: "Find the potential energy of charges of \\(+2\\) nC and \\(+3\\) nC placed 9 cm apart.",
        steps: ["\\(U = \\dfrac{9 \\times 10^9 \\times 2 \\times 10^{-9} \\times 3 \\times 10^{-9}}{0.09} = \\dfrac{5.4 \\times 10^{-8}}{0.09} = 6 \\times 10^{-7}\\) J, positive since the charges repel."],
        answer: "6 × 10⁻⁷ J",
      },
      practiceSet: [
        { prompt: "Three equal charges q sit at the corners of an equilateral triangle of side a. Write the potential energy of the system.", answer: "\\(U = \\dfrac{3}{4\\pi\\varepsilon_0}\\dfrac{q^2}{a}\\) (three equal pairs)" },
        { prompt: "Is the potential energy of two like charges positive or negative?", answer: "Positive, because \\(q_1q_2 > 0\\)" },
      ],
      pyqExampleId: "ecc7763d-a4c7-49a5-96fc-3d641924a426",
      traps: [
        {
          title: "\"Less negative\" read as \"decreases\"",
          body: "For unlike charges U is negative. Pulled apart it goes from, say, −0.6 J to −0.3 J: that is an INCREASE. Say so and give the reason, work done against the attraction.",
        },
        {
          title: "Definition without \"from infinity\"",
          body: "The definition needs both parts: the work done in assembling the charges, and that they are brought in from infinity. Leaving out either loses the definition mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapep-work-transfer",
      name: "Work done in moving a charge between two points",
      intuition:
        "Once you know the potential at the start and at the finish, the route does not matter. The work an outside agent does is just the charge times the climb in potential, the way lifting a box depends only on how high it goes.",
      definition:
        "- Work done by an external agent in moving a charge q slowly from A to B: \\(W = q(V_B - V_A)\\).\n" +
        "- It depends only on the end points, not on the path. Round a closed path the work is zero.\n" +
        "- **Method for charges at fixed points:**\n" +
        "- Find every distance first (for a square of side a, a side is a, a diagonal is \\(a\\sqrt{2}\\), corner to centre is \\(\\dfrac{a}{\\sqrt{2}}\\)).\n" +
        "- Find \\(V_A\\) and \\(V_B\\) by adding \\(\\dfrac{q_i}{4\\pi\\varepsilon_0 r_i}\\) with signs.\n" +
        "- Multiply the difference by the moving charge. A positive W means the agent does the work; a negative W means the field does it.",
      formula: {
        label: "Work in moving a charge",
        latex: "W_{A \\to B} = q\\,(V_B - V_A)",
      },
      authoredExample: {
        prompt: "Charges of \\(+7\\ \\mu\\)C and \\(+2\\ \\mu\\)C are fixed at points A and B, 0.4 m apart. M is the midpoint of AB, and P is on line AB extended, 0.2 m beyond B. Find the work done in moving a charge of \\(+5\\) nC from P to M.",
        steps: [
          "Given: AM = BM = 0.2 m; AP = 0.6 m, BP = 0.2 m; \\(q = 5 \\times 10^{-9}\\) C.",
          "\\(V_M = 9 \\times 10^9 \\times \\dfrac{(7 + 2) \\times 10^{-6}}{0.2} = 4.05 \\times 10^5\\) V.",
          "\\(V_P = 9 \\times 10^9 \\left(\\dfrac{7 \\times 10^{-6}}{0.6} + \\dfrac{2 \\times 10^{-6}}{0.2}\\right) = 9 \\times 10^9 \\times 2.167 \\times 10^{-5} = 1.95 \\times 10^5\\) V.",
          "\\(W = q(V_M - V_P) = 5 \\times 10^{-9} \\times 2.1 \\times 10^5 = 1.05 \\times 10^{-3}\\) J.",
        ],
        answer: "1.05 × 10⁻³ J, done by the external agent",
      },
      selfCheckExample: {
        prompt: "How much work does an external agent do in moving a charge of \\(5\\ \\mu\\)C from a point at 250 V to a point at 100 V?",
        steps: ["\\(W = q(V_B - V_A) = 5 \\times 10^{-6} \\times (100 - 250) = -7.5 \\times 10^{-4}\\) J; the field does the work."],
        answer: "−7.5 × 10⁻⁴ J",
      },
      practiceSet: [
        { prompt: "How much work is done in taking a charge once round a closed path in an electrostatic field?", answer: "Zero" },
        { prompt: "Points A and B are at 40 V and 15 V. How much work does the field do when a charge of \\(+2\\) C moves from A to B?", answer: "\\(2 \\times (40 - 15) = 50\\) J" },
      ],
      pyqExampleId: "2b21a5e2-a3dc-408a-929e-a98c152b7f23",
      traps: [
        {
          title: "Wrong distance for a diagonal",
          body: "In a square, the corner opposite the point is a diagonal away (\\(a\\sqrt{2}\\)), not a side away. Draw the square, label the corners in order and mark each distance before you substitute.",
        },
        {
          title: "Rounding too early",
          body: "The two potentials are close, so their difference is small. Keep three or four figures in each potential and round only the final work, or the answer can be off in the second figure.",
        },
        {
          title: "Order of subtraction",
          body: "The external agent's work is q times (final minus initial potential). Swapping the order flips the sign and tells the wrong story about who does the work.",
        },
      ],
    },
  ],
};
