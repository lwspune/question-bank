import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_ME_LINES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field and Field Lines",
  title: "Magnets, Magnetic Field and Field Lines",
  oneLineDefinition:
    "A magnet has a north and a south pole, like poles repel and unlike poles attract, and its field is pictured by closed field lines that run from north to south outside the magnet and from south to north inside it.",
  whyItMatters:
    "4 questions. The 2023 paper asked, as a blank, what like poles do, and why two field lines never intersect. The 2024 paper asked for a drawing of the field lines of a bar magnet, and the 2026 MCQ asked which way the lines run inside the magnet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsme-pole-rules",
      name: "Poles of a magnet and the magnetic field",
      intuition:
        "Hang a bar magnet freely and one end always swings to point north. That end is its north pole. Bring two magnets close and you can feel the push or the pull between their ends long before they touch: the space around a magnet where this force acts is its magnetic field.",
      definition:
        "- A freely hung magnet points north and south. The end pointing north is the **north-seeking pole (north pole)**, the other the **south pole**.\n" +
        "- **Like poles repel** each other; **unlike poles attract** each other.\n" +
        "- The region around a magnet where its force can be detected is its **magnetic field**. It has both size and **direction**.\n" +
        "- A **compass needle** is a small bar magnet. Its north end shows the direction of the field at the place where it is kept.",
      table: {
        columns: ["Poles brought close", "What happens"],
        rows: [
          { cells: ["North and north", "They repel"] },
          { cells: ["South and south", "They repel"] },
          { cells: ["North and south", "They attract"] },
        ],
      },
      practiceSet: [
        { prompt: "What do unlike poles of two magnets do when brought close?", answer: "They attract each other" },
        { prompt: "Why does a compass needle deflect near a bar magnet?", answer: "The needle is itself a small magnet, and the field of the bar magnet pushes and pulls its poles" },
        { prompt: "What is meant by the magnetic field of a magnet?", answer: "The region around the magnet in which its force can be detected" },
      ],
      pyqExampleId: "7c734445-5aab-4272-a542-232cdd8ce1b2",
      traps: [
        {
          title: "Like poles attracting",
          body: "Like poles push apart. Only unlike poles, north with south, pull together.",
        },
        {
          title: "The field with no direction",
          body: "A magnetic field has a direction as well as a size. The north end of a compass needle shows that direction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsme-line-picture",
      name: "Field lines of a bar magnet and their properties",
      intuition:
        "Iron filings sprinkled around a bar magnet settle into curved lines from one end to the other. These lines are a picture of the field: they show its direction, and how close they crowd shows how strong it is.",
      definition:
        "- **Field lines** are drawn to show a magnetic field. The direction of a line at a point is the way the north end of a compass needle points there.\n" +
        "- Outside the magnet the lines run from the **north pole to the south pole**. Inside the magnet they run from the **south pole to the north pole**. So every field line is a **closed curve**.\n" +
        "- Where the lines are **closer together**, the field is **stronger**: near the poles.\n" +
        "- **No two field lines cross.** If they did, a compass needle at the crossing point would have to point in two directions at once, which is not possible.\n" +
        "- **Drawing it:** a rectangle marked N and S, closed curves leaving N and entering S on both sides, an arrow on each line, and the lines crowded at the two ends.",
      table: {
        columns: ["Property", "What it shows"],
        rows: [
          { cells: ["Direction outside the magnet", "North pole to south pole"] },
          { cells: ["Direction inside the magnet", "South pole to north pole"] },
          { cells: ["Closed curves", "Each line runs outside and back through the magnet"] },
          { cells: ["Never cross", "The field has only one direction at a point"], pyqExampleId: "953d3ccb-ca74-4434-951f-6b00c25ff268", noteAmber: "Board 2023 asked why two field lines do not intersect." },
          { cells: ["Crowded lines", "A stronger field, as near the poles"], pyqExampleId: "7167b5a2-11fe-487e-a0ef-b02e29efc7d1", noteAmber: "Board 2024 asked for this diagram: show arrows and crowding." },
        ],
      },
      practiceSet: [
        { prompt: "Where is the field of a bar magnet strongest, and how do field lines show it?", answer: "Near the poles, where the lines are closest together" },
        { prompt: "Outside a bar magnet, from which pole do field lines come out?", answer: "From the north pole" },
        { prompt: "How is the direction of a field line at a point found?", answer: "It is the direction in which the north end of a compass needle points there" },
      ],
      pyqExampleId: "43ece775-2581-4760-9b3b-086369b871dc",
      traps: [
        {
          title: "North to south inside the magnet too",
          body: "North to south holds only outside. Inside the magnet the lines go from south to north, which is how each line closes on itself.",
        },
        {
          title: "Lines with no arrows",
          body: "A field-line diagram without arrows shows shape but not direction, and loses the mark. Put an arrow on every line.",
        },
        {
          title: "East and west in the options",
          body: "Field lines run between the poles of the magnet. East and west have nothing to do with their direction inside it.",
        },
      ],
    },
  ],
};
