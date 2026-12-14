import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IE_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Economic Reforms, SEZs and Policy",
  title: "Economic Reforms, SEZs and Policy",
  oneLineDefinition:
    "The 1991 crisis and the reforms (आर्थिक सुधारणा) that followed, later reforms from demonetisation to the bankruptcy law, special economic zones, subsidies, fiscal federalism and a few laws and committees.",
  whyItMatters:
    "Twelve questions in the bank: four on the 1991 crisis and reforms, eight on later reforms, SEZs, laws and committees.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsiere-reforms",
      name: "Reforms, zones and policy",
      intuition: "1991 began with a crisis: thin reserves, a large fiscal deficit and gold sold abroad.",
      definition:
        "- The **1991 crisis**: falling **foreign exchange reserves**, a rising **fiscal deficit** and the **sale of gold**. Finance Minister **Manmohan Singh** brought in **LPG** (Liberalisation, Privatisation, Globalisation). Supply-side reforms covered trade and capital flows, deregulation, disinvestment and the financial sector.\n" +
        "- Later reforms: **demonetisation** against fake currency, the **Benami law** against black money, the **bankruptcy law** for ease of business, the **Aadhaar Act** to rationalise subsidies.\n" +
        "- SEZ (विशेष आर्थिक क्षेत्र) concessions do not dilute **labour laws**. **Goa** was the first state to scrap its SEZ policy.\n" +
        "- **Subsidies** are like steroids: they give no lasting cure. The Centre's resources are **elastic**, unlike the states'.\n" +
        "- **EPF Act**: **1952**. **Abid Hussain** committee (1995): small industry. **Carlyle and Ruskin** called economics a 'Kuber-worshipping' science.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Features of the 1991 crisis", "Low reserves, fiscal deficit, sale of gold"], pyqExampleId: "7a3977e6-dec3-498e-9193-87e4da698a06" },
          { cells: ["LPG stands for", "Liberalisation, Privatisation and Globalisation"], pyqExampleId: "d786446e-3287-4314-a7ae-192768d07ae2" },
          { cells: ["Finance Minister who introduced LPG in 1991", "Dr. Manmohan Singh"], pyqExampleId: "01e7e01a-5705-4760-a351-f9e057fa3fca" },
          { cells: ["Demonetisation, Benami, Bankruptcy, Aadhaar matched", "Fake currency, black money, ease of business, subsidies"], pyqExampleId: "79fe4f60-6484-47f5-bd64-3488195eb747" },
          { cells: ["Supply-side liberalisation measures since 1991", "All four"], pyqExampleId: "69c07a44-8799-42f9-8dd1-dc861e25b5a5" },
          { cells: ["First state to scrap the SEZ policy", "Goa"], pyqExampleId: "6a0edd53-ae0f-42c5-9d43-993fc730192a" },
          { cells: ["SEZ concessions: no direct tax relief; no labour dilution", "Only the second"], pyqExampleId: "a5d91a69-772c-4589-8350-c007825ce6c1" },
          { cells: ["Subsidies like steroids; steroids cure for good", "Only the first"], pyqExampleId: "95d1c290-97b3-4651-9443-7784a75ff6e9" },
          { cells: ["Not true on Centre-State fiscal conflict", "Centre's resources are inelastic"], pyqExampleId: "e22c1825-b69a-4bae-a2a3-f0a94cc396d6" },
          { cells: ["Problem studied by the Abid Hussain committee", "Small industry"], pyqExampleId: "c305549d-49e8-4912-a2d2-c2d92053193b" },
          { cells: ["Year of the Employees Provident Fund Act", "1952"], pyqExampleId: "0b6cbe9c-78bc-495b-9d7e-092ebfd1239e" },
          { cells: ["Who called economics a 'Kuber-worshipping' science", "Carlyle and Ruskin"], pyqExampleId: "f831195c-690d-4ab6-bced-b3a1e0acb319" },
        ],
      },
      pyqExampleId: "79fe4f60-6484-47f5-bd64-3488195eb747",
      selfCheckExample: {
        prompt: "Which reform was meant to rationalise subsidies?",
        steps: ["Subsidies leaked to fake and duplicate names.", "A unique identity number fixes that."],
        answer: "The Aadhaar Act.",
      },
      practiceSet: [{ prompt: "Which state first scrapped its SEZ policy?", answer: "Goa" }],
      traps: [
        {
          title: "Fake notes, not black money",
          body: "In that match, **demonetisation** pairs with fake currency and the **Benami law** with black money.",
        },
        {
          title: "Finance Minister here",
          body: "Asked for the **Finance Minister** of 1991, the answer is **Manmohan Singh**, not the Prime Minister.",
        },
      ],
    },
  ],
};
