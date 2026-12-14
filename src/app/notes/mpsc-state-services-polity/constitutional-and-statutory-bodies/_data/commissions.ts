import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CB_COMMISSIONS_NOTE: SubtopicNote = {
  subtopicName: "Election, Audit and Public Service Commissions",
  title: "Election, Audit and Public Service Commissions",
  oneLineDefinition:
    "The Election Commission and Articles 324 to 329, the Comptroller and Auditor General under Article 148, and the Union and State Public Service Commissions and administrative tribunals.",
  whyItMatters:
    "Eleven questions in the bank: four on the Comptroller and Auditor General, four on the service commissions and tribunals, three on elections.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscscbco-election",
      name: "Election Commission",
      intuition: "The Election Commission (निवडणूक आयोग) runs elections under Part XV; only its chief has a judge's protection from removal.",
      definition:
        "- **Articles 324 to 329** (Part XV) provide for the electoral system: the Commission, the electoral rolls and elections.\n" +
        "- The **Chief Election Commissioner** is removed only as a **Supreme Court judge** is; the other Election Commissioners are removed on the **CEC's recommendation**.\n" +
        "- The CEC is **first among equals**; when the commissioners differ, the **majority** decides.\n" +
        "- The Commission recognises **state parties** under its own rules; in 2016 MPSC's answer was that **Rajasthan** had none.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Articles providing for the electoral system", "324 to 329"], pyqExampleId: "0924d249-1480-401e-bd59-ea77d8b1b372" },
          { cells: ["False statement about the Election Commission (2019 key)", "The CEC holds the status of a Supreme Court judge"], pyqExampleId: "ecd57d38-8f21-4850-91f5-d636e8b1a324" },
          { cells: ["State with no recognised regional party (2016)", "Rajasthan"], pyqExampleId: "e532b1d7-0223-4f79-a2d8-03742115a8a3" },
        ],
      },
      pyqExampleId: "0924d249-1480-401e-bd59-ea77d8b1b372",
      selfCheckExample: {
        prompt: "How is a difference of opinion among the Election Commissioners settled?",
        steps: ["The CEC is first among equals.", "No one member can overrule the others."],
        answer: "By majority.",
      },
      practiceSet: [{ prompt: "Which Part of the Constitution covers elections?", answer: "Part XV" }],
      traps: [
        {
          title: "Only the chief is protected",
          body: "Security of tenure like a judge's belongs to the **CEC** alone; the other commissioners can be removed on his recommendation.",
        },
        {
          title: "324, not 124",
          body: "Articles **124 to 128** are the Supreme Court; elections are **324 to 329**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscscbco-cag",
      name: "Comptroller and Auditor General",
      intuition: "The CAG (नियंत्रक व महालेखापरीक्षक) is appointed by the President but removed only as a Supreme Court judge is.",
      definition:
        "- **Article 148**. Appointed by the **President**; takes the oath **before the President**.\n" +
        "- Holds office for **six years or until 65**, not at the President's pleasure; removed only in the manner of a **Supreme Court judge**.\n" +
        "- Salary and service conditions are set by **Parliament**; the salary equals a **Supreme Court judge's**.\n" +
        "- The CAG is the **friend, philosopher and guide** of Parliament's **Public Accounts Committee**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article providing for the CAG", "Article 148"], pyqExampleId: "7ed9ca9b-c061-4222-935b-9d9301122f88" },
          { cells: ["Article establishing the independent office of the CAG", "Article 148"], pyqExampleId: "7c831d48-1425-4902-959b-72da6e25d6c6" },
          { cells: ["President appoints; Parliament sets pay; PM removes; guide of the PAC", "All but the third"], pyqExampleId: "aa55a0f1-4f4d-43f7-95bd-f841182826a2" },
          { cells: ["President's pleasure; judge's salary; oath before the CJI; removal after SC enquiry", "Only the salary"], pyqExampleId: "2a32a128-58e1-4c5b-873d-0b21a99f87f4" },
        ],
      },
      pyqExampleId: "2a32a128-58e1-4c5b-873d-0b21a99f87f4",
      selfCheckExample: {
        prompt: "Before whom does the CAG take the oath of office?",
        steps: ["The CAG is appointed by warrant of one person.", "The oath is taken before the same person."],
        answer: "The President.",
      },
      practiceSet: [{ prompt: "Whose 'friend, philosopher and guide' is the CAG?", answer: "The Public Accounts Committee" }],
      traps: [
        {
          title: "Oath before the President",
          body: "Judges and the CAG differ here: the CAG swears before the **President**, not the Chief Justice.",
        },
        {
          title: "Enquiry is for the PSC",
          body: "Removal by the President after a **Supreme Court enquiry** is the rule for **Public Service Commission** members, not the CAG.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscscbco-service",
      name: "Public Service Commissions and tribunals",
      intuition: "The Governor appoints a State Public Service Commission (लोकसेवा आयोग), but only the President can remove its members.",
      definition:
        "- **UPSC** Chairman and members: **six years or until 65**, whichever is earlier. State commission members serve until **62**.\n" +
        "- **Article 317**: the Chairman or a member of a UPSC or **State** PSC is removed by the **President**, for misbehaviour, after the **Supreme Court** inquires and reports.\n" +
        "- **State Administrative Tribunal** (Administrative Tribunals Act, 1985): its Chairman and members are appointed by the **President**, after consulting the **Governor**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Removes the Chairman of a State Public Service Commission", "The President, on the Supreme Court's report"], pyqExampleId: "0f1812ea-82e8-4f9a-b7af-8bbe034f3faf" },
          { cells: ["Term of the UPSC Chairman", "Six years or 65, whichever is earlier"], pyqExampleId: "afcd5ec2-5bd0-4ebc-b349-6724d2e15362" },
          { cells: ["Appoints the Chairman of a State Administrative Tribunal", "The President"], pyqExampleId: "0e54ce09-5bfb-4e24-a59d-204819fa44f4" },
        ],
      },
      pyqExampleId: "0f1812ea-82e8-4f9a-b7af-8bbe034f3faf",
      selfCheckExample: {
        prompt: "Which court inquires before a State PSC member is removed for misbehaviour?",
        steps: ["The removing authority is the President.", "The inquiry is held by the highest court."],
        answer: "The Supreme Court.",
      },
      practiceSet: [{ prompt: "Who appoints a State Public Service Commission's Chairman?", answer: "The Governor" }],
      traps: [
        {
          title: "Appoints but cannot remove",
          body: "The **Governor** appoints State PSC members; only the **President** removes them.",
        },
        {
          title: "Governor is consulted",
          body: "For a State Administrative Tribunal the Governor is **consulted**; the **President** appoints.",
        },
      ],
    },
  ],
};
