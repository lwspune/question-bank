import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_PP_PARTIES_NOTE: SubtopicNote = {
  subtopicName: "National and Regional Parties",
  title: "National and Regional Parties: Recognition, the Seven National Parties and Regionalism",
  oneLineDefinition:
    "The Election Commission recognises a party as national or regional by votes and seats; India has seven national parties, and regionalism gives rise to regional parties in every state.",
  whyItMatters:
    "14 questions, nine of them from board papers: concept maps of national parties (2020, 2024, 2025) and of regional parties in Maharashtra (2022), the norms for a national party (2025), regional parties (2024) and regionalism (2020 and twice in 2026). The page the board asks most in this chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssppp-recognition",
      name: "Conditions for national and regional parties",
      intuition:
        "Any group can call itself a party, but the Election Commission decides its standing. A party strong across several states is national; one strong in a single state is regional.",
      definition:
        "**To get recognition as a national party**, the Election Commission has prescribed these conditions:\n" +
        "- **(a)** a party should secure at least **6% of the valid votes in four or more States** in the earlier Lok Sabha or State Assembly elections, **and** at least **4 members** should be elected to the **Lok Sabha** from any state or states; **or**\n" +
        "- **(b)** its candidates should be elected from at least **2% of the total Lok Sabha constituencies**, from at least **3 states**.\n\n" +
        "**To get recognition as a regional party:**\n" +
        "- **(a)** a party should secure at least **6% of the valid votes** in the earlier Lok Sabha or State Assembly elections **and** at least **2 members** should be elected to the **Vidhan Sabha**; **or**\n" +
        "- **(b)** it should secure at least **3% of the total seats of the Vidhan Sabha**, or at least **3 seats**.\n\n" +
        "The list of national parties follows the Election Commission's notification dated **13 December 2016**.",
      table: {
        columns: ["Recognition", "Votes condition", "Seats condition"],
        rows: [
          { cells: ["National party (a)", "6% of valid votes in four or more States", "At least 4 members in the Lok Sabha"], pyqExampleId: "9dc34cc5-f4da-4da3-9f81-a319624f07ca" },
          { cells: ["National party (b)", "No votes condition", "Elected from 2% of Lok Sabha constituencies, from 3 states"] },
          { cells: ["Regional party (a)", "6% of valid votes", "At least 2 members in the Vidhan Sabha"] },
          { cells: ["Regional party (b)", "No votes condition", "3% of Vidhan Sabha seats or at least 3 seats"] },
        ],
      },
      pyqExampleId: "ca48ae40-d0eb-4d98-a0bb-a5cd89cbf624",
      selfCheckExample: {
        prompt: "A party wins seats in the Vidhan Sabha of only one state and in no other state. Can it be recognised as a national party? What can it be recognised as?",
        steps: [
          "Both national conditions need success across several States: votes in four or more, or seats from at least three.",
          "Success inside one state's Vidhan Sabha fits the regional party conditions instead.",
        ],
        answer: "No; it can be recognised as a regional party if it meets the Vidhan Sabha conditions.",
      },
      practiceSet: [
        { prompt: "Under the first national condition, what share of valid votes and in how many States must a party secure?", answer: "At least 6% of the valid votes in four or more States" },
        { prompt: "Under the first regional condition, how many members must be elected to the Vidhan Sabha?", answer: "At least 2" },
        { prompt: "Which body recognises a party as national or regional?", answer: "The Election Commission of India" },
      ],
      traps: [
        {
          title: "Both halves of condition (a)",
          body: "The first national condition has **two parts joined by and**: the vote share in four or more States **and** the Lok Sabha members. Writing only the vote share loses the point.",
        },
        {
          title: "Lok Sabha for national, Vidhan Sabha for regional",
          body: "National party seats are counted in the **Lok Sabha**; regional party seats in the **Vidhan Sabha**. Do not mix the two houses.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssppp-national-parties",
      name: "The seven national parties",
      intuition:
        "Seven parties hold national recognition in the book. Tie each to its founding year and one idea it stands for, and a concept map fills itself.",
      definition:
        "- **Indian National Congress (1885):** began as an all comprehensive movement for national independence; the most dominant party after independence; secularism, all round development, welfare of minorities and disadvantaged sections; **democratic socialism**, social equality and international peace.\n" +
        "- **Communist Party of India (1925):** communist ideology; welfare of labourers and workers; opposes capitalism. Differences in the 1960s over following **Communist China or the Soviet Union** led to a split.\n" +
        "- **Communist Party of India (Marxist) (1964):** formed from that split; socialism, secularism and democracy; opposes **imperialism**; protects workers, farmers and landless labourers.\n" +
        "- **Bharatiya Janata Party (1980):** the Bharatiya Jan Sangh (1951) merged into the Janata Party (1977); after its split the Jan Sangh group formed the BJP; protection of Indian culture and traditions; importance to economic reforms.\n" +
        "- **Bahujan Samaj Party (1984):** socialist ideology; protects the interest of the **'majority'**: Scheduled Castes, Scheduled Tribes, religious minorities and Other Backward Classes together.\n" +
        "- **Nationalist Congress Party (1999):** formed after a split in the Congress; democracy, equality and secularism; in power in Maharashtra with the Congress from 1999 to 2014, and part of the Congress-led government at the Centre from 2004 to 2014.\n" +
        "- **All India Trinamool Congress (1998):** recognised as a national party in **2016**; democracy, secularism and the interests of weaker sections.",
      table: {
        columns: ["National party", "Founded", "Stands for"],
        rows: [
          { cells: ["Indian National Congress", "1885", "Democratic socialism, secularism, social equality"], pyqExampleId: "6a44b645-efe5-497b-836e-fef2618ab694", noteAmber: "Board 2020 asked four national parties as a concept map." },
          { cells: ["Communist Party of India", "1925", "Workers and labourers; opposes capitalism"] },
          { cells: ["Communist Party of India (Marxist)", "1964", "Socialism, secularism, democracy; opposes imperialism"] },
          { cells: ["Bharatiya Janata Party", "1980", "Indian culture and traditions; economic reforms"], pyqExampleId: "f0a075a9-1fc3-4a07-862c-0dd9330fde96", noteAmber: "Board 2024 gave three national parties and asked for the other four." },
          { cells: ["Bahujan Samaj Party", "1984", "Power to the 'majority' of SC, ST, minorities and OBC"] },
          { cells: ["Nationalist Congress Party", "1999", "Democracy, equality, secularism"] },
          { cells: ["All India Trinamool Congress", "1998 (national in 2016)", "Democracy, secularism, weaker sections"] },
        ],
      },
      pyqExampleId: "41eea194-cb60-4078-9f71-a4591a1ff9df",
      selfCheckExample: {
        prompt: "Which national party was formed when the Communist Party of India split, and over what issue did it split?",
        steps: [
          "In the 1960s the CPI leadership differed over whether to accept the leadership of Communist China or the Soviet Union.",
          "The split produced a separate party in 1964.",
        ],
        answer: "The Communist Party of India (Marxist), formed in 1964 after differences over accepting the leadership of Communist China or the Soviet Union.",
      },
      practiceSet: [
        { prompt: "In which year was the Indian National Congress established?", answer: "1885" },
        { prompt: "Which party was formed after a split in the Congress in 1999?", answer: "The Nationalist Congress Party" },
        { prompt: "Which groups together make the 'majority' whose interest the Bahujan Samaj Party protects?", answer: "Scheduled Castes, Scheduled Tribes, religious minorities and Other Backward Classes" },
        { prompt: "From which earlier party did the Bharatiya Janata Party grow?", answer: "The Bharatiya Jan Sangh, established in 1951" },
      ],
      traps: [
        {
          title: "NCP and Trinamool are national parties",
          body: "In this book the **Nationalist Congress Party** and the **Trinamool Congress** are listed among the **national** parties. Do not put them in a box for regional parties of Maharashtra.",
        },
        {
          title: "Do not repeat a given box",
          body: "When a concept map already shows some national parties, fill the blanks only with the **others** from the list of seven. Repeating a printed name earns nothing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssppp-regionalism",
      name: "Regionalism",
      intuition:
        "People love their own language, food and festivals. That natural affinity, joined with a wish for their region's development, grows into regional identity, and sometimes into a political party.",
      definition:
        "In India people speak **different languages** and have **different traditions and culture**; different regions have their own language, and even Maharashtra has geographical and cultural diversity.\n\n" +
        "**How regionalism arises:**\n" +
        "- The **feeling of affinity** for our own language and region gradually turns into **identity consciousness**, and finally gives rise to **regionalism**.\n" +
        "- People start thinking primarily about the **interest and development of their own region**.\n" +
        "- They feel proud of their **language, literature, traditions, history of social reforms, and educational and cultural movements**, which develops a **linguistic identity**.\n" +
        "- **Regional identity** develops from consciousness about the region's development and the feeling that its people should have a **claim over its resources and employment opportunities**.\n" +
        "- When **linguistic, regional and cultural identities** connect, regional consciousness becomes **stronger**.\n" +
        "- Sometimes it gives rise to **independent political parties, pressure groups or movements**, all aiming to **protect the interests of the region**.",
      table: {
        columns: ["Stage", "What happens"],
        rows: [
          { cells: ["Affinity", "Feeling of affinity for one's own language and region"] },
          { cells: ["Identity consciousness", "Pride in language, literature, traditions and movements; linguistic identity"] },
          { cells: ["Regional identity", "Claim over the region's resources and employment opportunities"], noteAmber: "Board 2020 and 2026 asked regionalism as a concept to explain." },
          { cells: ["Organisation", "Regional parties, pressure groups or movements to protect the region's interests"] },
        ],
      },
      pyqExampleId: "22481308-b3d1-496c-aa83-b6051c3dc60e",
      selfCheckExample: {
        prompt: "When does regional consciousness become a stronger feeling, according to the book?",
        steps: [
          "The book names several identities: linguistic, regional, cultural and others.",
          "When these get connected, regional consciousness becomes stronger.",
        ],
        answer: "When linguistic, regional, cultural and other identities get connected.",
      },
      practiceSet: [
        { prompt: "What does the feeling of affinity for one's language and region gradually turn into?", answer: "Identity consciousness, which finally gives rise to regionalism" },
        { prompt: "Name three things people feel proud of that develop a linguistic identity.", answer: "Any three: language, literature, traditions, history of social reforms, educational and cultural movements" },
        { prompt: "What three kinds of bodies can regionalism give rise to?", answer: "Independent political parties, pressure groups or movements" },
      ],
      traps: [
        {
          title: "Explain regionalism the book's way",
          body: "The book explains regionalism as a **growth**: affinity, then identity consciousness, then regionalism, then parties or movements to protect the region. Do not define it only as hostility to outsiders; that is not the book's account.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssppp-regional-parties",
      name: "Regional parties and their changing nature",
      intuition:
        "A regional party is the political voice of a region's pride and needs. Over the years these parties moved from wanting to break away, to wanting autonomy, to sharing power in Delhi.",
      definition:
        "**Regional parties** are groups in a region who have a **proud feeling about the distinct identity** of their region and who compete for political power with the objective of **regional development**. Their influence is **limited to a particular region**, but they **influence national politics** as well.\n" +
        "- They give preference to the **resolution of regional problems** and demand **more autonomy and authority**.\n" +
        "- They cooperate with the federal government but try to **protect their autonomy**.\n" +
        "- They demand that regional problems be solved at the regional level, that **political power be in the hands of people from the region**, and that residents get **preference in administration and jobs**.\n\n" +
        "**Changing nature:**\n" +
        "- **(1)** Early on, regional identities gave rise to **separatist movements** (Khalistan, Dravidistan), from Punjab, Tamil Nadu, and Jammu and Kashmir.\n" +
        "- **(2)** From **1990**, the demand changed to **more autonomy**.\n" +
        "- **(3)** Parties demanded that **people from the region get power** at state and national level, for example Shiv Sena and Telugu Desam.\n" +
        "- **(4)** In the **North East**, parties gave up separatism, asked for autonomy and are entering **mainstream national politics**.\n" +
        "In short: **from separatism to autonomy to mainstream national politics**.",
      table: {
        columns: ["Regional party", "State", "Key facts"],
        rows: [
          { cells: ["Shiv Sena", "Maharashtra", "Established 1966; rights of Marathi people and the Marathi language"], pyqExampleId: "3f3d9794-46e5-4603-b3e0-acd53310c68a", noteAmber: "Board 2022 asked four regional parties of Maharashtra." },
          { cells: ["Shiromani Akali Dal", "Punjab", "Established 1920; religious and regional identity"], pyqExampleId: "c8740ea5-9759-4dbc-ac0f-41290b15546f" },
          { cells: ["Assam Gan Parishad", "Assam", "Assam agreement 1985; identity and development of Assam"] },
          { cells: ["Jammu and Kashmir National Conference", "Jammu and Kashmir", "Established 1932; interests of Kashmiri people, autonomous status"], pyqExampleId: "129e0419-7b4d-4f8e-b63e-6a2c48d0c923" },
          { cells: ["Dravida Munnetra Kazhagam", "Tamil Nadu", "From the Justice Party, a non-Brahmin movement of 1920; DMK formed 1949; Tamil identity"], pyqExampleId: "837456e1-92ac-4a8a-b897-49e6716201b0" },
          { cells: ["Maharashtra Navnirman Sena, Peasants and Workers Party, Bahujan Vikas Aghadi, Rashtriya Samaj Paksha", "Maharashtra", "Regional parties that won Vidhan Sabha seats in 2009 and 2014"] },
        ],
      },
      pyqExampleId: "52ffa1bb-6852-4a89-95d2-32bfc383611c",
      selfCheckExample: {
        prompt: "Trace the three phases through which the role of regional parties in India has passed.",
        steps: [
          "First, separatism: demands such as Khalistan and Dravidistan.",
          "Then, from 1990, demands for more autonomy instead of a separate state.",
          "Now, entry into mainstream national politics.",
        ],
        answer: "From separatism, to autonomy, and now towards entry into mainstream national politics.",
      },
      practiceSet: [
        { prompt: "In which state is the Assam Gan Parishad a regional party, and which agreement is linked to it?", answer: "Assam; the Assam agreement of 1985" },
        { prompt: "In which year was the Shiv Sena established?", answer: "1966" },
        { prompt: "Which party broke away from the DMK in 1972?", answer: "The All India Anna Dravida Munnetra Kazhagam" },
        { prompt: "Name two separatist demands made by regional identities early on.", answer: "Khalistan and Dravidistan" },
      ],
      traps: [
        {
          title: "Akali Dal is regional",
          body: "The Shiromani Akali Dal is a **regional party of Punjab**, not a national party. It works in one state, so it cannot meet the national conditions of several States.",
        },
        {
          title: "Justice Party to DMK",
          body: "The **Justice Party**, a non-Brahmin movement of **1920**, became the Dravida Kazhagam (1944); the **DMK** was formed from it in 1949. Do not confuse it with the Shiv Sena or the National Conference.",
        },
      ],
    },
  ],
};
