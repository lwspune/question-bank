import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_UG_INTERSTATE_NOTE: SubtopicNote = {
  subtopicName: "Inter-State Bodies, Services and Territories",
  title: "Inter-State Bodies, Services and Territories",
  oneLineDefinition:
    "River water disputes and the Inter-State Council, Zonal Councils, special category status, the three lists, Delhi's status, the Cabinet Secretariat, Article 311 and the order of precedence.",
  whyItMatters:
    "Ten questions in the bank. Zonal Councils come twice, both times with the same trap: they are statutory, not constitutional.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsugin-relations",
      name: "Between the states",
      intuition: "Some forums are in the Constitution, some in ordinary laws; MPSC asks which is which.",
      definition:
        "- **Article 262**: **Parliament** may by law provide for adjudicating **inter-state river** disputes. The **Inter-State Council** (Article 263) enquires, discusses and recommends, but does **not** adjudicate river disputes.\n" +
        "- **Zonal Councils**: **statutory**, under the **States Reorganisation Act, 1956**; **five** zones; the **Union Home Minister** chairs each and joint meetings; Chief Ministers are **vice-chairmen by rotation**.\n" +
        "- **Special Category Status**: not in the Constitution; first given by the **National Development Council** in **1969** to Jammu and Kashmir, Assam and Nagaland; the Centre pays **90 per cent** of a centrally sponsored scheme against 60.\n" +
        "- Lists: transfer of non-agricultural property, **Concurrent**; wealth tax, **Union**; **entertainment tax** and state museums, **State**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect: Article 262 lets the President set up water tribunals", "Only that statement"], pyqExampleId: "30806640-2a7c-40fe-bd53-b5c172b1e887" },
          { cells: ["Not correct about Zonal Councils", "Constitutional; seven zones"], pyqExampleId: "e890ad2e-628c-4b76-82db-30aa2b815ef8" },
          { cells: ["Zonal Councils: constitutional; PM chairs; CMs rotate; Home Minister joint", "Last two"], pyqExampleId: "02022779-e22f-4ae0-8190-f564844ac255" },
          { cells: ["Outside the Inter-State Council's jurisdiction", "Adjudicating river water disputes"], pyqExampleId: "b132b082-8202-42fc-b173-d41cbeed8d94" },
          { cells: ["Special Category Status statements", "None false"], pyqExampleId: "62ed2899-3853-45c2-8d43-19c0679206fd" },
          { cells: ["Property transfer Concurrent; wealth tax Union; entertainment Concurrent; museums State", "All but entertainment"], pyqExampleId: "f8f8e784-13cd-4a11-a04e-18e724dbbdff" },
        ],
      },
      pyqExampleId: "e890ad2e-628c-4b76-82db-30aa2b815ef8",
      selfCheckExample: {
        prompt: "Who chairs the Zonal Councils?",
        steps: ["They were set up by a central Act on states.", "The minister in charge of internal affairs heads them."],
        answer: "The Union Home Minister.",
      },
      practiceSet: [{ prompt: "Under which Act were Zonal Councils set up?", answer: "The States Reorganisation Act, 1956" }],
      traps: [
        {
          title: "Statutory, not constitutional",
          body: "Zonal Councils come from a **1956 Act**. The Inter-State Council is the one in the Constitution (Article 263).",
        },
        {
          title: "Parliament, not the President",
          body: "Article 262 gives the power over river disputes to **Parliament** by law.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsugin-administration",
      name: "Administration and protocol",
      intuition: "A few Union facts asked one at a time.",
      definition:
        "- **Delhi** became the **National Capital Territory** by the **69th Amendment** (1991).\n" +
        "- The **Cabinet Secretariat** (मंत्रिमंडळ सचिवालय) works under the **Prime Minister** and is the chief **coordinating** agency; it is a **staff** agency, not a line agency.\n" +
        "- **Article 311** protects every civil servant, **temporary** ones too, from dismissal by a lower authority; not **military** personnel, not employees of **statutory corporations**, and **suspension** is outside it.\n" +
        "- In a state's order of precedence the **Governor** ranks above a former President, the Deputy Prime Minister and the Chief Justice of India.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Amendment that made Delhi the National Capital Territory", "69th"], pyqExampleId: "8b7cafc8-0b58-4a7a-815a-d3be80e712dc" },
          { cells: ["Cabinet Secretariat: 1950; under the PM; line agency; chief coordinator", "Under the PM, chief coordinator"], pyqExampleId: "4b3e8171-143f-4cf2-8804-53eb29b65532" },
          { cells: ["Not correct about Article 311", "Applies to permanent servants only"], pyqExampleId: "eaede4c0-2ebc-496e-b161-3807580f8131" },
          { cells: ["Ranks highest in a state", "Governor of the State"], pyqExampleId: "ff0e5ac1-7acf-4d68-8695-a8881b0326da" },
        ],
      },
      pyqExampleId: "eaede4c0-2ebc-496e-b161-3807580f8131",
      selfCheckExample: {
        prompt: "Is a suspended government servant protected by Article 311?",
        steps: ["Article 311 covers dismissal, removal and reduction in rank.", "Suspension is none of these."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Under whom does the Cabinet Secretariat work?", answer: "The Prime Minister" }],
      traps: [
        {
          title: "Temporary servants too",
          body: "Article 311 covers anyone holding a **civil post**, permanent or temporary.",
        },
        {
          title: "Staff, not line",
          body: "The Cabinet Secretariat advises and coordinates; it runs no programme, so it is a **staff** agency.",
        },
      ],
    },
  ],
};
