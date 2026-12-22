import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_ME_NONMETALLIC_NOTE: SubtopicNote = {
  subtopicName: "Non-metallic Minerals and Rocks",
  title: "Non-metallic Minerals and Rocks",
  oneLineDefinition:
    "Non-metallic minerals such as mica, salt and sulphur give no metal, and rock minerals such as limestone feed the cement and steel industries.",
  whyItMatters:
    "1 question. The 2025 paper asked, as a one-mark MCQ, which of four minerals is non-metallic. Sort each mineral into its group before you choose.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxme-mineral-groups",
      name: "Metallic, non-metallic and energy minerals",
      intuition:
        "Sort minerals like books on three shelves. One shelf holds minerals that give a metal, one holds minerals that give no metal, and one holds minerals we burn for energy. The metal shelf has three rows: iron group, other metals, and precious metals.",
      definition:
        "- **Metallic, ferrous:** contain iron, such as iron ore, manganese, nickel and cobalt.\n" +
        "- **Metallic, non-ferrous:** metals without iron, such as copper, lead, tin and bauxite (the ore of aluminium).\n" +
        "- **Metallic, precious:** gold, silver and platinum.\n" +
        "- **Non-metallic:** give no metal, such as mica, salt, potash, sulphur, granite, limestone, marble and sandstone.\n" +
        "- **Energy minerals:** coal, petroleum and natural gas.",
      formula: {
        label: "Three groups of minerals",
        latex: "\\text{metallic (ferrous, non-ferrous, precious)} \\mid \\text{non-metallic} \\mid \\text{energy}",
      },
      authoredExample: {
        prompt: "Put each into its group: manganese, tin, silver, sulphur.",
        steps: [
          "Manganese goes into steel and belongs with iron: metallic, ferrous.",
          "Tin is a metal without iron: metallic, non-ferrous.",
          "Silver is a precious metal: metallic, precious.",
          "Sulphur gives no metal: non-metallic.",
        ],
        answer: "Manganese: ferrous; tin: non-ferrous; silver: precious; sulphur: non-metallic.",
      },
      selfCheckExample: {
        prompt: "Name the three energy minerals.",
        steps: ["Energy minerals are the ones burnt for fuel.", "They are coal, petroleum and natural gas."],
        answer: "Coal, petroleum and natural gas.",
      },
      practiceSet: [
        { prompt: "Is nickel a ferrous or a non-ferrous mineral?", answer: "Ferrous" },
        { prompt: "In which group does marble fall?", answer: "Non-metallic minerals" },
        { prompt: "Which metallic group do gold and platinum belong to?", answer: "Precious metals" },
      ],
      traps: [
        {
          title: "Bauxite as non-metallic because it looks like clay",
          body: "Bauxite is clay-like, but it is the ore of aluminium. It is a metallic, non-ferrous mineral.",
        },
        {
          title: "Coal with the non-metallic minerals",
          body: "Coal, petroleum and natural gas are a group of their own: energy minerals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxme-mica-limestone",
      name: "Mica and limestone",
      intuition:
        "Mica is a mineral that peels like the pages of a book into sheets so thin that a thousand of them stack only a few centimetres high. It does not let electricity through. Limestone is the everyday rock behind every bag of cement.",
      definition:
        "- **Mica** is made of plates or leaves and splits easily into thin sheets. It can be clear, black, green, red, yellow or brown.\n" +
        "- Its high dielectric strength, low power loss, insulating property and resistance to high voltage make it one of the most needed minerals in electric and electronic industries.\n" +
        "- **Limestone** is found with rocks made of calcium carbonate, or of calcium and magnesium carbonates, in sedimentary rocks of most formations.\n" +
        "- It is the basic raw material of the cement industry and is needed to smelt iron ore in the blast furnace.",
      table: {
        columns: ["Mineral", "Kind", "Where it is found", "Main use"],
        rows: [
          {
            cells: [
              "Mica",
              "Non-metallic",
              "Northern edge of the Chota Nagpur plateau; Koderma-Gaya-Hazaribagh belt of Jharkhand (leading); around Ajmer in Rajasthan; Nellore belt of Andhra Pradesh",
              "Electric and electronic industries, as an insulator",
            ],
            noteAmber: "Board 2025 asked which mineral is non-metallic: mica was the one.",
          },
          {
            cells: [
              "Limestone",
              "Rock mineral (non-metallic)",
              "Sedimentary rocks of most geological formations",
              "Cement; smelting iron ore in the blast furnace",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Around which city is mica mined in Rajasthan?",
        steps: ["Rajasthan's main mica area is around Ajmer."],
        answer: "Ajmer",
      },
      practiceSet: [
        { prompt: "Give two properties that make mica useful in electrical industries.", answer: "It insulates and resists high voltage (also high dielectric strength, low power loss)." },
        { prompt: "For which industry is limestone the basic raw material?", answer: "Cement" },
        { prompt: "Which belt is India's leading producer of mica?", answer: "The Koderma-Gaya-Hazaribagh belt of Jharkhand" },
      ],
      pyqExampleId: "220d8c87-51bb-48d9-84fb-631798cd9819",
      traps: [
        {
          title: "Mica as a conductor",
          body: "Mica is valued because it does NOT conduct: it insulates and stands high voltage. Copper is the conductor.",
        },
        {
          title: "Limestone only for cement",
          body: "Limestone is also needed to smelt iron ore in the blast furnace, so the steel industry uses it too.",
        },
      ],
    },
  ],
};
