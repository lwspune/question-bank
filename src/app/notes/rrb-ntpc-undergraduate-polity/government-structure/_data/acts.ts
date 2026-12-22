import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PGS_ACTS_NOTE: SubtopicNote = {
  subtopicName: "Statutory Bodies and Post-Independence Legislation",
  title: "Statutory Bodies and Post-Independence Legislation",
  oneLineDefinition:
    "The bodies and courts that Parliament made by ordinary law rather than by the Constitution: administrative tribunals, Gram Nyayalayas, Family Courts and Lok Adalats, plus the Right to Information Act and a few other Acts RRB asks by year.",
  whyItMatters:
    "Nineteen questions in the bank, from 16 different shifts, and this is the hardest page of the chapter: 17 of the 19 are MODERATE. Almost every one wants a year (of an Act, a tribunal or the first Lok Adalat) or the authority named in an Act, so the tables below are worth reading twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupgsac-tribunals",
      name: "Tribunals and special courts",
      intuition:
        "Ordinary courts are slow, so Parliament has set up special forums for particular kinds of dispute: tribunals for government servants' service cases, village courts for small local matters and family courts for marriage and custody. RRB asks the Article, the Act and its year, and who appoints the judges.",
      definition:
        "The facts:\n" +
        "- **Art 323A** (added by the **42nd Amendment, 1976**): **Parliament alone** may set up **administrative tribunals** for the service matters of public servants. **Art 323B**: tribunals for other matters (tax, land reform and so on), by **Parliament or a State legislature**.\n" +
        "- **Central Administrative Tribunal (CAT)**: set up on **1 November 1985** under the **Administrative Tribunals Act, 1985**. Its Principal Bench is in **New Delhi**; as of September 2025 it had **19** benches.\n" +
        "- **Gram Nyayalayas Act, 2008**: village courts for quick justice, in force from **2 October 2009**.\n" +
        "- **Family Courts Act, 1984**: the **State Government**, with the **concurrence of the High Court**, appoints Family Court judges.",
      table: {
        columns: ["Body or law", "Year or source", "Key fact"],
        rows: [
          { cells: ["Administrative tribunals", "Article 323A", "Set up by Parliament only"], pyqExampleId: "11592713-b483-4877-b126-3fda7939ac4f" },
          { cells: ["Central Administrative Tribunal", "1985", "Administrative Tribunals Act, 1985"], pyqExampleId: "bf44fd24-50ee-4d36-8e4f-ce9c7554eeaf" },
          { cells: ["CAT benches", "As of September 2025", "19, Principal Bench at New Delhi"], pyqExampleId: "cfad9ea0-b1e2-4f69-8335-e3ef74048e07" },
          { cells: ["Gram Nyayalayas Act", "2008", "In force from 2 October 2009"], pyqExampleId: "d0524c92-23e7-4987-aff4-2b795978fd8b" },
          { cells: ["Family Courts Act", "1984", "Judges appointed by the State Government"], pyqExampleId: "8cb34141-b27d-4e3f-932c-107ac11d06b6" },
        ],
      },
      pyqExampleId: "f7442e1c-20bd-46b9-8042-ca56dfd35ba1",
      selfCheckExample: {
        prompt: "A State wants its own tribunal for land-reform disputes. Can its legislature set one up, and under which Article?",
        steps: [
          "Tribunals for service matters (Article 323A) can be set up only by Parliament.",
          "Land reform is one of the 'other matters' of Article 323B, where a State legislature may also act.",
        ],
        answer: "Yes, under Article 323B.",
      },
      practiceSet: [
        { prompt: "Which amendment added Article 323A on administrative tribunals?", answer: "The 42nd Amendment, 1976" },
        { prompt: "Where is the Principal Bench of the Central Administrative Tribunal?", answer: "New Delhi" },
        { prompt: "From which date did the Gram Nyayalayas Act come into force?", answer: "2 October 2009" },
        { prompt: "In which year was the Family Courts Act passed?", answer: "1984" },
        { prompt: "Who can set up tribunals for matters other than service cases under Article 323B?", answer: "Parliament or a State legislature" },
      ],
      traps: [
        {
          title: "323A is Parliament alone",
          body: "Service-matter tribunals under **Article 323A** are made **only by Parliament**. It is **Article 323B** that lets State legislatures set up tribunals too.",
        },
        {
          title: "Family Court judges are not appointed by the President or the Governor",
          body: "Under the Family Courts Act, 1984, the **State Government** appoints them, with the **High Court's concurrence**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsac-lokadalat",
      name: "Lok Adalats",
      intuition:
        "A Lok Adalat, a people's court, settles a dispute by getting both sides to agree, without the long rules of an ordinary trial. Because the parties agree, its award is final, and the law treats it like a civil court's decree.",
      definition:
        "The facts:\n" +
        "- The **first Lok Adalat** was held in **1982** at **Una**, in **Junagadh district, Gujarat**.\n" +
        "- The **Legal Services Authorities Act, 1987** gave Lok Adalats **statutory status**; it came into force in **1995**. Under its **Section 19**, the State and District Authorities and the legal services committees of the Supreme Court, High Courts and taluks may organise them.\n" +
        "- Procedure is **informal, flexible and less technical**; the strict rules of the civil procedure code and evidence law do not apply. A lawyer is **not required**, and no court fee is charged.\n" +
        "- Disputes are settled by **conciliation and compromise**, not by arbitration.\n" +
        "- An award is **deemed a decree of a civil court**: **final and binding**, with **no appeal**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["First Lok Adalat", "1982, Una, Junagadh district, Gujarat"], pyqExampleId: "dcacee6c-9e5b-4d0d-99b7-bd9290343cf0" },
          { cells: ["Law that governs it", "Legal Services Authorities Act, 1987"], pyqExampleId: "c039bc16-4ae6-4a4d-af75-68a3bd3c15a2" },
          { cells: ["Procedure", "Informal and flexible; no lawyer needed"], pyqExampleId: "2e495492-9df5-445e-be78-606ee62b0453" },
          { cells: ["Method", "Conciliation and compromise"] },
          { cells: ["Award", "Deemed a civil court decree; final, no appeal"] },
        ],
      },
      pyqExampleId: "e5b33eb0-d731-408d-b627-e072584228a5",
      selfCheckExample: {
        prompt: "Two neighbours settle a boundary quarrel before a Lok Adalat. A month later one of them wants to appeal against the award. Can he?",
        steps: [
          "A Lok Adalat award is deemed a decree of a civil court.",
          "It is final and binding on both parties, and no appeal lies against it.",
        ],
        answer: "No. The award is final and cannot be appealed.",
      },
      practiceSet: [
        { prompt: "In which State was the first Lok Adalat held?", answer: "Gujarat (at Una, Junagadh district)" },
        { prompt: "Which Act gave Lok Adalats statutory status?", answer: "The Legal Services Authorities Act, 1987" },
        { prompt: "In which year did the Legal Services Authorities Act come into force?", answer: "1995" },
        { prompt: "Is a lawyer compulsory for a case before a Lok Adalat?", answer: "No" },
      ],
      traps: [
        {
          title: "The Act is of 1987; the first Lok Adalat was in 1982",
          body: "The **first** Lok Adalat was held in **1982**. The **Legal Services Authorities Act** is of **1987** and came into force in **1995**.",
        },
        {
          title: "Compromise, not arbitration",
          body: "A Lok Adalat settles by **conciliation and compromise**. It does not arbitrate, and its award **is** binding.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsac-rti",
      name: "Right to Information",
      intuition:
        "The Right to Information Act lets any citizen ask a government office for its records, and the office must reply in a fixed time. States tried their own versions first; the central Act followed in 2005. RRB asks the firsts, the fee and the appeal ladder.",
      definition:
        "The facts:\n" +
        "- **Tamil Nadu** was the first State to pass its own RTI Act, in **1997**. Goa passed one the same year.\n" +
        "- The **Right to Information Act, 2005** covered the whole of India **except Jammu and Kashmir**, which had its own law. After the 2019 reorganisation the central Act applies there too.\n" +
        "- Under the **RTI Rules, 2012** the application fee is **₹10**, and a person **below the poverty line pays nothing**.\n" +
        "- A Public Information Officer must reply within **30 days**, or **48 hours** when a person's life or liberty is at stake.\n" +
        "- Appeals: the **first appeal** goes to an officer senior to the PIO; the **second and final appeal** goes to the **Central Information Commission** (or the State Information Commission for a State body).\n" +
        "- RTI makes public bodies, including consumer forums, more transparent and accountable.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["First State RTI Act", "Tamil Nadu, 1997"], pyqExampleId: "1fcdba0d-0440-46eb-bf72-51e4f8eeb74b" },
          { cells: ["Left out of the 2005 Act", "Jammu and Kashmir"], pyqExampleId: "3e77ff67-5559-41c7-8492-a9d9b69d2d77" },
          { cells: ["Application fee", "₹10; nothing for a BPL applicant"], pyqExampleId: "66d84ddc-90d9-49b6-905f-5467ea7e049c" },
          { cells: ["Time to reply", "30 days; 48 hours for life or liberty"] },
          { cells: ["Final appeal", "Central or State Information Commission"] },
        ],
      },
      pyqExampleId: "90b4eca5-d35b-4cad-9bfc-9b6fc5175f93",
      selfCheckExample: {
        prompt: "A farmer holding a BPL card files an RTI application with a central ministry and gets no reply in 30 days. What fee did he pay, and where does his first appeal go?",
        steps: [
          "Under the RTI Rules, 2012 a below-poverty-line applicant pays no fee.",
          "The first appeal goes to an officer senior to the Public Information Officer in the same office.",
          "Only the second appeal goes to the Central Information Commission.",
        ],
        answer: "No fee; the first appeal goes to the officer senior to the PIO.",
      },
      practiceSet: [
        { prompt: "Which State was the first to pass its own Right to Information Act?", answer: "Tamil Nadu, in 1997" },
        { prompt: "What is the application fee for an RTI request under the RTI Rules, 2012?", answer: "₹10" },
        { prompt: "Within how many days must a Public Information Officer reply to an RTI request?", answer: "30 days" },
        { prompt: "In which year was the central Right to Information Act passed?", answer: "2005" },
      ],
      traps: [
        {
          title: "The final RTI appeal is not to a court",
          body: "The **second and final** appeal is to the **Central (or State) Information Commission**, not to the High Court, the Supreme Court or the Lokpal.",
        },
        {
          title: "Tamil Nadu first, not Rajasthan",
          body: "Rajasthan's people's movement is famous for RTI, but the **first State law** was **Tamil Nadu's, in 1997**. Rajasthan and Karnataka passed theirs in 2000.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsac-other",
      name: "Other Acts and a ministry",
      intuition:
        "These questions name a law, or a public service, and ask for its year, its new name or the ministry behind it. Options usually differ by one or two years, so the exact year is the whole answer.",
      definition:
        "The facts:\n" +
        "- **Untouchability (Offences) Act, 1955**: amended in **1976** and renamed the **Protection of Civil Rights Act, 1955**. It enforces Article 17, which abolishes untouchability.\n" +
        "- **Maintenance and Welfare of Parents and Senior Citizens Act, 2007**: its Maintenance Tribunals can order a child to maintain a parent, and the Supreme Court has held they may also order a child who fails to do so out of the senior citizen's property.\n" +
        "- **Energy Conservation Act, 2001**: aims to cut the **energy intensity** of the economy and set up the **Bureau of Energy Efficiency**.\n" +
        "- **Metro rail** is urban transport. It is built jointly by the State governments and the Union **Ministry of Urban Development**, renamed the **Ministry of Housing and Urban Affairs** in 2017, not by the Ministry of Railways.",
      table: {
        columns: ["Act or service", "Year", "Remember"],
        rows: [
          { cells: ["Protection of Civil Rights Act", "1955, renamed in 1976", "Was the Untouchability (Offences) Act"] },
          { cells: ["Senior Citizens Act", "2007", "Maintenance Tribunals; eviction of a neglectful child"], pyqExampleId: "7d146371-e426-44c2-9bda-9486a91251e9" },
          { cells: ["Energy Conservation Act", "2001", "Lower energy intensity; Bureau of Energy Efficiency"], pyqExampleId: "aba20134-ead3-43eb-a39e-01f9e0b66535" },
          { cells: ["Metro rail", "Since 2017 under MoHUA", "Ministry of Urban Development, with the States"], pyqExampleId: "458c4acf-3b9a-44b0-b3f9-351d50597bf2" },
        ],
      },
      pyqExampleId: "2557893f-ff14-46a4-9761-8282396c26ad",
      selfCheckExample: {
        prompt: "A son takes over his widowed mother's house and stops supporting her. Under which Act can a tribunal order him to leave, and in which year was it passed?",
        steps: [
          "Maintenance of parents and senior citizens is the subject of a 2007 Act.",
          "Its Maintenance Tribunals can order maintenance and, as the Supreme Court has held, the eviction of a child who neglects the parent.",
        ],
        answer: "The Maintenance and Welfare of Parents and Senior Citizens Act, 2007.",
      },
      practiceSet: [
        { prompt: "What does the Energy Conservation Act, 2001 aim to reduce in the Indian economy?", answer: "Its energy intensity" },
        { prompt: "Which body was set up under the Energy Conservation Act, 2001?", answer: "The Bureau of Energy Efficiency" },
        { prompt: "Which Union ministry works with the States to build metro rail?", answer: "The Ministry of Urban Development, now the Ministry of Housing and Urban Affairs" },
        { prompt: "Which Article of the Constitution abolishes untouchability?", answer: "Article 17" },
      ],
      traps: [
        {
          title: "The renamed Act keeps its 1955 year",
          body: "After the 1976 change the law is called the **Protection of Civil Rights Act, 1955**. The year in its name stays **1955**.",
        },
        {
          title: "Metro rail is not under the Ministry of Railways",
          body: "Indian Railways belongs to the Ministry of Railways, but **metro** projects come under the Union ministry for **urban** affairs, working with the States.",
        },
      ],
    },
  ],
};
