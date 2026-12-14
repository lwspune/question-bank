import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GS_SECURITY_NOTE: SubtopicNote = {
  subtopicName: "Financial Inclusion, Social Security and Food Schemes",
  title: "Financial Inclusion, Social Security and Food Schemes",
  oneLineDefinition:
    "Jan Dhan and direct benefit transfer, the kinds of social security (सामाजिक सुरक्षा) and the schemes that provide it, Annapurna, and the National Food Security Act of 2013.",
  whyItMatters:
    "Eleven questions in the bank: five on financial inclusion and direct benefit transfer, six on social security and food schemes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgsse-inclusion",
      name: "Financial inclusion and DBT",
      intuition: "Jan Dhan opened the bank accounts; DBT sends benefits straight into them.",
      definition:
        "- **Pradhan Mantri Jan Dhan Yojana**: the 2014 scheme for financial inclusion (वित्तीय समावेशन), launched **28 August 2014**. It covers **financial inclusion, financial literacy and insurance cover**, not crop insurance.\n" +
        "- **DBT** = **Direct Benefit Transfer**, launched **1 January 2013**: cash goes straight into **Aadhaar-linked** bank accounts to stop leaks and corruption. The pilot was cut from 51 districts to 20.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Scheme for financial inclusion introduced in 2014", "PM Jan Dhan Yojana"], pyqExampleId: "6b42b860-cdb5-45d7-b4cf-ba8a55c14fe3" },
          { cells: ["Launch date of PMJDY", "28 August 2014"], pyqExampleId: "a470798a-b495-48ef-b339-2003a3a6f016" },
          { cells: ["What PMJDY envisages", "Financial inclusion, literacy, insurance cover"], pyqExampleId: "8a343c86-b48d-4961-8731-a038e6d8e840" },
          { cells: ["Not true of the Direct Cash Benefit Transfer scheme", "None of the five"], pyqExampleId: "5b27771d-25c8-4c94-b6dd-9dc09695aeb1" },
          { cells: ["DBT stands for", "Direct Benefit Transfer"], pyqExampleId: "885f674f-6b2c-4c25-8b97-c7b082da5bea" },
        ],
      },
      pyqExampleId: "8a343c86-b48d-4961-8731-a038e6d8e840",
      selfCheckExample: {
        prompt: "Does PM Jan Dhan Yojana include crop insurance?",
        steps: ["It gives accident and life insurance with the account.", "Crops are covered by a separate scheme."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "When was Direct Benefit Transfer launched?", answer: "1 January 2013" }],
      traps: [
        {
          title: "Crop insurance is separate",
          body: "Jan Dhan's insurance is for the **account holder**; crop insurance belongs to the farm schemes.",
        },
        {
          title: "All five were true",
          body: "Every statement about the 2013 DBT launch was true, so 'none of the above' was the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgsse-security",
      name: "Social security and food",
      intuition: "Social security comes in two forms: insurance people pay into, and assistance the state gives.",
      definition:
        "- Two categories: **social insurance** and **social assistance**. Schemes: **Aam Aadmi Bima Yojana**, **Rashtriya Swasthya Bima Yojana**, the **National Social Assistance Programme**.\n" +
        "- **PM Shram Yogi Maan-dhan**: a pension for **unorganised** workers such as construction, audio-visual and mid-day-meal workers.\n" +
        "- **Annapurna Yojana**: free grain for poor **senior citizens** not covered by the old age pension.\n" +
        "- **National Food Security Act 2013** (अन्न सुरक्षा): treats the **eldest woman** as head of household for ration cards, a step for **women's empowerment**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Beneficiaries of Annapurna Yojana", "Senior citizens outside the old age pension"], pyqExampleId: "6b8a6abb-f20e-495c-98a7-4ae3a0a5ad42" },
          { cells: ["Two main categories of social security", "Social insurance and social assistance"], pyqExampleId: "8e4c3999-a728-4162-aa83-d0e7a54168ca" },
          { cells: ["Social security programmes among three", "All three"], pyqExampleId: "72c3f4d0-cc60-43b3-83c7-f65fbaff151c" },
          { cells: ["Workers covered by PM Shram Yogi Maan-dhan", "Construction, audio-visual and mid-day-meal workers"], pyqExampleId: "c6b06946-f53a-4c91-a8b2-2780b42da549" },
          { cells: ["NFSA 2013: women's empowerment; State Food Commission", "Only the first"], pyqExampleId: "28e5272d-6912-4886-8f63-d2af6afb6d55" },
        ],
      },
      pyqExampleId: "8e4c3999-a728-4162-aa83-d0e7a54168ca",
      selfCheckExample: {
        prompt: "Who gets free grain under the Annapurna Yojana?",
        steps: ["It is for the elderly poor.", "It covers those left out of another scheme."],
        answer: "Poor senior citizens not covered by the National Old Age Pension Scheme.",
      },
      practiceSet: [{ prompt: "Name the two main categories of social security.", answer: "Social insurance and social assistance" }],
      traps: [
        {
          title: "Not welfare or inclusion",
          body: "The two categories are **insurance** and **assistance**; 'welfare' and 'inclusion' are decoys.",
        },
        {
          title: "Seniors, not soldiers",
          body: "Annapurna is for elderly poor people, not retired soldiers or school girls.",
        },
      ],
    },
  ],
};
