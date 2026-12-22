import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EP_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Electrostatic Potential due to Charges and Dipoles",
  title: "Potential of a Point Charge, a System of Charges and a Dipole",
  oneLineDefinition:
    "Potential at a point is the work done per unit positive charge in bringing it from infinity; a point charge gives V = Q/(4πε₀r), the potentials of many charges add as plain numbers, and a dipole gives zero on its equatorial plane.",
  whyItMatters:
    "4 questions, one from each of the four papers: a 5-mark derivation of the potential of a point charge (2025), two numericals on where the potential of two unlike charges is zero (a 2-mark one in 2024, a 5-mark Part E problem in 2026 Exam 1) and a one-mark MCQ on the field and potential on a dipole's equatorial plane (2026 Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapep-point-charge",
      name: "Electric potential and its value near a point charge",
      intuition:
        "Pushing a small positive charge in towards a large positive charge is like pushing a cart up a ramp: the closer you get, the harder the push. The potential at a spot is the total push per coulomb it took to bring the charge there from very far away. It is only a number with a sign, never an arrow.",
      definition:
        "- **Definition:** the electrostatic potential at a point is the work done by an external force in bringing a unit positive test charge, without acceleration, from infinity to that point. \\(V = \\dfrac{W}{q}\\); unit volt, 1 V = 1 J C⁻¹. Potential is a scalar.\n" +
        "- **Reference:** the potential at infinity is taken as zero.\n" +
        "**Derivation for a point charge Q at the origin O** (one step a line):\n" +
        "- Bring the unit positive charge along the radial line from infinity to P, at distance r. At an in-between point P′, at distance r′, the repulsive force on it is \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r'^2}\\), away from O.\n" +
        "- The external force balances it, so in a small step \\(\\Delta r'\\) the work done is \\(\\Delta W = -\\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}\\Delta r'\\). The minus sign appears because \\(\\Delta r'\\) is negative on the way in, so \\(\\Delta W\\) is positive.\n" +
        "- Add up all the steps from \\(r' = \\infty\\) to \\(r' = r\\): \\(W = -\\displaystyle\\int_\\infty^r \\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}\\,dr' = \\dfrac{Q}{4\\pi\\varepsilon_0}\\left[\\dfrac{1}{r'}\\right]_\\infty^r = \\dfrac{Q}{4\\pi\\varepsilon_0 r}\\).\n" +
        "- Hence \\(V(r) = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}\\). The result holds for a negative Q too, which gives a negative potential.",
      formula: {
        label: "Potential near a point charge",
        latex: "V = \\frac{W}{q}, \\qquad V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}",
        symbols: [
          { symbol: "\\(Q\\)", meaning: "the charge producing the potential, with its sign" },
          { symbol: "\\(r\\)", meaning: "distance from the charge to the point" },
          { symbol: "\\(\\frac{1}{4\\pi\\varepsilon_0}\\)", meaning: "9 × 10⁹ N m² C⁻² in vacuum" },
        ],
      },
      authoredExample: {
        prompt: "Find the potential at a point 0.45 m from a charge of \\(+5 \\times 10^{-9}\\) C in vacuum. How much work does an external agent do in bringing a charge of \\(-2\\ \\mu\\)C from infinity to that point?",
        steps: [
          "Given: \\(Q = 5 \\times 10^{-9}\\) C, \\(r = 0.45\\) m, test charge \\(q = -2 \\times 10^{-6}\\) C.",
          "Formula: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}\\), and \\(W = qV\\).",
          "Substitution: \\(V = \\dfrac{9 \\times 10^9 \\times 5 \\times 10^{-9}}{0.45} = \\dfrac{45}{0.45} = 100\\) V.",
          "Work: \\(W = (-2 \\times 10^{-6}) \\times 100 = -2 \\times 10^{-4}\\) J. The charges attract, so the agent has to hold the negative charge back as it comes in.",
        ],
        answer: "V = 100 V; W = −2 × 10⁻⁴ J",
      },
      selfCheckExample: {
        prompt: "The potential 3 cm from a point charge is 1200 V. Find the charge.",
        steps: ["\\(Q = 4\\pi\\varepsilon_0 rV = \\dfrac{0.03 \\times 1200}{9 \\times 10^9} = \\dfrac{36}{9 \\times 10^9} = 4 \\times 10^{-9}\\) C."],
        answer: "4 × 10⁻⁹ C (4 nC)",
      },
      practiceSet: [
        { prompt: "The potential at distance r from a point charge is 90 V. What is it at distance 3r?", answer: "30 V, since V varies as 1/r" },
        { prompt: "Is the potential near an isolated negative charge positive or negative?", answer: "Negative, because V = Q/(4πε₀r) carries the sign of Q" },
        { prompt: "Write one volt in terms of joule and coulomb.", answer: "1 V = 1 J C⁻¹" },
      ],
      pyqExampleId: "3039b87c-b47b-4c05-8847-5d13f0a8781e",
      traps: [
        {
          title: "r squared in the potential",
          body: "The field of a point charge goes as \\(\\dfrac{1}{r^2}\\); the potential goes as \\(\\dfrac{1}{r}\\). A derivation that ends with \\(r^2\\) in the denominator loses its last mark.",
        },
        {
          title: "Derivation with no limits or no reason for the sign",
          body: "Write the integral from \\(\\infty\\) to \\(r\\) and say that the external force is equal and opposite to the repulsion. A 5-mark answer that jumps from the definition to the final formula keeps only the definition marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapep-zero-point",
      name: "Potential of two charges and the point where it is zero",
      intuition:
        "Each charge adds its own potential, plus for a positive charge and minus for a negative one. Between a positive and a negative charge the two contributions fight, so somewhere they cancel. That spot sits closer to the smaller charge, because a small charge needs a short distance to match a big one.",
      definition:
        "- **Superposition:** for charges \\(q_1, q_2, \\dots\\) at distances \\(r_1, r_2, \\dots\\), \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1}{r_1} + \\dfrac{q_2}{r_2} + \\dots\\right)\\). Add with signs; no directions are needed.\n" +
        "- **Zero potential for two unlike charges:** set \\(\\dfrac{q_1}{r_1} = \\dfrac{|q_2|}{r_2}\\).\n" +
        "- **Between the charges:** let the point be x from \\(q_1\\), so \\(r_2 = d - x\\).\n" +
        "- **Outside, beyond the smaller charge:** \\(r_2 = x - d\\). There is always a second zero here when the charges are unequal.\n" +
        "- **Beyond the larger charge** there is none: the larger charge is always the nearer one.\n" +
        "- **Two like charges** give no zero of potential anywhere on the line (both terms have the same sign).\n" +
        "- Zero potential does not mean zero field: the field at such a point is usually not zero.",
      formula: {
        label: "Potential of several charges",
        latex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\sum_i \\frac{q_i}{r_i}, \\qquad V = 0 \\text{ where } \\frac{q_1}{r_1} = \\frac{|q_2|}{r_2}",
      },
      authoredExample: {
        prompt: "Charges of \\(+6\\) nC and \\(-2\\) nC are 12 cm apart in air. Find the points on the line through them where the potential is zero.",
        steps: [
          "Given: \\(q_1 = +6\\) nC at the origin, \\(q_2 = -2\\) nC at 12 cm. Let the point be x cm from \\(q_1\\).",
          "Condition: \\(\\dfrac{6}{r_1} = \\dfrac{2}{r_2}\\) (the factor \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\) and the unit nC cancel).",
          "Between the charges: \\(\\dfrac{6}{x} = \\dfrac{2}{12 - x}\\), so \\(72 - 6x = 2x\\) and \\(x = 9\\) cm.",
          "Beyond the \\(-2\\) nC charge: \\(\\dfrac{6}{x} = \\dfrac{2}{x - 12}\\), so \\(6x - 72 = 2x\\) and \\(x = 18\\) cm.",
          "Answer: 9 cm and 18 cm from the \\(+6\\) nC charge, both on the side of the negative charge (3 cm and 6 cm from it).",
        ],
        answer: "9 cm and 18 cm from the +6 nC charge",
      },
      selfCheckExample: {
        prompt: "A point P is 4 cm from a charge of \\(+8\\) nC and 6 cm from a second charge q. The potential at P is zero. Find q.",
        steps: ["\\(\\dfrac{8}{4} + \\dfrac{q}{6} = 0\\), so \\(q = -12\\) nC."],
        answer: "−12 nC",
      },
      practiceSet: [
        { prompt: "Charges of \\(+3\\ \\mu\\)C and \\(-3\\ \\mu\\)C are 10 cm apart. Where between them is the potential zero?", answer: "At the midpoint, 5 cm from each" },
        { prompt: "Charges \\(+q\\) and \\(+2q\\) lie on a line. Is there a point on that line where the potential is zero?", answer: "No. Both potentials are positive, so they can never cancel." },
      ],
      pyqExampleId: "0c0b39c9-d592-4408-b2cc-8e9c94368b19",
      traps: [
        {
          title: "Only the point between the charges",
          body: "When the question says \"along the line\", give BOTH zeros: one between the charges and one outside, beyond the smaller charge. Stopping at the first answer loses half the marks of a Part E problem.",
        },
        {
          title: "Sign of the negative charge dropped",
          body: "Writing \\(\\dfrac{q_1}{r_1} + \\dfrac{q_2}{r_2} = 0\\) with both charges positive has no solution. Keep the minus sign of the negative charge, or equate the two sizes as \\(\\dfrac{q_1}{r_1} = \\dfrac{|q_2|}{r_2}\\).",
        },
        {
          title: "Distance measured from the wrong charge",
          body: "State which charge x is measured from, and convert the final answer for the other charge if asked. An answer of \"9 cm\" without saying from which charge is incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapep-dipole",
      name: "Potential of an electric dipole",
      intuition:
        "A dipole is a plus and a minus charge held close together. Close to the plus end the plus charge wins and the potential is positive; close to the minus end it is negative. Halfway between, on the plane that cuts the dipole in two, every point is the same distance from both charges, so the potential is exactly zero there.",
      definition:
        "- A dipole is charges \\(q\\) and \\(-q\\) a small distance 2a apart; its dipole moment \\(p = q \\times 2a\\) points from \\(-q\\) to \\(q\\).\n" +
        "- At distance r from the centre, at angle θ to \\(\\vec{p}\\), for \\(r \\gg a\\): \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}\\).\n" +
        "- **On the axis** (θ = 0° or 180°): \\(V = \\pm\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p}{r^2}\\).\n" +
        "- **On the equatorial plane** (θ = 90°): V = 0, but the field is NOT zero: it points opposite to \\(\\vec{p}\\).\n" +
        "- A dipole's potential falls as \\(\\dfrac{1}{r^2}\\), faster than a single charge's \\(\\dfrac{1}{r}\\), and it depends on the direction as well as the distance.",
      formula: {
        label: "Potential of a short dipole",
        latex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}",
        symbols: [
          { symbol: "\\(p\\)", meaning: "dipole moment, charge times separation" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the dipole moment and the line to the point" },
          { symbol: "\\(r\\)", meaning: "distance of the point from the centre of the dipole" },
        ],
      },
      authoredExample: {
        prompt: "A short dipole has moment \\(8 \\times 10^{-10}\\) C m. Find the potential at a point 0.2 m from its centre (a) on its axis, on the side of the positive charge, and (b) on a line at 60° to the axis.",
        steps: [
          "Given: \\(p = 8 \\times 10^{-10}\\) C m, \\(r = 0.2\\) m.",
          "Formula: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}\\).",
          "(a) θ = 0°: \\(V = \\dfrac{9 \\times 10^9 \\times 8 \\times 10^{-10}}{0.04} = \\dfrac{7.2}{0.04} = 180\\) V.",
          "(b) θ = 60°, cos 60° = 0.5: \\(V = 180 \\times 0.5 = 90\\) V.",
        ],
        answer: "(a) 180 V; (b) 90 V",
      },
      selfCheckExample: {
        prompt: "The potential at a point on the axis of a short dipole is 400 V. What is it at a point on the axis twice as far from the centre?",
        steps: ["V varies as \\(\\dfrac{1}{r^2}\\), so doubling r divides V by 4: \\(\\dfrac{400}{4} = 100\\) V."],
        answer: "100 V",
      },
      practiceSet: [
        { prompt: "A short dipole of moment \\(3 \\times 10^{-9}\\) C m lies along the x-axis. Find the potential 0.3 m from its centre on the axis.", answer: "\\(\\dfrac{9 \\times 10^9 \\times 3 \\times 10^{-9}}{0.09} = 300\\) V" },
        { prompt: "How does the potential of a dipole depend on distance far from it?", answer: "As 1/r², compared with 1/r for a single charge" },
      ],
      pyqExampleId: "5eb45d2b-e729-4376-8a74-6f18822cabe2",
      traps: [
        {
          title: "Zero potential read as zero field",
          body: "On the equatorial plane the potentials of \\(+q\\) and \\(-q\\) cancel, but their fields do not: the field there is not zero. The MCQ option with both zero is the one a hurried student picks.",
        },
        {
          title: "Cos replaced by sin",
          body: "θ is measured from the dipole moment, so the axis has cos θ = 1 and the equatorial plane cos θ = 0. Using sin θ swaps the two answers.",
        },
      ],
    },
  ],
};
