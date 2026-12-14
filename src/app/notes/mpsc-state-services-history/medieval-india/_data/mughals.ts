import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_ME_MUGHALS_NOTE: SubtopicNote = {
  subtopicName: "The Mughals",
  title: "The Mughals",
  oneLineDefinition:
    "Akbar's reforms and court, Hemu, Mughal punishments, Mughal architecture, the learned women of the Mughal family, and the European travellers' books.",
  whyItMatters:
    "Ten questions in the bank. Four are match-the-pairs: Mughal women, punishments, travellers' books and Sanskrit authors. Learn each name with the one fact MPSC pairs it with.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmemu-court",
      name: "Akbar, Hemu and Mughal justice",
      intuition:
        "Akbar won his throne at the second Battle of Panipat against Hemu, then built a state that kept religion apart from politics.",
      definition:
        "- **Hemu**, the **wazir of Adil Shah**, began as a **market superintendent**, took the title **Vikramajit**, and won **22 battles** without a loss. He **lost** to Akbar at the **second Battle of Panipat (1556)**.\n" +
        "- **Akbar** separated religion from politics, claimed the final word on social law, discouraged child marriage and encouraged widow remarriage.\n" +
        "- In **1584** Akbar gave the title **Khan-i-Khanan** to **Abdul Rahim**.\n" +
        "- Mughal punishments: **Hadd**, fixed (death, amputation); **Tazir**, at the judge's discretion (warning, banishment); **Qisas**, retaliation, tit for tat; **Tashir**, public disgrace.",
      table: {
        columns: ["Name or term", "Fact"],
        rows: [
          { cells: ["Hemu", "Vikramajit; 22 battles; lost at Panipat, 1556"], pyqExampleId: "fab8d913-d744-4313-bbcc-d130ef87f441" },
          { cells: ["Khan-i-Khanan, 1584", "Abdul Rahim"], pyqExampleId: "6453a3b2-c381-4df4-a38b-69ed753c2a95" },
          { cells: ["Hadd", "Death or amputation"], pyqExampleId: "edf4a4b1-8cb3-427d-a6ab-ceeb820bf372" },
          { cells: ["Qisas", "Tit for tat"], pyqExampleId: "edf4a4b1-8cb3-427d-a6ab-ceeb820bf372" },
          { cells: ["Tashir", "Public disgrace"], pyqExampleId: "edf4a4b1-8cb3-427d-a6ab-ceeb820bf372" },
        ],
      },
      pyqExampleId: "fab8d913-d744-4313-bbcc-d130ef87f441",
      selfCheckExample: {
        prompt: "In Mughal law, what was Qisas?",
        steps: [
          "Hadd punishments were fixed by scripture and Tazir left to the judge.",
          "Qisas was retaliation: the offender suffered what he had done.",
        ],
        answer: "Retaliation, tit for tat.",
      },
      practiceSet: [
        { prompt: "On whom did Akbar bestow the title Khan-i-Khanan in 1584?", answer: "Abdul Rahim" },
        { prompt: "How did Hemu begin his career?", answer: "As a market superintendent" },
        { prompt: "Which Mughal punishment meant public disgrace?", answer: "Tashir" },
      ],
      traps: [
        {
          title: "Hemu lost at Panipat",
          body: "Three statements about Hemu are true: **Vikramajit**, **market superintendent**, **22 battles**. The fourth, that he **defeated Akbar at Panipat**, is false: Akbar's side won in **1556**.",
        },
        {
          title: "Khan-i-Khanan was Rahim, not Abul Fazl",
          body: "**Abul Fazl**, **Tansen** and **Hakim Humam** were all at Akbar's court, but the title **Khan-i-Khanan** went to **Abdul Rahim** in **1584**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmemu-culture",
      name: "Mughal art, women and writers",
      intuition:
        "Mughal architecture (मोगलकालीन स्थापत्य) and learning drew on many traditions, and MPSC pairs its buildings, writers and painters with one fact each.",
      definition:
        "- Mughal architecture was **Indian** in style, drew on **Persian** and **Hindu** arts, and shows **foreign** influence. That it was **influenced by no one** is false.\n" +
        "- Mughal women: **Gulbadan Begum**, the **Humayunnama**; **Salima Sultana**, **Persian poems**; **Jahanara**, **well read in Persian**; **Zeb-un-Nisa**, **calligraphy**.\n" +
        "- **Abdus Samad** was a famous painter; the **Takht-i-Taus** is the **Peacock Throne**; the **Bibi ka Maqbara** is the tomb of **Dilras Banu**. **Prince Azam Shah** was a Mughal, not a Bahmani ruler.\n" +
        "- Travellers' books: **Storia do Mogor**, **Manucci**; **Travels in the Mughal Empire**, **Bernier**; **Early Travels in India**, edited by **William Foster**.",
      table: {
        columns: ["Name", "Fact"],
        rows: [
          { cells: ["Gulbadan Begum", "Humayunnama"], pyqExampleId: "79bf539b-a387-4093-b70a-cf35f0c1b332" },
          { cells: ["Zeb-un-Nisa", "Calligraphy"], pyqExampleId: "79bf539b-a387-4093-b70a-cf35f0c1b332" },
          { cells: ["Bibi ka Maqbara", "Tomb of Dilras Banu"], pyqExampleId: "67690945-5314-4d4b-b6af-dc279ce12bf7" },
          { cells: ["Storia do Mogor", "Niccolao Manucci"], pyqExampleId: "dcaf0eab-fbae-4add-a5a4-c87ce0d7786c" },
          { cells: ["Travels in the Mughal Empire", "Bernier"], pyqExampleId: "dcaf0eab-fbae-4add-a5a4-c87ce0d7786c" },
        ],
      },
      pyqExampleId: "79bf539b-a387-4093-b70a-cf35f0c1b332",
      selfCheckExample: {
        prompt: "Which Mughal princess wrote an account of her brother Humayun's reign?",
        steps: [
          "Babur's daughter, Humayun's sister, wrote it at Akbar's request.",
          "The book is the Humayunnama.",
        ],
        answer: "Gulbadan Begum.",
      },
      practiceSet: [
        { prompt: "Whose tomb is the Bibi ka Maqbara?", answer: "Dilras Banu's" },
        { prompt: "Who wrote Travels in the Mughal Empire?", answer: "Bernier" },
        { prompt: "What is the Takht-i-Taus?", answer: "The Peacock Throne" },
      ],
      traps: [
        {
          title: "Azam Shah was a Mughal prince",
          body: "Of the four pairs, the wrong one calls **Prince Azam Shah** a **Bahmani ruler**. He was Aurangzeb's son; the other three pairs are correct.",
        },
        {
          title: "Manucci wrote Storia, Bernier wrote Travels",
          body: "The two European writers are swapped in the options. **Storia do Mogor** is **Manucci's**; **Travels in the Mughal Empire** is **Bernier's**.",
        },
      ],
    },
  ],
};
