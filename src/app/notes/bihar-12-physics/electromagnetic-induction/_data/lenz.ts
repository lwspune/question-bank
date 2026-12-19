import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EI_LENZ_NOTE: SubtopicNote = {
  subtopicName: "Lenz's Law and Conservation of Energy",
  title: "Lenz's Law and Conservation of Energy",
  oneLineDefinition:
    "The induced current always flows so as to oppose the change in flux that produces it (Lenz's law), which is what conservation of energy demands; eddy currents in solid metal obey the same rule and damp motion.",
  whyItMatters:
    "4 questions: one from 2022, two from 2024 and one from 2025. Bihar asked twice which conservation law Lenz's law rests on (2022 and 2025, both energy), what happens to a metal sphere swinging in a field (2024) and what eddy currents are with their uses (2024 short answer).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpei-lenz",
      name: "Lenz's law and energy",
      intuition:
        "Push a magnet into a coil and the coil pushes back, by becoming a magnet of its own facing the same way. You have to do work against that push, and your work is what becomes the electrical energy. If the coil helped you instead, energy would come from nothing.",
      definition:
        "- **Lenz's law:** the direction of the induced current is such that it opposes the change in magnetic flux that produces it.\n" +
        "- It gives the minus sign in \\(e = -N\\dfrac{d\\phi}{dt}\\).\n" +
        "- North pole approaching a coil: the near face of the coil becomes a north pole (repels). North pole moving away: the near face becomes a south pole (attracts).\n" +
        "- **Why:** mechanical work done against the opposing force is converted into electrical energy. Lenz's law is a consequence of the **conservation of energy**.",
      formula: { label: "Lenz's law as the sign in Faraday's law", latex: "e = -N\\frac{d\\phi}{dt}" },
      authoredExample: {
        prompt: "The north pole of a magnet is pulled away from a coil. Which pole appears on the coil's near face, and is the magnet attracted or repelled?",
        steps: [
          "The flux through the coil from the north pole is falling, so the induced current tries to keep it up.",
          "The near face becomes a south pole, which attracts the departing north pole.",
        ],
        answer: "South pole; attracted (the motion is opposed)",
      },
      selfCheckExample: {
        prompt: "A magnet falls through a long copper tube. Does it fall faster or slower than in free fall, and why?",
        steps: ["Currents induced in the tube oppose the motion (Lenz's law), so the magnet falls slower."],
        answer: "Slower",
      },
      practiceSet: [
        { prompt: "Lenz's law follows from the conservation of which quantity?", answer: "Energy" },
        { prompt: "What sign in Faraday's law expresses Lenz's law?", answer: "The minus sign" },
      ],
      pyqExampleId: "051f9957-dea0-4b14-b6a5-fdf1332800b0",
      traps: [
        {
          title: "Conservation of charge",
          body: "Lenz's law is about energy: the work done against the opposition becomes electrical energy. Charge conservation is behind Kirchhoff's junction rule.",
        },
        {
          title: "The current opposes the flux",
          body: "It opposes the CHANGE in flux, not the flux. When the flux is falling, the induced current tries to keep it up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpei-eddy",
      name: "Eddy currents and their uses",
      intuition:
        "A solid piece of metal is like countless small loops joined together. A changing flux drives swirling currents in all of them at once, and by Lenz's law those swirls fight the motion or change that caused them, heating the metal as they go.",
      definition:
        "- **Eddy currents:** circulating currents induced in the body of a conductor by a changing magnetic flux.\n" +
        "- They oppose the motion or change producing them, and they heat the conductor.\n" +
        "- **Damping:** a metal plate or sphere swinging through a field slows quickly (its motion is damped).\n" +
        "- **Uses:** dead-beat galvanometers (electromagnetic damping), electromagnetic brakes of trains, induction furnaces, the disc of an electric energy meter, induction cooking.\n" +
        "- **Unwanted** in transformer cores and motors: reduced by **laminating** the core (thin insulated sheets).",
      formula: { label: "Eddy current set by the rate of change of flux", latex: "I_{eddy} \\propto \\frac{d\\phi}{dt}" },
      authoredExample: {
        prompt: "Why is a transformer core made of thin insulated sheets instead of one solid block?",
        steps: [
          "The alternating flux induces eddy currents in the core, which waste energy as heat.",
          "Insulated laminations break up the paths of the eddy currents, so they are much smaller.",
        ],
        answer: "To cut eddy currents and the heat loss they cause",
      },
      selfCheckExample: {
        prompt: "A copper plate swinging between the poles of a magnet stops quickly. A plate with many slots cut in it swings longer. Why?",
        steps: ["The slots break the eddy current paths, so the damping is weaker."],
        answer: "Slots reduce the eddy currents",
      },
      practiceSet: [
        { prompt: "Name two uses of eddy currents.", answer: "Electromagnetic brakes; induction furnace (also dead-beat galvanometer, energy meter)" },
        { prompt: "How are eddy currents reduced in a transformer core?", answer: "By laminating the core" },
      ],
      pyqExampleId: "de5dd818-5511-4b15-b081-16021f8061fc",
      traps: [
        {
          title: "The swing speeds up",
          body: "Eddy currents oppose the motion, so a metal body moving through a field is DAMPED: it slows down.",
        },
        {
          title: "Eddy currents always a nuisance",
          body: "They waste energy in transformer cores, but brakes, furnaces, meters and dead-beat galvanometers rely on them. A short answer asks for these uses.",
        },
      ],
    },
  ],
};
