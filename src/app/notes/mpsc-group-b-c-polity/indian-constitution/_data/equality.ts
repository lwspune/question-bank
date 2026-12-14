import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_EQUALITY_NOTE: SubtopicNote = {
  subtopicName: "Right to Equality and Freedoms",
  title: "Right to Equality and Freedoms",
  oneLineDefinition:
    "Articles 14 to 18 and their exceptions, the six groups of Fundamental Rights and which reach foreigners, the grounds for limiting free speech, and Articles 23 and 24.",
  whyItMatters:
    "Thirteen questions in the bank, five of them on Articles 14 to 18 alone. Learn those five articles by number before anything else.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiceq-equality",
      name: "Articles 14 to 18",
      intuition: "Five articles, five ideas, always asked as a match: learn number and idea as one pair.",
      definition:
        "- **Article 14**: **equality before law** (कायद्यासमोर समानता) and equal protection of the laws.\n" +
        "- **Article 15**: no discrimination on grounds of **religion, race, caste, sex or place of birth**.\n" +
        "- **Article 16**: **equality of opportunity in public employment**.\n" +
        "- **Article 17**: **untouchability abolished**.\n" +
        "- **Article 18**: **titles abolished**.\n" +
        "- **Equal pay for equal work** is a Directive Principle (Article 39(d)), not part of the Right to Equality.\n" +
        "- Exceptions to Article 14: immunities of the **President and Governors**, MPs and MLAs for what they say in the House, **foreign diplomats** (from civil and criminal cases), and **Article 31-C**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Under the Right to Equality: non-discrimination, equal protection, equal pay, equal opportunity", "All but equal pay"], pyqExampleId: "33d9e0d6-b176-4389-9f0d-86a08d67b382" },
          { cells: ["Articles 14, 16, 17, 18", "Equality before law, public jobs, untouchability, titles"], pyqExampleId: "ad6abde7-9370-4573-b73f-35fe3f9fed28" },
          { cells: ["Articles 14, 16, 17, 18 (second paper)", "Equality before law, opportunity, untouchability, titles"], pyqExampleId: "88b7a5b4-6a11-4310-a5fb-101cc9b36555" },
          { cells: ["Articles 14, 15, 16, 17", "Equality before law, no discrimination, public jobs, untouchability"], pyqExampleId: "03bd1c6e-ce68-4a2f-8caa-25b4a7146604" },
          { cells: ["Exceptions to Article 14", "President and Governors, legislators' speech, Article 31-C"], pyqExampleId: "2131600b-dc01-4af2-b4fb-c1b782e3c6b6" },
        ],
      },
      pyqExampleId: "03bd1c6e-ce68-4a2f-8caa-25b4a7146604",
      selfCheckExample: {
        prompt: "Which article abolishes untouchability?",
        steps: ["Articles 14 to 18 make up the Right to Equality.", "Untouchability comes after public employment and before titles."],
        answer: "Article 17.",
      },
      practiceSet: [{ prompt: "Which article abolishes titles?", answer: "Article 18" }],
      traps: [
        {
          title: "Equal pay is a Directive Principle",
          body: "**Equal pay for equal work** is in Article 39(d), Part IV. Leave it out of the Right to Equality.",
        },
        {
          title: "Diplomats are immune from both",
          body: "Foreign diplomats are immune from **civil and criminal** cases. 'Only civil' is the false statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiceq-groups",
      name: "The six groups of rights",
      intuition: "Fundamental Rights (मूलभूत अधिकार) come in six blocks of article numbers; know each block's range.",
      definition:
        "- **Equality**: Articles 14 to 18.\n" +
        "- **Freedom**: 19 to 22 (Article 20 protects people accused of offences; **Article 21 is life**).\n" +
        "- **Against exploitation**: 23 and 24.\n" +
        "- **Freedom of religion**: 25 to 28.\n" +
        "- **Cultural and educational**: 29 and 30.\n" +
        "- **Constitutional remedies**: 32.\n" +
        "- The **Right to Property** was removed by the **44th Amendment (1978)**.\n" +
        "- Foreigners also get Articles 14, 20, 21, 25 and 28, among others.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Wrongly matched group", "Against exploitation, Articles 20 to 22"], pyqExampleId: "21f722a4-6d64-47ba-b761-22e53ddae291" },
          { cells: ["Wrongly matched: 15 discrimination, 19 association, 20 life, 32 remedies", "Article 20, life"], pyqExampleId: "e57a416a-392f-4ca8-a175-999f77b1e563" },
          { cells: ["Foreigners: equality, life, religion, religious education", "Articles 14, 21, 25, 28"], pyqExampleId: "3f57646b-d74b-45e8-9c16-1a56567d0e19" },
          { cells: ["Right removed by the 44th Amendment", "Right to Property"], pyqExampleId: "158073e4-ae4b-4f64-81dc-c02b57d74fbe" },
        ],
      },
      pyqExampleId: "21f722a4-6d64-47ba-b761-22e53ddae291",
      selfCheckExample: {
        prompt: "Which articles form the right to freedom of religion?",
        steps: ["The right against exploitation ends at Article 24.", "Religion is the next block, four articles long."],
        answer: "Articles 25 to 28.",
      },
      practiceSet: [{ prompt: "Which articles form the cultural and educational rights?", answer: "Articles 29 and 30" }],
      traps: [
        {
          title: "Article 20 is not life",
          body: "Article 20 protects people **accused of offences**. The right to life is **Article 21**.",
        },
        {
          title: "Exploitation is 23 and 24",
          body: "Articles 20 to 22 belong to the right to freedom. The right against exploitation is only **23 and 24**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiceq-freedoms",
      name: "Free speech and exploitation",
      intuition: "Article 19 gives the freedoms and Article 19(2) lists the only grounds on which speech can be limited.",
      definition:
        "- **Article 19(1)**: speech and expression (the **press** is part of it), assembling **peacefully and without arms**, forming associations, **moving freely**, residing anywhere, any profession.\n" +
        "- **Article 19(2)** grounds: **sovereignty and integrity of India**, security of the state, **friendly relations with foreign states**, public order, **decency or morality**, **contempt of court**, defamation, incitement to an offence. **Protection of minorities is not one.**\n" +
        "- The **16th Amendment (1963)** added sovereignty and integrity.\n" +
        "- **Article 23**: bans traffic in human beings and forced labour (begar), but allows **compulsory service for public purposes**.\n" +
        "- **Article 24**: no child **below 14** in factories, mines or hazardous work.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Grounds for limiting free speech", "Contempt of court, foreign relations, sovereignty, decency"], pyqExampleId: "fde7d305-bc75-4784-bb7d-a8a95c0a13e9" },
          { cells: ["Amendment that allowed limits to protect sovereignty and integrity", "16th"], pyqExampleId: "13056290-e8f2-402a-9fe7-03be5a0a5e1c" },
          { cells: ["Not in the Right against Exploitation", "Abolition of untouchability"], pyqExampleId: "50eb65d1-bd5a-4f75-a00e-161ff0ae4ec3" },
          { cells: ["Not in Article 23", "Prohibition of child labour"], pyqExampleId: "eb08445b-b85b-47d7-b84c-100d079de974" },
        ],
      },
      pyqExampleId: "fde7d305-bc75-4784-bb7d-a8a95c0a13e9",
      selfCheckExample: {
        prompt: "Can the state limit free speech to keep public order?",
        steps: ["Check the list in Article 19(2).", "Public order was added in 1951 and is on it."],
        answer: "Yes.",
      },
      practiceSet: [{ prompt: "Which article bans children below 14 from hazardous work?", answer: "Article 24" }],
      traps: [
        {
          title: "Child labour is Article 24",
          body: "Article 23 covers **trafficking and forced labour**. Children in factories and mines are **Article 24**.",
        },
        {
          title: "Untouchability is equality",
          body: "Abolishing untouchability is **Article 17**, under equality, not under exploitation.",
        },
      ],
    },
  ],
};
