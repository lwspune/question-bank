import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WO_REGIONAL_NOTE: SubtopicNote = {
  subtopicName: "Regional Organisations",
  title: "Regional Organisations: SAARC and Others",
  oneLineDefinition:
    "Regional organisations are groups of neighbouring countries that work together on trade, development and peace; SAARC is the group of South Asian countries.",
  whyItMatters:
    "One question, a 2026 MCQ on the headquarters of SAARC. A one-mark headquarters question can name any regional group, so learn the table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxwo-saarc",
      name: "SAARC and other regional groups",
      intuition:
        "Neighbours share rivers, borders and markets, so their problems are often the same. A regional group lets them solve those problems together, without waiting for the whole world.",
      definition:
        "- **SAARC** is the **South Asian Association for Regional Cooperation**. It was set up in **1985** at **Dhaka**.\n" +
        "- Its members are **India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, the Maldives and Afghanistan** (Afghanistan joined later).\n" +
        "- Its **secretariat (headquarters) is at Kathmandu**, Nepal.\n" +
        "- It aims at the **welfare of the people of South Asia** through cooperation in trade, agriculture, health, education and culture.\n" +
        "- Other regional groups: **ASEAN** (South-East Asia, secretariat at Jakarta), the **European Union** (Brussels) and the **African Union** (Addis Ababa).",
      table: {
        columns: ["Organisation", "Region", "Headquarters"],
        rows: [
          { cells: ["SAARC", "South Asia", "Kathmandu"] },
          { cells: ["ASEAN", "South-East Asia", "Jakarta"] },
          { cells: ["European Union", "Europe", "Brussels"] },
          { cells: ["African Union", "Africa", "Addis Ababa"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the full form of SAARC.", answer: "South Asian Association for Regional Cooperation" },
        { prompt: "In which city was SAARC set up?", answer: "Dhaka" },
        { prompt: "Name the regional organisation of South-East Asian countries.", answer: "ASEAN" },
        { prompt: "Where is the headquarters of the European Union?", answer: "Brussels" },
      ],
      pyqExampleId: "a6340e00-cf6a-4766-bd39-4c5058737ec6",
      traps: [
        {
          title: "Placing SAARC in Delhi",
          body: "India is the biggest member, but the SAARC secretariat is at Kathmandu in Nepal.",
        },
        {
          title: "Mixing where SAARC began with where it sits",
          body: "SAARC was founded at Dhaka, but its headquarters is at Kathmandu.",
        },
      ],
    },
  ],
};
