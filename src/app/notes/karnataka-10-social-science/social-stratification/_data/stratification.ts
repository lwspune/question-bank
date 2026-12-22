import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SS_STRATIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Social Stratification",
  title: "Social Stratification: Meaning, Forms and Equality",
  oneLineDefinition:
    "Social stratification is the division of society into higher and lower layers on the basis of caste, class, race, wealth, occupation or power.",
  whyItMatters:
    "5 questions: an MCQ on Pampa (2023), why stratification differs between countries (2 marks, 2023), its meaning (1 mark, 2024), measures for gender minorities (2 marks, 2025) and how prejudice leads to negative feelings (2 marks, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxss-meaning",
      name: "Meaning and forms of social stratification",
      intuition:
        "Picture the layers of rock in a hillside, one above the other. Society can be layered the same way, with some groups placed above others. What decides the layers changes from country to country.",
      definition:
        "- **Social stratification** is the division of society into **different levels or groups arranged one above the other**, on the basis of factors such as **caste, class, wealth, occupation or power**.\n" +
        "- Its **basis is not the same everywhere**:\n" +
        "- In **India** it has long been based on **caste**, which a person gets by birth.\n" +
        "- In some countries it is based on **race**, as with the black people of America or apartheid in South Africa.\n" +
        "- In others it is based on **class**: wealth, income or occupation.\n" +
        "- So stratification exists in many societies, but its **form and basis differ** from one country to another.",
      formula: {
        label: "Bases of stratification",
        latex: "\\text{Caste} \\mid \\text{Race} \\mid \\text{Class} \\mid \\text{Gender} \\rightarrow \\text{Higher and lower layers}",
      },
      authoredExample: {
        prompt: "How is stratification based on caste different from stratification based on class?",
        steps: [
          "Caste is fixed by birth, and a person cannot easily move out of it.",
          "Class depends on wealth, income or occupation.",
          "A person can rise to a higher class by education or earning more.",
        ],
        answer: "Caste is fixed by birth; class depends on wealth and occupation and can change",
      },
      selfCheckExample: {
        prompt: "On what basis was society divided under apartheid in South Africa?",
        steps: [
          "Apartheid separated people by the colour of their skin.",
          "So the basis was race.",
        ],
        answer: "Race",
      },
      practiceSet: [
        { prompt: "On what has social stratification in India long been based?", answer: "Caste" },
        { prompt: "Name two bases of social stratification other than caste.", answer: "Class and race (also wealth, occupation, power)" },
        { prompt: "Is class position fixed at birth?", answer: "No. It depends on wealth and occupation and can change" },
      ],
      pyqExampleId: "2dc1ec96-a618-4454-a053-5bf703e66238",
      traps: [
        {
          title: "Saying stratification is caste alone",
          body: "Caste is the Indian form. Stratification can also be based on race, class, wealth, occupation or power.",
        },
        {
          title: "Explaining with one country only",
          body: "When asked why stratification is not the same in all countries, give the different bases with an example each: caste in India, race in America, class elsewhere.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxss-equality-voices",
      name: "Voices for equality",
      intuition:
        "Long before laws against discrimination, poets and saints in Karnataka and India spoke against dividing people by birth. The paper asks who said what.",
      definition:
        "- **Pampa**, the great Kannada poet, declared: **\"Truly, the whole mankind is one\"** (Manava kulam tanonde valam).\n" +
        "- **Basavanna**, in the twelfth century, led the **Vachana movement** and opposed caste divisions.\n" +
        "- The **Buddha** and **Mahavira** taught that a person's worth comes from conduct, not birth.\n" +
        "- **Pampa, Ponna and Ranna** are called the **three gems** of old Kannada literature.",
      table: {
        columns: ["Thinker", "Message"],
        rows: [
          { cells: ["Pampa", "The whole mankind is one"] },
          { cells: ["Basavanna", "Opposed caste divisions through the Vachana movement"] },
          { cells: ["The Buddha", "Worth comes from good conduct, not birth"] },
          { cells: ["Mahavira", "Taught equality and non-violence"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the twelfth-century reformer of Karnataka who opposed caste divisions.", answer: "Basavanna" },
        { prompt: "Which movement did Basavanna lead?", answer: "The Vachana movement" },
        { prompt: "Name the three gems of old Kannada literature.", answer: "Pampa, Ponna and Ranna" },
      ],
      pyqExampleId: "8e2741b5-3c6c-4ccb-9dbc-648622169636",
      traps: [
        {
          title: "Picking Ranna or Ponna",
          body: "All three are great Kannada poets, but the line on the oneness of mankind is Pampa's.",
        },
        {
          title: "Counting Basavanna among the three gems",
          body: "The three gems of old Kannada literature are Pampa, Ponna and Ranna. Basavanna was a reformer whose Vachanas came later.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxss-prejudice-effects",
      name: "How prejudice and discrimination create bad feeling",
      intuition:
        "If you are kept out of a temple, a well or a job because of who you were born as, you feel small and angry. The people who keep you out feel above you. Both feelings pull society apart.",
      definition:
        "Points for a Justify answer:\n" +
        "- **Prejudice** is a fixed opinion about a group formed **without knowing its members**, based on caste, religion, sex, colour or region.\n" +
        "- Acting on prejudice is **discrimination**: treating people unequally.\n" +
        "- People who face discrimination develop feelings of **inferiority, hatred and mistrust**.\n" +
        "- These **negative feelings divide society**, weaken **unity** and can lead to **conflict**.",
      formula: {
        label: "The chain",
        latex: "\\text{Prejudice} \\rightarrow \\text{Discrimination} \\rightarrow \\text{Negative feelings} \\rightarrow \\text{Divided society}",
      },
      authoredExample: {
        prompt: "A landlord refuses to rent a room to a student because of the student's caste. How can this harm society?",
        steps: [
          "The landlord acts on a fixed opinion about a caste, without knowing the student: this is prejudice.",
          "Refusing the room is discrimination, unequal treatment.",
          "The student feels hurt, inferior and angry towards the landlord's community.",
          "Such feelings, repeated across many people, divide society and weaken unity.",
        ],
        answer: "Discrimination breeds hurt and mistrust, which divides society",
      },
      selfCheckExample: {
        prompt: "What is the difference between prejudice and discrimination?",
        steps: [
          "Prejudice is an opinion held in the mind.",
          "Discrimination is the action of treating someone unequally because of it.",
        ],
        answer: "Prejudice is an opinion; discrimination is acting on it",
      },
      practiceSet: [
        { prompt: "Name three feelings that discrimination creates in its victims.", answer: "Inferiority, hatred and mistrust" },
        { prompt: "Name three bases on which prejudice is formed.", answer: "Caste, religion and sex (also colour or region)" },
      ],
      pyqExampleId: "90b79bb0-79cc-4b86-bae8-81860a9366a8",
      traps: [
        {
          title: "Stopping at the feelings",
          body: "Finish the Justify answer with the effect on society: division, weak unity, conflict.",
        },
        {
          title: "Using prejudice and discrimination as the same word",
          body: "Prejudice is the opinion; discrimination is the unequal treatment that follows. Use both words correctly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxss-gender-minorities",
      name: "Ending discrimination against gender minorities",
      intuition:
        "Transgender persons were long denied schooling, jobs and even a correct identity card. Equality for them needed a court, a law and the government to act together.",
      definition:
        "Measures, as points:\n" +
        "- The **Supreme Court** in the **NALSA judgment** recognised transgender persons as the **third gender**, with equal rights under the Constitution.\n" +
        "- The **Transgender Persons (Protection of Rights) Act** forbids discrimination against them in **education, employment, health care** and public services, and gives a right to **self-identified gender**.\n" +
        "- Governments issue **identity certificates** and run **welfare schemes**; Karnataka **reserves a share of government jobs** for transgender persons.\n" +
        "- **Awareness programmes, welfare boards and inclusive education** help them win equal respect.",
      formula: {
        label: "Three levels of action",
        latex: "\\text{Court} + \\text{Law} + \\text{Government schemes} \\rightarrow \\text{Equal rights}",
      },
      authoredExample: {
        prompt: "Why are identity certificates important for transgender persons?",
        steps: [
          "Many services, from school admission to a job, need a proof of identity.",
          "A certificate in their own gender lets them use these services without being turned away.",
          "It also gives them access to welfare schemes meant for them.",
        ],
        answer: "They let transgender persons get education, jobs and welfare in their own identity",
      },
      selfCheckExample: {
        prompt: "What did the Supreme Court recognise in the NALSA judgment?",
        steps: [
          "The case was about the rights of transgender persons.",
          "The Court recognised them as a separate gender with equal rights.",
        ],
        answer: "Transgender persons as the third gender, with equal constitutional rights",
      },
      practiceSet: [
        { prompt: "Name the law that protects the rights of transgender persons.", answer: "The Transgender Persons (Protection of Rights) Act" },
        { prompt: "Name two fields in which this law forbids discrimination.", answer: "Education and employment (also health care)" },
        { prompt: "Which court recognised transgender persons as the third gender?", answer: "The Supreme Court of India" },
      ],
      pyqExampleId: "bc702a78-039a-46ec-8eb2-7b4cc8d59e73",
      traps: [
        {
          title: "Only naming the law",
          body: "A 2-mark measures answer needs two or more steps: the court judgment, the law, and government schemes such as identity certificates and job reservation.",
        },
        {
          title: "Calling the third gender a court favour",
          body: "The Supreme Court recognised equal rights that the Constitution already promises. Write it as a right, not a concession.",
        },
      ],
    },
  ],
};
