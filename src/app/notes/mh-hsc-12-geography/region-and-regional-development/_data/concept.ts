import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_RR_CONCEPT_NOTE: SubtopicNote = {
  subtopicName: "Concept of a Region",
  title: "What a Region Is",
  oneLineDefinition:
    "A geographical area that stands apart from others by shared features, the natural and man-made bases for drawing one, and the four attributes every region has.",
  whyItMatters:
    "Seven questions, two from board papers, both in 2024: a true or false on the size of regions and the odd one out among the characteristics of a region.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgrr-region-meaning",
      name: "Region and its attributes",
      intuition:
        "Draw a line around land that shares something, a river, a language, a government, and you have a region. Inside it, smaller regions nest.",
      definition:
        "A **region** is a geographical area that **distinguishes itself** from another area by its **common features**, usually with a boundary. Regions can be **very small or very large**. In geography the region is the **basic unit** of study.\n\n" +
        "- **Natural bases**: physiography, climate, vegetation, soil, wildlife. The Himalaya and the Northern Plains differ in altitude and topography.\n" +
        "- **Man-made bases**: socio-cultural (language, ethnicity), political (administrative boundaries) and economic (GDP). Maharashtra and Madhya Pradesh, or Pune and Ahmednagar districts, are different regions.\n" +
        "- A region can hold **sub-regions**: the Northern Plains contain the Indus, Ganga-Yamuna and Brahmaputra-Hooghly plains; a district contains talukas.\n\n" +
        "**Attributes of a region**: **location** (latitude and longitude), **spatial extent**, **boundary** and **hierarchical arrangement** into sub-regions.\n\n" +
        "The **States Reorganisation Act of 1956** drew state boundaries by **language**, so Maharashtra became the state of Marathi speakers.",
      table: {
        columns: ["Attribute", "Meaning"],
        rows: [
          { cells: ["Location", "Expressed in latitude and longitude"] },
          { cells: ["Spatial extent", "Decided by how far the common feature spreads"] },
          { cells: ["Boundary", "Beyond it lies another region"], pyqExampleId: "ac44dc27-645e-4926-96cc-9ba6532210f3" },
          { cells: ["Hierarchical arrangement", "Divisible into sub-regions"] },
        ],
      },
      pyqExampleId: "986351d9-c0af-4652-9193-6327a202f84f",
      selfCheckExample: {
        prompt: "Name the three sub-regions of the Northern Plains of India.",
        steps: ["Each is named after the rivers that built it."],
        answer: "The Indus and its tributaries, the Ganga-Yamuna plains and the Brahmaputra-Hooghly plains.",
      },
      practiceSet: [
        { prompt: "Name two natural bases for a region.", answer: "Any two of physiography, climate, vegetation, soil and wildlife" },
        { prompt: "On what basis were state boundaries drawn in 1956?", answer: "Language" },
        { prompt: "What is the basic unit of geographical study?", answer: "The region" },
      ],
      traps: [
        {
          title: "A political party is not an attribute",
          body: "The attributes are **location, extent, boundary** and **hierarchy**. A political party is not one, so it is the odd one out.",
        },
      ],
    },
  ],
};
