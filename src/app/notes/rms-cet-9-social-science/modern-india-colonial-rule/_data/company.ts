import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_MC_COMPANY_NOTE: SubtopicNote = {
  subtopicName: "Company Rule and 1857",
  title: "Company Rule and the Revolt of 1857",
  oneLineDefinition:
    "The East India Company won Bengal at Plassey and Buxar, squeezed the countryside through land revenue, indigo and forest laws, faced the revolt of 1857, and gave way to the Crown and its Viceroys.",
  whyItMatters:
    "All 11 questions of the chapter are on this page: four on the Company's wars and the revolt of 1857, four on the countryside and the forests (Mahalwari, indigo, forest dyes, the Munda rising) and three on education, crafts and the building of New Delhi.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9mcco-company",
      name: "The Company's wars and the revolt of 1857",
      intuition:
        "The Company came to trade and stayed to rule. Two battles in Bengal gave it power and then the right to collect taxes; a century later, anger in the army and the countryside burst out in 1857, and after it Britain took India out of the Company's hands.",
      definition:
        "- **Battle of Plassey, 1757**: Robert Clive defeats Sirajuddaulah; the Company becomes the real power in Bengal.\n" +
        "- **Battle of Buxar, 1764**: the Company defeats the Nawabs of Bengal and Awadh and the Mughal emperor; in **1765** it gets the **Diwani** (right to collect revenue) of Bengal, Bihar and Odisha.\n" +
        "- **Revolt of 1857** began at **Meerut** (10 May). Immediate cause: **Enfield rifle cartridges** rumoured to be greased with **cow and pig fat**. Leaders: Bahadur Shah Zafar (Delhi), Rani Lakshmibai (Jhansi), Nana Saheb (Kanpur), Kunwar Singh (Bihar).\n" +
        "- **1858**: the Crown takes over; the Governor-General becomes also the **Viceroy**. First Viceroy: **Lord Canning**.",
      table: {
        columns: ["Year", "Battle", "Remember it as"],
        rows: [
          { cells: ["1526", "First Battle of Panipat", "Babur founds Mughal rule"] },
          { cells: ["1576", "Haldighati", "Akbar against Maharana Pratap"] },
          { cells: ["1761", "Third Battle of Panipat", "Abdali defeats the Marathas"] },
          { cells: ["1799", "Fourth Anglo-Mysore War", "Tipu Sultan killed at Seringapatam"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where did the revolt of 1857 begin?",
        steps: ["Sepoys there refused the new cartridges and marched to Delhi."],
        answer: "Meerut",
      },
      practiceSet: [
        { prompt: "Who led the Company at Plassey?", answer: "Robert Clive" },
        { prompt: "Which Mughal emperor was made leader of the revolt of 1857?", answer: "Bahadur Shah Zafar" },
        { prompt: "In which year did the Company get the Diwani of Bengal?", answer: "1765" },
        { prompt: "Who led the revolt at Jhansi?", answer: "Rani Lakshmibai" },
      ],
      pyqExampleId: "17d324a7-c821-42a2-9d52-1c75304c3c4a",
      traps: [
        {
          title: "Plassey or Buxar",
          body: "The two Bengal battles are seven years apart and gave the Company different things: one gave it power over the Nawab, the next the right to tax. Keep the order and the reward together.",
        },
        {
          title: "Immediate cause against long-term causes",
          body: "Taxes, lost kingdoms and new laws built anger for years; the spark was one particular new thing given to the sepoys. A question on the immediate cause wants the spark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9mcco-countryside",
      name: "The countryside and the forests",
      intuition:
        "The Company's income came from land. It tried one revenue system after another, forced farmers to grow indigo for export, and fenced off forests that tribal people had always used. Each of these pushed peasants and tribals towards revolt.",
      definition:
        "- Revenue systems: **Permanent Settlement** (1793, Bengal, through zamindars, Cornwallis); **Mahalwari** (1822, devised by **Holt Mackenzie**, revenue fixed for each village or **mahal**); **Ryotwari** (Munro, south India, directly with the cultivator, ryot).\n" +
        "- Indigo: **nij** cultivation on the planter's own land (hard to expand: little land, many labourers); **ryoti** cultivation, where ryots were **forced into contracts** and paid low prices, so they grew it **unwillingly**. The **Blue Rebellion** of 1859 in Bengal followed.\n" +
        "- Forest people sold forest produce: **kusum and palash flowers** gave **dyes for cloth and leather**; sal and mahua seeds gave oil.\n" +
        "- **Birsa Munda** led the Mundas of Chotanagpur (1895 onwards) against **dikus** (outsiders), moneylenders and the British, to win back their **rights over land and forests**.",
      table: {
        columns: ["System", "Who paid the Company", "Region"],
        rows: [
          { cells: ["Permanent Settlement", "Zamindars (fixed for ever)", "Bengal"] },
          { cells: ["Mahalwari", "Village headman for the whole village", "North-west provinces"] },
          { cells: ["Ryotwari", "The cultivator directly", "Madras and Bombay"] },
        ],
      },
      selfCheckExample: {
        prompt: "Under which system was revenue settled directly with the cultivator?",
        steps: ["Ryot means cultivator."],
        answer: "Ryotwari",
      },
      practiceSet: [
        { prompt: "Who introduced the Permanent Settlement?", answer: "Lord Cornwallis" },
        { prompt: "What was the rising of indigo farmers in Bengal in 1859 called?", answer: "The Blue Rebellion" },
        { prompt: "What did the Mundas call outsiders?", answer: "Dikus" },
        { prompt: "In which region did the Mundas live?", answer: "Chotanagpur (Jharkhand)" },
      ],
      pyqExampleId: "ca471981-30db-41bd-9407-be7c407f39e5",
      traps: [
        {
          title: "Find the false statement",
          body: "In an incorrect-statement question, three options are true facts. Test each against what the farmers actually felt, not against what the planters claimed.",
        },
        {
          title: "Three revenue systems",
          body: "The three systems differ in who pays. Mahal is a village, ryot a cultivator, zamindar a landlord: the name tells you the payer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9mcco-culture",
      name: "Education, crafts and colonial cities",
      intuition:
        "British rule changed what Indians learnt, what they made and how their cities looked. English education spread, cheap machine cloth from Britain ruined Indian weavers, and the British built a new capital to show their power.",
      definition:
        "- **Wood's Despatch, 1854**: laid the foundation of **modern, Western-style education** in India; universities at Calcutta, Bombay and Madras followed in **1857**. Earlier, **Macaulay's Minute (1835)** argued for English education.\n" +
        "- Crafts: the **charkha** spun thread; **rangrez** were **dyers**; weavers were ruined by machine-made British cloth.\n" +
        "- Industry: the first **cotton mill** in Bombay in **1854**; **TISCO** began producing steel in **1912**.\n" +
        "- **New Delhi** was designed by the architects **Edwin Lutyens and Herbert Baker**; it was inaugurated as the capital in 1931 (the capital moved from Calcutta in 1911).",
      table: {
        columns: ["Year", "Event"],
        rows: [
          { cells: ["1835", "Macaulay's Minute on education"] },
          { cells: ["1857", "Universities of Calcutta, Bombay, Madras"] },
          { cells: ["1911", "Capital moved from Calcutta to Delhi"] },
          { cells: ["1931", "New Delhi inaugurated"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did Indian handloom weavers lose their work in the nineteenth century?",
        steps: ["Compare the price of machine-made cloth from Britain."],
        answer: "Cheap machine-made British cloth flooded Indian markets",
      },
      practiceSet: [
        { prompt: "Who wrote the Minute of 1835 favouring English education?", answer: "Thomas Macaulay" },
        { prompt: "From which city was the capital moved to Delhi in 1911?", answer: "Calcutta" },
        { prompt: "What did a weaver use a charkha for?", answer: "Spinning thread" },
        { prompt: "In which year were India's first three universities set up?", answer: "1857" },
      ],
      pyqExampleId: "de408983-e450-42d7-96e7-96ca8e2fcd90",
      traps: [
        {
          title: "A plan is not the thing itself",
          body: "A despatch or a minute is a written plan; the schools and universities came out of it later. Read whether the question asks what the plan said or what was built.",
        },
        {
          title: "Architects and thinkers",
          body: "Herbert is a first name shared by an architect and a philosopher of the same century. Check the surname before you pick.",
        },
      ],
    },
  ],
};
