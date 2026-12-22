import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_MOTOR_NOTE: SubtopicNote = {
  subtopicName: "Electric Motor",
  title: "The Electric Motor",
  oneLineDefinition:
    "An electric motor turns electrical energy into mechanical energy: a coil carrying a current in a magnetic field is pushed round by the force on it.",
  whyItMatters:
    "1 question, from 2023: an MCQ asking which device converts electrical energy into mechanical energy. The present NCERT book only names the motor as a use of the force on a current, so give this page less time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsme-motor-energy",
      name: "What a motor does, and the devices it is confused with",
      intuition:
        "A fan, a mixer and a washing machine all spin when you switch them on. Inside each is a motor: a coil in a magnetic field. The current in the coil and the field together push the coil round, and the spinning does the work.",
      definition:
        "- **Electric motor:** a device that converts **electrical energy** into **mechanical energy**.\n" +
        "- It works on the **force on a current-carrying conductor** in a magnetic field. Fleming's left-hand rule gives the direction in which the coil turns.\n" +
        "- In the older NCERT book, a motor has a rectangular coil (armature) between the poles of a magnet. A **split ring** (commutator) reverses the current in the coil every half turn, so the coil keeps turning the same way.\n" +
        "- Motors are used in electric fans, mixers, washing machines and computers.\n" +
        "- The 2023 paper asked this as an MCQ. The present NCERT book names the electric motor only as a device that uses a current in a magnetic field, so learn the energy change and the rule, and do not spend long on its parts.",
      table: {
        columns: ["Device", "What it does"],
        rows: [
          { cells: ["Electric motor", "Electrical energy into mechanical energy"] },
          { cells: ["Electric generator", "Mechanical energy into electrical energy"] },
          { cells: ["Galvanometer", "Detects a small current in a circuit"] },
          { cells: ["Ammeter", "Measures the current in a circuit"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the rule that gives the direction of rotation of the coil of an electric motor.", answer: "Fleming's left-hand rule" },
        { prompt: "Name two household appliances that have an electric motor inside.", answer: "Any two of an electric fan, a mixer, a washing machine" },
      ],
      pyqExampleId: "737cf8d2-41fe-4165-ba61-b619f70a0519",
      traps: [
        {
          title: "Motor and generator swapped",
          body: "A motor uses electricity to make motion. A generator uses motion to make electricity. Read which energy the question starts with.",
        },
        {
          title: "Galvanometer as the answer",
          body: "A galvanometer only detects a current; it does no useful mechanical work. The device that gives mechanical energy is the motor.",
        },
      ],
    },
  ],
};
