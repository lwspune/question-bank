import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AM_MEDIEVAL_NOTE: SubtopicNote = {
  subtopicName: "Medieval India",
  title: "Medieval India",
  oneLineDefinition:
    "Medieval India saw the Delhi Sultans, the Vijayanagara kings and the Mughals with their officials, travellers like Ibn Battuta, and the bhakti and Sufi saints who taught devotion to one god.",
  whyItMatters:
    "Six questions are on this page. Four are on rulers and their states (Akbar on the throne at 13, Krishnadeva Raya's Telugu poem, Ibn Battuta's home, and a match of Mughal officials) and two on bhakti (who the Vaishnavas worship, and who created the dharmsal).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9amme-rulers",
      name: "Rulers, travellers and Mughal officials",
      intuition:
        "Each great ruler has a story that is easy to hold: a boy king, a poet king, a traveller who served a sultan. Pin each name to one memorable fact.",
      definition:
        "- **Babur** founded Mughal rule after the First Battle of Panipat (**1526**). **Akbar** became emperor in **1556** at the age of **13**, with **Bairam Khan** as his guardian.\n" +
        "- The **Vijayanagara** empire was founded in **1336** by **Harihara** and **Bukka**; its capital was **Hampi**. **Krishnadeva Raya**, its most famous ruler, wrote the Telugu poem **Amuktamalyada**.\n" +
        "- **Ibn Battuta**, a fourteenth century traveller from **Morocco**, came to India during the rule of **Muhammad bin Tughluq**. **Al-Biruni** came from Uzbekistan and wrote **Kitab-ul-Hind**.\n" +
        "- Mughal officials: the **diwan** was the **financial officer**, the **bakhshi** the **military paymaster**, the **faujdar** the **military commander**, and the **kotwal** the **town police commander**.",
      table: {
        columns: ["Mughal official", "Work"],
        rows: [
          { cells: ["Diwan", "Financial officer"] },
          { cells: ["Bakhshi", "Military paymaster"] },
          { cells: ["Faujdar", "Military commander"] },
          { cells: ["Kotwal", "Town police commander"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which traveller from Uzbekistan wrote Kitab-ul-Hind about India?",
        steps: ["Kitab-ul-Hind was written by Al-Biruni."],
        answer: "Al-Biruni",
      },
      practiceSet: [
        { prompt: "Who was Akbar's guardian when he became emperor as a boy?", answer: "Bairam Khan" },
        { prompt: "Which Mughal official was the military paymaster?", answer: "The bakhshi" },
        { prompt: "Who founded the Vijayanagara empire in 1336?", answer: "Harihara and Bukka" },
        { prompt: "During whose rule did Ibn Battuta come to India?", answer: "Muhammad bin Tughluq's" },
      ],
      pyqExampleId: "f42d7c4a-7930-4161-a9d8-16a2d03f3661",
      traps: [
        {
          title: "Akbar, not Humayun or Jahangir",
          body: "Akbar came to the throne in 1556 at the age of 13. Humayun was his father and Jahangir his son.",
        },
        {
          title: "Ibn Battuta was from Morocco",
          body: "Ibn Battuta came from Morocco in North Africa, not from Iran, Afghanistan or China.",
        },
        {
          title: "Bakhshi pays, faujdar commands",
          body: "The bakhshi was the military paymaster; the faujdar commanded troops; the kotwal kept order in towns.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9amme-bhakti",
      name: "Bhakti and Sufi saints",
      intuition:
        "Bhakti saints said anyone could reach god through love and devotion, without costly rituals, and they sang in the people's own languages. Sufi saints taught the same closeness to god within Islam.",
      definition:
        "- Devotees of **Vishnu** are **Vaishnavas**; the **Alvars** were Tamil saints devoted to Vishnu. The **Nayanars** were Tamil saints devoted to **Shiva**.\n" +
        "- **Basavanna** led the **Virashaivas (Lingayats)** of Karnataka, devoted to Shiva.\n" +
        "- **Guru Nanak** set up a centre at **Kartarpur** on the river Ravi. His followers met in a sacred space he created, the **dharmsal**, now called the **gurdwara**.\n" +
        "- **Kabir** was a weaver of Varanasi; **Mirabai** a Rajput princess devoted to Krishna; **Jnaneshwar**, **Namdev**, **Eknath** and **Tukaram** were saints of Maharashtra.\n" +
        "- The **Chishtis** are a **Sufi** order. Sufis met in a **khanqah**; a saint's tomb is a **dargah**, like Khwaja Muinuddin Chishti's at Ajmer.",
      table: {
        columns: ["Name", "Devoted to or known for"],
        rows: [
          { cells: ["Vaishnavas, Alvars", "Vishnu"] },
          { cells: ["Nayanars, Lingayats", "Shiva"] },
          { cells: ["Guru Nanak", "Kartarpur; the dharmsal"] },
          { cells: ["Mirabai", "Krishna"] },
          { cells: ["Chishtis", "A Sufi order; the dargah at Ajmer"] },
        ],
      },
      selfCheckExample: {
        prompt: "The Tamil saints called Nayanars were devoted to which god?",
        steps: ["The Nayanars were devotees of Shiva; the Alvars of Vishnu."],
        answer: "Shiva",
      },
      practiceSet: [
        { prompt: "Who led the Virashaiva movement in Karnataka?", answer: "Basavanna" },
        { prompt: "What is the tomb of a Sufi saint called?", answer: "A dargah" },
        { prompt: "On the bank of which river did Guru Nanak set up his centre at Kartarpur?", answer: "The Ravi" },
        { prompt: "The Rajput princess Mirabai was devoted to which god?", answer: "Krishna" },
      ],
      pyqExampleId: "7c4102e6-6d3d-44ae-b49c-84d4a29f4ec4",
      traps: [
        {
          title: "Alvars for Vishnu, Nayanars for Shiva",
          body: "Do not swap the two groups of Tamil saints.",
        },
        {
          title: "The dharmsal is Guru Nanak's",
          body: "Guru Nanak created the dharmsal at Kartarpur, where his followers met. Kabir, Tukaram and Eknath were other bhakti saints.",
        },
        {
          title: "Chishti is Sufi, not bhakti",
          body: "The Chishtis are a Sufi order of Islam. Vaishnavas are devotees of Vishnu.",
        },
      ],
    },
  ],
};
