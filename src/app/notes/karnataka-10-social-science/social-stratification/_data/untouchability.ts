import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SS_UNTOUCHABILITY_NOTE: SubtopicNote = {
  subtopicName: "Untouchability and Its Eradication",
  title: "Untouchability, Prejudice and the Law",
  oneLineDefinition:
    "Untouchability is the practice of treating some castes as impure; Article 17 of the Constitution abolishes it and makes its practice in any form a punishable offence.",
  whyItMatters:
    "3 questions, all 1 mark: the meaning of prejudice (2023), and the provision of the Constitution that ends untouchability, asked in 2025 and its importance in 2026. The paper prints \"section\" for what the Constitution calls an Article.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxss-article-seventeen",
      name: "Article 17 and the laws against untouchability",
      intuition:
        "For centuries some people were kept away from wells, temples and schools only because of their birth. The Constitution did not just ask people to stop: it abolished the practice and made it a crime.",
      definition:
        "- **Article 17** of the Constitution **abolishes untouchability** and **forbids its practice in any form**.\n" +
        "- Enforcing any disability arising out of untouchability is an **offence punishable by law**.\n" +
        "- **Article 15** forbids discrimination on grounds of religion, race, caste, sex or place of birth.\n" +
        "- Laws: the **Untouchability (Offences) Act of 1955**, renamed the **Protection of Civil Rights Act** in 1976, and the **Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act of 1989**.\n" +
        "- **Watch the word:** Karnataka papers sometimes print \"Section 17\". In the Constitution it is an **Article**; write \"Article 17\".",
      formula: {
        label: "From the Constitution to the courts",
        latex: "\\text{Untouchability abolished} \\rightarrow \\text{Practice forbidden} \\rightarrow \\text{Punishable offence}",
      },
      authoredExample: {
        prompt: "A shopkeeper refuses to sell water to a person because of his caste. What does the law say?",
        steps: [
          "Refusing a service because of caste is a practice of untouchability.",
          "The Constitution abolishes untouchability in any form.",
          "The Protection of Civil Rights Act makes such an act a punishable offence.",
        ],
        answer: "It is a crime: the shopkeeper can be punished under the law",
      },
      selfCheckExample: {
        prompt: "What was the Untouchability (Offences) Act renamed?",
        steps: [
          "The old Act was strengthened and given a new name.",
          "The new name stresses the civil rights of every citizen.",
        ],
        answer: "The Protection of Civil Rights Act",
      },
      practiceSet: [
        { prompt: "Which Article forbids discrimination on grounds of religion, race, caste, sex or place of birth?", answer: "Article 15" },
        { prompt: "Name the law that protects Scheduled Castes and Scheduled Tribes from atrocities.", answer: "The Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act" },
        { prompt: "True or false: practising untouchability in private is allowed.", answer: "False. It is forbidden in any form" },
      ],
      pyqExampleId: "8ccb91e5-388d-495e-b08f-1c51abfc348f",
      traps: [
        {
          title: "Saying untouchability is only discouraged",
          body: "The Constitution abolishes it, and practising it is a punishable offence, not just bad manners.",
        },
        {
          title: "Writing Section for Article",
          body: "Even if the paper prints Section, the Constitution's provision is an Article. Writing the correct word shows you know the Constitution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxss-prejudice-meaning",
      name: "Meaning of prejudice",
      intuition:
        "Prejudice is judging before knowing. You meet someone for the first time and already think you know what kind of person they are, only because of their caste, religion or region.",
      definition:
        "- **Prejudice** is the **opinion a person forms about another person or community before getting to know them**.\n" +
        "- It may be **positive or negative**, but a negative prejudice is what leads to **discrimination** and untouchability.\n" +
        "- It is often based on **caste, religion, sex, colour or region**.",
      formula: {
        label: "Prejudice",
        latex: "\\text{Opinion} + \\text{before knowing the person} = \\text{Prejudice}",
      },
      authoredExample: {
        prompt: "A new classmate comes from another state. Before speaking to him, Ravi decides he must be rude. Name Ravi's attitude and explain.",
        steps: [
          "Ravi has formed an opinion about the classmate.",
          "He formed it before knowing him, only because of where he comes from.",
          "An opinion formed before knowing a person is prejudice.",
        ],
        answer: "Prejudice: a judgement made before knowing the person",
      },
      selfCheckExample: {
        prompt: "Can a prejudice be positive?",
        steps: [
          "Prejudice is any opinion formed before knowing a person.",
          "Such an opinion can be good or bad.",
        ],
        answer: "Yes. It can be positive or negative",
      },
      practiceSet: [
        { prompt: "Fill in the blank: an opinion formed about a person before knowing him is called ________.", answer: "Prejudice" },
        { prompt: "What does negative prejudice often lead to?", answer: "Discrimination" },
      ],
      pyqExampleId: "cce736d9-72cf-4fbf-845e-d591aeb5d013",
      traps: [
        {
          title: "Defining prejudice as unequal treatment",
          body: "Unequal treatment is discrimination. Prejudice is the opinion that comes before it.",
        },
        {
          title: "Saying prejudice is always negative",
          body: "A prejudice can be positive or negative. It is the negative kind that leads to discrimination.",
        },
      ],
    },
  ],
};
