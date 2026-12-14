import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_UG_PROCEDURE_NOTE: SubtopicNote = {
  subtopicName: "Parliamentary Procedure and Committees",
  title: "Parliamentary Procedure and Committees",
  oneLineDefinition:
    "Zero Hour, calling attention, no-confidence and closure motions, how bills lapse, money and financial bills, ordinances, and the committees on privileges and public undertakings.",
  whyItMatters:
    "Fourteen questions in the bank, the most on any page of this chapter: six on the House's devices, four on bills and money, three on committees.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsugpo-devices",
      name: "Devices of the House",
      intuition: "Each device is a way for members to get the government's attention; learn its rule and its limit.",
      definition:
        "- **Zero Hour** (शून्य प्रहर): an **Indian innovation**, since **1962**, the time after Question Hour before listed business; **informal**, not in the rules.\n" +
        "- **Calling attention**: since **1954**; notice in writing by **10 a.m.**; a member may give up to **two** for a sitting.\n" +
        "- **Unstarred questions** get a written answer.\n" +
        "- **No-confidence motion** (अविश्वास): Rule **198**; **no grounds** need be stated; taken up within **10 days** of leave.\n" +
        "- A **point of order** is about breach of the rules; a **privilege motion** about breach of privilege; an **adjournment motion** raises an urgent matter.\n" +
        "- **Kangaroo closure**: only key clauses debated, the rest taken as passed. **Guillotine**: all remaining clauses voted at a fixed time.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Period in which the Government generally replies to an unstarred question", "Within three months"], pyqExampleId: "3f717148-9cf0-4ff8-963d-0c532a7c63f1" },
          { cells: ["Not correct about calling attention", "Not more than one notice per sitting"], pyqExampleId: "3f3fa10e-f083-4f4d-a244-2faf66ffd768" },
          { cells: ["Zero Hour: Indian; the gap after Question Hour; since 1962; informal", "All four"], pyqExampleId: "15e4f820-d00d-4f57-85a1-da83bdb50b65" },
          { cells: ["Wrongly matched motions", "Adjournment, privilege, point of order"], pyqExampleId: "4121e1c8-7eed-44a8-a1b9-9dc8a3ad75ef" },
          { cells: ["Not correct about no-confidence", "It must set out grounds"], pyqExampleId: "dfa540bd-8fd3-4b73-b28e-2842bb340c71" },
          { cells: ["Closure where key clauses are debated and the rest skipped", "Kangaroo closure"], pyqExampleId: "b42dd0a5-20a5-4e42-a3fa-ca1526383aed" },
        ],
      },
      pyqExampleId: "dfa540bd-8fd3-4b73-b28e-2842bb340c71",
      selfCheckExample: {
        prompt: "In which year did the Zero Hour begin?",
        steps: ["It is an Indian practice, not in the rules.", "It started in the early 1960s."],
        answer: "1962.",
      },
      practiceSet: [{ prompt: "Under which Lok Sabha rule is a no-confidence motion moved?", answer: "Rule 198" }],
      traps: [
        {
          title: "No grounds needed",
          body: "A Lok Sabha **no-confidence** motion need not give reasons; a **censure** motion must.",
        },
        {
          title: "Two notices",
          body: "A member may give up to **two** calling attention notices for one sitting, not one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsugpo-bills",
      name: "Bills, money and ordinances",
      intuition: "Prorogation kills no bill; dissolution kills only what the Lok Sabha holds.",
      definition:
        "- **Prorogation** lapses no bill. On **dissolution** of the Lok Sabha a bill pending in the **Rajya Sabha** that the Lok Sabha has not passed does **not** lapse.\n" +
        "- **Article 110** defines a **money bill** (धन विधेयक); Article 111 is assent. A **117(1)** financial bill starts only in the Lok Sabha, but the Rajya Sabha **can amend or reject** it; a **117(3)** bill may start in either House.\n" +
        "- Parliament may **reduce or abolish** a tax but **cannot increase** one.\n" +
        "- An **ordinance** can be **retrospective**, can be challenged as **mala fide**, and cannot **amend the Constitution**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["RS bill lapses on LS dissolution; bills lapse on prorogation", "Neither"], pyqExampleId: "1d3d6d7a-51df-42f3-99ef-d83273006907" },
          { cells: ["Parliament can abolish, cannot increase, can reduce a tax", "c, d and e"], pyqExampleId: "a67ce0da-c81b-4461-b8d0-e74a3a8b4c7a" },
          { cells: ["Article 111 defines money bills; 117(3) only in LS; RS cannot touch 117(1)", "None correct"], pyqExampleId: "22f509aa-30e6-47de-b184-990fd6123858" },
          { cells: ["Ordinance: can be questioned as mala fide; retrospective; cannot amend the Constitution", "All three"], pyqExampleId: "a20c0947-97b9-4867-8449-e24c09a69b10" },
        ],
      },
      pyqExampleId: "22f509aa-30e6-47de-b184-990fd6123858",
      selfCheckExample: {
        prompt: "Which article defines a money bill?",
        steps: ["Article 111 is the President's assent.", "The definition comes just before it."],
        answer: "Article 110.",
      },
      practiceSet: [{ prompt: "Does prorogation make a pending bill lapse?", answer: "No" }],
      traps: [
        {
          title: "Financial is not money",
          body: "Only a **money bill** is beyond the Rajya Sabha's power to amend or reject. A 117(1) financial bill is not.",
        },
        {
          title: "The Rajya Sabha is permanent",
          body: "A bill pending in the Rajya Sabha, not yet passed by the Lok Sabha, survives a Lok Sabha dissolution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsugpo-committees",
      name: "Committees",
      intuition: "Some committees are joint, some belong to the Lok Sabha alone; size and tenure are the details asked.",
      definition:
        "- **Privileges** (विशेषाधिकार समिती): Lok Sabha Rule **222**, Rajya Sabha Rule **187**; the Speaker nominates **15** in the Lok Sabha; the Rajya Sabha's has **10**, headed by the Deputy Chairman.\n" +
        "- **Joint** committees with both Houses: **Welfare of SCs and STs**, **Empowerment of Women**, Public Undertakings. The Business Advisory, Privileges and **Estimates** committees of the Lok Sabha have Lok Sabha members only.\n" +
        "- **Public Undertakings**: set up in **1964** on the Krishna Menon Committee's idea; **15** Lok Sabha and **7** Rajya Sabha members since 1974; chairman from the Lok Sabha members; term **one year**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about the Privileges Committee", "Rajya Sabha's has 15 members"], pyqExampleId: "c1c5f00c-0ab5-41f4-b651-900e76625bd0" },
          { cells: ["Committees with members of both Houses", "SC/ST Welfare and Empowerment of Women"], pyqExampleId: "0607223b-71bc-4cb6-b343-959e8eec398e" },
          { cells: ["Incorrect about the Committee on Public Undertakings", "Nehru in 1963; two-year term"], pyqExampleId: "42667773-390c-4b1c-a0f7-b57e0045a259" },
        ],
      },
      pyqExampleId: "0607223b-71bc-4cb6-b343-959e8eec398e",
      selfCheckExample: {
        prompt: "Does the Estimates Committee have any Rajya Sabha members?",
        steps: ["It examines the estimates the Lok Sabha votes on.", "Money is the Lok Sabha's domain."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "How many Lok Sabha members sit on the Committee on Public Undertakings?", answer: "15" }],
      traps: [
        {
          title: "Estimates is Lok Sabha only",
          body: "Unlike Public Accounts and Public Undertakings, the **Estimates** Committee has no Rajya Sabha members.",
        },
        {
          title: "One-year term",
          body: "Financial committee members serve **one year**, not two.",
        },
      ],
    },
  ],
};
