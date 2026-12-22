import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_ME_SOLENOID_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Solenoid",
  title: "The Solenoid and the Electromagnet",
  oneLineDefinition:
    "A solenoid is a long coil of many close turns of insulated copper wire; carrying a current, it behaves like a bar magnet with a uniform field inside, and a soft iron core inside it becomes an electromagnet.",
  whyItMatters:
    "2 questions, both asking what a solenoid is. 2023 added the properties of the field lines of a solenoid (with alternating current and the earth wire), and 2025 added how the strength of a field is judged and how a solenoid makes an electromagnet. The 2024 thumb-rule question also asked the solenoid and the electromagnet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsme-solenoid",
      name: "The solenoid, its field and the electromagnet",
      intuition:
        "Stack many loops of wire side by side into a tube and their fields join into one strong, even field down the middle. The tube then acts like a bar magnet that you can switch on and off.",
      definition:
        "- **Solenoid:** a coil of many circular turns of **insulated copper wire** wrapped closely in the shape of a **cylinder**.\n" +
        "- With a current in it, the field pattern round a solenoid is **like that of a bar magnet**: one end acts as a **north pole** and the other as a **south pole**.\n" +
        "- **Inside** the solenoid the field lines are **parallel straight lines**, so the field is the **same at all points inside** (uniform).\n" +
        "- **Electromagnet:** place a piece of **soft iron** inside the solenoid and pass a current. The strong field inside magnetises the iron, which becomes an electromagnet. It acts as a magnet only while the current flows.\n" +
        "- The **relative strength** of a field is judged by the **closeness of the field lines**: the closer the lines, the stronger the field.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["What a solenoid is", "Many close turns of insulated copper wire wound as a cylinder"],
            noteAmber: "Asked in 2023, 2024 and 2025.",
          },
          { cells: ["Field outside", "Like a bar magnet: one end north, the other end south"] },
          {
            cells: ["Field inside", "Parallel straight lines, so the field is uniform"],
            noteAmber: "Board 2023 asked the properties of these field lines.",
          },
          {
            cells: ["Making an electromagnet", "Put a soft iron core inside and pass a current"],
            noteAmber: "Asked in 2024 and 2025.",
          },
          { cells: ["Strength of a field", "Shown by how close together the field lines are"] },
        ],
      },
      practiceSet: [
        { prompt: "What material is used for the core of an electromagnet?", answer: "Soft iron" },
        { prompt: "How do the field lines inside a current-carrying solenoid look?", answer: "Parallel straight lines" },
        { prompt: "Which magnet's field pattern does a current-carrying solenoid resemble?", answer: "A bar magnet's" },
      ],
      pyqExampleId: "0b34b3da-74e6-4a7c-9589-9729211364b2",
      traps: [
        {
          title: "Solenoid defined as \"a coil\" only",
          body: "Say all of it: many turns, insulated copper wire, wound closely in the shape of a cylinder.",
        },
        {
          title: "Copper named as the core",
          body: "Copper is the wire of the coil, and it is not magnetic. The core of an electromagnet is soft iron, which is magnetised strongly while the current flows.",
        },
        {
          title: "Field inside called strongest at the ends",
          body: "Inside a solenoid the lines are parallel and evenly spaced, so the field is the same everywhere inside.",
        },
      ],
    },
  ],
};
