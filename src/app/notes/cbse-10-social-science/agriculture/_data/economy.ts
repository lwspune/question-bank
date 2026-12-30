import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AG_ECONOMY_NOTE: SubtopicNote = {
  subtopicName: "Agriculture and the National Economy",
  title: "Agriculture and the National Economy",
  oneLineDefinition:
    "Agriculture is a primary activity that feeds India, supplies industry and gives work to a very large share of the people.",
  whyItMatters:
    "2 questions, both from 2024 papers: the importance of agriculture to the Indian economy, and three effects of globalisation on farming.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxag-economy-role",
      name: "Why agriculture matters",
      intuition:
        "A cotton shirt, a cup of tea and a plate of rice all begin on a farm. Farming feeds people, mills and export markets at once.",
      definition:
        "- **A primary activity:** it produces most of the food we consume.\n" +
        "- **Work:** about two-thirds of India's people are engaged in it.\n" +
        "- **Raw material:** cotton, jute, sugarcane and oilseeds feed industries.\n" +
        "- **Exports:** tea, coffee and spices earn money from abroad.\n" +
        "- It also buys industrial goods such as fertilisers, pumps and tractors.",
      formula: {
        label: "Four roles",
        latex: "\\text{food} + \\text{jobs} + \\text{raw material} + \\text{exports}",
      },
      authoredExample: {
        prompt: "Explain how agriculture and industry depend on each other, with two examples.",
        steps: [
          "Farms give industry raw material: cotton goes to textile mills and sugarcane to sugar mills.",
          "Industry gives farms inputs: fertilisers, pumps and tractors raise output.",
        ],
        answer: "Farming supplies raw material and buys inputs, so each helps the other grow.",
      },
      selfCheckExample: {
        prompt: "Name three agricultural products India exports.",
        steps: ["The textbook names tea, coffee and spices."],
        answer: "Tea, coffee and spices",
      },
      practiceSet: [
        { prompt: "Is agriculture a primary, secondary or tertiary activity?", answer: "Primary" },
        { prompt: "Name one crop that is raw material for the jute industry.", answer: "Jute" },
      ],
      pyqExampleId: "23ece4e8-7184-4849-ae89-40c05c1e4e09",
      traps: [
        {
          title: "Only saying it gives food",
          body: "An importance answer needs separate points: food, jobs, raw material and exports.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-globalisation",
      name: "Globalisation and Indian farming",
      intuition:
        "When the world's markets open, an Indian farmer competes with a farmer abroad who may be given heavy help by his government.",
      definition:
        "The present NCERT agriculture chapter does not cover this. The 2024 paper asked it, so keep it short.\n" +
        "- Since the 1990s farmers have faced stiff **international competition**, because developed countries subsidise their farmers heavily.\n" +
        "- Many shift from cereals to **high value crops** such as fruit, vegetables and herbs.\n" +
        "- New inputs such as genetically modified seeds raise costs for small farmers, and **organic farming** draws more interest.",
      formula: {
        label: "Three effects",
        latex: "\\text{competition, new crops, new costs}",
      },
      authoredExample: {
        prompt: "Why might a small farmer switch from growing wheat to growing vegetables today? Give two reasons.",
        steps: [
          "Vegetables are a high value crop that can earn more from a small plot.",
          "Some of this produce can also reach markets abroad.",
        ],
        answer: "Higher returns and access to wider markets.",
      },
      selfCheckExample: {
        prompt: "What kind of farming depends less on expensive chemicals?",
        steps: ["Organic farming uses organic inputs instead."],
        answer: "Organic farming",
      },
      practiceSet: [
        { prompt: "From which decade has Indian farming felt the pressure of global competition most?", answer: "The 1990s" },
        { prompt: "What kind of help do developed countries give their farmers that hurts Indian growers?", answer: "Heavy subsidies" },
      ],
      pyqExampleId: "88a92f3e-6147-41c7-89af-80974d396284",
      traps: [
        {
          title: "Only good effects or only bad",
          body: "Give both sides: new crops and markets as well as competition and cost.",
        },
      ],
    },
  ],
};
