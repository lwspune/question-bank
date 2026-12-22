import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_ME_OCCURRENCE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Occurrence and Distribution",
  title: "Mode of Occurrence and Distribution",
  oneLineDefinition:
    "Minerals are found in ores, and the kind of rock or deposit they sit in decides how easy and how costly they are to mine.",
  whyItMatters:
    "1 question. The 2023 paper asked, for 4 marks, in which types of rock minerals are found. The answer wants the different modes of occurrence, each with its examples.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxme-mineral-ore",
      name: "Mineral, rock and ore",
      intuition:
        "A rock is like a mixed fruit salad and a mineral is one fruit in it. An ore is a bowl with so much of one fruit that it is worth picking it out. If there is too little, nobody spends money digging it.",
      definition:
        "- **Mineral:** a homogenous, naturally occurring substance with a definable internal structure. Minerals range from the hardest, diamond, to the softest, talc.\n" +
        "- **Rocks** are combinations of minerals. A few, like limestone, are made of a single mineral; most have several. Over 2000 minerals have been identified.\n" +
        "- **Ore:** an accumulation of a mineral mixed with other elements. Its mineral content must be high enough to make extraction pay.\n" +
        "- The type of formation decides how easily an ore is mined and what it costs.\n" +
        "**How minerals are spread over India:**\n" +
        "- **Peninsular rocks** hold most of the coal, metallic minerals, mica and many non-metallic minerals.\n" +
        "- **Sedimentary rocks** on the western and eastern flanks of the peninsula, in **Gujarat and Assam**, hold most of the petroleum.\n" +
        "- **Rajasthan** has many non-ferrous minerals.\n" +
        "- The **alluvial plains of north India** have almost no economic minerals.\n" +
        "- The reason is differences in geological structure, processes and the time taken to form minerals.",
      formula: {
        label: "When a deposit becomes a mine",
        latex: "\\text{concentration in the ore} + \\text{ease of extraction} + \\text{nearness to market}",
      },
      authoredExample: {
        prompt: "What is a mineral? How is an ore different from a mineral?",
        steps: [
          "A mineral is a homogenous, naturally occurring substance with a definable internal structure.",
          "An ore is an accumulation of a mineral mixed with other elements.",
          "An ore is mined only when its mineral content is high enough to make extraction commercially viable.",
        ],
        answer:
          "A mineral is a homogenous, natural substance with a definite internal structure; an ore is that mineral mixed with other elements, in enough concentration to be worth mining.",
      },
      selfCheckExample: {
        prompt: "Which part of India has almost no economic minerals, and why?",
        steps: [
          "The vast alluvial plains of north India are almost without economic minerals.",
          "Such differences come from the geological structure, the processes and the time involved in forming minerals.",
        ],
        answer: "The northern alluvial plains, because of differences in geological structure, processes and time of formation.",
      },
      practiceSet: [
        { prompt: "Name a rock that is made of a single mineral.", answer: "Limestone" },
        { prompt: "Roughly how many minerals have been identified?", answer: "Over 2000" },
        {
          prompt: "In which two states do sedimentary rocks on the flanks of the peninsula hold most of India's petroleum?",
          answer: "Gujarat and Assam",
        },
      ],
      traps: [
        {
          title: "Calling every mineral an ore",
          body: "An ore is a mineral mixed with other elements, and it counts only when the mineral is concentrated enough to be mined at a profit. Write the condition, not just the word.",
        },
        {
          title: "The northern plains as a mineral store",
          body: "The northern alluvial plains are almost devoid of economic minerals. The peninsular rocks hold most of India's coal, metallic minerals and mica.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxme-modes",
      name: "The five modes of occurrence",
      intuition:
        "Minerals end up in five kinds of place: squeezed into cracks of hard rock, laid down in flat layers, left behind when a rock rots away, washed into river sand, or dissolved in the sea. Learn the place, then two examples for each.",
      definition:
        "- **Veins and lodes:** in igneous and metamorphic rocks, molten or gaseous minerals are forced up through cavities, then cool and set in cracks, crevices, faults or joints. The smaller ones are **veins**, the larger ones **lodes**.\n" +
        "- **Beds or layers:** in sedimentary rocks, minerals are deposited and concentrated in horizontal strata. Coal and some iron ore formed under long heat and pressure; gypsum, potash salt and sodium salt formed by evaporation, mostly in arid regions.\n" +
        "- **Residual mass:** surface rocks decompose, the soluble parts are removed, and the weathered mass left holds the ore. Bauxite forms this way.\n" +
        "- **Placer deposits:** alluvial deposits in the sands of valley floors and at the base of hills. They hold minerals that water does not corrode.\n" +
        "- **Ocean waters:** hold vast amounts of minerals, but most are too widely spread to be of use. Ocean beds are rich in manganese nodules.\n" +
        "**Rat-hole mining:** most minerals in India are nationalised, but in tribal areas of the north-east they are owned by individuals or communities. In Jowai and Cherapunjee (Meghalaya), families mine coal through long narrow tunnels. The National Green Tribunal has declared it illegal.",
      table: {
        columns: ["Mode", "Where it happens", "Examples"],
        rows: [
          {
            cells: [
              "Veins and lodes",
              "Cracks, crevices, faults and joints of igneous and metamorphic rocks",
              "Tin, copper, zinc, lead",
            ],
            noteAmber: "Board 2023 asked in which types of rock minerals are found: start with this row.",
          },
          {
            cells: [
              "Beds or layers",
              "Horizontal strata of sedimentary rocks",
              "Coal, some iron ore, gypsum, potash salt, sodium salt",
            ],
          },
          {
            cells: [
              "Residual mass",
              "Weathered surface rocks after soluble parts are removed",
              "Bauxite",
            ],
          },
          {
            cells: [
              "Placer deposits",
              "Sands of valley floors and the base of hills",
              "Gold, silver, tin, platinum",
            ],
          },
          {
            cells: ["Ocean waters and ocean beds", "Sea water; the ocean floor", "Common salt, magnesium, bromine; manganese nodules"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "How is coal mined at Jowai and Cherapunjee, and what did the National Green Tribunal say about it?",
        steps: [
          "Family members dig a long, narrow tunnel to reach the coal. This is called rat-hole mining.",
          "The National Green Tribunal declared it illegal and said it should be stopped at once.",
        ],
        answer: "By rat-hole mining through long narrow tunnels; the National Green Tribunal declared it illegal.",
      },
      practiceSet: [
        { prompt: "What are the larger occurrences of minerals in rock cracks called?", answer: "Lodes" },
        {
          prompt: "Which mineral is formed when surface rocks decompose and leave a residual mass?",
          answer: "Bauxite",
        },
        {
          prompt: "Why are gold and platinum found in placer deposits?",
          answer: "Placer deposits keep minerals that are not corroded by water, and gold and platinum are such minerals.",
        },
      ],
      pyqExampleId: "b7e8bba3-1622-4fe3-8c96-4e9296a24be4",
      traps: [
        {
          title: "Veins bigger than lodes",
          body: "It is the other way round: veins are the smaller occurrences and lodes the larger ones.",
        },
        {
          title: "Gypsum from molten rock",
          body: "Gypsum, potash salt and sodium salt form by evaporation, mostly in arid regions, inside sedimentary rocks. They do not come from veins in igneous rock.",
        },
        {
          title: "Every sea mineral is useful",
          body: "Most minerals in sea water are too widely diffused to matter. Only common salt, magnesium and bromine are largely taken from it.",
        },
      ],
    },
  ],
};
