import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HME_SULTANATE_NOTE: SubtopicNote = {
  subtopicName: "Delhi Sultanate",
  title: "Delhi Sultanate",
  oneLineDefinition:
    "The five Sultanate dynasties and the writers who recorded them, Balban's stern kingship, and the iqtas, slaves and taxes the Sultans ruled through.",
  whyItMatters:
    "Eight questions in the bank, six of them from the 2025 shifts. Three ask about the dynasties and their chroniclers, two about Balban, and three about a Persian term: the iqta holders, the bandagan and the taxes. Learn the dynasty order once, then each term with its one meaning.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhmeds-dynasties",
      name: "Five dynasties and their chroniclers",
      intuition:
        "Five dynasties ruled from Delhi between 1206 and 1526. Learn them in order with one Sultan each, then match each writer to the court he wrote at.",
      definition:
        "The dynasties in order:\n" +
        "- **Mamluk (Slave)**, from **1206**: Qutbuddin Aibak, **Iltutmish**, his daughter **Raziyya** (1236 to 1240) and **Balban**.\n" +
        "- **Khalji**, from **1290**: **Alauddin Khalji** (1296 to 1316).\n" +
        "- **Tughluq**, from **1320**: **Muhammad bin Tughluq** (1324 to 1351) and Firoz Shah.\n" +
        "- **Sayyid**, from **1414**: founded by **Khizr Khan**.\n" +
        "- **Lodi**, from **1451**: **Sikandar Lodi** made **Agra** his capital; **Ibrahim Lodi** lost to Babur at **Panipat in 1526**.\n\n" +
        "**Mongol pressure**: the Mongols attacked hardest under **Alauddin Khalji** and in the early years of **Muhammad bin Tughluq**, so both kept a **large standing army at Delhi**, which was hard to pay and feed.\n\n" +
        "**Writers**: **Minhaj-us-Siraj** wrote the **Tabaqat-i-Nasiri** in the Mamluk years and granted that Raziyya was abler than her brothers. **Ziauddin Barani** wrote under the Tughluqs. **Ibn Battuta**, from Morocco, came under Muhammad bin Tughluq. **Al-Biruni** came much earlier, with Mahmud of Ghazni, and wrote the **Kitab-ul-Hind**.",
      table: {
        columns: ["Dynasty", "From", "Sultan to remember", "Remember for"],
        rows: [
          { cells: ["Mamluk (Slave)", "1206", "Iltutmish, Raziyya", "Raziyya, the only woman Sultan"], pyqExampleId: "0e2a0eb0-1c25-42e3-a384-c8c563642610" },
          { cells: ["Khalji", "1290", "Alauddin Khalji", "A standing army against the Mongols"], pyqExampleId: "3361349c-facf-45db-b1fb-532075486422" },
          { cells: ["Tughluq", "1320", "Muhammad bin Tughluq", "Token coins; also faced the Mongols"] },
          { cells: ["Sayyid", "1414", "Khizr Khan", "Founder of the line"] },
          { cells: ["Lodi", "1451", "Sikandar and Ibrahim Lodi", "Agra as capital; lost at Panipat, 1526"] },
        ],
      },
      pyqExampleId: "bea188eb-107f-4939-8b63-8303abe6d745",
      selfCheckExample: {
        prompt: "Put these dynasties in order of time: Lodi, Mamluk, Tughluq, Khalji.",
        steps: [
          "The Mamluks began in 1206 and the Khaljis in 1290.",
          "The Tughluqs began in 1320 and the Lodis in 1451.",
        ],
        answer: "Mamluk, Khalji, Tughluq, Lodi",
      },
      practiceSet: [
        { prompt: "Which chronicler wrote the Tabaqat-i-Nasiri?", answer: "Minhaj-us-Siraj" },
        { prompt: "Under which Sultan did Ibn Battuta come to India?", answer: "Muhammad bin Tughluq" },
        { prompt: "In which year did the Khalji dynasty begin?", answer: "1290" },
        { prompt: "Who founded the Sayyid dynasty?", answer: "Khizr Khan" },
        { prompt: "Which woman ruled the Delhi Sultanate from 1236 to 1240?", answer: "Raziyya" },
      ],
      traps: [
        {
          title: "Barani is not Raziyya's chronicler",
          body: "Ziauddin Barani wrote about a century later, under the Tughluqs. The writer of Raziyya's own time is **Minhaj-us-Siraj**.",
        },
        {
          title: "The Khaljis came before the Tughluqs",
          body: "Khalji rule began in 1290 and Tughluq rule in 1320. After the Tughluqs came the **Sayyids** and then the **Lodis**.",
        },
        {
          title: "Al-Biruni is too early for the Sultanate",
          body: "Al-Biruni came with Mahmud of Ghazni in the eleventh century, before the Sultanate began in 1206. He cannot be the chronicler of any Sultan of Delhi.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmeds-balban",
      name: "Balban's kingship",
      intuition:
        "Balban wanted the Sultan to stand far above everyone else. He borrowed the grand court manners of the Persian kings and crushed anyone who broke the peace.",
      definition:
        "- **Balban** (1266 to 1287), a Mamluk Sultan, called the king the **shadow of God** (zil-i-ilahi).\n" +
        "- He brought in **Persian** court customs: **sijda** (bowing to the ground before the Sultan), **paibos** (kissing his feet) and the Persian new year festival, **Navroz**.\n" +
        "- He broke the power of the **Chahalgani** (the Forty), the Turkish nobles who had controlled the throne since Iltutmish.\n" +
        "- He set up the **Diwan-i-Arz**, the army department.\n" +
        "- Against the **Mewati** raiders near Delhi he used a policy of **blood and iron**: forests were cleared, posts were built and the raiders were put down without mercy.",
      table: {
        columns: ["Term", "Meaning", "Borrowed from or aimed at"],
        rows: [
          { cells: ["Zil-i-ilahi", "Shadow of God", "The Sultan's divine standing"] },
          { cells: ["Sijda", "Bowing to the ground", "The Persian court"], pyqExampleId: "1758421d-6954-4617-ba83-108ebec087bd" },
          { cells: ["Paibos", "Kissing the Sultan's feet", "The Persian court"] },
          { cells: ["Navroz", "New year festival", "The Persian court"] },
          { cells: ["Chahalgani", "The Forty Turkish nobles", "Broken by Balban"] },
          { cells: ["Diwan-i-Arz", "Army department", "Set up by Balban"] },
        ],
      },
      pyqExampleId: "c8646267-61fa-4fdd-97cd-00dcba445591",
      selfCheckExample: {
        prompt: "Name three customs Balban borrowed from the Persian court.",
        steps: ["Two were ways of greeting the Sultan: sijda (bowing to the ground) and paibos (kissing his feet).", "The third was a festival: Navroz, the Persian new year."],
        answer: "Sijda, paibos and Navroz",
      },
      practiceSet: [
        { prompt: "What was paibos at Balban's court?", answer: "Kissing the Sultan's feet" },
        { prompt: "Which group of Turkish nobles did Balban break?", answer: "The Chahalgani (the Forty)" },
        { prompt: "What title did Balban give the king?", answer: "Shadow of God (zil-i-ilahi)" },
        { prompt: "Which army department did Balban set up?", answer: "The Diwan-i-Arz" },
      ],
      traps: [
        {
          title: "Iltutmish made the Forty, Balban broke them",
          body: "The Chahalgani rose under **Iltutmish**. A question about who crushed their power wants **Balban**.",
        },
        {
          title: "Persian, not Mongol",
          body: "Sijda and paibos came from the **Persian** court. The Mongols were the enemy on the border, not Balban's model.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmeds-iqta",
      name: "Iqtas, slaves and taxes",
      intuition:
        "The Sultans paid their officers with the revenue of land, not with cash, and leaned on slaves they had bought and trained. Every term here is a Persian word with one meaning.",
      definition:
        "- **Iqta**: a territory whose revenue was given to an officer in place of a salary. **Iltutmish** made it the system.\n" +
        "- **Muqti** (iqtadar): the holder of an iqta. He **led military campaigns** and **kept law and order** there, collected its revenue and paid his soldiers from it. Muqtis were moved from one iqta to another so that none grew too strong.\n" +
        "- **Bandagan**: **slaves bought** by the early Sultans and trained for **military** service and high office. They depended wholly on their master, so he could trust them.\n\n" +
        "The main taxes:\n" +
        "- **Kharaj**: the **land** tax.\n" +
        "- **Jizyah**: the tax on **non-Muslims**.\n" +
        "- **Zakat**: the religious tax paid by **Muslims**.\n" +
        "- **Khums**: the state's share of **treasure taken in war**, by law **one-fifth**.",
      table: {
        columns: ["Term", "Meaning", "Who or what"],
        rows: [
          { cells: ["Iqta", "Revenue of a territory in place of salary", "Given to officers"] },
          { cells: ["Muqti", "Holder of an iqta", "Could be moved to another iqta"] },
          { cells: ["Bandagan", "Bought military slaves", "The Sultan's trusted men"], pyqExampleId: "583e86e8-6179-41e0-9691-92c9e53ffee6" },
          { cells: ["Kharaj", "Land tax", "Paid on the land"] },
          { cells: ["Jizyah", "Tax on non-Muslims", "Paid by non-Muslims"] },
          { cells: ["Zakat", "Religious tax", "Paid by Muslims"] },
          { cells: ["Khums", "Share of war booty", "One-fifth by law"], pyqExampleId: "74a4588f-0387-4ed9-8968-38a623156be2" },
        ],
      },
      pyqExampleId: "ee51d3bc-650c-43d9-9640-a8d9ad0cf3bc",
      selfCheckExample: {
        prompt: "Match kharaj, jizyah and khums to what each was levied on.",
        steps: ["Kharaj was charged on land.", "Jizyah was charged on non-Muslims.", "Khums was the state's share of treasure taken in war."],
        answer: "Kharaj: land. Jizyah: non-Muslims. Khums: war booty.",
      },
      practiceSet: [
        { prompt: "What was the kharaj in the Delhi Sultanate?", answer: "The land tax" },
        { prompt: "By law, what share of war booty went to the state as khums?", answer: "One-fifth" },
        { prompt: "Which Sultan made the iqta the system for paying officers?", answer: "Iltutmish" },
        { prompt: "Who paid the zakat?", answer: "Muslims" },
        { prompt: "Why did the Sultans trust the bandagan?", answer: "They were bought slaves who depended wholly on their master" },
      ],
      traps: [
        {
          title: "Zakat is not the tax on non-Muslims",
          body: "**Zakat** was the religious tax that Muslims paid. The tax on non-Muslims was **jizyah**.",
        },
        {
          title: "A muqti did not own his iqta",
          body: "A muqti held the **revenue** of his iqta for a time and could be moved to another. The iqta did not pass to his sons.",
        },
      ],
    },
  ],
};
