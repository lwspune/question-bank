import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PG_EARTH_NOTE: SubtopicNote = {
  subtopicName: "The Earth, its Interior and Rocks",
  title: "The Earth, its Interior and Rocks",
  oneLineDefinition:
    "How long the Earth takes to turn, what its longitudes measure, the layers of its interior, and which minerals the three kinds of rock hold.",
  whyItMatters:
    "Seven questions in the bank, four of them on rocks, minerals and soil. Learn the three rock types with the minerals each carries.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgpgea-motion",
      name: "Rotation and longitudes",
      intuition:
        "The exact figures here are fixed numbers of the Earth; the trap is always a number close to the right one.",
      definition:
        "- One rotation takes **23 hours 56 minutes 4.09 seconds**.\n" +
        "- Each longitude (a half-circle from pole to pole) is about **20,000 km** long.\n" +
        "- On the equator, one degree of longitude is about **111 km**, not 101 km.\n" +
        "- Indian Standard Time is **5 hours 30 minutes ahead** of world time, not behind.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["One rotation", "23 h 56 min 4.09 s"], pyqExampleId: "64915b22-1f3f-4628-9e46-3d8cd68eb006" },
          { cells: ["Length of a longitude", "About 20,000 km"], pyqExampleId: "59e24e1e-8e04-4f79-ae2d-a3a155e1076e" },
          { cells: ["One degree at the equator", "About 111 km"], pyqExampleId: "59e24e1e-8e04-4f79-ae2d-a3a155e1076e" },
          { cells: ["IST against world time", "5 h 30 min ahead"], pyqExampleId: "59e24e1e-8e04-4f79-ae2d-a3a155e1076e" },
        ],
      },
      pyqExampleId: "59e24e1e-8e04-4f79-ae2d-a3a155e1076e",
      selfCheckExample: {
        prompt: "Is Indian Standard Time ahead of or behind world (Greenwich) time?",
        steps: ["India is east of Greenwich.", "Places to the east see the sun earlier, so their clocks are ahead."],
        answer: "Ahead, by 5 hours 30 minutes.",
      },
      practiceSet: [
        { prompt: "How long is one rotation of the Earth?", answer: "23 hours 56 minutes 4.09 seconds" },
        { prompt: "About how long is one longitude?", answer: "20,000 km" },
      ],
      traps: [
        {
          title: "Ahead, not behind",
          body: "The statement that IST is 5 h 30 min **behind** world time is false; it is **ahead**.",
        },
        {
          title: "Four near-identical times",
          body: "All the options start with 23 hours; only **56 minutes 4.09 seconds** is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpgea-interior",
      name: "Layers of the Earth",
      intuition:
        "Daly's layers go from the brittle crust down through softer rock to the heavy core.",
      definition:
        "- Dr R.A. Daly's layers, outer to inner: **lithosphere** (शिलावरण), **asthenosphere**, **mesosphere**, **barysphere** (the core).",
      table: {
        columns: ["Order", "Layer"],
        rows: [
          { cells: ["1, outermost", "Lithosphere"], pyqExampleId: "a2fa2515-3a5f-440d-bb6c-f1553bf91c14" },
          { cells: ["2", "Asthenosphere"], pyqExampleId: "a2fa2515-3a5f-440d-bb6c-f1553bf91c14" },
          { cells: ["3", "Mesosphere"], pyqExampleId: "a2fa2515-3a5f-440d-bb6c-f1553bf91c14" },
          { cells: ["4, innermost", "Barysphere"], pyqExampleId: "a2fa2515-3a5f-440d-bb6c-f1553bf91c14" },
        ],
      },
      pyqExampleId: "a2fa2515-3a5f-440d-bb6c-f1553bf91c14",
      selfCheckExample: {
        prompt: "Which of Daly's layers is innermost?",
        steps: ["Bary means heavy.", "The heaviest material, the core, is at the centre."],
        answer: "The barysphere.",
      },
      practiceSet: [{ prompt: "Which layer lies just below the lithosphere?", answer: "The asthenosphere" }],
      traps: [
        {
          title: "Asthenosphere before mesosphere",
          body: "Going inward, the soft **asthenosphere** comes before the **mesosphere**.",
        },
        {
          title: "Mesosphere of the Earth, not the air",
          body: "Daly's **mesosphere** is a rock layer inside the Earth, not the atmospheric layer of the same name.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpgea-rocks",
      name: "Rocks, minerals and soil",
      intuition:
        "Each rock type is a factory for its own minerals: metals from molten rock, salts and lime from settled layers, mica from heat and pressure.",
      definition:
        "- **Igneous** rocks: iron, gold, copper. **Sedimentary**: limestone, gypsum. **Metamorphic**: mica, garnet.\n" +
        "- An **amygdaloidal** basalt (कुहरी बेसाल्ट) is a lava rock **with cavities**.\n" +
        "- Iron ores: **magnetite, hematite, limonite, siderite**. Lignite and anthracite are coal; dolomite is a carbonate.\n" +
        "- Soil conservation: **tree planting**, **terrace farming**, **flood control**. Desertification destroys soil.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Iron, gold, copper", "Igneous rocks"], pyqExampleId: "6e1e8b53-f709-4569-90dd-f0f159a0c04f" },
          { cells: ["Limestone, gypsum", "Sedimentary rocks"], pyqExampleId: "6e1e8b53-f709-4569-90dd-f0f159a0c04f" },
          { cells: ["Mica, garnet", "Metamorphic rocks"], pyqExampleId: "6e1e8b53-f709-4569-90dd-f0f159a0c04f" },
          { cells: ["Amygdaloidal rock", "Lava basalt with cavities"], pyqExampleId: "2524152d-74f3-47ad-a0b2-71d713e85b0a" },
          { cells: ["Iron ores", "Magnetite, hematite, limonite, siderite"], pyqExampleId: "05019d63-8510-47fc-b832-4a956dccb9cd" },
          { cells: ["Soil conservation", "Trees, terraces, flood control"], pyqExampleId: "3d7c0198-cd25-4691-9c2a-6ac8d7891abe" },
        ],
      },
      pyqExampleId: "6e1e8b53-f709-4569-90dd-f0f159a0c04f",
      selfCheckExample: {
        prompt: "Are mica and garnet found in metamorphic rocks?",
        steps: ["Heat and pressure grow new minerals in old rock.", "Mica schist and garnet schist are metamorphic rocks."],
        answer: "Yes.",
      },
      practiceSet: [
        { prompt: "In which rock type are limestone and gypsum found?", answer: "Sedimentary" },
        { prompt: "Is lignite an iron ore?", answer: "No, it is a coal" },
      ],
      traps: [
        {
          title: "Mica is in metamorphic rocks",
          body: "A statement says mica and garnet are **not** found in metamorphic rocks. That is the false statement.",
        },
        {
          title: "Desertification is not conservation",
          body: "Of the four in the list, **desertification** is the one that harms soil; leave it out.",
        },
      ],
    },
  ],
};
