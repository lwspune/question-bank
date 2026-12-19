import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_RURAL_URBAN_NOTE: SubtopicNote = {
  subtopicName: "Rural-Urban Composition",
  title: "Rural-Urban Composition of Population",
  oneLineDefinition:
    "Dividing the population by residence into rural and urban, why the division matters and how rural and urban populations differ.",
  whyItMatters:
    "Three questions, one from board papers: pick the item that is not a basis of population composition (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp2-rural-urban",
      name: "Rural and urban population",
      intuition:
        "Village people mostly farm; town people mostly work in factories, offices and shops. That difference shapes almost everything else about them.",
      definition:
        "The **rural-urban composition** divides the population on the basis of **residence**. It is needed because rural and urban **life styles differ** in livelihood and social conditions.\n\n" +
        "- **Rural areas:** people mainly engaged in **primary activities**.\n" +
        "- **Urban areas:** most of the working population engaged in **non-primary activities**.\n" +
        "- Age, sex and occupational structure, **density** and **level of development** differ between the two.\n" +
        "- The criteria for calling a place urban **vary from country to country**.\n\n" +
        "Population composition is studied through **age structure, sex ratio, literacy, occupational structure and rural-urban residence**.",
      table: {
        columns: ["Basis", "Rural", "Urban"],
        rows: [
          { cells: ["Main occupation", "Primary activities", "Non-primary activities"] },
          { cells: ["Density", "Low", "High"] },
          { cells: ["Level of development", "Lower", "Higher"] },
          { cells: ["Basis of composition", "Residence", "Residence"], pyqExampleId: "8c0e72a9-a608-44ac-a958-6469a65b3081" },
        ],
      },
      pyqExampleId: "8c0e72a9-a608-44ac-a958-6469a65b3081",
      selfCheckExample: {
        prompt: "On what basis is population divided into rural and urban?",
        steps: ["The division looks at where people live."],
        answer: "On the basis of residence.",
      },
      practiceSet: [
        { prompt: "In which areas are most people engaged in primary activities?", answer: "Rural areas" },
        { prompt: "Name three bases of population composition other than rural-urban residence.", answer: "Age structure, sex ratio and occupational structure (also literacy)" },
      ],
      traps: [
        {
          title: "Relief is not composition",
          body: "Age, sex ratio, literacy, occupation and residence describe a **population**. **Relief** describes the land, so it is the odd one out.",
        },
      ],
    },
  ],
};
