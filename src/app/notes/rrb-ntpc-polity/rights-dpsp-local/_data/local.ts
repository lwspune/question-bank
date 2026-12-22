import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PFR_LOCAL_NOTE: SubtopicNote = {
  subtopicName: "Local Self-Government and Panchayati Raj",
  title: "Local Self-Government and Panchayati Raj",
  oneLineDefinition:
    "How village and town government grew from British resolutions to the 73rd and 74th Amendments of 1992, and the Articles of Parts IX and IXA that set up panchayats and municipalities, their money and their audit.",
  whyItMatters:
    "Thirteen questions in the bank, and eight of them name an Article of Part IX or Part IXA or one of the two Schedules. Learn the panchayat and municipal Articles as matching pairs, and the options that swap them fall away.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpfrlg-history",
      name: "From Lord Mayo to the 73rd Amendment",
      intuition:
        "Local government in India was talked about for a hundred years before the Constitution made it compulsory. The timeline runs: British resolutions, a royal commission, committees after independence, and finally the 73rd Amendment, which turned Article 40's wish into law.",
      definition:
        "- **Article 40**, a Directive Principle, asked the State to organise village panchayats. The **73rd Amendment Act, 1992** gave it force by adding **Part IX** (Articles 243 to 243O) and the **Eleventh Schedule** (29 subjects). It came into force on **24 April 1993**, now National Panchayati Raj Day.\n" +
        "- **Gram Sabha** (Article 243A): all the voters of a village.\n" +
        "- **Three tiers**: village, intermediate (block) and district. A State with a population of 20 lakh or less may skip the middle tier.\n" +
        "- A **five-year term**, with fresh elections within six months if a panchayat is dissolved early, run by the **State Election Commission**.\n" +
        "- **Reservation**: seats for SCs and STs in proportion to their population, and **at least one-third** of seats for **women**. The minimum age to be a member is 21.",
      table: {
        columns: ["Year", "Step"],
        rows: [
          { cells: ["1870", "Lord Mayo's resolution on financial decentralisation"], pyqExampleId: "e5637abe-970a-4747-b245-563d1a1772af" },
          { cells: ["1882", "Lord Ripon's resolution; he is called the father of local self-government in India"] },
          { cells: ["1907 to 1909", "Royal Commission on Decentralisation, chaired by C. E. H. Hobhouse"] },
          { cells: ["1919", "Government of India Act: local self-government became a transferred subject"] },
          { cells: ["1957", "Balwant Rai Mehta Committee recommends three-tier panchayati raj"] },
          { cells: ["1959", "First panchayati raj, in Nagaur district of Rajasthan, on 2 October"] },
          { cells: ["1977 to 1978", "Ashok Mehta Committee recommends two tiers"] },
          { cells: ["1986", "L. M. Singhvi Committee asks for constitutional status for panchayats"] },
          { cells: ["1992", "73rd Amendment Act: Part IX and the Eleventh Schedule"], pyqExampleId: "8b96d138-db22-4159-83ce-613c72d32689" },
        ],
      },
      pyqExampleId: "8b96d138-db22-4159-83ce-613c72d32689",
      selfCheckExample: {
        prompt: "Which committee first recommended a three-tier panchayati raj, and in which State did the first such system begin?",
        steps: [
          "The three-tier plan came from the Balwant Rai Mehta Committee in 1957.",
          "Rajasthan started it first, in Nagaur district, in 1959.",
        ],
        answer: "The Balwant Rai Mehta Committee; Rajasthan.",
      },
      practiceSet: [
        { prompt: "Who is called the father of local self-government in India?", answer: "Lord Ripon" },
        { prompt: "How many subjects does the Eleventh Schedule list for Panchayats?", answer: "29" },
        { prompt: "Which Article of the Constitution provides for the Gram Sabha?", answer: "Article 243A" },
        { prompt: "At least what share of seats in a Panchayat is reserved for women?", answer: "One-third" },
        { prompt: "On which date is National Panchayati Raj Day observed?", answer: "24 April" },
      ],
      traps: [
        {
          title: "Transferred, not reserved, in 1919",
          body: "Under the dyarchy of the **Government of India Act, 1919**, local self-government was a **transferred** subject, run by Indian ministers. A statement calling it reserved is false.",
        },
        {
          title: "The 73rd Amendment made no Lokpal",
          body: "The 73rd Amendment set up panchayats, their elections, reservation and finance. The **Lokpal** is a national anti-corruption body from the **Lokpal and Lokayuktas Act, 2013**, and it has nothing to do with villages.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpfrlg-municipal",
      name: "The 74th Amendment and the municipalities",
      intuition:
        "The 74th Amendment did for towns what the 73rd did for villages. Its Articles run in the same order as Part IX, so most panchayat Articles have a municipal twin: composition, reservation, term, disqualification, elections.",
      definition:
        "- The **74th Amendment Act, 1992** (in force 1 June 1993) added **Part IXA**, **Articles 243P to 243ZG**, and the **Twelfth Schedule**.\n" +
        "- **Article 243Q** sets up **three kinds** of municipality, by the size of the place: a **Nagar Panchayat** for a transitional area (turning from village to town), a **Municipal Council** for a smaller urban area, and a **Municipal Corporation** for a larger urban area.\n" +
        "- Planning bodies sit in Part IXA too: a **District Planning Committee** (243ZD) for each district, and a **Metropolitan Planning Committee** (243ZE) for each metropolitan area of 10 lakh people or more.",
      table: {
        columns: ["Article", "What it says"],
        rows: [
          { cells: ["243Q", "Nagar Panchayat, Municipal Council or Municipal Corporation, by size of area"], pyqExampleId: "45c10fa0-8044-4e14-ae9a-eb0d165146fd" },
          { cells: ["243R", "Composition; persons with special knowledge of municipal administration may sit without a vote"], pyqExampleId: "ee544eff-9337-49b2-bd05-ac2cabf7d9b1" },
          { cells: ["243S", "Wards Committees, in a municipality of 3 lakh people or more"] },
          { cells: ["243T", "Reservation of seats for SCs, STs and women"] },
          { cells: ["243U", "Term of five years"] },
          { cells: ["243V", "Disqualifications for membership of a municipality (243F for a panchayat)"], pyqExampleId: "753339b8-032d-4da7-9ef2-885fe888a001" },
          { cells: ["243ZA", "Municipal elections, run by the State Election Commission"] },
          { cells: ["243ZD", "District Planning Committee"], pyqExampleId: "575e451b-d5c0-456b-89b5-4436747c83e8" },
          { cells: ["243ZE", "Metropolitan Planning Committee"] },
        ],
      },
      pyqExampleId: "45c10fa0-8044-4e14-ae9a-eb0d165146fd",
      selfCheckExample: {
        prompt: "A city of 4 lakh people has an elected municipality. Must it also have Wards Committees, and which Article decides this?",
        steps: [
          "Article 243S requires Wards Committees in every municipality with a population of 3 lakh or more.",
          "4 lakh is above 3 lakh, so the city must have them.",
        ],
        answer: "Yes, under Article 243S.",
      },
      practiceSet: [
        { prompt: "Which Part of the Constitution deals with the Municipalities?", answer: "Part IXA" },
        { prompt: "Which Article provides for the Metropolitan Planning Committee?", answer: "Article 243ZE" },
        { prompt: "What is the normal term of a municipality under Article 243U?", answer: "Five years" },
        { prompt: "Which body conducts the elections to municipalities?", answer: "The State Election Commission" },
        { prompt: "Which kind of municipality does Article 243Q give a larger urban area?", answer: "A Municipal Corporation" },
      ],
      traps: [
        {
          title: "The 74th added the Twelfth Schedule, not the Tenth",
          body: "The **74th Amendment** added **Part IXA** and the **Twelfth Schedule**. The **Tenth Schedule** (anti-defection) came from the **52nd Amendment** of 1985.",
        },
        {
          title: "Nominated experts cannot vote",
          body: "Under **Article 243R** a State may put people with **special knowledge of municipal administration** on a municipality, but they have **no vote** in its meetings. Governors and Chief Ministers are not members at all.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpfrlg-funds",
      name: "Schedules, money and audit",
      intuition:
        "A body that has duties needs money, and money needs checking. So each Part has a Schedule of jobs, an Article on taxes, a Finance Commission Article and an audit Article, and the panchayat and municipal versions come in pairs.",
      definition:
        "- **Eleventh Schedule** (73rd Amendment): **29** subjects for panchayats, such as agriculture, minor irrigation, drinking water and primary schools.\n" +
        "- **Twelfth Schedule** (74th Amendment): **18** subjects for municipalities, such as urban planning, water supply, fire services and slum improvement.\n" +
        "- The **Governor** sets up a **State Finance Commission** every five years (Article 243I). The same Commission reviews municipal finances (Article 243Y) and reports to the **Governor**, who lays the report before the State Legislature.\n" +
        "- The **Finance Commission of India** (Article 280) is a different body, set up by the **President**.",
      table: {
        columns: ["For panchayats", "For municipalities", "Subject"],
        rows: [
          { cells: ["Eleventh Schedule, 29 items", "Twelfth Schedule, 18 items", "List of functions"], pyqExampleId: "18128586-ef00-4bc4-9487-aa33ba1267b2" },
          { cells: ["243H", "243X", "Power to impose taxes, and their funds"], pyqExampleId: "21887b79-2e8b-4911-a94d-36e9f95bfc2b" },
          { cells: ["243I", "243Y", "State Finance Commission"], pyqExampleId: "739fef59-74a9-4a08-a048-25083d83c41e" },
          { cells: ["243J", "243Z", "Audit of accounts"], pyqExampleId: "32f7043b-897f-4204-9a23-904a5363e2d7" },
          { cells: ["243K", "243ZA", "Elections by the State Election Commission"] },
        ],
      },
      pyqExampleId: "32f7043b-897f-4204-9a23-904a5363e2d7",
      selfCheckExample: {
        prompt: "How often does a State Governor have to set up a State Finance Commission, and under which Article?",
        steps: [
          "Article 243I asks the Governor to set up the Commission within a year of the 73rd Amendment and then every five years.",
          "So the answer is once every five years.",
        ],
        answer: "Every five years, under Article 243I.",
      },
      practiceSet: [
        { prompt: "Which Article lets Panchayats impose taxes and hold funds?", answer: "Article 243H" },
        { prompt: "Which Article provides for the State Election Commission for panchayat elections?", answer: "Article 243K" },
        { prompt: "Which Schedule of the Constitution was added by the 73rd Amendment?", answer: "The Eleventh Schedule" },
        { prompt: "To whom does the State Finance Commission submit its report?", answer: "The Governor of the State" },
        { prompt: "Fire services and slum improvement appear in which Schedule of the Constitution?", answer: "The Twelfth Schedule" },
      ],
      traps: [
        {
          title: "Eleventh has 29, Twelfth has 18",
          body: "The bigger list belongs to the villages: the **Eleventh Schedule** has **29** items, the **Twelfth Schedule** **18**. Options of 19, 20 or 21 for the Twelfth are all wrong.",
        },
        {
          title: "State Finance Commission reports to the Governor",
          body: "The **State Finance Commission** (243I, 243Y) reports to the **Governor**. The **Finance Commission of India** (Article 280) reports to the **President**. An option naming the President for municipal finances is wrong.",
        },
      ],
    },
  ],
};
