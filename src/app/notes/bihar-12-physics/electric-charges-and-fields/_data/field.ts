import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EF_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field and Field Lines",
  title: "Electric Field and Field Lines",
  oneLineDefinition:
    "The electric field at a point is the force on a unit positive test charge placed there, E = F/q₀, measured in N/C or V/m; field lines show its direction, starting on positive and ending on negative charges.",
  whyItMatters:
    "5 questions, two from 2022, two from 2024 and one from 2025. All are about the definition: the formula E = F/q (2022), its SI unit (2022), its dimensional formula (2024), a written definition with the unit (2024), and which quantity has the unit volt per metre (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpef-intensity",
      name: "Electric field intensity",
      intuition:
        "A charge changes the space around it, so that any other charge placed there feels a force. To describe that space without caring which charge we bring, we ask: what force would one coulomb of positive charge feel here? That force per coulomb is the field.",
      definition:
        "- **Definition:** the electric field intensity at a point is the force experienced by a unit positive test charge placed at that point: \\(\\vec{E} = \\dfrac{\\vec{F}}{q_0}\\).\n" +
        "- The test charge \\(q_0\\) is taken very small, so it does not disturb the charges that make the field.\n" +
        "- E is a **vector**, along the force on a positive charge. A negative charge feels a force opposite to E.\n" +
        "- **Force on a charge in a field:** \\(\\vec{F} = q\\vec{E}\\).\n" +
        "- **Field of a point charge:** \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\), pointing away from a positive charge and towards a negative one.\n" +
        "- **Field lines:** start on positive charges and end on negative ones, never cross (the field has one direction at a point), and are crowded where the field is strong.",
      formula: {
        label: "Electric field",
        latex: "\\vec{E} = \\frac{\\vec{F}}{q_0}, \\qquad E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}",
      },
      authoredExample: {
        prompt: "A charge of \\(2 \\times 10^{-6}\\) C placed at a point feels a force of 0.06 N. Find the electric field there. What force would a charge of \\(-5 \\times 10^{-6}\\) C feel at the same point?",
        steps: [
          "\\(E = \\dfrac{F}{q_0} = \\dfrac{0.06}{2 \\times 10^{-6}} = 3 \\times 10^4\\) N/C.",
          "\\(F = qE = 5 \\times 10^{-6} \\times 3 \\times 10^4 = 0.15\\) N, opposite to the field because the charge is negative.",
        ],
        answer: "3 × 10⁴ N/C; 0.15 N opposite to E",
      },
      selfCheckExample: {
        prompt: "Find the electric field 3 m from a point charge of \\(1 \\times 10^{-6}\\) C in air.",
        steps: ["\\(E = 9 \\times 10^9 \\times \\dfrac{1 \\times 10^{-6}}{3^2} = 1000\\) N/C, away from the charge."],
        answer: "1000 N/C",
      },
      practiceSet: [
        { prompt: "Why must the test charge be very small?", answer: "So that it does not disturb the charges producing the field" },
        { prompt: "Why do two field lines never cross?", answer: "At a crossing the field would have two directions at one point, which is impossible" },
        { prompt: "In which direction does an electron move when released in an electric field?", answer: "Opposite to the field" },
      ],
      pyqExampleId: "93fcfd74-d099-4df1-8d5a-8df9edebc715",
      traps: [
        {
          title: "E = Fq or E = q/F",
          body: "The field is force DIVIDED by charge, E = F/q. The MCQ offers Fq, q/F and Fq/2 beside it.",
        },
        {
          title: "Definition without \"unit positive\"",
          body: "A full-marks definition says the force on a UNIT POSITIVE test charge. Leaving out \"positive\" leaves the direction undefined.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpef-field-units",
      name: "Units and dimensions of the electric field",
      intuition:
        "The field can be measured two ways: as force per charge, or as potential difference per metre. Both give the same quantity, so N/C and V/m are the same unit.",
      definition:
        "- **From E = F/q:** unit N C⁻¹.\n" +
        "- **From E = V/d:** unit V m⁻¹. Since 1 V = 1 J C⁻¹ = 1 N m C⁻¹, a V m⁻¹ is exactly a N C⁻¹.\n" +
        "- **Dimensions:** \\(E = \\dfrac{[\\text{MLT}^{-2}]}{[\\text{AT}]} = [\\text{MLT}^{-3}\\text{A}^{-1}]\\).",
      table: {
        columns: ["Quantity", "SI unit", "Other form"],
        rows: [
          { cells: ["Electric field E", "N C⁻¹", "V m⁻¹"], noteAmber: "Board 2025 asked which quantity has the unit volt per metre: the electric field.", pyqExampleId: "000d95d2-4c6b-4ddf-8eda-41a48f207bbe" },
          { cells: ["Electric potential V", "volt (V)", "J C⁻¹"] },
          { cells: ["Electric flux φ", "N m² C⁻¹", "V m"] },
          { cells: ["Capacitance C", "farad (F)", "C V⁻¹"] },
          { cells: ["Dimensions of E", "[MLT⁻³A⁻¹]", "force [MLT⁻²] over charge [AT]"] },
        ],
      },
      practiceSet: [
        { prompt: "Show that N/C and V/m are the same unit.", answer: "V/m = (J/C)/m = (N m/C)/m = N/C" },
        { prompt: "What are the dimensions of charge?", answer: "[AT]" },
      ],
      pyqExampleId: "8f588714-be5e-4db3-a7a9-ed35352ff174",
      traps: [
        {
          title: "T⁻² instead of T⁻³",
          body: "Force carries T⁻², and dividing by charge [AT] takes away one more T: the field has T⁻³. The option with T⁻² is the force's power.",
        },
        {
          title: "V m read as the field's unit",
          body: "Volt-metre (V m) is the unit of electric FLUX. The field is volt PER metre (V m⁻¹).",
        },
      ],
    },
  ],
};
