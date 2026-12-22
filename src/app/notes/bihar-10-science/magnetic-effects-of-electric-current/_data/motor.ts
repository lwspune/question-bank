import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_ME_MOTOR_NOTE: SubtopicNote = {
  subtopicName: "Electric Motor",
  title: "The Electric Motor: Principle, Parts and the Split Ring",
  oneLineDefinition:
    "An electric motor turns electrical energy into mechanical energy: a coil carrying current between the poles of a magnet is pushed round by the magnetic force, and a split ring reverses the current every half turn so it keeps turning one way.",
  whyItMatters:
    "3 questions, one each year from 2024 to 2026. The MCQs asked which device uses a split ring as a commutator (2024) and what energy change a motor makes (2025), and 2026 asked for a description of the motor with its principle. The present NCERT book has dropped the motor, but the Bihar paper asks it every year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsme-motor-working",
      name: "Principle, parts and working of a DC motor",
      intuition:
        "A ceiling fan, a mixer and a water pump all start with a current and end with something spinning. Inside each is a coil sitting in a magnetic field. The left-hand rule pushes one side of the coil up and the other side down, and so the coil turns.",
      definition:
        "- **Electric motor:** a device that converts **electrical energy into mechanical energy**.\n" +
        "- **Principle:** a **current-carrying conductor** placed in a **magnetic field** feels a **force** (direction by Fleming's left-hand rule).\n" +
        "- **Parts:** a rectangular **coil** ABCD of insulated copper wire; the two poles of a strong **magnet**; a **split ring** (two half rings) joined to the ends of the coil; two fixed **carbon brushes** pressing on the split ring; a **battery**; an **axle** on which the coil turns.\n" +
        "- **Working, step 1:** current enters the coil through one brush and leaves through the other. The arms AB and CD carry current in **opposite directions**.\n" +
        "- **Step 2:** so the forces on AB and CD are **equal and opposite**: one arm is pushed up, the other down, and the coil turns.\n" +
        "- **Step 3:** after **half a turn** the split ring halves change brushes, the current in the coil **reverses**, the forces reverse, and the coil goes on turning **the same way**.\n" +
        "- **Commercial motors** use an **electromagnet** instead of a permanent magnet, a coil of **many turns**, and a **soft iron core** (the coil and core together are the **armature**), which make them more powerful.",
      table: {
        columns: ["Part", "Its job"],
        rows: [
          { cells: ["Coil", "Carries the current and turns"] },
          { cells: ["Magnet", "Gives the magnetic field"] },
          { cells: ["Split ring", "Reverses the current every half turn"] },
          { cells: ["Carbon brushes", "Carry current between the battery and the split ring"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two everyday devices that use an electric motor.", answer: "Any two of: electric fan, mixer, washing machine, water pump, computer" },
        { prompt: "What is the soft iron core with the coil wound on it in a commercial motor called?", answer: "The armature" },
        { prompt: "Why do the two arms of a motor's coil feel opposite forces?", answer: "They carry current in opposite directions in the same magnetic field" },
      ],
      pyqExampleId: "e6142a97-b771-4351-8da0-0df0923dfee6",
      traps: [
        {
          title: "Motor and generator energy swapped",
          body: "A motor changes electrical energy into mechanical energy. A generator changes mechanical energy into electrical energy.",
        },
        {
          title: "Working written without the principle",
          body: "\"Describe the motor with its principle\" wants the principle first (force on a current in a field), then the parts, then the working, with a labelled diagram of the coil, magnet, split ring and brushes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsme-commutator",
      name: "The split ring as a commutator",
      intuition:
        "Without a split ring, the coil would turn half a circle, then the forces would push it back, and it would rock to and fro. The split ring swaps the current at exactly the right moment, so each push keeps the turn going.",
      definition:
        "- A **commutator** is a device that **reverses the direction of current** in a circuit.\n" +
        "- In a **DC motor** the **split ring** is the commutator. It reverses the current in the coil **every half rotation**.\n" +
        "- Because the current reverses just as the coil passes the upright position, the force on each arm keeps acting the same way round, and the coil **rotates continuously in one direction**.\n" +
        "- An **AC generator** uses two full **slip rings** instead, so its output current changes direction by itself.",
      table: {
        columns: ["Ring", "Used in", "What it does"],
        rows: [
          { cells: ["Split ring", "DC motor (and DC generator)", "Reverses the current every half turn"] },
          { cells: ["Slip rings", "AC generator", "Keep each end of the coil joined to one brush"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the job of a commutator?", answer: "To reverse the direction of the current in a circuit" },
        { prompt: "After how much of a turn does the split ring reverse the current in a motor's coil?", answer: "After every half turn" },
        { prompt: "What would the coil of a motor do if there were no split ring?", answer: "It would turn half a circle and then rock to and fro instead of turning on" },
      ],
      pyqExampleId: "2e606622-48a7-4ef7-a528-ec9c313b92d6",
      traps: [
        {
          title: "Split ring placed in the AC generator",
          body: "The AC generator uses slip rings. The split ring acts as a commutator in the DC motor, which is the answer the paper wants.",
        },
        {
          title: "Commutator said to reverse the coil",
          body: "The commutator reverses the CURRENT in the coil. The coil itself keeps turning the same way because of that reversal.",
        },
      ],
    },
  ],
};
