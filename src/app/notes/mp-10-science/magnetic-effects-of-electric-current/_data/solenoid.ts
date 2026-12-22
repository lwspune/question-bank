import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_SOLENOID_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Solenoid",
  title: "The Solenoid and the Electromagnet",
  oneLineDefinition:
    "A solenoid is a long coil of insulated copper wire; with a current it behaves like a bar magnet, its field inside is uniform, and a soft iron core inside it makes an electromagnet.",
  whyItMatters:
    "1 question, from 2026: a 2-mark answer asking what a solenoid is and one use of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsme-coil-magnet",
      name: "Solenoid, its field and its use",
      intuition:
        "Wind a wire round and round a pencil, slide the pencil out and pass a current. Each turn adds its field to the next, so the long coil acts like a bar magnet with a north end and a south end.",
      definition:
        "- **Solenoid:** a coil of **many circular turns** of **insulated copper wire** wound closely in the shape of a **cylinder**.\n" +
        "- With a current, its field pattern is like that of a **bar magnet**: one end acts as a **north pole** and the other as a **south pole**.\n" +
        "- **Inside** the solenoid the field lines are **parallel straight lines**, so the field is the **same at all points**: it is **uniform**.\n" +
        "- **Use:** a **soft iron** piece placed inside a current-carrying solenoid is magnetised. This is an **electromagnet**: a soft iron core wrapped with a coil of insulated copper wire.",
      formula: {
        label: "Making an electromagnet",
        latex: "\\text{solenoid} + \\text{current} + \\text{soft iron core} = \\text{electromagnet}",
      },
      authoredExample: {
        prompt: "Points P and Q are both inside a long current-carrying solenoid, P at the middle and Q nearer one end. Compare the field at P and Q, and give the reason.",
        steps: [
          "Inside a long solenoid the field lines are parallel straight lines.",
          "Parallel, evenly spaced lines mean the field has the same strength and direction everywhere inside.",
          "So the field at P equals the field at Q.",
        ],
        answer: "The same at P and Q, because the field inside is uniform",
      },
      practiceSet: [
        { prompt: "What is the shape of the field lines inside a current-carrying solenoid?", answer: "Parallel straight lines" },
        { prompt: "Which magnet does the field pattern of a solenoid look like?", answer: "A bar magnet" },
        { prompt: "How do the two ends of a current-carrying solenoid behave?", answer: "One end acts as a north pole and the other as a south pole" },
      ],
      pyqExampleId: "89bfeb7a-7ab0-4793-b809-fe591ab883fb",
      traps: [
        {
          title: "Bare wire in the coil",
          body: "The definition needs insulated copper wire wound closely in a cylinder. Leaving out \"insulated\" or \"many turns\" loses part of the mark.",
        },
        {
          title: "Field is zero inside",
          body: "The field inside a long solenoid is strong and uniform, not zero and not changing from point to point.",
        },
      ],
    },
  ],
};
