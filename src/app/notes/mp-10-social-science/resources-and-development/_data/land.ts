import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RD_LAND_NOTE: SubtopicNote = {
  subtopicName: "Land Resources and Land Use",
  title: "Land Resources and Land Use in India",
  oneLineDefinition:
    "Land is a natural resource of finite size that supports plants, animals, people and economic activity; India's land is about 43 per cent plains, 30 per cent mountains and 27 per cent plateaus, and its use is shaped by physical and human factors.",
  whyItMatters:
    "2 questions, both one-mark parts: a true or false on the share of India's area that is plains (2024) and a blank on India's total geographical area (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxrd-relief",
      name: "Land under relief features",
      intuition:
        "Picture India's land cut into a hundred equal pieces. A little under half are flat plains, about a third are mountains, and the rest is raised plateau. Each kind of land is good for something different.",
      definition:
        "- **Land** is a natural resource of utmost importance. It supports natural vegetation, wildlife, human life, economic activities, transport and communication.\n" +
        "- Land is an asset of **finite** size, so it must be used with careful planning.\n" +
        "- India has mountains, plateaus, plains and islands.",
      table: {
        columns: ["Relief feature", "Share of India's area", "Why it matters"],
        rows: [
          {
            cells: ["Plains", "About 43 per cent", "Give facilities for agriculture and industry"],
            pyqExampleId: "372d0a11-8545-431e-a16a-1ed19d8d3f63",
            noteAmber: "Board 2024 gave the plateau share as the plains share in a true or false: the plains are the largest share.",
          },
          { cells: ["Mountains", "About 30 per cent", "Keep some rivers flowing all year; help tourism and ecology"] },
          { cells: ["Plateaus", "About 27 per cent", "Hold rich reserves of minerals, fossil fuels and forests"] },
        ],
        caption: "The three shares add up to 100 per cent.",
      },
      selfCheckExample: {
        prompt: "Which relief feature of India holds rich reserves of minerals and fossil fuels, and which one ensures a perennial flow in some rivers?",
        steps: [
          "The plateau region possesses rich reserves of minerals, fossil fuels and forests.",
          "The mountains ensure a perennial flow of some rivers.",
        ],
        answer: "Plateaus hold the minerals; mountains keep some rivers flowing all year",
      },
      practiceSet: [
        { prompt: "Which relief feature covers the largest share of India's area?", answer: "Plains (about 43 per cent)" },
        { prompt: "About what share of India's area is mountains?", answer: "About 30 per cent" },
        { prompt: "Why are the plains important?", answer: "They provide facilities for agriculture and industry" },
      ],
      pyqExampleId: "372d0a11-8545-431e-a16a-1ed19d8d3f63",
      traps: [
        {
          title: "Plains and plateaus swapped",
          body: "The plains have the biggest share, then the mountains, and the plateaus the smallest of the three. A true or false part may give the plateau figure to the plains.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxrd-land-use",
      name: "Land utilisation and the land use pattern",
      intuition:
        "Every piece of land in India has a job: some is forest, some is farmed, some lies resting, and some carries roads and houses. The land use pattern is the record of how much land does which job.",
      definition:
        "- **Total geographical area of India:** 3.28 million sq km. Land use data is available for only **93 per cent** of it, because most north-eastern states except Assam have not fully reported, and some areas of Jammu and Kashmir occupied by Pakistan and China are not surveyed.\n" +
        "- Land use depends on **physical factors** (topography, climate, soil types) and **human factors** (population density, technology, culture and traditions).\n" +
        "- **Net sown area:** the land on which crops are sown and harvested. Area sown more than once in a year plus the net sown area is the **gross cropped area**.\n" +
        "- Net sown area is over 80 per cent of the area in **Punjab and Haryana** and under 10 per cent in Arunachal Pradesh, Mizoram, Manipur and the Andaman and Nicobar Islands.\n" +
        "- Forest area is far below the desired **33 per cent** of the geographical area set out in the **National Forest Policy (1952)**.",
      table: {
        columns: ["Category", "What it includes"],
        rows: [
          { cells: ["Forests", "Land under forest cover"] },
          { cells: ["Land not available for cultivation", "Barren and waste land; land put to non-agricultural uses such as buildings, roads and factories"] },
          { cells: ["Other uncultivated land", "Permanent pastures and grazing land; land under miscellaneous tree crops; culturable waste land left uncultivated for more than 5 agricultural years"] },
          { cells: ["Fallow lands", "Current fallow: left uncultivated for one year or less. Other than current fallow: left uncultivated for the past 1 to 5 agricultural years"] },
          {
            cells: ["Net sown area", "The physical extent of land on which crops are sown and harvested"],
            pyqExampleId: "f36e92d6-77f0-4372-a74c-1ae7048dec4c",
            noteAmber: "Board 2026 asked India's total geographical area in a blank: write the figure with its unit, million sq km.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What is the difference between current fallow and culturable waste land?",
        steps: [
          "Current fallow is land left without cultivation for one agricultural year or less.",
          "Culturable waste land is land left uncultivated for more than 5 agricultural years.",
        ],
        answer: "Current fallow rests for a year or less; culturable waste land has been unused for more than 5 years",
      },
      practiceSet: [
        { prompt: "Which two states have net sown area over 80 per cent of their area?", answer: "Punjab and Haryana" },
        { prompt: "What share of the geographical area should be under forest as per the National Forest Policy?", answer: "33 per cent" },
        { prompt: "What is gross cropped area?", answer: "The net sown area plus the area sown more than once in an agricultural year" },
      ],
      pyqExampleId: "f36e92d6-77f0-4372-a74c-1ae7048dec4c",
      traps: [
        {
          title: "The unit left out",
          body: "India's total area is given in million square kilometres. Write the unit after the figure: a bare number can lose the mark.",
        },
        {
          title: "Data for all the land",
          body: "Land use figures cover only 93 per cent of India's area, not all of it, because some areas have not been reported or surveyed.",
        },
        {
          title: "Net sown and gross cropped",
          body: "Net sown area counts each field once. Gross cropped area adds the area sown more than once in the year, so it is the larger figure.",
        },
      ],
    },
  ],
};
