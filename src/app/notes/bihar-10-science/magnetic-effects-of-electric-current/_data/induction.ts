import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_ME_INDUCTION_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Induction",
  title: "Electromagnetic Induction and Fleming's Right-hand Rule",
  oneLineDefinition:
    "When the magnetic field through a coil changes, a current is induced in it; Faraday found this electromagnetic induction in 1831, and Fleming's right-hand rule gives the direction of the induced current.",
  whyItMatters:
    "3 questions: two from 2025 and one from 2026. The 2025 MCQ asked what Faraday discovered and the 2025 written answer asked what electromagnetic induction means; 2026 asked for Fleming's right-hand rule. The present NCERT book has dropped this topic, but the Bihar paper still sets it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsme-emi",
      name: "Faraday and electromagnetic induction",
      intuition:
        "Join a coil to a galvanometer and push a bar magnet into it. The pointer kicks one way. Hold the magnet still and the pointer drops back to zero. Pull it out and the pointer kicks the other way. Only a CHANGING field makes a current.",
      definition:
        "- **Electromagnetic induction:** the process in which a **changing magnetic field** through a coil **induces a current** in it. The current is called the **induced current**.\n" +
        "- It was discovered by **Michael Faraday** in **1831**. Faraday also gave the **laws of electrolysis**.\n" +
        "- Ways to induce a current: **move a magnet** towards or away from a coil; **move the coil** near a magnet; **change the current** in a nearby second coil (switch it on or off).\n" +
        "- No current is induced while the magnet and the coil are **both at rest**.\n" +
        "- A **galvanometer** detects the small induced current; its pointer swings one way or the other with the direction of the current.\n" +
        "- Electromagnetic induction is the principle of the **electric generator** (dynamo).",
      table: {
        columns: ["What is done", "Galvanometer pointer"],
        rows: [
          { cells: ["Magnet pushed into the coil", "Swings to one side"] },
          { cells: ["Magnet held still inside", "Stays at zero"] },
          { cells: ["Magnet pulled out", "Swings to the other side"] },
        ],
      },
      practiceSet: [
        { prompt: "In which year did Faraday discover electromagnetic induction?", answer: "1831" },
        { prompt: "A magnet rests inside a coil without moving. Is any current induced?", answer: "No, the field through the coil is not changing" },
        { prompt: "Which instrument shows the induced current in a coil?", answer: "A galvanometer" },
      ],
      pyqExampleId: "2d370d14-37d7-44c5-8031-863017d1d693",
      traps: [
        {
          title: "A still magnet makes a current",
          body: "A magnet resting inside a coil induces nothing. Current flows only while the field through the coil is changing.",
        },
        {
          title: "Faraday given only one discovery",
          body: "Faraday found both electromagnetic induction and the laws of electrolysis, so an option \"both\" is the one to pick.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsme-right-hand",
      name: "Fleming's right-hand rule",
      intuition:
        "The right-hand rule is the generator's rule. You move the wire (thumb) through a field (forefinger), and the middle finger tells you which way the current you have made will flow.",
      definition:
        "- **Fleming's right-hand rule:** stretch the **thumb, forefinger and middle finger of the right hand** at right angles to one another.\n" +
        "- **Forefinger:** direction of the **magnetic field**.\n" +
        "- **Thumb:** direction of **motion of the conductor**.\n" +
        "- **Middle finger:** direction of the **induced current**.\n" +
        "- The induced current is **largest** when the conductor moves **at right angles to the field**.\n" +
        "- It is used to find the direction of the current in a **generator**.",
      authoredExample: {
        prompt: "A straight conductor lies east to west. It is moved towards the north through a magnetic field that points vertically upwards. In which direction is the current induced in it?",
        steps: [
          "Rule: Fleming's right-hand rule.",
          "Forefinger of the right hand pointing up (the field).",
          "Thumb pointing to the north (the motion).",
          "The middle finger, at right angles to both, points to the east.",
        ],
        answer: "Towards the east",
      },
      selfCheckExample: {
        prompt: "A vertical conductor is moved towards the east through a magnetic field that points to the north. Which way is the induced current?",
        steps: [
          "Forefinger to the north (the field), thumb to the east (the motion).",
          "The middle finger points upwards.",
        ],
        answer: "Upwards",
      },
      practiceSet: [
        { prompt: "In Fleming's right-hand rule, what does the thumb show?", answer: "The direction of motion of the conductor" },
        { prompt: "Which rule gives the direction of the current in a generator?", answer: "Fleming's right-hand rule" },
        { prompt: "When is the induced current in a moving conductor the largest?", answer: "When it moves at right angles to the magnetic field" },
      ],
      pyqExampleId: "8300b91d-80ef-44fa-8bdb-a5cf115582fe",
      traps: [
        {
          title: "Left and right rules mixed",
          body: "Left hand: the force on a current (motor). Right hand: the induced current (generator). In the right-hand rule the middle finger is the induced current and the thumb is the motion.",
        },
        {
          title: "Rule written without the fingers at right angles",
          body: "The rule needs the three fingers held mutually perpendicular. Name each finger with what it shows; a rule with one finger missing loses marks.",
        },
      ],
    },
  ],
};
