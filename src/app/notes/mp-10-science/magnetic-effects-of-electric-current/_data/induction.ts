import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_INDUCTION_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Induction",
  title: "Electromagnetic Induction",
  oneLineDefinition:
    "When the magnetic field linked with a closed coil changes, a current flows in the coil; this is electromagnetic induction, and the current is called the induced current.",
  whyItMatters:
    "1 question, from 2023: a written answer asking you to define electromagnetic induction. The present NCERT book has dropped this section, so learn the definition well and keep the rest short.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsme-changing-field",
      name: "Defining electromagnetic induction",
      intuition:
        "A current makes a magnetic field. The reverse also works, but only while the field is changing. A magnet sitting still in a coil gives nothing; move it, or change the current in a coil next to it, and a current flows.",
      definition:
        "- **Electromagnetic induction:** producing a current in a coil by **changing the magnetic field** linked with it. The current produced is the **induced current**.\n" +
        "- The field can be changed by **moving a magnet** towards or away from the coil, by **moving the coil** near a magnet, or by **changing the current** in a nearby coil.\n" +
        "- A current flows **only while the field is changing**. When nothing changes, there is no current.\n" +
        "- Moving the magnet the **other way** sends the current the other way.\n" +
        "- It was discovered by **Michael Faraday**. A galvanometer is used to detect the induced current.\n" +
        "- The 2023 paper asked for the definition. The present NCERT book has dropped this section, so give it less time than the rest of the chapter.",
      formula: {
        label: "Condition for an induced current",
        latex: "\\text{change in magnetic field linked with a closed coil} \\Rightarrow \\text{induced current}",
      },
      authoredExample: {
        prompt: "Two coils are wound on the same iron rod. Coil 1 is joined to a battery and a key; coil 2 is joined to a galvanometer. What does the galvanometer show when the key is closed, while it stays closed, and when it is opened?",
        steps: [
          "Closing the key makes the current in coil 1 rise from zero, so the field through coil 2 changes: the needle gives a kick.",
          "While the key stays closed, the current is steady and the field does not change: the needle reads zero.",
          "Opening the key makes the current fall to zero, so the field changes the other way: the needle kicks in the opposite direction.",
        ],
        answer: "A kick, then zero, then a kick the opposite way",
      },
      practiceSet: [
        { prompt: "Who discovered electromagnetic induction?", answer: "Michael Faraday" },
        { prompt: "What is the current produced by electromagnetic induction called?", answer: "The induced current" },
        { prompt: "Which instrument is used to detect an induced current?", answer: "A galvanometer" },
      ],
      pyqExampleId: "f507499b-c3a2-4012-a5d0-6fb0448a2b4f",
      traps: [
        {
          title: "Leaving out \"changing\"",
          body: "A definition that says \"a magnetic field produces a current\" is wrong. Only a changing field linked with the coil induces a current.",
        },
        {
          title: "Steady current, steady reading",
          body: "A steady current in the first coil gives no current in the second. The needle moves only at the moments the current is switched on or off.",
        },
      ],
    },
  ],
};
