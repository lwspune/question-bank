import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RD_LAND_NOTE: SubtopicNote = {
  subtopicName: "Land Resources and Land Use",
  title: "Land Resources and Land Use",
  oneLineDefinition:
    "Land is a limited resource, and India records how it is used: forests, land not available for farming, other uncultivated land, fallow land and net sown area.",
  whyItMatters:
    "1 question. The 2024 paper asked, as a one-mark MCQ, the term for land sown more than once in an agricultural year, with gross cropped area as the answer. Learn each land use term exactly.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxrd-cropped-area",
      name: "Net sown area and gross cropped area",
      intuition:
        "Count a field once and you get the net sown area. Count it again every time a crop is sown on it in the same year, and you get the gross cropped area. A field that grows wheat in winter and rice in the rains counts once in the first and twice in the second.",
      definition:
        "- **Net sown area:** the physical extent of land on which crops are sown and harvested.\n" +
        "- **Gross cropped area:** net sown area plus the area sown more than once in an agricultural year.\n" +
        "- **Current fallow:** left uncultivated for one agricultural year or less. **Other than current fallow:** left uncultivated for the past 1 to 5 agricultural years.\n" +
        "- **Culturable waste land:** left uncultivated for more than 5 agricultural years.\n" +
        "- Net sown area is over 80 per cent of the total area in Punjab and Haryana, and under 10 per cent in Arunachal Pradesh, Mizoram, Manipur and the Andaman and Nicobar Islands.",
      formula: {
        label: "Gross cropped area",
        latex: "\\text{gross cropped area} = \\text{net sown area} + \\text{area sown more than once}",
      },
      authoredExample: {
        prompt: "A village has a net sown area of 300 hectares, and 120 hectares of it are sown twice in the year. Find the gross cropped area.",
        steps: [
          "Gross cropped area = net sown area + area sown more than once.",
          "Gross cropped area = 300 + 120 hectares.",
          "Gross cropped area = 420 hectares.",
        ],
        answer: "420 hectares",
      },
      selfCheckExample: {
        prompt: "A district's gross cropped area is 500 hectares and its net sown area is 350 hectares. How much land was sown more than once?",
        steps: ["Area sown more than once = gross cropped area minus net sown area.", "= 500 minus 350 = 150 hectares."],
        answer: "150 hectares",
      },
      practiceSet: [
        { prompt: "What is land left uncultivated for one agricultural year or less called?", answer: "Current fallow" },
        { prompt: "For how long is culturable waste land left uncultivated?", answer: "More than 5 agricultural years" },
        { prompt: "A farm's net sown area is 80 hectares and 25 hectares are sown twice. What is its gross cropped area?", answer: "105 hectares" },
      ],
      pyqExampleId: "3aef0883-d17a-4497-b8e2-cbc4fcf8c976",
      traps: [
        {
          title: "Net and gross the wrong way round",
          body: "Net sown area counts each field once. Gross cropped area adds the land sown again in the same year, so it is never smaller than the net sown area.",
        },
        {
          title: "Fallow land as waste land",
          body: "Fallow land is rested for up to 5 years and then farmed again. Land left for more than 5 years is culturable waste land.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxrd-land-relief",
      name: "India's relief and the five land use groups",
      intuition:
        "Think of India's land as a cake cut three ways: the biggest piece is plains, then mountains, then plateaus. Each piece is used differently, and the government counts land use in five groups.",
      definition:
        "- About **43 per cent** of India's land is plains, good for farming and industry.\n" +
        "- **Mountains** cover 30 per cent; they keep some rivers flowing all year and help tourism and ecology.\n" +
        "- About **27 per cent** is plateau, rich in minerals, fossil fuels and forests.\n" +
        "**The five land use groups:**\n" +
        "- Forests.\n" +
        "- Land not available for cultivation: barren and waste land, and land under non-farm uses such as buildings, roads and factories.\n" +
        "- Other uncultivated land (not fallow): permanent pastures and grazing land, land under tree crops and groves, culturable waste land.\n" +
        "- Fallow lands: current fallow, and other than current fallow.\n" +
        "- Net sown area.",
      formula: {
        label: "India's land by relief",
        latex: "\\text{plains } 43\\% + \\text{mountains } 30\\% + \\text{plateaus } 27\\% = 100\\%",
      },
      authoredExample: {
        prompt: "Why is the plateau region of India important?",
        steps: [
          "About 27 per cent of India's area is plateau.",
          "It holds rich reserves of minerals and fossil fuels.",
          "It also has forests.",
        ],
        answer: "It covers about 27 per cent of the area and holds rich minerals, fossil fuels and forests.",
      },
      selfCheckExample: {
        prompt: "Name the two kinds of land that make up land not available for cultivation.",
        steps: ["Barren and waste land.", "Land put to non-agricultural uses, such as buildings, roads and factories."],
        answer: "Barren and waste land, and land put to non-agricultural uses.",
      },
      practiceSet: [
        { prompt: "What share of India's land is plains?", answer: "About 43 per cent" },
        { prompt: "Give one use of India's mountains named in the book.", answer: "They keep some rivers flowing all year (also tourism, ecology)." },
        { prompt: "Under which land use group are permanent pastures counted?", answer: "Other uncultivated land (excluding fallow land)" },
      ],
      traps: [
        {
          title: "Pastures under fallow land",
          body: "Permanent pastures and grazing land belong to other uncultivated land. Fallow land is farm land that is resting.",
        },
      ],
    },
  ],
};
