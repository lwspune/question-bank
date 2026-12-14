import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_DIRECTIVES_NOTE: SubtopicNote = {
  subtopicName: "Directive Principles",
  title: "Directive Principles",
  oneLineDefinition:
    "What the Directive Principles are and why courts cannot enforce them, which article says what from 38 to 51, the four added in 1976, and how education is split across the Constitution.",
  whyItMatters:
    "Fifteen questions in the bank, seven of them asking which article holds which principle. Learn Articles 39 to 48A by number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicdp-nature",
      name: "What the Directive Principles are",
      intuition: "Directive Principles (मार्गदर्शक तत्त्वे) are instructions to the government, not rights a person can take to court.",
      definition:
        "- **Part IV, Articles 36 to 51**, borrowed from the **Irish** Constitution.\n" +
        "- **Non-justiciable** (Article 37): no court enforces them, but they are fundamental to governance.\n" +
        "- They carry **moral and political** force, aim at the **welfare** of the people, set out **socio-economic democracy**, and need **laws** to put them in effect.\n" +
        "- They are of three kinds (socialist, Gandhian, liberal), so **not all are Gandhian**.\n" +
        "- **Article 51**: promote **international peace and security**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Irish; all Gandhian; Part V; compulsory; social and economic base", "Irish and social base only"], pyqExampleId: "2b1f5954-ee4c-4939-be6f-1d0ccaf4570c" },
          { cells: ["Spell out socio-economic democracy; not enforceable in court", "Both correct"], pyqExampleId: "1b65ddbf-593d-4fd1-8128-f1d178e7a2a5" },
          { cells: ["Non-justiciable; moral sanction; welfare; need legislation", "All four correct"], pyqExampleId: "86321b2b-b710-4054-a63d-7fafdce9bc9e" },
          { cells: ["Promotion of international peace is in", "Directive Principles"], pyqExampleId: "a6062ae0-6d21-49c5-85fe-937c8ff1420b" },
        ],
      },
      pyqExampleId: "86321b2b-b710-4054-a63d-7fafdce9bc9e",
      selfCheckExample: {
        prompt: "In which Part of the Constitution are the Directive Principles?",
        steps: ["Part III holds the Fundamental Rights.", "The Directive Principles follow straight after."],
        answer: "Part IV.",
      },
      practiceSet: [{ prompt: "Which article says the Directive Principles are not enforceable by any court?", answer: "Article 37" }],
      traps: [
        {
          title: "Part IV, not Part V",
          body: "The Directive Principles are in **Part IV**. Part V is the Union government.",
        },
        {
          title: "Not compulsory",
          body: "The state should follow them, but it **cannot be forced** to. 'Must compulsorily implement' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicdp-articles",
      name: "Which article says what",
      intuition: "Learn the articles in order like a list; MPSC asks you to match or arrange them.",
      definition:
        "- **38**: a social order for the welfare of the people.\n" +
        "- **39**: adequate livelihood for men and women, **equal pay for equal work**.\n" +
        "- **40**: **village panchayats**.\n" +
        "- **41**: right to work, education and public help.\n" +
        "- **43**: a **living wage** and fair conditions for workers.\n" +
        "- **44**: a **Uniform Civil Code** (समान नागरी कायदा).\n" +
        "- **46**: economic and educational interests of **SC, ST** and weaker sections.\n" +
        "- **47**: nutrition, **public health**, **prohibition of liquor**.\n" +
        "- **48**: agriculture and animal husbandry, **cow slaughter**.\n" +
        "- **48A**: **environment**, forests and wildlife.\n" +
        "- **49**: **national monuments**.\n" +
        "- The freedom to **gather peacefully without arms** is a Fundamental Right (Article 19), not a Directive Principle.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Cow slaughter, Uniform Civil Code, monuments, panchayats", "48, 44, 49, 40"], pyqExampleId: "687335df-4669-4b21-878f-f6229b1888ac" },
          { cells: ["Article directing prohibition of liquor", "Article 47"], pyqExampleId: "9330f9ce-2d62-4ba6-9a34-52656c49d4ee" },
          { cells: ["Article 40 deals with", "Panchayat Raj"], pyqExampleId: "bff762f9-c002-4d8a-a29f-b7f54b0d7174" },
          { cells: ["Organisation of gram panchayats", "Article 40"], pyqExampleId: "cb6ad9b1-b1f6-4389-a9b6-df9b2aa983a6" },
          { cells: ["Not in Article 39: panchayats; social order for welfare", "Both are elsewhere (40 and 38)"], pyqExampleId: "350270b6-ab80-477b-a8ea-07d35726bc88" },
          { cells: ["Environment, public health, SC and ST interests, civil code, in article order", "Civil code, SC and ST, health, environment"], pyqExampleId: "41dc9e6f-003d-471a-b10b-9218906187c7" },
          { cells: ["Not a Directive Principle", "Gathering peacefully and without arms"], pyqExampleId: "091eaf3b-1752-46c3-b06a-95b5779ee62c" },
        ],
      },
      pyqExampleId: "41dc9e6f-003d-471a-b10b-9218906187c7",
      selfCheckExample: {
        prompt: "Which Directive Principle asks the state to protect monuments of national importance?",
        steps: ["Cow slaughter and agriculture are Article 48.", "Monuments come in the next article."],
        answer: "Article 49.",
      },
      practiceSet: [{ prompt: "Which article asks for a Uniform Civil Code?", answer: "Article 44" }],
      traps: [
        {
          title: "Panchayats are 40",
          body: "Equal pay and livelihood are in **39**; village panchayats are **40**; the welfare social order is **38**.",
        },
        {
          title: "47 is liquor, not education",
          body: "Article 47 covers health and **prohibition**. Education of young children is **Article 45**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicdp-added",
      name: "Added in 1976, and education",
      intuition: "The 42nd Amendment wrote four new principles; education is split across a right, a principle and a duty.",
      definition:
        "- The **42nd Amendment (1976)** added **39A** (equal justice and **free legal aid**), **43A** (**workers in the management** of industries), **48A** (environment) and 39(f) on children.\n" +
        "- Equal pay (39) and a living wage (43) were in the **original** Constitution.\n" +
        "- Education, three ways: **Article 21A**, free education for ages 6 to 14, is a **Fundamental Right**; **Article 45**, care and education **below six**, is a **Directive Principle**; **Article 51A(k)**, a parent providing education from 6 to 14, is a **Fundamental Duty**.\n" +
        "- Education is in the **Concurrent List**, so the Centre and the states share it.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Newly added: free legal aid, equal pay, workers in management, environment", "All but equal pay"], pyqExampleId: "3a436cbf-b7f2-4ca4-84d1-76233b9eb871" },
          { cells: ["Added by the 42nd: living wage, workers in management, legal aid, environment", "All but living wage"], pyqExampleId: "e16748d8-f085-48f1-9300-8bda5fb7f355" },
          { cells: ["Article 47 gives free education to 14; the 86th made it a right", "Only the second"], pyqExampleId: "f96429ec-65c8-455c-b935-1986011c3862" },
          { cells: ["Education 6 to 14; below six; parent's role; Centre and states", "Right; principle; duty; Concurrent List"], pyqExampleId: "e0796e86-e11d-450e-ac26-d1a8b5925720" },
        ],
      },
      pyqExampleId: "e16748d8-f085-48f1-9300-8bda5fb7f355",
      selfCheckExample: {
        prompt: "Under which article must the state give free legal aid to the poor?",
        steps: ["It was added in 1976 next to Article 39.", "It carries a letter after the number."],
        answer: "Article 39A.",
      },
      practiceSet: [{ prompt: "Which article covers early childhood care and education below six?", answer: "Article 45" }],
      traps: [
        {
          title: "Living wage was original",
          body: "Article 43's **living wage** was there in 1950. Only **43A**, workers in management, was added.",
        },
        {
          title: "Equal pay is old too",
          body: "**Equal pay for equal work** was in Article 39 from the start, so it is the one not added later.",
        },
      ],
    },
  ],
};
