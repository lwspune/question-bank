import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AN_GUPTAS_NOTE: SubtopicNote = {
  subtopicName: "Guptas, Harsha and the Regional Dynasties",
  title: "Guptas, Harsha and the Regional Dynasties",
  oneLineDefinition:
    "Samudragupta and the tribal states, Kumaragupta's title, Gupta temples, Harsha's plays and neighbours, the Satavahanas and Shungas, and the dynasties of the south and west.",
  whyItMatters:
    "Eleven questions in the bank. Three are about Harsha, and two about Samudragupta. Learn each king with his title, his court and the dynasty around him.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsangu-guptas",
      name: "The Guptas",
      intuition:
        "The Guptas are asked through their kings' titles and courts: Samudragupta the conqueror, Kumaragupta the Mahendraditya.",
      definition:
        "- **Vincent Smith** called **Samudragupta** the **Indian Napoleon**. The poet **Harisena** was his court poet and the Buddhist scholar **Vasubandhu** was at his court.\n" +
        "- The **Malavas**, **Arjunayanas**, **Yaudheyas**, **Madrakas**, **Abhiras**, **Prarjunas**, **Sanakanikas**, **Kakas** and **Kharaparikas** were **tribal states that surrendered to Samudragupta**.\n" +
        "- **Kumaragupta I** took the title **Mahendraditya**.\n" +
        "- Gupta temples: a **Shiva** temple at **Bhumara**, a **Parvati** temple at **Nachna**, a **Vishnu** temple at **Tigawa**. The **Udayagiri** caves are famous for the **Varaha (Vishnu)** panel.",
      table: {
        columns: ["King or place", "Fact"],
        rows: [
          { cells: ["Samudragupta", "Indian Napoleon; Harisena his court poet"], pyqExampleId: "26bc9253-c00c-428f-b3e2-acf5f9216d18" },
          { cells: ["Malavas, Yaudheyas, Abhiras and others", "Tribal states that surrendered to Samudragupta"], pyqExampleId: "d90f5d09-72a5-4491-b193-e19bbb78df5c" },
          { cells: ["Kumaragupta I", "Mahendraditya"], pyqExampleId: "a4fbcb92-daa1-42cf-9953-7867e2e42d83" },
          { cells: ["Bhumara, Nachna, Tigawa", "Shiva, Parvati, Vishnu temples"] },
        ],
      },
      pyqExampleId: "26bc9253-c00c-428f-b3e2-acf5f9216d18",
      selfCheckExample: {
        prompt: "Which Gupta king does the Allahabad pillar inscription praise, and who wrote it?",
        steps: [
          "The inscription lists the conquests of Samudragupta, including the tribal states that surrendered to him.",
          "It was composed by his court poet Harisena.",
        ],
        answer: "Samudragupta; written by Harisena.",
      },
      practiceSet: [
        { prompt: "Which historian called Samudragupta the Indian Napoleon?", answer: "Vincent Smith" },
        { prompt: "Which Gupta king took the title Mahendraditya?", answer: "Kumaragupta I" },
        { prompt: "To which king did the Yaudheyas and Malavas surrender?", answer: "Samudragupta" },
      ],
      traps: [
        {
          title: "Harisena was the poet, not the king",
          body: "In the describe-the-king question **Harisena** is an option, but he was **Samudragupta's court poet**. The founder of the great empire is **Samudragupta**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsangu-harsha",
      name: "Harsha and his neighbours",
      intuition:
        "Harsha (हर्षवर्धन) of Kanauj was a king who wrote plays, and Hiuen Tsang's visit set his relations with the kings around him.",
      definition:
        "- **Harsha** wrote three Sanskrit plays: **Priyadarshika**, **Ratnavali** and **Nagananda**.\n" +
        "- The **Harshacharita** was written by his court poet **Banabhatta**, not by Harsha.\n" +
        "- The king of **Kamarupa** dared not keep the Chinese pilgrim at his capital against Harsha's wish. The ruler of **Sind** had already been humbled by **Prabhakaravardhana**.\n" +
        "- The ruler of **Kashmir** had to surrender a **tooth relic** of the Buddha to Harsha. The ruler of **Valabhi** fled before Harsha but later married his daughter.",
      table: {
        columns: ["Work or ruler", "Fact"],
        rows: [
          { cells: ["Priyadarshika, Ratnavali, Nagananda", "Plays by Harsha"], pyqExampleId: "68f45610-74b0-4940-918f-d3d34471a661" },
          { cells: ["Harshacharita", "Banabhatta"], pyqExampleId: "68f45610-74b0-4940-918f-d3d34471a661" },
          { cells: ["Kashmir", "Gave up a tooth relic to Harsha"], pyqExampleId: "b41c458d-e86e-4269-ba3b-7d9565f082a4" },
          { cells: ["Valabhi", "Married Harsha's daughter"], pyqExampleId: "b41c458d-e86e-4269-ba3b-7d9565f082a4" },
        ],
      },
      pyqExampleId: "68f45610-74b0-4940-918f-d3d34471a661",
      selfCheckExample: {
        prompt: "Which ruler near Harsha's kingdom had already been humbled by Harsha's father?",
        steps: [
          "Harsha's father was Prabhakaravardhana of Thanesar.",
          "He had defeated the ruler of Sind.",
        ],
        answer: "The ruler of Sind.",
      },
      practiceSet: [
        { prompt: "Name the three plays written by Harsha.", answer: "Priyadarshika, Ratnavali and Nagananda" },
        { prompt: "Who wrote the Harshacharita?", answer: "Banabhatta" },
        { prompt: "Which ruler surrendered a tooth relic of the Buddha to Harsha?", answer: "The ruler of Kashmir" },
      ],
      traps: [
        {
          title: "Harsha did not write the Harshacharita",
          body: "The **Harshacharita** is about Harsha, written by **Banabhatta**. Harsha's own works are the three plays.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsangu-dynasties",
      name: "Satavahanas, Shungas and the regional dynasties",
      intuition:
        "Around and after the big empires, many regional dynasties ruled the Deccan, the south and the west. MPSC pairs each with its founder or its capital.",
      definition:
        "- **Simuka** founded the **Satavahana** dynasty (सातवाहन घराणे).\n" +
        "- Kalidasa's play **Malavikagnimitra** shows the **Shunga** king **Agnimitra** marrying **Malavika** of **Vidarbha**: a tie between the Shunga and Vidarbha (Yajnasena) families.\n" +
        "- **Aparajita**, **Pallava**; **Aditya I**, **Chola**; **Vijayalaya**, founder of the **Chola** line; **Bhoja I**, **Gurjara-Pratihara**.\n" +
        "- Capitals: **Maitrakas**, **Valabhi**; **Chahamanas**, **Shakambhari**; **Gurjaras**, **Broach**; **Paramaras**, **Dhara**.",
      table: {
        columns: ["Dynasty or king", "Fact"],
        rows: [
          { cells: ["Simuka", "Founder of the Satavahanas"], pyqExampleId: "81fc4ef4-671a-4aec-a51a-dad3c56cd123" },
          { cells: ["Malavikagnimitra", "Shunga and Vidarbha families"], pyqExampleId: "da8faf4c-8dde-4b13-acce-01bc082045b8" },
          { cells: ["Vijayalaya", "Founder of the Chola dynasty"], pyqExampleId: "8ab95e16-2e21-4260-986c-92123aeda134" },
          { cells: ["Maitrakas", "Valabhi"], pyqExampleId: "a93649f0-f402-4d94-8393-ec05d545ee89" },
          { cells: ["Paramaras", "Dhara"], pyqExampleId: "a93649f0-f402-4d94-8393-ec05d545ee89" },
        ],
      },
      pyqExampleId: "a93649f0-f402-4d94-8393-ec05d545ee89",
      selfCheckExample: {
        prompt: "Which two royal families does Kalidasa's Malavikagnimitra join by marriage?",
        steps: [
          "The hero is Agnimitra, a king of the Shunga dynasty.",
          "The heroine Malavika is a princess of Vidarbha, of Yajnasena's family.",
        ],
        answer: "The Shungas and the Vidarbha (Yajnasena) family.",
      },
      practiceSet: [
        { prompt: "Who founded the Satavahana dynasty?", answer: "Simuka" },
        { prompt: "From which city did the Chahamanas rule?", answer: "Shakambhari" },
        { prompt: "To which dynasty did Bhoja I belong?", answer: "The Gurjara-Pratiharas" },
      ],
      traps: [
        {
          title: "Aditya I ruled, Vijayalaya founded",
          body: "Both are Cholas. **Vijayalaya** is the **founder** of the Chola line; **Aditya I** was a later Chola king.",
        },
      ],
    },
  ],
};
