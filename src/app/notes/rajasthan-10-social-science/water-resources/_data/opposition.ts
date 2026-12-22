import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_WR_OPPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Opposition to Multi-purpose Projects",
  title: "Opposition to Multi-purpose Projects",
  oneLineDefinition:
    "Big dams bring water and power, but they also harm rivers, soils and people, so in recent years they have faced strong criticism.",
  whyItMatters:
    "2 questions, both on how irrigation changed the land. The 2023 paper asked in one mark how irrigation changed the cropping pattern. The 2024 paper asked, for 2 marks, how it changed cropping patterns, soils and social landscapes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxwr-irrigation-change",
      name: "How irrigation changed crops, soils and society",
      intuition:
        "Give a dry village a canal, and farmers stop growing hardy grain and start growing thirsty crops that sell well. The extra water slowly leaves salt in the soil, and the farmers with the most land gain the most.",
      definition:
        "- **Cropping pattern:** with irrigation, farmers in many regions shifted to **water intensive and commercial crops**, such as sugarcane and rice.\n" +
        "- **Soils:** this has serious ecological effects, such as **salinisation of the soil**; too much water can also leave fields waterlogged.\n" +
        "- **Social landscape:** irrigation widened the gap between rich landowners, who gained most, and the landless poor. The 2024 paper asked this point, which the present NCERT book no longer prints, so learn it in one line.\n" +
        "- The **Pradhan Mantri Krishi Sinchaee Yojana** aims at some means of protective irrigation for every farm: \"har khet ko pani\" and \"per drop more crop\".",
      formula: {
        label: "Three changes brought by irrigation",
        latex: "\\text{crops: water intensive} \\mid \\text{soil: salinisation} \\mid \\text{society: wider rich and poor gap}",
      },
      authoredExample: {
        prompt: "What are the two slogans that sum up the aims of the Pradhan Mantri Krishi Sinchaee Yojana?",
        steps: [
          "\"Har khet ko pani\": bring assured irrigation to every farm and add to the cultivable area.",
          "\"Per drop more crop\": use water on the farm more efficiently with water saving technologies.",
        ],
        answer: "Har khet ko pani, and per drop more crop.",
      },
      selfCheckExample: {
        prompt: "Name one ecological effect of farmers shifting to water intensive crops.",
        steps: ["Heavy irrigation leaves salts behind in the soil."],
        answer: "Salinisation of the soil",
      },
      practiceSet: [
        { prompt: "Name two water intensive commercial crops.", answer: "Sugarcane and rice" },
        { prompt: "Which scheme aims to give protective irrigation to all farms?", answer: "The Pradhan Mantri Krishi Sinchaee Yojana" },
        { prompt: "Who gained most from irrigation, according to the social landscape point?", answer: "The rich landowners" },
      ],
      pyqExampleId: "f9ac566a-b05b-412d-8b1f-0b879c0c1e76",
      traps: [
        {
          title: "Answering only the cropping part",
          body: "The 2-mark question names three things: cropping patterns, soils and social landscapes. Give one point for each.",
        },
        {
          title: "Salinisation as fertility",
          body: "Salinisation means salt building up in the soil. It spoils the soil; it does not enrich it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxwr-against-dams",
      name: "Why big dams are opposed",
      intuition:
        "A river is a living path for fish, silt and water. Block it, and the fish cannot travel, the silt piles up behind the wall, and the land downstream misses the fresh silt that used to feed it.",
      definition:
        "**Harm to the river:**\n" +
        "- Damming changes the natural flow: poor sediment flow, too much sediment at the bottom of the reservoir, rockier stream beds and poorer homes for river life.\n" +
        "- Dams cut rivers into pieces, so fish find it hard to migrate, especially to spawn.\n" +
        "- Reservoirs on floodplains drown the vegetation and soil, which then decay.\n" +
        "**Harm to land and people:**\n" +
        "- Dams built to control floods have caused floods because of sedimentation, and big dams mostly failed to control floods in very heavy rain.\n" +
        "- Floodplains lose silt, a natural fertiliser, which adds to land degradation.\n" +
        "- The projects have been linked to earthquakes, water-borne diseases, pests and pollution from too much water use.\n" +
        "- They cause large-scale displacement and loss of livelihood.\n" +
        "- They start disputes between states: Karnataka and Andhra Pradesh objected to Maharashtra diverting more water at Koyna (the Krishna-Godavari dispute).",
      formula: {
        label: "The case against big dams",
        latex: "\\text{river damage} + \\text{floods and silt loss} + \\text{displacement} + \\text{state disputes}",
      },
      authoredExample: {
        prompt: "How can a dam built to control floods end up causing floods?",
        steps: [
          "Sediment settles at the bottom of the reservoir year after year.",
          "The reservoir then holds less water than it was built for.",
          "In very heavy rain it cannot hold the extra water, and floods follow downstream.",
        ],
        answer: "Sedimentation fills the reservoir, so in heavy rain it cannot hold the water and floods follow.",
      },
      selfCheckExample: {
        prompt: "Why do dams make it hard for fish to breed?",
        steps: ["A dam cuts the river into parts.", "Fish cannot migrate up or down the river, especially to spawn."],
        answer: "Dams fragment rivers, so fish cannot migrate to spawn.",
      },
      practiceSet: [
        { prompt: "Which two states objected to Maharashtra's diversion of water at Koyna?", answer: "Karnataka and Andhra Pradesh" },
        { prompt: "What natural fertiliser do floodplains lose because of dams?", answer: "Silt" },
        { prompt: "Name one health problem linked to multi-purpose projects.", answer: "Water-borne diseases (also pests)" },
      ],
      traps: [
        {
          title: "Dams always stop floods",
          body: "The book says big dams have mostly failed to control floods in very heavy rain, and sedimentation has even caused floods.",
        },
        {
          title: "Displacement as an argument for dams",
          body: "Large-scale displacement and loss of livelihood are arguments against multi-purpose projects, not for them.",
        },
      ],
    },
  ],
};
