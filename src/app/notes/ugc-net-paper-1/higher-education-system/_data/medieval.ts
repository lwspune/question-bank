import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_MEDIEVAL_NOTE: SubtopicNote = {
  subtopicName: "Higher learning in medieval India",
  title: "Higher learning in medieval India",
  oneLineDefinition:
    "Medieval India learnt in maktabs and madrasas, in the Sanskrit centres of Mithila and Nadia, and through the Bhakti poets, who raised the regional languages to their height.",
  whyItMatters:
    "2 questions, from two of the 20 shifts. One asks which literature reached its highest distinction between 1200 and 1764; the other asks which centre of learning the names Raghunath, Raghunandan and Sri Chaitanya belong to.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnhemd-learning",
      name: "Maktabs, madrasas, Nadia and the vernacular poets",
      intuition:
        "Two streams ran side by side: Islamic schools and the old Sanskrit centres. Meanwhile the Bhakti saints wrote for ordinary people in their own languages.",
      definition:
        "- **Maktab:** an elementary school, often attached to a mosque, teaching reading, writing and the Quran.\n" +
        "- **Madrasa:** a school of higher learning in theology, law, literature, logic and other subjects.\n" +
        "- **Mithila** (north Bihar) and **Nadia (Navadvipa)** in Bengal were the great Sanskrit centres. **Navya-Nyaya** (new logic) began with Gangesha's Tattvachintamani at Mithila.\n" +
        "- At **Nadia**, Raghunatha Shiromani carried Navya-Nyaya forward, Raghunandana wrote on Smriti (law and ritual), and Sri Chaitanya led the Vaishnava Bhakti movement.\n" +
        "- From about 1200 to the middle of the eighteenth century, the Bhakti saints wrote in the people's languages, and **vernacular literature** reached its highest distinction: Kabir, Surdas and Tulsidas in Hindi, Jnaneshwar and Tukaram in Marathi, Chaitanya's followers in Bengali.",
      table: {
        columns: ["Name", "Type", "What it stands for"],
        rows: [
          { cells: ["Maktab", "Islamic elementary school", "Reading, writing and the Quran"] },
          { cells: ["Madrasa", "Islamic school of higher learning", "Theology, law, literature and logic"] },
          { cells: ["Mithila", "Sanskrit centre in north Bihar", "Navya-Nyaya of Gangesha"] },
          { cells: ["Nadia (Navadvipa)", "Sanskrit centre in Bengal", "Raghunatha Shiromani, Raghunandana, Sri Chaitanya"] },
          { cells: ["Bhakti poets", "Literary movement", "Literature in Hindi, Marathi, Bengali and other vernaculars"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A seventeenth-century saint writes devotional songs in Marathi that village people sing. Which strand of medieval learning does this belong to?",
        steps: [
          "Marathi is a regional (vernacular) language, not Sanskrit or Persian.",
          "Devotional songs for ordinary people mark the Bhakti movement.",
        ],
        answer: "The vernacular literature of the Bhakti movement (Tukaram is such a poet)",
      },
      practiceSet: [
        { prompt: "Which medieval school gave elementary teaching, often beside a mosque?", answer: "The maktab" },
        { prompt: "Gangesha's Tattvachintamani began which school of logic?", answer: "Navya-Nyaya" },
        { prompt: "In which region was Nadia (Navadvipa)?", answer: "Bengal" },
        { prompt: "In which language did Tulsidas write the Ramcharitmanas?", answer: "Awadhi, a form of Hindi" },
      ],
      pyqExampleId: "b14ef702-eaf0-4fca-ba08-4c988629603f",
      traps: [
        {
          title: "Nadia is not Nalanda",
          body: "The names sound alike. Raghunatha Shiromani, Raghunandana and Sri Chaitanya belong to Nadia in Bengal, centuries after Nalanda's time.",
        },
        {
          title: "English and French came later",
          body: "Between 1200 and 1764 there was no English or French literature in India. The distinction of the period belongs to the vernaculars.",
        },
      ],
    },
  ],
};
