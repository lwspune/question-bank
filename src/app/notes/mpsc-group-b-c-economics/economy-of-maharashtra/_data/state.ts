import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_EM_STATE_NOTE: SubtopicNote = {
  subtopicName: "Maharashtra Industry, Finances and Development",
  title: "Maharashtra Industry, Finances and Development",
  oneLineDefinition:
    "Maharashtra's industrial policy, startups and SEZs, district patterns in electricity and human development, MGNREGA in the state, and where the state government's money comes from.",
  whyItMatters:
    "Eleven questions in the bank: seven on industry and regional development, four on the state's finances.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgemst-development",
      name: "Industry and regional development",
      intuition: "District questions test which district tops or trails a measure; learn the pairs.",
      definition:
        "- Maharashtra's **new Industrial Policy** came on **1 November 2006**. The state had **19 per cent** of India's recognised startups (March 2024). Up to 2014 **Nashik** division had no working SEZ.\n" +
        "- Electricity per person: households highest in **Greater Mumbai**, agriculture highest in **Sangli** and lowest in **Thane**, industry highest in **Raigad**.\n" +
        "- On human development, the claims that Mumbai, Thane and Pune are above **0.8** and that the eastern districts plus Nandurbar and Dhule are below **0.5** were both false.\n" +
        "- Maharashtra's Primitive Tribal Groups: **Katkari, Madia Gond, Kolam** (not Bhil).\n" +
        "- MGNREGA in Maharashtra, 2015-16: **₹242** a day of work, **60 days** per household.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Districts by per-capita electricity use", "Greater Mumbai, Sangli, Raigad, Thane"], pyqExampleId: "83e8069d-3179-4ca4-94a8-a420c33ef1e6" },
          { cells: ["District HDI above 0.8 and below 0.5 claims", "Both wrong"], pyqExampleId: "5a065c47-f9ea-4a4c-a6f2-946d423e05fb" },
          { cells: ["Date of Maharashtra's new Industrial Policy", "1 November 2006"], pyqExampleId: "dee9b420-a39d-4a9e-918f-cf937ea40485" },
          { cells: ["Maharashtra's share of recognised startups, March 2024", "19%"], pyqExampleId: "66cca364-bb3f-4541-b963-fa185a685ad9" },
          { cells: ["Division with no SEZ up to 2014", "Nashik"], pyqExampleId: "45fc8f58-4aa8-4faa-b5e1-d46a0ba84f1c" },
          { cells: ["Maharashtra's Primitive Tribal Groups", "Katkari, Madia Gond, Kolam"], pyqExampleId: "ab3ad1da-0e24-45fa-b585-cf9a10c43126" },
          { cells: ["MGNREGA in Maharashtra, 2015-16: cost per day, days per household", "₹242, 60 days"], pyqExampleId: "edc55df2-1588-4ce9-9c95-9cec619bcaf9" },
        ],
      },
      pyqExampleId: "ab3ad1da-0e24-45fa-b585-cf9a10c43126",
      selfCheckExample: {
        prompt: "Which of these is not a Primitive Tribal Group of Maharashtra: Katkari, Madia Gond, Kolam or Bhil?",
        steps: ["Three groups are named in the state's list.", "The Bhils are a large Scheduled Tribe, not a primitive group."],
        answer: "Bhil.",
      },
      practiceSet: [{ prompt: "When was Maharashtra's new Industrial Policy announced?", answer: "1 November 2006" }],
      traps: [
        {
          title: "Thane is lowest, not highest",
          body: "Thane has the **lowest** farm power use per person; **Sangli** has the highest.",
        },
        {
          title: "Bhils are not primitive",
          body: "The three PTGs are **Katkari, Madia Gond and Kolam**; adding Bhil is the trap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgemst-finances",
      name: "State finances",
      intuition: "A capital receipt creates a liability; a revenue receipt does not.",
      definition:
        "- **Capital receipts**: **market loans**, **borrowing from the Centre**, **small savings and provident fund**. The **GST share** from the Centre is a revenue receipt.\n" +
        "- **Grants-in-aid** from the Centre: centrally sponsored scheme grants, **Finance Commission** grants, constitutional grants and other grants.\n" +
        "- Largest own tax source now: **GST** (2023-24). In 2016-17 the order was **sales tax, stamps and registration, state excise**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Capital receipts of the state", "Market loans, central borrowing, small savings and PF"], pyqExampleId: "0cd6fb88-87a8-4468-965d-b6fb2d875fb0" },
          { cells: ["Grants included in grant-in-aid", "All four"], pyqExampleId: "076b041e-9c93-48e6-8ec0-b31368fc9290" },
          { cells: ["Largest own tax source, 2023-24", "GST"], pyqExampleId: "49a0f8b3-d0b4-4212-ba38-29d2cb375ed8" },
          { cells: ["Order of revenue sources, 2016-17", "Sales tax, stamps and registration, state excise"], pyqExampleId: "cf1221fd-78d6-4da4-af68-9befa27ab986" },
        ],
      },
      pyqExampleId: "0cd6fb88-87a8-4468-965d-b6fb2d875fb0",
      selfCheckExample: {
        prompt: "Is the state's share of central GST a capital receipt?",
        steps: ["Capital receipts create a liability or cut an asset.", "A tax share is never repaid."],
        answer: "No; it is a revenue receipt.",
      },
      practiceSet: [{ prompt: "What is Maharashtra's largest own tax source today?", answer: "GST" }],
      traps: [
        {
          title: "GST share is revenue",
          body: "Of the four, only the **GST share** is not a capital receipt.",
        },
        {
          title: "Before GST, sales tax",
          body: "In **2016-17**, before GST, **sales tax** led; do not read today's GST answer back into that year.",
        },
      ],
    },
  ],
};
