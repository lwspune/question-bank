import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_ME_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Force on a Current-carrying Conductor",
  title: "Force on a Current-carrying Conductor: Fleming's Left-hand Rule",
  oneLineDefinition:
    "A current-carrying conductor in a magnetic field feels a force, largest when the current is at right angles to the field; Fleming's left-hand rule gives its direction.",
  whyItMatters:
    "11 questions. Four long answers ask you to state or explain Fleming's left-hand rule, and three ask what the force depends on or when it is greatest. The MCQs name the rule and find the force on an electron moving across a field.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsme-force",
      name: "What the force depends on",
      intuition:
        "A current-carrying wire is itself a magnet, so it pushes against the magnet it sits in. Push harder with more current, a stronger magnet or more wire in the field, and the force grows. Lay the wire along the field and the push vanishes.",
      definition:
        "- A current-carrying conductor placed in a magnetic field experiences a **force** (shown by a rod jumping when the circuit is closed).\n" +
        "- The force increases with: (1) the **current**; (2) the **strength of the field**; (3) the **length** of conductor in the field.\n" +
        "- It is **greatest** when the current is **perpendicular** to the field, and **zero** when the current is **parallel** to it.\n" +
        "- **Reversing** the current or the field reverses the **direction** of the force but not its size.\n" +
        "- Devices using this force: the electric **motor**, the galvanometer and the loudspeaker.",
      formula: {
        label: "Force on a conductor",
        latex: "F = BIl \\sin\\theta \\qquad F_{\\text{max}} = BIl \\;(\\theta = 90^\\circ)",
      },
      authoredExample: {
        prompt: "A wire in a magnetic field carries a current. It is turned until it lies along the field lines. What happens to the force on it?",
        steps: [
          "The force depends on the angle between the current and the field.",
          "Along the field the angle is 0°, and sin 0° = 0.",
          "So the force becomes zero.",
        ],
        answer: "The force becomes zero",
      },
      practiceSet: [
        { prompt: "Give two ways to increase the force on a current-carrying conductor in a field.", answer: "Increase the current; use a stronger magnet (or more length in the field)" },
        { prompt: "When is the force on a current-carrying conductor in a field greatest?", answer: "When the current is perpendicular to the field" },
        { prompt: "Does reversing the current change the size of the force?", answer: "No, only its direction" },
      ],
      pyqExampleId: "20918f1e-562f-4c07-9ccb-8b592f4934bf",
      traps: [
        {
          title: "Direction changes the size",
          body: "Reversing the current flips the force the other way. Its size depends only on the current, field, length and angle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsme-left-hand",
      name: "Fleming's left-hand rule",
      intuition:
        "Hold out your left hand with three fingers at right angles, like the corner of a box. Each finger stands for one thing, and once two are set the third tells you the answer.",
      definition:
        "- **Fleming's left-hand rule:** stretch the **thumb, forefinger and middle finger** of the **left hand** so they are mutually perpendicular. If the **forefinger** points along the **magnetic field** and the **middle finger** along the **current**, the **thumb** points along the **force (motion)** on the conductor.\n" +
        "- Memory aid: **F**orefinger = **F**ield, mi**D**dle = current (**I**), **TH**umb = **TH**rust.\n" +
        "- **Use:** electric motors, galvanometers, loudspeakers.\n" +
        "- **For a moving electron:** the current is **opposite** to the electron's motion, so point the middle finger the other way before you apply the rule.",
      formula: {
        label: "Left hand, three fingers",
        latex: "\\text{Forefinger: field} \\quad \\text{Middle finger: current} \\quad \\text{Thumb: force}",
      },
      authoredExample: {
        prompt: "A field points into the paper. A wire carries current from left to right. Which way is the force?",
        steps: [
          "Forefinger into the paper (field).",
          "Middle finger to the right (current).",
          "The thumb then points up the page.",
        ],
        answer: "Up the page (towards the top)",
      },
      practiceSet: [
        { prompt: "In Fleming's left-hand rule, what does the forefinger show?", answer: "The direction of the magnetic field" },
        { prompt: "Name one device that works on the force on a current-carrying conductor.", answer: "An electric motor" },
        { prompt: "An electron moves to the right. Which way is the current?", answer: "To the left" },
      ],
      pyqExampleId: "dfd86e1d-99c1-4a05-b5a0-34316649f843",
      traps: [
        {
          title: "Middle finger along the electron",
          body: "The middle finger shows conventional current, which runs opposite to electrons. Reverse it for an electron first.",
        },
        {
          title: "Right hand for the force",
          body: "The right-hand rule gives the induced current in a generator. Force on a conductor, as in a motor, uses the left hand.",
        },
      ],
    },
  ],
};
