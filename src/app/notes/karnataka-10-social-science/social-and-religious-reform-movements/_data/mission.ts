import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SR_MISSION_NOTE: SubtopicNote = {
  subtopicName: "Ramakrishna Mission and the Theosophical Society",
  title: "Ramakrishna Mission, Swami Vivekananda and the Theosophical Society",
  oneLineDefinition:
    "Swami Vivekananda founded the Ramakrishna Mission to spread his teacher's message that service to man is service to God. The Theosophical Society, led in India by Annie Besant, revived pride in Indian religion and culture.",
  whyItMatters:
    "1 question so far: a 3-mark answer in 2024 asked you to justify that Annie Besant gave new vitality to the Theosophical Society.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxsr-vivekananda",
      name: "Ramakrishna Paramahamsa, Vivekananda and the Mission",
      intuition:
        "Ramakrishna taught that every religion is a different road to the same God. His disciple Vivekananda turned that teaching outward: if God lives in every person, then feeding the hungry and nursing the sick is worship.",
      definition:
        "- **Ramakrishna Paramahamsa** was a priest at the **Dakshineswar** temple near Calcutta. He taught that all religions lead to the same God.\n" +
        "- His disciple **Swami Vivekananda** (Narendranath Datta) spoke at the **World Parliament of Religions, Chicago, in 1893** and won the West's respect for Indian thought.\n" +
        "- Vivekananda founded the **Ramakrishna Mission in 1897**. Its headquarters is the **Belur Math** near Calcutta.\n" +
        "- **Its work:** service to man is service to God, so it runs schools, hospitals and relief work in times of floods and famines.\n" +
        "- He opposed caste and untouchability and told the young: **\"Arise, awake and stop not till the goal is reached.\"** His birthday, 12 January, is observed as National Youth Day.",
      authoredExample: {
        prompt: "Explain the contribution of Swami Vivekananda to Indian society. (3 marks)",
        steps: [
          "Point 1: at the Chicago World Parliament of Religions he made the West respect Indian religion and philosophy.",
          "Point 2: he founded the Ramakrishna Mission, which serves people through schools, hospitals and relief work.",
          "Point 3: he opposed caste and untouchability and filled the young with self-confidence.",
        ],
        answer: "He raised India's image abroad, founded the Ramakrishna Mission for social service and inspired the youth",
      },
      selfCheckExample: {
        prompt: "Who was the teacher of Swami Vivekananda, and where was the teacher a priest?",
        steps: [
          "Vivekananda's teacher was Ramakrishna Paramahamsa.",
          "He was a priest at the Dakshineswar temple near Calcutta.",
        ],
        answer: "Ramakrishna Paramahamsa, at Dakshineswar near Calcutta",
      },
      practiceSet: [
        { prompt: "In which year and city did Vivekananda address the World Parliament of Religions?", answer: "1893, Chicago" },
        { prompt: "Where is the headquarters of the Ramakrishna Mission?", answer: "Belur Math, near Calcutta" },
        { prompt: "What was the original name of Swami Vivekananda?", answer: "Narendranath Datta" },
      ],
      traps: [
        {
          title: "Ramakrishna founded the Mission",
          body: "The Mission is named after Ramakrishna, but his disciple Swami Vivekananda founded it in 1897.",
        },
        {
          title: "The Mission as only a religious order",
          body: "Its main work is social service: schools, hospitals and relief. Say so in an answer about its role.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxsr-theosophy",
      name: "The Theosophical Society and Annie Besant",
      intuition:
        "At a time when Indians were taught that everything Western was better, a society led by Westerners said the opposite: India's ancient religions held deep wisdom. Coming from foreigners, that message gave Indians fresh confidence.",
      definition:
        "- The **Theosophical Society** was founded in **1875 in New York** by **Madame H. P. Blavatsky** and **Colonel H. S. Olcott**. Its headquarters moved to **Adyar**, near Madras.\n" +
        "- It respected all religions and praised Hinduism and Buddhism.\n" +
        "- **Annie Besant**, of Irish descent, came to India in **1893** and gave the society new vitality.\n" +
        "- **Her work:** she roused pride in Indian religion and culture; translated the **Bhagavad Gita** into English; started the **Central Hindu College at Banaras** (1898), which grew into the **Banaras Hindu University**; worked for women's education and against social evils.\n" +
        "- **In politics:** she started the **Home Rule League (1916)** and became **President of the Indian National Congress in 1917**.",
      table: {
        columns: ["Work of Annie Besant", "Detail"],
        rows: [
          { cells: ["Revived pride in Indian culture", "Praised Indian religion and the Upanishads"] },
          { cells: ["Translated the Bhagavad Gita", "Into English"] },
          { cells: ["Central Hindu College, Banaras (1898)", "Grew into the Banaras Hindu University"] },
          { cells: ["Home Rule League (1916)", "A movement for self-rule for India"] },
          { cells: ["President of the Congress", "Elected in 1917"] },
        ],
        caption: "Board 2024 asked you to justify that Annie Besant gave new vitality to the Theosophical Society (3 marks).",
      },
      selfCheckExample: {
        prompt: "Name the two founders of the Theosophical Society and the place in India where its headquarters moved.",
        steps: [
          "It was founded by Madame H. P. Blavatsky and Colonel H. S. Olcott.",
          "Its headquarters moved to Adyar, near Madras.",
        ],
        answer: "Blavatsky and Olcott; Adyar near Madras",
      },
      practiceSet: [
        { prompt: "Which college started by Annie Besant grew into the Banaras Hindu University?", answer: "The Central Hindu College at Banaras" },
        { prompt: "In which year did Annie Besant start the Home Rule League?", answer: "1916" },
      ],
      pyqExampleId: "802b5e2c-3246-4b49-9448-843903c1f845",
      traps: [
        {
          title: "Annie Besant founded the Theosophical Society",
          body: "It was founded by Blavatsky and Olcott in 1875. Annie Besant led it in India later and gave it new life.",
        },
        {
          title: "Only her political work",
          body: "To justify the vitality she gave the society, start with its religious and educational work: pride in Indian culture, the Gita, the Central Hindu College. The Home Rule League comes after.",
        },
        {
          title: "Founded in India",
          body: "The society was founded in New York. Only its headquarters moved to Adyar, near Madras.",
        },
      ],
    },
  ],
};
