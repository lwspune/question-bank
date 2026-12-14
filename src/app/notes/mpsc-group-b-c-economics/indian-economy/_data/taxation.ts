import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_TAXATION_NOTE: SubtopicNote = {
  subtopicName: "Taxation and GST",
  title: "Taxation and GST",
  oneLineDefinition:
    "Direct (प्रत्यक्ष कर) and indirect (अप्रत्यक्ष कर) taxes and who bears them, the principles and reforms of Indian taxation, and the Goods and Services Tax (वस्तू व सेवा कर) with its parts.",
  whyItMatters:
    "Sixteen questions in the bank, every one on taxes: their kinds, principles, reform committees and the Goods and Services Tax.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgieta-taxes",
      name: "Taxes, reforms and GST",
      intuition: "A direct tax is borne by whoever pays it; an indirect tax can be shifted, so its impact and incidence fall on different people.",
      definition:
        "- **Indirect tax**: impact on one person, **incidence shifted** to another. Sales tax, excise and customs are indirect; **corporation tax** and income tax are direct. **Income tax** goes to the **Centre**.\n" +
        "- **Ability to pay**: the rich pay more, the poor are exempt. Indirect taxes' share of tax revenue **fell** after 1991, though planning-era reliance on commodity taxes had risen (84 per cent in 1990-91).\n" +
        "- Reform: **Raja Chelliah** committee (**August 1991**); **Vijay Kelkar** task force on **indirect** taxes. The **Direct Tax Code** was to replace the **Income Tax Act 1961**; **GAAR** = General Anti-Avoidance Rules.\n" +
        "- **GST**: a single **national** tax on goods and services with **input tax credit**. The **Thirteenth Finance Commission** suggested **5 per cent central + 7 per cent state**. **IGST** and **UTGST** are collected by the **Centre** (UTGST by UT governments too, but IGST not by states).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["What the Direct Tax Code replaces", "Income Tax Act 1961"], pyqExampleId: "54525fc5-8137-44c3-ab99-80dfb7537214" },
          { cells: ["GAAR stands for", "General Anti Avoidance Rules"], pyqExampleId: "cf1b8f3a-b09c-440a-bdc0-63aea4b0bc8b" },
          { cells: ["Correct about indirect tax incidence", "It can be shifted; impact and incidence fall on different people"], pyqExampleId: "82ab8b07-a781-43ab-8614-38ee6490d7c4" },
          { cells: ["GST national; like service tax; input tax credit", "First and third"], pyqExampleId: "eebe7e7f-893d-443b-be8d-4ef4588cb082" },
          { cells: ["Features of the ability-to-pay principle", "Both"], pyqExampleId: "73c653de-d26a-4534-9130-75e7297aa6b1" },
          { cells: ["What GST suggests", "A single tax on goods and services"], pyqExampleId: "3a9dea08-26fb-4d98-b61c-a8f15a0e5360" },
          { cells: ["Central Sales Tax, Additional Excise, Stamps Acts", "1956, 1957, 1899"], pyqExampleId: "b65e260d-9e2a-4a22-a44d-3ea62867efa3" },
          { cells: ["FC that recommended 5% central and 7% state GST", "Thirteenth"], pyqExampleId: "4c08cb5b-88ae-4cc6-a58a-8e0e28714582" },
          { cells: ["Share of indirect taxes after the reforms", "Decreased"], pyqExampleId: "fb373210-0684-4e07-921a-126a57dd1971" },
          { cells: ["Income tax range in the 2020 Budget", "5% to 30%"], pyqExampleId: "1288dd19-b7c0-4092-9e81-08d9963e5587" },
          { cells: ["Who receives income tax", "Central Government"], pyqExampleId: "69704a8e-7213-4462-9981-f06c72dd5ed8" },
          { cells: ["Not an indirect tax", "Corporation tax"], pyqExampleId: "bd3756b7-3b4f-406e-843b-64d1a3025df4" },
          { cells: ["Incorrect: UTGST by Centre and UTs; IGST by Centre and States", "Both"], pyqExampleId: "45c27e1a-a287-4af6-9b2c-85a09adc6fc9" },
          { cells: ["Committee on tax reforms, August 1991", "Raja J. Chelliah"], pyqExampleId: "691743e3-b465-49c8-bd25-31dbf75267d0" },
          { cells: ["The Vijay Kelkar report is about", "Indirect tax reforms"], pyqExampleId: "f92c4f11-5341-444d-a1fc-f1eed2c99ae4" },
          { cells: ["Commodity taxes rose; 84% in 1990-91; 51.7% in 2016-17", "None incorrect"], pyqExampleId: "b79a963f-70e8-4c8b-a847-556dbe8e4851" },
        ],
      },
      pyqExampleId: "82ab8b07-a781-43ab-8614-38ee6490d7c4",
      selfCheckExample: {
        prompt: "Is corporation tax direct or indirect?",
        steps: ["The company that pays it cannot pass it on as a tax on a sale.", "Its impact and incidence fall on the same payer."],
        answer: "Direct.",
      },
      practiceSet: [{ prompt: "Which committee recommended tax reforms in August 1991?", answer: "The Raja J. Chelliah committee" }],
      traps: [
        {
          title: "GST is not service tax",
          body: "GST covers **both** goods and services; the line that it is 'similar to the service tax' is false.",
        },
        {
          title: "Kelkar is indirect",
          body: "**Kelkar's** task force is tied to **indirect** tax reform (the road to GST); Chelliah was 1991.",
        },
      ],
    },
  ],
};
