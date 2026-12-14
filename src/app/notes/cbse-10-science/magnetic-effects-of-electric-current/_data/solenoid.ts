import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_ME_SOLENOID_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Solenoid",
  title: "The Solenoid and the Electromagnet",
  oneLineDefinition:
    "A solenoid is a long coil of many close turns of insulated copper wire; with a current it behaves like a bar magnet, one end north and the other south, with a uniform field of parallel straight lines inside, and a soft iron core inside it makes an electromagnet.",
  whyItMatters:
    "30 questions, twenty-seven of them from the board papers. The solenoid was asked every year from 2022 to 2026: draw its field, compare it with a bar magnet, and say what its strength does not depend on. The electromagnet came in 2024 and 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsme-solenoid",
      name: "Field of a solenoid",
      intuition:
        "Stack many loops side by side. Inside, each loop's nearly straight lines line up with the next, so the field becomes a neat bundle of parallel lines; outside, the lines curve round from one end to the other just as they do round a bar magnet.",
      definition:
        "- A **solenoid** is a coil of **many circular turns** of insulated copper wire wrapped closely in the shape of a **cylinder**.\n" +
        "- With a current, its field pattern is **like that of a bar magnet**: one end acts as a **north pole**, the other as a **south pole**.\n" +
        "- **Inside** the solenoid the field lines are **parallel straight lines**: the field is the **same at all points**, a **uniform** field.\n" +
        "- **Outside**, the lines leave the north end and curve round into the south end. Near the ends the lines **diverge** or **converge**, so the field is weaker there than inside.\n" +
        "- **Reversing the current** swaps the north and south poles.\n" +
        "- The **strength** of the field inside grows with the **number of turns**, the **current**, and a **soft iron core**. Reversing the current changes only its direction, not its strength.\n" +
        "- Its pole is found with the right-hand thumb rule: curl the fingers of the right hand along the current in the turns, and the **thumb points to the north end**.",
      table: {
        columns: ["Feature", "Solenoid", "Bar magnet"],
        rows: [
          { cells: ["Outside pattern", "Like a bar magnet", "N to S round the outside"] },
          { cells: ["Inside", "Parallel straight lines (uniform)", "S to N inside the magnet"] },
          { cells: ["Strength", "Can be changed with the current", "Fixed"] },
          { cells: ["Poles", "Swap when the current is reversed", "Fixed"] },
          { cells: ["Switched off", "Field disappears", "Stays a magnet"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a solenoid?", answer: "A coil of many circular turns of insulated copper wire wrapped closely in the shape of a cylinder" },
        { prompt: "What do the parallel straight field lines inside a solenoid show?", answer: "That the field is uniform: the same at all points inside" },
        { prompt: "Which current-carrying device has a field like a bar magnet?", answer: "A solenoid" },
        { prompt: "What happens to the poles of a solenoid when the current is reversed?", answer: "They swap: the north end becomes south and the south end north" },
      ],
      pyqExampleId: "ce8200c7-0271-4f33-961d-bfe477130fe8",
      traps: [
        {
          title: "The direction of the current changes the strength",
          body: "Reversing the current reverses the field but keeps its strength, which is why the direction of the current is the usual answer to 'does not depend upon' (board 2024 and 2025).",
        },
        {
          title: "Strongest field drawn at the ends",
          body: "Inside a long solenoid the field is uniform; at the ends the lines spread out and the field is weaker. A point inside, away from the ends, has the strongest field.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsme-electromagnet",
      name: "The electromagnet",
      intuition:
        "The uniform field inside a solenoid lines up the tiny magnets inside a piece of soft iron. Switch the current off and soft iron lets them fall out of line again, so the magnet can be turned on and off.",
      definition:
        "- The strong field inside a solenoid **magnetises** a magnetic material placed in it, such as a **soft iron** rod.\n" +
        "- A **soft iron core** inside a current-carrying solenoid forms an **electromagnet**. It is a magnet **only while the current flows**, which is why it is called an electromagnet.\n" +
        "- **Making one**: wind many turns of insulated copper wire on a soft iron core and connect the coil to a battery through a key.\n" +
        "- **Stronger electromagnet**: more turns, a larger current, a soft iron core (a bundle of soft iron wires also works).\n" +
        "- A **permanent magnet** keeps its magnetism; it is made by placing a steel bar in a solenoid, because steel holds the magnetism after the current stops.",
      table: {
        columns: ["Feature", "Electromagnet", "Permanent magnet"],
        rows: [
          { cells: ["Core", "Soft iron", "Steel"] },
          { cells: ["Magnetism", "Only while current flows", "Stays"] },
          { cells: ["Strength", "Can be changed", "Fixed"] },
          { cells: ["Polarity", "Reverses with the current", "Fixed"] },
        ],
      },
      practiceSet: [
        { prompt: "What is an electromagnet?", answer: "A soft iron core inside a current-carrying solenoid; it is a magnet only while the current flows" },
        { prompt: "Give two ways to make an electromagnet stronger.", answer: "Increase the number of turns; increase the current" },
        { prompt: "Why is soft iron used as the core of an electromagnet?", answer: "It becomes strongly magnetised while the current flows and loses its magnetism when the current stops" },
        { prompt: "Which material would you place in a solenoid to make a permanent magnet?", answer: "Steel" },
      ],
      pyqExampleId: "f4d4b5df-bc9e-471f-92bc-172482c39253",
      traps: [
        {
          title: "Steel core for an electromagnet",
          body: "Steel keeps its magnetism after the current stops, so it makes a permanent magnet. The core of an electromagnet is soft iron.",
        },
        {
          title: "Naming the device without the reason",
          body: "When asked why it is called an electromagnet, say that it is a magnet only as long as current flows through the coil.",
        },
      ],
    },
  ],
};
