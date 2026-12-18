import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HI_TRADITION_NOTE: SubtopicNote = {
  subtopicName: "Tradition of Indian Historiography",
  title: "Tradition of Indian Historiography: Inscriptions, Chronicles, Bakhars and British Writers",
  oneLineDefinition:
    "How India recorded its past: oral recitals and inscriptions in the ancient period, court chronicles and Marathi bakhars in the medieval period, and archaeology and British officers' histories in the modern period.",
  whyItMatters:
    "This page has 15 questions, eleven of them from board papers. The board set the Sohagaura copper-plate passage twice (2022, 2026), asked why the bakhar is an important historical document (2024, 2025), set the medieval works concept chart (2024) and asked who was the first Director General of the Archaeological Survey of India (2022).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhi-ancient",
      name: "The ancient period and the Sohagaura copper-plate",
      intuition:
        "Long before books, people remembered their past by reciting it aloud. Then kings had orders carved on rocks, pillars and copper plates. Those carved words are the oldest written records of Indian history we can read.",
      definition:
        "**Oral tradition:** in ancient India the great deeds of ancestors, mythological lore and memories of social transitions were preserved through **oral recitals**.\n\n" +
        "**Writing:** inscriptions on **Harappan seals** show that Indians knew writing by the **third millennium B.C.E.** or earlier, but the **Harappan script is not yet deciphered**.\n\n" +
        "**Inscriptions, the earliest written historical documents:**\n" +
        "- They date to the **3rd century B.C.E.**, the times of **emperor Ashok Maurya**, whose edicts are inscribed on natural rocks and stone pillars.\n" +
        "- From the **1st century C.E.** inscriptions also occur on **coins, metal images, sculptures and copper plates**.\n" +
        "- They tell us the dates of kings, dynastic genealogies, the extent and administration of kingdoms, political events, social organisation, climate and famines.\n\n" +
        "**Literature as a source:** the epics Ramayana and Mahabharat, the Puranas, Jain and Buddhist texts, accounts by Indian authors and travelogues of foreign travellers. Biographies of kings and dynastic histories were an important step: **'Harshacharit'**, King Harsha's biography by **Banabhatta** in the **7th century C.E.**, gives a realistic picture of the social, economic, political, religious and cultural life of his times.\n\n" +
        "**For the passage question:** answer from the extract itself, in its own words: where the plate was found, its period, its script, its symbols and what its order tells us.",
      table: {
        columns: ["Sohagaura copper-plate", "What the book says"],
        rows: [
          { cells: ["Where found", "Sohagaura, District Gorakhpur, Uttar Pradesh"], pyqExampleId: "d1bc434f-5288-4905-9e62-fba413ad8ca2", noteAmber: "Board 2022 asked where it was found." },
          { cells: ["Period", "Supposed to be from the Mauryan period"], pyqExampleId: "16d895bc-36ee-4886-b04d-9eddabffc024", noteAmber: "Board 2026 asked its period." },
          { cells: ["Script", "Brahmi"], pyqExampleId: "15d331ab-4478-43ff-9f10-216dfdb45f21", noteAmber: "Board 2022 and 2026 asked its script." },
          { cells: ["Symbols", "'Tree-in-railing' and 'Mountain', also found on punch marked coins; a four-pillared structure taken to be a granary"] },
          { cells: ["Royal order", "Grain stored in the granary must be distributed carefully: a precaution in times of famine"] },
        ],
      },
      pyqExampleId: "4a9de91f-213c-4a4d-a27b-cd1c9193caf8",
      selfCheckExample: {
        prompt: "A stone pillar carries an edict of the 3rd century B.C.E. In whose times was it inscribed, and why does the book call such inscriptions the earliest known written historical documents of India, even though Harappan seals are older?",
        steps: [
          "The 3rd century B.C.E. is the time of emperor Ashok Maurya.",
          "The Harappan seals do carry writing, but the Harappan script is not yet deciphered.",
        ],
        answer: "Emperor Ashok Maurya's times; the older Harappan script cannot yet be read, so Ashok's inscriptions are the earliest known written documents of historical nature.",
      },
      practiceSet: [
        { prompt: "Who wrote 'Harshacharit', and in which century?", answer: "Banabhatta, in the 7th century C.E." },
        { prompt: "On what were emperor Ashok Maurya's edicts inscribed?", answer: "On natural rocks and stone pillars" },
        { prompt: "From the 1st century C.E., on which objects do inscriptions begin to occur? Name two.", answer: "Any two: coins, metal images, sculptures, copper plates" },
        { prompt: "How were the deeds of ancestors preserved in ancient India before writing was used for history?", answer: "Through oral recitals" },
      ],
      traps: [
        {
          title: "Harappan writing is not the earliest readable record",
          body: "The Harappans could write, but their **script is not deciphered**. The earliest written historical documents we can use are the **inscriptions of Ashok Maurya's times**, 3rd century B.C.E.",
        },
        {
          title: "Give the importance in points, not one line",
          body: "For 'historical importance' write each point the passage gives: the **Mauryan** period, the **Brahmi** script, the symbols shared with **punch marked coins**, the **granary**, and the order to distribute grain carefully in a **famine**. One sentence earns one mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhi-medieval",
      name: "Medieval historiography and the bakhar",
      intuition:
        "In the medieval period history was written in royal courts and by Maratha writers. Some writers only praised the king; the best ones checked their sources and wrote about failures too. The Marathi bakhar mixes praise of heroes with stories of battles and great lives.",
      definition:
        "- **Kalhana**, **'Rajtarangini'** (history of Kashmir, **12th century C.E.**): its style is quite close to modern historiography, since Kalhana wrote it after critically examining inscriptions, coins, remains of monuments, dynastic records and local traditions.\n" +
        "- Historians in the courts of Muslim rulers were influenced by **Arabic and Persian** historiography. **Ziauddin Barani**, in **'Tarikh-i-Phiruz Shahi'**, stated the **purpose of historiography**: a historian must record the ruler's valour and welfare policies and also his **failings and incorrect policies**, and the impact of the teachings of the wise, the learned and the saints on people's cultural life. So Barani **expanded the scope** of historiography.\n" +
        "- In the Mughal courts, praising the emperor and showing loyalty became more important; poetic quotes and pictures were added.\n" +
        "- **Babur**, founder of the Mughal empire, wrote his autobiography **'Tuzuk-i-Babari'**: his battles and his minute observations of regions, cities, local economy, customs and flora.\n" +
        "- **Abul Fazl's 'Akbarnama'** is very important for critical historiography: his method of collecting authentic documents and scrutinising them is looked upon as devoid of bias.\n\n" +
        "**Bakhar:** an important type of historical document of medieval times. It contains **eulogies of heroes** and stories of **historic events, battles and lives of great men**.\n" +
        "- **'Sabhasad Bakhar'**, by **Krishnaji Anant Sabhasad** during the reign of **Chhatrapati Rajaram Maharaj**, gives information about the rule of **Chhatrapati Shivaji Maharaj**.\n" +
        "- **'Bhausahebanchi Bakhar'** and **'Panipatachi Bakhar'** describe the **Battle of Panipat**.\n" +
        "- **'Holkaranchi Kaiphiyat'** tells of the Holkars and their contribution to Maratha rule.\n" +
        "- Types: biographies of kings, dynastic history, descriptions of events, history of a sect, autobiographies, regarding grievance, based on mythologies, and state administration by a king.",
      table: {
        columns: ["Work", "Author", "What it is about"],
        rows: [
          { cells: ["Rajtarangini", "Kalhana", "History of Kashmir"] },
          { cells: ["Tarikh-i-Phiruz Shahi", "Ziauddin Barani", "The purpose of historiography"], pyqExampleId: "d60b5887-574a-423e-a320-ba639232228f", noteAmber: "Board 2024 set this concept chart with four blanks." },
          { cells: ["Tuzuk-i-Babari", "Babur", "Descriptions of the battles fought by Babur"] },
          { cells: ["Akbarnama", "Abul Fazl", "Critical historiography from authentic documents"] },
          { cells: ["Sabhasad Bakhar", "Krishnaji Anant Sabhasad", "The reign of Chhatrapati Shivaji Maharaj"] },
          { cells: ["Bhausahebanchi Bakhar", "A Marathi bakhar", "The Battle of Panipat"] },
        ],
      },
      pyqExampleId: "451880a0-9fa7-427a-86b3-671c7ed793a1",
      selfCheckExample: {
        prompt: "A court historian records his king's victories and welfare schemes, and also a wrong tax policy, and notes how saints shaped people's cultural life. Whose view of the purpose of historiography is he following, and in which book was it stated?",
        steps: [
          "Writing about a ruler's failings and incorrect policies as well as his valour is Barani's rule.",
          "Barani also asked historians to note the impact of the wise, the learned and the saints.",
        ],
        answer: "Ziauddin Barani's view, stated in 'Tarikh-i-Phiruz Shahi'.",
      },
      practiceSet: [
        { prompt: "Why is the style of 'Rajtarangini' close to modern historiography?", answer: "Kalhana wrote it after critically examining inscriptions, coins, remains of ancient monuments, dynastic records and local traditions" },
        { prompt: "Name the two bakhars that describe the Battle of Panipat.", answer: "'Bhausahebanchi Bakhar' and 'Panipatachi Bakhar'" },
        { prompt: "Which work gives information about the Holkars?", answer: "'Holkaranchi Kaiphiyat'" },
        { prompt: "Give any four types of bakhars.", answer: "Any four: biographies of kings, dynastic history, descriptions of events, history of a sect, autobiographies, regarding grievance, based on mythologies, state administration by a king" },
      ],
      traps: [
        {
          title: "Sabhasad Bakhar: written under Rajaram, about Shivaji",
          body: "The **'Sabhasad Bakhar'** was written during the reign of **Chhatrapati Rajaram Maharaj**, but it is about the rule of **Chhatrapati Shivaji Maharaj**. Do not swap the two names.",
        },
        {
          title: "A bakhar reason needs examples",
          body: "'Bakhar is important' needs what it contains (**eulogies of heroes, historic events, battles, lives of great men**) and at least two named bakhars with their subjects. A definition alone earns half.",
        },
        {
          title: "Tuzuk-i-Babari is Babur's own book",
          body: "**'Tuzuk-i-Babari'** is Babur's **autobiography**, so the author is **Babur** himself, not a court historian.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhi-modern-period",
      name: "The modern period: archaeology and British writers",
      intuition:
        "Under British rule two things happened together. Archaeologists dug up ancient sites and pushed India's history back thousands of years. At the same time British officers wrote Indian history through the eyes of their rulers, often with prejudice.",
      definition:
        "**Archaeology under British rule:**\n" +
        "- **Sir Alexander Cunningham**, the **first Director General of the Archaeological Survey of India**, excavated many ancient sites, mainly those mentioned in **Buddhist texts**.\n" +
        "- The **Harappan Civilisation** was discovered during the tenure of **Sir John Marshall**. This traced the antiquity of Indian history to the **3rd millennium B.C.E.** or earlier.\n\n" +
        "**British officers' histories** show the strong influence of colonial policy:\n" +
        "- **James Mill**: three volumes of **'The History of British India'**, published in **1817**, the first book on Indian history by a British historian. It shows an absence of objective perspective and prejudice about Indian culture.\n" +
        "- **Mountstuart Elphinstone**, Governor of Bombay (now Mumbai): **'The History of India'**, published in **1841**.\n" +
        "- **Grant Duff**: **'A History of the Mahrattas'**, in three volumes; it too condemns Indian culture and history. **Colonel Todd's** writings on Rajasthan show the same tendency.\n" +
        "- **William Wilson Hunter's** two volumes show a somewhat impartial treatment.\n" +
        "- **Nilkanth Janardan Kirtane** and **Vishwanath Kashinath Rajwade** exposed the limitations of Grant Duff's writings.",
      table: {
        columns: ["Name", "Who he was", "Work or contribution"],
        rows: [
          { cells: ["Sir Alexander Cunningham", "First Director General of the Archaeological Survey of India", "Excavated sites named in Buddhist texts"], pyqExampleId: "eb0d0d80-d56d-430e-a60c-b08638e62d5a" },
          { cells: ["Sir John Marshall", "Archaeologist under British rule, after Cunningham", "Harappan Civilisation discovered in his tenure"] },
          { cells: ["James Mill", "British historian", "'The History of British India', 1817"] },
          { cells: ["Mountstuart Elphinstone", "Governor of Bombay", "'The History of India', 1841"] },
          { cells: ["Grant Duff", "British officer", "'A History of the Mahrattas', three volumes"], pyqExampleId: "a2f1945e-9ced-4335-9a94-f718517856e4" },
        ],
      },
      pyqExampleId: "1ff4a30c-80f0-4a47-af8c-7aa847e79d9d",
      selfCheckExample: {
        prompt: "Which discovery traced the antiquity of Indian history to the 3rd millennium B.C.E. or earlier, and during whose tenure was it made?",
        steps: [
          "The discovery is the Harappan Civilisation.",
          "It was made during the tenure of Sir John Marshall.",
        ],
        answer: "The Harappan Civilisation, discovered during Sir John Marshall's tenure.",
      },
      practiceSet: [
        { prompt: "Which was the first book on Indian history written by a British historian?", answer: "James Mill's 'The History of British India' (three volumes, 1817)" },
        { prompt: "Which two Indian historians exposed the limitations of Grant Duff's writings?", answer: "Nilkanth Janardan Kirtane and Vishwanath Kashinath Rajwade" },
        { prompt: "Whose writings on Indian history show a somewhat impartial treatment?", answer: "William Wilson Hunter's" },
        { prompt: "Whose writings on Rajasthan's history show the same tendency as Grant Duff's?", answer: "Colonel Todd's" },
      ],
      traps: [
        {
          title: "Cunningham first, Marshall later",
          body: "**Cunningham** was the **first** Director General of the Archaeological Survey of India. The **Harappan Civilisation** came to light later, in **Marshall's** tenure.",
        },
        {
          title: "Two different histories of India",
          body: "James Mill wrote **'The History of British India'** (1817). Elphinstone wrote **'The History of India'** (1841). A chart blank often tests exactly this pair.",
        },
      ],
    },
  ],
};
