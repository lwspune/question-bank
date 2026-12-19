import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EP_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Electrostatic Potential due to Charges and Dipoles",
  title: "Electrostatic Potential due to Charges and Dipoles",
  oneLineDefinition:
    "The potential at a point is the work done per unit positive charge in bringing a test charge from infinity to that point; for a point charge V = q/(4πε₀r), and for a dipole V = p cos θ/(4πε₀r²), zero on its equatorial line.",
  whyItMatters:
    "4 questions, one from 2022 and three from 2024. Two are written: the definition of electric potential (2022) and the potential at any point due to a dipole (2024, a long answer). Two are 2024 MCQs: the potential in the broad-side-on position of a dipole (zero) and the energy an electron gains through 5 volts (5 eV).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpep-potential",
      name: "Electric potential and the electron-volt",
      intuition:
        "Moving a positive charge towards another positive charge takes work, like pushing a ball uphill. The potential at a point tells you how much work it took per coulomb to bring charge there from far away. Potential is a number, not an arrow, so potentials of several charges simply add.",
      definition:
        "- **Definition:** the electric potential at a point is the work done in bringing a unit positive test charge from infinity to that point against the field, without acceleration: \\(V = \\dfrac{W}{q_0}\\).\n" +
        "- It is a **scalar**. SI unit: volt, 1 V = 1 J C⁻¹.\n" +
        "- **Point charge:** \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r}\\), positive near a positive charge and negative near a negative one.\n" +
        "- **Several charges:** add the potentials with their signs, \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\sum \\dfrac{q_i}{r_i}\\).\n" +
        "- **Work to move q through a potential difference ΔV:** \\(W = q\\,\\Delta V\\).\n" +
        "- **Electron-volt:** the energy an electron gains through a potential difference of 1 V. 1 eV = \\(1.6 \\times 10^{-19}\\) J.",
      formula: {
        label: "Potential of a point charge",
        latex: "V = \\frac{W}{q_0}, \\qquad V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}",
      },
      authoredExample: {
        prompt: "Find the potential 0.2 m from a charge of \\(4 \\times 10^{-9}\\) C, and the work needed to bring a charge of \\(2 \\times 10^{-6}\\) C from infinity to that point.",
        steps: [
          "\\(V = 9 \\times 10^9 \\times \\dfrac{4 \\times 10^{-9}}{0.2} = 180\\) V.",
          "\\(W = qV = 2 \\times 10^{-6} \\times 180 = 3.6 \\times 10^{-4}\\) J.",
        ],
        answer: "V = 180 V; W = 3.6 × 10⁻⁴ J",
      },
      selfCheckExample: {
        prompt: "A proton is accelerated through 200 V. What energy does it gain, in eV and in joule?",
        steps: ["Energy \\(= eV = 200\\) eV \\(= 200 \\times 1.6 \\times 10^{-19} = 3.2 \\times 10^{-17}\\) J."],
        answer: "200 eV = 3.2 × 10⁻¹⁷ J",
      },
      practiceSet: [
        { prompt: "Is electric potential a scalar or a vector?", answer: "A scalar" },
        { prompt: "How many joules make one electron-volt?", answer: "1.6 × 10⁻¹⁹ J" },
        { prompt: "What is the potential midway between charges of \\(+q\\) and \\(-q\\)?", answer: "Zero (equal and opposite contributions)" },
      ],
      pyqExampleId: "9d8c03bc-ec59-411d-9e7e-5a6c675510bb",
      traps: [
        {
          title: "Energy in joule when the option says eV",
          body: "An electron through V volts gains V electron-volts. 5 V gives 5 eV, not 5 J; a joule answer needs the factor \\(1.6 \\times 10^{-19}\\).",
        },
        {
          title: "Definition missing \"from infinity\"",
          body: "Potential is the work per unit positive charge in bringing it FROM INFINITY. Without the reference point the definition is incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpep-dipole-potential",
      name: "Potential due to a dipole",
      intuition:
        "Near a dipole the plus charge raises the potential and the minus lowers it. On the line straight across the middle, every point is equally far from both, so the two cancel exactly and the potential is zero.",
      definition:
        "**Derivation** (board long answer):\n" +
        "- Charges \\(-q\\) at A and \\(+q\\) at B, 2a apart, centre O. Point P at distance r from O, with OP at angle θ to the axis; \\(r_1 = BP\\), \\(r_2 = AP\\).\n" +
        "- \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q}{r_1} - \\dfrac{q}{r_2}\\right) = \\dfrac{q}{4\\pi\\varepsilon_0}\\dfrac{r_2 - r_1}{r_1r_2}\\).\n" +
        "- For \\(r \\gg a\\): \\(r_1 \\approx r - a\\cos\\theta\\), \\(r_2 \\approx r + a\\cos\\theta\\), so \\(r_2 - r_1 = 2a\\cos\\theta\\) and \\(r_1r_2 \\approx r^2\\).\n" +
        "- \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q \\cdot 2a\\cos\\theta}{r^2} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}\\).\n" +
        "**Special cases:**\n" +
        "- Axial (end-on) point, θ = 0°: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p}{r^2}\\).\n" +
        "- Equatorial (broad-side-on) point, θ = 90°: V = 0, though the field there is not zero.\n" +
        "- A dipole's potential falls as \\(\\dfrac{1}{r^2}\\), a point charge's as \\(\\dfrac{1}{r}\\).",
      formula: {
        label: "Potential of a dipole",
        latex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}",
      },
      authoredExample: {
        prompt: "A dipole of moment \\(2 \\times 10^{-9}\\) C m lies along the x-axis. Find the potential 0.3 m from its centre on the axis and at 60° to the axis.",
        steps: [
          "On the axis: \\(V = 9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-9}}{(0.3)^2} = \\dfrac{18}{0.09} = 200\\) V.",
          "At 60°: \\(V = 200 \\times \\cos 60^\\circ = 100\\) V.",
        ],
        answer: "200 V on the axis; 100 V at 60°",
      },
      selfCheckExample: {
        prompt: "What is the potential at any point on the perpendicular bisector of a dipole, far from it?",
        steps: ["There θ = 90° and cos 90° = 0, so V = 0."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "How does the potential of a dipole vary with distance far from it?", answer: "As 1/r²" },
        { prompt: "On the equatorial line of a dipole the potential is zero. Is the field zero too?", answer: "No. The field there is p/(4πε₀r³), pointing opposite to p." },
      ],
      pyqExampleId: "15848747-9dea-42f3-a51b-4ae2a8da8cdc",
      traps: [
        {
          title: "Equatorial potential taken as p/(4πε₀r²)",
          body: "That is the AXIAL value. On the broad-side-on line the potential is zero; only the field is non-zero there.",
        },
        {
          title: "Dropping the approximation step",
          body: "The derivation must state r ≫ a before writing r₁r₂ ≈ r². Without it the final formula looks unjustified and loses a step mark.",
        },
      ],
    },
  ],
};
