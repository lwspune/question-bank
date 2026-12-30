import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science, Political Science Ch. 2 Federalism. Checked against
 * the NCERT text; most-asked years and marks from CBSE board past papers, 2023-2026.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-10",
  subjectName: "Social Science",
  subjectRoute: "social-science",
  chapterName: "Federalism",
  chapterSlug: "federalism",
  source: "NCERT Democratic Politics II (CBSE Class 10), Chapter 2",
  keyPoints: [
    {
      term: "Federalism",
      text: "A system of government in which power is divided between a **central authority** and various **constituent units** of the country. Usually two levels, each enjoying its power independent of the other.",
    },
    {
      term: "Federal and unitary",
      text: "**Unitary:** one level of government, or sub-units subordinate to the centre, which can pass them orders. **Federal:** the centre cannot order the state government; both are separately answerable to the people.",
    },
    {
      term: "Seven features of federalism",
      text: "Two or more tiers; same citizens but own jurisdiction; powers in the constitution; basic provisions need the consent of both levels; courts interpret; sources of revenue clearly specified; aim is unity with regional diversity.",
    },
    {
      term: "Coming together and holding together",
      text: "**Coming together:** independent states join to form a bigger unit (USA, Switzerland, Australia); units usually have equal power. **Holding together:** a large country divides power (India, Spain, Belgium); the centre tends to be stronger.",
    },
    {
      term: "Union List",
      text: "Subjects of national importance: **defence, foreign affairs, banking, communications, currency**. Only the Union Government makes laws on them.",
    },
    {
      term: "State List",
      text: "Subjects of State and local importance: **police, trade, commerce, agriculture, irrigation**. Only State Governments make laws on them.",
    },
    {
      term: "Concurrent List and residuary",
      text: "**Concurrent:** education, forest, trade unions, marriage, adoption, succession; both make laws, the **Union law prevails** in a conflict. **Residuary** subjects (such as computer software) go to the Union.",
    },
    {
      term: "Changing the arrangement",
      text: "Parliament cannot change it on its own: both Houses must pass it with at least **two-thirds majority** and at least **half of the States** must ratify it. High Courts and Supreme Court decide disputes.",
    },
    {
      term: "Linguistic states",
      text: "The first and a major test for democratic politics. States were made so that people speaking the same language lived together. It made the country **more united** and administration easier.",
    },
    {
      term: "Language policy",
      text: "No national language. **Hindi** is the official language; **22 Scheduled Languages** in the Eighth Schedule. English continued with Hindi after 1965 on demand of non-Hindi states.",
    },
    {
      term: "Centre-State relations",
      text: "Earlier the centre often misused power to dismiss rival state governments. After **1990**, regional parties and coalition governments, and a Supreme Court judgement, brought more respect for State autonomy.",
    },
    {
      term: "Decentralisation",
      text: "When power is taken away from Central and State governments and given to local government. Local problems are best settled locally, and people can take part directly: **local self-government**.",
    },
    {
      term: "1992 amendment",
      text: "Regular local elections compulsory; seats reserved for SCs, STs and OBCs; at least **one-third** for women; a **State Election Commission** in each State; States must share some power and revenue.",
    },
    {
      term: "Panchayati raj and municipalities",
      text: "**Gram panchayat** (headed by sarpanch) works under the **gram sabha** (all voters). Then **panchayat samiti** (block), then **zilla parishad** (district). Towns: **municipality** (chairperson); big cities: **municipal corporation** (mayor).",
    },
  ],
  formulas: [],
  derivations: [
    {
      title: "Explain the main features of federalism",
      steps: [
        "Two or more levels of government, each with its own jurisdiction over the same citizens.",
        "Powers and existence of each tier are guaranteed by the constitution; basic provisions cannot be changed by one level alone.",
        "Courts interpret the constitution; the highest court is umpire in disputes.",
        "Each level has clearly specified sources of revenue.",
        "Aim: unity of the country together with regional diversity, built on mutual trust.",
      ],
    },
    {
      title: "How are powers divided between the Union and State Governments?",
      steps: [
        "Three lists: Union, State and Concurrent.",
        "Union List (defence, foreign affairs, banking, currency): only Union makes laws.",
        "State List (police, trade, agriculture, irrigation): only States make laws.",
        "Concurrent List (education, forest, marriage): both; Union law prevails in conflict.",
        "Residuary subjects go to the Union Government.",
      ],
    },
    {
      title: "How has federalism been practised successfully in India?",
      steps: [
        "Constitutional provisions are necessary but not enough; democratic politics made them work.",
        "Linguistic states made the country more united and administration easier.",
        "A flexible language policy: no national language; many languages protected; English continued.",
        "Centre-State relations: after 1990, coalitions and the Supreme Court gave States more autonomy.",
      ],
    },
    {
      title: "What steps were taken towards decentralisation in 1992?",
      steps: [
        "Regular elections to local bodies made compulsory.",
        "Reserved seats for SCs, STs and OBCs; at least one-third of all positions for women.",
        "State Election Commission created in each State for local elections.",
        "States required to share some powers and revenue with local bodies.",
      ],
    },
  ],
  diagrams: [],
  mostAsked: [
    {
      topic: "Decentralisation: why it was needed, the 1992 amendment, its impact on democracy",
      marks: 1,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "The three lists: which subject falls where, how powers are divided between Union and States",
      marks: 1,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Languages and linguistic states: Scheduled Languages, unity in diversity",
      marks: 1,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Panchayati raj and urban local government: structure and elected representatives",
      marks: 1,
      years: [2026, 2025, 2024],
    },
    {
      topic: "Features of federalism; federal and unitary government",
      marks: 3,
      years: [2026, 2025, 2024],
    },
    {
      topic: "Coming together and holding together federations; examples of federal countries",
      marks: 1,
      years: [2026, 2025, 2023],
    },
    {
      topic: "Role of the Constitution and judiciary in a federal system",
      years: [2026, 2025, 2024],
    },
  ],
  mistakes: [
    {
      title: "Putting a subject in the wrong list",
      body: "**Police** and **agriculture** are State List; **education** and **forest** are Concurrent; **defence** and **banking** are Union.",
    },
    {
      title: "Mixing coming together and holding together",
      body: "India, Spain, Belgium are **holding together**. USA, Switzerland, Australia are **coming together**.",
    },
    {
      title: "Saying India has a national language",
      body: "The Constitution gave **no** language the status of national language. Hindi is an official language.",
    },
    {
      title: "Confusing gram sabha and gram panchayat",
      body: "The **gram sabha** is all the voters of the village. The **gram panchayat** is the elected council that works under its supervision.",
    },
    {
      title: "Using Union Territory and State as the same",
      body: "Union Territories (Chandigarh, Lakshadweep, Delhi) do not have the powers of a State; the Central Government has special powers there.",
    },
  ],
};

export default sheet;
