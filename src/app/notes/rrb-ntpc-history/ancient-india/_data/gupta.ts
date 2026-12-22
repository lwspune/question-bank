import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HAN_GUPTA_NOTE: SubtopicNote = {
  subtopicName: "The Guptas and Their Successors",
  title: "The Guptas and Their Successors",
  oneLineDefinition:
    "The Gupta kings from Chandragupta I to Skandagupta, Samudragupta's Prayaga Prashasti, Harsha with his court poet and his southern rival, and the samantas, guilds and Pallava temples of the centuries after the Guptas.",
  whyItMatters:
    "This page holds 10 questions and seven of them are EASY. Four are on the Prayaga Prashasti and the Gupta kings, three on Harsha and three on the age after the Guptas. RRB likes to set the court poets side by side (Harisena, Banabhatta, Ravikirti), so learn each poet with his king.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhangu-kings",
      name: "Gupta kings and the Prayaga Prashasti",
      intuition:
        "Each Gupta king is remembered for one thing: an era, a war, a visitor, a university, a victory over invaders. Samudragupta is remembered most through one long poem in his praise, carved on an older pillar.",
      definition:
        "The Gupta kings in order:\n" +
        "- **Chandragupta I**: began the **Gupta era** in 319 to 320 CE; married the Lichchhavi princess Kumaradevi.\n" +
        "- **Samudragupta**: the great conqueror, called the **Napoleon of India** by V.A. Smith. His coins show him **playing the veena**.\n" +
        "- **Chandragupta II** (Vikramaditya): the Chinese pilgrim **Fa-Hien** (Faxian) visited in his reign; **Kalidasa** is placed at his court.\n" +
        "- **Kumaragupta I**: **Nalanda** was founded under his patronage in the 5th century CE.\n" +
        "- **Skandagupta**: held back the **Hunas**.\n\n" +
        "The **Prayaga Prashasti** (Allahabad Pillar inscription):\n" +
        "- Composed in **Sanskrit** by **Harisena**, Samudragupta's court poet, and carved on an **Ashokan pillar** at Prayaga (Allahabad).\n" +
        "- It lists Samudragupta's **conquests** and likens him to four gods: **Kubera** (Dhanada, god of **wealth**), **Varuna**, **Indra** and **Yama** (Antaka).",
      table: {
        columns: ["King", "Remember for"],
        rows: [
          { cells: ["Chandragupta I", "Gupta era, 319 to 320 CE"] },
          { cells: ["Samudragupta", "Conquests; Prayaga Prashasti by Harisena; veena coins"], pyqExampleId: "23b2c7b7-e325-4937-a8c7-ee08d2ecfbc2" },
          { cells: ["Chandragupta II", "Fa-Hien's visit; Kalidasa"] },
          { cells: ["Kumaragupta I", "Nalanda founded"], pyqExampleId: "42352aa1-be56-44a6-9748-65385d607783" },
          { cells: ["Skandagupta", "Held back the Hunas"] },
        ],
      },
      pyqExampleId: "30c0d6d9-9dec-4243-9c77-075c3d816eab",
      selfCheckExample: {
        prompt: "Which Gupta king appears on his coins playing the veena, and which historian called him the Napoleon of India?",
        steps: [
          "The veena coins belong to the conqueror Samudragupta.",
          "V.A. Smith compared his wars to Napoleon's.",
        ],
        answer: "Samudragupta; V.A. Smith.",
      },
      practiceSet: [
        { prompt: "Which Gupta ruler began the Gupta era in 319 to 320 CE?", answer: "Chandragupta I" },
        { prompt: "Which Chinese pilgrim visited India in the reign of Chandragupta II?", answer: "Fa-Hien (Faxian)" },
        { prompt: "Which Gupta king held back the Hunas?", answer: "Skandagupta" },
        { prompt: "In which language is the Prayaga Prashasti written?", answer: "Sanskrit" },
        { prompt: "On whose older pillar was the Prayaga Prashasti carved?", answer: "Ashoka's" },
      ],
      traps: [
        {
          title: "One inscription, one king",
          body: "The **Prayaga Prashasti** praises **Samudragupta**. The **Junagadh** inscription praises Rudradaman, and the **Aihole** inscription Pulakesin II.",
        },
        {
          title: "Harisena wrote the Prashasti",
          body: "The Prayaga Prashasti is by **Harisena**. **Banabhatta** wrote for Harsha, and **Kalidasa** and **Vishakhadatta** wrote plays, not this inscription.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhangu-harsha",
      name: "Harsha and his rival in the south",
      intuition:
        "Harsha ruled the north from Kannauj in the 7th century, and we know him well because his court poet wrote his life and a Chinese pilgrim stayed with him. His push south was stopped at the Narmada by a Chalukya king whose own poet recorded the win.",
      definition:
        "**Harshavardhana** (606 to 647 CE), of the Pushyabhuti (Vardhana) family:\n" +
        "- Capital first **Thanesar**, then **Kannauj**.\n" +
        "- His court poet **Banabhatta** wrote the **Harshacharita** (Harsha's life, in Sanskrit) and **Kadambari**.\n" +
        "- Harsha himself wrote three Sanskrit plays: **Ratnavali**, **Nagananda** and **Priyadarshika**.\n" +
        "- The Chinese pilgrim **Hiuen Tsang** (Xuanzang) stayed at his court and studied at **Nalanda**.\n\n" +
        "The south:\n" +
        "- **Pulakesin II**, of the **Chalukyas of Badami** (Vatapi), defeated Harsha on the banks of the **Narmada**. His **Aihole inscription** was composed by the poet **Ravikirti**.\n" +
        "- The Pallava king **Narasimhavarman I** later defeated Pulakesin II and took Vatapi.",
      table: {
        columns: ["Person", "Remember for"],
        rows: [
          { cells: ["Harsha", "Thanesar, then Kannauj; wrote Ratnavali and Nagananda"] },
          { cells: ["Banabhatta", "Harsha's court poet; Harshacharita, Kadambari"], pyqExampleId: "7081fdaf-e30f-44e0-a730-3fc531513dab" },
          { cells: ["Hiuen Tsang", "Chinese pilgrim at Harsha's court; studied at Nalanda"] },
          { cells: ["Pulakesin II", "Chalukya of Badami; stopped Harsha at the Narmada"] },
          { cells: ["Ravikirti", "Wrote the Aihole inscription of Pulakesin II"] },
          { cells: ["Narasimhavarman I", "Pallava king who took Vatapi"] },
        ],
      },
      pyqExampleId: "a0430470-e80a-407e-bdf5-4c6f30e4b78e",
      selfCheckExample: {
        prompt: "Name two plays that Harsha wrote himself, and the Chinese pilgrim who stayed at his court.",
        steps: [
          "Harsha's own plays are Ratnavali, Nagananda and Priyadarshika.",
          "The pilgrim was Hiuen Tsang (Xuanzang).",
        ],
        answer: "Any two of Ratnavali, Nagananda and Priyadarshika; Hiuen Tsang.",
      },
      practiceSet: [
        { prompt: "Which city became Harsha's capital after Thanesar?", answer: "Kannauj" },
        { prompt: "Who composed the Aihole inscription?", answer: "Ravikirti" },
        { prompt: "Which Pallava king took Vatapi from the Chalukyas?", answer: "Narasimhavarman I" },
        { prompt: "At which centre of learning did Hiuen Tsang study?", answer: "Nalanda" },
        { prompt: "Besides the Harshacharita, which prose work did Banabhatta write?", answer: "Kadambari" },
      ],
      traps: [
        {
          title: "Three poets, three kings",
          body: "**Harisena** wrote for Samudragupta, **Banabhatta** for Harsha and **Ravikirti** for Pulakesin II. Each option list mixes them.",
        },
        {
          title: "The Narmada battle went to Pulakesin",
          body: "On the **Narmada**, **Pulakesin II** beat Harsha. Other Chalukya names in the options, such as Mangalesha or Kirttivarman I, came before him.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhangu-society",
      name: "Post-Gupta society and Pallava temples",
      intuition:
        "After the Guptas, kings paid officials and priests in land rather than cash. Those who held the land became local lords, while traders and craftsmen organised themselves in guilds. In the south, the Pallavas moved from cutting temples out of rock to building them in stone.",
      definition:
        "Society:\n" +
        "- Kings granted land: an **agrahara** was land given to Brahmanas.\n" +
        "- The **samantas** were subordinate chiefs who held land under the king and owed him tribute and soldiers: the **feudal lords** of the age.\n" +
        "- **Shrenis** were **guilds** of merchants and craftsmen. They **regulated trade and crafts**, fixed standards and prices, and took deposits like banks.\n\n" +
        "Temples:\n" +
        "- Gupta age: early stone temples such as the **Dashavatara temple** at Deogarh (Uttar Pradesh).\n" +
        "- Pallavas: the monolithic **rathas** at Mahabalipuram (**Narasimhavarman I**); the **Shore Temple** at Mahabalipuram and the **Kailasanatha temple** at **Kanchipuram** (both **Narasimhavarman II**, also called Rajasimha, about 8th century CE). The Kailasanatha is built mainly of **sandstone**, with granite only in its base.\n" +
        "- **Vaikuntha Perumal** temple at Kanchipuram: **Nandivarman II**.",
      table: {
        columns: ["Term or temple", "Meaning or builder"],
        rows: [
          { cells: ["Agrahara", "Land granted to Brahmanas"] },
          { cells: ["Shreni", "Guild that regulated trade and crafts"], pyqExampleId: "95ccdb0b-5a8b-46c4-9074-0c2841311642" },
          { cells: ["Rathas, Mahabalipuram", "Narasimhavarman I"] },
          { cells: ["Shore Temple, Mahabalipuram", "Narasimhavarman II (Rajasimha)"] },
          { cells: ["Kailasanatha, Kanchipuram", "Narasimhavarman II; sandstone"], pyqExampleId: "26e6a56a-8d24-46fe-8edf-a97e6e9afb5a" },
          { cells: ["Vaikuntha Perumal, Kanchipuram", "Nandivarman II"] },
        ],
      },
      pyqExampleId: "f3605557-44a4-4aec-8733-9abfd4d9d630",
      selfCheckExample: {
        prompt: "Which Pallava king built the Shore Temple at Mahabalipuram, and what is his other name?",
        steps: [
          "The structural temples of Mahabalipuram and Kanchipuram belong to the later Pallava king Narasimhavarman II.",
          "He is also called Rajasimha.",
        ],
        answer: "Narasimhavarman II, also called Rajasimha.",
      },
      practiceSet: [
        { prompt: "What was an agrahara?", answer: "Land granted to Brahmanas" },
        { prompt: "Which Pallava king had the monolithic rathas of Mahabalipuram cut?", answer: "Narasimhavarman I" },
        { prompt: "Where is the Gupta-age Dashavatara temple?", answer: "Deogarh, Uttar Pradesh" },
        { prompt: "Which Pallava king built the Vaikuntha Perumal temple at Kanchipuram?", answer: "Nandivarman II" },
        { prompt: "What were the shrenis of ancient India?", answer: "Guilds of merchants and craftsmen" },
      ],
      traps: [
        {
          title: "Kailasanatha and Kailasa are two temples",
          body: "The **Kailasanatha** at **Kanchipuram** is a Pallava stone temple. The **Kailasa** at **Ellora** was cut from the rock by the Rashtrakutas.",
        },
        {
          title: "Samantas were lords, not farmers",
          body: "A **samanta** held land and owed the king tribute and soldiers. Farmers worked the land under him, and priests received agrahara grants.",
        },
        {
          title: "Guilds ran trade, not armies",
          body: "**Shrenis** organised **trade and crafts**. Administration and military service belonged to the king's officials.",
        },
      ],
    },
  ],
};
