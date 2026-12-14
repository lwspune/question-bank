import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_ME_FIELD_LINES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field and Field Lines",
  title: "Magnetic Field and Field Lines",
  oneLineDefinition:
    "A magnet acts on a compass or iron filings in the region around it, its magnetic field; field lines map that field, leaving the north pole and entering the south pole outside the magnet, closing inside it, crowding where the field is strong and never crossing.",
  whyItMatters:
    "28 questions, twenty-three of them from the board papers. The properties of field lines were asked every year from 2022 to 2026, often as an assertion-reason item on why two lines never cross; the iron-filings and compass activities came as case-based sets in 2022 and 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsme-magnetic-field",
      name: "Magnets, the compass and the magnetic field",
      intuition:
        "A compass needle is a tiny bar magnet on a pivot. Wherever you put it, it turns to line up with whatever magnetic field acts there, so moving it around a magnet lets you map the field point by point.",
      definition:
        "- A freely suspended bar magnet sets itself in the **north-south direction**. The end pointing north is its **north pole**, the other its **south pole**. Like poles repel and unlike poles attract.\n" +
        "- The **magnetic field** is the region around a magnet in which its force can be detected. It has both **magnitude and direction**.\n" +
        "- A **compass needle** is a small bar magnet. Near a magnet it is deflected and lines up along the field at that point; its north end points along the field.\n" +
        "- **Iron filings** sprinkled on paper over a bar magnet and tapped gently arrange themselves along curved lines from pole to pole: this pattern shows the field lines.\n" +
        "- **Tracing with a compass**: place the compass near the north pole, mark the two ends of the needle, move the compass so its south end sits on the mark of its north end, and repeat until you reach the south pole. Join the marks to get one field line.\n" +
        "- A compass kept in a **strong external field** lines up with that field, not with the earth's north-south direction.\n" +
        "- Magnetic fields are produced by a **magnet** and by a **current-carrying conductor**.",
      table: {
        columns: ["Observation", "What it tells you"],
        rows: [
          { cells: ["Compass needle deflects near a magnet", "A magnetic field acts there"] },
          { cells: ["North end of the needle points one way", "That is the direction of the field at that point"] },
          { cells: ["Iron filings crowd near the poles", "The field is strongest at the poles"] },
          { cells: ["Needle in a strong field ignores the earth", "It lines up with the strongest field acting on it"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does a compass needle get deflected near a bar magnet?", answer: "The needle is a small magnet; the magnet's field exerts forces on its poles and turns it along the field" },
        { prompt: "Which end of a compass needle points along the direction of the field?", answer: "Its north end" },
        { prompt: "Name two ways of producing a magnetic field.", answer: "A permanent magnet, and a current-carrying conductor (an electromagnet)" },
        { prompt: "A compass is placed close to a strong magnet. Does it still point to geographic north?", answer: "No; it lines up with the magnet's field" },
      ],
      pyqExampleId: "6eb9304c-04d6-4074-852c-faa2bfedee7b",
      traps: [
        {
          title: "A compass always points north",
          body: "Only when no other field is around. In a strong external field the needle lines up with that field (board 2026 assertion-reason items).",
        },
        {
          title: "Field lines inside the magnet run north to south",
          body: "Outside the magnet they run from N to S; inside they run from S to N, so each line is a closed loop (board 2025).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsme-field-line-properties",
      name: "Properties of magnetic field lines",
      intuition:
        "Field lines are a drawing convention with rules: an arrow on every line gives the direction, and how tightly the lines are packed gives the strength. Two lines crossing would give a point two directions at once, which a compass cannot obey.",
      definition:
        "- Field lines **emerge from the north pole** and **merge at the south pole** outside the magnet; inside the magnet they go from **south to north**. They are **closed curves**.\n" +
        "- The direction of the field at a point is the direction of the **tangent** to the field line there, the way the north end of a compass would point.\n" +
        "- The **closer** the lines, the **stronger** the field. They are most crowded near the poles.\n" +
        "- **No two field lines ever intersect.** At a crossing the field would have two directions, and a compass needle would have to point two ways at once, which is impossible.\n" +
        "- A **uniform field** is drawn as **equally spaced parallel straight lines** with arrows all the same way.\n" +
        "- By convention lines start at N and end at S because they show the path a free north pole would follow: repelled by N, attracted to S.",
      table: {
        columns: ["Property", "Reason or meaning"],
        rows: [
          { cells: ["Leave N, enter S (outside)", "The path a free north pole would take"] },
          { cells: ["Closed curves", "Inside the magnet they run S to N"] },
          { cells: ["Never cross", "A point cannot have two field directions"] },
          { cells: ["Crowded lines", "Stronger field"] },
          { cells: ["Parallel, equally spaced", "Uniform field"] },
        ],
      },
      practiceSet: [
        { prompt: "Why don't two magnetic field lines intersect?", answer: "At the crossing the field would have two directions, so a compass needle would point two ways at once, which is impossible" },
        { prompt: "How is the relative strength of a field shown by field lines?", answer: "By how close together the lines are: closer lines, stronger field" },
        { prompt: "Draw (in words) a uniform magnetic field.", answer: "Equally spaced parallel straight lines with arrows all in one direction" },
        { prompt: "What is the direction of field lines inside a bar magnet?", answer: "From the south pole to the north pole" },
      ],
      pyqExampleId: "244e2f12-8f34-4a89-8711-a2c7c4daeace",
      traps: [
        {
          title: "A true reason that does not explain",
          body: "In assertion-reason items on why lines never cross, a reason that only says the field has magnitude and direction, or only defines a field line, is true but does not explain; the explanation is that a point cannot have two directions (board 2023 and 2025).",
        },
        {
          title: "Arrows left off the lines",
          body: "A field-line diagram without arrows, or with arrows from S to N outside the magnet, loses the marks for direction.",
        },
      ],
    },
  ],
};
