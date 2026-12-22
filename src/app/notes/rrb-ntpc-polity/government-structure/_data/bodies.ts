import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PGS_BODIES_NOTE: SubtopicNote = {
  subtopicName: "Constitutional and Statutory Bodies",
  title: "Constitutional and Statutory Bodies",
  oneLineDefinition:
    "How to tell a constitutional body from a statutory one, the Finance Commission, Election Commission and Public Service Commissions by Article, and the RTI Act, the Central Administrative Tribunal and the good-governance reports.",
  whyItMatters:
    "Ten questions in the bank, seven of them MODERATE. Four ask about a body the Constitution creates and six about bodies and documents that come from an Act or a commission, so the first thing to settle in each question is where the body comes from.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbpgsbo-source",
      name: "Constitutional or statutory: the source test",
      intuition:
        "Every public body owes its life to something: an Article of the Constitution, an Act of Parliament, or a government order. Ask where it was born and the label follows, without memorising a separate list for each question.",
      definition:
        "The test, in order:\n" +
        "1. Does an **Article** of the Constitution itself set the body up? Then it is **constitutional**: the Election Commission (324), the UPSC and State PSCs (315), the Finance Commission (280), the CAG (148), the National Commissions for Scheduled Castes (338) and Scheduled Tribes (338A), the National Commission for Backward Classes (338B, since the **102nd Amendment, 2018**), the GST Council (279A).\n" +
        "2. Was it set up by an **Act of Parliament**? Then it is **statutory**: the **Central Information Commission** (RTI Act, 2005), the **National Human Rights Commission** (Protection of Human Rights Act, 1993), the **Central Vigilance Commission** (CVC Act, 2003), the **Central Administrative Tribunal** (Administrative Tribunals Act, 1985), **NALSA** (Legal Services Authorities Act, 1987).\n" +
        "3. Neither: an **executive body**, made by a government resolution, such as **NITI Aayog** (2015).\n\n" +
        "Speed move: in a \"which is constitutional\" question, strike out every body whose name you link to an Act first.",
      authoredExample: {
        prompt: "Which of these is a constitutional body: the National Human Rights Commission, the Central Vigilance Commission, the National Commission for Scheduled Castes, NITI Aayog?",
        steps: [
          "The National Human Rights Commission comes from the Protection of Human Rights Act, 1993: statutory.",
          "The Central Vigilance Commission works under the CVC Act, 2003: statutory.",
          "NITI Aayog was set up by a Cabinet resolution in 2015: executive.",
          "The National Commission for Scheduled Castes is created by Article 338.",
        ],
        answer: "The National Commission for Scheduled Castes.",
      },
      pyqExampleId: "314835d5-a386-4d06-b4d8-e16d12bb5dc8",
      selfCheckExample: {
        prompt: "Is the National Commission for Backward Classes a constitutional body, and if so, since which amendment?",
        steps: [
          "The 102nd Amendment, 2018 added Article 338B for this Commission.",
          "A body named in an Article is constitutional.",
        ],
        answer: "Yes, constitutional since the 102nd Amendment, 2018.",
      },
      practiceSet: [
        { prompt: "Under which Act was the National Human Rights Commission set up?", answer: "The Protection of Human Rights Act, 1993" },
        { prompt: "Is NITI Aayog a constitutional, statutory or executive body?", answer: "Executive: it was set up by a Cabinet resolution in 2015" },
        { prompt: "Which Article provides for the GST Council?", answer: "Article 279A" },
        { prompt: "Which Article provides for the National Commission for Scheduled Tribes?", answer: "Article 338A" },
        { prompt: "Under which Act does the Central Vigilance Commission work?", answer: "The Central Vigilance Commission Act, 2003" },
      ],
      traps: [
        {
          title: "An Article that allows a body does not make it constitutional",
          body: "**Article 323A** lets Parliament create administrative tribunals, but the **Central Administrative Tribunal** itself was set up by the **Administrative Tribunals Act, 1985**. It is a **statutory** body.",
        },
        {
          title: "The Information Commission is statutory",
          body: "The **Central Information Commission** is created by the **RTI Act, 2005**, not by the Constitution. The **Election Commission** is the constitutional one (Article 324).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgsbo-constitutional",
      name: "Finance Commission, Election Commission and PSCs",
      intuition:
        "Three bodies the Constitution builds into the system: one shares tax money between the Centre and the States, one runs elections, and the Public Service Commissions pick officers. RRB asks who appoints them, how often, and how they are made up.",
      definition:
        "The bodies:\n" +
        "- **Finance Commission** (**Art 280**): constituted by the **President** every **fifth year** or earlier; a chairman and four other members. A **quasi-judicial** body. The **Finance Commission (Miscellaneous Provisions) Act, 1951** sets its members' qualifications. Its report goes to the **President**, who lays it before Parliament.\n" +
        "- **Election Commission** (**Art 324**): superintends elections to Parliament, the State legislatures and the offices of President and Vice-President. It has had a Chief Election Commissioner and two Election Commissioners since **1993**. Before a general election the President may appoint **Regional Commissioners** after **consulting the Election Commission** (Art 324(4)).\n" +
        "- **Public Service Commissions** (**Arts 315 to 323**): the **President** appoints the members of the UPSC and of a Joint State PSC; the **Governor** appoints those of a State PSC (**Art 316**). Only the **President** can remove a member of either (**Art 317**).",
      table: {
        columns: ["Body", "Article", "Key fact"],
        rows: [
          { cells: ["Finance Commission", "280", "Constituted by the President every fifth year; quasi-judicial"], pyqExampleId: "60ba08d6-a78d-4734-a68e-2a633df6d513" },
          { cells: ["Election Commission", "324", "Regional Commissioners after consulting the Commission"], pyqExampleId: "58ccb1e8-42ef-4020-b05e-38876e69e52a" },
          { cells: ["UPSC", "316", "Members appointed by the President"] },
          { cells: ["State PSC", "316", "Members appointed by the Governor"], pyqExampleId: "3221a480-e82d-45b6-bea4-e2bfafef8731" },
          { cells: ["Any PSC", "317", "Members removed only by the President"] },
        ],
      },
      pyqExampleId: "0988f013-5f4f-41f5-af26-8d2f36cad8dd",
      selfCheckExample: {
        prompt: "Who appoints the chairman and members of a Joint State Public Service Commission shared by two States?",
        steps: [
          "Article 316 gives a State PSC's appointments to the Governor.",
          "A Joint PSC serves more than one State, so its members are appointed by the President.",
        ],
        answer: "The President.",
      },
      practiceSet: [
        { prompt: "How often must the President constitute a Finance Commission?", answer: "Every fifth year, or earlier" },
        { prompt: "Who can remove a member of a State Public Service Commission?", answer: "The President" },
        { prompt: "Which Article gives the Election Commission the superintendence of elections?", answer: "Article 324" },
        { prompt: "To whom does the Finance Commission submit its report?", answer: "The President" },
        { prompt: "Since which year has the Election Commission had three members?", answer: "1993" },
      ],
      traps: [
        {
          title: "Every fifth year, not every sixth",
          body: "The **Finance Commission** is constituted **every five years** (or sooner). Six years is the tenure of the **CAG** and the **Chief Election Commissioner**, a different fact.",
        },
        {
          title: "Governor appoints, President removes",
          body: "A **State PSC** member is **appointed by the Governor** but can be **removed only by the President**. A statement giving removal to the Governor is false.",
        },
        {
          title: "The Election Commission is consulted, not the Chief Justice",
          body: "Regional Commissioners are appointed by the **President** after consulting the **Election Commission** (Article 324(4)), not the Chief Justice, the Speaker or the Prime Minister.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgsbo-statutory",
      name: "RTI Act, CAT and good governance",
      intuition:
        "Laws passed after 1950 built bodies the Constitution never named: a right to ask the government for information, a tribunal for government servants' service disputes, and a stream of reform reports on running government well.",
      definition:
        "The Right to Information Act, 2005:\n" +
        "- A public information officer must normally reply within **30 days**, and within **48 hours** when a person's **life or liberty** is at stake.\n" +
        "- \"Public authority\" covers bodies set up by or under the Constitution and **NGOs substantially financed** by the government.\n" +
        "- **Section 8(1)** lists exemptions, among them the **sovereignty and integrity of India**, **Cabinet papers** and a **breach of privilege** of a legislature. **Section 8(2)**: **public interest** can override them, so it is a reason to disclose, never an exemption.\n\n" +
        "The **Central Administrative Tribunal** (set up in **1985** under the **Administrative Tribunals Act, 1985** and Art 323A) has **original jurisdiction** over the recruitment and service matters of the Union's public servants. It does **not** cover the **defence forces**, the officers and servants of the **Supreme Court**, or the **secretarial staff of Parliament**. Its members are chosen by a committee led by a Supreme Court judge, not by the Prime Minister.\n\n" +
        "Good governance: the **Second Administrative Reforms Commission** (set up in **2005**, chaired by **Veerappa Moily**) gave its first report in **2006**, \"Right to Information: Master Key to Good Governance\". The first ARC dates from **1966**. The **Citizen's Charter** and the **Sevottam** model of service delivery are good-governance tools too.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["RTI reply time", "30 days; 48 hours for life or liberty"] },
          { cells: ["RTI Section 8(1)", "Exemptions such as sovereignty, Cabinet papers, legislative privilege"], pyqExampleId: "731990c6-c144-49b8-ace5-b585aae00a03" },
          { cells: ["Central Administrative Tribunal", "Administrative Tribunals Act, 1985; service matters of Union employees"], pyqExampleId: "5a018a81-1250-4eb3-83f5-9596c4e2383b" },
          { cells: ["Second ARC", "Chaired by Veerappa Moily; first report on RTI in 2006"] },
          { cells: ["Citizen's Charter and Sevottam", "Tools for better public service delivery"], pyqExampleId: "1b5ef46f-0f94-4b39-908d-6636e8576204" },
        ],
      },
      pyqExampleId: "731990c6-c144-49b8-ace5-b585aae00a03",
      selfCheckExample: {
        prompt: "An RTI request concerns a prisoner's life and liberty. Within what time must the information be given?",
        steps: [
          "The normal limit under the RTI Act is 30 days.",
          "Where life or liberty is involved, the Act cuts it to 48 hours.",
        ],
        answer: "Within 48 hours.",
      },
      practiceSet: [
        { prompt: "Who chaired the Second Administrative Reforms Commission?", answer: "Veerappa Moily" },
        { prompt: "In which year was the Administrative Tribunals Act passed?", answer: "1985" },
        { prompt: "Does the Central Administrative Tribunal hear service disputes of the defence forces?", answer: "No" },
        { prompt: "Within how many days must an RTI request normally be answered?", answer: "30 days" },
        { prompt: "Are NGOs substantially financed by the government covered by the RTI Act?", answer: "Yes" },
      ],
      traps: [
        {
          title: "Public interest opens files, it does not close them",
          body: "**Public interest** is not an exemption under the RTI Act. Under **Section 8(2)** it can force disclosure even of exempt information.",
        },
        {
          title: "The RTI report came from the Second ARC",
          body: "\"Right to Information: Master Key to Good Governance\" (2006) is the **Second** ARC's first report. The **First** ARC of 1966 came long before the RTI Act of 2005.",
        },
        {
          title: "Defence forces are outside the CAT",
          body: "The **Central Administrative Tribunal** does not hear the **defence forces**, **Supreme Court** staff or **Parliament's** secretarial staff.",
        },
      ],
    },
  ],
};
