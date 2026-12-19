import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_SEX_NOTE: SubtopicNote = {
  subtopicName: "Sex Composition",
  title: "Sex Composition and Sex Ratio",
  oneLineDefinition:
    "The sex ratio, how India calculates it, what it says about the status of women, and the countries and state with the highest and lowest ratios.",
  whyItMatters:
    "Three questions, two from board papers: the state with India's highest sex ratio (2024) and the country with the world's highest (2026), both map items.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscgp2-sex-ratio",
      name: "Sex ratio",
      intuition:
        "Count the women for every thousand men. Under a thousand means fewer women than men.",
      definition:
        "The **sex ratio** is the ratio between the number of women and men in the population. It is important information about the **status of women** in a country.\n\n" +
        "- World average: **990 females per 1000 males**.\n" +
        "- Highest: **Latvia, Estonia, Russia and Ukraine**, with **1162** females per 1000 males.\n" +
        "- Lowest: **Saudi Arabia**, with **667**.\n" +
        "- **Asia** in general has a low sex ratio: China, India, Bhutan, Pakistan, Afghanistan.\n" +
        "- In India, **Kerala** has the highest sex ratio (**1084**, Census 2011), because many working men go abroad.",
      formula: {
        label: "Sex ratio (as calculated in India)",
        latex: "\\text{Sex ratio} = \\dfrac{\\text{Total female population}}{\\text{Total male population}} \\times 1000",
        symbols: [
          { symbol: "\\(\\text{Sex ratio}\\)", meaning: "females per thousand males" },
        ],
      },
      authoredExample: {
        prompt: "A district has 4,80,000 females and 5,00,000 males. Find its sex ratio.",
        steps: [
          "Given: females 4,80,000; males 5,00,000.",
          "\\(\\text{Sex ratio} = \\dfrac{4{,}80{,}000}{5{,}00{,}000} \\times 1000 = 960\\)",
        ],
        answer: "960 females per 1000 males.",
      },
      pyqExampleId: "108dab14-69ed-4bf9-a987-1eaa46a4e3f6",
      selfCheckExample: {
        prompt: "A town has 9,300 females and 10,000 males. Is its sex ratio above or below the world average?",
        steps: ["\\(\\dfrac{9{,}300}{10{,}000} \\times 1000 = 930\\)", "The world average is 990."],
        answer: "930, below the world average.",
      },
      practiceSet: [
        { prompt: "Which country has the lowest sex ratio in the world?", answer: "Saudi Arabia (667)" },
        { prompt: "What does the sex ratio tell us about a country?", answer: "The status of women in that country" },
      ],
      traps: [
        {
          title: "Females per thousand males",
          body: "India's sex ratio puts **females on top** and males below. Turning the fraction over gives a wrong figure.",
        },
      ],
    },
  ],
};
