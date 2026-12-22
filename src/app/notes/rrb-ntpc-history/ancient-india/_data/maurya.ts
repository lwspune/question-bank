import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HAN_MAURYA_NOTE: SubtopicNote = {
  subtopicName: "Vedic Age, Magadha and the Mauryas",
  title: "Vedic Age, Magadha and the Mauryas",
  oneLineDefinition:
    "The Rigveda and the words of early Vedic life, the four varnas and the iron tools of the later Vedic age, the rise of Magadha, Ashoka's Dhamma and how the Mauryan state was run.",
  whyItMatters:
    "This page holds 11 questions and seven of them are EASY. Four are on the Vedic age, four on Magadha and Ashoka and three on Mauryan government. The hardest ones give four official titles or four Vedic words that look alike, so learn each term with its exact job.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhanma-vedic",
      name: "Vedic texts, words and the varnas",
      intuition:
        "In the early Vedic age people herded cattle and moved about in tribes, so their chief was the protector of cows. In the later Vedic age iron tools cleared the Ganga forests, villages settled, and society hardened into four varnas.",
      definition:
        "**Early Vedic (Rigvedic) age**, about 1500 to 1000 BCE:\n" +
        "- The **Rigveda** is the oldest Veda: **10 mandalas** and **1,028 hymns**, to Agni, Indra, Soma and others. The **Gayatri mantra** (to Savitri) is in its third mandala; the **Purusha Sukta**, the first mention of the four varnas, is in its tenth.\n" +
        "- Wealth was counted in cattle. The tribal chief, the **rajan**, was also called **gopati**, the protector of cows.\n" +
        "- The **kulapa** headed a family; the **purohita** was the priest who advised the chief; the **senani** led the army.\n" +
        "- **Bali** was an offering given to the chief, at first by choice. **Sabha** and **samiti** were assemblies.\n\n" +
        "**Later Vedic age**, about 1000 to 600 BCE:\n" +
        "- **Iron** came in (later texts call it **krishna ayas**, the black metal). Iron **axes** cleared forests and iron **ploughshares** turned the heavy, wet soils of the Ganga plain.\n" +
        "- Four **varnas**: **Brahmanas** (ritual specialists), **Kshatriyas** (rulers and warriors), **Vaishyas** (the **producing class**: farmers, herders and traders who paid taxes) and **Shudras** (who served the other three).",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Gopati", "The chief, protector of cows"] },
          { cells: ["Kulapa", "Head of the family"] },
          { cells: ["Purohita", "Priest and adviser to the chief"] },
          { cells: ["Senani", "Leader of the army"] },
          { cells: ["Bali", "Offering to the chief"] },
          { cells: ["Krishna ayas", "Iron, the black metal"], pyqExampleId: "d190ff91-d42e-44bb-86ae-22f31f48ae86" },
          { cells: ["Vaishya", "Producing class: farmers, herders, traders"], pyqExampleId: "02aec2c6-cdba-4d65-89ca-6f9bcd293c99" },
        ],
      },
      pyqExampleId: "f0d4c60b-78cf-4634-9363-c3ce525e56e0",
      selfCheckExample: {
        prompt: "Which hymn of the Rigveda is the first to name the four varnas, and in which mandala is it?",
        steps: [
          "The hymn that describes society as four parts of the cosmic man is the Purusha Sukta.",
          "It belongs to the tenth mandala, one of the latest parts of the Rigveda.",
        ],
        answer: "The Purusha Sukta, in the tenth mandala.",
      },
      practiceSet: [
        { prompt: "What was the Rigvedic word for the head of a family?", answer: "Kulapa" },
        { prompt: "Which metal do later Vedic texts call krishna ayas?", answer: "Iron" },
        { prompt: "To which deity is the Gayatri mantra addressed?", answer: "Savitri" },
        { prompt: "Which varna did the Brahmanas form in later Vedic society: rulers or ritual specialists?", answer: "Ritual specialists" },
        { prompt: "What was the work of the purohita in a Vedic tribe?", answer: "He was the priest who advised the chief" },
      ],
      traps: [
        {
          title: "Gopati is the chief, kulapa the family head",
          body: "**Gopati** was a name for the tribal chief. The **head of a family** was the **kulapa**, and the priest was the **purohita**.",
        },
        {
          title: "Producing class means Vaishyas",
          body: "The **Vaishyas** farmed, herded and traded. The **subordinated** or serving class was the **Shudras**, and the ruling class the Kshatriyas.",
        },
        {
          title: "Iron belongs to the later Vedic age",
          body: "The Harappans used copper and bronze. **Iron** ploughshares and axes came with the **later Vedic** age, and they opened the Ganga plain to farming.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhanma-magadha",
      name: "Magadha and Ashoka",
      intuition:
        "Magadha grew from one of sixteen states into India's first empire. Its kings are remembered by one deed each, and Ashoka by the way he spread Dhamma and by the edicts that tell us about him.",
      definition:
        "Buddhist texts list **16 Mahajanapadas**. **Magadha** rose above the rest under these dynasties:\n" +
        "- **Haryanka**: **Bimbisara** ruled from **Rajagriha**; Buddhist texts say he ruled **80,000 villages**. His son **Ajatashatru** held the **First Buddhist Council** at Rajagriha.\n" +
        "- **Shishunaga**: **Kalashoka** held the **Second Buddhist Council** at Vaishali.\n" +
        "- **Nanda**: founded by Mahapadma Nanda.\n" +
        "- **Maurya**: **Chandragupta Maurya** took the throne in about 321 BCE with **Kautilya's** help; then **Bindusara**, then **Ashoka**.\n\n" +
        "Ashoka:\n" +
        "- Under Bindusara he was **viceroy at Ujjain** (in Avanti) and was sent to put down a revolt at **Taxila**.\n" +
        "- The bloodshed of the **Kalinga war** (about 261 BCE) turned him to **Dhamma**. He appointed **Dhamma Mahamattas** (Rock Edict V) to spread it, and held the **Third Buddhist Council** at Pataliputra.\n" +
        "- His edicts call him **Devanampiya Piyadasi** (beloved of the gods, of gracious looks). The **Maski** edict in Karnataka was the first found to name him Ashoka.\n" +
        "- Most edicts are in **Brahmi**. **James Prinsep**, an officer of the East India Company, read the script in **1837**.",
      table: {
        columns: ["Ruler or person", "Remember for"],
        rows: [
          { cells: ["Bimbisara (Haryanka)", "Capital Rajagriha; 80,000 villages"], pyqExampleId: "f9d00ae9-6a3b-4947-bcd6-edf623ec2ad3" },
          { cells: ["Ajatashatru (Haryanka)", "First Buddhist Council, Rajagriha"] },
          { cells: ["Kalashoka (Shishunaga)", "Second Buddhist Council, Vaishali"] },
          { cells: ["Chandragupta Maurya", "Founded the empire, about 321 BCE"] },
          { cells: ["Ashoka", "Viceroy at Ujjain; Kalinga war; Dhamma Mahamattas"], pyqExampleId: "6641f9bf-c355-40a2-97e7-8b4886c05fcc" },
          { cells: ["James Prinsep", "Read the Brahmi script, 1837"], pyqExampleId: "92113ba7-a262-4ba0-97ed-263c63675839" },
        ],
      },
      pyqExampleId: "120bff26-ff6e-42b1-b0ec-feaed15930b9",
      selfCheckExample: {
        prompt: "Most edicts call the king only Devanampiya Piyadasi. Which edict was the first found to call him Ashoka, and in which state is it?",
        steps: [
          "The edict found at Maski gave the name Ashoka, which tied Piyadasi to the Mauryan king.",
          "Maski is in Karnataka.",
        ],
        answer: "The Maski edict, in Karnataka.",
      },
      practiceSet: [
        { prompt: "Which Haryanka king held the First Buddhist Council at Rajagriha?", answer: "Ajatashatru" },
        { prompt: "Where was the Second Buddhist Council held?", answer: "Vaishali" },
        { prompt: "Which war turned Ashoka towards Dhamma?", answer: "The Kalinga war" },
        { prompt: "What does Devanampiya mean?", answer: "Beloved of the gods" },
        { prompt: "In which city did Ashoka hold the Third Buddhist Council?", answer: "Pataliputra" },
      ],
      traps: [
        {
          title: "Ujjain, not Tosali",
          body: "As a prince Ashoka governed from **Ujjain**. **Tosali** became a provincial capital only after he conquered Kalinga, and **Pataliputra** was the imperial capital.",
        },
        {
          title: "Prinsep read the script",
          body: "**James Prinsep** deciphered Brahmi in 1837. Historians such as Romila Thapar and R.C. Majumdar wrote about Ashoka a century later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhanma-admin",
      name: "How the Mauryan state was run",
      intuition:
        "The Mauryan empire was run from the centre by paid officials, each with one department. The Arthashastra names the posts, and many of the names end in adhyaksha, the head of a department, so the first half of the word tells you the department.",
      definition:
        "Two sources describe Mauryan government:\n" +
        "- **Arthashastra**, the treatise on statecraft by **Kautilya** (Chanakya), minister of Chandragupta Maurya.\n" +
        "- **Indica**, by **Megasthenes**, the Greek envoy sent by Seleucus to Chandragupta's court. He says **Pataliputra** was run by **six committees of five members** each.\n\n" +
        "The state was a **centralised bureaucracy** of salaried officials. Provinces were usually under **princes** (kumaras) sent by the king, not hereditary governors. Spies kept the king informed.\n\n" +
        "Officials of the Arthashastra:",
      table: {
        columns: ["Official", "Department"],
        rows: [
          { cells: ["Samaharta", "Chief collector of revenue"] },
          { cells: ["Sannidhata", "Treasurer and keeper of stores"] },
          { cells: ["Sitadhyaksha", "Agriculture on crown lands"] },
          { cells: ["Panyadhyaksha", "Trade and markets"] },
          { cells: ["Akshapataladhyaksha", "Accounts"] },
          { cells: ["Shulkadhyaksha", "Tolls and customs"] },
        ],
      },
      pyqExampleId: "78ac5c8f-5e57-482f-82ee-aebbd8a72ec6",
      selfCheckExample: {
        prompt: "Who was the Greek envoy at the court of Chandragupta Maurya, and what is his book called?",
        steps: [
          "Seleucus sent Megasthenes to Chandragupta's court.",
          "Megasthenes wrote the Indica, which describes Pataliputra and its government.",
        ],
        answer: "Megasthenes; the Indica.",
      },
      practiceSet: [
        { prompt: "Which Mauryan official was the treasurer and keeper of stores?", answer: "The Sannidhata" },
        { prompt: "Which Mauryan official was the chief collector of revenue?", answer: "The Samaharta" },
        { prompt: "According to Megasthenes, how many committees ran Pataliputra?", answer: "Six, of five members each" },
        { prompt: "Who usually governed a province of the Mauryan empire?", answer: "A prince (kumara) sent by the king" },
        { prompt: "Which Mauryan official collected tolls and customs?", answer: "The Shulkadhyaksha" },
      ],
      traps: [
        {
          title: "Samaharta collects, Sannidhata stores",
          body: "The **Samaharta** collected revenue. The **Sannidhata** kept the treasury and the stores. The two are paired in options to catch a guess.",
        },
        {
          title: "Land grants are later",
          body: "Mauryan rule was **centralised**. **Feudal land grants** belong to the Gupta and post-Gupta centuries, so they never describe Chandragupta's state.",
        },
      ],
    },
  ],
};
