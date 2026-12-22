import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EP_EQUIPOTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Equipotential Surfaces",
  title: "Equipotential Surfaces and the Potential Gradient",
  oneLineDefinition:
    "An equipotential surface has one value of potential at every point, so no work is done moving a charge along it and the field crosses it at right angles; the field is the negative potential gradient, E = −dV/dx.",
  whyItMatters:
    "3 questions. Two are one-mark MCQs on the shape of the equipotential surfaces of a point charge (2025 and 2026 Exam 1, concentric spheres centred on the charge). The third is a 3-mark derivation of E = −dV/dx (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kapep-surfaces",
      name: "Properties and shapes of equipotential surfaces",
      intuition:
        "Think of the rings of a dartboard drawn round a charge: every point on one ring is the same distance from the centre, so it has the same potential. Sliding a charge round a ring costs nothing. The field lines are like spokes, always cutting the rings square on.",
      definition:
        "- **Equipotential surface:** a surface on which the potential has the same value at every point.\n" +
        "- **No work along it:** for two points A and B on it, \\(W = q(V_B - V_A) = 0\\).\n" +
        "- **Field normal to it:** a part of the field along the surface would need work to move a charge against it, which cannot happen on an equipotential. So \\(\\vec{E}\\) is at right angles to the surface at every point.\n" +
        "- **Direction:** the field points from a higher equipotential to a lower one.\n" +
        "- **Point charge:** V depends only on r, so the surfaces are concentric spheres centred at the charge.",
      table: {
        columns: ["Field or charge", "Shape of the equipotentials", "Why"],
        rows: [
          { cells: ["An isolated point charge", "Concentric spheres with the charge at their common centre", "Every point at one distance r has the same V = Q/(4πε₀r)"], noteAmber: "Board 2025 and 2026 both asked this shape as a one-mark MCQ." },
          { cells: ["A uniform field along the z-axis", "Parallel planes at right angles to the z-axis", "The surfaces must cut the field lines at right angles"] },
          { cells: ["A charged conductor in electrostatics", "The conductor's whole volume and surface", "The field inside is zero, so V does not change from point to point"] },
          { cells: ["Strong field compared with weak field", "Surfaces for equal steps of V lie closer together where the field is strong", "E = |δV|/δl, so a small δl means a large E"] },
        ],
      },
      practiceSet: [
        { prompt: "How much work is done in carrying a charge of 2 μC from one point to another on an equipotential surface at 50 V?", answer: "Zero, because the two points are at the same potential" },
        { prompt: "A uniform field points along the z-axis. What shape are its equipotential surfaces?", answer: "Planes at right angles to the z-axis" },
        { prompt: "Why can two different equipotential surfaces never cross each other?", answer: "At a crossing point the potential would have two values, which is impossible" },
      ],
      pyqExampleId: "3f30b4a3-9185-451d-bbf9-6b07f3bf33fd",
      traps: [
        {
          title: "Spheres not centred on the charge",
          body: "The MCQ sets \"spherical, but not centred on the charge\" beside the right answer. For an isolated point charge every sphere has the charge at its centre, because V depends on the distance from the charge alone.",
        },
        {
          title: "Planes or cylinders for a point charge",
          body: "Parallel planes belong to a uniform field, not to a point charge. A point charge has no preferred direction, so its equipotentials can only be spheres round it. Match the shape to the source before ticking.",
        },
        {
          title: "Field lines drawn along a surface",
          body: "In a sketch, every field line must meet every equipotential at right angles. A line running along a surface would mean work is done moving a charge on it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapep-gradient",
      name: "Relation between field and potential",
      intuition:
        "Potential is like height on a hill and the field is like the slope pointing downhill. Where the ground drops quickly over a short distance the slope is steep, so the field is strong. The field always points down the steepest way, towards lower potential.",
      definition:
        "**Derivation** (NCERT's way, one step a line):\n" +
        "- Take two close equipotential surfaces A and B with potentials V and V + dV, where dV is the change in the direction of \\(\\vec{E}\\). Let P lie on B, a perpendicular distance dl from A.\n" +
        "- Move a unit positive charge along this perpendicular from B to A, against the field. The work done is \\(|\\vec{E}|\\,dl\\).\n" +
        "- This work equals the potential difference: \\(|\\vec{E}|\\,dl = V_A - V_B = V - (V + dV) = -dV\\).\n" +
        "- So \\(|\\vec{E}| = -\\dfrac{dV}{dl}\\). Along the x-axis this is written \\(E = -\\dfrac{dV}{dx}\\).\n" +
        "**Two conclusions:**\n" +
        "- The field is in the direction in which the potential decreases most steeply.\n" +
        "- Its size is the fall of potential per unit distance, measured normal to the equipotential.\n" +
        "- In a uniform field, \\(E = \\dfrac{V}{d}\\), so the field can be given in V m⁻¹.",
      formula: {
        label: "Field as the negative potential gradient",
        latex: "E = -\\frac{dV}{dx}, \\qquad E = \\frac{V}{d}\\ \\text{(uniform field)}",
        symbols: [
          { symbol: "\\(dV\\)", meaning: "change in potential over the small distance" },
          { symbol: "\\(dx\\)", meaning: "small distance along the field line" },
        ],
      },
      authoredExample: {
        prompt: "The potential along the x-axis is \\(V = 5x^2 + 3\\) volt, with x in metre. Find the electric field at x = 2 m.",
        steps: [
          "Given: \\(V = 5x^2 + 3\\), x = 2 m.",
          "Formula: \\(E = -\\dfrac{dV}{dx}\\).",
          "Differentiate: \\(\\dfrac{dV}{dx} = 10x\\), so \\(E = -10x\\).",
          "At x = 2 m: \\(E = -20\\) V m⁻¹. The minus sign means the field points along \\(-x\\), the way V falls.",
        ],
        answer: "20 V/m, along the negative x direction",
      },
      selfCheckExample: {
        prompt: "In a uniform field, the equipotential surfaces at 30 V and 18 V are 4 mm apart. Find the field and its direction.",
        steps: ["\\(E = \\dfrac{30 - 18}{4 \\times 10^{-3}} = \\dfrac{12}{0.004} = 3000\\) V m⁻¹, pointing from the 30 V surface towards the 18 V surface."],
        answer: "3000 V/m, from 30 V towards 18 V",
      },
      practiceSet: [
        { prompt: "Along a field line in a uniform field the potential falls by 6 V over 2 cm. Find the field.", answer: "\\(E = \\dfrac{6}{0.02} = 300\\) V/m" },
        { prompt: "Does the electric field point towards higher or lower potential?", answer: "Towards lower potential, the way V falls fastest" },
      ],
      pyqExampleId: "17c882e2-5755-4879-b071-367fa0e59c66",
      traps: [
        {
          title: "Minus sign left out",
          body: "\\(E = -\\dfrac{dV}{dx}\\): the minus sign is the whole point, since it says the field points towards falling potential. A derivation that ends with \\(E = \\dfrac{dV}{dx}\\) loses the final mark.",
        },
        {
          title: "Set-up missing from the derivation",
          body: "Name the two close surfaces (or points) at V and V + dV and the small distance between them, and say which way the unit charge moves, against the field. A 3-mark answer that writes only the result keeps one mark.",
        },
      ],
    },
  ],
};
