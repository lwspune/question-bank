import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EF_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "Electric Dipole and Dipole in a Uniform Field",
  title: "Electric Dipole and Dipole in a Uniform Field",
  oneLineDefinition:
    "An electric dipole is a pair of charges +q and −q a distance 2a apart, with dipole moment p = q × 2a pointing from −q to +q; on its axis, far away, its field is 2p/(4πε₀r³), and in a uniform field it feels a torque pE sin θ but no net force.",
  whyItMatters:
    "4 questions, from 2023, 2025 and 2026. Three are Section A parts: the value of the axial field (2023), the definition of dipole moment (2025) and a blank on how the axial field falls with distance (2025). The written one is the derivation of the field on the axial line with its diagram (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpef-dipole-moment",
      name: "Dipole moment and the torque in a uniform field",
      intuition:
        "A dipole has no net charge, but its two charges sit at different places, so it still makes a field and still turns in one. How much it matters depends on both the size of the charges and the gap between them, so the dipole moment is their product. In a uniform field the two pushes are equal and opposite: they cannot move the dipole along, but they twist it.",
      definition:
        "- **Electric dipole:** charges \\(+q\\) and \\(-q\\) separated by a small distance \\(2a\\). Its total charge is zero.\n" +
        "- **Electric dipole moment:** a vector of size \\(p = q \\times 2a\\), directed along the axis from \\(-q\\) to \\(+q\\). SI unit C m.\n" +
        "- **Point dipole:** the limit \\(2a \\to 0\\), \\(q \\to \\infty\\) with \\(p = q \\times 2a\\) kept finite.\n" +
        "- **In a uniform field E:** the forces \\(+q\\vec{E}\\) and \\(-q\\vec{E}\\) cancel, so the net force is zero.\n" +
        "- The two forces act at different points, so they form a couple. **Torque:** \\(\\tau = qE \\times 2a\\sin\\theta = pE\\sin\\theta\\), and as a vector \\(\\vec{\\tau} = \\vec{p} \\times \\vec{E}\\).\n" +
        "- The torque turns the dipole to line up with E. It is zero when \\(\\vec{p}\\) is along \\(\\vec{E}\\) and largest, pE, at θ = 90°.",
      formula: {
        label: "Dipole moment and torque",
        latex: "p = q \\times 2a, \\qquad \\vec{\\tau} = \\vec{p} \\times \\vec{E},\\ \\ \\tau = pE\\sin\\theta",
        symbols: [
          { symbol: "\\(q\\)", meaning: "size of either charge, in coulomb" },
          { symbol: "\\(2a\\)", meaning: "distance between the two charges, in metre" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the dipole moment and the field" },
        ],
      },
      authoredExample: {
        prompt: "Charges of \\(+8\\) nC and \\(-8\\) nC are 3 mm apart. Find the dipole moment, and the torque on the dipole when it is held at right angles to a uniform field of \\(5 \\times 10^4\\) N/C.",
        steps: [
          "Given: \\(q = 8 \\times 10^{-9}\\) C, \\(2a = 3 \\times 10^{-3}\\) m, \\(E = 5 \\times 10^4\\) N/C, θ = 90°.",
          "Dipole moment: \\(p = q \\times 2a = 8 \\times 10^{-9} \\times 3 \\times 10^{-3} = 2.4 \\times 10^{-11}\\) C m, from \\(-q\\) to \\(+q\\).",
          "Torque: \\(\\tau = pE\\sin 90^\\circ = 2.4 \\times 10^{-11} \\times 5 \\times 10^4 \\times 1 = 1.2 \\times 10^{-6}\\) N m.",
        ],
        answer: "p = 2.4 × 10⁻¹¹ C m; τ = 1.2 × 10⁻⁶ N m",
      },
      selfCheckExample: {
        prompt: "A dipole of moment \\(4 \\times 10^{-9}\\) C m makes an angle of 30° with a uniform field of \\(1 \\times 10^4\\) N/C. Find the torque on it.",
        steps: ["\\(\\tau = pE\\sin 30^\\circ = 4 \\times 10^{-9} \\times 1 \\times 10^4 \\times 0.5 = 2 \\times 10^{-5}\\) N m."],
        answer: "2 × 10⁻⁵ N m",
      },
      practiceSet: [
        { prompt: "What is the net force on an electric dipole kept in a uniform electric field?", answer: "Zero" },
        { prompt: "At what angle between p and E is the torque on a dipole zero?", answer: "0°, when the dipole moment lies along the field" },
        { prompt: "Charges of \\(\\pm 2\\ \\mu\\)C are 1 cm apart. Find the dipole moment.", answer: "2 × 10⁻⁸ C m" },
      ],
      pyqExampleId: "03685fbc-ca2d-44de-a317-c166ca6f8589",
      traps: [
        {
          title: "Moment drawn from + to −",
          body: "The vector p is drawn starting at \\(-q\\) and ending at \\(+q\\), the reverse of the way field lines leave a dipole. A definition that leaves out this direction is incomplete.",
        },
        {
          title: "Half the separation used for p",
          body: "p is q times the FULL separation 2a. Using a alone gives half the dipole moment.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpef-axial-line",
      name: "Field of a dipole on its axial line",
      intuition:
        "Stand on the axis beyond the positive charge. The positive charge is nearer, so its outward field wins, but the negative charge, a little farther away, pulls the other way and nearly cancels it. What is left is small and shrinks very quickly as you walk away: as one over the distance cubed.",
      definition:
        "**Derivation** (draw the diagram first):\n" +
        "- Diagram: \\(-q\\) at A and \\(+q\\) at B, distance 2a apart, centre O. P is on the axis at distance r from O, on the side of \\(+q\\). Mark \\(\\hat{p}\\) from A to B.\n" +
        "- Field at P due to \\(+q\\) (distance \\(r - a\\)), along \\(\\hat{p}\\): \\(E_{+q} = \\dfrac{q}{4\\pi\\varepsilon_0 (r - a)^2}\\).\n" +
        "- Field at P due to \\(-q\\) (distance \\(r + a\\)), opposite to \\(\\hat{p}\\): \\(E_{-q} = \\dfrac{q}{4\\pi\\varepsilon_0 (r + a)^2}\\).\n" +
        "- They are opposite, so subtract: \\(E = \\dfrac{q}{4\\pi\\varepsilon_0}\\left[\\dfrac{1}{(r - a)^2} - \\dfrac{1}{(r + a)^2}\\right]\\).\n" +
        "- Common denominator: \\(E = \\dfrac{q}{4\\pi\\varepsilon_0}\\dfrac{(r + a)^2 - (r - a)^2}{(r^2 - a^2)^2} = \\dfrac{q}{4\\pi\\varepsilon_0}\\dfrac{4ar}{(r^2 - a^2)^2}\\).\n" +
        "- Put \\(p = q \\times 2a\\): \\(\\vec{E} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2\\vec{p}\\,r}{(r^2 - a^2)^2}\\), along \\(\\vec{p}\\).\n" +
        "- For a far point, \\(r \\gg a\\): \\(\\vec{E} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2\\vec{p}}{r^3}\\).\n" +
        "**For comparison, the equatorial plane** (\\(r \\gg a\\)): \\(\\vec{E} = -\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{\\vec{p}}{r^3}\\), half the axial size and opposite to \\(\\vec{p}\\).",
      formula: {
        label: "Short dipole on its axis",
        latex: "E_{axial} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2pr}{(r^2 - a^2)^2} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}\\ \\ (r \\gg a)",
        symbols: [
          { symbol: "\\(p\\)", meaning: "dipole moment, in C m" },
          { symbol: "\\(r\\)", meaning: "distance of the point from the centre of the dipole, in metre" },
          { symbol: "\\(a\\)", meaning: "half the distance between the charges" },
        ],
      },
      authoredExample: {
        prompt: "A short dipole has moment \\(3 \\times 10^{-9}\\) C m. Find the electric field at a point on its axis 30 cm from its centre, and at a point on its equatorial line at the same distance.",
        steps: [
          "Given: \\(p = 3 \\times 10^{-9}\\) C m, \\(r = 0.3\\) m, so \\(r^3 = 0.027\\) m³.",
          "Axial point: \\(E = 9 \\times 10^9 \\times \\dfrac{2 \\times 3 \\times 10^{-9}}{0.027} = \\dfrac{54}{0.027} = 2000\\) N/C, along \\(\\vec{p}\\).",
          "Equatorial point: \\(E = 9 \\times 10^9 \\times \\dfrac{3 \\times 10^{-9}}{0.027} = 1000\\) N/C, opposite to \\(\\vec{p}\\).",
        ],
        answer: "Axial 2000 N/C along p; equatorial 1000 N/C opposite to p",
      },
      selfCheckExample: {
        prompt: "The field at a far point on the axis of a short dipole, 10 cm from its centre, is 1600 N/C. Find the field at 20 cm on the axis.",
        steps: ["\\(E \\propto \\dfrac{1}{r^3}\\). Doubling r divides E by \\(2^3 = 8\\): \\(\\dfrac{1600}{8} = 200\\) N/C."],
        answer: "200 N/C",
      },
      practiceSet: [
        { prompt: "In which direction does the field at a point on the axial line of a dipole point?", answer: "Along the dipole moment, from \\(-q\\) towards \\(+q\\)" },
        { prompt: "How does the field of a short dipole on its equatorial line vary with distance r?", answer: "As \\(\\dfrac{1}{r^3}\\)" },
        { prompt: "For the same distance \\(r \\gg a\\), what is the ratio of the axial field to the equatorial field of a dipole?", answer: "2 : 1" },
      ],
      pyqExampleId: "7790befa-bfca-4287-be53-573507f5b5bd",
      traps: [
        {
          title: "Adding the two fields on the axis",
          body: "On the axis the fields of \\(+q\\) and \\(-q\\) point in opposite directions, so they subtract. Adding them gives the wrong bracket and no \\(4ar\\) on top.",
        },
        {
          title: "Dropping a² without saying why",
          body: "Write \"for \\(r \\gg a\\)\" before cancelling \\(a^2\\) against \\(r^2\\). The answer then ends with the direction of E, along \\(\\vec{p}\\), and the diagram carries marks of its own.",
        },
        {
          title: "Square in place of cube",
          body: "A single charge's field falls as \\(\\dfrac{1}{r^2}\\); a dipole's field falls as \\(\\dfrac{1}{r^3}\\), on the axis and on the equatorial line alike.",
        },
      ],
    },
  ],
};
