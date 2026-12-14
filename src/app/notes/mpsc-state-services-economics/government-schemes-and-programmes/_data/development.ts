import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GS_DEVELOPMENT_NOTE: SubtopicNote = {
  subtopicName: "Women, Child, Rural and Urban Schemes",
  title: "Women, Child, Rural and Urban Schemes",
  oneLineDefinition:
    "Schemes for women, children, minorities and skills, and for villages, cities, broadband and energy: from Beti Bachao and Amrut Ahar to SVAMITVA, HRIDAY, BharatNet and the Solar Mission.",
  whyItMatters:
    "Nineteen questions in the bank: ten on women, child, minority and skill schemes, nine on rural, urban and energy schemes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgsde-women",
      name: "Women, children, minorities and skills",
      intuition: "Match each scheme to the group it serves.",
      definition:
        "- **Beti Bachao Beti Padhao**: launched **22 January 2015**. Women and child development covers **Anganwadi services, Matru Vandana, the Nutrition Mission and child protection**. **Mahila E-Haat** is the online platform for women entrepreneurs.\n" +
        "- Maharashtra: **Sumatibai Sukalikar Udyogini** scheme gives **interest subvention** to women's self-help groups; **Dr. A. P. J. Abdul Kalam Amrut Ahar Yojana** gives meals to **pregnant and lactating mothers** in **tribal** areas.\n" +
        "- Minorities: **Nai Roshni, Padho Pardesh, Learn and Earn, Nai Manzil**.\n" +
        "- The **National Skill Development Agency** (कौशल्य विकास) supports plan-wise skills training, coordinates skilling and evaluates existing programmes.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Launch of Beti Bachao Beti Padhao", "22 January 2015"], pyqExampleId: "a3610cd8-3eab-4174-86fc-bc456c7608e9" },
          { cells: ["Sumatibai Sukalikar Udyogini Yojana is about", "Interest subvention to women's SHGs"], pyqExampleId: "4620b8a7-036c-4b08-a135-62651fb11ae5" },
          { cells: ["Dr. Abdul Kalam Amrut Ahar Yojana", "Meals to pregnant and lactating mothers in tribal areas"], pyqExampleId: "fcc32d05-2857-44c7-a5c5-990e5524d3b9" },
          { cells: ["Schemes under women and child development", "All four"], pyqExampleId: "4e774c43-8c57-49fa-b0cc-60c459137113" },
          { cells: ["Online platform for women entrepreneurs", "Mahila E-Haat"], pyqExampleId: "c3413188-1781-42fd-b3ce-8f539f36f869" },
          { cells: ["Schemes for minority communities", "All four"], pyqExampleId: "710e69c5-34d5-4cfd-9c36-5e7b22403dc4" },
          { cells: ["Objectives of the National Skill Development Agency", "First three"], pyqExampleId: "01ad515b-1693-4515-bf16-192c3cd9d713" },
        ],
      },
      pyqExampleId: "fcc32d05-2857-44c7-a5c5-990e5524d3b9",
      selfCheckExample: {
        prompt: "Whom does Maharashtra's Amrut Ahar Yojana feed?",
        steps: ["It is named after Dr. A. P. J. Abdul Kalam.", "It targets mothers in tribal areas."],
        answer: "Pregnant and lactating mothers in tribal areas.",
      },
      practiceSet: [{ prompt: "What is Mahila E-Haat?", answer: "An online platform for women entrepreneurs" }],
      traps: [
        {
          title: "Interest, not loans",
          body: "The **Sumatibai Sukalikar** scheme pays **interest subvention**; it is not a grant or a training scheme.",
        },
        {
          title: "Mothers, not children",
          body: "**Amrut Ahar** feeds mothers in tribal areas; mid-day meals are for school children.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgsde-infrastructure",
      name: "Rural, urban and energy schemes",
      intuition: "Rural schemes map land and villages; urban ones renew cities and heritage.",
      definition:
        "- **Sansad Adarsh Gram Yojana** began in **October 2014**, not September 2016. **SVAMITVA** maps rural property so villagers can **borrow** against it, with fewer **disputes** and a basis for **property tax**; it is not for urban planning.\n" +
        "- **JNNURM II**: better service delivery, stronger urban local bodies, less urban poverty; slowing urbanisation is not an aim. **HRIDAY**: urban planning and **heritage** conservation.\n" +
        "- **BharatNet**: **broadband** for rural and remote areas. **National Solar Mission** (2010): **100,000 MW** by 2022. **Ujjwala**: better health of women and children.\n" +
        "- UNDP and India jointly backed rural housing, health care, the **GOALS** livelihoods project and tribal capacity building.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about Sansad Adarsh Gram Yojana", "Introduced in September 2016"], pyqExampleId: "db3ed645-89c4-4ef1-b7d1-685da0df574a" },
          { cells: ["Objectives of SVAMITVA", "Loans, fewer disputes, property tax"], pyqExampleId: "f5756266-14ec-47f4-80f5-b6ca58e61adf" },
          { cells: ["Objectives of JNNURM II", "Service delivery, local bodies, urban poverty"], pyqExampleId: "2da867a5-7a00-4399-8739-817338e56313" },
          { cells: ["Scheme for urban planning and heritage conservation", "HRIDAY"], pyqExampleId: "ecc359ee-eaf0-4119-aba2-3cf7a6b80955" },
          { cells: ["Purpose of BharatNet", "Broadband in rural and remote areas"], pyqExampleId: "27efd627-5f21-41aa-aa9a-581c9a0c3d4d" },
          { cells: ["Solar Mission 2010; 100,000 MW by 2021-22", "Both correct"], pyqExampleId: "b90843aa-fbf2-4629-b0f4-d15c20c69181" },
          { cells: ["Objective of PM Ujjwala Yojana among three", "Improved health of women and children"], pyqExampleId: "e13e466a-78f7-4f37-84c0-6ad34e2abdea" },
          { cells: ["UNDP-backed programmes for poverty and livelihoods", "All four"], pyqExampleId: "84a29fed-8aeb-401e-8dc9-34760a9ff697" },
        ],
      },
      pyqExampleId: "f5756266-14ec-47f4-80f5-b6ca58e61adf",
      selfCheckExample: {
        prompt: "What does SVAMITVA let villagers do with their property?",
        steps: ["It gives them a legal record of their house plots.", "A record can be offered as security."],
        answer: "Use it to take loans.",
      },
      practiceSet: [{ prompt: "What is HRIDAY for?", answer: "Urban planning and heritage conservation" }],
      traps: [
        {
          title: "SVAMITVA is rural",
          body: "**SVAMITVA** maps **village** property; 'urban planning' is the decoy.",
        },
        {
          title: "Cities are not slowed",
          body: "JNNURM II did not aim to **slow** urbanisation; it aimed to manage it better.",
        },
      ],
    },
  ],
};
