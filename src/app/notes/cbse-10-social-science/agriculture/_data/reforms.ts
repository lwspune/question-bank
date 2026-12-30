import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AG_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Technological and Institutional Reforms",
  title: "Technological and Institutional Reforms",
  oneLineDefinition:
    "Since Independence the government has changed both who holds and finances land and how it is farmed.",
  whyItMatters:
    "12 questions, ten from board papers of 2023 to 2026: government measures for farmers, institutional and technological reforms, proposals you must make yourself and ways to raise productivity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxag-institutional",
      name: "Institutional reforms",
      intuition:
        "Institutional reform changes the rules around the farmer: who owns the plot, who lends to him and who buys the crop.",
      definition:
        "- **After Independence:** collectivisation, consolidation of holdings, cooperation, abolition of zamindari. **Land reform** was the main focus of the First Five Year Plan.\n" +
        "- Consolidation was needed because inheritance had fragmented holdings; implementation of land laws was lukewarm.\n" +
        "- **Crop insurance** against drought, flood, cyclone, fire and disease.\n" +
        "- **Grameen banks, cooperative societies and banks:** cheaper loans.\n" +
        "- **Kisan Credit Card** and **Personal Accident Insurance Scheme**.\n" +
        "- **Minimum support, remunerative and procurement prices** to stop exploitation by speculators and middlemen.\n" +
        "- Weather bulletins and farm programmes on radio and television.",
      formula: {
        label: "Three supports",
        latex: "\\text{land} + \\text{credit and insurance} + \\text{fair price}",
      },
      authoredExample: {
        prompt: "How does a minimum support price protect a farmer? Explain in two points.",
        steps: [
          "The government announces a price for important crops.",
          "The farmer need not sell below it to speculators or middlemen.",
        ],
        answer: "It guards him from exploitation by middlemen.",
      },
      selfCheckExample: {
        prompt: "What was the main focus of the First Five Year Plan in farming?",
        steps: ["Land reform."],
        answer: "Land reform",
      },
      practiceSet: [
        { prompt: "Why did holdings need to be consolidated?", answer: "The right of inheritance had broken them into small pieces." },
        { prompt: "Name the card that gives farmers easier credit.", answer: "Kisan Credit Card" },
      ],
      pyqExampleId: "1c663b8d-453b-4c25-a6bb-09782c957151",
      traps: [
        {
          title: "Green Revolution as an institutional reform",
          body: "Better seeds and fertilisers are technology. Land laws, credit, insurance and prices are institutional.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-measures",
      name: "The government's measures over the decades",
      intuition:
        "Tell it as a timeline: first land laws, then the revolutions, then a combined programme.",
      definition:
        "- **After Independence:** institutional reforms.\n" +
        "- **1960s and 1970s:** **Green Revolution** (package technology) and **White Revolution** (Operation Flood); but gains stayed in few areas.\n" +
        "- **1980s and 1990s:** a comprehensive land development programme with both institutional and technical reforms.\n" +
        "- **Bhoodan and Gramdan:** Vinoba Bhave's movement to share land, called the Bloodless Revolution; it began at Pochampalli, where 80 acres were offered for 80 villagers.",
      formula: {
        label: "Order of reforms",
        latex: "\\text{land laws} \\rightarrow \\text{Green and White Revolutions} \\rightarrow \\text{combined programme}",
      },
      authoredExample: {
        prompt: "What was the shortcoming of the Green Revolution, and what did the government do next?",
        steps: [
          "Development became concentrated in a few selected areas.",
          "In the 1980s and 1990s a comprehensive land development programme with institutional and technical reforms followed.",
        ],
        answer: "It helped only a few areas, so a wider programme was launched.",
      },
      selfCheckExample: {
        prompt: "What was the White Revolution also called?",
        steps: ["Operation Flood."],
        answer: "Operation Flood",
      },
      practiceSet: [
        { prompt: "In which decades were the Green and White Revolutions launched?", answer: "The 1960s and 1970s" },
        { prompt: "Who started the Bhoodan movement?", answer: "Vinoba Bhave" },
      ],
      pyqExampleId: "a3fd749d-59cf-481d-919e-b35a188a1431",
      traps: [
        {
          title: "Listing only one kind",
          body: "A question on measures taken wants both institutional and technological steps.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-technology",
      name: "Technology and better productivity",
      intuition:
        "When you are asked to suggest, pick a tool, say what it does and say what the farmer gains.",
      definition:
        "- Good quality, high yielding seeds that resist disease and drought.\n" +
        "- Irrigation that saves water, such as drip and sprinkler systems.\n" +
        "- Machines, soil testing and the right dose of fertiliser.\n" +
        "- Weather forecasts and advice by radio, television and phone.\n" +
        "- Organic manure, crop rotation and biological pest control for healthy soil.\n" +
        "- Research bodies and farm universities.",
      formula: {
        label: "Suggestion pattern",
        latex: "\\text{tool} \\rightarrow \\text{what it does} \\rightarrow \\text{gain to farmer}",
      },
      authoredExample: {
        prompt: "How can weather forecasts and soil testing help a farmer? Give one gain from each.",
        steps: [
          "A forecast of heavy rain lets the farmer delay sowing or spraying, so seed and chemicals are not washed away.",
          "A soil test shows what the soil lacks, so the right fertiliser is bought and money is saved.",
        ],
        answer: "Forecasts protect the work; soil tests cut waste on fertiliser.",
      },
      selfCheckExample: {
        prompt: "What does organic farming use in place of chemical fertilisers?",
        steps: ["Organic manure and compost."],
        answer: "Organic manure and compost",
      },
      practiceSet: [
        { prompt: "Which broadcasts tell farmers about the weather?", answer: "Special weather bulletins on radio and television" },
        { prompt: "What kind of seeds would help a crop survive a pest attack?", answer: "Disease and pest resistant varieties" },
      ],
      pyqExampleId: "7344e116-6518-45bb-bc87-e46271de1a36",
      traps: [
        {
          title: "Technology and institutions mixed",
          body: "If the question says technological, give seeds, machines, irrigation and research, not loans or land laws.",
        },
      ],
    },
  ],
};
