import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_ME_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Force on a Current-carrying Conductor",
  title: "Force on a Current in a Field: Fleming's Left-hand Rule",
  oneLineDefinition:
    "A current-carrying conductor in a magnetic field feels a force, largest when the current is at right angles to the field, whose direction Fleming's left-hand rule gives.",
  whyItMatters:
    "3 questions. Fleming's left-hand rule is in all three: written out in 2023, an MCQ on the force on a wire in a diagram in 2025, and an MCQ on what each finger shows in 2026. The 2023 question also asked for the definition of electromagnetic induction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsme-left-hand-force",
      name: "Fleming's left-hand rule",
      intuition:
        "A wire carrying a current has a field of its own. Hang it between the poles of a magnet and the two fields push on it, so the wire is shoved sideways. Turn the current round, or the magnet round, and the shove changes direction.",
      definition:
        "- A **current-carrying conductor** in a **magnetic field** feels a **force**. Ampere suggested that, just as a current pushes a magnet, the magnet must push the current with an equal and opposite force.\n" +
        "- The force **reverses** when the current is reversed or when the field is reversed.\n" +
        "- The force is **largest** when the current is **at right angles** to the field. The force is then at right angles to both.\n" +
        "- **Fleming's left-hand rule:** hold out the **left hand** with the thumb, the forefinger and the middle finger each at right angles to the other two. Point the **forefinger** in the direction of the **magnetic field** and the **middle finger** in the direction of the **current**. The **thumb** then gives the direction of the **force**, and so of the motion of the conductor.\n" +
        "- Devices that use a current in a magnetic field, such as the electric motor, depend on this force.",
      formula: {
        label: "Fleming's left-hand rule",
        latex: "\\text{Forefinger}: \\text{Field} \\quad \\text{Middle finger}: \\text{Current} \\quad \\text{Thumb}: \\text{Force}",
      },
      authoredExample: {
        prompt: "A straight wire lies flat on a table with its current flowing east. Near it, the magnet's field points north. Find the direction of the push on the wire.",
        steps: [
          "Hold the left hand with the three fingers at right angles.",
          "Forefinger to the north (field), middle finger to the east (current).",
          "The thumb now points straight up.",
        ],
        answer: "Vertically upwards",
      },
      selfCheckExample: {
        prompt: "A wire carries a current towards the south in a magnetic field pointing vertically downwards. Which way does the force act?",
        steps: [
          "Forefinger down (field), middle finger to the south (current).",
          "The thumb points towards the east.",
        ],
        answer: "Towards the east",
      },
      practiceSet: [
        { prompt: "In Fleming's left-hand rule, what does the forefinger show?", answer: "The direction of the magnetic field" },
        { prompt: "A wire in a field is pushed to the left. Which way is it pushed if both the current and the field are reversed?", answer: "Still to the left: reversing both reverses the force twice" },
        { prompt: "At what angle between the current and the field is the force on the wire largest?", answer: "At right angles (90°)" },
      ],
      pyqExampleId: "14c5d1bf-2a6a-4a7f-95f2-f488a9b684df",
      traps: [
        {
          title: "Using the right hand",
          body: "For the push on a wire sitting in a field, use the LEFT hand. Keep the right hand for finding the field that a current makes.",
        },
        {
          title: "Forefinger and middle finger swapped",
          body: "Forefinger is field, middle finger is current. Swap them and the thumb points the opposite way.",
        },
        {
          title: "Fingers not at right angles",
          body: "Write that the three fingers are stretched at right angles to one another. A rule written without it is incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsme-induced-current",
      name: "Electromagnetic induction (asked in 2023, not in the present book)",
      intuition:
        "A current can make a magnet move. The reverse is also true: move a magnet near a coil and a current flows in the coil, even with no cell in the circuit.",
      definition:
        "- The 2023 paper asked for this definition. The present NCERT book has dropped electromagnetic induction, so give it less time than the rest of the chapter.\n" +
        "- **Electromagnetic induction:** a current is produced in a coil when the magnetic field through the coil **changes**. The current is called an **induced current**.\n" +
        "- The field can be changed by moving a magnet towards or away from the coil, or by changing the current in a nearby coil.\n" +
        "- A **galvanometer** joined to the coil shows the current. Its needle moves one way when the magnet moves in and the other way when it moves out.\n" +
        "- If the magnet is held still, the field does not change and there is **no** induced current.",
      formula: {
        label: "Condition for an induced current",
        latex: "\\text{Changing magnetic field through a coil} \\rightarrow \\text{induced current}",
      },
      authoredExample: {
        prompt: "A bar magnet is pushed into a coil joined to a galvanometer, held still inside it, and then pulled out. What does the needle do at each stage?",
        steps: [
          "Pushing in changes the field through the coil, so the needle deflects, say to the right.",
          "Held still, the field does not change, so the needle comes back to zero.",
          "Pulling out changes the field the other way, so the needle deflects to the left.",
        ],
        answer: "Deflects one way, returns to zero, then deflects the other way",
      },
      practiceSet: [
        { prompt: "Which instrument detects the induced current in a coil?", answer: "A galvanometer" },
        { prompt: "Name one way, other than moving a magnet, to induce a current in a coil.", answer: "Change the current in a nearby coil" },
      ],
      pyqExampleId: "db05251c-44d8-4488-b338-75aabf30f0ee",
      traps: [
        {
          title: "A still magnet giving current",
          body: "A magnet resting inside a coil induces nothing. The field must be changing.",
        },
        {
          title: "Defining it without the change",
          body: "Write \"a changing magnetic field\". \"A magnetic field produces current\" leaves out the one condition that matters.",
        },
      ],
    },
  ],
};
