import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field and Field Lines",
  title: "Electric Field and Field Lines",
  oneLineDefinition:
    "The electric field at a point is the force on a unit positive test charge there, E = F/q₀ in N/C; field lines are curves whose tangent gives the field's direction and whose crowding shows its strength.",
  whyItMatters:
    "1 question, from 2024: write two characteristics of electric field lines, a written answer. Any two properties from the table on this page, each with its reason, earn the marks.",
  concepts: [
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
