import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EI_LENZ_NOTE: SubtopicNote = {
  subtopicName: "Lenz's Law and Conservation of Energy",
  title: "Lenz's Law and Conservation of Energy",
  oneLineDefinition:
    "Lenz's law: the polarity of the induced emf is such that it tends to produce a current which opposes the change in magnetic flux that produced it; it is the minus sign in Faraday's law and a result of the conservation of energy.",
  whyItMatters:
    "4 questions. The 2023 paper asked you to state Faraday's law and Lenz's law together as a short answer. The 2025 paper set an MCQ on which conservation law Lenz's law rests on and a very short answer on the direction of the current induced in a coil as a magnet is brought up to it (read from a figure). The 2026 paper asked the same conservation law again as a fill in the blank. So learn the statement, the pole rule for direction, and the one word: energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpei-lenz",
      name: "Lenz's law and the direction of the induced current",
      intuition:
        "An induced current always pushes back against whatever you are doing to the coil. Bring a magnet's pole closer and the coil makes the same kind of pole on its near face, so the two repel. Take the magnet away and the coil makes the opposite pole, so it tries to hold the magnet back. The coil never helps the change along; it always resists it.",
      definition:
        "- **Statement:** the polarity of the induced emf is such that it tends to produce a current which **opposes the change in magnetic flux** that produced it.\n" +
        "- It is the **minus sign** in Faraday's law, \\(\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}\\). When both laws are asked, write Faraday's law for the size of the emf and Lenz's law for its direction.\n" +
        "- **North pole moved towards a coil:** the flux rises, so the face of the coil nearest the magnet becomes a north pole and repels it. The current is anticlockwise as seen by an observer on the magnet's side.\n" +
        "- **North pole moved away:** the flux falls, so the near face becomes a south pole and attracts the magnet. The current is clockwise as seen from the magnet's side.\n" +
        "- **Pole rule for a face of a loop:** looking at the face, an anticlockwise current makes it a north pole and a clockwise current makes it a south pole.\n" +
        "- With a south pole the directions reverse: an approaching south pole gives a clockwise current (a south face) as seen from the magnet.\n" +
        "- In an open circuit no current flows, but an emf is still induced across the ends, and Lenz's law gives its polarity.",
      formula: {
        label: "Lenz's law as the sign in Faraday's law",
        latex: "\\varepsilon = -N\\frac{d\\Phi_B}{dt}",
      },
      authoredExample: {
        prompt:
          "A bar magnet is held with its north pole facing a closed coil and is then pulled away from the coil. Which pole forms on the face of the coil nearest the magnet, and in which direction does the induced current flow as seen from the magnet's side?",
        steps: [
          "As the north pole moves away, the flux through the coil decreases.",
          "By Lenz's law the induced current opposes this decrease, so the coil tries to hold the magnet back by attracting it.",
          "To attract a north pole, the near face of the coil must be a south pole.",
          "A face shows a south pole when the current, seen from that side, is clockwise.",
        ],
        answer: "A south pole forms on the near face; the current is clockwise as seen from the magnet",
      },
      selfCheckExample: {
        prompt:
          "Two coils P and Q face each other on a common axis. The current in P is switched on and is growing. Is the current induced in Q in the same direction as the current in P or opposite to it?",
        steps: [
          "The growing current in P sends a growing flux through Q.",
          "The current in Q must oppose this growth, so it sets up a flux opposite to that of P.",
          "So the current in Q flows opposite to the current in P (the two coils repel).",
        ],
        answer: "Opposite to the current in P",
      },
      practiceSet: [
        { prompt: "Which sign in Faraday's equation stands for Lenz's law?", answer: "The minus sign" },
        { prompt: "Looking at one face of a loop, you see the current flowing clockwise. Which magnetic pole is that face?", answer: "A south pole" },
        { prompt: "The south pole of a magnet is moved away from a closed coil. Which pole appears on the coil's near face?", answer: "A north pole, which attracts the receding south pole" },
      ],
      pyqExampleId: "1f7ac9db-7a85-49c7-a800-7b012611af5b",
      traps: [
        {
          title: "Opposing the flux itself",
          body: "The induced current opposes the CHANGE in flux. When the flux is falling, the induced current acts to keep it up, so it then adds to the original flux rather than cancelling it.",
        },
        {
          title: "Clockwise with no viewing side",
          body: "'The current is clockwise' earns nothing on its own, since the same current is anticlockwise from the other side. Always say 'as seen from the magnet's side' or name the end of the coil.",
        },
        {
          title: "Wrong pole for a south pole",
          body: "Students learn the north-pole case and copy it. For an approaching SOUTH pole, the near face becomes a south pole (repulsion), and the current is clockwise as seen from the magnet.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpei-energy",
      name: "Why Lenz's law follows from conservation of energy",
      intuition:
        "Suppose the coil helped instead of resisting. A tiny nudge would pull the magnet in faster and faster, and the coil would heat up too, all for free. Nature does not give energy away. Because the coil resists, you have to do work to move the magnet, and that work is exactly what turns up as electrical energy and heat in the coil.",
      definition:
        "- Because the induced current opposes the motion of the magnet, a person must **do work** against a magnetic force to move it.\n" +
        "- This mechanical work becomes the electrical energy of the induced current and is finally given out as **Joule heat** in the coil.\n" +
        "- If the induced current helped the motion, the magnet would speed up after a gentle push and its kinetic energy would grow with no work done: a **perpetual-motion machine**, which cannot exist.\n" +
        "- So Lenz's law is a consequence of the **law of conservation of energy**.\n" +
        "- With an open circuit there is no current, so there is no opposing force and no work is needed, though an emf still appears.",
      authoredExample: {
        prompt:
          "A small bar magnet is dropped through a vertical copper ring. Will its acceleration while it passes near the ring be equal to g, more than g or less than g? Give the reason.",
        steps: [
          "As the magnet falls towards the ring, the flux through the ring increases, so a current is induced in the ring.",
          "By Lenz's law this current repels the approaching magnet; after it passes, the current attracts the leaving magnet.",
          "Both forces act upward on the magnet, against its motion.",
          "Part of its loss of potential energy goes into heating the ring, so it gains kinetic energy more slowly than in free fall.",
        ],
        answer: "Less than g, because the induced current in the ring opposes the fall",
      },
      selfCheckExample: {
        prompt:
          "A student pushes a magnet into a closed coil and does 0.06 J of work against the magnetic force. If there are no other losses, how much heat is produced in the coil by the induced current?",
        steps: [
          "The work done against the opposing force is turned into electrical energy of the induced current.",
          "This energy is given out as Joule heat in the coil, so the heat equals the work done.",
        ],
        answer: "0.06 J",
      },
      practiceSet: [
        { prompt: "Where does the work done in pushing a magnet into a closed coil finally go?", answer: "Into Joule heat produced by the induced current in the coil" },
        { prompt: "If the induced current helped the motion of a magnet instead of opposing it, what impossible machine could be built?", answer: "A perpetual-motion machine, giving energy without any work done" },
        { prompt: "A magnet is pushed into a coil whose ends are not joined. Does the student have to work against a magnetic force?", answer: "No. No current flows, so there is no opposing force, though an emf is induced across the ends" },
      ],
      pyqExampleId: "fb32f299-8461-44bf-928a-987d227b9f70",
      traps: [
        {
          title: "Charge or momentum chosen",
          body: "An MCQ on Lenz's law lists momentum, angular momentum, energy and charge. The law rests on conservation of ENERGY: the work done against the opposing force becomes electrical energy.",
        },
        {
          title: "Opposition counted as lost energy",
          body: "The opposing force does not destroy energy. The work you do against it reappears in full as electrical energy and then heat in the coil.",
        },
      ],
    },
  ],
};
