import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_COULOMB_NOTE: SubtopicNote = {
  subtopicName: "Coulomb's Law and Forces Between Multiple Charges",
  title: "Coulomb's Law and Forces Between Multiple Charges",
  oneLineDefinition:
    "The force between two point charges is k q₁q₂/r² along the line joining them, and with several charges the force or field at a point is the vector sum of what each charge gives on its own.",
  whyItMatters:
    "1 question, from 2024: a written numerical on the electric field at the midpoint of the line joining two charges of equal size and opposite sign. It needs the point-charge field from Coulomb's law and the superposition principle, both on this page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppef-superpose",
      name: "Coulomb's law and adding fields from two charges",
      intuition:
        "Each charge pushes or pulls on its own, as if the others were not there. So to find the total effect at a point, work out each charge's field separately, give each its direction, and then add them as arrows. At a point between two charges, the arrows either point the same way and add, or point opposite ways and subtract.",
      definition:
        "- **Coulomb's law:** the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, along the line joining them: \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}\\), with \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².\n" +
        "- Like charges repel, unlike charges attract.\n" +
        "- **Field of one point charge:** \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\), away from a positive charge, towards a negative one.\n" +
        "- **Superposition principle:** the force (or field) at a point due to several charges is the vector sum of the forces (or fields) due to each charge alone.\n" +
        "- **At a point between two charges:** unlike charges give fields in the SAME direction (towards the negative charge), so they add. Like charges give fields in OPPOSITE directions, so they subtract.",
      formula: {
        label: "Coulomb's law and superposition",
        latex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}, \\qquad \\vec{E} = \\vec{E}_1 + \\vec{E}_2",
        symbols: [
          { symbol: "\\(q_1, q_2\\)", meaning: "the point charges, in coulomb" },
          { symbol: "\\(r\\)", meaning: "distance from the charge, in metre" },
          { symbol: "\\(\\vec{E}_1, \\vec{E}_2\\)", meaning: "the field each charge gives on its own" },
        ],
      },
      authoredExample: {
        prompt: "Charges of \\(+4\\ \\mu\\)C and \\(+1\\ \\mu\\)C are placed 30 cm apart in air. Find the electric field at the midpoint of the line joining them.",
        steps: [
          "Given: each charge is 0.15 m from the midpoint; \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².",
          "Field of the \\(4\\ \\mu\\)C charge: \\(E_1 = \\dfrac{9 \\times 10^9 \\times 4 \\times 10^{-6}}{(0.15)^2} = 1.6 \\times 10^6\\) N/C, pointing away from it.",
          "Field of the \\(1\\ \\mu\\)C charge: \\(E_2 = \\dfrac{9 \\times 10^9 \\times 1 \\times 10^{-6}}{(0.15)^2} = 4 \\times 10^5\\) N/C, pointing away from it, so opposite to \\(E_1\\).",
          "Both charges are positive, so the fields subtract: \\(E = 1.6 \\times 10^6 - 0.4 \\times 10^6 = 1.2 \\times 10^6\\) N/C.",
          "Direction: along the larger field, from the \\(4\\ \\mu\\)C charge towards the \\(1\\ \\mu\\)C charge.",
        ],
        answer: "1.2 × 10⁶ N/C, towards the 1 μC charge",
      },
      selfCheckExample: {
        prompt: "Find the force between charges of \\(+3\\ \\mu\\)C and \\(-6\\ \\mu\\)C placed 0.6 m apart in air.",
        steps: [
          "\\(F = 9 \\times 10^9 \\times \\dfrac{3 \\times 10^{-6} \\times 6 \\times 10^{-6}}{(0.6)^2} = \\dfrac{0.162}{0.36}\\).",
          "\\(F = 0.45\\) N. The charges are unlike, so the force is attractive.",
        ],
        answer: "0.45 N, attractive",
      },
      practiceSet: [
        { prompt: "Two equal positive charges are placed some distance apart. What is the electric field at the midpoint of the line joining them?", answer: "Zero: the two fields are equal and opposite" },
        { prompt: "The force between two charges is 12 N. One charge is doubled and the distance between them is also doubled. Find the new force.", answer: "6 N" },
        { prompt: "State the superposition principle for electric forces.", answer: "The force on a charge due to several charges is the vector sum of the forces due to each charge acting alone" },
      ],
      pyqExampleId: "8eaed6c9-e609-4ec1-85e6-67c9fed47a08",
      traps: [
        {
          title: "Cancelling fields that actually add",
          body: "Between a positive and a negative charge both fields point towards the negative charge, so they ADD. Subtract only when the two charges have the same sign.",
        },
        {
          title: "Distance to the point, not between the charges",
          body: "In \\(E = \\dfrac{kq}{r^2}\\), r is the distance from each charge to the point. At the midpoint that is half the separation, and it must be in metres before you square it.",
        },
        {
          title: "Field given without a direction",
          body: "The field is a vector. A full answer ends with its size AND its direction, for example \"towards the negative charge\".",
        },
      ],
    },
  ],
};
