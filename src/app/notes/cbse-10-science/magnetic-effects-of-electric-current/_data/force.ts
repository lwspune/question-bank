import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_ME_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Force on a Current-carrying Conductor",
  title: "Force on a Current in a Magnetic Field",
  oneLineDefinition:
    "A current-carrying conductor placed in a magnetic field feels a force, largest when the current is at right angles to the field and zero when it runs along it; its direction is given by Fleming's left-hand rule and reverses when either the current or the field is reversed.",
  whyItMatters:
    "37 questions, thirty of them from the board papers. The force on a conductor and Fleming's left-hand rule were each asked every year from 2022 to 2026, the rule often through a charged particle (alpha particle, electron or positron) entering a field. The 2022 papers also asked on the electric motor and electromagnetic induction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsme-force-on-conductor",
      name: "The force on a current-carrying conductor",
      intuition:
        "The wire makes its own field, and the magnet has its field. Where the two meet they push on each other, just as two magnets do, so the wire is shoved sideways out of the gap.",
      definition:
        "- **Activity**: hang a small aluminium rod AB horizontally between the poles of a **horse-shoe magnet** and connect it in series with a battery, a key and a rheostat. When the key is closed the rod is **displaced**: a force acts on it.\n" +
        "- **Reversing the current** reverses the displacement. **Interchanging the poles** (reversing the field) also reverses it. Reversing **both** leaves the force in the **same direction**.\n" +
        "- The size of the force (and the displacement) grows with the **current**, the **strength of the field** and the **length** of conductor in the field, and depends on the **angle** between the current and the field.\n" +
        "- The force is **largest** when the current is **perpendicular** to the field, and **zero** when the current is **along** the field.\n" +
        "- The force on a conductor comes from the force on the **moving charges** in it, so a beam of charged particles crossing a field is pushed sideways too.\n" +
        "- Devices that use this force: the **electric motor**, the **loudspeaker**, and measuring instruments such as the galvanometer and ammeter.",
      table: {
        columns: ["Change", "Effect on the rod"],
        rows: [
          { cells: ["Larger current", "Larger displacement"] },
          { cells: ["Stronger magnet", "Larger displacement"] },
          { cells: ["Current reversed", "Displaced the other way"] },
          { cells: ["Poles interchanged", "Displaced the other way"] },
          { cells: ["Both reversed", "Same direction as before"] },
          { cells: ["Rod turned along the field", "No displacement"] },
        ],
      },
      practiceSet: [
        { prompt: "When is the force on a current-carrying conductor in a magnetic field largest?", answer: "When the current is at right angles to the field" },
        { prompt: "Give two ways to reverse the force on a rod between the poles of a magnet.", answer: "Reverse the current; interchange the poles of the magnet" },
        { prompt: "Both the current and the field are reversed. What happens to the force?", answer: "Its direction stays the same" },
        { prompt: "Name two devices that use the force on a current-carrying conductor.", answer: "Electric motor, loudspeaker (also galvanometer, ammeter)" },
      ],
      pyqExampleId: "620f2b3d-3d9e-4d01-bc49-ccf88e814379",
      traps: [
        {
          title: "Reversing both reverses the force",
          body: "Each reversal flips the force, so two reversals bring it back: the direction stays the same (board 2026 assertion-reason item).",
        },
        {
          title: "Maximum and minimum swapped",
          body: "The force is greatest at 90° to the field and zero along it, for a wire and for a charged particle alike (board 2022, 2023 and 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsme-fleming",
      name: "Fleming's left-hand rule",
      intuition:
        "Three fingers of the left hand held at right angles: First finger for the Field, seCond finger for the Current, and the thuMb for the Motion. Line up the first two and the thumb tells you which way the wire is pushed.",
      definition:
        "- **Fleming's left-hand rule**: stretch the **thumb, forefinger and middle finger** of the **left hand** so that they are mutually perpendicular. If the **forefinger** points along the **magnetic field** and the **middle finger** along the **current**, the **thumb** points along the **force** (motion) on the conductor.\n" +
        "- The current is the direction of **positive charge**. A moving **proton, alpha particle or positron** is a current **along** its motion; a moving **electron** is a current **opposite** to its motion.\n" +
        "- So an electron and a positron moving the same way in the same field are pushed in **opposite** directions; moving in opposite directions, they are pushed the **same** way.\n" +
        "- A charged particle moving **along** the field feels **no force**.\n" +
        "- The force is always at right angles to the motion, so it changes the **direction** of a free particle (its velocity and momentum) but **not its speed** or mass.",
      formula: {
        label: "Fleming's left-hand rule",
        latex: "\\text{forefinger} \\to B, \\quad \\text{middle finger} \\to I, \\quad \\text{thumb} \\to F",
      },
      authoredExample: {
        prompt: "A horizontal wire carries a current towards the east in a magnetic field that points vertically downwards. Find the direction of the force on the wire.",
        steps: [
          "Left hand: forefinger pointing down, along the field.",
          "Middle finger pointing east, along the current.",
          "The thumb then points north.",
        ],
        answer: "Towards the north",
      },
      selfCheckExample: {
        prompt: "An electron moves towards the north through a horizontal magnetic field that points towards the east. Which way is the force on it?",
        steps: [
          "The electron moves north, so the current is towards the south.",
          "Left hand: forefinger east (field), middle finger south (current).",
          "The thumb points vertically upwards.",
        ],
        answer: "Vertically upwards",
      },
      practiceSet: [
        { prompt: "State Fleming's left-hand rule.", answer: "Thumb, forefinger and middle finger of the left hand mutually perpendicular: forefinger along the field, middle finger along the current, thumb gives the force" },
        { prompt: "Which way is the 'current' of a moving electron?", answer: "Opposite to the direction in which the electron moves" },
        { prompt: "Which property of a proton changes as it moves freely in a magnetic field: mass, speed, velocity or momentum?", answer: "Its velocity and momentum (direction changes); speed and mass do not" },
        { prompt: "An alpha particle moves along the direction of a magnetic field. What force acts on it?", answer: "None" },
      ],
      pyqExampleId: "83abf257-cdda-4999-84cf-9e3c7dc952fc",
      traps: [
        {
          title: "Electron treated as a current along its motion",
          body: "For an electron, point the middle finger opposite to its motion. Forgetting this gives the force the wrong way round, the usual slip in the electron-and-positron MCQs (board 2023 and 2024).",
        },
        {
          title: "Right hand for the force",
          body: "The force uses the left hand. The right hand is for the field round a current; Fleming's right-hand rule belongs to induced current, not to force.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsme-induction",
      name: "The electric motor and electromagnetic induction",
      intuition:
        "A motor uses the force on a current to turn a coil. Run the idea backwards: move a magnet near a coil and a current appears, but only while something is moving.",
      definition:
        "- **Electric motor**: a rectangular coil ABCD sits between the poles of a magnet. By Fleming's left-hand rule the two sides of the coil feel **opposite forces**, so the coil **rotates**.\n" +
        "- A **split-ring commutator** reverses the current in the coil every **half rotation**, so the forces reverse at the right moment and the coil keeps turning **the same way**. **Brushes** press on the split ring to carry the current in.\n" +
        "- **Electromagnetic induction**: a **changing** magnetic field linked with a coil induces a potential difference and a **current** in it. Moving a magnet towards or away from a coil connected to a **galvanometer** gives a **momentary** deflection.\n" +
        "- No **relative motion**, no induced current: a magnet held still near the coil, or a coil and magnet moving together at the same speed, give **no deflection**.\n" +
        "- More turns in the coil and a stronger or faster-moving magnet give a **larger** induced current.\n" +
        "- A changing current in one coil induces a current in a coil beside it, but only at the moment the key is plugged in or out, not while a steady current flows.",
      table: {
        columns: ["Situation", "Galvanometer"],
        rows: [
          { cells: ["Magnet moved towards the coil", "Momentary deflection"] },
          { cells: ["Magnet moved away", "Deflection the other way"] },
          { cells: ["Magnet held still", "No deflection"] },
          { cells: ["Coil and magnet moving together", "No deflection"] },
          { cells: ["Key of the other coil just closed or opened", "Momentary deflection"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the split-ring commutator do in an electric motor?", answer: "It reverses the current in the coil every half rotation, so the coil keeps turning the same way" },
        { prompt: "What is electromagnetic induction?", answer: "The production of a current in a coil by a changing magnetic field linked with it" },
        { prompt: "A bar magnet is held still near a coil connected to a galvanometer. What is seen?", answer: "No deflection, because there is no relative motion" },
        { prompt: "How can the induced current in the coil be increased?", answer: "Use more turns, a stronger magnet, or move the magnet faster" },
      ],
      pyqExampleId: "b1498c59-6e00-4149-96e2-547ef41acb55",
      traps: [
        {
          title: "A steady field induces a current",
          body: "Only a change does. A stationary magnet, or a magnet and coil moving together, gives no deflection (board 2022 case-based set).",
        },
        {
          title: "Deflection lasting while the current flows",
          body: "In the two-coil activity the galvanometer deflects only when the key is plugged in or out, not while a steady current flows.",
        },
      ],
    },
  ],
};
