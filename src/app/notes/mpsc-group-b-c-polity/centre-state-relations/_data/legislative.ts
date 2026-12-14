import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_CS_LEGISLATIVE_NOTE: SubtopicNote = {
  subtopicName: "Legislative and Administrative Relations",
  title: "Legislative and Administrative Relations",
  oneLineDefinition:
    "When Parliament may make laws on state subjects, the administrative articles 256 to 260, the federal features of the Constitution and the Governor's special responsibilities in some states.",
  whyItMatters:
    "Seven questions in the bank, three of them matching articles with what they say. Articles 248 to 252 and 256 to 260 are the two runs to learn.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgcsle-laws",
      name: "Who makes which law",
      intuition: "The State List belongs to the states, but five articles let Parliament step in.",
      definition:
        "- **Article 248**: **residuary** powers, anything in no list, go to **Parliament**.\n" +
        "- **Article 249**: Parliament legislates on a State List subject in the **national interest** if the **Rajya Sabha** resolves so by **two-thirds of members present and voting**.\n" +
        "- **Article 250**: on any State List subject while an **Emergency** is in force.\n" +
        "- **Article 252**: for two or more states **with their consent**.\n" +
        "- **Preventive detention** is in two lists: the **Union** List (security of India) and the **Concurrent** (समवर्ती) List (public order).\n" +
        "- **M. V. Pylee** called the Concurrent List a **'twilight zone'**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Articles 248, 249, 250, 252", "Residuary, national interest, Emergency, states' consent"], pyqExampleId: "d744005b-9240-4cbe-bad0-446cf1bc3928" },
          { cells: ["Resolution letting Parliament legislate on a State List subject", "Rajya Sabha, two-thirds present and voting"], pyqExampleId: "e39c32c5-1d48-48b0-96bf-54cbb635b1c9" },
          { cells: ["Lists that contain preventive detention", "Union and Concurrent"], pyqExampleId: "a2d7be43-b503-4888-94e6-9aadfc6a87e1" },
          { cells: ["Called the Concurrent List a 'twilight zone'", "Pyle (M. V. Pylee)"], pyqExampleId: "50794f2e-ab60-49a0-ae2e-9c6467685d9a" },
        ],
      },
      pyqExampleId: "e39c32c5-1d48-48b0-96bf-54cbb635b1c9",
      selfCheckExample: {
        prompt: "Which House passes the resolution under Article 249?",
        steps: ["The article protects the states' interest.", "The House that represents the states decides."],
        answer: "The Rajya Sabha.",
      },
      practiceSet: [{ prompt: "Under which article do residuary powers belong to Parliament?", answer: "Article 248" }],
      traps: [
        {
          title: "Present and voting",
          body: "Article 249 needs two-thirds of the Rajya Sabha members **present and voting**, not of its total membership.",
        },
        {
          title: "248 is residuary",
          body: "The run 248, 249, 250, 252 reads: residuary, national interest, Emergency, consent. Options shuffle it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgcsle-federal",
      name: "Administration and federal features",
      intuition: "India is a union (संघराज्य) with a strong Centre; the administrative articles say how the Centre directs the states.",
      definition:
        "- **Article 256**: obligation of the **states and the Union** (states must obey Union laws). **257**: Union **control** over states in certain cases. **258A**: states may **entrust functions to the Union**. **260**: Union jurisdiction over **territories outside India**.\n" +
        "- The word 'federation' appears nowhere in the Constitution; states cannot **secede**; the **All India Services** are a departure from strict federalism.\n" +
        "- The Governor is **appointed by the Centre**, the **Canadian** model, not the American one.\n" +
        "- Governors' special responsibilities: **Assam**, tribal areas; **Manipur**, hill areas; **Nagaland**, law and order (Article 371A); **Maharashtra**, separate **development boards** (Article 371(2)).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Articles 256, 257, 258A, 260", "Obligation, control, entrust to the Union, territories outside India"], pyqExampleId: "46b6cc69-2cc1-4456-87e6-f77d90eee362" },
          { cells: ["Not correct about Indian federalism", "Governor's appointment follows the American system"], pyqExampleId: "0e8ae0e8-9552-4a5d-ab4d-72c49931b918" },
          { cells: ["Assam, Manipur, Nagaland, Maharashtra", "Tribal areas, hill areas, law and order, development boards"], pyqExampleId: "02b7eaf8-029a-4ab0-9652-c3ab7cba80c3" },
        ],
      },
      pyqExampleId: "46b6cc69-2cc1-4456-87e6-f77d90eee362",
      selfCheckExample: {
        prompt: "Which article lets the Governor of Maharashtra set up separate development boards?",
        steps: ["Special provisions for states start at Article 371.", "Maharashtra and Gujarat share its second clause."],
        answer: "Article 371(2).",
      },
      practiceSet: [{ prompt: "Which country's model does India follow for appointing Governors?", answer: "Canada" }],
      traps: [
        {
          title: "Canadian, not American",
          body: "American state governors are **elected**. India's are appointed by the Centre, as in **Canada**.",
        },
        {
          title: "258A is states to Union",
          body: "Article 258 lets the **Union** entrust functions to states; **258A** is the reverse.",
        },
      ],
    },
  ],
};
