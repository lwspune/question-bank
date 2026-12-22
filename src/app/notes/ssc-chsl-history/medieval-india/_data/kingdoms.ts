import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HME_KINGDOMS_NOTE: SubtopicNote = {
  subtopicName: "Early Medieval Kingdoms and Society",
  title: "Early Medieval Kingdoms and Society",
  oneLineDefinition:
    "The kingdoms that fought over Kannauj, the great Chola kings, Kashmir's queen Didda, and the land grants and wandering peoples of medieval society.",
  whyItMatters:
    "Eight questions in the bank, seven of them from the 2025 shifts. Six ask which ruler or dynasty did something; two ask who received land or where a people lived. A dynasty table with one deed per king settles most of them, and a quick century check clears the decoys.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslhmekn-timeline",
      name: "Date every option before you choose",
      intuition:
        "Most medieval questions give four rulers or dynasties from different centuries. Put a century beside each option and the wrong ones usually fall away before you need the exact fact.",
      definition:
        "Use this order on any ruler or dynasty question:\n" +
        "- **Find the time clue** in the stem: a century, a year, or an event such as the struggle for Kannauj.\n" +
        "- **Write a century beside each option.** Harsha ruled in the seventh century; the Palas, Pratiharas and Rashtrakutas fought in the eighth and ninth; Rajaraja Chola came to the throne in 985; the Delhi Sultans ruled from 1206 to 1526; the Mughals from 1526.\n" +
        "- **Strike every option outside the window.** A Mughal name in a ninth-century question is a decoy, however famous.\n" +
        "- **Pick from what is left by region**: a Bengal king of this age is a Pala, a Deccan king a Rashtrakuta, a Tamil king a Chola.\n\n" +
        "With about 36 seconds a question, this first pass often leaves a single option, and you spend no time recalling the others.",
      authoredExample: {
        prompt:
          "Which of these kings fought the Pala king Dharmapala for Kannauj? A) Nagabhata II B) Alauddin Khalji C) Krishnadevaraya D) Shah Jahan",
        steps: [
          "The time clue is Dharmapala, a Pala king of the late eighth century, and the prize is Kannauj.",
          "Alauddin Khalji ruled Delhi from 1296, Krishnadevaraya ruled Vijayanagara from 1509, and Shah Jahan was a Mughal of the seventeenth century. All three are centuries too late.",
          "Only Nagabhata II, a Gurjara-Pratihara king of the early ninth century, is left. He defeated Dharmapala and took Kannauj.",
        ],
        answer: "A) Nagabhata II",
      },
      selfCheckExample: {
        prompt:
          "A question asks for a ruler of the tenth century. The options are Rajaraja I, Babur, Sikandar Lodi and Aurangzeb. Which option survives the century check?",
        steps: [
          "Babur won Delhi in 1526, Sikandar Lodi ruled Delhi from 1489, and Aurangzeb ruled from 1658. All three are after 1400.",
          "Rajaraja I came to the Chola throne in 985, which is the tenth century.",
        ],
        answer: "Rajaraja I",
      },
      practiceSet: [
        { prompt: "In which centuries did the Palas, Pratiharas and Rashtrakutas fight over Kannauj?", answer: "The eighth and ninth centuries" },
        { prompt: "A stem names a Bengal king of the eighth century. Which dynasty should you look for in the options?", answer: "The Palas" },
        { prompt: "Between which years did the Sultans rule from Delhi?", answer: "1206 to 1526" },
        { prompt: "A Tamil king of the eleventh century belongs to which dynasty?", answer: "The Cholas" },
      ],
      traps: [
        {
          title: "A famous name is not the right century",
          body: "The strongest decoy is a ruler you know well, such as Akbar or Alauddin Khalji, set in a question about the ninth century. Check the century before you trust the fame.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmekn-kannauj",
      name: "The struggle for Kannauj and the Pratiharas",
      intuition:
        "After Harsha, Kannauj was the prize of north India. Three dynasties from three regions fought for it: the Palas from the east, the Pratiharas from the west and the Rashtrakutas from the south.",
      definition:
        "- **Palas** (Bengal and Bihar): **Dharmapala** put his own man, **Chakrayudha**, on the throne of Kannauj.\n" +
        "- **Gurjara-Pratiharas** (Rajasthan and Malwa): **Nagabhata I** held back the Arab armies; **Nagabhata II** took Kannauj and the line ruled from it; **Mihira Bhoja** was their greatest king.\n" +
        "- **Rashtrakutas** (Deccan): founded by **Dantidurga** in the mid-eighth century, who performed the **hiranya-garbha** ritual to claim royal rank.\n\n" +
        "NCERT names two founders who were **Brahmanas** and gave up their traditional work to take up arms: **Harichandra**, a Gurjara-Pratihara, in **Rajasthan**, and the Kadamba **Mayurasharman** in **Karnataka**.\n\n" +
        "The Pratihara kings are listed in the **Gwalior inscription (prashasti)** of Mihira Bhoja, found in Madhya Pradesh.",
      table: {
        columns: ["Ruler", "Dynasty", "Region", "Remember for"],
        rows: [
          { cells: ["Dharmapala", "Pala", "Bengal and Bihar", "Put Chakrayudha on the Kannauj throne"], pyqExampleId: "b05bf783-9177-49e8-8d38-8efa2aaefa07" },
          { cells: ["Nagabhata I", "Gurjara-Pratihara", "Rajasthan and Malwa", "Held back the Arabs"] },
          { cells: ["Nagabhata II", "Gurjara-Pratihara", "Rajasthan, then Kannauj", "Took Kannauj"] },
          { cells: ["Mihira Bhoja", "Gurjara-Pratihara", "Kannauj", "Greatest Pratihara; the Gwalior inscription"] },
          { cells: ["Dantidurga", "Rashtrakuta", "Deccan", "Founded the line; hiranya-garbha ritual"] },
          { cells: ["Harichandra", "Gurjara-Pratihara", "Rajasthan", "A Brahmana who took up arms"], pyqExampleId: "00c16c43-dcab-4b6b-80bd-b92b858efb4d" },
          { cells: ["Mayurasharman", "Kadamba", "Karnataka", "A Brahmana who took up arms"] },
        ],
      },
      pyqExampleId: "bbe91214-f649-4e12-b963-ba8083e3be23",
      selfCheckExample: {
        prompt: "Name the three dynasties of the tripartite struggle and the region each came from.",
        steps: [
          "The Palas came from the east, Bengal and Bihar.",
          "The Gurjara-Pratiharas came from the west, Rajasthan and Malwa.",
          "The Rashtrakutas came from the south, the Deccan.",
        ],
        answer: "Palas: Bengal and Bihar. Pratiharas: Rajasthan and Malwa. Rashtrakutas: the Deccan.",
      },
      practiceSet: [
        { prompt: "Which Pala king placed Chakrayudha on the throne of Kannauj?", answer: "Dharmapala" },
        { prompt: "Which Gurjara-Pratihara king captured Kannauj?", answer: "Nagabhata II" },
        { prompt: "Who founded the Rashtrakuta dynasty?", answer: "Dantidurga" },
        { prompt: "Which Kadamba founder was a Brahmana who set up a kingdom in Karnataka?", answer: "Mayurasharman" },
        { prompt: "Which Pratihara king held back the Arab armies?", answer: "Nagabhata I" },
      ],
      traps: [
        {
          title: "Yashovarman came before the struggle",
          body: "Yashovarman ruled Kannauj in the early eighth century, before the three dynasties fought over it. He is not one of the three sides.",
        },
        {
          title: "Harichandra is Rajasthan, Mayurasharman is Karnataka",
          body: "Both were Brahmanas who took up arms. **Harichandra** set up a Pratihara kingdom in **Rajasthan**; **Mayurasharman** set up the Kadamba kingdom in **Karnataka**. Do not swap the states.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmekn-cholas",
      name: "The Cholas and Queen Didda",
      intuition:
        "The Chola story is a father and son: Rajaraja I built the empire and the great temple, and Rajendra I carried it across the sea. Kashmir gives SSC its queen of the period, Didda.",
      definition:
        "- **Vijayalaya** began the imperial Chola line in the mid-ninth century by taking **Thanjavur**.\n" +
        "- **Rajaraja I** (985 to 1014) is counted the most powerful Chola: he conquered much of south India and northern Sri Lanka, built a navy and raised the **Brihadisvara temple** at Thanjavur.\n" +
        "- **Rajendra I** (1014 to 1044), his son, marched to the **Ganga**, built a new capital, **Gangaikondacholapuram**, and sent a navy against **Srivijaya** in Southeast Asia.\n" +
        "- **Kulottunga I**, from 1070, joined the Chola and Eastern Chalukya lines.\n\n" +
        "**Queen Didda** ruled **Kashmir** in her own name from **980 to 1003**, after years as regent. Her reign is told in **Kalhana's Rajatarangini**, the twelfth-century chronicle of Kashmir's kings.",
      table: {
        columns: ["Ruler", "Reign", "Kingdom", "Remember for"],
        rows: [
          { cells: ["Vijayalaya", "Mid-ninth century", "Chola", "Took Thanjavur; began the line"] },
          { cells: ["Rajaraja I", "985 to 1014", "Chola", "Most powerful Chola; Brihadisvara temple"], pyqExampleId: "6c418673-9357-457a-9136-98ce9ac426ed" },
          { cells: ["Rajendra I", "1014 to 1044", "Chola", "Gangaikondacholapuram; navy to Srivijaya"] },
          { cells: ["Kulottunga I", "From 1070", "Chola", "Joined the Chola and Chalukya lines"] },
          { cells: ["Didda", "980 to 1003", "Kashmir", "Queen; told in the Rajatarangini"], pyqExampleId: "848e3157-8c9f-4dea-926a-57037b336389" },
        ],
      },
      pyqExampleId: "a0e6e84f-180b-4c7a-a493-87591c8b6062",
      selfCheckExample: {
        prompt: "Put Rajendra I, Vijayalaya and Kulottunga I in order of time, and give one fact about each.",
        steps: [
          "Vijayalaya comes first, in the mid-ninth century: he took Thanjavur.",
          "Rajendra I ruled from 1014: he built Gangaikondacholapuram.",
          "Kulottunga I ruled from 1070: he joined the Chola and Eastern Chalukya lines.",
        ],
        answer: "Vijayalaya, then Rajendra I, then Kulottunga I.",
      },
      practiceSet: [
        { prompt: "Which Chola king raised the Brihadisvara temple at Thanjavur?", answer: "Rajaraja I" },
        { prompt: "Which city did Vijayalaya take to begin the imperial Chola line?", answer: "Thanjavur" },
        { prompt: "Against which Southeast Asian kingdom did Rajendra I send a navy?", answer: "Srivijaya" },
        { prompt: "Which Chola king joined the Chola and Eastern Chalukya lines?", answer: "Kulottunga I" },
        { prompt: "Which Chola king led his army to the Ganga?", answer: "Rajendra I" },
      ],
      traps: [
        {
          title: "Rajendra I is the son, not the father",
          body: "**Rajaraja I** came first and built the Thanjavur temple. **Rajendra I** was his son and built Gangaikondacholapuram.",
        },
        {
          title: "Dantidurga and Harsha are not Cholas",
          body: "Dantidurga founded the Rashtrakutas in the Deccan, and Harsha ruled Kannauj in the seventh century. Neither belongs in an answer about the Cholas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmekn-society",
      name: "Land grants and the peoples beyond the villages",
      intuition:
        "Kings needed loyal supporters, so they gave land. Away from the farming villages, many people lived by herding or trading on the move, and SSC asks where each group lived.",
      definition:
        "- From the **seventh century**, kings often rewarded **brahmanas** with **grants of land**, written on **copper plates**. The brahmanas became landholders and backed the king.\n" +
        "- Big landlords and warrior chiefs who served a king were called **samantas**. Some grew strong enough to set up kingdoms of their own.\n\n" +
        "Peoples NCERT describes beyond the settled villages:\n" +
        "- **Gaddis**: shepherds of the **western Himalayas**, who take their flocks up to the high pastures in summer.\n" +
        "- **Banjaras**: the best-known **trader-nomads**, carrying grain to towns and armies in caravans.\n" +
        "- **Gonds**: a large tribe of central India; their land is still called **Gondwana**.\n" +
        "- **Ahoms**: came from present-day **Myanmar** in the **thirteenth century** and set up a kingdom in the **Brahmaputra valley**.",
      table: {
        columns: ["People or term", "Where or what", "Remember for"],
        rows: [
          { cells: ["Land grant", "Land given to brahmanas", "Copper-plate records from the seventh century"] },
          { cells: ["Samanta", "Landlord or warrior chief", "Served a king; some founded kingdoms"] },
          { cells: ["Gaddi", "Western Himalayas", "Shepherds"], pyqExampleId: "7503aff0-7405-49b8-a5d3-6f5759dd92ca" },
          { cells: ["Banjara", "Across north India", "Trader-nomads with caravans"] },
          { cells: ["Gond", "Central India (Gondwana)", "Large tribe with kingdoms of its own"] },
          { cells: ["Ahom", "Brahmaputra valley, Assam", "Came from Myanmar in the thirteenth century"] },
        ],
      },
      pyqExampleId: "ded20b54-b3e1-4021-9f3d-2f983837d3b4",
      selfCheckExample: {
        prompt: "Match the Gaddis, the Banjaras and the Ahoms to what each is known for.",
        steps: [
          "The Gaddis are shepherds of the western Himalayas.",
          "The Banjaras were trader-nomads who moved grain in caravans.",
          "The Ahoms came from Myanmar and ruled in the Brahmaputra valley.",
        ],
        answer: "Gaddis: Himalayan shepherds. Banjaras: trader-nomads. Ahoms: kingdom in the Brahmaputra valley.",
      },
      practiceSet: [
        { prompt: "On what were royal land grants to brahmanas usually recorded?", answer: "Copper plates" },
        { prompt: "What were samantas?", answer: "Big landlords or warrior chiefs who served a king" },
        { prompt: "From which present-day country did the Ahoms come?", answer: "Myanmar" },
        { prompt: "Which group were the best-known trader-nomads of medieval India?", answer: "The Banjaras" },
        { prompt: "Which region of central India is named after the Gonds?", answer: "Gondwana" },
      ],
      traps: [
        {
          title: "The Gaddis are hill shepherds",
          body: "Southern places such as Mysore or Bijapur are decoys. The **Gaddis** graze their flocks in the **western Himalayas**.",
        },
        {
          title: "The Ahoms came from the east",
          body: "The Ahoms migrated from present-day **Myanmar** into Assam. They did not come from Tibet or from the Deccan.",
        },
      ],
    },
  ],
};
