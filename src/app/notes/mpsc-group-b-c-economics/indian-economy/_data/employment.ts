import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_EMPLOYMENT_NOTE: SubtopicNote = {
  subtopicName: "Employment and Rural Development Schemes",
  title: "Employment and Rural Development Schemes",
  oneLineDefinition:
    "Kinds of unemployment and how the NSSO measures them, the shape of India's workforce, and the self-employment and wage-employment schemes from SGSY to MGNREGS.",
  whyItMatters:
    "Seventeen questions in the bank: ten on employment and unemployment, seven on the rural development and employment schemes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgieem-unemployment",
      name: "Employment and unemployment",
      intuition: "Unemployment (बेरोजगारी) has kinds (technical, disguised, seasonal) and measures (the NSSO's status concepts).",
      definition:
        "- **Technical** unemployment comes from sophisticated technology replacing workers; **disguised** unemployment from overcrowding in agriculture.\n" +
        "- **Labour force** (NSSO) = those **employed** plus those **seeking work**.\n" +
        "- **Current Daily Status**: a person working **one hour but less than four hours** a day counts as employed for **half a day**.\n" +
        "- Workforce 2011-12: **self-employed 52 per cent**, regular 18, casual 30.\n" +
        "- **INTUC** was founded in **1947**, is linked to the Congress, and prefers peaceful negotiation.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Unemployment caused by sophisticated technology", "Technical"], pyqExampleId: "4cd6cf3c-84e4-4ac4-b575-a1e3ffc97013" },
          { cells: ["Workforce shares, 2011-12", "Self-employed 52%, regular 18%, casual 30%"], pyqExampleId: "06f734a6-5eaf-4dc4-8a1e-7921bd3e2f1d" },
          { cells: ["Correct statement on the CDS concept", "One to four hours of work counts as half a day"], pyqExampleId: "461a8b0d-d62b-4e1a-98fb-938ab7f2332d" },
          { cells: ["Programme for the rural poor only", "SGSY"], pyqExampleId: "aba4ba50-0f55-46e1-8ea6-7b08c025ae55" },
          { cells: ["Launched 1983-84, later merged into PMRY", "SEEUY"], pyqExampleId: "7c5247c9-a3ca-48bd-8c49-504a0377d6b6" },
          { cells: ["REGP; SJSRY; MGNREGA passed August 2011", "First two correct"], pyqExampleId: "ace57f6f-a123-4335-96d9-300239ff4585" },
          { cells: ["NSSO 'labour force'", "Those seeking work and those employed"], pyqExampleId: "85f7b36a-a4b1-4517-a1f9-e828590cc054" },
          { cells: ["Disguised unemployment in agriculture; industrial unemployment fell", "Both correct"], pyqExampleId: "635c4170-b9fb-4a63-b9cb-9d97ca55659c" },
          { cells: ["INTUC: 1947; Congress; peaceful means", "All three"], pyqExampleId: "80257cf5-deed-4251-ae0a-aa06826217d6" },
        ],
      },
      pyqExampleId: "461a8b0d-d62b-4e1a-98fb-938ab7f2332d",
      selfCheckExample: {
        prompt: "Under the Current Daily Status, how is a person who worked two hours in a day counted?",
        steps: ["Four hours or more is a full day.", "One hour but less than four is the next band."],
        answer: "As employed for half a day.",
      },
      practiceSet: [{ prompt: "What kind of unemployment comes from overcrowding in agriculture?", answer: "Disguised unemployment" }],
      traps: [
        {
          title: "Labour force includes the jobless",
          body: "The NSSO's **labour force** counts the employed **and** those seeking work.",
        },
        {
          title: "SGSY is rural, SJSRY urban",
          body: "**Gram** in SGSY means village; **Shahari** in SJSRY means town.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgieem-schemes",
      name: "Rural development and employment schemes",
      intuition: "Learn each scheme with its year and what it merged into or replaced.",
      definition:
        "- **NREGA** was enacted in **September 2005**; **MGNREGS** began in **February 2006**.\n" +
        "- **SGRY** (September 2001) merged the **Jawahar Gram Samridhi Yojana** and the **Employment Assurance Scheme**.\n" +
        "- **SGSY** was implemented through **commercial, regional rural and cooperative banks**. The **IRDP** helped small and marginal farmers and landless labourers, not big farmers.\n" +
        "- **Bharat Nirman** covered irrigation, roads, electrification, housing, water and telephony, not schools.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Year NREGA was enacted", "September 2005"], pyqExampleId: "0d64adad-616c-415d-a57a-c5ca01d9b22d" },
          { cells: ["Not part of Bharat Nirman", "Schools in rural areas"], pyqExampleId: "e15d0dc8-5df6-4106-9bc3-9c6fece6d325" },
          { cells: ["Not a poverty scheme", "Cultural Development Programme"], pyqExampleId: "11769f4d-cbb3-413c-bb7e-2c5a78bceb94" },
          { cells: ["Banks that implemented SGSY", "Commercial, regional rural and cooperative"], pyqExampleId: "5ddc529c-c870-4d9a-a70c-7c5b6629d0a9" },
          { cells: ["SGRY 2001; MGNREGS February 2006; NRY October 1989 for the rural poor", "First two correct"], pyqExampleId: "0249cb27-8152-4000-8a6f-28656aff0067" },
          { cells: ["JGSY and EAS merged in September 2001 into", "SGRY"], pyqExampleId: "0a8b9db8-2eb9-44d3-bd8e-99b6f1862d4f" },
        ],
      },
      pyqExampleId: "0249cb27-8152-4000-8a6f-28656aff0067",
      selfCheckExample: {
        prompt: "Which two schemes were merged into the Sampoorna Grameen Rozgar Yojana in 2001?",
        steps: ["Both were wage-employment schemes.", "One was a 'Samridhi' scheme, the other an 'Assurance' scheme."],
        answer: "The Jawahar Gram Samridhi Yojana and the Employment Assurance Scheme.",
      },
      practiceSet: [{ prompt: "When did MGNREGS start?", answer: "February 2006" }],
      traps: [
        {
          title: "Act and scheme differ",
          body: "The **Act** came in **September 2005**; the **scheme** started in **February 2006**.",
        },
        {
          title: "NRY was urban",
          body: "The **Nehru Rozgar Yojana** (1989) was for the **urban** poor, so a line calling it rural is wrong.",
        },
      ],
    },
  ],
};
