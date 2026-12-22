import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EI_LENZ_NOTE: SubtopicNote = {
  subtopicName: "Lenz's Law and Conservation of Energy",
  title: "Lenz's Law and Conservation of Energy",
  oneLineDefinition:
    "Lenz's law gives the polarity of the induced emf: it tends to drive a current that opposes the change in magnetic flux that produced it, which is the minus sign in Faraday's law and a consequence of conservation of energy.",
  whyItMatters:
    "4 questions, one or more in every year. The 2024 paper asked you to explain why Lenz's law is a consequence of conservation of energy (3 marks), the 2025 paper to state Lenz's law and its significance (2 marks), and 2026 set a blank (Lenz's law gives the polarity of the induced emf, Exam 1) and an MCQ on the conservation law behind it (Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapei-polarity",
      name: "Lenz's law and the polarity of the induced emf",
      intuition:
        "Faraday's law tells you how big the induced emf is; Lenz's law tells you which way it pushes. The rule is always the same: the coil resists. If the flux through it is rising, its own current tries to pull the flux down; if the flux is falling, its current tries to hold it up.",
      definition:
        "- **Statement:** the polarity of the induced emf is such that it tends to produce a current which **opposes the change in magnetic flux** that produced it.\n" +
        "- Lenz's law gives the **polarity (direction)** of the induced emf; Faraday's law gives its size. Together: \\(\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}\\), and the minus sign is Lenz's law.\n" +
        "- Flux rising: the induced current makes a field against the original field inside the coil.\n" +
        "- Flux falling: the induced current makes a field along the original field, trying to keep the flux up.\n" +
        "- A current flowing clockwise as you look at a face of a coil makes that face a south pole; anticlockwise makes it a north pole.\n" +
        "- **Significance:** it is a consequence of the **law of conservation of energy**. Work has to be done against the opposition, and that work appears as electrical energy.\n" +
        "- In an open circuit an emf is still induced across the ends, and Lenz's law gives its polarity.",
      formula: {
        label: "Lenz's law is the minus sign in Faraday's law",
        latex: "\\varepsilon = -N\\frac{d\\Phi_B}{dt}",
      },
      authoredExample: {
        prompt:
          "A flat coil lies on a table. A bar magnet is held above it with its north pole pointing down, and is then lifted straight up. Seen from above, does the induced current in the coil flow clockwise or anticlockwise?",
        steps: [
          "Field lines leave the north pole, so the flux through the coil points downward.",
          "As the magnet rises, this downward flux decreases.",
          "The induced current must oppose the decrease, so it makes a downward field inside the coil, and the top face of the coil acts as a south pole that attracts the rising north pole.",
          "A face seen with clockwise current is a south pole, so the current is clockwise seen from above.",
        ],
        answer: "Clockwise, seen from above",
      },
      selfCheckExample: {
        prompt:
          "The south pole of a bar magnet is pulled away from a closed ring. Which pole appears on the face of the ring nearer the magnet, and does the ring attract or repel the magnet?",
        steps: [
          "The flux from the south pole through the ring is decreasing.",
          "The ring opposes the decrease by holding on to the magnet, so it attracts it.",
          "To attract a south pole, the near face must be a north pole.",
        ],
        answer: "A north pole; the ring attracts the magnet",
      },
      practiceSet: [
        { prompt: "Which term of Faraday's law \\(\\varepsilon = -N\\,d\\Phi_B/dt\\) stands for Lenz's law?", answer: "The minus sign" },
        { prompt: "The current in a coil is decreasing. Does the induced current in a coil placed close beside it flow in the same direction as this current or the opposite direction?", answer: "The same direction, to keep the falling flux up" },
        { prompt: "An emf is induced in a loop of wire whose ends are not joined. What does Lenz's law tell you about it?", answer: "Its polarity: which end of the wire is positive" },
      ],
      pyqExampleId: "f8c4ef0e-4bce-48bd-ac46-00d958d33059",
      traps: [
        {
          title: "Opposes the flux itself",
          body: "The induced current opposes the CHANGE in flux, not the flux. When the flux is falling, the induced current flows so as to support it.",
        },
        {
          title: "Polarity and magnitude swapped",
          body: "Lenz's law gives the polarity (direction) of the induced emf. Its magnitude comes from Faraday's law. A blank that ends in 'of induced emf' after Lenz's law wants 'polarity'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapei-energyproof",
      name: "Why Lenz's law follows from conservation of energy",
      intuition:
        "Imagine the coil helped the magnet instead of resisting it. A tiny push would pull the magnet in faster and faster, and the coil would also get hot, all for nothing. No real machine gives energy for free, so the coil must resist, and the energy you get is exactly the work you put in.",
      definition:
        "Write the explanation in four steps:\n" +
        "- Push the north pole of a magnet towards a closed coil. By Lenz's law the near face of the coil becomes a north pole.\n" +
        "- Like poles repel, so a person must do work against this repulsion to keep the magnet moving.\n" +
        "- This mechanical work is what appears as electrical energy, and finally as heat (Joule heating) in the coil.\n" +
        "- If the current flowed the other way, the near face would be a south pole and would attract the magnet. It would speed up on its own and the current would keep growing with no work done: energy from nothing. This is impossible, so Lenz's law is a consequence of the **law of conservation of energy**.",
      table: {
        columns: ["Situation", "Near face of the coil", "Force on the magnet", "Where the energy comes from"],
        rows: [
          { cells: ["North pole pushed towards the coil", "North pole", "Repulsion", "Work done by the person pushing"], pyqExampleId: "e961a022-075e-41a5-88a6-095d51526eb7", noteAmber: "Board 2024 asked: Lenz's law is the consequence of the law of conservation of energy. Explain." },
          { cells: ["North pole pulled away from the coil", "South pole", "Attraction", "Work done by the person pulling"] },
          { cells: ["South pole pushed towards the coil", "South pole", "Repulsion", "Work done by the person pushing"] },
          { cells: ["Current imagined in the wrong direction", "South pole facing an approaching north pole", "Attraction that speeds the magnet up", "Nowhere: energy from nothing, so it cannot happen"], pyqExampleId: "65694271-2ddf-4aeb-aae1-93c37b667d23", noteAmber: "Board 2026 Exam 2 asked: Lenz's law is a consequence of the conservation of which quantity? Energy." },
        ],
      },
      practiceSet: [
        { prompt: "A magnet is pushed into a closed coil many times and the coil gets warm. Where does this heat energy come from?", answer: "From the work done by the person against the force with which the coil opposes the magnet" },
        { prompt: "A magnet is pushed towards a coil whose ends are not joined. Does the coil push back on the magnet? Why?", answer: "No. An emf is induced, but no current flows, so the coil exerts no opposing magnetic force" },
      ],
      pyqExampleId: "e961a022-075e-41a5-88a6-095d51526eb7",
      traps: [
        {
          title: "Only the correct case written",
          body: "A 3-mark 'explain' answer needs the reverse case too: if the current helped the motion, energy would be created from nothing. That line is what proves the link to energy.",
        },
        {
          title: "Charge or momentum chosen",
          body: "An MCQ on the law behind Lenz's law offers charge, mass and momentum beside energy. The work done against the opposing force becomes electrical energy, so the answer is conservation of ENERGY.",
        },
      ],
    },
  ],
};
