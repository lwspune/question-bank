import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_ME_LINES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field and Field Lines",
  title: "Magnets, Magnetic Field and Field Lines",
  oneLineDefinition:
    "The space round a magnet where its force can be felt is its magnetic field; field lines show it, running from the north pole to the south pole outside the magnet, never crossing, and crowding where the field is strong.",
  whyItMatters:
    "2 questions, one each from 2024 and 2025. The 2025 MCQ asked which way a freely hanging magnet comes to rest, and the 2024 written answer asked for two properties of magnetic field lines.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsme-magnet-field",
      name: "A magnet, its poles and its field",
      intuition:
        "Hang a bar magnet from a thread and let it settle. However often you turn it, it swings back to point the same way: one end to the north, the other to the south. The earth itself acts like a huge magnet that lines it up.",
      definition:
        "- Every magnet has two poles. The end that points north when the magnet hangs freely is the **north-seeking pole** (N); the other is the **south-seeking pole** (S).\n" +
        "- **Like poles repel** each other and **unlike poles attract**.\n" +
        "- A magnet that hangs freely comes to rest in the **north-south direction**, because the earth behaves like a magnet.\n" +
        "- A **compass needle** is a small bar magnet, so it also points north and south.\n" +
        "- **Magnetic field:** the region round a magnet in which its force can be detected. It has both **size and direction**.\n" +
        "- The direction of the field at a point is the way the **north pole of a compass** placed there points.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["North pole", "The end of a freely hanging magnet that points north"] },
          { cells: ["Magnetic field", "The region round a magnet where its force acts"] },
          { cells: ["Direction of the field", "The way a compass's north pole points at that place"] },
        ],
      },
      practiceSet: [
        { prompt: "Two north poles are brought close. Do they attract or repel?", answer: "They repel" },
        { prompt: "Why does a compass needle point north and south?", answer: "It is a small magnet, and the earth acts like a magnet that lines it up" },
        { prompt: "How is the direction of a magnetic field at a point found?", answer: "It is the direction in which the north pole of a compass placed there points" },
      ],
      pyqExampleId: "bbaebdfc-4463-4309-adf2-1ee5e02f0547",
      traps: [
        {
          title: "East-west for a hanging magnet",
          body: "A freely hanging magnet never settles east-west or in any random direction. It always comes to rest north-south.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsme-line-properties",
      name: "Properties of magnetic field lines",
      intuition:
        "Sprinkle iron filings on paper over a bar magnet and tap it. The filings form curved paths from one pole to the other, thick near the ends and thin farther off. Those paths are the field lines made visible.",
      definition:
        "- **Field lines** are the paths along which a tiny north pole would move in a magnetic field.\n" +
        "- Outside the magnet they come **out of the north pole** and **go into the south pole**. Inside the magnet they run from south to north, so each line is a **closed curve**.\n" +
        "- **No two field lines ever cross.** If they did, a compass at the crossing would have to point two ways at once, which is impossible.\n" +
        "- Where the lines are **close together** the field is **strong** (near the poles); where they are far apart it is weak.\n" +
        "- The **tangent** to a field line at any point gives the direction of the field there.",
      table: {
        columns: ["Property", "Reason or meaning"],
        rows: [
          { cells: ["They never cross", "A point cannot have two field directions"] },
          { cells: ["They are closed curves", "Outside N to S, inside S to N"] },
          { cells: ["Crowded near the poles", "The field is strongest there"] },
        ],
      },
      practiceSet: [
        { prompt: "Where is the field of a bar magnet strongest, and how do the field lines show it?", answer: "Near the poles, where the field lines are crowded together" },
        { prompt: "Inside a bar magnet, in which direction do the field lines run?", answer: "From the south pole to the north pole" },
        { prompt: "Why can two magnetic field lines never cross?", answer: "At the crossing the field would have two directions, which is impossible" },
      ],
      pyqExampleId: "f308d1c0-41d3-4e38-82b3-dd5af79a5a90",
      traps: [
        {
          title: "A property with no reason",
          body: "\"Field lines do not cross\" earns more when you add why: a compass at that point would point in two directions at once.",
        },
        {
          title: "Lines start at N and stop at S",
          body: "Field lines do not end at the south pole. They continue through the magnet from S to N, so every line is a closed loop.",
        },
      ],
    },
  ],
};
