import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_ME_OCCURRENCE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Occurrence and Distribution",
  title: "How Minerals Occur and Where India Has Them",
  oneLineDefinition:
    "Minerals are found in veins, in rock layers, in weathered residue, in river sands and in the sea, and India's share of them is unevenly spread.",
  whyItMatters:
    "10 questions. Board papers of 2024 to 2026 asked the forms of occurrence as long answers, igneous and metamorphic rocks and ocean minerals as separate short answers, an assertion-reason item on placer deposits and the uneven spread of minerals.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxme-rock-forms",
      name: "Veins, layers and residual deposits",
      intuition:
        "Hot liquid squeezed into a cracked wall hardens as thin streaks. Mud and sand settling in a lake pile up as sheets. Rain washing a rock for ages takes the soft part away and leaves a crust behind.",
      definition:
        "- **Veins and lodes:** in cracks, crevices, faults and joints of igneous and metamorphic rocks. Small ones are veins, large ones lodes. Molten, liquid or gas minerals rise, cool and solidify. Examples: tin, copper, zinc, lead.\n" +
        "- **Beds or layers:** in sedimentary rocks, laid down in horizontal strata. Coal and some iron ore formed under long heat and pressure. Gypsum, potash salt and sodium salt formed by evaporation in dry areas.\n" +
        "- **Residual mass:** surface rock decomposes, soluble parts are removed and weathered material with ore remains. Example: bauxite.",
      formula: {
        label: "Rock type to mineral form",
        latex: "\\text{igneous, metamorphic} \\rightarrow \\text{veins} \\quad \\text{sedimentary} \\rightarrow \\text{beds} \\quad \\text{weathering} \\rightarrow \\text{residue}",
      },
      authoredExample: {
        prompt: "Compare how gypsum and zinc come to lie where they are mined. (2 marks)",
        steps: [
          "Gypsum lies in a layer of sedimentary rock, left behind by evaporation in a dry area.",
          "Zinc fills cracks and faults in igneous or metamorphic rock as veins and lodes, after rising in a hot fluid form and cooling.",
        ],
        answer: "Gypsum in beds by evaporation; zinc in veins by cooling.",
      },
      selfCheckExample: {
        prompt: "A miner follows a narrow streak of lead ore running through a crack in granite. What is this form called, and what is a much bigger one called?",
        steps: ["Granite is igneous, so the mineral fills cracks.", "Size decides the name."],
        answer: "A vein. A large one is a lode.",
      },
      practiceSet: [
        { prompt: "Name two minerals formed by evaporation.", answer: "Gypsum and potash salt (sodium salt also counts)" },
        { prompt: "Which process leaves a residual mass of ore behind?", answer: "Decomposition of surface rocks and removal of their soluble parts" },
      ],
      pyqExampleId: "e3d4bad9-9925-47e7-add5-ea9c24b2d8e9",
      traps: [
        {
          title: "Coal placed in veins",
          body: "Coal occurs in beds of sedimentary rock. Veins and lodes are the form for tin, copper, zinc and lead.",
        },
        {
          title: "Form named without its rock",
          body: "Each point of a long answer needs the form, the kind of rock or process, and one mineral.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-placer-ocean",
      name: "Placer deposits and ocean minerals",
      intuition:
        "Pan river sand and the sand washes away while a few heavy bright grains stay. They stay because water does not eat them up.",
      definition:
        "- **Placer deposits:** alluvial deposits in the sands of valley floors and at the foot of hills.\n" +
        "- They usually hold minerals that **water does not corrode**: gold, silver, tin, platinum.\n" +
        "- **Ocean water:** vast quantities of dissolved minerals, mostly too thinly spread to be worth taking. Common salt, magnesium and bromine are largely got from it.\n" +
        "- **Ocean beds:** rich in manganese nodules.\n" +
        "- Assertion-reason items here use (D) for: A is false but R is true.",
      formula: {
        label: "Water as a source",
        latex: "\\text{river sand} \\rightarrow \\text{gold, tin} \\quad \\text{sea} \\rightarrow \\text{salt, magnesium, bromine}",
      },
      authoredExample: {
        prompt: "What minerals do we get from the sea? Answer in three points. (3 marks)",
        steps: [
          "Common salt is largely obtained from ocean water.",
          "Magnesium and bromine are also largely derived from it.",
          "The ocean beds hold rich stores of manganese nodules.",
        ],
        answer: "Salt, magnesium and bromine from the water, and manganese nodules from the bed.",
      },
      selfCheckExample: {
        prompt: "Why is most of the mineral wealth dissolved in sea water not extracted?",
        steps: ["Think of how thinly it is spread."],
        answer: "It is too widely diffused to be of economic value.",
      },
      practiceSet: [
        { prompt: "What is found in plenty on ocean beds?", answer: "Manganese nodules" },
        { prompt: "Name four minerals commonly found as placer deposits.", answer: "Gold, silver, tin and platinum" },
      ],
      pyqExampleId: "021a9050-4111-481e-ba10-dc4f24a6468a",
      traps: [
        {
          title: "Placer taken to mean a rock layer",
          body: "A placer deposit is loose alluvium in valley sand, not a bed inside sedimentary rock.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-uneven-spread",
      name: "Uneven spread of minerals in India",
      intuition:
        "The old hard rock of the south is a full storeroom. The deep river soil of the north is rich for farming but holds very little to mine.",
      definition:
        "- **Peninsular rocks:** most of the coal, metallic minerals, mica and many non-metallic minerals.\n" +
        "- **Sedimentary rocks** on the western and eastern flanks (Gujarat and Assam): most of the petroleum.\n" +
        "- **Rajasthan:** reserves of many non-ferrous minerals.\n" +
        "- **North Indian alluvial plains:** almost no economic minerals.\n" +
        "- **Reason:** differences in geological structure, processes and the time taken to form.\n" +
        "- A deposit becomes a mine when concentration, ease of extraction and nearness to market make it pay.",
      formula: {
        label: "Cause of the pattern",
        latex: "\\text{structure} + \\text{process} + \\text{time} \\rightarrow \\text{uneven minerals}",
      },
      authoredExample: {
        prompt: "Give three reasons that can decide whether a known mineral deposit is turned into a mine. (3 marks)",
        steps: [
          "The share of the mineral in the ore must be high enough.",
          "The ore must be reasonably easy to take out.",
          "A market should be close enough to keep costs low.",
        ],
        answer: "Concentration, ease of extraction and closeness to the market.",
      },
      selfCheckExample: {
        prompt: "In which two states do most of India's petroleum deposits lie?",
        steps: ["One is on the western flank of the peninsula and one is in the far east."],
        answer: "Gujarat and Assam",
      },
      practiceSet: [
        { prompt: "Which part of India is almost without economic minerals?", answer: "The alluvial plains of north India" },
        { prompt: "Which state on the peninsular rock system is known for non-ferrous minerals?", answer: "Rajasthan" },
      ],
      pyqExampleId: "0145a115-570b-4376-b868-879165e497c5",
      traps: [
        {
          title: "Northern plains called mineral rich",
          body: "They are fertile, not mineral rich. The reserves lie mainly in the peninsula.",
        },
      ],
    },
  ],
};
