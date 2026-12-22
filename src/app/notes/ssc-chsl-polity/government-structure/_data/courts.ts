import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PGS_COURTS_NOTE: SubtopicNote = {
  subtopicName: "Courts, Commissions and New Laws",
  title: "Courts, Commissions and New Laws",
  oneLineDefinition:
    "The court Articles and the writs, the judgments and judges SSC asks about, the Election Commission and the statutory bodies, and the new laws that replaced colonial ones.",
  whyItMatters:
    "Sixteen questions in the bank, nine from the 2024 shifts and seven from the 2025 shifts. Two ask a High Court Article, four a judgment or a judge, five a commission, tribunal or office, and five a new law or Act. Both of the chapter's hard questions are here, and both are about a court.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslpgsco-articles",
      name: "Court Articles and writs",
      intuition:
        "The Supreme Court's Articles start at 124 and the High Courts' at 214. Each court has one writ Article, 32 for the Supreme Court and 226 for a High Court, and those two are the most asked of all.",
      definition:
        "The Supreme Court:\n" +
        "- **Article 124**: there shall be a Supreme Court of India. Its judges retire at **65**.\n" +
        "- **Article 32**: the right to move the Supreme Court for the enforcement of Fundamental Rights; the Court may issue **writs**.\n" +
        "- **Article 131**: **original jurisdiction** in disputes between the Centre and states, or between states.\n" +
        "- **Article 141**: the law declared by the Supreme Court binds all courts. **Article 142**: it may pass any order needed for **complete justice**.\n\n" +
        "The High Courts:\n" +
        "- **Article 214**: there shall be a **High Court for each State**. **Article 231**: Parliament may set up one common High Court for two or more states. Judges retire at **62**.\n" +
        "- **Article 226**: a High Court may issue **writs** for Fundamental Rights and **for any other purpose**, so its writ power is wider than the Supreme Court's.\n" +
        "- **Article 227**: **superintendence** over all courts and tribunals in its territory.\n\n" +
        "The five writs: **habeas corpus** (produce the person held), **mandamus** (do your public duty), **prohibition** (a higher court stops a lower one acting beyond its power), **certiorari** (a higher court quashes a lower court's order) and **quo warranto** (by what authority do you hold this office).",
      table: {
        columns: ["Article", "What it says"],
        rows: [
          { cells: ["32", "Supreme Court's writs for Fundamental Rights"] },
          { cells: ["124", "There shall be a Supreme Court"] },
          { cells: ["131", "Supreme Court's original jurisdiction"] },
          { cells: ["142", "Orders for complete justice"] },
          { cells: ["214", "A High Court for each State"], pyqExampleId: "86b9481c-b411-48f1-95e9-8bdb5436782b" },
          { cells: ["226", "High Court's power to issue writs"], pyqExampleId: "92d2be6b-3d18-473f-9d0f-3d62473c69d8" },
          { cells: ["227", "High Court's superintendence over lower courts"] },
          { cells: ["231", "One High Court for two or more states"] },
        ],
      },
      pyqExampleId: "86b9481c-b411-48f1-95e9-8bdb5436782b",
      selfCheckExample: {
        prompt: "A person is held by the police with no charge. Which writ asks for that person to be brought before the court, and which two Articles let a court issue it?",
        steps: [
          "Habeas corpus orders the person held to be produced before the court.",
          "The Supreme Court issues it under Article 32 and a High Court under Article 226.",
        ],
        answer: "Habeas corpus, under Article 32 (Supreme Court) or Article 226 (High Court).",
      },
      practiceSet: [
        { prompt: "Under which Article does the Supreme Court hear a dispute between the Centre and a state directly?", answer: "Article 131" },
        { prompt: "At what age does a High Court judge retire?", answer: "62" },
        { prompt: "Which Article lets the Supreme Court pass any order needed for complete justice?", answer: "Article 142" },
        { prompt: "Which writ asks a person by what authority they hold a public office?", answer: "Quo warranto" },
        { prompt: "Which Article lets Parliament set up one common High Court for two or more states?", answer: "Article 231" },
      ],
      traps: [
        {
          title: "Article 32 is the Supreme Court, Article 226 a High Court",
          body: "Both give writ power. **Article 32** is the **Supreme Court's**, for Fundamental Rights only; **Article 226** is a **High Court's**, for Fundamental Rights and any other legal right.",
        },
        {
          title: "Article 227 is not about writs",
          body: "**Article 227** gives a High Court **superintendence** over the courts below it. The High Court's writ Article is **226**.",
        },
        {
          title: "Retirement is 65 and 62",
          body: "A **Supreme Court** judge retires at **65** and a **High Court** judge at **62**. Swapping the two ages is a common slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpgsco-judgments",
      name: "Judgments and judges in the news",
      intuition:
        "A judgment question gives a case name or a famous line and asks which court said it, who led the bench or what was decided. Keep the court, the year and the one-line holding together.",
      definition:
        "- **Somesh Chaurasia v. State of Madhya Pradesh** (July 2021): the **Supreme Court** said India cannot have two parallel legal systems, one for the rich and powerful and one for the poor.\n" +
        "- **A.G. Perarivalan v. State of Tamil Nadu** (18 May 2022): a Supreme Court bench headed by **Justice L. Nageswara Rao** used **Article 142** to order the release of Perarivalan, a convict in the Rajiv Gandhi assassination case. It held that under **Article 161** the Governor is bound by the **aid and advice** of the state Council of Ministers.\n" +
        "- **Second National Judicial Pay Commission** (set up in **2017** on the Supreme Court's direction): it reviewed the pay of the **subordinate judiciary** and was chaired by **Justice P. V. Reddi**, a former Supreme Court judge.\n" +
        "- **Kerala High Court** (March 2025): a division bench including **Justice C. S. Sudha** asked how far the state may go in regulating violence in films and visual media.",
      table: {
        columns: ["Case or body", "Court", "Year", "Remember for"],
        rows: [
          { cells: ["Somesh Chaurasia", "Supreme Court", "2021", "No separate justice for rich and poor"], pyqExampleId: "32ef012b-16bc-44ca-872b-269d38a641c6" },
          { cells: ["A.G. Perarivalan", "Supreme Court", "2022", "Governor bound by aid and advice"], pyqExampleId: "d29d15ff-a0b1-419b-997e-805739ea3efe" },
          { cells: ["Second Judicial Pay Commission", "Set up by Supreme Court order", "2017", "Chaired by Justice P. V. Reddi"], pyqExampleId: "89f23c31-aff6-4713-971e-5a8ee44275f8" },
          { cells: ["Violence in visual media", "Kerala High Court", "2025", "Bench with Justice C. S. Sudha"], pyqExampleId: "02e5ff94-6619-4710-86f9-f5faa0471396" },
        ],
      },
      pyqExampleId: "02e5ff94-6619-4710-86f9-f5faa0471396",
      selfCheckExample: {
        prompt: "In the Perarivalan case of 2022, which Article did the Supreme Court use to free the convict, and what did it hold about the Governor?",
        steps: [
          "The bench used Article 142, its power to do complete justice.",
          "It held that under Article 161 the Governor must act on the aid and advice of the state Council of Ministers.",
        ],
        answer: "Article 142; the Governor is bound by the state ministers' aid and advice.",
      },
      practiceSet: [
        { prompt: "Whose pay and service conditions did the Second National Judicial Pay Commission review?", answer: "The subordinate judiciary's" },
        { prompt: "In which case did the Supreme Court say in 2021 that India cannot have one legal system for the rich and another for the poor?", answer: "Somesh Chaurasia v. State of Madhya Pradesh" },
        { prompt: "Which judge headed the Supreme Court bench in the A.G. Perarivalan case?", answer: "Justice L. Nageswara Rao" },
        { prompt: "In which year was the Second National Judicial Pay Commission set up?", answer: "2017" },
      ],
      traps: [
        {
          title: "The parallel-systems line is the Supreme Court's",
          body: "SSC lists High Courts as decoys. The words **India cannot have two parallel legal systems** come from the **Supreme Court**, in Somesh Chaurasia (2021).",
        },
        {
          title: "The Governor did not get a free hand",
          body: "In **Perarivalan** the Court held the Governor **bound** by the state ministers' advice under Article 161. A statement that the Governor may act alone on remission is false.",
        },
        {
          title: "Justice P. V. Reddi chaired, Justice R. Basant was a member",
          body: "Both sat on the **Second National Judicial Pay Commission**. The chair was **Justice P. V. Reddi**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpgsco-bodies",
      name: "Election Commission and statutory bodies",
      intuition:
        "First sort a body: is it in the Constitution or made by a law of Parliament? Then attach one name and one year to it. Most decoys are the right kind of answer from the wrong body.",
      definition:
        "Constitutional bodies (set up by an Article): the **Election Commission** (**Article 324**), the **Comptroller and Auditor General** (**Article 148**), the **Finance Commission** (**Article 280**) and the **UPSC** (**Article 315**).\n\n" +
        "- **Election Commission**: a Chief Election Commissioner and Election Commissioners. On **2 March 2023**, in **Anoop Baranwal v. Union of India**, the Supreme Court said they were to be appointed on the advice of a committee of the **Prime Minister**, the **Leader of the Opposition** in the Lok Sabha and the **Chief Justice of India**, until Parliament made a law. The **2023 Act** that followed put a **Union Cabinet Minister** named by the Prime Minister in place of the Chief Justice.\n" +
        "- **Gyanesh Kumar** became the **26th Chief Election Commissioner** on **19 February 2025**, after **Rajiv Kumar** retired.\n\n" +
        "Statutory bodies (set up by an Act):\n" +
        "- **National Human Rights Commission**: set up on **12 October 1993** under the Protection of Human Rights Act, 1993.\n" +
        "- **National Green Tribunal**: set up in **2010** under the National Green Tribunal Act, 2010. Its first chairperson was **Justice Lokeshwar Singh Panta**; **Justice Prakash Shrivastava** became chairperson in **August 2023**.\n\n" +
        "An office: the **Registrar General and Census Commissioner, India**, which runs the Census, is an attached office of the **Ministry of Home Affairs**.",
      table: {
        columns: ["Body or office", "Basis", "Remember for"],
        rows: [
          { cells: ["Election Commission", "Article 324", "Gyanesh Kumar CEC from February 2025"], pyqExampleId: "9d055bf8-0397-4231-a1bb-4beba63fc1a4" },
          { cells: ["Election Commissioners' appointment", "Supreme Court, March 2023", "PM, Leader of the Opposition, CJI"], pyqExampleId: "60692728-e1f7-48b2-85ea-fe9e5d7ee1e6" },
          { cells: ["National Human Rights Commission", "Act of 1993", "Set up 12 October 1993"], pyqExampleId: "a0d522c2-7ca4-40aa-9da9-4ac4c888f9aa" },
          { cells: ["National Green Tribunal", "Act of 2010", "Prakash Shrivastava chair from 2023"], pyqExampleId: "6652ee7c-8fd4-489b-91d8-808b9fef6421" },
          { cells: ["Registrar General and Census Commissioner", "Ministry of Home Affairs", "Runs the Census"], pyqExampleId: "ea5d0fc9-be38-458f-b2ad-bce3f9d41825" },
          { cells: ["Comptroller and Auditor General", "Article 148", "Audits government accounts"] },
          { cells: ["Finance Commission", "Article 280", "Shares taxes between Centre and states"] },
        ],
      },
      pyqExampleId: "9d055bf8-0397-4231-a1bb-4beba63fc1a4",
      selfCheckExample: {
        prompt: "Is the National Human Rights Commission a constitutional body or a statutory body, and which law set it up?",
        steps: [
          "No Article of the Constitution creates it, so it is not a constitutional body.",
          "It was set up under the Protection of Human Rights Act, 1993, which makes it a statutory body.",
        ],
        answer: "Statutory, under the Protection of Human Rights Act, 1993.",
      },
      practiceSet: [
        { prompt: "Which Article of the Constitution provides for the Election Commission?", answer: "Article 324" },
        { prompt: "Under the 2023 Act on Election Commissioners, who took the Chief Justice of India's place on the selection committee?", answer: "A Union Cabinet Minister named by the Prime Minister" },
        { prompt: "Under which Act was the National Green Tribunal set up?", answer: "The National Green Tribunal Act, 2010" },
        { prompt: "Who was the first chairperson of the National Green Tribunal?", answer: "Justice Lokeshwar Singh Panta" },
        { prompt: "Which Article of the Constitution provides for the Comptroller and Auditor General?", answer: "Article 148" },
      ],
      traps: [
        {
          title: "The NHRC dates from 1993",
          body: "The **National Human Rights Commission** was set up in **1993**, not 1995 or 2003. It is a **statutory** body, not a constitutional one.",
        },
        {
          title: "Read the date in an Election Commission question",
          body: "The **March 2023 judgment** put the **Chief Justice of India** on the selection committee. The **2023 Act** replaced the Chief Justice with a **Union Cabinet Minister**. The answer depends on which of the two the question names.",
        },
        {
          title: "The Census office is under Home Affairs",
          body: "The **Registrar General and Census Commissioner** works under the **Ministry of Home Affairs**, not the Ministry of Finance or Rural Development.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpgsco-laws",
      name: "New criminal laws and other Acts",
      intuition:
        "Three new criminal laws replaced three colonial ones on the same day. Pair each new name with the old law it replaced and its section count, and most questions answer themselves.",
      definition:
        "The three new criminal laws came into force on **1 July 2024**:\n" +
        "- **Bharatiya Nyaya Sanhita (BNS), 2023** replaced the **Indian Penal Code, 1860**: **358** sections.\n" +
        "- **Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023** replaced the **Code of Criminal Procedure, 1973**: **531** sections.\n" +
        "- **Bharatiya Sakshya Adhiniyam (BSA), 2023** replaced the **Indian Evidence Act, 1872**: **170** sections.\n\n" +
        "Other Acts:\n" +
        "- **Press and Registration of Periodicals Act, 2023**: repealed the **Press and Registration of Books Act, 1867**. Registration moves online under the **Press Registrar General**, and most offences are no longer crimes.\n" +
        "- **POSH Act, 2013** (Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act): a workplace with **10 or more** employees must have an **Internal Complaints Committee**. In **May 2023** the Supreme Court told governments and bodies to set these committees up and publicise them.\n" +
        "- **Waqf (Amendment) Bill, 2025**: amends the **Waqf Act, 1995** to improve the management of waqf properties. It keeps the Waqf Boards and changes their make-up.",
      table: {
        columns: ["Law", "Replaced or amended", "Remember for"],
        rows: [
          { cells: ["Bharatiya Nyaya Sanhita, 2023", "Indian Penal Code, 1860", "358 sections"] },
          { cells: ["Bharatiya Nagarik Suraksha Sanhita, 2023", "Code of Criminal Procedure, 1973", "531 sections"], pyqExampleId: "b4795b09-33b8-4ab5-8b1c-5ba93ea0c719" },
          { cells: ["Bharatiya Sakshya Adhiniyam, 2023", "Indian Evidence Act, 1872", "170 sections"], pyqExampleId: "e91feb59-c09d-4479-87a3-750cb2bf7482" },
          { cells: ["Press and Registration of Periodicals Act, 2023", "Press and Registration of Books Act, 1867", "Online registration"], pyqExampleId: "f0ec398f-d4e0-40e7-b53b-46070aca4fa1" },
          { cells: ["POSH Act, 2013", "A new law", "Sexual harassment at the workplace"], pyqExampleId: "5149bee5-08b7-4288-b767-b053dab4c527" },
          { cells: ["Waqf (Amendment) Bill, 2025", "Amends the Waqf Act, 1995", "Better management, boards kept"], pyqExampleId: "c1e9d33a-6545-49c8-9b65-fd1fe78064fd" },
        ],
      },
      pyqExampleId: "e91feb59-c09d-4479-87a3-750cb2bf7482",
      selfCheckExample: {
        prompt: "Which colonial law did the Bharatiya Nyaya Sanhita replace, and how many sections does the new law have?",
        steps: [
          "The Bharatiya Nyaya Sanhita is the new penal law, so it replaced the Indian Penal Code, 1860.",
          "It has 358 sections.",
        ],
        answer: "The Indian Penal Code, 1860; 358 sections.",
      },
      practiceSet: [
        { prompt: "On which date did the three new criminal laws come into force?", answer: "1 July 2024" },
        { prompt: "Which new law replaced the Code of Criminal Procedure, 1973?", answer: "The Bharatiya Nagarik Suraksha Sanhita, 2023" },
        { prompt: "Which officer runs the online registration of periodicals under the press law of 2023?", answer: "The Press Registrar General" },
        { prompt: "Under the POSH Act, which committee must a workplace with 10 or more employees set up?", answer: "An Internal Complaints Committee" },
        { prompt: "Which Act does the Waqf (Amendment) Bill, 2025 amend?", answer: "The Waqf Act, 1995" },
      ],
      traps: [
        {
          title: "Match each new law to its old one",
          body: "**BNS** replaced the **Indian Penal Code**, **BNSS** the **Code of Criminal Procedure** and **BSA** the **Indian Evidence Act**. There is no law called the Nyaya Danda Adhiniyam.",
        },
        {
          title: "531 sections is the BNSS",
          body: "The section counts are **358** for the BNS, **531** for the BNSS and **170** for the BSA. The procedure code is the longest of the three.",
        },
        {
          title: "The Waqf amendment keeps the boards",
          body: "The **Waqf (Amendment) Bill, 2025** changes how waqf property is managed and who sits on the boards. It does **not** abolish the Waqf Boards.",
        },
      ],
    },
  ],
};
