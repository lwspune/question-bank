import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PS_FORMS_NOTE: SubtopicNote = {
  subtopicName: "Forms of Power-sharing",
  title: "Forms of Power-sharing: Organs, Levels, Groups and Parties",
  oneLineDefinition:
    "Power can be shared among organs of government, among levels of government, among social groups, and among parties and pressure groups.",
  whyItMatters:
    "21 questions. Nineteen came from board papers: one in 2023, three in 2024, seven in 2025 and eight in 2026. The board asked about checks and balances, vertical sharing in India, social groups, pressure groups and parties, often as short source-based parts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxps-horizontal",
      name: "Horizontal sharing and checks and balances",
      intuition:
        "Picture three people at one table, each with a different job and each able to question the others. No one is the boss of the whole table.",
      definition:
        "- **Horizontal distribution:** power is shared among the **legislature, executive and judiciary**, placed at the same level with different powers.\n" +
        "- **Purpose:** no organ can use unlimited power.\n" +
        "- **Checks and balances:** each organ checks the others, giving a **balance of power** among institutions.\n" +
        "- **Examples:** ministers and officials use power but are responsible to Parliament or the State Assemblies. Judges are appointed by the executive, yet they can check how the executive functions and the laws made by the legislatures.",
      formula: {
        label: "The three organs",
        latex: "\\text{Legislature} \\leftrightarrow \\text{Executive} \\leftrightarrow \\text{Judiciary} \\quad (\\text{same level, each checks the others})",
      },
      authoredExample: {
        prompt: "A minister orders that a newspaper be shut without any law allowing it. Show how horizontal power sharing can stop this. (3 marks)",
        steps: [
          "Name the form: horizontal distribution of power among the organs.",
          "The newspaper can go to court, and the judiciary can check the action of the executive.",
          "The legislature can also question the minister, who is responsible to it.",
          "Result: the executive cannot use unlimited power.",
        ],
        answer: "The courts and the legislature check the executive, which is the system of checks and balances",
      },
      pyqExampleId: "febd039e-19c5-4851-8f3a-55369cc5773a",
      selfCheckExample: {
        prompt: "Why is the sharing of work between the courts and Parliament not called vertical?",
        steps: [
          "Vertical sharing is between higher and lower levels of government.",
          "The courts and Parliament are organs placed at the same level.",
        ],
        answer: "Because they are at one level, so the sharing between them is horizontal",
      },
      practiceSet: [
        { prompt: "Which organ can check the laws made by a legislature?", answer: "The judiciary" },
        { prompt: "To whom are ministers responsible?", answer: "To Parliament or the State Assembly" },
        { prompt: "What is another name for the balance that results when each organ checks the others?", answer: "Balance of power, under a system of checks and balances" },
      ],
      traps: [
        {
          title: "Putting the army in the list of organs",
          body: "The three organs are the legislature, executive and judiciary. An option that lists the army or the administration as the third organ is wrong.",
        },
        {
          title: "Thinking appointment means control",
          body: "The executive appoints judges, but judges can still check the executive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxps-vertical",
      name: "Vertical sharing among levels of government",
      intuition:
        "Now think of floors in a building: the whole country at the top, states below, villages and towns below them. Each floor has its own work.",
      definition:
        "- **General government** for the whole country, usually called the **federal** government. In India it is the Union or Central Government.\n" +
        "- **Provincial or regional governments:** in India, the State Governments. The sharing between these two is called **federal division of power**.\n" +
        "- **Below the state:** municipalities and panchayats. Sharing between higher and lower levels is the **vertical division** of power.\n" +
        "- **Constitution:** where there are different levels, it clearly lays down the powers of each. Belgium did this; Sri Lanka refused.\n" +
        "- Not every country has provincial or state governments.",
      formula: {
        label: "Levels in India",
        latex: "\\text{Union} \\rightarrow \\text{State} \\rightarrow \\text{Panchayat or Municipality}",
      },
      authoredExample: {
        prompt: "Explain vertical power sharing using the supply of services to a village. (3 marks)",
        steps: [
          "Meaning: power is shared among governments at higher and lower levels.",
          "In a village, the panchayat looks after local needs close to the people.",
          "The state government above it and the Union government for the whole country have their own powers, fixed by the constitution.",
          "Gain: each matter is handled at a suitable level and local people can take part.",
        ],
        answer: "Union, state and panchayat each hold their own powers, which spreads power and brings it closer to people",
      },
      pyqExampleId: "5a858687-ed48-44f5-9d5c-1acfdab39261",
      selfCheckExample: {
        prompt: "What name does India use for the general government of the whole country?",
        steps: [
          "The book says it is usually called federal government elsewhere.",
          "In India we call it by two other names.",
        ],
        answer: "The Central Government or Union Government",
      },
      practiceSet: [
        { prompt: "Name the two bodies of local government given as examples in the chapter.", answer: "Municipality and panchayat" },
        { prompt: "What must a constitution do where there are several levels of government?", answer: "Clearly lay down the powers of each level" },
        { prompt: "Which of Belgium and Sri Lanka refused to divide power between levels?", answer: "Sri Lanka" },
      ],
      traps: [
        {
          title: "Using federal division and vertical division as two different forms",
          body: "Both are sharing between levels. The book uses federal division for centre and states, and vertical division when lower levels are included.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxps-social-groups",
      name: "Sharing among social groups",
      intuition:
        "Some groups are too small or too weak to win a fair share through ordinary competition. Special arrangements keep a place for them.",
      definition:
        "Power may be shared among **religious and linguistic groups**, and by legal arrangements among **socially weaker sections and women**. The aim is to give these groups space in government and administration, so that they do not feel alienated.",
      table: {
        columns: ["Arrangement", "Country", "Who gets a share"],
        rows: [
          { cells: ["Community government", "Belgium", "Each language community"] },
          { cells: ["Reserved constituencies", "India", "Socially weaker sections"] },
          { cells: ["Representation in legislatures and administration", "Some countries", "Weaker sections and women"] },
        ],
      },
      pyqExampleId: "6664d08c-03cd-4fbe-b1bf-cb884851150d",
      selfCheckExample: {
        prompt: "What is the risk if a minority community is given no place in government or administration?",
        steps: [
          "Its members may feel that the government is not theirs.",
          "That feeling is what the book calls being alienated from the government.",
        ],
        answer: "The community feels alienated, which can lead to conflict",
      },
      practiceSet: [
        { prompt: "Which Indian system keeps seats in assemblies and Parliament for certain groups?", answer: "The system of reserved constituencies" },
        { prompt: "Which Belgian body is the example of power shared among social groups?", answer: "The community government" },
      ],
      traps: [
        {
          title: "Listing community government under levels only",
          body: "In a match the following question, community government goes with power shared by social groups.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxps-parties-groups",
      name: "Parties, pressure groups and movements",
      intuition:
        "Power also moves around outside the constitution's chart. Parties compete to hold it, and organised groups push those who hold it.",
      definition:
        "- **Parties:** citizens must be free to choose among contenders for power. Competition among parties stops power from staying in one hand.\n" +
        "- **Coalition:** when parties form an alliance and win, they form a **coalition government** and share power directly.\n" +
        "- **Pressure groups and movements:** traders, businessmen, industrialists, farmers and industrial workers share in power by sitting on government committees or by bringing influence on decisions.",
      table: {
        columns: ["Who shares", "How", "Effect"],
        rows: [
          { cells: ["Political parties", "Competing for votes", "Power does not stay with one group for ever"] },
          { cells: ["Allied parties", "Contesting together and winning", "A coalition government"] },
          { cells: ["Interest groups", "Committees and influence on decisions", "Their sections are heard"] },
          { cells: ["Citizens", "Choosing among parties and joining groups", "A check on those in power"] },
        ],
      },
      pyqExampleId: "1628b844-58c8-4f2e-91fd-dead524365a1",
      selfCheckExample: {
        prompt: "A farmers' body is invited to send members to a government committee on crop prices. Which form of power sharing is this?",
        steps: [
          "The farmers are an interest group, not a party seeking office.",
          "A seat on a committee lets them take part in a decision.",
        ],
        answer: "Sharing through pressure groups and interest groups",
      },
      practiceSet: [
        { prompt: "What is the government formed by an election alliance called?", answer: "A coalition government" },
        { prompt: "Which feature of democracy ensures power does not remain in one hand, according to the chapter?", answer: "Competition among different parties" },
        { prompt: "Name two sections that form interest groups.", answer: "Any two of traders, businessmen, industrialists, farmers and industrial workers" },
      ],
      traps: [
        {
          title: "Saying pressure groups form the government",
          body: "They influence those in power. Parties contest elections and form governments.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxps-four-forms",
      name: "All four forms in one answer",
      intuition:
        "When the question says many forms, give all four, each with its own example. One example per form is what turns a list into a full answer.",
      definition:
        "- **Organs** (horizontal, separation of powers): legislature, executive, judiciary.\n" +
        "- **Levels** (federal and vertical): Union, State, local bodies.\n" +
        "- **Social groups:** community government, reserved constituencies.\n" +
        "- **Parties, pressure groups and movements:** coalition government, interest groups.\n" +
        "- **Matching code to learn:** organs with separation of powers, levels with federal government, social groups with community government, parties with coalition government.",
      formula: {
        label: "Four forms",
        latex: "\\text{Organs} \\mid \\text{Levels} \\mid \\text{Social groups} \\mid \\text{Parties and pressure groups}",
      },
      authoredExample: {
        prompt: "Name the form of power sharing in each case: (a) a High Court cancels a government order; (b) a town council repairs local drains; (c) some seats in an assembly are reserved; (d) two parties jointly run a state.",
        steps: [
          "(a) One organ checks another: horizontal sharing.",
          "(b) A lower level of government does its own work: vertical sharing.",
          "(c) Weaker sections get representation: sharing among social groups.",
          "(d) Allies share office: sharing among political parties, a coalition.",
        ],
        answer: "(a) horizontal, (b) vertical, (c) social groups, (d) coalition of parties",
      },
      pyqExampleId: "ade85afd-f971-4189-bab2-ee20ab1c6ea2",
      selfCheckExample: {
        prompt: "A government allows one organ to make laws, carry them out and judge disputes about them. Which form of sharing is missing, and what is the danger?",
        steps: [
          "The three jobs are not divided among separate organs, so horizontal sharing is missing.",
          "No other organ is left to check the one that holds all three.",
        ],
        answer: "Horizontal sharing is missing, so power can be used without limit",
      },
      practiceSet: [
        { prompt: "Which term in the matching question stands for sharing among the organs of government?", answer: "Separation of powers" },
        { prompt: "Which kind of government goes with sharing among levels?", answer: "Federal government" },
        { prompt: "Which kind of government goes with sharing among parties?", answer: "Coalition government" },
      ],
      traps: [
        {
          title: "Forms without examples",
          body: "The textbook question asks for an example of each form. A bare list of four names is only half the answer.",
        },
      ],
    },
  ],
};
