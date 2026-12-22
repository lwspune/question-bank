import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HME_LITERATURE_NOTE: SubtopicNote = {
  subtopicName: "Literature, Saints and Travellers",
  title: "Literature, Saints and Travellers",
  oneLineDefinition:
    "The chronicles and their authors, the works that shaped the regional languages, the travellers who wrote about India, and the Bhakti saints with the language each wrote in.",
  whyItMatters:
    "This page holds 11 questions: six EASY, three MODERATE and two HARD. Almost every one is a pairing of a book with its author, a language or a century, and the wrong options are real authors of other books, so a clean book-to-author table is the whole game.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmeli-chronicles",
      name: "Chronicles, travellers and their authors",
      intuition:
        "Medieval India is known through the books its court writers and visitors left. Each book has one author, and exam options mix authors from different courts, so tie each writer to his patron or his country.",
      definition:
        "Books and writers:\n" +
        "- **Kalhana**: **Rajatarangini** (twelfth century), the history of the kings of **Kashmir** in Sanskrit verse.\n" +
        "- **Minhaj-i-Siraj**: **Tabaqat-i-Nasiri**. **Ziauddin Barani**: **Tarikh-i-Firuz Shahi**.\n" +
        "- **Amir Khusrau**: **Tughlaq Nama**, **Khazain-ul-Futuh**, **Qiran-us-Sadain** and **Nuh Sipihr**.\n" +
        "- **Abul Fazl**, at **Akbar's** court: the **Akbarnama**, whose third part is the **Ain-i-Akbari**.\n" +
        "- **Babur**: his own memoir, the **Baburnama**, in Turkish. **Gulbadan Begum**, his daughter: the **Humayun-nama**.\n" +
        "- **Chand Bardai**: **Prithviraj Raso**. **Jayadeva**: **Gita Govinda**, in Sanskrit.\n" +
        "- **Al-Biruni**, who came with **Mahmud of Ghazni** in the eleventh century: **Kitab-ul-Hind**, on Indian religion, science and society. **Ibn Battuta** of Morocco, who served Muhammad bin Tughlaq: the **Rihla**.",
      table: {
        columns: ["Book", "Author", "Setting"],
        rows: [
          { cells: ["Rajatarangini", "Kalhana", "Kings of Kashmir"], pyqExampleId: "cc56622e-cf30-4884-9f59-d780a735b282" },
          { cells: ["Tabaqat-i-Nasiri", "Minhaj-i-Siraj", "Delhi Sultanate"] },
          { cells: ["Tarikh-i-Firuz Shahi", "Ziauddin Barani", "Delhi Sultanate"] },
          { cells: ["Tughlaq Nama", "Amir Khusrau", "Delhi Sultanate"], pyqExampleId: "aba05072-8c96-429d-b990-133640a5cc58" },
          { cells: ["Akbarnama, Ain-i-Akbari", "Abul Fazl", "Akbar's court"], pyqExampleId: "9509ff20-e076-427d-8200-e40c76c116f5" },
          { cells: ["Baburnama", "Babur", "His own memoir"] },
          { cells: ["Kitab-ul-Hind", "Al-Biruni", "Came with Mahmud of Ghazni"], pyqExampleId: "b3eb905c-6cb6-4004-8878-43e281f3c518" },
          { cells: ["Rihla", "Ibn Battuta", "Morocco; Muhammad bin Tughlaq's Delhi"] },
        ],
      },
      pyqExampleId: "9509ff20-e076-427d-8200-e40c76c116f5",
      selfCheckExample: {
        prompt: "Which of these pairs is wrong: Gita Govinda and Jayadeva; Tarikh-i-Firuz Shahi and Abul Fazl; Prithviraj Raso and Chand Bardai?",
        steps: ["Jayadeva wrote the Gita Govinda and Chand Bardai the Prithviraj Raso.", "The Tarikh-i-Firuz Shahi is Ziauddin Barani's; Abul Fazl wrote the Akbarnama."],
        answer: "Tarikh-i-Firuz Shahi and Abul Fazl.",
      },
      practiceSet: [
        { prompt: "Who wrote the Tabaqat-i-Nasiri?", answer: "Minhaj-i-Siraj" },
        { prompt: "Which work forms the third part of the Akbarnama?", answer: "The Ain-i-Akbari" },
        { prompt: "Who wrote the Humayun-nama?", answer: "Gulbadan Begum" },
        { prompt: "With which invader did Al-Biruni come to India?", answer: "Mahmud of Ghazni" },
        { prompt: "What is Ibn Battuta's account of his travels called?", answer: "The Rihla" },
      ],
      traps: [
        {
          title: "The Tughlaq Nama is Khusrau's, not Abul Fazl's",
          body: "**Abul Fazl** wrote only for **Akbar**. The **Tughlaq Nama**, on the rise of Ghiyasuddin Tughlaq, is by **Amir Khusrau**, two centuries earlier.",
        },
        {
          title: "Kalhana, Bilhana and Bana are three different writers",
          body: "The names sound alike. **Kalhana** wrote the **Rajatarangini** on Kashmir; **Bilhana** wrote the **Vikramankadevacharita**; **Bana** wrote the **Harshacharita**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmeli-languages",
      name: "Languages and the regional literatures",
      intuition:
        "In this period Persian became the court language of Delhi while the regional languages grew their own grammars and great poems. A question names a work or a court poet and asks for its language, its century or its author.",
      definition:
        "Key facts:\n" +
        "- **Amir Khusrau** wrote mainly in **Persian**, though he also wrote verse in Hindavi. In **1318** he noted that every region of India had its own language, and that **Sanskrit** was known only to the **Brahmanas**, not to common people.\n" +
        "- **Lilatilakam** (fourteenth century, written in Sanskrit): the earliest treatise on the grammar and poetics of **Malayalam**, treating it as a language separate from Tamil.\n" +
        "- **Iraiyanar Ahapporul**: a Tamil work on the poetics of love, dated to about the **eighth century**; its commentary first tells the story of the three Tamil Sangams.\n" +
        "- **Ashtadiggajas**: the eight Telugu poets of **Krishnadevaraya's** court at Vijayanagara. Among them, **Allasani Peddana** wrote **Manucharitramu** and **Madayagari Mallana** wrote **Rajashekhara Charitramu**. Krishnadevaraya himself wrote **Amuktamalyada** in Telugu.",
      table: {
        columns: ["Work or writer", "Language", "Fact"],
        rows: [
          { cells: ["Amir Khusrau", "Persian (also Hindavi)", "Said Sanskrit was known only to Brahmanas, 1318"], pyqExampleId: "eb7d66e6-4f13-464f-ab4d-8dc5ed99579f" },
          { cells: ["Lilatilakam", "About Malayalam", "Fourteenth-century grammar and poetics"], pyqExampleId: "00b80d9d-bd5c-4446-b5b4-fe5f2a41c744" },
          { cells: ["Iraiyanar Ahapporul", "Tamil", "About the eighth century"], pyqExampleId: "fae4634e-72dc-4f7a-9790-7ae19beb7d24" },
          { cells: ["Manucharitramu", "Telugu", "Allasani Peddana"] },
          { cells: ["Rajashekhara Charitramu", "Telugu", "Madayagari Mallana"], pyqExampleId: "96afd2b0-bfed-41c6-8214-491de60f581a" },
          { cells: ["Amuktamalyada", "Telugu", "Krishnadevaraya"] },
        ],
      },
      pyqExampleId: "eb7d66e6-4f13-464f-ab4d-8dc5ed99579f",
      selfCheckExample: {
        prompt: "At whose court did the Ashtadiggajas write, and in which language?",
        steps: ["The eight poets were gathered by Krishnadevaraya, the Vijayanagara king.", "Like the king's own Amuktamalyada, their works are in Telugu."],
        answer: "Krishnadevaraya's court at Vijayanagara; Telugu.",
      },
      practiceSet: [
        { prompt: "Who wrote Manucharitramu?", answer: "Allasani Peddana" },
        { prompt: "Which Vijayanagara king wrote the Amuktamalyada?", answer: "Krishnadevaraya" },
        { prompt: "The Lilatilakam set out the grammar of which language?", answer: "Malayalam" },
        { prompt: "According to Amir Khusrau, which language did only the Brahmanas know?", answer: "Sanskrit" },
      ],
      traps: [
        {
          title: "Khusrau wrote in Persian but spoke of Sanskrit",
          body: "Two different questions come from Khusrau. His own writing was mostly in **Persian**. The language he said ordinary people did not know was **Sanskrit**.",
        },
        {
          title: "Not every Ashtadiggaja work is Peddana's",
          body: "**Allasani Peddana** is the best-known poet of the eight, so he is the usual wrong option. **Rajashekhara Charitramu** is **Madayagari Mallana's**, and the king's own book was Amuktamalyada.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmeli-bhakti",
      name: "Bhakti saints and their languages",
      intuition:
        "Bhakti saints taught devotion in the language of the people around them, not in Sanskrit. So the fastest way to answer is to place the saint in his region: the region gives the language.",
      definition:
        "Saints to know:\n" +
        "- **Ramanuja** (eleventh to twelfth century, Tamil country): taught **Vishishtadvaita** and led the Sri Vaishnava tradition. **Madhvacharya** taught the separate **Dvaita** school.\n" +
        "- **Ramananda**: from Ramanuja's line, he carried Bhakti to **north India**, preaching at Varanasi; **Kabir** and **Ravidas** are counted among his disciples.\n" +
        "- **Varkari** saints of Maharashtra, devotees of **Vithoba** at **Pandharpur**, wrote in **Marathi**: **Jnaneshwar**, **Namdev**, **Eknath** and **Tukaram** (seventeenth century), whose devotional songs are **abhangs**.\n" +
        "- **Basavanna** (Karnataka, twelfth century) wrote **vachanas** in **Kannada**. **Tulsidas** wrote the **Ramcharitmanas** in **Awadhi**. **Surdas** sang of Krishna in **Braj**.",
      table: {
        columns: ["Saint", "Region", "Language or teaching"],
        rows: [
          { cells: ["Ramanuja", "Tamil country", "Vishishtadvaita"] },
          { cells: ["Ramananda", "Took Bhakti to Varanasi", "The people's language; guru of Kabir and Ravidas"], pyqExampleId: "3646a3a7-7aca-4bdc-8c9e-6dad45913c76" },
          { cells: ["Tukaram", "Maharashtra", "Marathi abhangs"], pyqExampleId: "e6171bba-59cd-4ad4-960b-f0c12446b97b" },
          { cells: ["Jnaneshwar", "Maharashtra", "Marathi"] },
          { cells: ["Basavanna", "Karnataka", "Kannada vachanas"] },
          { cells: ["Tulsidas", "North India", "Awadhi, Ramcharitmanas"] },
        ],
      },
      pyqExampleId: "e6171bba-59cd-4ad4-960b-f0c12446b97b",
      selfCheckExample: {
        prompt: "In which language did Basavanna compose his vachanas?",
        steps: ["Basavanna was a twelfth-century saint of Karnataka.", "Karnataka's language is Kannada."],
        answer: "Kannada.",
      },
      practiceSet: [
        { prompt: "Which deity did the Varkari saints worship at Pandharpur?", answer: "Vithoba" },
        { prompt: "Which philosophy did Ramanuja teach?", answer: "Vishishtadvaita" },
        { prompt: "In which language did Tulsidas write the Ramcharitmanas?", answer: "Awadhi" },
        { prompt: "Which saint carried Ramanuja's Bhakti teaching to north India?", answer: "Ramananda" },
      ],
      traps: [
        {
          title: "Ramananda took Bhakti north; Namdev stayed a Marathi saint",
          body: "**Namdev** was a Varkari saint of Maharashtra, and **Madhvacharya** founded the separate Dvaita school. The one who carried Ramanuja's tradition to **north India** was **Ramananda**.",
        },
        {
          title: "Abhangs are Marathi, vachanas are Kannada",
          body: "**Abhangs** belong to the Marathi Varkari saints such as **Tukaram**. **Vachanas** are the Kannada sayings of **Basavanna**.",
        },
      ],
    },
  ],
};
