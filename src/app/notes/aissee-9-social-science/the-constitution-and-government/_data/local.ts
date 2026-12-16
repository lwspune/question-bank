import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CG_LOCAL_NOTE: SubtopicNote = {
  subtopicName: "Local Government",
  title: "Local Government",
  oneLineDefinition:
    "Villages are run by panchayats (with the Gram Sabha keeping watch and the Nyaya Panchayat settling small disputes), the Patwari keeps land records, and cities are run by Municipal Corporations.",
  whyItMatters:
    "Six questions are on this page. Four are on the panchayat system (which body does the judicial work, how long a Gram Panchayat lasts, who forms the Gram Sabha, and which body is local self-government) and two on other local officials and bodies (the Patwari's work and what a Municipal Corporation does not do).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cglo-panchayat",
      name: "The panchayat system",
      intuition:
        "People know their own village's problems best, so the village runs many of its own affairs. The whole village meets as the Gram Sabha, and the people it elects run the day-to-day work as the Gram Panchayat.",
      definition:
        "- **Panchayati Raj** has three levels: **Gram Panchayat** (village), **Panchayat Samiti** (block) and **Zila Parishad** (district).\n" +
        "- The **Gram Sabha** is every adult (**18 years or more**) living in the area of a Panchayat. It approves the Panchayat's work and stops it from misusing money.\n" +
        "- The **Gram Panchayat** is formed by the **ward members (Panchs)** and the **Sarpanch** (head). It is elected for **5 years**. A **Secretary** appointed by the government calls its meetings and keeps records.\n" +
        "- The **Nyaya Panchayat** does the **judicial work** at the village level, settling small disputes.\n" +
        "- Panchayats and municipal bodies are **local self-government**. The Vidhan Sabha, Lok Sabha and Rajya Sabha are not.",
      table: {
        columns: ["Body", "Who or what it is"],
        rows: [
          { cells: ["Gram Sabha", "All adults of the Panchayat area"] },
          { cells: ["Gram Panchayat", "Ward Panchs and the Sarpanch, elected for 5 years"] },
          { cells: ["Nyaya Panchayat", "Settles small disputes in the village"] },
          { cells: ["Panchayat Samiti", "Panchayat body at the block level"] },
          { cells: ["Zila Parishad", "Panchayat body at the district level"] },
        ],
      },
      selfCheckExample: {
        prompt: "At which level does the Zila Parishad work?",
        steps: ["The three levels are village, block and district; the Zila Parishad is the district level."],
        answer: "The district level",
      },
      practiceSet: [
        { prompt: "Who is the head of a Gram Panchayat?", answer: "The Sarpanch" },
        { prompt: "What is the minimum age to be a member of the Gram Sabha?", answer: "18 years" },
        { prompt: "Name the panchayat body at the block level.", answer: "The Panchayat Samiti" },
        { prompt: "Who calls the meetings of the Gram Panchayat and keeps its records?", answer: "The Secretary" },
      ],
      pyqExampleId: "f657efb0-3751-44c6-be21-ea330398f783",
      traps: [
        {
          title: "Gram Sabha and Gram Panchayat",
          body: "The Gram Sabha is all the adults of the area. The Panchs and the Sarpanch they elect form the Gram Panchayat.",
        },
        {
          title: "Nyaya Panchayat judges, Gram Panchayat runs",
          body: "Small disputes go to the Nyaya Panchayat. The Gram Panchayat does the village's administrative work.",
        },
        {
          title: "Five years, like other elected bodies",
          body: "A Gram Panchayat is elected for five years, the same term as the Lok Sabha and the Legislative Assembly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cglo-officials",
      name: "The Patwari and city government",
      intuition:
        "Every farm's size and owner must be written down, so a land official keeps the records. In a city, a Municipal Corporation looks after the things everyone shares: streets, water, garbage and health.",
      definition:
        "- The **Patwari** **measures land and keeps the land records** of a group of villages. The Patwari also collects land revenue. The **Tehsildar** supervises the Patwaris.\n" +
        "- A big city is run by a **Municipal Corporation**; a smaller town by a **Municipal Council**.\n" +
        "- The city is divided into **wards**, each electing a **councillor**. The **Commissioner** and staff carry out the work.\n" +
        "- A Municipal Corporation **collects garbage**, supplies water, keeps streets clean and lit, **runs schools** and hospitals, and **prevents the outbreak of diseases**.\n" +
        "- **Defence** is the work of the Union government, not of a city body.",
      table: {
        columns: ["Official or body", "Main work"],
        rows: [
          { cells: ["Patwari", "Measures land and keeps land records"] },
          { cells: ["Tehsildar", "Supervises the Patwaris"] },
          { cells: ["Ward councillor", "Elected member of the Municipal Corporation"] },
          { cells: ["Commissioner", "Heads the work of the Municipal Corporation"] },
          { cells: ["Police", "Maintain law and order"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who supervises the work of the Patwaris?",
        steps: ["The Tehsildar is the officer above the Patwaris."],
        answer: "The Tehsildar",
      },
      practiceSet: [
        { prompt: "Which local body runs a smaller town?", answer: "The Municipal Council" },
        { prompt: "What is the elected member of a city ward called?", answer: "A councillor" },
        { prompt: "Name two services a Municipal Corporation gives a city.", answer: "Garbage collection and water supply (or schools, street lights)" },
        { prompt: "Besides keeping land records, what does a Patwari collect?", answer: "Land revenue" },
      ],
      pyqExampleId: "10b0d81f-8a77-4ad1-a1a2-ad55e9ce971b",
      traps: [
        {
          title: "Land records, not law and order",
          body: "The Patwari measures land and keeps its records. Law and order is the work of the police.",
        },
        {
          title: "Defence is not a city job",
          body: "A Municipal Corporation looks after local services. Defence belongs to the Union government.",
        },
      ],
    },
  ],
};
