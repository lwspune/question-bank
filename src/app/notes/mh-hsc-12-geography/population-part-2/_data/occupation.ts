import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_OCCUPATION_NOTE: SubtopicNote = {
  subtopicName: "Occupational Structure",
  title: "Occupational Structure of a Population",
  oneLineDefinition:
    "How the working population is shared among primary, secondary and tertiary work, why that share measures development, and how India's structure changed from 1901 to 2011.",
  whyItMatters:
    "Sixteen questions, seven from board papers: a 2025 bar graph on India's cultivators and agricultural labourers, a true or false on working population (2025) and the reason developed countries farm less (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp2-occupation-sectors",
      name: "Occupational structure and development",
      intuition:
        "Poor, farming countries put most workers in the fields. As a country develops, factories and services take more and more of them.",
      definition:
        "The **working population** (men and women aged **15 to 59**) works in **primary, secondary, tertiary and quaternary** occupations.\n\n" +
        "The share of workers in each sector is a **good indicator of economic development**:\n\n" +
        "- only a **developed economy** with industries and infrastructure can absorb more workers in the secondary, tertiary and quaternary sectors;\n" +
        "- where the economy is still **agrarian**, the share in **primary** activities is high.\n\n" +
        "A high share of working population raises the chances of economic development.",
      table: {
        columns: ["Economy", "Largest share of workers"],
        rows: [
          { cells: ["Agrarian, developing", "Primary sector (farming, fishing, mining)"] },
          { cells: ["Developed, industrial", "Secondary, tertiary and quaternary sectors"], pyqExampleId: "97a00016-b442-451a-820c-6c2f47afabab" },
        ],
      },
      pyqExampleId: "3aed34c1-ef2f-469d-986e-aa03c29b361d",
      selfCheckExample: {
        prompt: "Country P has 70 per cent of its workers in agriculture; country Q has 5 per cent. Which is more developed, and why?",
        steps: ["A large primary share means an agrarian economy.", "A small primary share means industries and services absorb the workers."],
        answer: "Q, because its economy can employ most workers outside agriculture.",
      },
      practiceSet: [
        { prompt: "What age group forms the working population?", answer: "15 to 59 years" },
        { prompt: "True or false: a high proportion of working population raises the possibility of economic development.", answer: "True" },
      ],
      traps: [
        {
          title: "Low farm share is not low farm output",
          body: "Developed countries farm with **machines**, so few workers produce a lot. Their low share in agriculture shows **development**, not neglect of farming.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp2-india-occupation",
      name: "India's occupational structure, 1901 to 2011",
      intuition:
        "For seventy years about seven Indian workers in ten stayed in the primary sector. Only after 1981 did factories and services start pulling them away.",
      definition:
        "From the book's **Table 2.3**:\n\n" +
        "- **Primary** stayed about **72%** from 1901 to 1971, then fell to **48.96%** in 2011.\n" +
        "- **Secondary** rose from about 12% to **23.52%** in 2011; its lowest was **10.0% in 1951**.\n" +
        "- **Tertiary** rose from 15.6% to **27.52%** in 2011.\n" +
        "- **Cultivators** were highest in **1961 (52.8%)**; **agricultural labourers** were lowest in **1961 (16.7%)** among the census years after 1951.\n\n" +
        "For such data the suitable diagram is a **multiple (compound) bar diagram**, one group of bars per census year.",
      table: {
        columns: ["Year", "Primary (%)", "Secondary (%)", "Tertiary (%)"],
        rows: [
          { cells: ["1901", "71.9", "12.5", "15.6"] },
          { cells: ["1951", "72.7", "10.0", "17.3"], pyqExampleId: "7a5e71c4-d573-4ca6-b505-714e9b99db31" },
          { cells: ["1971", "72.6", "10.7", "16.7"], pyqExampleId: "b1661b9e-42a0-4cfb-acef-e25a556b82cf" },
          { cells: ["1991", "67.4", "12.1", "20.5"] },
          { cells: ["2011", "48.96", "23.52", "27.52"] },
        ],
        caption: "From the book's Table 2.3, Occupational Structure of India.",
      },
      pyqExampleId: "a5e443ed-d9a6-47e3-9283-8edc4dbbd16a",
      selfCheckExample: {
        prompt: "From the table, by how many percentage points did the primary sector's share fall between 1991 and 2011?",
        steps: ["67.4 minus 48.96 = 18.44."],
        answer: "18.44 percentage points.",
      },
      practiceSet: [
        { prompt: "In which sector is India's working population decreasing?", answer: "The primary sector" },
        { prompt: "Which diagram suits the sector shares of several census years?", answer: "A multiple bar diagram" },
      ],
      traps: [
        {
          title: "Percentage points, not per cent",
          body: "A fall from 67.4% to 48.96% is a fall of **18.44 percentage points**. Say 'points' when you subtract two percentages.",
        },
      ],
    },
  ],
};
