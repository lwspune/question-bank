import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_PF_FINANCE_NOTE: SubtopicNote = {
  subtopicName: "Public Finance",
  title: "Public Finance: Meaning, Importance and Fiscal Policy",
  oneLineDefinition:
    "Public finance is the study of the income and expenditure of the government and how the two are matched; fiscal policy is the government's plan for its income, spending and debt.",
  whyItMatters:
    "3 questions: the meaning of fiscal policy (1 mark, 2024), the importance of public finance (3 marks, 2024), and how public finance differs from private finance (3 marks, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxpf-importance",
      name: "Why public finance matters",
      intuition:
        "A government collects money from millions of people and spends it on things no single family could build: roads, schools, an army. How it raises and spends that money decides who gets richer, which regions grow, and whether prices stay steady.",
      definition:
        "- **Public finance** deals with the **income and expenditure of the government** and the way one is adjusted to the other (Hugh Dalton).\n" +
        "Points on its importance:\n" +
        "- It brings about **economic progress and financial stability**.\n" +
        "- It helps distribute the country's **wealth, labour and capital** fairly and raise production.\n" +
        "- Through taxes and welfare spending it **reduces inequality** between the rich and the poor.\n" +
        "- It pays for **public services** such as education, health, roads and defence.\n" +
        "- It helps develop **backward regions** and control **inflation and unemployment**.",
      formula: {
        label: "What public finance does",
        latex: "\\text{Taxes from all} \\rightarrow \\text{Government spending} \\rightarrow \\text{Growth, services and less inequality}",
      },
      authoredExample: {
        prompt: "How can public finance reduce the gap between the rich and the poor?",
        steps: [
          "The government taxes higher incomes at higher rates.",
          "It spends the money on schools, hospitals and schemes for the poor.",
          "So money collected from the better off reaches those who need it.",
        ],
        answer: "By taxing the rich more and spending on welfare for the poor",
      },
      selfCheckExample: {
        prompt: "Give one way public finance helps a backward region.",
        steps: [
          "Private firms may not invest where roads and power are poor.",
          "Government spending can build the roads and power supply first.",
        ],
        answer: "Government spending builds roads, power and schools there, which brings development",
      },
      practiceSet: [
        { prompt: "Public finance deals with the income and expenditure of whom?", answer: "The government" },
        { prompt: "Name two public services paid for through public finance.", answer: "Education and health (also roads and defence)" },
        { prompt: "Name two economic problems public finance helps to control.", answer: "Inflation and unemployment" },
      ],
      pyqExampleId: "0e352d49-c243-40d5-99c0-2298ec1764dc",
      traps: [
        {
          title: "Defining instead of explaining importance",
          body: "A question on importance wants uses: progress, fair distribution, less inequality, public services, regional growth. A definition alone earns at most one mark.",
        },
        {
          title: "Thinking public finance means only taxes",
          body: "Public finance covers both sides: the government's income and its expenditure, and also its debt.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxpf-fiscal-policy",
      name: "Fiscal policy",
      intuition:
        "Every year the government decides how much tax to take, how much to spend and how much to borrow. Put those three choices together and you have its fiscal policy.",
      definition:
        "- **Fiscal policy** is the policy announced by the government about its **income (revenue), expenditure and debt**.\n" +
        "- Its aim is **economic progress and financial stability**.\n" +
        "- It is put into action through the yearly **budget**.",
      formula: {
        label: "Three parts of fiscal policy",
        latex: "\\text{Fiscal policy} = \\text{Revenue} + \\text{Expenditure} + \\text{Debt}",
      },
      authoredExample: {
        prompt: "Name the three things a government's fiscal policy decides.",
        steps: [
          "How much income the government will raise, through taxes and other sources.",
          "How much it will spend, and on what.",
          "How much it will borrow (its debt).",
        ],
        answer: "Its revenue, its expenditure and its debt",
      },
      selfCheckExample: {
        prompt: "Through which yearly statement does the government put its fiscal policy into action?",
        steps: [
          "Fiscal policy is about income and spending.",
          "The yearly statement of expected income and spending is the budget.",
        ],
        answer: "The budget",
      },
      practiceSet: [
        { prompt: "What is the aim of fiscal policy?", answer: "Economic progress and financial stability" },
        { prompt: "Fill in the blank: the policy of the government about its income, expenditure and debt is called ________ policy.", answer: "Fiscal" },
      ],
      pyqExampleId: "6348f466-f059-445e-99c3-3a1d783fe89d",
      traps: [
        {
          title: "Leaving out debt",
          body: "Fiscal policy covers income, expenditure AND debt. Naming only taxes and spending leaves the answer incomplete.",
        },
        {
          title: "Calling it the RBI's policy",
          body: "Fiscal policy is made by the government. The Reserve Bank's policy on money and credit is a different thing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxpf-public-private",
      name: "Public finance versus private finance",
      intuition:
        "A family looks at its salary first and then decides what it can spend. A government does the opposite: it decides what the country needs, then finds the money.",
      definition:
        "- **Public finance** is the income and expenditure of the **government**; **private finance** is that of **individuals or firms**.\n" +
        "- The government fixes its **expenditure first** and then raises income; an individual fits expenditure **to income**.\n" +
        "- Public finance aims at **welfare of society**; private finance aims at **personal satisfaction or profit**.\n" +
        "- The government can raise money by **taxes, borrowing or printing currency**; an individual cannot tax or print money.\n" +
        "- The government's **budget is published**; a private budget is kept **secret**.",
      table: {
        columns: ["Point", "Public finance", "Private finance"],
        rows: [
          { cells: ["Whose money", "The government's", "An individual's or a firm's"] },
          { cells: ["Which comes first", "Expenditure, then income is raised", "Income, then expenditure fits it"] },
          { cells: ["Aim", "Welfare of society", "Personal satisfaction or profit"] },
          { cells: ["Ways to get money", "Taxes, borrowing, printing currency", "Earning and borrowing only"] },
          { cells: ["Budget", "Published for all", "Kept secret"] },
        ],
      },
      practiceSet: [
        { prompt: "Which decides its expenditure first and then raises income: the government or a family?", answer: "The government" },
        { prompt: "What is the main aim of private finance?", answer: "Personal satisfaction or profit" },
        { prompt: "Name one way of raising money open to a government but not to an individual.", answer: "Taxation (or printing currency)" },
      ],
      pyqExampleId: "0b62a338-473b-4573-831e-6431ff900245",
      traps: [
        {
          title: "One-sided points",
          body: "Each difference must say both sides: what public finance does AND what private finance does on the same point.",
        },
        {
          title: "Saying both put income first",
          body: "Only private finance starts from income. Public finance starts from the expenditure the country needs.",
        },
      ],
    },
  ],
};
