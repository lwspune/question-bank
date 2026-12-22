import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HME_SULTANATE_NOTE: SubtopicNote = {
  subtopicName: "Delhi Sultanate and the Deccan Kingdoms",
  title: "Delhi Sultanate and the Deccan Kingdoms",
  oneLineDefinition:
    "The five dynasties of the Delhi Sultanate from 1206 to 1526, the measures each sultan is remembered for, Alauddin Khalji's army and campaigns, and the Bahmani and Vijayanagara kingdoms of the Deccan.",
  whyItMatters:
    "Fourteen questions in the bank: eight EASY, five MODERATE and one HARD, eleven from the June shifts and three from the May shifts. Five of them are about Alauddin Khalji and his general Malik Kafur, and two about Muhammad bin Tughlaq. Fix the five dynasties in order first: most wrong options are a real sultan from the wrong dynasty.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmesu-rulers",
      name: "The five dynasties and their sultans",
      intuition:
        "The Sultanate lasted 320 years under five families, always in the same order: Mamluk, Khalji, Tughlaq, Sayyid, Lodi. A short way to hold it is M K T S L. " +
        "Hang each famous sultan on his family and give him one measure, and nearly every ruler question becomes a matching exercise.",
      definition:
        "The dynasties in order:\n" +
        "- **Mamluk (Slave) dynasty, 1206 to 1290**: **Qutbuddin Aibak** founded it. **Iltutmish** (1211 to 1236) brought in the **iqta** system (the revenue of a territory given to an officer in place of a salary), the silver **tanka** and the copper **jital**, and a group of Turkish nobles called **the Forty**. His daughter **Razia** ruled from **1236 to 1240**, until the Turkish nobles turned against her. **Balban** (1266 to 1287) made nobles bow and kiss his feet (sijda and paibos).\n" +
        "- **Khalji dynasty, 1290 to 1320**: Jalaluddin Khalji, then **Alauddin Khalji** (1296 to 1316).\n" +
        "- **Tughlaq dynasty, 1320 to 1414**: **Ghiyasuddin Tughlaq**, then **Muhammad bin Tughlaq** (1325 to 1351), who moved the capital to **Devagiri (Daulatabad)** in **1327** and issued **token currency** of copper and brass when silver ran short; forgers ruined it. Then **Firoz Shah Tughlaq**, known for his canals.\n" +
        "- **Sayyid dynasty, 1414 to 1451**: founded by **Khizr Khan**.\n" +
        "- **Lodi dynasty, 1451 to 1526**: **Bahlol Lodi**, then his son **Sikandar Lodi** (1489 to 1517), who founded **Agra**, then **Ibrahim Lodi**, defeated by Babur at Panipat in 1526.\n" +
        "- **The village**: the **khut** and the **muqaddam** were village headmen who collected the revenue, and the **patwari** kept the village accounts. An iqta was held by an officer called the **muqti**.",
      table: {
        columns: ["Dynasty", "Years", "Sultan", "Remember him for"],
        rows: [
          { cells: ["Mamluk", "1206 to 1290", "Qutbuddin Aibak", "Founder of the Sultanate"] },
          { cells: ["Mamluk", "1206 to 1290", "Iltutmish", "Iqta, tanka and jital, the Forty"], pyqExampleId: "2ae50d18-b94f-4f6a-b33e-aa4b9d36d111" },
          { cells: ["Mamluk", "1206 to 1290", "Razia", "Ruled 1236 to 1240"], pyqExampleId: "1cd2be50-eba7-40ee-9139-062d9b585bf9" },
          { cells: ["Mamluk", "1206 to 1290", "Balban", "Sijda and paibos at court"] },
          { cells: ["Tughlaq", "1320 to 1414", "Muhammad bin Tughlaq", "Capital to Daulatabad; token currency"], pyqExampleId: "7c50481c-2c09-469d-a509-9b2805342102" },
          { cells: ["Sayyid", "1414 to 1451", "Khizr Khan", "Founder of the Sayyids"] },
          { cells: ["Lodi", "1451 to 1526", "Sikandar Lodi", "Succeeded Bahlol in 1489; founded Agra"], pyqExampleId: "9aad9eb8-0fe3-4d08-a282-9a37a144c0ec" },
          { cells: ["Lodi", "1451 to 1526", "Ibrahim Lodi", "Last sultan, lost at Panipat in 1526"] },
        ],
      },
      pyqExampleId: "fa2725fa-484f-404b-ad29-a489636916c3",
      selfCheckExample: {
        prompt: "Put these dynasties of the Delhi Sultanate in order: Lodi, Khalji, Sayyid, Mamluk, Tughlaq.",
        steps: [
          "The Mamluks founded the Sultanate in 1206, and the Khaljis took over in 1290.",
          "The Tughlaqs followed in 1320, the Sayyids in 1414, and the Lodis ruled last, from 1451 to 1526.",
        ],
        answer: "Mamluk, Khalji, Tughlaq, Sayyid, Lodi.",
      },
      practiceSet: [
        { prompt: "Who founded the Mamluk dynasty of Delhi in 1206?", answer: "Qutbuddin Aibak" },
        { prompt: "Which Delhi dynasty ruled between the Tughlaqs and the Lodis?", answer: "The Sayyids" },
        { prompt: "Who was the last sultan of the Lodi dynasty?", answer: "Ibrahim Lodi" },
        { prompt: "What did the patwari do in a Delhi Sultanate village?", answer: "He kept the village accounts." },
        { prompt: "Which two coins did Iltutmish bring in?", answer: "The silver tanka and the copper jital" },
      ],
      traps: [
        {
          title: "The iqta began with the Mamluks",
          body: "**Iltutmish**, a **Mamluk** sultan, set up the iqta system. The Khaljis and Tughlaqs only changed it. An option of the Khalji or Tughlaq dynasty is wrong.",
        },
        {
          title: "Token currency was metal, not paper",
          body: "Muhammad bin Tughlaq's token coins were **copper and brass**, to be taken at the value of **silver**. They failed because people **forged** them in large numbers.",
        },
        {
          title: "Razia's years are 1236 to 1240",
          body: "Razia came to the throne in **1236** and was overthrown in **1240**. The years after that belong to her brothers' short reigns, and 1246 begins Nasiruddin Mahmud's.",
        },
        {
          title: "Khut, muqaddam and patwari worked in the village",
          body: "All three were **village** functionaries. The province, an iqta, was under a **muqti**. An option placing them at the court or in the towns is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmesu-khalji",
      name: "Alauddin Khalji: army, campaigns and buildings",
      intuition:
        "Alauddin needed a huge standing army, first to hold off the Mongols and then to raid the rich kingdoms of the south. Everything he is remembered for follows from that army: the checks against fake soldiers, the fort built for it, and the campaigns his general Malik Kafur led.",
      definition:
        "Alauddin step by step:\n" +
        "- **Before the throne**: his uncle **Jalaluddin Khalji** made him **Amir-i-Tuzuk** (master of ceremonies) and then governor of **Kara**. He became sultan in **1296**.\n" +
        "- **The army**: a large standing army paid in **cash**. To stop false musters he brought in **dagh** (branding of horses) and **chehra** (a written description of each soldier). He also fixed prices in the Delhi markets so the soldiers could live on their pay.\n" +
        "- **Against the Mongols**: he built **Siri Fort** in Delhi around **1303**, where his army camped during the Mongol raids.\n" +
        "- **Malik Kafur's campaigns** in the south: **Devagiri** of the **Yadavas** (1307 to 1308), **Warangal** of the **Kakatiyas** (1309 to 1310), **Dwarasamudra** of the **Hoysalas** (1311) and **Madurai** of the **Pandyas** (1311).\n" +
        "- **Buildings**: the Turks brought the **true arch** and the **dome**, held with **lime mortar**, in place of the old Indian **slab-and-beam** (trabeate) method. Balban's tomb has one of the first true arches, and Alauddin's **Alai Darwaza** (1311) at the Qutb complex one of the first true domes.\n" +
        "- **Sultanate offices**: the **wazir** headed finance, the **Diwan-i-Arz** was the military department, and the **Sadr-us-Sudur** looked after religious affairs.",
      table: {
        columns: ["Target or work", "Year", "Kingdom or place", "Detail"],
        rows: [
          { cells: ["Devagiri", "1307 to 1308", "Yadavas", "First southern raid by Malik Kafur"] },
          { cells: ["Warangal", "1309 to 1310", "Kakatiyas", "Prataparudra II made to pay tribute"], pyqExampleId: "1ba1cf8a-43e1-4e6f-86a6-1ebfbdde7afa" },
          { cells: ["Dwarasamudra", "1311", "Hoysalas", "Hoysala capital raided"] },
          { cells: ["Madurai", "1311", "Pandyas", "The farthest raid south"], pyqExampleId: "8c77712b-5c8b-4edc-b152-c0b8353503b3" },
          { cells: ["Siri Fort", "About 1303", "Delhi", "Defence against the Mongols"], pyqExampleId: "fe0b960a-2b50-49e5-9b0c-0c4dbbdcaf73" },
          { cells: ["Alai Darwaza", "1311", "Qutb complex, Delhi", "Early true dome"], pyqExampleId: "b2066dc3-b7e8-4831-8385-d8e4daa47e09" },
        ],
      },
      pyqExampleId: "79a5b7a2-3fe1-41a2-a3e0-109f72401c89",
      selfCheckExample: {
        prompt: "Which southern capital did Malik Kafur raid in 1311 that belonged to the Hoysalas?",
        steps: [
          "Two raids fell in 1311: one on the Hoysalas and one on the Pandyas.",
          "The Pandya capital was Madurai, so the Hoysala one is Dwarasamudra.",
        ],
        answer: "Dwarasamudra",
      },
      practiceSet: [
        { prompt: "Which dynasty ruled Devagiri when Malik Kafur attacked it in 1307?", answer: "The Yadavas" },
        { prompt: "Which gateway built by Alauddin Khalji at the Qutb complex has one of the first true domes in India?", answer: "The Alai Darwaza" },
        { prompt: "Who was the uncle and predecessor of Alauddin Khalji?", answer: "Jalaluddin Khalji" },
        { prompt: "What binding material let the Delhi Sultans build true arches and domes?", answer: "Lime mortar" },
        { prompt: "Which department of the Delhi Sultanate looked after the army?", answer: "The Diwan-i-Arz" },
      ],
      traps: [
        {
          title: "Warangal was Kakatiya, Devagiri was Yadava",
          body: "Malik Kafur's raid of **1309** was on **Warangal**, the **Kakatiya** capital. **Devagiri** (1307) was the **Yadavas'**, Dwarasamudra the Hoysalas' and Madurai the Pandyas'.",
        },
        {
          title: "Alauddin's south did not include the Cholas",
          body: "His armies fought the **Yadavas, Kakatiyas, Hoysalas and Pandyas**. The Cholas had faded by then, so an option about a victory over the Cholas is false.",
        },
        {
          title: "Dagh began with Alauddin",
          body: "**Alauddin Khalji** first used **dagh and chehra**. Akbar used them again much later. Balban and Iltutmish did not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmesu-deccan",
      name: "The Bahmani and Vijayanagara kingdoms",
      intuition:
        "Within a few years of each other, two kingdoms broke away from Muhammad bin Tughlaq's control in the Deccan: Vijayanagara south of the Tungabhadra and the Bahmani kingdom north of the Krishna. " +
        "The fertile land between those two rivers, the Raichur doab, was what they fought over for two centuries.",
      definition:
        "The two kingdoms:\n" +
        "- **Vijayanagara**: founded in **1336** by the brothers **Harihara and Bukka** of the Sangama family. Its capital, the city of Vijayanagara, is today's **Hampi** in Karnataka, on the **Tungabhadra**, a UNESCO World Heritage Site. Four dynasties ruled it: **Sangama, Saluva, Tuluva and Aravidu**. The greatest king, **Krishnadevaraya** (Tuluva), wrote the **Amuktamalyada** in Telugu. Vijayanagara was crushed at **Talikota** in **1565** by an alliance of the Deccan sultanates.\n" +
        "- **Bahmani kingdom**: founded in **1347** by **Alauddin Hasan Bahman Shah**, with its capital at **Gulbarga** and later **Bidar**. Its great minister was **Mahmud Gawan**. Its southern frontier was **Raichur**, facing Vijayanagara. It later split into five sultanates: **Bijapur, Golconda, Ahmadnagar, Berar and Bidar**.\n" +
        "- **The Raichur doab**: the land between the **Krishna** and the **Tungabhadra**, the frontier both kingdoms claimed.",
      table: {
        columns: ["Kingdom", "Founded", "Founder", "Capital", "Remember"],
        rows: [
          { cells: ["Vijayanagara", "1336", "Harihara and Bukka", "Hampi, on the Tungabhadra", "Krishnadevaraya; defeat at Talikota, 1565"], pyqExampleId: "fd0004c7-25f1-4c0a-aace-d21e26080956" },
          { cells: ["Bahmani", "1347", "Alauddin Hasan Bahman Shah", "Gulbarga, later Bidar", "Mahmud Gawan; Raichur its southern limit"] },
        ],
      },
      pyqExampleId: "03cb6ee1-b2e0-459d-bceb-4d7f25af87fd",
      selfCheckExample: {
        prompt: "Which two rivers enclose the Raichur doab, and which two kingdoms fought over it?",
        steps: [
          "A doab is the land between two rivers. Raichur lies between the Krishna to the north and the Tungabhadra to the south.",
          "The Bahmani kingdom lay north of it and Vijayanagara south of it.",
        ],
        answer: "The Krishna and the Tungabhadra; the Bahmani kingdom and Vijayanagara.",
      },
      practiceSet: [
        { prompt: "Who founded the Bahmani kingdom in 1347?", answer: "Alauddin Hasan Bahman Shah" },
        { prompt: "In which battle of 1565 was Vijayanagara defeated by the Deccan sultanates?", answer: "The Battle of Talikota" },
        { prompt: "Which Vijayanagara king wrote the Amuktamalyada in Telugu?", answer: "Krishnadevaraya" },
        { prompt: "Which minister is famous for running the Bahmani kingdom?", answer: "Mahmud Gawan" },
        { prompt: "On which river does Hampi stand?", answer: "The Tungabhadra" },
      ],
      traps: [
        {
          title: "1336 and 1347 are two kingdoms",
          body: "**Vijayanagara** was founded in **1336** by **Harihara and Bukka**. The **Bahmani** kingdom came in **1347**, under Hasan Bahman Shah. Hampi was Vijayanagara's capital, Gulbarga the Bahmanis'.",
        },
        {
          title: "Talikota was not a Mughal victory",
          body: "Vijayanagara fell at **Talikota (1565)** to the **Deccan sultanates** that grew out of the Bahmani kingdom. The Mughals had not yet reached the Deccan.",
        },
      ],
    },
  ],
};
