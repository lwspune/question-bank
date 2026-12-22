import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_ME_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Force on a Current-carrying Conductor",
  title: "The Force on a Current-carrying Conductor and Fleming's Left-hand Rule",
  oneLineDefinition:
    "A magnet pushes on a wire that carries a current through its field, hardest when the wire crosses the field squarely and not at all when it lies along the field; the left hand's three fingers tell which way.",
  whyItMatters:
    "2 questions. A 2025 MCQ asked the angle between the current and the field that gives a rod between the poles of a horseshoe magnet its largest displacement. In 2026 the paper asked you to state Fleming's left-hand rule, along with the potential difference between the live and neutral wires at home.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsme-force-angle",
      name: "When the force is largest, and how to reverse it",
      intuition:
        "A current makes its own field, and that field pushes on a magnet. By the same token the magnet pushes back on the wire. Hang a light rod between the poles of a horseshoe magnet, switch on, and the rod jumps sideways.",
      definition:
        "- A current-carrying conductor placed in a magnetic field **experiences a force**. Ampere suggested that, as the current exerts a force on a magnet, the magnet exerts an equal and opposite force on the conductor.\n" +
        "- The force is **at right angles** to both the current and the field.\n" +
        "- The displacement of the rod is **largest** when the current is **perpendicular** to the field. When the current runs **along** the field (parallel to it), there is **no force**.\n" +
        "- Reversing **either** the current **or** the field reverses the force. Reversing **both** leaves it unchanged.\n" +
        "- The electric motor, the generator, loudspeakers and microphones all use a current-carrying conductor in a magnetic field.",
      authoredExample: {
        prompt: "A rod between the poles of a horseshoe magnet moves to the left when a current is switched on. Which way does it move if (i) the current is reversed, (ii) both the current and the poles of the magnet are reversed?",
        steps: [
          "(i) Reversing only the current reverses the force: the rod moves to the right.",
          "(ii) Reversing the current reverses the force once; reversing the poles reverses it again.",
          "Two reversals cancel, so the rod moves to the left, as at first.",
        ],
        answer: "(i) To the right; (ii) to the left",
      },
      selfCheckExample: {
        prompt: "A straight wire is laid along the field lines between two magnet poles, and a current is passed through it. Does the wire move?",
        steps: [
          "The current is parallel to the field.",
          "A conductor along the field feels no force.",
        ],
        answer: "No, it does not move",
      },
      practiceSet: [
        { prompt: "What two things decide the direction of the force on a current-carrying conductor in a magnetic field?", answer: "The direction of the current and the direction of the field" },
        { prompt: "Name two devices that use a current-carrying conductor in a magnetic field.", answer: "The electric motor and the loudspeaker (also the generator and the microphone)" },
      ],
      pyqExampleId: "68b60d9e-d098-48e7-978a-b11541381fba",
      traps: [
        {
          title: "Force taken as largest along the field",
          body: "Along the field there is no force at all. The force is largest when the current crosses the field at right angles.",
        },
        {
          title: "Two reversals said to reverse the force",
          body: "Reversing the current and the field together cancels out. Only one reversal changes the direction of the force.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsme-fleming-left",
      name: "Fleming's left-hand rule",
      intuition:
        "Three directions are at right angles, like the edges of a box corner, and the left hand stretched out matches them. Field, current, force: forefinger, middle finger, thumb.",
      definition:
        "- **Fleming's left-hand rule:** stretch the **thumb, forefinger and middle finger** of the **left hand** so that they are mutually perpendicular.\n" +
        "- If the **forefinger** points in the direction of the **magnetic field** and the **middle finger** in the direction of the **current**, then the **thumb** points in the direction of **motion of (force on) the conductor**.\n" +
        "- Current is taken opposite to the motion of electrons, so for a moving electron beam point the middle finger the other way.",
      authoredExample: {
        prompt: "A wire carries current vertically upwards in a magnetic field that points horizontally towards the north. Find the direction of the force on the wire.",
        steps: [
          "Left hand: forefinger towards the north (field).",
          "Middle finger pointing up (current).",
          "The thumb, at right angles to both, then points towards the west.",
        ],
        answer: "Towards the west",
      },
      selfCheckExample: {
        prompt: "A beam of electrons moves towards the east in a magnetic field that points vertically downwards. Which way is the beam pushed?",
        steps: [
          "Electrons move east, so the current is towards the west.",
          "Forefinger down (field), middle finger west (current).",
          "The thumb points towards the south.",
        ],
        answer: "Towards the south",
      },
      practiceSet: [
        { prompt: "In Fleming's left-hand rule, what does the middle finger show?", answer: "The direction of the current" },
        { prompt: "In Fleming's left-hand rule, what does the thumb show?", answer: "The direction of the force on (motion of) the conductor" },
      ],
      pyqExampleId: "2275aa1b-ecb2-436f-b0fe-a0c62952706d",
      traps: [
        {
          title: "Forefinger and middle finger mixed up",
          body: "The forefinger is the field and the middle finger is the current. A rule stated the other way round gives the wrong force.",
        },
        {
          title: "\"Mutually perpendicular\" left out",
          body: "The rule works only with the three fingers at right angles to each other. Say so in the statement.",
        },
        {
          title: "Electron direction used as current",
          body: "For a beam of electrons, the current is opposite to their motion. Point the middle finger against the beam.",
        },
      ],
    },
  ],
};
