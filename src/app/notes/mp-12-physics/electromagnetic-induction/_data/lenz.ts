import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EI_LENZ_NOTE: SubtopicNote = {
  subtopicName: "Lenz's Law and Conservation of Energy",
  title: "Lenz's Law and Conservation of Energy",
  oneLineDefinition:
    "Lenz's law: the polarity of the induced emf is such that it tends to produce a current that opposes the change in magnetic flux that produced it; it is the minus sign in Faraday's law and follows from conservation of energy.",
  whyItMatters:
    "1 question: the 2025 paper asked you to write down Lenz's law, as a short answer with an OR choice (the spark at a switch). Write the statement word for word, then add the minus sign and the energy reason for the full marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppei-lenz",
      name: "Lenz's law and why energy demands it",
      intuition:
        "A coil always argues back. Bring a north pole near it and the coil turns its own near face into a north pole to push the magnet away. Pull the magnet back and the coil turns that face into a south pole to hold on to it. Because you always have to push or pull against the coil, the electrical energy you get is paid for by your own work.",
      definition:
        "- **Statement:** the polarity of the induced emf is such that it tends to produce a current which **opposes the change in magnetic flux** that produced it.\n" +
        "- It is the **minus sign** in \\(\\varepsilon = -\\dfrac{d\\Phi_B}{dt}\\).\n" +
        "- **North pole moving towards a coil:** flux increases, so the near face of the coil becomes a north pole and repels the magnet.\n" +
        "- **North pole moving away:** flux decreases, so the near face becomes a south pole and attracts the magnet.\n" +
        "- **Energy:** a person has to do work against this opposing force, and that work appears as Joule heat from the induced current. If the current helped the motion, a gentle push would make the magnet speed up forever, giving energy from nothing. So Lenz's law is a consequence of the **conservation of energy**.\n" +
        "- In an **open** circuit an emf is still induced; Lenz's law gives its polarity.",
      formula: {
        label: "Lenz's law is the minus sign",
        latex: "\\varepsilon = -\\frac{d\\Phi_B}{dt}",
      },
      authoredExample: {
        prompt:
          "The south pole of a bar magnet is pushed towards a closed coil. Which pole appears on the face of the coil nearest the magnet, and does the coil attract or repel the magnet?",
        steps: [
          "The flux through the coil due to the south pole is increasing.",
          "The induced current must oppose this increase, so the coil pushes the approaching pole away.",
          "To repel a south pole, the near face of the coil must also be a south pole.",
        ],
        answer: "A south pole; the coil repels the magnet",
      },
      selfCheckExample: {
        prompt:
          "Suppose the induced current in a coil helped a magnet move towards it instead of opposing it. Which law of physics would this break, and why?",
        steps: [
          "The magnet would be pulled in faster and faster after a small push.",
          "Its kinetic energy and the heat in the coil would grow with no work done on it: energy from nothing.",
        ],
        answer: "The law of conservation of energy",
      },
      practiceSet: [
        { prompt: "Which sign in Faraday's law expresses Lenz's law?", answer: "The minus sign" },
        { prompt: "A north pole is moved away from a coil. Which pole appears on the near face of the coil?", answer: "A south pole (it attracts the magnet, opposing its motion away)" },
        { prompt: "A magnet is pushed towards an open loop of wire. Is an emf induced, and does Lenz's law still apply?", answer: "Yes. An emf is induced across the open ends, and Lenz's law gives its polarity" },
      ],
      pyqExampleId: "a82ee033-d782-47ad-9269-7ce0bc65246a",
      traps: [
        {
          title: "Opposes the flux",
          body: "The induced current opposes the CHANGE in flux, not the flux itself. When the flux is falling, the induced current tries to keep it up.",
        },
        {
          title: "Conservation of charge",
          body: "A one-mark question asks which law is behind Lenz's law. The answer is conservation of ENERGY: the work done against the opposing force becomes electrical energy and heat.",
        },
        {
          title: "No current means no emf",
          body: "If the circuit is open, no current flows, but an emf is still induced across its ends. Lenz's law still tells you which end is positive.",
        },
      ],
    },
  ],
};
