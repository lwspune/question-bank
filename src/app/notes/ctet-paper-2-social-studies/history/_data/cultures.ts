import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_CULTURES_NOTE: SubtopicNote = {
  subtopicName: "Social Change and Regional Cultures",
  title: "Social Change and Regional Cultures",
  oneLineDefinition:
    "Between the seventh and eighteenth centuries tribes built states, devotional saints questioned privilege by birth, regions grew their own languages, dances, paintings and temples, and towns such as Hampi and Masulipatnam flourished.",
  whyItMatters:
    "18 questions: four each from the 15 December 2024 and 8 February 2026 papers, three each from January 2024 and 7 February 2026, two from 1 March 2026, and one each from August 2023 and 14 December 2024. The papers ask about tribal societies and the Ahom, Gond and Maratha states, the bhakti and Sufi saints, the six classical dances, regional sources and Bengal temples, Hampi, and the port of Masulipatnam. Many items are claim-and-evidence or Assertion-Reason sets.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhicu-tribes",
      name: "Tribes and the states they built: Ahoms, Gonds, Marathas",
      intuition:
        "Tribes were not cut off from kingdoms. Some lived by forest and field on their own terms, and some built states strong enough to fight the Mughals.",
      definition:
        "- **Tribal societies** did not follow the social rules of the brahmanas and were not divided into many unequal classes: there is **very little hierarchy** among them. Members were united by **kinship**. **Land, forests, grasslands and water** were regarded as the wealth of the whole tribe and shared by all. Tribes have rich cultural traditions: their own **languages, music** and religion.\n" +
        "- Tribal people **did not keep written records**; they preserved customs and history through **oral traditions**. So historians, who lean on written sources, know less about them.\n" +
        "- Tribes and **varna-based society did interact**, and each changed the other over time. Some tribes rejected both the **caste system** and orthodox Hinduism; some built large states, which brought them into conflict with bigger kingdoms.\n" +
        "- **Gonds**: their kingdom of **Garha Katanga** was rich and strong; it was divided into **garhs**, each controlled by a Gond clan and divided further into units of **84 villages** called **chaurasi**. In **1565** the Mughals attacked Garha Katanga and defeated **Rani Durgawati**.\n" +
        "- **Ahoms**: migrated to the **Brahmaputra valley** from present-day **Myanmar** in the **thirteenth century**, suppressed the older landlords (**bhuiyans**) and built a **large state**. They used **firearms** from the 1530s and by the 1660s made **high-quality gunpowder and cannons**. The state depended on **forced labour** from the **paiks**. In **1662 the Mughals under Mir Jumla attacked and defeated the Ahoms**, though they could not keep control.\n" +
        "- **Marathas**: **Shivaji** carved out a stable kingdom with the support of powerful warrior families called **deshmukhs**. Groups of highly mobile **peasant pastoralists** called **kunbis** were the **backbone of the Maratha army**.",
      table: {
        columns: ["Group", "Where", "Remember"],
        rows: [
          { cells: ["Ahoms", "Brahmaputra valley (Assam)", "Came from Myanmar in the 13th century; firearms; paiks"] },
          {
            cells: ["Gonds", "Gondwana (central India)", "Garha Katanga; garhs divided into chaurasi units of 84 villages"],
            pyqExampleId: "a7e81859-01e2-4bcb-9b7d-2f263a029bb7",
            noteAmber: "Paper II, 8 February 2026: varna society DID interact with tribes, so the 'no interaction' claim is false.",
          },
          {
            cells: ["Marathas", "Maharashtra", "Deshmukh warrior families; kunbi peasant pastoralists"],
            pyqExampleId: "ec449703-5a73-4dc1-85f8-705ba1a350f7",
            noteAmber: "Paper II, 7 February 2026: all four statements on deshmukhs and kunbis were true.",
          },
          { cells: ["Tribes in general", "Across the subcontinent", "Little hierarchy; kinship; oral traditions; shared land and forests"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A historian wants to write about a forest tribe of the fifteenth century but finds no chronicle written by the tribe. Why, and where else can she look?",
        steps: [
          "Tribal people did not keep written records.",
          "They preserved their customs and history in rich oral traditions, so she can turn to these.",
        ],
        answer: "The tribe kept no written records; she can use its oral traditions",
      },
      practiceSet: [
        { prompt: "From where did the Ahoms come to the Brahmaputra valley?", answer: "From present-day Myanmar" },
        { prompt: "What were the highly mobile Maratha peasant pastoralists called?", answer: "Kunbis" },
        { prompt: "What were the powerful Maratha warrior families called?", answer: "Deshmukhs" },
        { prompt: "Which Gond kingdom did the Mughals attack in 1565?", answer: "Garha Katanga" },
      ],
      pyqExampleId: "8d012703-dfca-4091-a5c8-b6b1c931a3cb",
      traps: [
        {
          title: "1662 was a Mughal victory",
          body: "A claim that the Ahoms defeated the Mughals in 1662 is false and cannot be evidence that they built a large state. Firearms, gunpowder, cannons and the paik system can.",
        },
        {
          title: "Tribes were not isolated",
          body: "Options saying tribes lived in total seclusion, or that caste society never dealt with them, are wrong. They interacted and changed each other.",
        },
        {
          title: "Little hierarchy, much diversity",
          body: "Tribal societies are very diverse. What is distinctive is that there is very little hierarchy among them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhicu-devotion",
      name: "Devotional paths: bhakti saints, Sikhs and Sufis",
      intuition:
        "If God loves every devotee, then birth in a high caste counts for nothing. The saints said this in songs that anyone could sing.",
      definition:
        "- Before this period many people believed that birth in a 'noble' family or a 'high' caste brought special **privileges**. From about the **seventh century**, devotional saints **questioned the idea that social privileges come from birth**.\n" +
        "- In Tamil Nadu the **Nayanars** (devotees of Shiva) and **Alvars** (devotees of Vishnu) came from all castes, including those considered 'untouchable'.\n" +
        "- In Karnataka, **Basavanna** led the **Virashaiva** movement in the twelfth century, against caste and the ill-treatment of women.\n" +
        "- In Maharashtra, saints from the thirteenth to the seventeenth century (**Jnaneshwar, Namdev, Eknath, Tukaram**, and women such as **Sakhubai**) wrote **abhangs** in Marathi, centred on the god **Vitthala** at Pandharpur. **Chokhamela** and his son **Karmamela**, of the 'untouchable' **Mahar** caste, sang against caste. Karmamela's abhang 'You made us low caste...' openly protests it.\n" +
        "- **Mirabai**, a Rajput princess, was a devotee of **Krishna** and a disciple of **Ravidas**.\n" +
        "- **Guru Nanak** set up a centre at Kartarpur with a common kitchen (**langar**). By the early seventeenth century the town of **Ramdaspur** (Amritsar) had grown around the central gurdwara, the **Harmandar Sahib**.\n" +
        "- **Sufis** were **Muslim mystics**. They **rejected outward religiosity** and stressed love and devotion to God and **compassion towards all fellow human beings**.",
      table: {
        columns: ["Saint or group", "Region", "Remember"],
        rows: [
          {
            cells: ["Nayanars and Alvars", "Tamil Nadu", "From the seventh century; questioned privilege by birth"],
            pyqExampleId: "84ff7e12-a820-4d90-a9e6-db86c2048524",
            noteAmber: "Paper II, January 2024: the idea questioned was that social privileges come from birth.",
          },
          { cells: ["Basavanna", "Karnataka", "Virashaiva movement, twelfth century"] },
          { cells: ["Chokhamela and Karmamela", "Maharashtra", "Mahar saints; abhangs against caste"] },
          { cells: ["Mirabai", "Rajasthan", "Rajput princess; devotee of Krishna"] },
          {
            cells: ["Guru Nanak and the Sikh Gurus", "Punjab", "Langar; Ramdaspur around the Harmandar Sahib"],
            pyqExampleId: "a7d4e1bd-71be-40fb-aed7-f105e945e87a",
            noteAmber: "Paper II, 7 February 2026: temples, Ramdaspur and the Sufis support the assertion; 'history is only battles' does not.",
          },
          { cells: ["Sufis", "Across the subcontinent", "Muslim mystics; compassion for all"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two Tamil saints of the eighth century sing in temples: one praises Shiva, the other Vishnu. What is each kind of saint called, and what did both reject?",
        steps: [
          "Tamil devotees of Shiva were the Nayanars; devotees of Vishnu were the Alvars.",
          "Both came from all castes and questioned the idea that privilege comes from birth.",
        ],
        answer: "A Nayanar and an Alvar; both rejected privilege by birth",
      },
      practiceSet: [
        { prompt: "Which town grew around the Harmandar Sahib?", answer: "Ramdaspur (Amritsar)" },
        { prompt: "Which movement did Basavanna lead?", answer: "The Virashaiva movement" },
        { prompt: "What is a langar?", answer: "A common kitchen where all eat together" },
        { prompt: "What did the Sufis reject?", answer: "Outward religiosity" },
      ],
      pyqExampleId: "de936d65-915a-46d8-89bb-dade637c7fdc",
      traps: [
        {
          title: "The son, not the father",
          body: "The abhang 'You made us low caste' is Karmamela's. His father Chokhamela is the decoy in the options.",
        },
        {
          title: "Saints questioned birth, not rebirth",
          body: "What they rejected was privilege by birth. Options about 'only humans are reborn' misstate the belief and are not the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhicu-arts",
      name: "Regional cultures: dance, painting, temples and sources",
      intuition:
        "Each region grew its own way of telling stories: in dance, in small bright paintings, in temple shapes copied from village huts.",
      definition:
        "- **Kathak** comes from the **kathaks**, storytellers in the temples of north India. It grew with the bhakti movement, was performed at the **Mughal** court, and grew under **Wajid Ali Shah**, the last nawab of Awadh. It has two traditions (gharanas): **Jaipur and Lucknow**.\n" +
        "- After **Independence** six dance forms were recognised as **classical**: **Bharatanatyam, Kathak, Kathakali, Odissi, Kuchipudi and Manipuri**. Bihu and Bhangra are folk dances.\n" +
        "- **Miniature paintings** are small paintings in water colour on cloth or paper. In the Himalayan foothills a bold style called **Basohli** grew; **Bhanudatta's Rasamanjari** was a favourite text to paint. The **Kangra** school followed in the mid-eighteenth century.\n" +
        "- In **Bengal**, local landowners and groups built temples to show both their **piety and their power**. Many modest brick and terracotta temples **copied the thatched huts**: the double-roofed (**dochala**) and four-roofed (**chauchala**) shapes.\n" +
        "- In **Kerala**, temple theatre traditions told stories taken from the Sanskrit epics. In the **Maratha** region, popular tales were told and sung.\n" +
        "- A **primary source** comes from the time being studied: stories, tales and paintings of the seventeenth and eighteenth centuries are primary sources for that period; a dancer's costume of today is not.\n" +
        "- Colonial rule introduced new art forms, styles and techniques, and Indian artists **creatively adapted** them for local patrons and markets.",
      table: {
        columns: ["Art or source", "Region", "Remember"],
        rows: [
          { cells: ["Kathak", "North India", "Jaipur and Lucknow gharanas; Mughal court; Wajid Ali Shah"] },
          { cells: ["Basohli painting", "Himalayan foothills", "Bold style; Bhanudatta's Rasamanjari"] },
          {
            cells: ["Dochala and chauchala temples", "Bengal", "Copied double-roofed and four-roofed huts; piety and power"],
          },
          {
            cells: ["Temple theatre", "Kerala", "Stories from the Sanskrit epics; a primary source for its period"],
            pyqExampleId: "d3714c1d-9aa8-4946-a70e-c1eeb4af20e6",
            noteAmber: "Paper II, 15 December 2024: a modern dancer's costume is not a primary source for the seventeenth century.",
          },
          { cells: ["Six classical dances", "All India", "Bharatanatyam, Kathak, Kathakali, Odissi, Kuchipudi, Manipuri"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "For a project on eighteenth-century Rajasthan, a student collects: (1) a court painting of that century, (2) a folk song recorded last year, (3) a letter written by a raja in 1760. Which are primary sources for the period?",
        steps: [
          "A primary source comes from the time being studied.",
          "The painting and the 1760 letter are from the eighteenth century; the recording of last year is not.",
        ],
        answer: "The painting and the 1760 letter",
      },
      practiceSet: [
        { prompt: "What were the storytellers of north Indian temples called?", answer: "Kathaks" },
        { prompt: "Name the two gharanas of Kathak.", answer: "Jaipur and Lucknow" },
        { prompt: "What is a dochala temple?", answer: "A Bengal temple with a double-roofed shape copied from thatched huts" },
        { prompt: "What is a chauchala temple?", answer: "A Bengal temple with a four-roofed shape copied from thatched huts" },
      ],
      pyqExampleId: "784ff055-a6c4-4150-a9d2-85baedf97bba",
      traps: [
        {
          title: "Folk dances are the decoys",
          body: "In the classical list, any option with Bihu or Bhangra is wrong. Learn the six as a set.",
        },
        {
          title: "Primary means from that time",
          body: "Something made today, even about an old art, is not a primary source for the past.",
        },
        {
          title: "Both piety and power",
          body: "Bengal's temples showed devotion and status at once, and copied both hut shapes. Do not drop one of the pair.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhicu-towns",
      name: "Temple towns, Hampi and the port of Masulipatnam",
      intuition:
        "A town could grow around a temple, a palace or a port. Each kind tells a different story of who lived there and why.",
      definition:
        "- **Temples were often central to the economy and society**: rulers built them, and priests, workers, artisans and traders settled around them, so **temple towns** grew.\n" +
        "- The **Periyapuranam**, a twelfth-century **Tamil** work, gives glimpses of the lives of **ordinary men and women**, such as a settlement of Pulaiyas.\n" +
        "- **Hampi**, in the **Krishna-Tungabhadra** basin, was the centre of the **Vijayanagara** empire, founded in **1336**. It was strongly fortified, and no mortar was used in its walls. Its **temples were the hub of cultural activities**: **devadasis** (temple dancers) performed before the **deity, royalty and the masses** in the many-pillared halls. The **Mahanavami** festival, known today as **Navaratri** in the south, was one of its most important festivals. Hampi fell into ruin after Vijayanagara's defeat in **1565** by the Deccani Sultans.\n" +
        "- **Masulipatnam** (Machlipatnam), on the delta of the **Krishna**, was a centre of intense activity in the seventeenth century, where Dutch and English companies competed.",
      table: {
        columns: ["Place or source", "Remember"],
        rows: [
          {
            cells: ["Periyapuranam", "Twelfth-century Tamil work on the lives of ordinary people"],
            pyqExampleId: "462ca247-fe79-4844-84fd-ce0486657ea7",
            noteAmber: "Paper II, January 2024: the Periyapuranam informs us about ordinary men and women.",
          },
          { cells: ["Hampi", "Vijayanagara capital, founded 1336; fell into ruin after 1565"] },
          { cells: ["Devadasis at Hampi", "Danced before the deity, royalty AND the masses"] },
          { cells: ["Mahanavami", "Hampi's great festival; Navaratri today"] },
          {
            cells: ["Masulipatnam", "Seventeenth-century port on the Krishna delta"],
            pyqExampleId: "8598feb9-7080-4465-8d7f-ebefff37091e",
            noteAmber: "Paper II, 15 December 2024: Krishna, not the Kaveri, Godavari or Hugli.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A town grows up because a king builds a huge temple and then priests, sculptors, cooks and traders come to live around it. What kind of town is this, and what does it show about temples of the time?",
        steps: [
          "A town that grows around a temple is a temple town.",
          "It shows that temples were central to the economy and society, not only places of worship.",
        ],
        answer: "A temple town; temples were central to the economy and society",
      },
      practiceSet: [
        { prompt: "In which river basin was Hampi?", answer: "The Krishna-Tungabhadra basin" },
        { prompt: "In which year was the Vijayanagara empire founded?", answer: "1336" },
        { prompt: "Who defeated Vijayanagara in 1565?", answer: "The Deccani Sultans" },
        { prompt: "In which language is the Periyapuranam written?", answer: "Tamil" },
      ],
      pyqExampleId: "af2717be-ea79-4f1e-aa21-c5fa3c474929",
      traps: [
        {
          title: "The masses watched too",
          body: "A statement that devadasis danced before the deity and royalty but NOT the masses is false. They performed before all three.",
        },
        {
          title: "Inscriptions tell of kings, the Periyapuranam of ordinary people",
          body: "When asked whom the Periyapuranam informs us about, pick ordinary men and women, not kings, scholars or soldiers.",
        },
      ],
    },
  ],
};
