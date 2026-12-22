import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Water",
  title: "Properties of Water: Thermal Buffer, Hydrogen Bonds and Capillarity",
  oneLineDefinition:
    "How much of a plant cell is water, why water is inert, neutral and a thermal buffer, and which forces let it rise through the xylem.",
  whyItMatters:
    "8 questions: seven from the 2026 shifts and one from 2025, every one EASY. The shifts ask the share of water in plant cells (90 to 95%), why water acts as a thermal buffer, what pure water is NOT (acidic), which bond is behind its properties, and the forces behind capillarity, asked four times with specific heat or pH as the odd one out.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-water-nature",
      name: "What water is and why it steadies temperature",
      intuition:
        "Water is a quiet, neutral liquid that soaks up a lot of heat before it warms. That makes it the plant's carrier for dissolved salts and food, and its shock absorber against heat and cold.",
      definition:
        "- Water makes up about **90 to 95%** of most plant cells and tissues, and keeps cells turgid and in shape.\n" +
        "- At room temperature it is a **liquid** and the **best solvent** for most solutes.\n" +
        "- Pure water is an **inert, inorganic** compound with a **neutral pH** (7). It is never acidic or basic in the pure form.\n" +
        "- It is the medium for the cell's biochemical reactions and a raw material of photosynthesis.\n" +
        "- It has a **high specific heat**, a **high heat of vaporization** and a **high heat of fusion**. All three together make it a **thermal buffer**.\n" +
        "- Every one of these properties comes from **hydrogen bonds** between water molecules.",
      table: {
        columns: ["Property", "Value or kind", "What it does for the plant"],
        rows: [
          {
            cells: ["Share of plant cells and tissues", "About 90 to 95%", "Keeps cells turgid and shaped"],
            noteAmber: "9 April 2025 Shift I gave 50 to 60, 65 to 70 and 75 to 85 as the wrong ranges.",
            pyqExampleId: "a23c522d-0e93-4191-b1df-1a3a01a76443",
          },
          { cells: ["Nature of pure water", "Inert, inorganic, neutral pH", "Best medium to carry minerals and food"], pyqExampleId: "8d1072e9-0d67-471a-a726-5ea9498b6160" },
          { cells: ["Specific heat, heat of vaporization, heat of fusion", "All three high", "Thermal buffer"] },
          { cells: ["Bond between molecules", "Hydrogen bond", "Source of all the properties above"], pyqExampleId: "94edd408-c256-42f4-8625-7749a7545587" },
        ],
      },
      pyqExampleId: "208ede03-3a17-4966-a983-2293f730cb33",
      selfCheckExample: {
        prompt: "Why is water the best medium for carrying dissolved minerals and food through a plant?",
        steps: [
          "It is a liquid at room temperature and dissolves most solutes.",
          "In the pure form it is inert and neutral, so it does not react with what it carries.",
        ],
        answer: "It is the best solvent and, being inert and neutral, it carries solutes without changing them.",
      },
      practiceSet: [
        { prompt: "Name the bond between water molecules that gives water its special properties.", answer: "The hydrogen bond" },
        { prompt: "Is pure water acidic, basic or neutral?", answer: "Neutral (pH 7)" },
        { prompt: "Water forms roughly what share of most plant cells and tissues?", answer: "About 90 to 95%" },
        { prompt: "Water is called the best solvent. Why does that matter for transport in a plant?", answer: "Minerals and food travel dissolved in it" },
      ],
      traps: [
        {
          title: "'Only' kills the thermal buffer option",
          body: "Options such as 'high specific heat **only**' or 'low heat of vaporization only' look safe to a hurried student. Water is a thermal buffer because **all three** values are **high**: specific heat, heat of vaporization and heat of fusion.",
        },
        {
          title: "Pure water is not acidic",
          body: "A 'NOT' stem lists inert, neutral, acidic and inorganic. Pure water is inert, neutral and inorganic, so **acidic** is the odd one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-capillarity-forces",
      name: "The forces behind capillarity in xylem",
      intuition:
        "Water molecules hold hands with each other (cohesion) and grip the xylem wall (adhesion), while the surface behaves like a stretched skin (surface tension). Together they let a thin water column creep upward.",
      definition:
        "- **Cohesion:** attraction between **like** molecules, water to water.\n" +
        "- **Adhesion:** attraction between **unlike** molecules, water to the lignified xylem wall.\n" +
        "- **Surface tension** of water is high.\n" +
        "- **Capillarity** in xylem tracheids and vessels comes from surface tension together with cohesion and adhesion. Water rises easily through the conducting elements because of these three.\n" +
        "- Specific heat, heat of vaporization and pH play **no part** in capillarity.",
      table: {
        columns: ["Force", "Attraction between", "Role in rise of water"],
        rows: [
          { cells: ["Cohesion", "Water and water", "Keeps the column unbroken"], pyqExampleId: "81e24f28-7abc-4600-90c5-5664a6ee49cf" },
          { cells: ["Adhesion", "Water and xylem wall", "Holds the column to the wall"], pyqExampleId: "3a54d61a-0512-41b2-81af-515702cdd49a" },
          {
            cells: ["Surface tension", "Molecules at the water surface", "Lets water climb narrow tubes"],
            noteAmber: "26 April 2026 Shift I: high specific heat was the one property that does NOT cause capillary rise.",
            pyqExampleId: "a634afec-55e9-4481-908a-bebcc82156e2",
          },
        ],
      },
      pyqExampleId: "c36404ca-c295-4f4f-a9e4-e874d445f9f4",
      selfCheckExample: {
        prompt: "Two glass tubes, one narrow and one wide, stand in the same dish of water. In which does the water rise higher, and why?",
        steps: [
          "Capillary rise comes from surface tension, cohesion and adhesion acting at the wall.",
          "The narrower the tube, the greater the height to which these forces raise the column.",
        ],
        answer: "In the narrow tube.",
      },
      practiceSet: [
        { prompt: "Attraction between water molecules and the xylem wall is called ...", answer: "Adhesion" },
        { prompt: "Attraction between one water molecule and another is called ...", answer: "Cohesion" },
        { prompt: "Name the three properties of water that together cause capillarity.", answer: "Surface tension, cohesion and adhesion" },
        { prompt: "Through which two kinds of conducting elements of xylem does water rise?", answer: "Tracheids and vessels" },
      ],
      traps: [
        {
          title: "All three, never one",
          body: "Options like 'surface tension only' or 'adhesive forces only' are set to catch a student who remembers one force. Capillarity needs **surface tension, cohesion and adhesion together**.",
        },
        {
          title: "Cohesion and adhesion swapped",
          body: "**Co**hesion is between **co**mrades (water to water); **ad**hesion is water **added** to the wall. A swapped pair is a common wrong option.",
        },
      ],
    },
  ],
};
