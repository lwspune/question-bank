import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Force on a Current-carrying Conductor",
  title: "Force on a Conductor: Fleming's Left-Hand Rule",
  oneLineDefinition:
    "A current-carrying conductor in a magnetic field feels a force; it is largest when the current is at right angles to the field, and Fleming's left-hand rule gives its direction.",
  whyItMatters:
    "2 questions, both written: the 2024 paper asked for Fleming's left-hand rule with a diagram, and the 2026 paper asked for the rule and one use of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsme-three-fingers",
      name: "Fleming's left-hand rule",
      intuition:
        "A wire makes its own field when a current flows. Put that wire between the poles of a magnet and the two fields push on each other, so the wire jumps sideways. Reverse the current, or turn the magnet round, and it jumps the other way.",
      definition:
        "- A **current-carrying conductor** placed in a **magnetic field** feels a **force** (Ampere's idea, seen when a rod between the poles of a horseshoe magnet moves).\n" +
        "- The force **reverses** when the **current** is reversed, or when the **field** is reversed.\n" +
        "- The force is **largest** when the current is **at right angles** to the field. It is then **perpendicular to both** the current and the field.\n" +
        "- **Fleming's left-hand rule:** stretch the **thumb**, **forefinger** and **middle finger** of the **left hand** so that they are at right angles to one another. If the **forefinger** points along the **field** and the **middle finger** along the **current**, the **thumb** points along the **force** (the motion) on the conductor.\n" +
        "- **Diagram to draw:** the left hand with the three fingers at right angles, labelled Field (forefinger), Current (middle finger) and Force or Motion (thumb).\n" +
        "- **Use:** it gives the direction of the force, and so of the turning, in devices that use a current in a magnetic field, such as the **electric motor**.",
      formula: {
        label: "Left-hand rule",
        latex: "\\text{Forefinger} \\rightarrow \\text{Field}, \\quad \\text{Middle finger} \\rightarrow \\text{Current}, \\quad \\text{Thumb} \\rightarrow \\text{Force}",
      },
      authoredExample: {
        prompt: "A horizontal wire carries a current towards the north. The magnetic field round it points vertically upwards. In which direction is the force on the wire?",
        steps: [
          "Point the forefinger of the left hand upwards, along the field.",
          "Turn the hand so the middle finger points north, along the current.",
          "The thumb now points towards the east.",
          "The current is at right angles to the field, so this force is the largest it can be.",
        ],
        answer: "Towards the east",
      },
      practiceSet: [
        { prompt: "In Fleming's left-hand rule, which finger shows the direction of the current?", answer: "The middle finger" },
        { prompt: "When is the force on a current-carrying wire in a magnetic field the largest?", answer: "When the current is at right angles to the field" },
        { prompt: "A wire is pushed upwards in a magnetic field. Which way is it pushed if only the current is reversed?", answer: "Downwards" },
      ],
      pyqExampleId: "19d4eea5-0284-408b-ab8a-9ae6263c42cf",
      traps: [
        {
          title: "Fingers mixed up",
          body: "Learn it as Field, Current, Motion: forefinger, middle finger, thumb. Swapping the forefinger and middle finger gives the force in the opposite direction.",
        },
        {
          title: "Right hand for the force",
          body: "The force on a current in a field uses the left hand. The right-hand thumb rule gives the field round a wire, not this force.",
        },
        {
          title: "No diagram, or fingers not at right angles",
          body: "The diagram carries marks. Draw the three fingers clearly at right angles and label each one with what it shows.",
        },
      ],
    },
  ],
};
