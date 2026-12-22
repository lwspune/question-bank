import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SC_MARRIAGE_NOTE: SubtopicNote = {
  subtopicName: "Child Marriage",
  title: "Child Marriage",
  oneLineDefinition:
    "Child marriage is the marriage of a girl below 18 or a boy below 21; it is banned by the Prohibition of Child Marriage Act, 2006, and is prevented by schooling, birth registration, the law and awareness.",
  whyItMatters:
    "1 question, from 2025: a 2-mark answer on how child marriage can be prevented, set as an OR choice.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxsc-marriage-prevention",
      name: "Preventing child marriage",
      intuition:
        "A girl married at 14 usually leaves school, becomes a mother too young and loses the chance to earn. Each remedy blocks one road to that early marriage: school keeps her busy and valued, a birth certificate proves her age, and the law and neighbours stand in the way.",
      definition:
        "- **Child marriage** is the marriage of a **girl below 18 years** or a **boy below 21 years**.\n" +
        "- It is banned by the **Prohibition of Child Marriage Act, 2006**.\n" +
        "- **Harm:** the girl leaves school, early pregnancy endangers her health and her baby's, and she loses the chance to become independent.\n" +
        "**How to prevent it**, one point a line:\n" +
        "- **Keep every child in school** up to 18, and give the education of girls priority.\n" +
        "- **Register every birth**, so that a child's age can be proved.\n" +
        "- **Enforce the law strictly**, and report a child marriage to the Child Marriage Prohibition Officer or to Childline.\n" +
        "- **Create awareness** among parents and the community about its harmful effects.",
      formula: {
        label: "Four ways to stop it",
        latex: "\\text{School} + \\text{Birth registration} + \\text{The law} + \\text{Awareness} \\rightarrow \\text{No child marriage}",
      },
      authoredExample: {
        prompt: "Neighbours learn that a 16-year-old girl in their street is to be married next month. What should they do, and why?",
        steps: [
          "The girl is below 18, so this is a child marriage, banned by the Prohibition of Child Marriage Act, 2006.",
          "They should talk to the parents about the harm: the girl will leave school and an early pregnancy can endanger her health.",
          "If the parents go ahead, they should report it to the Child Marriage Prohibition Officer or to Childline, so that the marriage is stopped.",
        ],
        answer: "Explain the harm to the parents and, if needed, report it to the officer or Childline; the marriage is illegal",
      },
      selfCheckExample: {
        prompt: "How does registering every birth help to prevent child marriage?",
        steps: [
          "A birth certificate shows the exact date of birth.",
          "So the age of a bride or groom can be checked, and an underage marriage can be stopped.",
        ],
        answer: "It gives proof of age, so an underage marriage can be detected and stopped",
      },
      practiceSet: [
        { prompt: "What is the legal minimum age of marriage for a girl in India?", answer: "18 years" },
        { prompt: "What is the legal minimum age of marriage for a boy in India?", answer: "21 years" },
        { prompt: "Name the law that bans child marriage.", answer: "The Prohibition of Child Marriage Act, 2006" },
      ],
      pyqExampleId: "049010fe-a1c9-4071-8b00-2518d868a2e5",
      traps: [
        {
          title: "Giving the same age for boys and girls",
          body: "The minimum age is 18 for a girl and 21 for a boy. Writing 18 for both is wrong.",
        },
        {
          title: "Only saying \"it is against the law\"",
          body: "A prevention answer needs ways to act: keep girls in school, register births, enforce the law and report cases, and create awareness.",
        },
        {
          title: "Thinking it is only the family's business",
          body: "A child marriage is an offence, not a private family matter. Anyone who knows of one can report it to the Child Marriage Prohibition Officer or to Childline.",
        },
      ],
    },
  ],
};
