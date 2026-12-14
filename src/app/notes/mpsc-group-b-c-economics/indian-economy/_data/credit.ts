import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_CREDIT_NOTE: SubtopicNote = {
  subtopicName: "Agricultural Credit, Cooperatives and Policy",
  title: "Agricultural Credit, Cooperatives and Policy",
  oneLineDefinition:
    "Who lends to farmers (NABARD, cooperatives, commercial banks) and for how long, and the farm schemes and policies from the oilseeds project of 1985-86 to the National Agricultural Policy 2000.",
  whyItMatters:
    "Twelve questions in the bank: six on agricultural credit and NABARD, six on farm schemes, policy and marketing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiecr-credit",
      name: "Credit and NABARD",
      intuition: "NABARD sits at the top of rural credit; cooperatives (सहकारी) lend at the village level.",
      definition:
        "- **Long-term** farm loans run **more than 5 years**.\n" +
        "- **NABARD** (established **12 July 1982**) is the apex body for **agricultural and rural** credit; it lends for farming and **rural business**, not urban industry.\n" +
        "- **Maharashtra** had the most **Primary Agricultural Credit Societies** in March 2020.\n" +
        "- The RBI set up a high-level committee on agricultural credit in **December 1997**, chaired by **R. V. Gupta**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Period of long-term loans", "More than 5 years"], pyqExampleId: "200a750e-42f1-4fc8-be7e-35d993a3899d" },
          { cells: ["Apex organisation for rural credit", "NABARD"], pyqExampleId: "2836aee1-926f-46fd-9db5-88bedea27365" },
          { cells: ["What NABARD lends for", "Agriculture and rural business"], pyqExampleId: "cba43be6-10ef-4a94-8adb-1733cef4108f" },
          { cells: ["State with the most PACS, March 2020", "Maharashtra"], pyqExampleId: "918974e6-322b-4d63-84b8-ef56a199eb77" },
          { cells: ["RBI committee December 1997; R. V. Gupta chairman", "Both correct"], pyqExampleId: "c5a9a016-821d-405c-b2b2-fc4b243fb3bc" },
          { cells: ["Date NABARD was established", "12 July 1982"], pyqExampleId: "f84889c4-a26d-44eb-a761-d87b60536928" },
        ],
      },
      pyqExampleId: "f84889c4-a26d-44eb-a761-d87b60536928",
      selfCheckExample: {
        prompt: "Does NABARD finance urban industries?",
        steps: ["Its name says Agriculture and Rural Development.", "Urban lending falls to other institutions."],
        answer: "No; it lends for agriculture and rural business.",
      },
      practiceSet: [{ prompt: "When was NABARD set up?", answer: "12 July 1982" }],
      traps: [
        {
          title: "1935 is the RBI",
          body: "**1 April 1935** is the RBI's start; NABARD came on **12 July 1982**.",
        },
        {
          title: "Over five years",
          body: "Loans **between 15 months and 5 years** are medium term; long term is **more than 5 years**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiecr-policy",
      name: "Farm schemes and policy",
      intuition: "Tie each scheme to its launch year or the scheme it sits under.",
      definition:
        "- **National Agricultural Policy 2000**: food and nutritional security and **sustainable growth**.\n" +
        "- **NODP** (oilseeds): **1985-86**. **Rashtriya Krishi Vikas Yojana**: the **Eleventh Plan** (2007); **Crop Diversification** became its sub-scheme from **2013-14**. The **National Food Security Mission** began in **2007**, not 2009-10.\n" +
        "- **NAFED**: **cooperative marketing** of farm produce.\n" +
        "- Farm exports were **12.81 per cent** of India's exports in 2011-12.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Aims of the National Agricultural Policy 2000", "Food security and sustainable growth"], pyqExampleId: "97a0d43a-a590-4708-909d-445160ef6e4b" },
          { cells: ["Incorrect: RKVY 11th Plan; MIDH 12th Plan; NFSM 2009-10", "Only the NFSM line"], pyqExampleId: "4b5399ba-cce4-4586-8ea1-113bb0ac670b" },
          { cells: ["Year NODP was launched", "1985-86"], pyqExampleId: "1b0f4170-964b-4089-8905-bcde7c17045f" },
          { cells: ["Crop Diversification Programme is a sub-scheme of", "RKVY"], pyqExampleId: "8b0360b8-4291-45e1-8a35-0e4840710063" },
          { cells: ["Main objective of NAFED", "Cooperative marketing of farm produce"], pyqExampleId: "c8df23d9-d2ff-4847-86a0-6cea3029ed7c" },
          { cells: ["Share of farm exports in total exports, 2011-12", "12.81%"], pyqExampleId: "c25455ae-3e0f-4230-bdaa-e42b9da53393" },
        ],
      },
      pyqExampleId: "4b5399ba-cce4-4586-8ea1-113bb0ac670b",
      selfCheckExample: {
        prompt: "Under which scheme did the Crop Diversification Programme run from 2013-14?",
        steps: ["It is a state-led farm development scheme.", "It began in the Eleventh Plan."],
        answer: "The Rashtriya Krishi Vikas Yojana.",
      },
      practiceSet: [{ prompt: "What does NAFED mainly do?", answer: "Cooperative marketing of agricultural produce" }],
      traps: [
        {
          title: "NFSM is 2007",
          body: "The **National Food Security Mission** began in **2007**; '2009-10' is the false line.",
        },
        {
          title: "No cash-crop push",
          body: "The **2000 policy** aimed at food security and sustainable growth, not at promoting cash crops.",
        },
      ],
    },
  ],
};
