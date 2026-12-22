import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_ME_NONMETALLIC_NOTE: SubtopicNote = {
  subtopicName: "Non-metallic Minerals and Rocks",
  title: "Non-metallic Minerals and Rocks",
  oneLineDefinition:
    "Minerals are grouped as metallic, non-metallic (mica, limestone) and energy minerals (coal, petroleum, natural gas), which formed from the remains of plants and animals.",
  whyItMatters:
    "1 question. The 2025 paper asked for a short answer on what organic minerals are. Learn how minerals are grouped and an example of each group.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxme-mineral-groups",
      name: "Groups of minerals, mica and limestone",
      intuition:
        "Put every mineral in one of three baskets: metals, things that are not metals, and fuels. The fuels are special: they were once living plants and animals, buried and pressed for millions of years.",
      definition:
        "- **Metallic minerals:** ferrous (iron ore, manganese), non-ferrous (copper, lead, bauxite), precious (gold, silver, platinum).\n" +
        "- **Non-metallic minerals:** mica, salt, potash, sulphur; rock minerals such as granite, limestone, marble and sandstone.\n" +
        "- **Energy minerals:** coal, petroleum and natural gas. They formed from buried remains of plants and animals, so they are called **organic** minerals or fossil fuels. Minerals not of such origin, like mica, are **inorganic**.\n" +
        "- **Mica** is made of thin plates that split into sheets. It insulates well and resists high voltage, so the electric and electronic industries need it. The Koderma-Gaya-Hazaribagh belt of Jharkhand is the leading producer.\n" +
        "- **Limestone** is found with rocks of calcium carbonate or calcium and magnesium carbonate, in sedimentary rocks. It is the basic raw material of cement and is needed to smelt iron ore in the blast furnace.",
      table: {
        columns: ["Group", "Examples", "Origin"],
        rows: [
          { cells: ["Metallic", "Iron ore, copper, bauxite, gold", "Inorganic"] },
          { cells: ["Non-metallic", "Mica, salt, sulphur, limestone", "Inorganic"] },
          {
            cells: ["Energy (fossil fuels)", "Coal, petroleum, natural gas", "Organic: from buried plants and animals"],
            noteAmber: "Board 2025 asked what organic minerals are: define them and give these three examples.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is mica used so much in the electric and electronic industries?",
        steps: [
          "Mica has excellent di-electric strength and a low power loss factor.",
          "It insulates and resists high voltage.",
        ],
        answer: "Because it is a good insulator with high di-electric strength that resists high voltage.",
      },
      practiceSet: [
        { prompt: "Which industry uses limestone as its basic raw material?", answer: "The cement industry" },
        { prompt: "Name the leading mica-producing belt of India.", answer: "The Koderma-Gaya-Hazaribagh belt of Jharkhand" },
        { prompt: "Is mica an organic or an inorganic mineral?", answer: "Inorganic" },
      ],
      pyqExampleId: "e5206885-c294-4bc3-a12d-494fd7242983",
      traps: [
        {
          title: "Organic means grown on a farm",
          body: "Here organic means formed from the remains of plants and animals buried for millions of years. Coal, petroleum and natural gas are the examples.",
        },
        {
          title: "Mica as a metal",
          body: "Mica is a non-metallic mineral. It is valued for insulation, not for any metal in it.",
        },
      ],
    },
  ],
};
