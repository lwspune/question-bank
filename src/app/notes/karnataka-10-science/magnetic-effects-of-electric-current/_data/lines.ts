import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_ME_LINES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field and Field Lines",
  title: "Magnetic Field Lines and Their Properties",
  oneLineDefinition:
    "A magnetic field has both size and direction; field lines leave the north pole, enter the south pole, are crowded where the field is strong, and never cross one another.",
  whyItMatters:
    "1 question: in 2025 the paper asked you to justify why two magnetic field lines never intersect. The properties of field lines were also asked inside the 2024 thumb-rule answer and the 2025 solenoid answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsme-field-lines",
      name: "Properties of magnetic field lines",
      intuition:
        "Sprinkle iron filings round a bar magnet and tap the card. The filings settle into curved lines from end to end. Those lines are a picture of the field, and a compass placed on any line points along it.",
      definition:
        "- The space round a magnet where its force can be felt is its **magnetic field**. The field has both **size and direction**.\n" +
        "- The direction of the field at a point is the way the **north pole of a compass needle** moves there.\n" +
        "- Field lines can be drawn with a small compass, moving it step by step from the north pole to the south pole.\n" +
        "- For a \"justify\" answer, give the reason in terms of the compass needle, not just the fact.",
      table: {
        columns: ["Property", "What it means"],
        rows: [
          { cells: ["Lines leave the north pole and enter the south pole", "This is the direction outside the magnet"] },
          { cells: ["Inside the magnet they run from south to north", "So every field line is a closed curve"] },
          { cells: ["Lines are close together where the field is strong", "The closeness of the lines shows the relative strength of the field"] },
          {
            cells: ["No two lines cross", "At a crossing a compass needle would point two ways at once, which is impossible"],
            noteAmber: "Board 2025 asked you to justify this property.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Near which parts of a bar magnet are the field lines most crowded?", answer: "Near the poles, where the field is strongest" },
        { prompt: "How is the direction of a magnetic field at a point found?", answer: "It is the direction in which the north pole of a compass needle placed there moves" },
        { prompt: "Are magnetic field lines open or closed curves?", answer: "Closed curves: north to south outside, south to north inside" },
      ],
      pyqExampleId: "e352cd63-fadf-46e2-8c2c-b0f80a09c00d",
      traps: [
        {
          title: "Field lines said to stop at the south pole",
          body: "Outside the magnet the lines go from north to south, and inside they go back from south to north, so they never end.",
        },
        {
          title: "Fact written without the reason",
          body: "\"They do not cross\" restates the question. The mark is for the reason: one point would need two directions for the needle.",
        },
      ],
    },
  ],
};
