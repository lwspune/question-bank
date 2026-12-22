import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_ME_OCCURRENCE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Occurrence and Distribution",
  title: "Mode of Occurrence and Distribution",
  oneLineDefinition:
    "Minerals sit inside rocks in five kinds of deposit, and the kind of rock decides which minerals you find there.",
  whyItMatters:
    "1 question. The 2025 paper asked, for 3 marks, the difference between igneous and sedimentary rocks. Give each rock how it forms, how it looks, an example and the minerals it holds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxme-rock-kinds",
      name: "Igneous, sedimentary and metamorphic rocks",
      intuition:
        "Think of candle wax. Melted wax that cools into a hard lump is like an igneous rock. Dust that settles in a jar, layer after layer, and then hardens is like a sedimentary rock. Press and heat either one for ages and it changes into something new: a metamorphic rock.",
      definition:
        "- **Igneous rocks** form when hot molten material from inside the earth (magma, or lava on the surface) cools and becomes solid. They are hard and made of crystals, with no layers and no fossils.\n" +
        "- **Sedimentary rocks** form when small pieces of rock, sand and remains settle in layers and slowly harden. You can see their layers, and they may hold fossils.\n" +
        "- **Metamorphic rocks** form when igneous or sedimentary rocks are changed by great heat and pressure. Clay turns into slate and limestone turns into marble.\n" +
        "- The kind of rock tells you where minerals sit. In igneous and metamorphic rocks they fill cracks as veins and lodes; in sedimentary rocks they lie in flat beds.",
      table: {
        columns: ["Point", "Igneous rock", "Sedimentary rock"],
        rows: [
          {
            cells: [
              "How it forms",
              "Molten magma or lava cools and turns solid",
              "Pieces of rock and sand settle in layers and harden over a long time",
            ],
            noteAmber: "Board 2025 asked this difference for 3 marks: give at least three points like these.",
          },
          {
            cells: ["How it looks", "Hard, made of crystals, no layers, no fossils", "In layers, usually softer, may hold fossils"],
          },
          { cells: ["Examples", "Granite, basalt", "Sandstone, limestone"] },
          {
            cells: [
              "Minerals in it",
              "Veins and lodes in its cracks: tin, copper, zinc, lead",
              "Beds or layers: coal, some iron ore, gypsum, potash salt, sodium salt",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In which two kinds of rock are minerals found as veins and lodes?",
        steps: [
          "Veins and lodes form when molten or gaseous minerals are pushed up through cavities and then set in cracks.",
          "Such cracks, faults and joints are found in igneous and metamorphic rocks.",
        ],
        answer: "In igneous and metamorphic rocks.",
      },
      practiceSet: [
        { prompt: "Name one igneous rock.", answer: "Granite (or basalt)" },
        { prompt: "Which kind of rock may carry fossils: igneous or sedimentary?", answer: "Sedimentary" },
        { prompt: "What does limestone change into under great heat and pressure?", answer: "Marble" },
      ],
      pyqExampleId: "c89cc92f-1405-46da-8861-842a9976d51f",
      traps: [
        {
          title: "Fossils in granite",
          body: "Igneous rocks come from molten material, so no plant or animal remains survive in them. Fossils are found in sedimentary rocks.",
        },
        {
          title: "Coal in the cracks of hard rock",
          body: "Coal lies in beds or layers of sedimentary rocks. Veins and lodes in igneous rocks give metals such as tin, copper, zinc and lead.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxme-five-deposits",
      name: "Five kinds of mineral deposit, and where India's minerals lie",
      intuition:
        "Minerals end up in five places: set in cracks of hard rock, laid flat in layers, left behind when a rock rots, carried into river sand, or dissolved in the sea. How a mineral lies decides how easy and costly it is to dig out.",
      definition:
        "- **Ore:** a mineral mixed with other elements, rich enough in the mineral that taking it out pays.\n" +
        "- **Veins and lodes:** in cracks of igneous and metamorphic rocks; the small ones are veins, the large ones lodes.\n" +
        "- **Beds or layers:** in sedimentary rocks; coal and some iron ore formed under long heat and pressure, while gypsum, potash salt and sodium salt formed by evaporation in dry regions.\n" +
        "- **Residual mass:** surface rock rots, its soluble parts wash away, and the ore is left. Bauxite forms like this.\n" +
        "- **Placer deposits:** in the sands of valley floors and at the foot of hills; they keep minerals that water does not corrode, such as gold, silver, tin and platinum.\n" +
        "- **Ocean waters:** common salt, magnesium and bromine come mostly from sea water; ocean beds are rich in manganese nodules.\n" +
        "**Where India's minerals lie:** the old rocks of the peninsula hold most of the coal, metallic minerals and mica; sedimentary rocks in Gujarat and Assam hold most of the petroleum; Rajasthan has many non-ferrous minerals; the northern alluvial plains have almost none.",
      formula: {
        label: "The five modes of occurrence",
        latex: "\\text{veins and lodes},\\ \\text{beds},\\ \\text{residual mass},\\ \\text{placer},\\ \\text{ocean waters}",
      },
      authoredExample: {
        prompt: "What are placer deposits? Name the minerals they usually hold.",
        steps: [
          "Placer deposits are alluvial deposits in the sands of valley floors and at the base of hills.",
          "They hold minerals that water cannot corrode, so the minerals survive being carried along by streams.",
          "The most important of these are gold, silver, tin and platinum.",
        ],
        answer: "Alluvial deposits in valley sands and at the foot of hills, holding minerals water does not corrode: gold, silver, tin and platinum.",
      },
      selfCheckExample: {
        prompt: "How does a residual mass of ore form, and which ore forms this way?",
        steps: [
          "The rocks at the surface break down and rot.",
          "The parts that dissolve are carried away by water.",
          "The weathered material left behind holds the ore. Bauxite forms this way.",
        ],
        answer: "Surface rocks decompose and lose their soluble parts, leaving the ore behind; bauxite.",
      },
      practiceSet: [
        { prompt: "What are the ocean beds rich in?", answer: "Manganese nodules" },
        { prompt: "Which state, with the old rock systems of the peninsula, has many non-ferrous minerals?", answer: "Rajasthan" },
        { prompt: "Name two salts that form by evaporation in dry regions.", answer: "Gypsum and potash salt (or sodium salt)" },
      ],
      traps: [
        {
          title: "Lodes as the small ones",
          body: "Veins are the smaller occurrences in rock cracks and lodes are the larger ones. Learn them in that order.",
        },
        {
          title: "The northern plains full of minerals",
          body: "The huge alluvial plains of north India have almost no economic minerals. Most minerals lie in the old rocks of the peninsula.",
        },
      ],
    },
  ],
};
