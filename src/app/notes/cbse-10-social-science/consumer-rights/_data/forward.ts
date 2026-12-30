import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_CR_FORWARD_NOTE: SubtopicNote = {
  subtopicName: "Taking the Consumer Movement Forward",
  title: "Taking the Consumer Movement Forward",
  oneLineDefinition:
    "The movement has grown and won laws, but slow and costly redressal and low awareness still hold it back.",
  whyItMatters:
    "4 questions from the NCERT book: a critical look at the movement's progress, two true or false statements on the redressal system and how consumers can stand together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxcr-progress",
      name: "Progress and limits of the movement",
      intuition:
        "Buyers now have courts of their own, yet many still do not know the way there or cannot spare the time.",
      definition:
        "- **24 December:** National Consumers' Day, the day COPRA was enacted in 1986. India is one of the countries with an exclusive authority for consumer redressal.\n" +
        "- More than **2000** consumer groups; only about **50 to 60** well organised and recognised.\n" +
        "- **Limits:** the process is cumbersome, costly and slow; lawyers often needed; cash memos missing; many purchases are small.\n" +
        "- **2019 amendment:** internet buying, liability of providers and makers, mediators at all three tiers.\n" +
        "- Awareness spreads slowly; laws for unorganised workers are weakly enforced. Success needs everyone's active involvement.",
      formula: {
        label: "Critically examine",
        latex: "\\text{gains} + \\text{limits} + \\text{what is needed}",
      },
      authoredExample: {
        prompt: "What does a mediator do in a consumer dispute, and since which amendment is this encouraged? (2 marks)",
        steps: [
          "A mediator is a neutral person who helps the two sides settle outside the commission.",
          "The 2019 amendment encourages it at all three tiers.",
        ],
        answer: "A neutral go-between; the 2019 amendment.",
      },
      selfCheckExample: {
        prompt: "About how many consumer groups are well organised and recognised?",
        steps: ["The total is over 2000 but the organised ones are few."],
        answer: "About 50 to 60",
      },
      practiceSet: [
        { prompt: "What is observed on 24 December?", answer: "National Consumers' Day" },
        { prompt: "Name one reason many people do not file a complaint.", answer: "It takes time and money." },
      ],
      pyqExampleId: "2b3014cd-43cc-44c8-80fd-7d92fea5c851",
      traps: [
        {
          title: "Only praise in a critical answer",
          body: "Critically examine asks for both sides. Give the gains and then the limits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxcr-solidarity",
      name: "How consumers can stand together",
      intuition:
        "One complaint can be ignored. A hundred from one colony cannot.",
      definition:
        "- Form **consumer groups** and **forums** or **protection councils**.\n" +
        "- **Residents' Welfare Associations** take up a member's case.\n" +
        "- File a **class action suit** together.\n" +
        "- Spread **awareness**; the movement needs voluntary effort and struggle by all.\n" +
        "- Councils get government funds for awareness work.",
      formula: {
        label: "Ways of acting together",
        latex: "\\text{groups} + \\text{councils} + \\text{welfare associations} + \\text{joint suits}",
      },
      authoredExample: {
        prompt: "Many residents get wrong bills from the same company. Suggest two ways to act together. (2 marks)",
        steps: [
          "Ask the Residents' Welfare Association to take up the matter.",
          "File a class action suit as a group.",
        ],
        answer: "Through the association or a joint suit.",
      },
      selfCheckExample: {
        prompt: "What is a case filed by many consumers together called?",
        steps: ["It has a two word name plus suit."],
        answer: "A class action suit",
      },
      practiceSet: [
        { prompt: "Which local body may take up a member's unfair trade case?", answer: "A Residents' Welfare Association" },
        { prompt: "Who funds consumer councils for awareness work?", answer: "The government" },
      ],
      pyqExampleId: "c00f39f3-ec7a-426d-a95f-0c0e89cc1e2b",
      traps: [
        {
          title: "Solidarity written as individual action",
          body: "The question asks how consumers act together, not what one person does.",
        },
      ],
    },
  ],
};
