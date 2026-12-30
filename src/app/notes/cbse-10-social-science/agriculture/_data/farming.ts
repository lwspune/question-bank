import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AG_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Types of Farming",
  title: "Types of Farming",
  oneLineDefinition:
    "Indian farming ranges from small plots that feed a family to large plantations that grow one crop for industry.",
  whyItMatters:
    "26 questions, the most in this chapter. Twenty five are from board papers of 2023 to 2026: features of the four kinds of farming, comparisons, support-the-statement answers, a Rinjha story set and matching MCQs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxag-primitive",
      name: "Primitive subsistence (slash and burn) farming",
      intuition:
        "A family clears a patch, burns the cuttings, sows food for itself and moves on when the soil is tired. Nature then has time to recover the old patch.",
      definition:
        "- **Where:** a few pockets of India, on small patches.\n" +
        "- **Tools and labour:** hoe, dao and digging sticks; family or community labour.\n" +
        "- **Depends on:** monsoon, natural fertility and suitable conditions.\n" +
        "- **Method:** slash and burn; the farmer shifts to a fresh patch when fertility falls.\n" +
        "- **Productivity:** low, since no fertilisers or modern inputs are used.\n" +
        "- **Names in India:** jhumming (north-east), Pamlou (Manipur), Dipa (Bastar), Bewar or Dahiya (Madhya Pradesh), Podu or Penda (Andhra Pradesh), Kumari (Western Ghats), Khil (Himalayan belt), Kuruwa (Jharkhand).\n" +
        "- **Abroad:** Milpa (Mexico and Central America), Ladang (Indonesia), Roca (Brazil).",
      formula: {
        label: "The cycle",
        latex: "\\text{clear} \\rightarrow \\text{burn} \\rightarrow \\text{grow food} \\rightarrow \\text{shift}",
      },
      authoredExample: {
        prompt: "Why is slash and burn farming said to let nature restore the soil?",
        steps: [
          "Farmers leave a patch when its fertility falls.",
          "While they farm elsewhere, natural processes rebuild the fertility of the old patch.",
        ],
        answer: "The rest period lets natural processes replenish the fertility.",
      },
      selfCheckExample: {
        prompt: "What is slash and burn farming called in Manipur and in the Bastar district?",
        steps: ["Manipur: Pamlou. Bastar: Dipa."],
        answer: "Pamlou and Dipa",
      },
      practiceSet: [
        { prompt: "Which crops does a family mainly grow in this system?", answer: "Cereals and other food crops to sustain itself" },
        { prompt: "By which name is slash and burn known in Mexico?", answer: "Milpa" },
        { prompt: "Which name does it carry in the Western Ghats?", answer: "Kumari" },
      ],
      pyqExampleId: "30405145-e507-4e2f-9484-b6dde616e8d3",
      traps: [
        {
          title: "Calling it commercial",
          body: "It feeds the family and community. The crop is not grown mainly for sale.",
        },
        {
          title: "Leaving out the name",
          body: "A story set on clearing and burning land expects the words primitive subsistence farming.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-intensive",
      name: "Intensive subsistence farming",
      intuition:
        "Too many mouths on too little land means every corner must be worked hard, season after season.",
      definition:
        "- **Where:** areas of high population pressure on land.\n" +
        "- **Labour intensive** farming.\n" +
        "- **High doses** of biochemical inputs and irrigation for higher production.\n" +
        "- **Small holdings:** the right of inheritance divides land among generations, making plots uneconomical.\n" +
        "- Farmers still take the maximum output, since they lack another source of living.",
      formula: {
        label: "Pressure chain",
        latex: "\\text{dense population} \\rightarrow \\text{small holdings} \\rightarrow \\text{heavy inputs and labour}",
      },
      authoredExample: {
        prompt: "How does the right of inheritance affect a family farm? Answer in two points.",
        steps: [
          "Land is divided among successive generations.",
          "The holdings grow small and uneconomical, so the family must work each plot hard.",
        ],
        answer: "It fragments land into small, uneconomical holdings.",
      },
      selfCheckExample: {
        prompt: "Name the two kinds of input used in heavy doses in intensive subsistence farming.",
        steps: ["Biochemical inputs, and irrigation."],
        answer: "Biochemical inputs and irrigation",
      },
      practiceSet: [
        { prompt: "Is intensive subsistence farming labour intensive or capital intensive?", answer: "Labour intensive" },
        { prompt: "Why do farmers keep cultivating tiny plots intensively?", answer: "They have no other source of livelihood." },
      ],
      pyqExampleId: "9e36e807-276d-48ab-86ac-b527e01cd330",
      traps: [
        {
          title: "Confusing it with primitive farming",
          body: "Intensive farming uses fertilisers and irrigation on settled land. Primitive farming uses neither and shifts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-commercial",
      name: "Commercial farming",
      intuition:
        "Here the crop is a product for sale, so the farmer spends on seeds and chemicals to get more from each field.",
      definition:
        "- **Main feature:** higher doses of **modern inputs** (HYV seeds, chemical fertilisers, insecticides, pesticides) for higher productivity.\n" +
        "- **Degree of commercialisation differs:** rice is commercial in **Haryana and Punjab** but subsistence in **Odisha**.\n" +
        "- **Plantation** is one type of commercial farming.",
      formula: {
        label: "Inputs to yield",
        latex: "\\text{HYV seeds} + \\text{fertiliser} + \\text{pesticide} \\rightarrow \\text{higher yield}",
      },
      authoredExample: {
        prompt: "Why can the same crop be commercial in one state and subsistence in another? Explain with rice.",
        steps: [
          "The purpose of growing differs between regions.",
          "In Punjab and Haryana rice is grown mainly to sell.",
          "In Odisha it is grown mainly for the family's own food.",
        ],
        answer: "It depends on the purpose: sale in Punjab and Haryana, own food in Odisha.",
      },
      selfCheckExample: {
        prompt: "Which type of commercial farming grows only one crop over a large estate?",
        steps: ["Plantation is the type of commercial farming that grows a single crop on a large area."],
        answer: "Plantation farming",
      },
      practiceSet: [
        { prompt: "In which state is rice mainly a subsistence crop?", answer: "Odisha" },
        { prompt: "What is the main aim of using modern inputs?", answer: "Higher productivity" },
      ],
      pyqExampleId: "3ae334ad-2a4b-4aed-802a-20879a44c2d6",
      traps: [
        {
          title: "Features without the word inputs",
          body: "Name the modern inputs one by one. A bare statement that yields are high is weak.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-plantation",
      name: "Plantation farming",
      intuition:
        "One crop, a vast estate, many workers and a factory waiting for the harvest.",
      definition:
        "- A type of commercial farming: **a single crop on a large area**.\n" +
        "- **Large tracts** of land, **capital intensive** inputs, **migrant labourers**.\n" +
        "- **Interface of agriculture and industry:** the whole produce is raw material for industry.\n" +
        "- Needs good **transport and communication** linking plantations, processing units and markets.\n" +
        "- Examples: tea, coffee, rubber, sugarcane, banana. Tea in Assam and North Bengal; coffee in Karnataka.",
      formula: {
        label: "Estate to factory",
        latex: "\\text{single crop} + \\text{capital and labour} \\rightarrow \\text{raw material}",
      },
      authoredExample: {
        prompt: "Why do plantations need a good transport network? Explain in two points.",
        steps: [
          "The produce is meant for sale, not for the family.",
          "It must reach processing industries and markets from the plantation area.",
        ],
        answer: "Because the produce has to move to factories and markets.",
      },
      selfCheckExample: {
        prompt: "Name an important plantation crop of Karnataka and one of North Bengal.",
        steps: ["The book names coffee in Karnataka and tea in North Bengal."],
        answer: "Coffee and tea",
      },
      practiceSet: [
        { prompt: "What kind of labourers usually work on plantations?", answer: "Migrant labourers" },
        { prompt: "Name a plantation crop that gives latex.", answer: "Rubber" },
      ],
      pyqExampleId: "940819df-bcd1-4644-8502-ceaa14f41e1f",
      traps: [
        {
          title: "Small mixed farm as a plantation",
          body: "A plantation grows one crop over a large area. Mixed crops on a small plot are not a plantation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxag-compare",
      name: "Comparing the types of farming",
      intuition:
        "Set the four side by side and differentiate questions answer themselves.",
      definition:
        "For a \"differentiate\" answer, compare point by point: purpose, land, inputs and use of the crop.",
      table: {
        columns: ["Point", "Primitive subsistence", "Intensive subsistence", "Commercial", "Plantation"],
        rows: [
          { cells: ["Land", "Small patches", "Small holdings", "Varies", "Large tracts"] },
          { cells: ["Inputs", "Simple tools, no fertiliser", "Much labour, heavy inputs", "Modern inputs", "Capital and migrant labour"] },
          {
            cells: ["Purpose", "Family food", "Maximum food from little land", "Sale", "Raw material for industry"],
            noteAmber: "Board 2024 asked to differentiate pairs of these.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which of the four uses the most capital and migrant labour?",
        steps: ["Plantation farming."],
        answer: "Plantation farming",
      },
      practiceSet: [
        { prompt: "Which two types of farming are meant mainly for sale?", answer: "Commercial and plantation" },
        { prompt: "Which type shifts to fresh land when fertility falls?", answer: "Primitive subsistence" },
      ],
      pyqExampleId: "e40e4cfc-03dd-4094-a2ee-c2e692ab3e40",
      traps: [
        {
          title: "Two separate paragraphs",
          body: "A differentiate question wants paired points. Match each feature of one with the same feature of the other.",
        },
      ],
    },
  ],
};
