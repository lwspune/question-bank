import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_GP_OCCURRENCE_NOTE: SubtopicNote = {
  subtopicName: "Occurrence of Metals",
  title: "Occurrence of Metals: Minerals, Ores and Their Formulas",
  oneLineDefinition:
    "A mineral is any natural substance containing a metal; an ore is a mineral from which the metal can be extracted profitably, so every ore is a mineral but not every mineral is an ore; unreactive metals like gold occur free.",
  whyItMatters:
    "6 questions: two from 2023 and four from 2024. A 2024 short answer asks the names and formulas of two iron ores. The MCQs ask the oxide ore of iron, what pyrolusite is an ore of (2023), the ore with two metals, the metal found free, and whether all ores are minerals (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcgp-ores",
      name: "Common ores and their formulas",
      intuition:
        "Group each ore by its type, oxide, carbonate or sulphide, and the later steps follow: sulphides are roasted, carbonates calcined, and oxides go straight to reduction.",
      definition:
        "- **Iron:** haematite Fe₂O₃ (chief oxide ore), magnetite Fe₃O₄, limonite Fe₂O₃·3H₂O, siderite FeCO₃, iron pyrites FeS₂.\n" +
        "- **Copper:** copper pyrites CuFeS₂ (two metals), copper glance Cu₂S, malachite CuCO₃·Cu(OH)₂, cuprite Cu₂O.\n" +
        "- **Aluminium:** bauxite Al₂O₃·xH₂O; cryolite Na₃AlF₆.\n" +
        "- **Zinc:** zinc blende ZnS, calamine ZnCO₃. **Lead:** galena PbS.\n" +
        "- **Manganese:** pyrolusite MnO₂.",
      table: {
        columns: ["Ore", "Formula", "Metal", "Type"],
        rows: [
          { cells: ["Haematite", "Fe₂O₃", "Iron", "Oxide"] },
          { cells: ["Copper pyrites", "CuFeS₂", "Copper (and iron)", "Sulphide"] },
          { cells: ["Bauxite", "Al₂O₃·xH₂O", "Aluminium", "Oxide"] },
          { cells: ["Zinc blende", "ZnS", "Zinc", "Sulphide"] },
          { cells: ["Pyrolusite", "MnO₂", "Manganese", "Oxide"] },
        ],
      },
      practiceSet: [
        { prompt: "Which metal is extracted from bauxite?", answer: "Aluminium" },
        { prompt: "What is the formula of galena?", answer: "PbS" },
        { prompt: "Which ore of iron is a carbonate?", answer: "Siderite, FeCO₃" },
      ],
      pyqExampleId: "bc97d795-26a7-49eb-b717-38b8dc94b024",
      traps: [
        {
          title: "Pyrolusite as an ore of magnesium",
          body: "Pyrolusite is MnO₂, an ore of MANGANESE. The names look alike; the metals do not.",
        },
        {
          title: "Siderite or pyrites as the oxide ore",
          body: "Siderite is a carbonate and pyrites a sulphide. The oxide ores of iron are haematite and magnetite.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcgp-minerals",
      name: "Minerals against ores, and native metals",
      intuition:
        "Whether a mineral counts as an ore is a money question: is there enough metal, and is it easy enough to get out? Gold needs no extraction at all, because it is too unreactive to combine with anything.",
      definition:
        "- **Mineral:** a naturally occurring substance containing a metal.\n" +
        "- **Ore:** a mineral from which the metal can be extracted **conveniently and profitably**. All ores are minerals; not all minerals are ores (clay contains aluminium but bauxite is its ore).\n" +
        "- **Gangue:** the earthy impurities that come with the ore.\n" +
        "- **Native (free) state:** very unreactive metals: **gold**, platinum, and sometimes silver and copper.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Mineral", "Any natural metal compound", "Clay (contains Al)"] },
          { cells: ["Ore", "Mineral worth extracting from", "Bauxite"] },
          { cells: ["Native metal", "Found free, uncombined", "Gold"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is clay not used as an ore of aluminium?", answer: "Extracting aluminium from it is not profitable" },
        { prompt: "Name a metal besides gold that occurs native.", answer: "Platinum" },
        { prompt: "Is clay a mineral of aluminium?", answer: "Yes, but not an ore of it" },
      ],
      pyqExampleId: "fae2fbb7-0e05-42e4-986d-ed3f7f0ba6d4",
      traps: [
        {
          title: "All minerals are ores",
          body: "It is the other way round: every ore is a mineral, but only some minerals are worth extracting from.",
        },
      ],
    },
  ],
};
