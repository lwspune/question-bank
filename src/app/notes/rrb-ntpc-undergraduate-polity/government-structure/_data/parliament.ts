import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PGS_PARLIAMENT_NOTE: SubtopicNote = {
  subtopicName: "Parliament",
  title: "Parliament",
  oneLineDefinition:
    "The Articles that run Parliament's sittings (summoning, quorum, joint sitting), the presiding officers and seats of the two Houses, and the committees that do Parliament's detailed work.",
  whyItMatters:
    "Twelve questions in the bank, from 11 different shifts: six EASY, five MODERATE and one HARD. Three ask for an Article number, four ask who does what in the Houses, and five are about parliamentary committees, a topic RRB asks far more often than most books suggest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupgspa-articles",
      name: "Articles that run the sittings",
      intuition:
        "Parliament cannot meet on its own: the President calls it, ends its session and can dissolve the Lok Sabha. When the two Houses disagree on a Bill, he calls them to sit together. A handful of Articles cover all of this, and RRB asks them by number.",
      definition:
        "The Articles to know:\n" +
        "- **Art 79**: Parliament is the **President and the two Houses**, the Rajya Sabha and the Lok Sabha.\n" +
        "- **Art 85**: the President **summons** each House, **prorogues** it, and can **dissolve** the Lok Sabha. Six months may not pass between two sessions.\n" +
        "- **Art 100**: voting in the Houses. Its clause (3) fixes the **quorum at one-tenth** of the total members of a House.\n" +
        "- **Art 108**: a **joint sitting** to break a deadlock on a Bill. The **President summons** it and the **Speaker of the Lok Sabha presides**.\n" +
        "- **Art 110**: defines a **Money Bill**. There is no joint sitting on a Money Bill or a Constitution Amendment Bill.",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["79", "Parliament: the President and the two Houses"] },
          { cells: ["85", "Summoning, prorogation and dissolution"] },
          { cells: ["100", "Voting and quorum of one-tenth"], pyqExampleId: "efd61eb9-b9d4-49e3-8e44-707e2b560251" },
          { cells: ["108", "Joint sitting of both Houses"], pyqExampleId: "b1d34b63-2253-425e-bc34-cde27345a253" },
          { cells: ["110", "Definition of a Money Bill"] },
        ],
      },
      pyqExampleId: "f499396b-95c1-4857-8cc5-65b511c667a7",
      selfCheckExample: {
        prompt: "The Rajya Sabha has 245 members. What is the smallest number that must be present for a sitting to go ahead?",
        steps: [
          "Article 100(3) sets the quorum at one-tenth of the total number of members of the House.",
          "One-tenth of 245 is 24.5.",
          "A count of 24 falls short of one-tenth, so at least 25 members must be present.",
        ],
        answer: "25 members.",
      },
      practiceSet: [
        { prompt: "Who presides over a joint sitting of the two Houses of Parliament?", answer: "The Speaker of the Lok Sabha" },
        { prompt: "Under which Article is a joint sitting of Parliament held?", answer: "Article 108" },
        { prompt: "Which Article says Parliament consists of the President and two Houses?", answer: "Article 79" },
        { prompt: "Can a joint sitting be called on a Money Bill?", answer: "No" },
      ],
      traps: [
        {
          title: "The President summons a joint sitting; the Speaker chairs it",
          body: "A question on who **calls** the joint sitting wants the **President**. A question on who **presides** over it wants the **Speaker of the Lok Sabha**.",
        },
        {
          title: "Article 85 is sessions, Article 108 is the joint sitting",
          body: "Summoning, proroguing and dissolving are all **Article 85**. **Article 108** is only the joint sitting on a deadlocked Bill.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgspa-houses",
      name: "Seats and presiding officers",
      intuition:
        "Each new Lok Sabha starts with no Speaker, so someone must run the first sitting. Each new State changes how many Rajya Sabha seats the States get. RRB picks these practical details of how the Houses are filled and run.",
      definition:
        "The facts:\n" +
        "- **Pro tem Speaker**: a senior member the **President appoints** and **swears in**. He then swears in the new members and runs the House until the Speaker is elected.\n" +
        "- **Speaker**: elected by the members of the Lok Sabha from among themselves (Art 93).\n" +
        "- **Rajya Sabha seats**: allotted to the States and Union Territories in the **Fourth Schedule**. The number has changed since 1952 because States were **reorganised and new States formed**. The Constitution allows at most **250** members: 238 elected and 12 nominated by the President.\n" +
        "- **Parliament** is the highest forum in India for debate on national policy and public issues.\n" +
        "- The **Parliament Digital Library** holds digitised debates going back to **1854**, starting with the Legislative Council of the British period.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Pro tem Speaker", "Appointed and sworn in by the President"] },
          { cells: ["Speaker of the Lok Sabha", "Elected by the members of the Lok Sabha"] },
          { cells: ["Rajya Sabha seats", "Fourth Schedule; changed with new States"], pyqExampleId: "0f366891-c838-4cec-8c0a-0075d9b48638" },
          { cells: ["Rajya Sabha size", "At most 250: 238 elected, 12 nominated"] },
          { cells: ["Parliament Digital Library", "Debates from 1854 onward"], pyqExampleId: "724c15b8-e6f8-4e8a-a56b-16548b5a904d" },
        ],
      },
      pyqExampleId: "0edae12b-cb81-41b6-b426-efdf39fbbff9",
      selfCheckExample: {
        prompt: "The Rajya Sabha is filled to the largest size the Constitution allows. How many of its members are elected, how many are nominated, and who nominates them?",
        steps: [
          "The Constitution allows the Rajya Sabha at most 250 members.",
          "Of these, 12 are nominated by the President, so 250 − 12 = 238 are elected.",
        ],
        answer: "238 elected and 12 nominated by the President.",
      },
      practiceSet: [
        { prompt: "Which Schedule of the Constitution allots Rajya Sabha seats to the States?", answer: "The Fourth Schedule" },
        { prompt: "Which Article says the Lok Sabha chooses its Speaker from among its members?", answer: "Article 93" },
        { prompt: "Who elects the Speaker of the Lok Sabha?", answer: "The members of the Lok Sabha" },
        { prompt: "From which year do the debates in the Parliament Digital Library begin?", answer: "1854" },
      ],
      traps: [
        {
          title: "The pro tem Speaker is not sworn in by the Chief Justice",
          body: "The Chief Justice swears in the **President**. The **pro tem Speaker** takes his oath before the **President**.",
        },
        {
          title: "Seats changed because States changed",
          body: "Rajya Sabha seat numbers moved because of **reorganisation and the creation of new States**, written into the Fourth Schedule, not because of court rulings.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgspa-committees",
      name: "Parliamentary committees",
      intuition:
        "Parliament has too little time to read every Bill and every budget line on the floor of the House. So small groups of MPs do the detailed reading and report back. RRB asks what a committee is, how many standing committees there are, and what each named committee checks.",
      definition:
        "A **parliamentary committee** is a panel of **MPs**, elected by the House or nominated by the Speaker or the Chairman, that works under the House and reports to it. Its main purpose is to **examine Bills, budgets and policies in detail**. The ones to know:\n" +
        "- **Departmentally Related Standing Committees**: **24** in all, **16** under the Lok Sabha and **8** under the Rajya Sabha. The system began in **1993** with 17 committees and grew to 24 in **2004**.\n" +
        "- **Committee on Government Assurances**: checks the **promises and undertakings** that ministers give on the floor of the House.\n" +
        "- **Public Accounts Committee**: examines the government's spending, using the CAG's audit reports. **Estimates Committee**: suggests economies in the estimates; all its members are from the Lok Sabha.\n" +
        "- **Committee on Public Undertakings**: examines public sector enterprises.\n" +
        "- **Railway Convention Committee**: set up by a Lok Sabha resolution. The **Speaker** nominates its Lok Sabha members and its chairman; the Rajya Sabha Chairman nominates the Rajya Sabha members.",
      table: {
        columns: ["Committee", "What it checks"],
        rows: [
          { cells: ["Departmentally Related Standing Committees", "Ministries' Bills and budgets; 24 in all"] },
          { cells: ["Committee on Government Assurances", "Promises made by ministers in the House"], pyqExampleId: "40e0fcd6-3db8-443c-ad0d-90f03467ea79" },
          { cells: ["Public Accounts Committee", "Government spending, from CAG reports"] },
          { cells: ["Estimates Committee", "Economies in the estimates; Lok Sabha members only"] },
          { cells: ["Committee on Public Undertakings", "Public sector enterprises"] },
        ],
      },
      pyqExampleId: "da991938-cda2-41e8-af67-5e4ad37d2da5",
      selfCheckExample: {
        prompt: "A minister tells the Lok Sabha that a bridge will be finished by March. Which committee will later check whether this promise was kept?",
        steps: [
          "A promise made by a minister on the floor of the House is an assurance.",
          "The committee that tracks assurances is the Committee on Government Assurances.",
        ],
        answer: "The Committee on Government Assurances.",
      },
      practiceSet: [
        { prompt: "Which parliamentary committee examines public sector enterprises?", answer: "The Committee on Public Undertakings" },
        { prompt: "In which year did the system of Departmentally Related Standing Committees begin?", answer: "1993" },
        { prompt: "Which committee examines government spending using the CAG's audit reports?", answer: "The Public Accounts Committee" },
        { prompt: "Which parliamentary committee has members from the Lok Sabha only?", answer: "The Estimates Committee" },
        { prompt: "Who are the members of a parliamentary committee?", answer: "Members of Parliament" },
      ],
      traps: [
        {
          title: "24 standing committees, split 16 and 8",
          body: "There are **24** Departmentally Related Standing Committees. The split is **16 under the Lok Sabha and 8 under the Rajya Sabha**, not 12 each.",
        },
        {
          title: "Spending is the Public Accounts Committee's job",
          body: "The **Committee on Government Assurances** tracks ministers' **promises**. Checking **spending** belongs to the Public Accounts and Estimates Committees.",
        },
      ],
    },
  ],
};
