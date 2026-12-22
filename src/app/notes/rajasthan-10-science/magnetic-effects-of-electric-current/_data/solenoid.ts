import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_ME_SOLENOID_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Solenoid",
  title: "The Solenoid's Field and the Electromagnet",
  oneLineDefinition:
    "A solenoid, a long coil of many close turns, makes a field like a bar magnet's, uniform inside it; soft iron placed inside becomes an electromagnet.",
  whyItMatters:
    "3 questions. The field lines of a current-carrying solenoid were asked as a drawing twice, in 2024 (inside and around it) and in 2025. The 2026 paper asked what an electromagnet is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsme-coil-pattern",
      name: "Field lines of a current-carrying solenoid",
      intuition:
        "Stack many loops of wire side by side and their fields join up. The coil then behaves just like a bar magnet: one end acts as a north pole and the other as a south pole.",
      definition:
        "- A **solenoid** is a coil of many circular turns of insulated copper wire wrapped close together in the shape of a cylinder.\n" +
        "- Its field lines look like those of a **bar magnet**. One end acts as a **north pole** and the other as a **south pole**.\n" +
        "- **Inside** the solenoid the lines are **parallel straight lines**. This means the field is the **same at all points inside: it is uniform**.\n" +
        "- **Outside**, the lines leave the north end and curve round to enter the south end, forming closed loops.\n" +
        "- **Drawing it:** draw the turns of the coil, straight parallel arrows inside, curved arrows outside from N round to S, and mark the N and S ends.",
      table: {
        columns: ["Region", "Shape of the lines", "What it means"],
        rows: [
          { cells: ["Inside the solenoid", "Parallel straight lines, evenly spaced", "A uniform field, strong and the same everywhere"], pyqExampleId: "26a0e0d7-d6e2-4eb7-9b86-ce69eab505c4", noteAmber: "Board 2024 asked for the lines inside AND around the solenoid." },
          { cells: ["Outside the solenoid", "Curves from the N end round to the S end", "The coil acts like a bar magnet"] },
          { cells: ["The two ends", "Lines come out of one end and enter the other", "North pole where they leave, south pole where they enter"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a solenoid?", answer: "A coil of many circular turns of insulated copper wire wrapped close together in the shape of a cylinder" },
        { prompt: "What do parallel field lines inside a solenoid show?", answer: "The field is uniform: the same at all points inside" },
        { prompt: "Which magnet's field does the field of a solenoid look like?", answer: "A bar magnet's" },
      ],
      pyqExampleId: "f4fbb83e-05f2-4e33-bff4-758463e0e06f",
      traps: [
        {
          title: "Curved lines inside the coil",
          body: "Inside a solenoid the lines are straight and parallel. Drawing them curved hides the one fact the diagram is meant to show: a uniform field.",
        },
        {
          title: "No poles marked",
          body: "Mark the N and S ends of the solenoid on the diagram. The end the lines leave is north.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsme-iron-core",
      name: "The electromagnet",
      intuition:
        "The strong, even field inside a solenoid can magnetise anything magnetic put there. Slide in a soft iron bar and it turns into a strong magnet, but only while the current flows.",
      definition:
        "- The strong field inside a solenoid can magnetise a piece of magnetic material, such as **soft iron**, placed inside the coil.\n" +
        "- The magnet formed is an **electromagnet**: a core of soft iron wrapped round with a coil of insulated copper wire.\n" +
        "- It is a magnet only while the current flows. Its strength can be raised by a larger current or more turns.\n" +
        "- A permanent magnet keeps its magnetism without any current.",
      table: {
        columns: ["Point", "Electromagnet", "Permanent magnet"],
        rows: [
          { cells: ["Made from", "Soft iron core inside a current-carrying coil", "A magnetic material magnetised once, such as a bar magnet"] },
          { cells: ["When it is a magnet", "Only while the current flows", "All the time"] },
          { cells: ["Strength", "Can be changed with the current or the number of turns", "Fixed"] },
        ],
      },
      practiceSet: [
        { prompt: "Which material is used for the core of an electromagnet?", answer: "Soft iron" },
        { prompt: "What happens to an electromagnet when the current is switched off?", answer: "It stops being a magnet" },
        { prompt: "Give one way to make an electromagnet stronger.", answer: "Increase the current (or the number of turns of the coil)" },
      ],
      pyqExampleId: "d433fd2f-6de9-40db-ad78-1777a5641edc",
      traps: [
        {
          title: "Leaving out the current",
          body: "An electromagnet is soft iron inside a CURRENT-CARRYING coil. Without the current there is no magnet, so the definition must say so.",
        },
        {
          title: "Saying it stays a magnet",
          body: "A soft iron electromagnet loses its magnetism when the current is switched off. That is what makes it useful: it can be turned on and off.",
        },
      ],
    },
  ],
};
