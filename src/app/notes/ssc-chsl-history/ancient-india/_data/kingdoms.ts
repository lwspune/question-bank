import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HAN_KINGDOMS_NOTE: SubtopicNote = {
  subtopicName: "Kingdoms, Empires and Their Writers",
  title: "Kingdoms, Empires and Their Writers",
  oneLineDefinition:
    "The mahajanapadas and how Magadha rose above them, the empires from the Mauryas to the Pallavas with the foreign visitors who saw them, and the court poets who wrote for kings.",
  whyItMatters:
    "Nine questions in the bank, eight of them from the 2025 shifts. Four ask about the mahajanapadas and the rise of Magadha, three about a dynasty or a foreign visitor, and two about a court poet. Fix each king to his century and most wrong options fall away by date alone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhankg-magadha",
      name: "Mahajanapadas and the rise of Magadha",
      intuition:
        "Around the sixth century BCE northern India was split into sixteen big states. Learn each with its capital, then follow Magadha as four dynasties in a row turned it into an empire.",
      definition:
        "- The Buddhist text **Anguttara Nikaya** names **sixteen mahajanapadas**.\n" +
        "- **Magadha** won because it had **iron mines** close by, fertile land on the Ganga, **elephants** in its forests and rivers for moving troops and goods.\n\n" +
        "Magadha's dynasties in order:\n" +
        "- **Haryanka**: **Bimbisara** and his son **Ajatashatru** ruled from **Rajagriha**. **Udayin** made **Pataliputra** the capital.\n" +
        "- **Shishunaga**: **Shishunaga** crushed **Avanti**, Magadha's great rival, and joined it to Magadha.\n" +
        "- **Nanda**: **Mahapadma Nanda** founded the line in the **4th century BCE**; **Dhana Nanda** was the last.\n" +
        "- **Maurya**: **Chandragupta Maurya** overthrew the Nandas in about **321 BCE**.\n\n" +
        "The four Buddhist councils:\n" +
        "- **First**: Rajagriha, under **Ajatashatru**.\n" +
        "- **Second**: Vaishali, under the Shishunaga king **Kalashoka**.\n" +
        "- **Third**: Pataliputra, under **Ashoka**.\n" +
        "- **Fourth**: Kashmir, under **Kanishka**.",
      table: {
        columns: ["Mahajanapada", "Capital", "Region today"],
        rows: [
          { cells: ["Magadha", "Rajagriha, later Pataliputra", "South Bihar"], pyqExampleId: "70540bda-f179-436f-b2ea-08f95ff77f81" },
          { cells: ["Gandhara", "Taxila", "North-west Pakistan"] },
          { cells: ["Avanti", "Ujjayini", "Malwa, Madhya Pradesh"], pyqExampleId: "0c76160f-4b6c-4e4c-8ce9-9e56cd752ff3" },
          { cells: ["Kosala", "Shravasti", "Awadh, Uttar Pradesh"] },
          { cells: ["Vatsa", "Kaushambi", "Near Prayagraj, Uttar Pradesh"] },
          { cells: ["Vajji", "Vaishali", "North Bihar"] },
          { cells: ["Anga", "Champa", "East Bihar"] },
          { cells: ["Kuru", "Indraprastha", "Around Delhi"] },
          { cells: ["Matsya", "Viratnagar", "Around Jaipur, Rajasthan"] },
        ],
      },
      pyqExampleId: "fa22bcc2-2cd6-47d7-bdca-2854972ceead",
      selfCheckExample: {
        prompt: "Put these Magadha dynasties in order of time: Nanda, Haryanka, Maurya, Shishunaga.",
        steps: [
          "The Haryankas (Bimbisara, Ajatashatru) came first, then the Shishunagas.",
          "The Nandas followed, and Chandragupta Maurya overthrew the last Nanda.",
        ],
        answer: "Haryanka, Shishunaga, Nanda, Maurya",
      },
      practiceSet: [
        { prompt: "What was the capital of the Kosala mahajanapada?", answer: "Shravasti" },
        { prompt: "Which Haryanka ruler made Pataliputra the capital of Magadha?", answer: "Udayin" },
        { prompt: "Where was the second Buddhist council held?", answer: "Vaishali" },
        { prompt: "Which Buddhist text lists the sixteen mahajanapadas?", answer: "The Anguttara Nikaya" },
        { prompt: "Which mahajanapada had Kaushambi as its capital?", answer: "Vatsa" },
      ],
      traps: [
        {
          title: "Rajagriha came before Pataliputra",
          body: "Bimbisara and Ajatashatru ruled from **Rajagriha** (Rajgir). Pataliputra became the capital only under **Udayin**. Both answers point to **Magadha**.",
        },
        {
          title: "Ashoka took Kalinga, Shishunaga took Avanti",
          body: "A question on Shishunaga's great deed wants the conquest of **Avanti**. The Kalinga war belongs to **Ashoka**, three dynasties later.",
        },
        {
          title: "The first council was under Ajatashatru",
          body: "The council right after the Buddha's death met at **Rajagriha** under **Ajatashatru**. Ashoka called the **third** council, at Pataliputra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhankg-visitors",
      name: "Empires in order and the visitors who saw them",
      intuition:
        "A foreign visitor question is a dating question. Pin each visitor to the king he met, and the century in the stem tells you which name to pick.",
      definition:
        "The empires in order:\n" +
        "- **Mauryas**: **Chandragupta Maurya** (from about 321 BCE), **Bindusara** and **Ashoka**, who fought the **Kalinga war** in about **261 BCE**.\n" +
        "- **Guptas**: **Chandragupta I** (from about 320 CE), **Samudragupta** and **Chandragupta II**, also called **Vikramaditya**.\n" +
        "- **Harshavardhana** (606 to 647 CE) ruled from **Kannauj**. The Chalukya king **Pulakeshin II** stopped him at the **Narmada**.\n" +
        "- **Pallavas of Kanchipuram**: textbooks name **Simhavishnu** (late 6th century CE) as the founder. His son **Mahendravarman I** and grandson **Narasimhavarman I** followed; Narasimhavarman I defeated Pulakeshin II and took Vatapi in **642 CE**.\n\n" +
        "**Megasthenes** was the ambassador of **Seleucus Nicator**, the Greek ruler of West Asia, at Chandragupta Maurya's court in Pataliputra. He wrote the **Indica**.",
      table: {
        columns: ["Visitor", "From", "Came in the time of", "Remember"],
        rows: [
          { cells: ["Megasthenes", "Greek, sent by Seleucus Nicator", "Chandragupta Maurya, 4th century BCE", "Wrote the Indica"], pyqExampleId: "e632c5a1-2142-41bc-9f11-2c9444638b15" },
          { cells: ["Faxian (Fa-Hien)", "China", "Chandragupta II, early 5th century CE", "A Buddhist pilgrim"] },
          { cells: ["Xuanzang (Hiuen Tsang)", "China", "Harshavardhana, 7th century CE", "Studied at Nalanda"] },
          { cells: ["I-tsing", "China", "Late 7th century CE", "Also studied at Nalanda"] },
          { cells: ["Al-Biruni", "Central Asia, with Mahmud of Ghazni", "11th century CE", "Wrote the Kitab-ul-Hind"] },
          { cells: ["Marco Polo", "Venice", "Late 13th century CE", "Visited the south Indian coast"] },
        ],
      },
      pyqExampleId: "5f47d3bb-1e32-4b16-8bca-e2a39d381a4c",
      selfCheckExample: {
        prompt: "Faxian and Xuanzang were both Chinese pilgrims. Which Indian king did each one see?",
        steps: [
          "Faxian came in the early fifth century, under the Gupta king Chandragupta II.",
          "Xuanzang came in the seventh century, under Harshavardhana.",
        ],
        answer: "Faxian saw Chandragupta II; Xuanzang saw Harshavardhana",
      },
      practiceSet: [
        { prompt: "Which Greek ruler sent Megasthenes to India?", answer: "Seleucus Nicator" },
        { prompt: "Which book did Megasthenes write about India?", answer: "The Indica" },
        { prompt: "Which Pallava king took Vatapi in 642 CE?", answer: "Narasimhavarman I" },
        { prompt: "Which Gupta king was also called Vikramaditya?", answer: "Chandragupta II" },
        { prompt: "Which Chalukya king stopped Harshavardhana at the Narmada?", answer: "Pulakeshin II" },
        { prompt: "Which Pallava king do textbooks name as the founder of the dynasty?", answer: "Simhavishnu" },
      ],
      traps: [
        {
          title: "Faxian is fifth century, Xuanzang seventh",
          body: "Both were Chinese Buddhist pilgrims. **Faxian** came under Chandragupta II; **Xuanzang** came two centuries later, under **Harshavardhana**.",
        },
        {
          title: "Megasthenes was an envoy, not a traveller",
          body: "Megasthenes came as **ambassador** of Seleucus Nicator. Al-Biruni, Ibn Battuta and Marco Polo all came many centuries later, so none fits a Mauryan stem.",
        },
        {
          title: "Simhavishnu, not Narasimhavarman, for the founder",
          body: "**Narasimhavarman I** is the famous Pallava builder and conqueror, but the founder textbooks name is his grandfather **Simhavishnu**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhankg-writers",
      name: "Court poets, their works and inscriptions",
      intuition:
        "Most famous early writers worked at a king's court. Tie each writer to his patron and each book to its writer, and an author question becomes a lookup.",
      definition:
        "- A **prashasti** is a poem in praise of a king, usually carved in stone by his court poet.\n" +
        "- **Harisena**, court poet of **Samudragupta**, wrote the prashasti on the **Allahabad (Prayag) pillar**. The same pillar also carries Ashoka's edicts.\n" +
        "- **Ravikirti**, court poet of **Pulakeshin II**, wrote the **Aihole inscription**.\n" +
        "- **Kalidasa**, by tradition a poet at the court of Chandragupta II, wrote **Abhijnanashakuntalam**, **Meghaduta**, **Raghuvamsha**, **Kumarasambhava** and **Ritusamhara**.\n" +
        "- **Harshavardhana** was himself a writer: the plays **Ratnavali**, **Nagananda** and **Priyadarshika** are his.\n" +
        "- Ashoka's edicts are mostly in **Prakrit**, in the **Brahmi** script (**Kharosthi** in the north-west). **James Prinsep** first read Brahmi in **1837**.",
      table: {
        columns: ["Writer", "Patron or time", "Work to remember"],
        rows: [
          { cells: ["Kautilya (Chanakya)", "Chandragupta Maurya", "Arthashastra"] },
          { cells: ["Harisena", "Samudragupta", "Allahabad pillar prashasti"], pyqExampleId: "2a7e438a-761f-4e77-a79a-015b7981ea31" },
          { cells: ["Kalidasa", "Chandragupta II, by tradition", "Abhijnanashakuntalam, Meghaduta"] },
          { cells: ["Banabhatta", "Harshavardhana", "Harshacharita, Kadambari"] },
          { cells: ["Ravikirti", "Pulakeshin II", "Aihole inscription"] },
          { cells: ["Panini", "Before the Mauryas", "Ashtadhyayi, a Sanskrit grammar"] },
        ],
      },
      pyqExampleId: "b9b0eb2c-41bd-4a8b-8e59-4c63e09faa1d",
      selfCheckExample: {
        prompt: "Two court poets wrote famous inscriptions. Name each one with his king and the inscription.",
        steps: [
          "Harisena wrote the Allahabad pillar prashasti for Samudragupta.",
          "Ravikirti wrote the Aihole inscription for Pulakeshin II.",
        ],
        answer: "Harisena (Samudragupta, Allahabad pillar) and Ravikirti (Pulakeshin II, Aihole)",
      },
      practiceSet: [
        { prompt: "Who wrote the Arthashastra?", answer: "Kautilya (Chanakya)" },
        { prompt: "Who wrote the Aihole inscription?", answer: "Ravikirti" },
        { prompt: "Which king wrote the play Nagananda?", answer: "Harshavardhana" },
        { prompt: "In which script are most of Ashoka's edicts written?", answer: "Brahmi" },
        { prompt: "Who wrote the Meghaduta?", answer: "Kalidasa" },
        { prompt: "What is a prashasti?", answer: "A poem in praise of a king" },
      ],
      traps: [
        {
          title: "Raghuvamsha and Ritusamhara are Kalidasa's",
          body: "Kalidasa wrote many works, and setters mix them in as decoys for other writers. **Raghuvamsha** and **Ritusamhara** both belong to **Kalidasa**.",
        },
        {
          title: "Harisena wrote it, Samudragupta is praised in it",
          body: "The Allahabad pillar inscription is about **Samudragupta**, but its author is his poet **Harisena**. Read whether the stem asks for the writer or the king.",
        },
      ],
    },
  ],
};
