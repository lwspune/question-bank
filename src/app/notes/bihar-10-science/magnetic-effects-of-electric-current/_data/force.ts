import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_ME_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Force on a Current-carrying Conductor",
  title: "Force on a Current in a Field: Fleming's Left-hand Rule",
  oneLineDefinition:
    "A wire carrying a current in a magnetic field is pushed by a force; Fleming's left-hand rule gives its direction, with the forefinger along the field, the middle finger along the current and the thumb along the force.",
  whyItMatters:
    "2 questions, both MCQs on Fleming's left-hand rule: what the forefinger shows (2025) and what the middle finger shows (2026). Learn which finger stands for what, and the rule is three easy marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsme-left-hand",
      name: "Fleming's left-hand rule",
      intuition:
        "Hang a short aluminium rod between the poles of a horseshoe magnet and pass a current through it. The rod is thrown out of the gap. Swap the battery leads, or flip the magnet, and it is thrown inwards instead. The left-hand rule predicts the side before you switch on.",
      definition:
        "- A **current-carrying conductor** placed in a **magnetic field** feels a **force**. This was suggested by **Andre Marie Ampere**.\n" +
        "- The force is **largest** when the current is **at right angles to the field**, and **zero** when the current runs **along the field**.\n" +
        "- Reversing **either** the current **or** the field reverses the force.\n" +
        "- **Fleming's left-hand rule:** stretch the **thumb, forefinger and middle finger of the left hand** so that they are at right angles to one another.\n" +
        "- **Forefinger** points along the **magnetic field**.\n" +
        "- **Middle finger** points along the **current**.\n" +
        "- **Thumb** then points along the **force** (the motion) of the conductor.\n" +
        "- Devices that use this force: the **electric motor**, the **loudspeaker** and the **galvanometer**.",
      authoredExample: {
        prompt: "A vertical wire carries a current upwards. It is placed in a magnetic field that points from south to north. In which direction is the wire pushed?",
        steps: [
          "Rule: Fleming's left-hand rule.",
          "Point the forefinger of the left hand to the north (the field).",
          "Point the middle finger upwards (the current).",
          "The thumb, at right angles to both, now points to the west.",
        ],
        answer: "Towards the west",
      },
      selfCheckExample: {
        prompt: "A horizontal wire carries current towards the south, and the magnetic field round it points straight up. Which way is the force on the wire?",
        steps: [
          "Forefinger up (the field), middle finger to the south (the current).",
          "The thumb points to the west.",
        ],
        answer: "Towards the west",
      },
      practiceSet: [
        { prompt: "In Fleming's left-hand rule, what does the thumb show?", answer: "The direction of the force on (the motion of) the conductor" },
        { prompt: "When is the force on a current-carrying wire in a magnetic field zero?", answer: "When the current is along the direction of the field" },
        { prompt: "Name two devices that work on the force on a current in a magnetic field.", answer: "Any two of: electric motor, loudspeaker, galvanometer" },
      ],
      pyqExampleId: "518ff077-2090-4e0c-99ee-8e426f645121",
      traps: [
        {
          title: "Forefinger taken as the current",
          body: "Forefinger is the Field, Middle finger the current, thuMb the Motion (force). Saying the forefinger shows the current or the force is the usual slip.",
        },
        {
          title: "Right hand used for the force",
          body: "The force on a current in a field uses the LEFT hand (motors). The right-hand rule of Fleming is for the induced current (generators).",
        },
      ],
    },
  ],
};
