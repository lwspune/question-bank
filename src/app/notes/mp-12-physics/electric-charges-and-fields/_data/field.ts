import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field and Field Lines",
  title: "Coulomb's Law, Electric Field and Field Lines",
  oneLineDefinition:
    "Coulomb's law gives the force k q₁q₂/r² between two point charges; the electric field at a point is the force on a unit positive test charge, E = F/q₀ in N/C; fields from several charges add as vectors, and field lines show the field's direction and strength.",
  whyItMatters:
    "2 questions, both from 2024 and both written: the electric field at the midpoint of the line joining two equal and opposite charges (a numerical), and two characteristics of electric field lines.",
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
    {
      kind: "reference" as const,
      slug: "mppef-lines",
      name: "The electric field and the properties of field lines",
      intuition:
        "A charge changes the space round it, so that another charge placed there feels a force. The field is that force for each coulomb of positive charge. Field lines are a map of it: follow a line and you follow the direction a small positive charge would be pushed; where the lines bunch up, the push is strong.",
      definition:
        "- **Electric field:** the force on a unit positive test charge placed at the point, \\(\\vec{E} = \\dfrac{\\vec{F}}{q_0}\\). Unit N/C. It is a vector.\n" +
        "- **Field line:** a curve drawn so that the tangent at any point gives the direction of the field at that point.\n" +
        "- Lines start on positive charges and end on negative charges. With a single charge they may start or end at infinity.\n" +
        "- In a region with no charge, they are continuous curves without breaks.\n" +
        "- Two field lines never cross: at a crossing the field would have two directions at one point, which is impossible.\n" +
        "- Electrostatic field lines do not form closed loops.\n" +
        "- Lines are close together where the field is strong and spread out where it is weak.",
      table: {
        columns: ["Property of field lines", "Reason or meaning"],
        rows: [
          { cells: ["They start on positive charges and end on negative charges", "The field points away from a positive charge and towards a negative one"], noteAmber: "Board 2024 asked for two characteristics of field lines.", pyqExampleId: "c4a666b7-92c6-4f35-a37a-883d587554c2" },
          { cells: ["Two lines never cross each other", "At a crossing the field would have two directions at one point"] },
          { cells: ["They do not form closed loops", "The electrostatic field is conservative"] },
          { cells: ["They are crowded where the field is strong", "The number of lines through a unit area shows the field's strength"] },
          { cells: ["The tangent at any point gives the field's direction", "That is how a field line is drawn"] },
          { cells: ["They are continuous curves where there is no charge", "The field changes smoothly in charge-free space"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can two electric field lines never cross?", answer: "At the crossing the field would have two directions at one point, which is impossible" },
        { prompt: "What does it mean when field lines are drawn close together?", answer: "The field there is strong" },
        { prompt: "Do electrostatic field lines form closed loops?", answer: "No" },
        { prompt: "A test charge of \\(5 \\times 10^{-6}\\) C feels a force of 0.02 N. Find the electric field at that point.", answer: "4000 N/C" },
      ],
      pyqExampleId: "c4a666b7-92c6-4f35-a37a-883d587554c2",
      traps: [
        {
          title: "Characteristic without its reason",
          body: "\"Field lines never cross\" earns more when it carries its reason: the field cannot have two directions at one point. Write the reason in the same line.",
        },
        {
          title: "Closed loops belong to magnetic lines",
          body: "Magnetic field lines form closed loops; ELECTROSTATIC field lines do not. They begin on a positive charge and end on a negative one.",
        },
      ],
    },
  ],
};
