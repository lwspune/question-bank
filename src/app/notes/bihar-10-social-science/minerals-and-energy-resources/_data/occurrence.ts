import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_ME_OCCURRENCE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Occurrence and Distribution",
  title: "Mode of Occurrence and Distribution",
  oneLineDefinition:
    "Minerals sit in ores inside rocks, and India's minerals are spread unevenly: the old peninsular plateau holds most of them, the northern plains almost none.",
  whyItMatters:
    "1 question. The 2026 paper asked, as a one-mark MCQ, which region of India is not rich in minerals. Know where minerals are found and where they are not.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxme-what-mineral",
      name: "Mineral, rock and ore",
      intuition:
        "Think of a rock as a packet of mixed seeds. Each kind of seed is a mineral. When one kind of seed is so plentiful in a packet that it pays to sort it out, that packet is an ore.",
      definition:
        "- **Mineral:** a homogenous, naturally occurring substance with a definable internal structure. Minerals go from the hardest, diamond, to the softest, talc.\n" +
        "- **Rock:** a combination of minerals. Limestone is made of one mineral only; most rocks have several. Over 2000 minerals are known.\n" +
        "- **Ore:** a mineral mixed with other elements, with enough of the mineral in it to make mining worth the cost.\n" +
        "- The kind of formation an ore lies in decides how easy and how costly it is to mine.\n" +
        "- A deposit becomes a mine when three things suit: how rich the ore is, how easily it can be taken out, and how close the market is.",
      formula: {
        label: "When a mineral deposit becomes a mine",
        latex: "\\text{rich ore} + \\text{easy extraction} + \\text{market nearby} \\Rightarrow \\text{mine}",
      },
      authoredExample: {
        prompt: "Define an ore. When does a mineral deposit turn into a mine?",
        steps: [
          "An ore is an accumulation of a mineral mixed with other elements.",
          "Its mineral content must be high enough to make extraction pay.",
          "A deposit turns into a mine when the concentration of the ore, the ease of extraction and the nearness to the market all make it worth working.",
        ],
        answer:
          "An ore is a mineral mixed with other elements in a concentration worth extracting; a deposit becomes a mine when its richness, ease of extraction and nearness to market make it pay.",
      },
      selfCheckExample: {
        prompt: "Give one example of a rock made of a single mineral, and say what most rocks are made of.",
        steps: [
          "Limestone consists of a single mineral.",
          "Most rocks are made of several minerals in different proportions.",
        ],
        answer: "Limestone; most rocks are made of several minerals mixed in varying amounts.",
      },
      practiceSet: [
        { prompt: "Name the hardest and the softest mineral.", answer: "Diamond is the hardest; talc is the softest." },
        { prompt: "What is a mineral mixed with other elements, worth mining, called?", answer: "An ore" },
      ],
      traps: [
        {
          title: "Rock and mineral used as the same word",
          body: "A rock is a mixture of minerals. A mineral is one homogenous substance with a fixed internal structure. Keep the two apart in a definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxme-where-found",
      name: "Where minerals occur, and where India has them",
      intuition:
        "Minerals collect in five kinds of place inside the earth and the sea. On India's map, the old hard rocks of the plateau are the treasure house, while the soft river soil of the north hides almost nothing.",
      definition:
        "**Five modes of occurrence:**\n" +
        "- **Veins and lodes** in cracks, crevices, faults and joints of igneous and metamorphic rocks: tin, copper, zinc, lead. Veins are the smaller ones, lodes the larger.\n" +
        "- **Beds or layers** in sedimentary rocks: coal and some iron ore; gypsum, potash salt and sodium salt form by evaporation in dry regions.\n" +
        "- **Residual mass** left when surface rocks rot and the soluble parts wash away: bauxite.\n" +
        "- **Placer deposits** in the sands of valley floors and at the foot of hills: gold, silver, tin, platinum.\n" +
        "- **Ocean waters:** common salt, magnesium and bromine; the ocean bed has manganese nodules.\n" +
        "**Distribution in India:**\n" +
        "- Peninsular rocks hold most of the coal, metallic minerals, mica and many non-metallic minerals.\n" +
        "- Sedimentary rocks on the flanks of the peninsula, in Gujarat and Assam, hold most of the petroleum.\n" +
        "- Rajasthan has many non-ferrous minerals.\n" +
        "- The vast alluvial plains of north India are almost devoid of economic minerals.",
      table: {
        columns: ["Region", "Minerals", "Why"],
        rows: [
          {
            cells: [
              "Peninsular plateau (Chota Nagpur and others)",
              "Most coal, metallic minerals, mica",
              "Old igneous and metamorphic rocks with long time to form minerals",
            ],
          },
          {
            cells: ["Gujarat and Assam", "Most of the petroleum", "Sedimentary rocks on the western and eastern flanks"],
          },
          { cells: ["Rajasthan", "Many non-ferrous minerals", "Rock systems of the peninsula"] },
          {
            cells: [
              "Northern alluvial plains (Gangetic plain)",
              "Almost no economic minerals",
              "Made of river-laid alluvium, not of mineral-bearing rock",
            ],
            noteAmber: "Board 2026 asked which region is not rich in minerals: this is the row.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "How is bauxite formed?",
        steps: [
          "Surface rocks rich in aluminium silicates decompose.",
          "The soluble parts are removed by water.",
          "The weathered mass left behind holds the ore: bauxite forms this way.",
        ],
        answer: "As a residual mass, when surface rocks decompose and their soluble parts are washed away.",
      },
      practiceSet: [
        { prompt: "Which minerals are found in placer deposits?", answer: "Gold, silver, tin and platinum" },
        { prompt: "Name three minerals taken largely from ocean water.", answer: "Common salt, magnesium and bromine" },
        { prompt: "Which plateau of India is called a storehouse of minerals?", answer: "The Chota Nagpur plateau" },
      ],
      pyqExampleId: "d9ca3413-a4cf-4621-93da-bdaaf9063a8e",
      traps: [
        {
          title: "Picking a plateau as the poor region",
          body: "Plateaus such as Chota Nagpur are made of hard old rock that holds minerals. The region poor in minerals is the river-laid Gangetic plain of the north.",
        },
        {
          title: "Lodes smaller than veins",
          body: "Veins are the smaller occurrences in rock cracks and lodes are the larger ones.",
        },
      ],
    },
  ],
};
