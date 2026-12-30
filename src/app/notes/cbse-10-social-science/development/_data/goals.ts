import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_DV_GOALS_NOTE: SubtopicNote = {
  subtopicName: "Income and Other Goals",
  title: "More Than Money: Income and Other Goals",
  oneLineDefinition:
    "Most people want more income, but they also want equal treatment, freedom, security and respect, so development is a mix of goals.",
  whyItMatters:
    "4 questions, two of them from board papers: a 1 mark item on a factory worker's goal in 2023 and a 5 mark answer on social and economic goals in 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxdv-income-goals",
      name: "What money can stand for",
      intuition:
        "Regular work, a better wage and a fair price for a crop all come to one thing: more income. That is why income is the first goal most people name.",
      definition:
        "- What many people want in common: **regular work, better wages and a decent price** for what they produce. In short, **more income**.\n" +
        "- Money, or the things money buys, is **one** factor that our life depends on.\n" +
        "- A goal that suits a worker is one that improves the worker's own life. Longer hours or more work for the same pay do not.",
      table: {
        columns: ["Kind of goal", "Examples"],
        rows: [
          {
            cells: ["Economic goals", "Higher income, regular work, better wages, fair prices for crops and other produce"],
            noteAmber: "Board 2023 asked for a factory worker's goal (1 mark).",
          },
          { cells: ["Social goals", "Equal treatment, freedom, security, respect from others, no discrimination"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sort these into economic and social goals: a fair price for milk, being treated as an equal at work, a regular salary.",
        steps: [
          "A fair price for milk adds to income, so it is economic.",
          "A regular salary is also about income, so it is economic.",
          "Equal treatment cannot be bought, so it is social.",
        ],
        answer: "Economic: fair price and regular salary. Social: equal treatment",
      },
      practiceSet: [
        { prompt: "What common thing lies behind regular work, better wages and fair crop prices?", answer: "A wish for more income" },
        { prompt: "Give one goal that money cannot by itself buy.", answer: "Respect from others (or equal treatment, or freedom)" },
        { prompt: "What do people resent, according to this idea of non-income goals?", answer: "Discrimination" },
      ],
      pyqExampleId: "2fb870ef-b4b8-4e51-b67f-4fdd78695309",
      traps: [
        {
          title: "Calling more hours a goal",
          body: "A worker wants better wages, not longer working hours. Choose the option that makes the person's life better.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-mix-goals",
      name: "Choosing with a mix of goals",
      intuition:
        "A higher salary far from home may cost you time with family and a sense of safety. People weigh all of this together.",
      definition:
        "- Some things that matter are **not easily measured**, yet they count: family time, friendship, a sense of security, dignity.\n" +
        "- A job is judged by pay **and** facilities for family, working atmosphere, chance to learn and whether it is regular.\n" +
        "- Women in paid work gain **dignity** at home and in society. Respect for women also brings more sharing of housework and more women working.\n" +
        "- So developmental goals are not only about better income.",
      authoredExample: {
        prompt: "A person is offered a high paying job that is not secure, and a lower paying one that is permanent and near home. Show why this choice is about more than income. (3 marks)",
        steps: [
          "The first job gives more money, which buys more goods.",
          "The second gives job security, so the person need not fear losing it.",
          "Being near home leaves time for family and a sense of freedom.",
          "The person may choose the second, because security and family life are also goals.",
        ],
        answer: "People choose on a mix of goals: income, security, time and freedom",
      },
      selfCheckExample: {
        prompt: "Give two things that would make a working day better even if the pay stayed the same.",
        steps: ["A safe workplace.", "Being treated with respect by the people around."],
        answer: "Safety and respect at work",
      },
      practiceSet: [
        { prompt: "Why is it wrong to ignore what cannot be measured?", answer: "Such things, for example security or respect, can mean a lot in our lives" },
        { prompt: "What may a safe and secure environment let more women do?", answer: "Take up different jobs or run a business" },
        { prompt: "Name one thing besides pay to check before taking a job in a distant place.", answer: "Facilities for the family (or the working atmosphere, or the chance to learn)" },
      ],
      pyqExampleId: "def56b40-efb1-487b-8f81-1b620211986c",
      traps: [
        {
          title: "Writing only income goals",
          body: "A question on the goals of development wants social goals as well as economic ones. Give both under separate headings.",
        },
      ],
    },
  ],
};
