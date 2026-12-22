import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HME_KINGDOMS_NOTE: SubtopicNote = {
  subtopicName: "Early Medieval Kingdoms",
  title: "Early Medieval Kingdoms",
  oneLineDefinition:
    "The kingdoms that rose after the Guptas, from Harsha's Kannauj, Kashmir and the Palas in the north to the Chalukyas, Pallavas and Cholas in the south, each fixed by its capital and its one famous king.",
  whyItMatters:
    "Nine questions in the bank: three EASY, five MODERATE and one HARD, seven from the June shifts and two from the May shifts. Almost every one names a deed and asks for the king, so the skill is to tie each dynasty to its capital and to the single king RRB remembers it by. Three of the nine are about the Chola kings alone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmekg-north",
      name: "North India after the Guptas",
      intuition:
        "When the Gupta empire broke up in the sixth century, no single power held the north for long. Three families matter for the paper: the Pushyabhutis of Thanesar and Kannauj, the Karkotas of Kashmir and the Palas of Bengal and Bihar. " +
        "Learn each family as a short chain: founder, greatest king, one deed.",
      definition:
        "The three northern dynasties:\n" +
        "- **Pushyabhutis (Vardhanas)**: first based at **Thanesar**. **Prabhakarvardhana** made them a great power by fighting off the **Hunas** and took the title Maharajadhiraja. His younger son **Harshavardhana** (606 to 647 CE) moved the capital to **Kannauj**. His court poet **Bana** wrote his life, the **Harshacharita**, and the Chinese pilgrim **Xuanzang** visited him.\n" +
        "- **Karkotas of Kashmir**: founded by **Durlabhavardhana** in the seventh century. Xuanzang spent about two years in Kashmir during his reign. The greatest Karkota king, **Lalitaditya Muktapida** (eighth century), built the **Martand Sun Temple**.\n" +
        "- **Palas of Bengal and Bihar**: **Gopala** was chosen king around **750 CE**. His son **Dharmapala** founded the **Vikramashila** monastery near **Bhagalpur**. Nalanda was much older: it dates from the Gupta king **Kumaragupta I**.\n" +
        "- **The economy**: after the Guptas long-distance trade fell, and kings paid priests and officials with **grants of land** instead of cash. With less trade and fewer cash payments, far **fewer coins** were minted.",
      table: {
        columns: ["Dynasty", "Region and capital", "King to remember", "What he did"],
        rows: [
          { cells: ["Pushyabhuti", "Thanesar", "Prabhakarvardhana", "Defeated the Hunas"], pyqExampleId: "2892c024-fdc4-4c31-86b4-0a359144b869" },
          { cells: ["Pushyabhuti", "Kannauj", "Harshavardhana, 606 to 647 CE", "Hosted Xuanzang; his life written by Bana"] },
          { cells: ["Karkota", "Kashmir", "Durlabhavardhana", "Founder; ruled when Xuanzang came"], pyqExampleId: "0db3dbc6-1259-410c-b0a7-8f37ccd81cb3" },
          { cells: ["Karkota", "Kashmir", "Lalitaditya Muktapida", "Built the Martand Sun Temple"] },
          { cells: ["Pala", "Bengal and Bihar", "Gopala", "Founder, about 750 CE"] },
          { cells: ["Pala", "Bengal and Bihar", "Dharmapala", "Founded Vikramashila near Bhagalpur"] },
        ],
      },
      pyqExampleId: "46b7d1ac-d020-435f-8ec1-eaac8e3d8a31",
      selfCheckExample: {
        prompt: "Which Pala king came to power first, and roughly when?",
        steps: [
          "Dharmapala is the famous Pala king, but he was the son of the founder.",
          "The founder was Gopala, chosen king around 750 CE.",
        ],
        answer: "Gopala, around 750 CE.",
      },
      practiceSet: [
        { prompt: "Who wrote the Harshacharita, the life of Harshavardhana?", answer: "Bana" },
        { prompt: "Which city did Harshavardhana make his capital?", answer: "Kannauj" },
        { prompt: "Which Karkota king built the Martand Sun Temple in Kashmir?", answer: "Lalitaditya Muktapida" },
        { prompt: "Which dynasty ruled Bengal and Bihar from about 750 CE?", answer: "The Palas" },
        { prompt: "Why were far fewer coins minted in North India after the Guptas?", answer: "Trade fell, and kings paid priests and officials with land grants instead of cash." },
      ],
      traps: [
        {
          title: "The Huna wars came before Harsha",
          body: "It was Harsha's father **Prabhakarvardhana** who fought the Hunas and built up the Pushyabhuti power. Harsha is the best-known name in the family, which is why RRB offers him as the decoy.",
        },
        {
          title: "Vikramashila is not Nalanda",
          body: "**Dharmapala** founded **Vikramashila**. **Nalanda** goes back to the Gupta king **Kumaragupta I**. Valabhi was a centre in Gujarat, far from Bihar.",
        },
        {
          title: "Xuanzang met two different kings",
          body: "In **Kannauj** Xuanzang was the guest of **Harshavardhana**. In **Kashmir** the king was **Durlabhavardhana** of the Karkota dynasty. A Kashmir question with Harsha as an option is a trap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmekg-deccan",
      name: "Chalukyas, Pallavas and Rashtrakutas",
      intuition:
        "In the seventh century the Deccan and the far south were a three-way contest. The Chalukyas of Badami fought the Pallavas of Kanchipuram for a hundred years, and the Rashtrakutas then took over the Chalukya lands. " +
        "Out of the Pallava south, a new family, the Cholas, rose in the ninth century.",
      definition:
        "Who fought whom:\n" +
        "- **Chalukyas of Badami (Vatapi)**: **Pulakeshin II** stopped **Harshavardhana** on the banks of the **Narmada** and took the title **Dakshinapatheshvara**, Lord of the Deccan. The **Aihole inscription**, by his poet **Ravikirti**, records this.\n" +
        "- **Pallavas of Kanchipuram**: **Narasimhavarman I** defeated and killed Pulakeshin II and captured **Vatapi** in **642 CE**, taking the title **Vatapikonda**. The rock-cut rathas of **Mahabalipuram** belong to his time.\n" +
        "- **Rashtrakutas**: **Dantidurga** founded the dynasty by overthrowing the Chalukyas in the eighth century. **Krishna I** had the **Kailasa temple at Ellora** cut from the rock, and **Dhruva** led the family's raids into the north.\n" +
        "- **Rise of the Cholas**: in the mid-ninth century **Vijayalaya** took **Thanjavur** from the **Muttaraiyars**, who were subordinates of the Pallavas. His son **Aditya I** defeated the Pallava king, so the Cholas rose on the ruins of **Pallava** power.",
      table: {
        columns: ["Dynasty", "Capital", "King", "Remember him for"],
        rows: [
          { cells: ["Chalukya", "Badami (Vatapi)", "Pulakeshin II", "Stopped Harsha; Dakshinapatheshvara"] },
          { cells: ["Pallava", "Kanchipuram", "Narasimhavarman I", "Took Vatapi in 642 CE"] },
          { cells: ["Rashtrakuta", "The western Deccan", "Dantidurga", "Founder, overthrew the Chalukyas"] },
          { cells: ["Rashtrakuta", "The western Deccan", "Krishna I", "Kailasa temple at Ellora"] },
          { cells: ["Chola", "Thanjavur", "Vijayalaya", "Took Thanjavur from Pallava subordinates"], pyqExampleId: "965b0177-f354-414a-8b87-a598caa8f4ad" },
        ],
      },
      pyqExampleId: "1b46fec1-780f-4a55-b9b1-01616af3206b",
      selfCheckExample: {
        prompt: "Which Pallava king captured the Chalukya capital, and what title did he take for it?",
        steps: [
          "The Chalukya capital was Vatapi (Badami), and it fell in 642 CE.",
          "The Pallava king who took it was Narasimhavarman I, and he called himself Vatapikonda, the conqueror of Vatapi.",
        ],
        answer: "Narasimhavarman I; the title Vatapikonda.",
      },
      practiceSet: [
        { prompt: "Which inscription, written by the poet Ravikirti, records Pulakeshin II's victory?", answer: "The Aihole inscription" },
        { prompt: "Who founded the Rashtrakuta dynasty?", answer: "Dantidurga" },
        { prompt: "Which Rashtrakuta king had the Kailasa temple at Ellora cut from the rock?", answer: "Krishna I" },
        { prompt: "Which Chola ruler took Thanjavur in the mid-ninth century?", answer: "Vijayalaya" },
        { prompt: "What was the capital of the Pallavas?", answer: "Kanchipuram" },
      ],
      traps: [
        {
          title: "Pulakeshin II won once and lost once",
          body: "**Pulakeshin II** defeated **Harsha**, but he was later defeated by the Pallava **Narasimhavarman I**, who took **Vatapi** in 642 CE. Read which battle the question means before picking either name.",
        },
        {
          title: "The Cholas rose against the Pallavas",
          body: "The Cholas came up by overthrowing **Pallava** authority in the ninth century. The **Rashtrakutas** were their later rivals, and the **Satavahanas** had ended centuries before.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmekg-cholas",
      name: "The great Chola kings",
      intuition:
        "Two Chola kings, a father and a son, answer most Chola questions. The father, Rajaraja I, built the navy and the great temple at Thanjavur. The son, Rajendra I, marched to the Ganga, took its name as a title, and built a new capital named after it.",
      definition:
        "The two kings and those around them:\n" +
        "- **Rajaraja I** (985 to 1014): built a strong **navy** and with it took northern **Sri Lanka**, the **Lakshadweep** islands and the **Maldives**. He built the **Brihadeeswara (Rajarajeshwara) temple** at **Thanjavur**.\n" +
        "- **Rajendra I** (1014 to 1044), his son: led an army to the **Ganga** and took the title **Gangaikonda**, conqueror of the Ganga. He built a new capital, **Gangaikondacholapuram**. He completed the conquest of Sri Lanka and sent a naval expedition to **Srivijaya** in South-East Asia.\n" +
        "- **Kulottunga I** (from 1070): joined the Chola and Eastern Chalukya lines.\n" +
        "- **Village assemblies**: the **Uttaramerur** inscriptions describe how the Chola village **sabha** (a brahmana village's assembly) chose its committees by lot. The **ur** was the assembly of an ordinary village.",
      table: {
        columns: ["King", "Years", "Capital", "Remember him for"],
        rows: [
          { cells: ["Vijayalaya", "Mid-ninth century", "Thanjavur", "Founded the imperial Chola line"] },
          { cells: ["Rajaraja I", "985 to 1014", "Thanjavur", "Navy; Sri Lanka, Maldives; Brihadeeswara temple"] },
          { cells: ["Rajendra I", "1014 to 1044", "Gangaikondacholapuram", "Title Gangaikonda; expedition to Srivijaya"], pyqExampleId: "ecaabea0-b948-431f-86c1-83a3c74932b0" },
          { cells: ["Kulottunga I", "From 1070", "Gangaikondacholapuram", "Joined the Chola and Eastern Chalukya lines"] },
        ],
      },
      pyqExampleId: "bea88c78-bcea-4d05-82f2-3e0cbf36cebd",
      selfCheckExample: {
        prompt: "Which Chola king sent a fleet to Srivijaya, and what was his capital?",
        steps: [
          "The overseas expedition to South-East Asia was the son's work, not the father's.",
          "That son is Rajendra I, who ruled from the city he founded, Gangaikondacholapuram.",
        ],
        answer: "Rajendra I; Gangaikondacholapuram.",
      },
      practiceSet: [
        { prompt: "Which Chola king built the Brihadeeswara temple at Thanjavur?", answer: "Rajaraja I" },
        { prompt: "What does the Chola title Gangaikonda mean?", answer: "Conqueror of the Ganga" },
        { prompt: "Which inscriptions describe how Chola village assemblies chose their committees?", answer: "The Uttaramerur inscriptions" },
        { prompt: "Which Chola king joined the Chola and Eastern Chalukya lines?", answer: "Kulottunga I" },
        { prompt: "What was the assembly of an ordinary, non-brahmana Chola village called?", answer: "The ur" },
      ],
      traps: [
        {
          title: "Father built the navy, son went to the Ganga",
          body: "**Rajaraja I** built the navy and took the Maldives and Lakshadweep. **Rajendra I** took the title **Gangaikonda** and sent the fleet to Srivijaya. The two names sit side by side in the options.",
        },
        {
          title: "Gangaikondacholapuram is not Thanjavur",
          body: "**Thanjavur** was Rajaraja I's capital. **Gangaikondacholapuram** was the new capital of his son **Rajendra I**. Neither was founded by Vijayalaya.",
        },
      ],
    },
  ],
};
