import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_DV_NATIONAL_NOTE: SubtopicNote = {
  subtopicName: "National Development",
  title: "Deciding What a Country Should Aim For",
  oneLineDefinition:
    "Since people have different goals, their ideas of national development also differ, so a country has to ask who benefits and what is fair.",
  whyItMatters:
    "2 questions, both from the NCERT book and neither from a board paper: one on the goal for a country hit by dumped toxic waste and one on what India should do to become a developed country.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxdv-national",
      name: "Judging an idea of national development",
      intuition:
        "One student may want more factories, another cleaner air. Before we pick, we ask who gains and who pays.",
      definition:
        "- People's ideas of a country's development can be **different and even conflicting**.\n" +
        "- Not all ideas are equally good. Ask: is it **fair and just** for all? Is there a **better way**? Would it help **many people or only a small group**?\n" +
        "- **National development** means thinking about these questions.\n" +
        "- Case to quote: toxic waste dumped in Abidjan, in Ivory Coast. A foreign company saved money and a local firm earned a contract, while the city's people fell ill and some died.",
      authoredExample: {
        prompt: "A plan would set up a chemical plant that gives a few hundred jobs but pollutes the river used by several villages. Judge the plan. (3 marks)",
        steps: [
          "Who gains: the owners, and the few hundred who get jobs.",
          "Who loses: the villagers whose drinking and farming water is polluted, a much larger number.",
          "Fairness: the losers did not choose this and get nothing back.",
          "Better way: build the plant only with proper treatment of its waste.",
        ],
        answer: "Not acceptable as it stands; it helps a few at the cost of many",
      },
      selfCheckExample: {
        prompt: "What should a country do if a foreign ship wants to leave hazardous waste on its shores for a fee?",
        steps: [
          "The fee helps only the firm that signs the contract.",
          "The waste harms the health of many people and the sea.",
          "So the country should refuse it.",
        ],
        answer: "Refuse, and protect people's health and the environment",
      },
      practiceSet: [
        { prompt: "Why can people disagree about what a country should do to develop?", answer: "Their own goals differ, so their ideas for the country differ too" },
        { prompt: "What is the first test for an idea of development?", answer: "Whether it helps a large number of people or only a small group" },
        { prompt: "In the Abidjan case, how many tonnes of liquid toxic waste were dumped?", answer: "500 tonnes" },
      ],
      pyqExampleId: "250cd2ea-a058-4f4e-9771-2d8a1f8d4daa",
      traps: [
        {
          title: "Writing only a slogan",
          body: "Do not just write that India should become developed. Name the steps: higher income shared fairly, better health and schools, public facilities, and care for resources.",
        },
      ],
    },
  ],
};
