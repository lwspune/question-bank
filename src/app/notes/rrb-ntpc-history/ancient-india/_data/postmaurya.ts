import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HAN_POSTMAURYA_NOTE: SubtopicNote = {
  subtopicName: "Post-Mauryan Kingdoms, Sangam and Buddhist Texts",
  title: "Post-Mauryan Kingdoms, Sangam and Buddhist Texts",
  oneLineDefinition:
    "The kingdoms that followed the Mauryas in the north, the Deccan and Kalinga, the Tamil kingdoms and their Sangam poems, the three baskets of the Buddhist canon and the caves cut for monks.",
  whyItMatters:
    "This page holds 7 questions, each from a different shift, and six of them are EASY. Each one pairs a name with one fact: a king with his dynasty or his inscription, a Tamil text with its subject or language, a Buddhist book with what it holds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhanpm-kingdoms",
      name: "Kingdoms after the Mauryas",
      intuition:
        "After the Mauryas fell, no single power held the north for about five centuries. Each kingdom is known through one king and usually one inscription, so learn the king, the dynasty and the record together.",
      definition:
        "The kingdoms, roughly in order:\n" +
        "- **Shunga**: founded by **Pushyamitra Shunga** in about 185 BCE, when he killed the last Maurya king. The **Kanvas** followed in Magadha.\n" +
        "- **Satavahana** (the Deccan): founded by **Simuka**. **Gautamiputra Satakarni** is praised in his mother Gautami Balashri's Nasik inscription.\n" +
        "- **Chedi** (Kalinga, in Odisha): **Kharavela**, a Jain king, known from the **Hathigumpha inscription** at Udayagiri near Bhubaneswar.\n" +
        "- **Indo-Greek**: **Menander** (Milinda), whose questions to the monk Nagasena make the **Milindapanho**.\n" +
        "- **Shaka** (Western Kshatrapa): **Rudradaman I**. His **Junagadh** inscription of about 150 CE, the first long inscription in Sanskrit, says he repaired the **Sudarshana lake** without forced labour or new taxes. The lake had been built under the Mauryas.\n" +
        "- **Kushana**: **Kanishka**. The **Saka era** of **78 CE** is linked to him, and the **Fourth Buddhist Council** met in Kashmir in his reign.",
      table: {
        columns: ["Dynasty", "Region", "King and record"],
        rows: [
          { cells: ["Shunga", "Magadha", "Pushyamitra, about 185 BCE"] },
          { cells: ["Satavahana", "Deccan", "Simuka; Gautamiputra Satakarni (Nasik inscription)"] },
          { cells: ["Chedi", "Kalinga (Odisha)", "Kharavela; Hathigumpha inscription"] },
          { cells: ["Indo-Greek", "North-west", "Menander; Milindapanho"] },
          { cells: ["Shaka", "Western India", "Rudradaman I; Junagadh inscription, Sudarshana lake"], pyqExampleId: "76b0471a-a4d5-4592-bc5b-63d2f734deb7" },
          { cells: ["Kushana", "North-west and north", "Kanishka; Saka era 78 CE; Fourth Buddhist Council"] },
        ],
      },
      pyqExampleId: "98fbea97-7d68-4ae2-90a1-7621cbc94bd7",
      selfCheckExample: {
        prompt: "Which inscription is the first long inscription written in Sanskrit, and which ruler does it praise?",
        steps: [
          "The earliest long Sanskrit record is the rock inscription at Junagadh (Girnar), about 150 CE.",
          "It praises the Shaka ruler Rudradaman I.",
        ],
        answer: "The Junagadh inscription; Rudradaman I.",
      },
      practiceSet: [
        { prompt: "Who founded the Shunga dynasty?", answer: "Pushyamitra Shunga" },
        { prompt: "Which era begins in 78 CE and is linked to Kanishka?", answer: "The Saka era" },
        { prompt: "Who founded the Satavahana dynasty?", answer: "Simuka" },
        { prompt: "Which Indo-Greek king's questions to Nagasena make the Milindapanho?", answer: "Menander (Milinda)" },
        { prompt: "In which region was the Fourth Buddhist Council held?", answer: "Kashmir" },
      ],
      traps: [
        {
          title: "Kharavela is Chedi, not Satavahana",
          body: "**Kharavela** ruled Kalinga for the **Chedi** dynasty. His inscription mentions a Satavahana king, which is why the Satavahana option tempts.",
        },
        {
          title: "Rudradaman is a Shaka, Kanishka a Kushana",
          body: "The **Sudarshana lake** repair belongs to **Rudradaman I**, a Shaka. **Kanishka** was a **Kushana**, linked to the Saka era, not to the lake.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhanpm-sangam",
      name: "The Sangam age",
      intuition:
        "The Sangam was an assembly of Tamil poets at Madurai. Its poems tell us about three Tamil kingdoms, each with a capital and a port, and two later epics carry the same story forward.",
      definition:
        "Sangam literature was composed in **Tamil**, roughly between 300 BCE and 300 CE, at assemblies (sangams) of poets held at **Madurai** under the **Pandyas**.\n\n" +
        "The three kingdoms:\n" +
        "- **Cholas**: capital Uraiyur, port **Puhar** (Kaveripattinam). **Karikala** built a dam on the Kaveri.\n" +
        "- **Cheras**: capital Vanji, port **Muziris**.\n" +
        "- **Pandyas**: capital **Madurai**, port Korkai.\n\n" +
        "The texts:\n" +
        "- **Tolkappiyam**: a work on **grammar**, by Tolkappiyar.\n" +
        "- **Ettuthogai** (eight anthologies) and **Pattuppattu** (ten long poems).\n" +
        "- **Tirukkural**: verses on right living, by **Tiruvalluvar**.\n" +
        "- **Silappatikaram**, by **Ilango Adigal**: the story of **Kannagi**, the faithful wife of Kovalan.\n" +
        "- **Manimekalai**, by **Sittalai Sattanar**: its **Buddhist** sequel, about Kovalan's daughter.",
      table: {
        columns: ["Text", "Author", "What it is"],
        rows: [
          { cells: ["Tolkappiyam", "Tolkappiyar", "Tamil grammar"] },
          { cells: ["Tirukkural", "Tiruvalluvar", "Verses on right living"] },
          { cells: ["Silappatikaram", "Ilango Adigal", "Epic of Kannagi, the faithful wife"], pyqExampleId: "a649bdb2-e54b-4fa8-89de-54be939d57f0" },
          { cells: ["Manimekalai", "Sittalai Sattanar", "Buddhist epic, sequel to Silappatikaram"] },
          { cells: ["Pattuppattu", "Many poets", "Ten long poems"] },
        ],
      },
      pyqExampleId: "da8b4a3e-fe12-42c9-a99a-a7c940ebe8ec",
      selfCheckExample: {
        prompt: "Of the two Tamil epics that follow Kovalan's family, which one is Buddhist, and who wrote it?",
        steps: [
          "Silappatikaram tells of Kovalan and Kannagi; its sequel follows their daughter.",
          "The sequel, Manimekalai, is the Buddhist one, written by Sittalai Sattanar.",
        ],
        answer: "Manimekalai, by Sittalai Sattanar.",
      },
      practiceSet: [
        { prompt: "Which Sangam work is a book of Tamil grammar?", answer: "Tolkappiyam" },
        { prompt: "Who wrote the Tirukkural?", answer: "Tiruvalluvar" },
        { prompt: "Which city was the capital of the Pandyas?", answer: "Madurai" },
        { prompt: "Which port belonged to the Cheras?", answer: "Muziris" },
        { prompt: "Who is the heroine of the Silappatikaram?", answer: "Kannagi" },
      ],
      traps: [
        {
          title: "Tamil, not Sanskrit or Prakrit",
          body: "Sangam poems are in **Tamil**. Sanskrit and Prakrit were the languages of northern inscriptions and texts of the time.",
        },
        {
          title: "Tolkappiyam is grammar",
          body: "**Tolkappiyam** is a grammar and **Pattuppattu** an anthology. The epic of the devoted wife is **Silappatikaram**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhanpm-buddhist",
      name: "Buddhist texts and rock-cut caves",
      intuition:
        "The Buddha's teachings were kept in three baskets, each holding one kind of text. The monks who kept them lived and prayed in caves cut into hills, and RRB asks both what each basket holds and why the caves were cut.",
      definition:
        "The **Tripitaka** (three baskets), in **Pali**, was written down in **Sri Lanka** in the 1st century BCE:\n" +
        "- **Vinaya Pitaka**: the **rules** for monks and nuns.\n" +
        "- **Sutta Pitaka**: the **discourses and dialogues** of the Buddha. It also holds the **Jatakas** (stories of the Buddha's past lives) and the **Dhammapada** (short verses of his teaching).\n" +
        "- **Abhidhamma Pitaka**: the **philosophy**, an analysis of the teaching.\n\n" +
        "Caves were **excavated into rock for religious use**: halls for worship and homes for monks.\n" +
        "- A **chaitya** is a prayer hall with a stupa at the far end; a **vihara** is a monastery where monks lived.\n" +
        "- **Barabar caves** (Bihar): cut by Ashoka for the **Ajivika** monks, the oldest rock-cut caves in India.\n" +
        "- **Karle** (Maharashtra): a large chaitya. **Ajanta**: Buddhist caves with paintings.\n" +
        "- **Ellora**: Buddhist, Hindu and Jain caves side by side. **Elephanta**: caves to Shiva.",
      table: {
        columns: ["Text or cave", "What it holds or is"],
        rows: [
          { cells: ["Vinaya Pitaka", "Rules for monks and nuns"] },
          { cells: ["Sutta Pitaka", "Discourses and dialogues of the Buddha"] },
          { cells: ["Abhidhamma Pitaka", "Philosophy of the teaching"] },
          { cells: ["Jatakas", "Stories of the Buddha's past lives"], pyqExampleId: "49c21a09-d0d6-4dc1-86ae-4507e9f38f5d" },
          { cells: ["Chaitya and vihara", "Prayer hall and monastery cut into rock"], pyqExampleId: "ffd21286-e9c7-4a50-aec2-74a5f753bfa7" },
          { cells: ["Barabar caves", "Cut by Ashoka for the Ajivikas"] },
        ],
      },
      pyqExampleId: "4e7b20bc-e9fb-4389-840d-9ba2b6b4ce9b",
      selfCheckExample: {
        prompt: "At a rock-cut Buddhist site, which kind of cave is the prayer hall and which kind is the monks' living quarters?",
        steps: [
          "The hall with a stupa at its end, where monks gathered to pray, is the chaitya.",
          "The cave of small cells round a court, where monks lived, is the vihara.",
        ],
        answer: "The chaitya is the prayer hall; the vihara is the monastery.",
      },
      practiceSet: [
        { prompt: "Which Pitaka holds the rules for Buddhist monks?", answer: "The Vinaya Pitaka" },
        { prompt: "Which Pitaka holds the philosophical analysis of the teaching?", answer: "The Abhidhamma Pitaka" },
        { prompt: "In which language is the Tripitaka?", answer: "Pali" },
        { prompt: "For which sect did Ashoka have the Barabar caves cut?", answer: "The Ajivikas" },
        { prompt: "Which cave site has Buddhist, Hindu and Jain caves together?", answer: "Ellora" },
      ],
      traps: [
        {
          title: "Jatakas are past lives, the Sutta is dialogues",
          body: "The **Jatakas** tell the Buddha's earlier births. His **discourses and dialogues** are the **Sutta Pitaka**, and the **monastic rules** the Vinaya.",
        },
        {
          title: "Caves were cut, not built",
          body: "Indian cave architecture means halls **excavated into rock** for worship and monks. Marble, European styles and tall buildings have nothing to do with it.",
        },
      ],
    },
  ],
};
