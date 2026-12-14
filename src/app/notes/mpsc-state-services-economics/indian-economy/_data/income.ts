import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IE_INCOME_NOTE: SubtopicNote = {
  subtopicName: "National Income and Inflation",
  title: "National Income and Inflation",
  oneLineDefinition:
    "GNP, NNP and green national income (हरित राष्ट्रीय उत्पन्न), and inflation (चलनवाढ): its demand and supply causes, the WPI basket, who gains and loses, and the policies that tame it.",
  whyItMatters:
    "Eight questions in the bank: three on national income, five on inflation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsiein-income",
      name: "National income and inflation",
      intuition: "Inflation helps debtors and hurts creditors, because money loses value.",
      definition:
        "- **GNP**: output by a country's **nationals**; income earned in the country by **foreigners** is not in it. Per capita income is an **average**, not a marginal income.\n" +
        "- **Green national income** adjusts national income for **depletion of natural resources** and **environmental degradation**.\n" +
        "- **Deficit financing** can cause inflation. **Credit creation** is a **demand-side** cause; exports, hoarding and famine are supply-side.\n" +
        "- **WPI** covers **primary goods, fuel and manufactured goods**.\n" +
        "- **Creeping** inflation can help growth and **benefits debtors**; money **loses** value and inequality widens. Long-term supply fixes: production patterns, imports, transport and **storage** for perishables.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Factors in Green National Income", "National income, resource depletion, degradation"], pyqExampleId: "f607d4ae-c56a-4868-a752-57ad4c757592" },
          { cells: ["Incorrect: GNP by nationals; foreigners' income in GNP; per capita marginal", "Second and third"], pyqExampleId: "7092427e-acdb-42e6-b3c7-769bf8a21b48" },
          { cells: ["Way of financing development that can cause inflation", "Deficit financing"], pyqExampleId: "9a84dcb3-709f-4476-9846-568121d17875" },
          { cells: ["Not a supply-side cause of inflation", "Increase in credit creation"], pyqExampleId: "22e2a8c8-908d-42c4-ab3a-1c2ec0fb2c9b" },
          { cells: ["Goods in the WPI", "Primary goods, oil, manufactured goods"], pyqExampleId: "3b3362e4-55ca-43d8-b98e-1ac0286c7258" },
          { cells: ["Creeping inflation good; money gains value; debtors gain; inequality falls", "First and third"], pyqExampleId: "5524c456-86b1-403f-aa7b-4e8062041b1b" },
          { cells: ["Long-term supply-side policies against inflation", "All four"], pyqExampleId: "45f8add1-f53c-49c9-9414-b362daaae0af" },
        ],
      },
      pyqExampleId: "5524c456-86b1-403f-aa7b-4e8062041b1b",
      selfCheckExample: {
        prompt: "Who gains from inflation, a debtor or a creditor?",
        steps: ["A loan is repaid in rupees fixed in number.", "Those rupees buy less after prices rise."],
        answer: "The debtor.",
      },
      practiceSet: [{ prompt: "Is credit creation a demand-side or a supply-side cause of inflation?", answer: "Demand-side" }],
      traps: [
        {
          title: "Value falls",
          body: "In inflation the **value of money falls**; 'value of money increases' is the false line.",
        },
        {
          title: "Foreigners are out of GNP",
          body: "Income earned here by **foreigners** belongs to their GNP, not India's.",
        },
      ],
    },
  ],
};
