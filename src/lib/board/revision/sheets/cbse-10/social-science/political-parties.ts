import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science, Political Science Ch. 4 Political Parties. Checked against
 * the NCERT text; most-asked years and marks from CBSE board past papers, 2022-2026.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-10",
  subjectName: "Social Science",
  subjectRoute: "social-science",
  chapterName: "Political Parties",
  chapterSlug: "political-parties",
  source: "NCERT Democratic Politics II (CBSE Class 10), Chapter 4",
  keyPoints: [
    {
      term: "Political party",
      text: "A group of people who come together to **contest elections** and **hold power** in the government. They agree on policies and programmes to promote the collective good. Three components: **leaders, active members, followers**.",
    },
    {
      term: "Functions of parties",
      text: "Contest elections; put forward policies and programmes; make laws; form and run governments; play the role of **opposition**; shape **public opinion**; give people access to government machinery and welfare schemes.",
    },
    {
      term: "Why parties are necessary",
      text: "Without parties every candidate is independent, no one is responsible for how the country is run. Large societies need representative democracy, and parties gather views and form responsible governments. Their rise is linked to **representative democracies**.",
    },
    {
      term: "One-party system",
      text: "Only one party is allowed to control and run the government, as in **China** (Communist Party). Not democratic, because a democracy must let at least **two** parties compete.",
    },
    {
      term: "Two-party system",
      text: "Power usually changes between two main parties; others win only a few seats. Examples: **USA** and **UK**.",
    },
    {
      term: "Multi-party system and alliances",
      text: "Several parties compete and more than two can come to power, alone or in alliance. **India** has one. Parties joining to contest elections and win power form an **alliance or front** (2004: NDA, UPA, Left Front).",
    },
    {
      term: "State and national party criteria",
      text: "**State party:** at least **6 per cent** of votes in a State Assembly election and at least **2 seats**. **National party:** 6 per cent of votes in Lok Sabha or Assembly elections in **four States** and at least **4 Lok Sabha seats**.",
    },
    {
      term: "Election Commission and recognition",
      text: "Every party must **register** with the Election Commission. Large, established parties are **recognised** and get a unique election symbol and other special facilities.",
    },
    {
      term: "Six national parties (2023)",
      text: "**AAP** (2012), **BSP** (1984, Kanshi Ram), **BJP** (1980, integral humanism), **CPI-M** (1964), **INC** (1885), **National People's Party** (2013, P.A. Sangma, first from the North East).",
    },
    {
      term: "Regional (State) parties",
      text: "Most other major parties are State parties, such as SP and RJD (national-level organisation), BJD, Mizo National Front. Their rise made Parliament more diverse and **strengthened federalism** and democracy.",
    },
    {
      term: "Four challenges",
      text: "(1) **Lack of internal democracy**; (2) **dynastic succession**; (3) **money and muscle power**; (4) **no meaningful choice** between parties.",
    },
    {
      term: "Reforms already made",
      text: "**Anti-defection law** (a changing MLA or MP loses the seat); **Supreme Court** order: candidates must file an **affidavit** on property and criminal cases; **Election Commission**: organisational elections and income tax returns compulsory.",
    },
    {
      term: "Suggested reforms",
      text: "A law on internal affairs of parties; at least **one-third** of tickets to women; **state funding** of elections. Also public pressure and people joining parties. Over-regulation can be counter-productive.",
    },
  ],
  formulas: [],
  derivations: [
    {
      title: "Describe the functions of political parties",
      steps: [
        "Contest elections and select candidates.",
        "Put forward policies and programmes; group opinions into a few basic positions.",
        "Play a decisive role in making laws; form and run governments.",
        "Play the role of opposition: criticise failures and mobilise opposition.",
        "Shape public opinion, raise issues and launch movements.",
        "Give people access to government machinery and welfare schemes.",
      ],
    },
    {
      title: "Explain the challenges faced by political parties",
      steps: [
        "Lack of internal democracy: power concentrated in a few leaders; no regular elections or records.",
        "Dynastic succession: top posts controlled by one family; ordinary workers cannot rise.",
        "Money and muscle power: rich donors and criminals gain influence.",
        "Lack of meaningful choice: parties differ little; leaders shift from party to party.",
      ],
    },
    {
      title: "What efforts and suggestions can reform political parties?",
      steps: [
        "Anti-defection law to stop elected members changing parties.",
        "Candidates' affidavits on property and criminal cases (Supreme Court).",
        "Election Commission: organisational elections and income tax returns compulsory.",
        "Suggested: a law on parties' internal affairs, tickets for women, state funding.",
        "Public pressure and more participation by good people.",
      ],
    },
    {
      title: "Why are political parties necessary in a democracy?",
      steps: [
        "Without parties every candidate is independent and cannot promise major policy changes.",
        "Representatives would answer only to their area; nobody would be responsible for the country.",
        "Large, complex societies need an agency to gather views and present them to government.",
        "Parties form responsible governments and support or restrain them.",
      ],
    },
  ],
  diagrams: [],
  mostAsked: [
    {
      topic: "Functions of political parties: elections, laws, government, public opinion, good governance",
      marks: 3,
      years: [2026, 2025, 2024, 2023, 2022],
    },
    {
      topic: "Why parties are necessary: meaning, importance in democracy, link with representative democracy",
      marks: 5,
      years: [2026, 2025, 2024, 2023, 2022],
    },
    {
      topic: "Party systems: one-party, two-party, multi-party, coalitions, why India is multi-party",
      marks: 1,
      years: [2026, 2025, 2024, 2023, 2022],
    },
    {
      topic: "Challenges faced by political parties: internal democracy, dynasty, money, meaningful choice",
      marks: 3,
      years: [2026, 2025, 2024, 2023, 2022],
    },
    {
      topic: "National and State parties: recognition by the Election Commission, matching party and state",
      marks: 1,
      years: [2026, 2025, 2023, 2022],
    },
    {
      topic: "Reforming political parties: anti-defection, affidavits, Election Commission orders, suggestions",
      years: [2026, 2025, 2024, 2023, 2022],
    },
    {
      topic: "Role of the opposition party; ruling and opposition",
      years: [2026, 2025, 2022],
    },
  ],
  mistakes: [
    {
      title: "Mixing State party and national party criteria",
      body: "State party: 6 per cent votes and **2** Assembly seats in a State. National: 6 per cent in **four States** and **4** Lok Sabha seats.",
    },
    {
      title: "Calling a two-party system one where only two parties exist",
      body: "Others may exist and win some seats, but only **two** have a serious chance of forming the government.",
    },
    {
      title: "Confusing alliance with coalition",
      body: "An **alliance or front** joins to contest elections; a **coalition** is the government formed by parties coming together.",
    },
    {
      title: "Listing functions without explaining",
      body: "In a 5-mark answer, give five functions with one line on each, not only their names.",
    },
    {
      title: "Mixing up who made which reform",
      body: "**Constitution amendment**: defection. **Supreme Court**: affidavit. **Election Commission**: internal elections and tax returns.",
    },
  ],
};

export default sheet;
