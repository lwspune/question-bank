import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_ME_NONMETALLIC_NOTE: SubtopicNote = {
  subtopicName: "Non-metallic Minerals and Rocks",
  title: "Non-metallic Minerals and Rocks",
  oneLineDefinition:
    "Non-metallic minerals such as mica give no metal, and rock minerals such as limestone supply the cement and steel industries.",
  whyItMatters:
    "3 questions, all one-mark MCQs. Board papers asked for the correctly matched group in 2024 and the missing third group in 2026, and the NCERT exercise asks what Koderma produces.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxme-nonmetal-group",
      name: "Spotting the non-metallic mineral",
      intuition:
        "A table shows two metals and a blank column over a yellow powder. The powder gives no metal, so the column must be the non-metallic one.",
      definition:
        "- **Non-metallic:** yields no metal. Examples: mica, sulphur, salt, potash, limestone, granite.\n" +
        "- **Energy:** used as fuel. Coal, petroleum, natural gas.\n" +
        "- **Metallic:** yields a metal, ferrous, non-ferrous or precious.\n" +
        "- In a match or blank, classify every example before reading the choices.",
      formula: {
        label: "Two questions to ask",
        latex: "\\text{fuel?} \\rightarrow \\text{energy} \\qquad \\text{no fuel, no metal?} \\rightarrow \\text{non-metallic}",
      },
      authoredExample: {
        prompt: "Classify marble, silver and petroleum.",
        steps: [
          "Marble gives no metal and is not burnt: non-metallic.",
          "Silver is a costly metal: metallic, precious.",
          "Petroleum is burnt as fuel: energy mineral.",
        ],
        answer: "Marble non-metallic, silver precious metal, petroleum energy mineral.",
      },
      selfCheckExample: {
        prompt: "Which of these is non-metallic: tin, potash, cobalt, bauxite?",
        steps: ["Three of the four give a metal."],
        answer: "Potash",
      },
      practiceSet: [
        { prompt: "Is granite a metallic or a non-metallic resource?", answer: "Non-metallic" },
        { prompt: "Which group does coal belong to?", answer: "Energy minerals" },
      ],
      pyqExampleId: "b9201fbe-24a2-425e-86ce-7a9e9b2d75c0",
      traps: [
        {
          title: "Bauxite read as non-metallic",
          body: "Bauxite looks like clay but is the ore of aluminium, so it is a metallic, non-ferrous mineral.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxme-mica-limestone",
      name: "Mica and limestone",
      intuition:
        "Mica peels into thin sheets and blocks electricity, so it sits inside gadgets. Limestone goes into the kiln and the furnace.",
      definition:
        "- **Mica:** plates or leaves that split into very thin sheets. It has high dielectric strength, low power loss, insulates well and resists high voltage.\n" +
        "- **Limestone:** found with rocks of calcium carbonate or calcium and magnesium carbonates, mostly sedimentary. It is the basic raw material for cement and is essential for smelting iron ore in the blast furnace.",
      table: {
        columns: ["Point", "Mica", "Limestone"],
        rows: [
          { cells: ["Chief use", "Electric and electronic industries", "Cement and blast furnaces"] },
          { cells: ["Where found", "Koderma, Gaya and Hazaribagh belt; around Ajmer; Nellore belt", "Sedimentary rocks of most geological formations"], noteAmber: "The NCERT exercise asks what Koderma leads in.", pyqExampleId: "34691fd8-b3e8-49fe-8c55-8695d21e46fe" },
        ],
      },
      pyqExampleId: "34691fd8-b3e8-49fe-8c55-8695d21e46fe",
      selfCheckExample: {
        prompt: "Why is mica chosen for electrical goods? Give two properties.",
        steps: ["Think of what happens at high voltage."],
        answer: "It is a good insulator and resists high voltage.",
      },
      practiceSet: [
        { prompt: "Name the chief mica area of Rajasthan.", answer: "The area around Ajmer" },
        { prompt: "Which industry uses limestone as its basic raw material?", answer: "The cement industry" },
      ],
      traps: [
        {
          title: "Nellore placed in Tamil Nadu",
          body: "The Nellore mica belt is in Andhra Pradesh.",
        },
      ],
    },
  ],
};
