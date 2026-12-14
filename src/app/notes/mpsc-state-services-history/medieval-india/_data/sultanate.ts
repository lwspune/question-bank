import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_ME_SULTANATE_NOTE: SubtopicNote = {
  subtopicName: "The Delhi Sultanate",
  title: "The Delhi Sultanate",
  oneLineDefinition:
    "Aibak and the Slave dynasty, Ghori's governors, the Sayyid sultans, Alauddin and Muhammad bin Tughlaq against the Ulemas, the land taxes, and the historians and travellers of the age.",
  whyItMatters:
    "Eleven questions in the bank. Two ask you to name a ruler from a description, and two are match-the-pairs. Learn the dynasties in order, each sultan's reforms, and each historian with his book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmesu-rulers",
      name: "From the Slave dynasty to the Sayyids",
      intuition:
        "Muhammad Ghori's slave Qutb-ud-din Aibak founded the first dynasty of the Delhi Sultanate, the Slave dynasty (गुलाम घराणे), in 1206.",
      definition:
        "- **Aibak** was a slave from **Turkestan**, bought at **Nishapur** by **Qazi Fakhruddin Abdul Aziz Kufi**; the Qazi's son sold him on, and he reached **Muhammad of Ghur**.\n" +
        "- He founded the **Slave dynasty (1206 to 1290)**. Mahmud of Ghazni and Ghori did not found it, and **Iltutmish** ruled later.\n" +
        "- After **Ghori's** death his governors ruled almost on their own: **Yaldoz**, the **Afghan mountains**; **Qubacha**, the **Indus**; **Bakhtiyar Khalji**, **Bengal**; **Aibak**, **Delhi**.\n" +
        "- The **Sayyid dynasty** (सय्यद घराणे, 1414 to 1451) had four sultans: **Khizr Khan**, **Mubarak Shah**, **Muhammad Shah** and **Alam Shah**.",
      table: {
        columns: ["Ruler", "Fact"],
        rows: [
          { cells: ["Qutb-ud-din Aibak", "Founded the Slave dynasty, 1206"], pyqExampleId: "d17688c7-5a69-423b-9cc7-bafae4fa94f6" },
          { cells: ["Yaldoz", "Afghan mountains"], pyqExampleId: "1676f494-ae71-4dda-8239-0f05eb9aa59d" },
          { cells: ["Qubacha", "Indus region"], pyqExampleId: "1676f494-ae71-4dda-8239-0f05eb9aa59d" },
          { cells: ["Bakhtiyar Khalji", "Bengal"], pyqExampleId: "1676f494-ae71-4dda-8239-0f05eb9aa59d" },
          { cells: ["Khizr Khan to Alam Shah", "The four Sayyid sultans"], pyqExampleId: "db5cf6c7-6b7a-465e-8121-077d94487b64" },
        ],
      },
      pyqExampleId: "1676f494-ae71-4dda-8239-0f05eb9aa59d",
      selfCheckExample: {
        prompt: "Which slave was bought at Nishapur by a Qazi and later sold to Muhammad of Ghur?",
        steps: [
          "The story of a Turkish boy sold from merchant to Qazi to Ghori is the early life of one Sultan.",
          "That boy rose to found the Slave dynasty at Delhi.",
        ],
        answer: "Qutb-ud-din Aibak.",
      },
      practiceSet: [
        { prompt: "Who founded the Slave dynasty that ruled from 1206 to 1290?", answer: "Qutb-ud-din Aibak" },
        { prompt: "Which of Ghori's governors ruled Bengal after his death?", answer: "Muhammad bin Bakhtiyar Khalji" },
        { prompt: "Who was the first Sultan of the Sayyid dynasty?", answer: "Khizr Khan" },
      ],
      traps: [
        {
          title: "Ghori was the master, not the founder",
          body: "**Muhammad Ghori** conquered north India and **Iltutmish** consolidated it, but the dynasty's **founder** was **Aibak**. Only that statement is correct.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmesu-state",
      name: "Sultans, Ulemas and administration",
      intuition:
        "Two sultans kept the Ulemas (उलेमा), the religious scholars, out of state affairs: Alauddin Khalji and Muhammad bin Tughlaq.",
      definition:
        "- **Alauddin Khalji** broke the dominance of the **Ulemas** in the state, was a strong general, was the **first Sultan to attack the southern kingdoms**, and had **Amir Khusrau** at his court.\n" +
        "- **Muhammad bin Tughlaq** also refused the Ulemas a say in state affairs, and set up the **Diwan-i-Amir-i-Kohi**, a department to develop agriculture.\n" +
        "- **Khiraj** was the land tax on non-Muslim landholders; Muslim landholders paid **ushr**.",
      table: {
        columns: ["Sultan or term", "Fact"],
        rows: [
          { cells: ["Alauddin Khalji", "Curbed the Ulemas; first to attack the south; Amir Khusrau"], pyqExampleId: "ad0211a2-5480-4271-bfb5-4ac399ead5b3" },
          { cells: ["Muhammad bin Tughlaq", "Diwan-i-Amir-i-Kohi"], pyqExampleId: "10f8bb3e-0006-4c23-a82a-5b3b529ef6eb" },
          { cells: ["Khiraj", "Land tax on non-Muslims"] },
        ],
      },
      pyqExampleId: "ad0211a2-5480-4271-bfb5-4ac399ead5b3",
      selfCheckExample: {
        prompt: "What was the Diwan-i-Amir-i-Kohi, and which Sultan set it up?",
        steps: [
          "It was a separate department meant to bring more land under cultivation.",
          "It was created by Muhammad bin Tughlaq.",
        ],
        answer: "A department of agriculture, set up by Muhammad bin Tughlaq.",
      },
      practiceSet: [
        { prompt: "Which poet was at the court of Alauddin Khalji?", answer: "Amir Khusrau" },
        { prompt: "Which Sultan was the first to attack the southern kingdoms?", answer: "Alauddin Khalji" },
        { prompt: "Name two Sultans who kept the Ulemas out of state affairs.", answer: "Alauddin Khalji and Muhammad bin Tughlaq" },
      ],
      traps: [
        {
          title: "Firoz Shah gave the Ulemas more, not less",
          body: "**Firoz Shah Tughlaq** leaned on the Ulemas. The pair that kept them out of state affairs is **Alauddin Khalji** and **Muhammad bin Tughlaq**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmesu-writers",
      name: "Historians and travellers",
      intuition:
        "The Sultanate is known through the books of its historians and visitors. MPSC matches each writer with his book.",
      definition:
        "- **Ziauddin Barani**, **Fatawa-i-Jahandari**; **Isami**, **Futuh-us-Salatin**; **Ibn Battuta**, **Kitab-ur-Rahla**; **Ahmad Yadgar**, **Tarikh-i-Salatin-i-Afghana**.\n" +
        "- **Al-Biruni**, who came with **Mahmud of Ghazni**, wrote **Tahqiq-i-Hind**, a detailed account of north India.",
      table: {
        columns: ["Writer", "Book"],
        rows: [
          { cells: ["Ziauddin Barani", "Fatawa-i-Jahandari"], pyqExampleId: "e2966385-0201-4811-abc2-575bc0027477" },
          { cells: ["Isami", "Futuh-us-Salatin"], pyqExampleId: "e2966385-0201-4811-abc2-575bc0027477" },
          { cells: ["Ibn Battuta", "Kitab-ur-Rahla"], pyqExampleId: "e2966385-0201-4811-abc2-575bc0027477" },
          { cells: ["Al-Biruni", "Tahqiq-i-Hind"], pyqExampleId: "f30f0a09-512d-4d44-b04f-df742fe4ecb3" },
        ],
      },
      pyqExampleId: "e2966385-0201-4811-abc2-575bc0027477",
      selfCheckExample: {
        prompt: "Which scholar who came to India with Mahmud of Ghazni wrote an account of north India?",
        steps: [
          "Mahmud brought the scholar from Khwarazm, who learnt Sanskrit in India.",
          "His book on India's people, religion and science is Tahqiq-i-Hind.",
        ],
        answer: "Al-Biruni.",
      },
      practiceSet: [
        { prompt: "Who wrote the Fatawa-i-Jahandari?", answer: "Ziauddin Barani" },
        { prompt: "Which book did Ibn Battuta write?", answer: "Kitab-ur-Rahla (the Rihla)" },
        { prompt: "Who wrote the Tarikh-i-Salatin-i-Afghana?", answer: "Ahmad Yadgar" },
      ],
      traps: [
        {
          title: "Al-Biruni wrote, Mahmud conquered",
          body: "**Mahmud of Ghazni** is an option for **Tahqiq-i-Hind**, but he was the conqueror. The book is **Al-Biruni's**; **Ibn Battuta** came in the fourteenth century.",
        },
      ],
    },
  ],
};
