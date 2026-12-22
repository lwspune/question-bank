import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SC_DOWRY_NOTE: SubtopicNote = {
  subtopicName: "Dowry",
  title: "Dowry",
  oneLineDefinition:
    "Dowry is money, gold or goods demanded from the bride's family at a marriage; it is banned by the Dowry Prohibition Act, 1961, and it keeps women unequal to men.",
  whyItMatters:
    "1 question, from 2026: a 2-mark answer justifying that the dowry system leads to gender inequality.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxsc-dowry",
      name: "How dowry leads to gender inequality",
      intuition:
        "If a family knows that marrying a daughter will cost it a fortune, it starts to see her as a burden from the day she is born. That one belief is the root of every harm dowry does.",
      definition:
        "- **Dowry** is the money, gold, vehicles or other goods that the bridegroom's family demands from the bride's family at the time of marriage.\n" +
        "- Giving, taking or demanding dowry is an offence under the **Dowry Prohibition Act, 1961**.\n" +
        "**Why it leads to gender inequality**, one point a line:\n" +
        "- A daughter is seen as a **burden** on her family, so girls get less care and education than boys.\n" +
        "- Women are **harassed**, and even killed, after marriage for more dowry.\n" +
        "- It encourages **female foeticide and infanticide**, because parents fear the cost of a daughter's marriage.\n" +
        "- All this **lowers the status of women** and keeps them unequal to men.",
      formula: {
        label: "How dowry spreads inequality",
        latex: "\\text{Dowry} \\rightarrow \\text{Daughter seen as a burden} \\rightarrow \\text{Neglect, harassment, foeticide} \\rightarrow \\text{Gender inequality}",
      },
      authoredExample: {
        prompt: "Suggest three ways to end the dowry system.",
        steps: [
          "Enforce the Dowry Prohibition Act strictly and report every dowry demand to the police.",
          "Educate girls and help them earn, so that they are not seen as a burden.",
          "Create awareness, and let young people refuse to marry where dowry is demanded.",
        ],
        answer: "Strict enforcement of the law, education and jobs for girls, and public awareness",
      },
      selfCheckExample: {
        prompt: "Why do some parents spend less on a daughter's education because of dowry?",
        steps: [
          "They expect to spend a large sum on her dowry at marriage.",
          "So they save money by giving her less schooling than her brother.",
        ],
        answer: "They see her as a cost to be met at marriage, so they neglect her education",
      },
      practiceSet: [
        { prompt: "What is dowry?", answer: "Money, gold or goods demanded from the bride's family by the bridegroom's family at the time of marriage" },
        { prompt: "Which law bans dowry in India?", answer: "The Dowry Prohibition Act, 1961" },
        { prompt: "How is dowry linked to female foeticide?", answer: "Parents who fear the cost of a daughter's dowry may kill a female foetus" },
      ],
      pyqExampleId: "884b0504-c772-4fef-97bd-b0a458573713",
      traps: [
        {
          title: "Describing dowry without linking it to inequality",
          body: "A \"justify\" answer must show HOW dowry makes women unequal: daughters seen as a burden, neglect, harassment, foeticide.",
        },
        {
          title: "Calling dowry a gift",
          body: "A gift is given freely. Dowry is demanded, and taking or giving it is an offence under the law.",
        },
      ],
    },
  ],
};
