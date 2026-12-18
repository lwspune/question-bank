import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EP_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Potential Energy of a System of Charges",
  title: "Potential Energy of a System of Charges",
  oneLineDefinition:
    "The work stored in assembling charges, summed over every pair; the energy change of a charge crossing a potential difference; and the work to turn a dipole in a uniform field.",
  whyItMatters:
    "6 questions, from the 2023, 2025 and 2026 papers. Three ask for the total potential energy of charges drawn at the corners of a figure (2023, 2025 with the definition, 2026). The work to turn a dipole came twice: derived from equilibrium through θ (2025), and as a numerical from 0° to 180° for ±10 μC charges 2 cm apart (2026). In 2023 a particle lost 10 J of kinetic energy going from 200 V to 250 V, and the paper asked for its charge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppep-pairs",
      name: "Potential energy of a system of point charges",
      intuition:
        "To build a group of charges you bring them in one at a time from far away, and each new charge is pushed or pulled by those already there. The total work you do is stored as potential energy, and it comes out as one term for every pair of charges.",
      definition:
        "- **Potential energy of a system:** the work done by an external agent in bringing the charges from infinity to their positions, without acceleration.\n" +
        "- **Two charges:** \\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r_{12}}\\). Positive for like charges, negative for unlike ones.\n" +
        "- **Three or more:** add the energy of every pair once: \\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1q_2}{r_{12}} + \\dfrac{q_1q_3}{r_{13}} + \\dfrac{q_2q_3}{r_{23}}\\right)\\).\n" +
        "- Four charges at the corners of a square make 6 pairs: 4 sides and 2 diagonals.\n" +
        "- Unit joule; for small energies, 1 eV = \\(1.6 \\times 10^{-19}\\) J.",
      formula: {
        label: "Potential energy of a system of charges",
        latex: "U = \\frac{1}{4\\pi\\varepsilon_0}\\sum_{\\text{all pairs}} \\frac{q_i q_j}{r_{ij}}",
      },
      authoredExample: {
        prompt:
          "Charges of \\(+2\\ \\mu\\text{C}\\), \\(+2\\ \\mu\\text{C}\\) and \\(-3\\ \\mu\\text{C}\\) sit at the corners of an equilateral triangle of side 30 cm. Find the potential energy of the system.",
        steps: [
          "Three pairs, all 0.3 m apart: products \\((2)(2) = 4\\), \\((2)(-3) = -6\\), \\((2)(-3) = -6\\), in units of \\(10^{-12}\\) C².",
          "Sum of products \\(= 4 - 6 - 6 = -8 \\times 10^{-12}\\) C².",
          "\\(U = 9 \\times 10^9 \\times \\dfrac{-8 \\times 10^{-12}}{0.3} = -0.24\\) J.",
        ],
        answer: "−0.24 J",
      },
      selfCheckExample: {
        prompt: "How many pairs of charges are there in a system of five charges?",
        steps: ["Number of pairs \\(= \\dfrac{5 \\times 4}{2} = 10\\)."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Is the potential energy of two unlike charges positive or negative?", answer: "Negative" },
        { prompt: "How many pair terms are there for four charges at the corners of a square?", answer: "6 (4 sides and 2 diagonals)" },
      ],
      pyqExampleId: "84cbd259-e8b2-435a-8273-718f4ba1014b",
      traps: [
        {
          title: "Dropping the diagonals",
          body: "For a square, the two diagonal pairs are at a distance of side × √2. Leaving them out is the commonest error in the figure questions.",
        },
        {
          title: "Losing the signs",
          body: "Put each charge in with its sign. A negative product lowers the total; the final energy can be negative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-work",
      name: "Work and energy of a charge moving through a potential difference",
      intuition:
        "A charge moving from one potential to another gains or loses potential energy q times the potential difference, and its kinetic energy changes by the same amount the other way. A positive charge slows down when it climbs to a higher potential.",
      definition:
        "- **Change in potential energy:** \\(\\Delta U = q(V_B - V_A)\\) when q moves from A to B.\n" +
        "- **Energy conservation:** loss of kinetic energy = gain of potential energy, \\(-\\Delta K = q(V_B - V_A)\\).\n" +
        "- **Work by an external agent** (no change in speed): \\(W = q(V_B - V_A)\\).\n" +
        "- An electron moved through 1 V gains or loses 1 eV of energy.",
      formula: {
        label: "Work across a potential difference",
        latex: "W = q\\,(V_B - V_A), \\qquad \\Delta K = -q\\,(V_B - V_A)",
      },
      authoredExample: {
        prompt: "A particle with charge \\(+0.5\\) C moves from a point at 120 V to a point at 40 V. Find the change in its kinetic energy.",
        steps: [
          "Change in potential energy: \\(q(V_B - V_A) = 0.5 \\times (40 - 120) = -40\\) J.",
          "The potential energy falls by 40 J, so the kinetic energy rises by 40 J.",
        ],
        answer: "The kinetic energy increases by 40 J",
      },
      selfCheckExample: {
        prompt: "How much work is needed to carry 2 μC between two points with a potential difference of 50 V?",
        steps: ["\\(W = qV = 2 \\times 10^{-6} \\times 50 = 10^{-4}\\) J."],
        answer: "10⁻⁴ J",
      },
      practiceSet: [
        { prompt: "How much energy does an electron gain falling through 1 V?", answer: "1 eV = 1.6 × 10⁻¹⁹ J" },
        { prompt: "A positive charge moves to a higher potential. Does it speed up or slow down?", answer: "It slows down" },
      ],
      pyqExampleId: "264c9d75-41f3-4cd6-a1a4-5d4fe524309e",
      traps: [
        {
          title: "Order of the potentials",
          body: "Take V(final) − V(initial). Reversing them flips the sign of the charge you find.",
        },
        {
          title: "Kinetic and potential changes given the same sign",
          body: "When the potential energy rises, the kinetic energy falls by the same amount. Their changes have opposite signs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-dipole-work",
      name: "Work done in turning a dipole in a uniform field",
      intuition:
        "Turning a dipole away from the field means working against the torque that pulls it back. Add up the torque over the angle turned and you get the work, which is stored as the dipole's potential energy.",
      definition:
        "- Torque on the dipole: \\(\\tau = pE\\sin\\theta\\), opposing the turn.\n" +
        "- Work to turn it through a small angle dθ: \\(dW = pE\\sin\\theta\\,d\\theta\\).\n" +
        "- From θ₁ to θ₂: \\(W = \\int_{\\theta_1}^{\\theta_2} pE\\sin\\theta\\,d\\theta = pE(\\cos\\theta_1 - \\cos\\theta_2)\\).\n" +
        "- From equilibrium (θ₁ = 0) through θ: \\(W = pE(1 - \\cos\\theta)\\). From 0° to 180°: W = 2pE.\n" +
        "- Potential energy: \\(U = -pE\\cos\\theta\\).",
      formula: {
        label: "Work to turn a dipole",
        latex: "W = pE\\,(\\cos\\theta_1 - \\cos\\theta_2), \\qquad W_{0 \\to \\theta} = pE\\,(1 - \\cos\\theta)",
      },
      authoredExample: {
        prompt:
          "A dipole has charges \\(\\pm 4\\ \\mu\\text{C}\\) placed 5 mm apart, in a uniform field of \\(2 \\times 10^5\\) N/C. Find the work needed to turn it from along the field to 90°.",
        steps: [
          "\\(p = q \\times 2a = 4 \\times 10^{-6} \\times 5 \\times 10^{-3} = 2 \\times 10^{-8}\\) C m.",
          "\\(W = pE(\\cos 0^\\circ - \\cos 90^\\circ) = pE = 2 \\times 10^{-8} \\times 2 \\times 10^5\\).",
          "\\(W = 4 \\times 10^{-3}\\) J.",
        ],
        answer: "4 × 10⁻³ J",
      },
      selfCheckExample: {
        prompt: "How much work turns a dipole from along the field to against the field?",
        steps: ["\\(W = pE(\\cos 0^\\circ - \\cos 180^\\circ) = pE(1 + 1)\\)."],
        answer: "2pE",
      },
      practiceSet: [
        { prompt: "What is the work to turn a dipole from 0° to 60°?", answer: "pE/2" },
        { prompt: "In which position is a dipole in stable equilibrium?", answer: "Along the field (θ = 0°)" },
      ],
      pyqExampleId: "4087fd2f-45dc-4e9c-891d-45f2003b4652",
      traps: [
        {
          title: "Using sin θ for the work",
          body: "The torque has sin θ; the work, after integrating, has cos θ: pE(1 − cos θ). From 0° to 90° the work is pE, not zero.",
        },
        {
          title: "Wrong separation in p",
          body: "Charges 2 cm apart give p = q × 2 cm; do not halve the distance again.",
        },
      ],
    },
  ],
};
