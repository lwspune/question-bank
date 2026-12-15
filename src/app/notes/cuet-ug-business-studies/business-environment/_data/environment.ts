import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_BE_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Business Environment and Its Dimensions",
  title: "Business Environment and Its Dimensions",
  oneLineDefinition:
    "The forces outside a firm's control that shape its performance: their features, why they matter, and the five dimensions they fall into.",
  whyItMatters:
    "This page has 11 questions from every year 2023 to 2026, 9 EASY and 2 MODERATE. Four are on the meaning and features, four on the economic environment, and three on the other dimensions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsbe-features",
      name: "Meaning, features and importance",
      intuition:
        "A firm can control its own staff, money and machines, but not the economy, the law or what customers want. Those outside forces together make up its business environment, and a good manager watches them closely.",
      definition:
        "- **Meaning:** the business environment is the sum total of all individuals, institutions and other forces that are **outside the control** of a business firm but may affect its performance.\n" +
        "- **Specific forces** (customers, competitors, suppliers, investors) affect a firm **directly**; **general forces** (economic, social, technological, political, legal) affect all firms **indirectly**.\n" +
        "- **Features:** it is the **totality of external forces**; it is **inter-related** (a change in one force affects others); it is **dynamic** (it keeps changing); it is **uncertain** (future changes are hard to predict); and it is **relative** (it differs from country to country and region to region).\n" +
        "- **Importance:** it helps a firm **identify opportunities** and get the **first mover advantage**; **identify threats** and early warning signals; **tap useful resources**; **cope with rapid changes**; plan and form policies; and **improve performance**.",
      table: {
        columns: ["Kind of force", "Examples", "Effect on the firm"],
        rows: [
          { cells: ["Specific", "Customers, competitors, suppliers, investors", "Direct"] },
          { cells: ["General", "Economic, social, technological, political, legal", "Indirect"] },
        ],
      },
      selfCheckExample: {
        prompt: "A rise in fuel prices lowers demand for cars, which then changes what car makers and their parts suppliers do. Which feature of the business environment does this show?",
        steps: ["One force changed, and the change spread to other forces."],
        answer: "It is inter-related",
      },
      practiceSet: [
        { prompt: "Are suppliers a specific or a general force?", answer: "A specific force" },
        { prompt: "A firm that spots a new need before its rivals do gains which advantage?", answer: "The first mover advantage" },
        { prompt: "Can a firm control its business environment?", answer: "No, the forces are outside its control" },
      ],
      pyqExampleId: "357e434d-fe55-4e4e-b3b8-06eac7b78f36",
      traps: [
        {
          title: "External, not internal",
          body: "A firm's own staff, money and machines are internal and under its control; the business environment is made of forces outside it.",
        },
        {
          title: "Dynamic means it keeps changing",
          body: "Dynamic refers to the constant change in technology, tastes and competition, not to the firm's own growth.",
        },
        {
          title: "Importance is not control",
          body: "Studying the environment helps a firm respond to change early; it does not let the firm control the environment.",
        },
        {
          title: "Threats are signals too",
          body: "Watching the environment gives early warning of threats, such as a new rival, as well as opportunities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsbe-economic",
      name: "The economic environment",
      intuition:
        "Interest rates, prices and incomes decide what a business can borrow, charge and sell, so the economic environment is the dimension that touches a firm's numbers most directly.",
      definition:
        "- **Economic environment:** the economic factors that affect business, such as **interest rates**, **inflation**, **income** of people, **money supply** in the economy, the **stock market** and the **disposable income** of consumers.\n" +
        "- It also covers the **structure of the economy**, such as the relative role of the private and public sectors; **agricultural and industrial production trends**; and **infrastructure**, such as the expansion of **transportation and communication facilities**.\n" +
        "- India's economic environment changed sharply with the **liberalisation, privatisation and globalisation** reforms of **1991**.",
      table: {
        columns: ["Economic factor", "Why it matters to business"],
        rows: [
          { cells: ["Interest rates", "The cost of borrowing for expansion"] },
          { cells: ["Inflation", "The prices of inputs and of the firm's own goods"] },
          { cells: ["Money supply and income", "How much customers can spend"] },
          { cells: ["Transport and communication", "How cheaply goods reach the market"] },
        ],
      },
      selfCheckExample: {
        prompt: "A construction company delays a project because home loans have become costlier. Which dimension of the business environment is at work?",
        steps: ["The cost of loans is an interest-rate matter."],
        answer: "The economic environment",
      },
      practiceSet: [
        { prompt: "Is inflation an economic or a social factor?", answer: "Economic" },
        { prompt: "To which dimension do agricultural and industrial production trends belong?", answer: "The economic environment" },
        { prompt: "In which year did India's liberalisation reforms begin?", answer: "1991" },
      ],
      pyqExampleId: "8e3ea849-7083-4bb7-b23f-9cf4f37102c9",
      traps: [
        {
          title: "Infrastructure is economic",
          body: "Transport and communication facilities may look technological, but as part of the economy's infrastructure they belong to the economic environment.",
        },
        {
          title: "Lifestyles are social",
          body: "Consumer preferences, lifestyles and attitudes to new products belong to the social environment, not the economic one.",
        },
        {
          title: "Population is social",
          body: "Population shifts and life expectancy are social factors, even though they change how much a market buys.",
        },
        {
          title: "Who runs the economy",
          body: "The relative role of the private and public sectors is part of the economic structure, not the political environment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsbe-dimensions",
      name: "Social, technological, political and legal dimensions",
      intuition:
        "Besides the economy, four more general forces surround every firm: what society values, what technology makes possible, how stable the government is, and what the law allows.",
      definition:
        "- **Social environment:** customs, traditions, values, social trends and society's expectations from business, such as **demand for goods during festivals**, health and fitness trends, birth and death rates, **life expectancy** and population shifts.\n" +
        "- **Technological environment:** new methods and techniques of producing goods and services, such as **online booking**, digital payments and new machines.\n" +
        "- **Political environment:** political conditions such as **general stability and peace** in the country, the political system and the attitude of the government towards business.\n" +
        "- **Legal environment:** **legislation** passed by Parliament, **administrative orders** of government authorities and **court judgments**, such as the Companies Act and the Consumer Protection Act, and rules like mandatory **KYC** compliance.",
      table: {
        columns: ["Dimension", "Example"],
        rows: [
          { cells: ["Social", "Rise in demand for sweets during Diwali"] },
          { cells: ["Technological", "Payments by mobile phone"] },
          { cells: ["Political", "Peace and a stable government"] },
          { cells: ["Legal", "The Consumer Protection Act"] },
        ],
      },
      selfCheckExample: {
        prompt: "A rise in health awareness increases demand for organic food. Which dimension of the business environment does this belong to?",
        steps: ["Health awareness is a social trend."],
        answer: "The social environment",
      },
      practiceSet: [
        { prompt: "Is a court judgment part of the legal or the political environment?", answer: "The legal environment" },
        { prompt: "To which dimension does online shopping belong?", answer: "The technological environment" },
        { prompt: "To which dimension does the government's attitude towards business belong?", answer: "The political environment" },
      ],
      pyqExampleId: "7da98c67-63e4-47a5-8c22-b46b8967c939",
      traps: [
        {
          title: "Festivals are social",
          body: "Higher demand during festivals comes from customs and traditions, so it is social, even though it shows up in sales figures.",
        },
        {
          title: "New methods are technological",
          body: "A new way of selling or delivering, such as booking online, is a technological change, not a social trend.",
        },
        {
          title: "Stability is political",
          body: "Peace and a stable government make up the political environment; the laws that government passes make up the legal one.",
        },
        {
          title: "Health trends are social",
          body: "Growing interest in fitness or organic food is a social trend, not a technological one.",
        },
      ],
    },
  ],
};
