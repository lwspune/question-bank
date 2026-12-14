import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IC_DIRECTIVES_NOTE: SubtopicNote = {
  subtopicName: "Directive Principles and Duties",
  title: "Directive Principles and Duties",
  oneLineDefinition:
    "Which Directive Principles are socialistic, which were added by amendment, Article 46 and tribal land, Ambedkar's view of them, and the Fundamental Duties that voting is not one of.",
  whyItMatters:
    "Seven questions in the bank: four on the Directive Principles, three on the Fundamental Duties.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsicdp-principles",
      name: "Directive Principles",
      intuition: "The Directive Principles (मार्गदर्शक तत्त्वे) bind the government before voters, not before courts.",
      definition:
        "- **Socialistic**: Article 39(c) no concentration of wealth, **39(d) equal pay for equal work**, **39A equal justice and free legal aid**. The **uniform civil code** (Article 44) is a liberal-intellectual one.\n" +
        "- **Added later**: **38(2)** minimise income inequality (44th Amendment); **39A** legal aid and **48A** environment and forests (42nd). 39(a) livelihood and 39(d) were original.\n" +
        "- **Article 46**: protect the weaker sections, the base of state rules barring **tribal land** passing to non-tribals.\n" +
        "- **Dr. B. R. Ambedkar**: they have no binding force, but whoever holds power 'will have to answer for them before the electorate'.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article behind barring tribal land transfer to non-tribals", "Article 46"], pyqExampleId: "93bc192c-9c91-48a0-93d4-b5033fecd2a9" },
          { cells: ["Not a socialistic principle", "Uniform civil code"], pyqExampleId: "74fcbc50-d836-4f83-b8d8-74c466b44f6b" },
          { cells: ["Added by amendment: income inequality, environment, equal pay, legal aid, livelihood", "Income inequality, environment, legal aid"], pyqExampleId: "5e0e00c0-7950-4eda-bfd2-5c0aab22a5b6" },
          { cells: ["'Answer for them before the electorate' was said by", "Dr. B. R. Ambedkar"], pyqExampleId: "819d4edf-10ed-45e6-8889-aa6cfb1783ab" },
        ],
      },
      pyqExampleId: "5e0e00c0-7950-4eda-bfd2-5c0aab22a5b6",
      selfCheckExample: {
        prompt: "Which amendment added Article 48A on the environment?",
        steps: ["It was the large 1976 amendment.", "The same one added the Fundamental Duties."],
        answer: "The 42nd.",
      },
      practiceSet: [{ prompt: "Which article holds the uniform civil code?", answer: "Article 44" }],
      traps: [
        {
          title: "Equal pay is original",
          body: "**39(d)** equal pay for equal work was in the original text. **39A** legal aid was added by the 42nd.",
        },
        {
          title: "44th for income",
          body: "Minimising income inequality, **38(2)**, came with the **44th** Amendment, not the 42nd.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicdp-duties",
      name: "Fundamental Duties",
      intuition: "Article 51A lists duties (मूलभूत कर्तव्ये); MPSC offers things that sound like duties but are rights or directives.",
      definition:
        "- **Article 51A**, added by the **42nd Amendment** (1976).\n" +
        "- Among them: respect the Constitution and its ideals, **defend the country and render national service** when called, **safeguard public property**, develop the **scientific temper**.\n" +
        "- Not duties: **voting** (a right), organising panchayats, reducing income inequality, a uniform civil code (all Directive Principles), and compulsory military service.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not a fundamental duty", "Casting a vote"], pyqExampleId: "f1eb3310-2f62-4a00-836a-2d58203b0541" },
          { cells: ["Duty of citizens among panchayats, inequality, defence, military service, UCC, voting", "Only defending the country"], pyqExampleId: "c88011f9-8312-488e-89fd-ee45f85e502b" },
        ],
      },
      pyqExampleId: "f1eb3310-2f62-4a00-836a-2d58203b0541",
      selfCheckExample: {
        prompt: "Which committee recommended the Fundamental Duties?",
        steps: ["It reported in 1976.", "It was named after a Union minister."],
        answer: "The Swaran Singh Committee.",
      },
      practiceSet: [{ prompt: "Which article lists the Fundamental Duties?", answer: "Article 51A" }],
      traps: [
        {
          title: "National, not military, service",
          body: "The duty is to render **national service** when called upon. Compulsory **military** service is not in Article 51A.",
        },
        {
          title: "Directives in disguise",
          body: "Organising panchayats and a uniform civil code are duties of the **State** (Directive Principles), not of citizens.",
        },
      ],
    },
  ],
};
