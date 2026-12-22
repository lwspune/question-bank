import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EP_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Electrostatic Potential due to Charges and Dipoles",
  title: "Potential of a Point Charge and of a Dipole",
  oneLineDefinition:
    "Electric potential at a point is the work done per unit positive charge in bringing it from infinity to that point; a point charge gives V = Q/(4πε₀r) and a short dipole gives V = p cos θ/(4πε₀r²).",
  whyItMatters:
    "3 questions, one each from 2020, 2023 and 2025, all written. Two are derivations: the potential of a dipole at a point (r, θ) with a diagram (2020, a long answer) and the potential at distance r from a point charge (2025). The third is a one-step numerical on the potential near a point charge (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpep-unit-charge-work",
      name: "Electric potential and the potential of a point charge",
      intuition:
        "Think of a positive test charge as a ball you push up a slope towards a big positive charge. The closer you go, the steeper the climb. Potential is the total push, per coulomb, spent on the way in from very far off. It is only a number with a sign, so the potentials of several charges simply add.",
      definition:
        "- **Definition:** the electrostatic potential V at a point is the work done by an external force in bringing a unit positive charge from infinity to that point, slowly (without acceleration). \\(V = \\dfrac{W}{q}\\). Unit: volt, 1 V = 1 J C⁻¹. Potential is a scalar.\n" +
        "- **Reference:** V is taken as zero at infinity. Only differences of potential have a physical meaning.\n" +
        "**Derivation for a point charge +Q at the origin O** (one step a line):\n" +
        "- Bring the unit positive charge along the radius from infinity to P, at distance r from O. At a point on the way, at distance r′, the repulsive force on it is \\(\\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}\\), pointing away from O.\n" +
        "- The external force balances it, so the work done in a small step from r′ to \\(r' + \\Delta r'\\) is \\(\\Delta W = -\\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}\\Delta r'\\). This is positive because \\(\\Delta r'\\) is negative while coming in.\n" +
        "- Total work: \\(W = -\\displaystyle\\int_{\\infty}^{r} \\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}\\,dr' = \\dfrac{Q}{4\\pi\\varepsilon_0}\\left[\\dfrac{1}{r'}\\right]_{\\infty}^{r} = \\dfrac{Q}{4\\pi\\varepsilon_0 r}\\).\n" +
        "- Hence \\(V(r) = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}\\). The result holds for a negative Q too, giving a negative potential.\n" +
        "- **Many charges:** add the potentials with their signs, \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\sum \\dfrac{q_i}{r_i}\\).",
      formula: {
        label: "Potential of a point charge",
        latex: "V = \\frac{W}{q}, \\qquad V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{Q}{r}",
        symbols: [
          { symbol: "\\(Q\\)", meaning: "the source charge, sign included" },
          { symbol: "\\(r\\)", meaning: "distance from the charge to the point" },
          { symbol: "\\(\\frac{1}{4\\pi\\varepsilon_0}\\)", meaning: "9 × 10⁹ N m² C⁻²" },
        ],
      },
      authoredExample: {
        prompt: "A charge of \\(+5 \\times 10^{-9}\\) C is fixed at O. Find the potential at A, 0.45 m from O, and at B, 0.15 m from O. How much work is needed to carry a charge of \\(+3\\ \\mu\\)C slowly from A to B?",
        steps: [
          "Given: \\(Q = 5 \\times 10^{-9}\\) C, \\(r_A = 0.45\\) m, \\(r_B = 0.15\\) m, \\(q = 3 \\times 10^{-6}\\) C.",
          "Formula: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}\\).",
          "Substitution: \\(V_A = \\dfrac{9 \\times 10^9 \\times 5 \\times 10^{-9}}{0.45} = \\dfrac{45}{0.45} = 100\\) V, and \\(V_B = \\dfrac{45}{0.15} = 300\\) V.",
          "Work: \\(W = q(V_B - V_A) = 3 \\times 10^{-6} \\times 200 = 6 \\times 10^{-4}\\) J.",
        ],
        answer: "V_A = 100 V, V_B = 300 V, W = 6 × 10⁻⁴ J",
      },
      selfCheckExample: {
        prompt: "The potential 0.6 m from a point charge is 150 V. Find the charge.",
        steps: ["\\(Q = \\dfrac{Vr}{9 \\times 10^9} = \\dfrac{150 \\times 0.6}{9 \\times 10^9} = \\dfrac{90}{9 \\times 10^9} = 1 \\times 10^{-8}\\) C."],
        answer: "1 × 10⁻⁸ C",
      },
      practiceSet: [
        { prompt: "Find the potential 30 cm from a charge of \\(-4 \\times 10^{-9}\\) C.", answer: "\\(\\dfrac{9 \\times 10^9 \\times (-4 \\times 10^{-9})}{0.3} = -120\\) V" },
        { prompt: "Charges of \\(+6\\) nC and \\(+3\\) nC are 0.2 m apart. Find the potential at the midpoint of the line joining them.", answer: "Each is 0.1 m away: \\(\\dfrac{9 \\times 10^9 \\times 9 \\times 10^{-9}}{0.1} = 810\\) V" },
        { prompt: "Write the SI unit of electric potential in terms of joule and coulomb.", answer: "1 V = 1 J C⁻¹" },
      ],
      pyqExampleId: "17d428fa-8273-4d77-b942-eb3b832d2608",
      traps: [
        {
          title: "r squared in the potential",
          body: "The field of a point charge goes as \\(\\dfrac{1}{r^2}\\), but its potential goes as \\(\\dfrac{1}{r}\\). Writing \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}\\) throws away the last mark.",
        },
        {
          title: "\"Calculate\" read as a numerical",
          body: "When the paper says \"calculate the potential at distance r produced by +Q\" with no numbers, it wants the derivation: the force at r′, the work in a small step, the integral from infinity to r, and the result.",
        },
        {
          title: "Sign of the charge dropped",
          body: "Potential carries the sign of the charge. Near a negative charge V is negative; when adding the potentials of several charges, put each sign in before adding.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpep-dipole-angle",
      name: "Potential of an electric dipole at a point (r, θ)",
      intuition:
        "A dipole is a plus and a minus charge sitting close together. Far away their potentials nearly cancel, so what is left is small and falls faster than for one charge. Points nearer the plus end feel a little more of the plus charge, so the leftover potential depends on the direction as well as the distance.",
      definition:
        "**Derivation** (board answer, one step a line; diagram in words: charge \\(-q\\) at A and \\(+q\\) at B, 2a apart, centre O; point P at distance r from O, with OP at angle θ to the dipole moment \\(\\vec{p}\\), which points from \\(-q\\) to \\(+q\\)):\n" +
        "- Let \\(r_1\\) and \\(r_2\\) be the distances of P from \\(+q\\) and \\(-q\\). By superposition, \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q}{r_1} - \\dfrac{q}{r_2}\\right)\\).\n" +
        "- By geometry, \\(r_1^2 = r^2 + a^2 - 2ar\\cos\\theta\\) and \\(r_2^2 = r^2 + a^2 + 2ar\\cos\\theta\\).\n" +
        "- For \\(r \\gg a\\), keep terms of first order in \\(\\dfrac{a}{r}\\): \\(r_1^2 \\approx r^2\\left(1 - \\dfrac{2a\\cos\\theta}{r}\\right)\\), \\(r_2^2 \\approx r^2\\left(1 + \\dfrac{2a\\cos\\theta}{r}\\right)\\).\n" +
        "- By the binomial theorem, \\(\\dfrac{1}{r_1} \\approx \\dfrac{1}{r}\\left(1 + \\dfrac{a\\cos\\theta}{r}\\right)\\) and \\(\\dfrac{1}{r_2} \\approx \\dfrac{1}{r}\\left(1 - \\dfrac{a\\cos\\theta}{r}\\right)\\).\n" +
        "- So \\(V = \\dfrac{q}{4\\pi\\varepsilon_0}\\cdot\\dfrac{2a\\cos\\theta}{r^2} = \\dfrac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2}\\), with \\(p = q \\times 2a\\).\n" +
        "- **Special cases:** on the axis (θ = 0) \\(V = \\dfrac{p}{4\\pi\\varepsilon_0 r^2}\\); at θ = 180° the same size but negative; on the equatorial plane (θ = 90°) V = 0.\n" +
        "- The dipole potential falls as \\(\\dfrac{1}{r^2}\\), not \\(\\dfrac{1}{r}\\), and depends on θ.",
      formula: {
        label: "Potential of a short dipole",
        latex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{p\\cos\\theta}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{\\vec{p}\\cdot\\hat{r}}{r^2}\\quad (r \\gg a)",
        symbols: [
          { symbol: "\\(p\\)", meaning: "dipole moment, charge times separation 2a" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the dipole moment and the line from the centre to the point" },
          { symbol: "\\(r\\)", meaning: "distance from the centre of the dipole" },
        ],
      },
      authoredExample: {
        prompt: "Charges of \\(\\pm 2\\ \\mu\\)C are 1 cm apart. Find the potential at a point 0.3 m from the centre of this dipole, on a line making 60° with the dipole moment.",
        steps: [
          "Given: \\(p = 2 \\times 10^{-6} \\times 0.01 = 2 \\times 10^{-8}\\) C m, \\(r = 0.3\\) m, θ = 60°. Here r is much larger than a = 0.005 m, so the short-dipole formula applies.",
          "Formula: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}\\).",
          "Substitution: \\(V = \\dfrac{9 \\times 10^9 \\times 2 \\times 10^{-8} \\times 0.5}{0.09} = \\dfrac{90}{0.09} = 1000\\) V.",
        ],
        answer: "1000 V",
      },
      selfCheckExample: {
        prompt: "A short dipole has moment \\(5 \\times 10^{-9}\\) C m. Find the potential 0.5 m from its centre on its axis, and 0.5 m from its centre on its equatorial line.",
        steps: [
          "Axis: \\(V = \\dfrac{9 \\times 10^9 \\times 5 \\times 10^{-9}}{0.25} = \\dfrac{45}{0.25} = 180\\) V.",
          "Equatorial line: \\(\\cos 90^\\circ = 0\\), so V = 0.",
        ],
        answer: "180 V on the axis; zero on the equatorial line",
      },
      practiceSet: [
        { prompt: "On the axis of a short dipole the distance from the centre is doubled. By what factor does the potential change?", answer: "It becomes one quarter (V varies as 1/r²)" },
        { prompt: "Is the potential of a dipole positive or negative at a point where θ = 120°?", answer: "Negative, because cos 120° is negative" },
        { prompt: "In which direction does the dipole moment point?", answer: "From the negative charge to the positive charge" },
      ],
      pyqExampleId: "7afa3f3e-5a84-4d09-9aa9-4ad406ebce85",
      traps: [
        {
          title: "Zero potential read as zero field",
          body: "On the equatorial line of a dipole V = 0, but the field there is NOT zero: it points opposite to \\(\\vec{p}\\). Do not write E = 0 there.",
        },
        {
          title: "The condition r much greater than a left out",
          body: "\\(V = \\dfrac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2}\\) is an approximation. State \\(r \\gg a\\) at the step where you drop the higher terms, or the derivation is incomplete.",
        },
        {
          title: "Unlabelled diagram",
          body: "The question says \"draw necessary diagram\", and the diagram carries marks. Mark \\(-q\\), \\(+q\\), the separation 2a, the centre O, the point P, the distances r, \\(r_1\\), \\(r_2\\) and the angle θ.",
        },
      ],
    },
  ],
};
