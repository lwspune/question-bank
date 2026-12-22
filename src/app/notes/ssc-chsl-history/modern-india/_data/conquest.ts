import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HMO_CONQUEST_NOTE: SubtopicNote = {
  subtopicName: "Company Conquest and Land Revenue",
  title: "Company Conquest and Land Revenue",
  oneLineDefinition:
    "How the East India Company beat the nawabs of Bengal and Awadh and the rulers of Mysore, the policies it used to take over Indian states, and the land revenue systems it set up.",
  whyItMatters:
    "Eight questions in the bank, all of them from the 2025 shifts. Four ask about a nawab, a battle or Tipu Sultan, three about a Governor-General's policy, and one about the year of the Permanent Settlement. Fix one name and one year for each event and most decoys fall away.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhmocq-battles",
      name: "Nawabs, Plassey, Buxar and Mysore",
      intuition:
        "The Company won Bengal in two battles seven years apart. Learn the line of Bengal nawabs in order, the two battles with their years, and the one southern ruler who leaned on the French.",
      definition:
        "The nawabs of Bengal, in order:\n" +
        "- **Murshid Quli Khan**, the first independent nawab (from 1717).\n" +
        "- **Alivardi Khan** (1740 to 1756), who kept the Europeans in check.\n" +
        "- **Sirajuddaulah**, his grandson (1756 to 1757).\n" +
        "- **Mir Jafar**, then **Mir Qasim**, both put on the throne by the Company.\n\n" +
        "The two battles:\n" +
        "- **Plassey, 23 June 1757**: **Robert Clive** beat Sirajuddaulah, helped by Mir Jafar's betrayal.\n" +
        "- **Buxar, 22 October 1764**: the Company beat three allies together: **Mir Qasim** of Bengal, **Shuja-ud-Daula**, the nawab of **Awadh**, and the Mughal emperor **Shah Alam II**.\n" +
        "- After Buxar, in **1765**, the Company got the **Diwani** (the right to collect revenue) of Bengal, Bihar and Orissa.\n\n" +
        "**Mysore**: **Haidar Ali** and his son **Tipu Sultan** built a strong state, made friends with the **French** and trained their army on French lines. Tipu died defending **Srirangapatnam** in **1799**.",
      table: {
        columns: ["Ruler", "State", "Remember for"],
        rows: [
          { cells: ["Murshid Quli Khan", "Bengal", "First nawab, before Alivardi"] },
          { cells: ["Alivardi Khan", "Bengal", "Nawab until 1756"] },
          { cells: ["Sirajuddaulah", "Bengal", "Came after Alivardi; lost at Plassey, 1757"], pyqExampleId: "f37ccb2c-ea60-4062-bef1-0e6780dc6040" },
          { cells: ["Mir Qasim", "Bengal", "One of the three allies beaten at Buxar"] },
          { cells: ["Shuja-ud-Daula", "Awadh", "Fought at Buxar, 1764"], pyqExampleId: "6baaabce-5cfa-4db5-9459-58b49b1e967f" },
          { cells: ["Shah Alam II", "Mughal emperor", "Fought at Buxar, then gave the Diwani in 1765"] },
          { cells: ["Haidar Ali and Tipu Sultan", "Mysore", "French help for their army; Tipu died in 1799"], pyqExampleId: "e438268b-2fcf-4442-a5a9-878f0911e9f9" },
        ],
      },
      pyqExampleId: "df23b944-863d-401f-9433-74008f7c0667",
      selfCheckExample: {
        prompt: "Name the three allies who fought the East India Company together at Buxar.",
        steps: [
          "One came from Bengal: Mir Qasim, the nawab the Company had pushed aside.",
          "One came from Awadh: its nawab, Shuja-ud-Daula.",
          "The third was the Mughal emperor, Shah Alam II.",
        ],
        answer: "Mir Qasim, Shuja-ud-Daula and Shah Alam II",
      },
      practiceSet: [
        { prompt: "Which Company commander won the Battle of Plassey?", answer: "Robert Clive" },
        { prompt: "In which year did the Company get the Diwani of Bengal, Bihar and Orissa?", answer: "1765" },
        { prompt: "Who was the first independent nawab of Bengal?", answer: "Murshid Quli Khan" },
        { prompt: "At which fort did Tipu Sultan die in 1799?", answer: "Srirangapatnam" },
        { prompt: "Which nawab of Bengal did Mir Jafar betray at Plassey?", answer: "Sirajuddaulah" },
      ],
      traps: [
        {
          title: "Plassey and Buxar are seven years apart",
          body: "Plassey was fought in **1757** against Sirajuddaulah alone. Buxar came in **1764**, against three allies at once. A question naming Shuja-ud-Daula or Shah Alam II wants Buxar.",
        },
        {
          title: "Mir Jafar came after Sirajuddaulah, not before",
          body: "The nawab who followed **Alivardi Khan** was his grandson **Sirajuddaulah**. Mir Jafar took the throne only after Plassey, as the Company's choice.",
        },
        {
          title: "Shuja-ud-Daula ruled Awadh, not Bengal",
          body: "Shuja-ud-Daula was the nawab of **Awadh**. He joined Bengal's Mir Qasim at Buxar, which is why the two names are easy to mix up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmocq-annex",
      name: "Subsidiary Alliance, paramountcy and lapse",
      intuition:
        "Three Governors-General each had a favourite way to bring Indian states under the Company. Tie each policy to one man and the annexation questions answer themselves.",
      definition:
        "- **Subsidiary Alliance**: **Lord Wellesley** (1798 to 1805). A state kept a Company army on its land, paid for it and could not deal with any other power without the Company's leave. **Hyderabad** was the first to accept, in 1798.\n" +
        "- **Paramountcy**: **Lord Hastings** (1813 to 1823). The Company said its authority stood **above** every Indian state, so it could annex or threaten to annex any of them to protect its interests.\n" +
        "- **Doctrine of Lapse**: **Lord Dalhousie** (1848 to 1856). If a ruler died **without a natural male heir**, his state passed to the Company; an adopted son could not inherit it.\n\n" +
        "States taken under the Doctrine of Lapse, in order: **Satara (1848)**, the first; Jaitpur and Sambalpur (1849); Udaipur (1852); **Jhansi (1853)**; **Nagpur (1854)**.\n\n" +
        "**Awadh** was taken by Dalhousie in **1856**, but on the charge of **misrule**, not under the Doctrine of Lapse.",
      table: {
        columns: ["Policy", "Governor-General", "Years in office", "What it did"],
        rows: [
          { cells: ["Subsidiary Alliance", "Lord Wellesley", "1798 to 1805", "A paid Company army inside the state"] },
          { cells: ["Paramountcy", "Lord Hastings", "1813 to 1823", "Company authority above all states"], pyqExampleId: "1a9f14bc-2178-4976-a9e1-4ca759e9c9a1" },
          { cells: ["Doctrine of Lapse", "Lord Dalhousie", "1848 to 1856", "No natural heir, so the state lapsed"] },
        ],
      },
      pyqExampleId: "26db6952-4053-428b-8502-60d97a0f66a3",
      selfCheckExample: {
        prompt: "Put these Doctrine of Lapse annexations in order of time: Nagpur, Jhansi, Satara.",
        steps: ["Satara went first, in 1848.", "Jhansi followed in 1853.", "Nagpur came last, in 1854."],
        answer: "Satara, Jhansi, Nagpur",
      },
      practiceSet: [
        { prompt: "Which Governor-General brought in the Subsidiary Alliance?", answer: "Lord Wellesley" },
        { prompt: "Which state was the first to accept the Subsidiary Alliance?", answer: "Hyderabad" },
        { prompt: "In which year was Jhansi annexed under the Doctrine of Lapse?", answer: "1853" },
        { prompt: "On what charge did Lord Dalhousie annex Awadh in 1856?", answer: "Misrule (misgovernment)" },
        { prompt: "Under the Doctrine of Lapse, could an adopted son inherit his father's state?", answer: "No" },
      ],
      traps: [
        {
          title: "Awadh did not lapse",
          body: "Awadh's nawab had heirs. Dalhousie took it in 1856 on the charge of **misrule**. Satara, Jhansi and Nagpur are the lapse cases.",
        },
        {
          title: "Hastings, not Warren Hastings",
          body: "Paramountcy belongs to **Lord Hastings** (Governor-General 1813 to 1823). Warren Hastings was the first Governor-General of Bengal, forty years earlier.",
        },
        {
          title: "Wellesley's policy is the alliance, not the lapse",
          body: "**Wellesley** made states keep a Company army (the Subsidiary Alliance). Taking a state that had no natural heir was **Dalhousie's** Doctrine of Lapse.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmocq-revenue",
      name: "Three land revenue systems",
      intuition:
        "The Company's income came from land, and it tried three ways of collecting it. Each system is known by who paid the tax to the Company.",
      definition:
        "- **Permanent Settlement**, **1793**, brought in by **Lord Cornwallis** in **Bengal, Bihar and Orissa**. The **zamindar** paid the tax, and the amount was fixed **for ever**.\n" +
        "- **Ryotwari**, in the **Madras** and Bombay areas, worked out by **Thomas Munro** in the early 1800s. The **ryot** (the cultivator) paid the tax directly, and it was revised from time to time.\n" +
        "- **Mahalwari**, in the **North-Western Provinces** and Punjab, first set out by **Holt Mackenzie** in **1822**. The **mahal** (the village or estate) paid as one unit, through its headman.\n\n" +
        "**Speed move**: find who paid. A zamindar points to the Permanent Settlement, a cultivator to Ryotwari, a village to Mahalwari.",
      table: {
        columns: ["System", "Year or period", "Who paid the Company", "Region", "Linked name"],
        rows: [
          { cells: ["Permanent Settlement", "1793", "Zamindar", "Bengal, Bihar, Orissa", "Lord Cornwallis"] },
          { cells: ["Ryotwari", "Early 1800s", "Ryot (cultivator)", "Madras and Bombay", "Thomas Munro"] },
          { cells: ["Mahalwari", "1822", "Village (mahal) as a unit", "North-Western Provinces, Punjab", "Holt Mackenzie"] },
        ],
      },
      pyqExampleId: "17b76ae4-1a03-48e0-aa9e-75baa8952931",
      selfCheckExample: {
        prompt: "Under which land revenue system did the cultivator pay the tax straight to the Company?",
        steps: ["The Permanent Settlement collected through zamindars.", "Mahalwari collected through the village as one unit.", "Ryotwari dealt with the ryot, the cultivator, directly."],
        answer: "Ryotwari",
      },
      practiceSet: [
        { prompt: "Which Governor-General brought in the Permanent Settlement?", answer: "Lord Cornwallis" },
        { prompt: "With whose name is the Ryotwari system linked?", answer: "Thomas Munro" },
        { prompt: "Under the Mahalwari system, which unit paid the land revenue?", answer: "The village (mahal)" },
        { prompt: "In the Permanent Settlement, who paid the land revenue to the Company?", answer: "The zamindar" },
      ],
      traps: [
        {
          title: "1765 is the Diwani, not the settlement",
          body: "The Company won the **Diwani** of Bengal in **1765**. The **Permanent Settlement** came almost thirty years later, in **1793**.",
        },
        {
          title: "Fixed for ever means the zamindar system",
          body: "Only the **Permanent Settlement** fixed the revenue for ever. Ryotwari and Mahalwari rates were revised from time to time.",
        },
      ],
    },
  ],
};
