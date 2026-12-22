import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_GENERATOR_NOTE: SubtopicNote = {
  subtopicName: "Electric Generator",
  title: "The Electric Generator",
  oneLineDefinition:
    "An electric generator turns mechanical energy into electrical energy by rotating a coil in a magnetic field; it works on electromagnetic induction.",
  whyItMatters:
    "1 question, from 2023: a short answer asking for the device that converts mechanical energy into electrical energy and the principle it works on. The present NCERT book has dropped the generator, so learn these two facts and move on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsme-generator-facts",
      name: "Generator: energy change, principle and rule",
      intuition:
        "At a power station, water or steam turns a huge coil inside a magnet. As the coil turns, the field through it keeps changing, so a current is induced. The work done in turning the coil comes out as electricity.",
      definition:
        "- **Electric generator:** converts **mechanical energy** into **electrical energy**.\n" +
        "- **Principle:** **electromagnetic induction**. A coil rotated in a magnetic field has a changing field through it, so a current is induced in it.\n" +
        "- **Fleming's right-hand rule** gives the direction of the induced current: forefinger along the **field**, thumb along the **motion** of the conductor, middle finger along the **induced current**.\n" +
        "- An **AC generator** gives a current that reverses direction again and again. In India the AC supply has a frequency of **50 Hz**.\n" +
        "- The 2023 paper asked the name and the principle. The present NCERT book has dropped this section, so these two facts are enough.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Energy change", "Mechanical energy into electrical energy"] },
          { cells: ["Principle", "Electromagnetic induction"] },
          { cells: ["Rule for the current direction", "Fleming's right-hand rule"] },
          { cells: ["Reverse device", "Electric motor (electrical into mechanical)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which rule gives the direction of the current induced in a generator coil?", answer: "Fleming's right-hand rule" },
        { prompt: "What is the frequency of the AC supply in Indian homes?", answer: "50 Hz" },
      ],
      pyqExampleId: "8030c7ed-61ce-4e5e-b809-ffb44479bd08",
      traps: [
        {
          title: "Principle given as the force on a current",
          body: "The force on a current in a field is the motor's principle. The generator works on electromagnetic induction.",
        },
        {
          title: "Left hand for the generator",
          body: "The generator uses Fleming's right-hand rule. The left-hand rule belongs to the motor.",
        },
      ],
    },
  ],
};
