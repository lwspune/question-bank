import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PH_LANDFORMS_NOTE: SubtopicNote = {
  subtopicName: "Landforms",
  title: "Landforms",
  oneLineDefinition:
    "Mountains, plateaus and plains are the major landforms, and rivers, wind and glaciers keep wearing the land away and building new landforms such as ox bow lakes, mushroom rocks and moraines.",
  whyItMatters:
    "Six questions are on this page, all EASY. Three are on rivers and major landforms (the mouth of a river, where ox bow lakes form, the plateau as a storehouse of minerals) and three on weathering and the work of wind and ice (weathering, mushroom rocks, moraines).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9phla-rivers",
      name: "Rivers and the major landforms",
      intuition:
        "Follow a river from the hills to the sea. In the hills it falls fast and cuts deep; on the plain it slows down, swings in big bends and drops its mud; at the sea it splits and builds new land.",
      definition:
        "- The **mountain**, the **plateau** and the **plain** are the three major landforms.\n" +
        "- A **plateau** is raised land with a more or less **flat top** and often steep sides. Plateaus are rich in minerals, so they are called **storehouses of minerals**. The Chota Nagpur plateau has iron, coal and manganese.\n" +
        "- On a plain a river makes big bends called **meanders**. A meander cut off from the river becomes an **ox bow lake**.\n" +
        "- In floods a river spreads fine soil to make a **flood plain**, and raised banks called **levees**.\n" +
        "- The **mouth** of a river is where it flows into a sea or lake. Near the mouth it splits into **distributaries** and builds a **delta**.",
      table: {
        columns: ["River word", "Meaning"],
        rows: [
          { cells: ["Source", "Where a river starts"] },
          { cells: ["Tributary", "A smaller stream that joins a river"] },
          { cells: ["Meander", "A large bend of a river on a plain"] },
          { cells: ["Ox bow lake", "A meander cut off from the river"] },
          { cells: ["Mouth", "Where a river flows into a sea or lake"] },
          { cells: ["Delta", "Land built of river deposits at the mouth"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is a smaller stream that joins a main river called?",
        steps: ["A stream that flows into a bigger river is its tributary."],
        answer: "A tributary",
      },
      practiceSet: [
        { prompt: "What are the large bends of a river on a plain called?", answer: "Meanders" },
        { prompt: "What is the landform built of river deposits at a river's mouth called?", answer: "A delta" },
        { prompt: "What are the raised banks a river builds in floods called?", answer: "Levees" },
        { prompt: "Name the three major landforms.", answer: "Mountains, plateaus and plains" },
      ],
      pyqExampleId: "bffb70b5-911a-4567-95ef-694dfa92a6ef",
      traps: [
        {
          title: "Mouth and delta are different",
          body: "The mouth is the place where the river meets the sea or lake. The delta is the landform the river builds there.",
        },
        {
          title: "Ox bow lakes need a river",
          body: "Ox bow lakes form from cut-off meanders, so they are found in river valleys and plains, not in deserts or glaciers.",
        },
        {
          title: "A plateau has a flat top",
          body: "A mountain rises to a peak. A plateau rises above the land around it but is flat on top.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9phla-agents",
      name: "Weathering, wind and ice",
      intuition:
        "Rocks crack in heat and cold, roots split them, and the pieces are carried off by water, wind or ice. Each carrier leaves its own landform where it drops its load.",
      definition:
        "- **Weathering** is the breaking up and decay of rocks on the earth's surface by temperature changes, frost, plants, animals and people.\n" +
        "- **Erosion** is the wearing away of the land by water, wind or ice. **Deposition** is the laying down of what they carry.\n" +
        "- **Wind** in deserts wears away the lower part of a rock faster than the top, leaving **mushroom rocks**. It also piles sand into **sand dunes**, and spreads fine sand over large areas as **loess**.\n" +
        "- **Glaciers** (rivers of ice) carve deep valleys. The rocks, sand and soil they carry are dropped as **moraines**.\n" +
        "- **Sea waves** cut sea caves, arches and stacks, and lay down sand as **beaches**.",
      table: {
        columns: ["Agent", "Landform it builds or cuts"],
        rows: [
          { cells: ["River", "Ox bow lake, flood plain, delta"] },
          { cells: ["Wind", "Mushroom rock, sand dune, loess"] },
          { cells: ["Glacier", "Moraine, deep glacial valley"] },
          { cells: ["Sea waves", "Sea cave, arch, stack, beach"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which agent piles sand into dunes in a desert?",
        steps: ["Sand dunes are built by the wind."],
        answer: "Wind",
      },
      practiceSet: [
        { prompt: "Does weathering carry rock pieces away, or break rocks where they are?", answer: "It breaks rocks where they are" },
        { prompt: "Which agent of erosion forms sea caves and stacks?", answer: "Sea waves" },
        { prompt: "What are the fine sand deposits spread by wind over large areas called?", answer: "Loess" },
        { prompt: "Which agent of erosion carves deep valleys high in the mountains?", answer: "Glaciers" },
      ],
      pyqExampleId: "99fccbdf-0737-4591-abed-e5ce4a71b772",
      traps: [
        {
          title: "Weathering and erosion",
          body: "Weathering breaks rocks where they are. Erosion carries the pieces away.",
        },
        {
          title: "Moraine is ice, loess is wind",
          body: "Glaciers drop moraines; wind spreads loess; rivers build flood plains; waves build beaches.",
        },
      ],
    },
  ],
};
