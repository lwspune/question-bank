import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_HC_HISTORY_NOTE: SubtopicNote = {
  subtopicName: "Ancient India to Freedom",
  title: "Ancient India to Freedom",
  oneLineDefinition:
    "India's story runs from the Indus Valley cities, through the kingdoms of the Buddha's time and the Delhi Sultans and Mughals, to the freedom struggle that ended in 1947.",
  whyItMatters:
    "Eleven questions are here: three EASY and eight MODERATE. Five are ancient and medieval (the largest early civilisation, the Buddha's clan, the first army with elephants, a traveller's ruler and a poet's ruler) and six are modern (four dates and events of the freedom struggle, a tribal leader and a reformer).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6hchi-early",
      name: "Ancient and medieval India",
      intuition:
        "Hang each fact on a ruler or a period. A traveller, a poet or a battle is easy to place once you know whose reign it fell in.",
      definition:
        "- The **Indus Valley (Harappan) Civilisation**, about 4,500 years old, covered the largest area of all early river civilisations. Its cities include Harappa, Mohenjo-daro, Lothal and Dholavira.\n" +
        "- Around 600 BCE India had **16 big kingdoms (mahajanapadas)**. **Magadha** grew strongest; it was the first to use elephants in war, and its later capital was **Pataliputra**.\n" +
        "- Some groups were ruled by assemblies, not kings (ganas). The **Buddha** was born in the **Sakya** gana, at **Lumbini**.\n" +
        "- The **Mughal** emperors in order: Babur, Humayun, **Akbar**, Jahangir, **Shah Jahan**, Aurangzeb.",
      table: {
        columns: ["Visitor or writer", "Came or wrote in the time of"],
        rows: [
          { cells: ["Megasthenes (Greek)", "Chandragupta Maurya"] },
          { cells: ["Al-Biruni", "Mahmud of Ghazni"] },
          { cells: ["Ibn Battuta (Morocco)", "Muhammad bin Tughlaq"] },
          { cells: ["Tulsidas (Ramcharitmanas)", "Akbar"] },
          { cells: ["Abul Fazl (Akbarnama)", "Akbar"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where was the Buddha born?",
        steps: ["The place is in today's Nepal."],
        answer: "Lumbini",
      },
      practiceSet: [
        { prompt: "What was Magadha's later capital?", answer: "Pataliputra" },
        { prompt: "Who was the first Mughal emperor?", answer: "Babur" },
        { prompt: "Al-Biruni came to India with which ruler?", answer: "Mahmud of Ghazni" },
        { prompt: "Which Mughal emperor built the Taj Mahal?", answer: "Shah Jahan" },
      ],
      pyqExampleId: "f720ee25-9a1f-4e0a-92f8-786672ab61f8",
      traps: [
        {
          title: "Neighbouring rulers as options",
          body: "Options for a traveller or poet are usually rulers of the same period. Place the person by century first, then pick the ruler of that century.",
        },
        {
          title: "BCE years count down",
          body: "Before the Common Era, a bigger number is earlier: 600 BCE comes before 300 BCE.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6hchi-freedom",
      name: "The freedom struggle and reformers",
      intuition:
        "The freedom struggle is a line of dates. Learn the line once, in order, and every date question becomes a lookup.",
      definition:
        "- **Gandhiji** returned from South Africa in **1915**; his first satyagraha in India was at **Champaran** (1917).\n" +
        "- **Subhas Chandra Bose** led the **Indian National Army** and gave the call **Delhi Chalo** from **Singapore** in 1943.\n" +
        "- **Birsa Munda** of the Munda tribe led the **Ulgulan** (great revolt) against the British in present-day Jharkhand.\n" +
        "- Reformers: **Raja Ram Mohan Roy** founded the **Brahmo Samaj** (1828); **Swami Dayanand Saraswati** the **Arya Samaj** (1875); **Swami Vivekananda** the **Ramakrishna Mission** (1897).",
      table: {
        columns: ["Year", "Event"],
        rows: [
          { cells: ["1857", "the First War of Independence (the Revolt of 1857)"] },
          { cells: ["1885", "the Indian National Congress is founded"] },
          { cells: ["1915", "Gandhiji returns from South Africa"] },
          { cells: ["1919", "Jallianwala Bagh massacre, Amritsar (13 April)"] },
          { cells: ["1920", "Non-Cooperation Movement"] },
          { cells: ["1930", "Dandi March (Salt Satyagraha)"] },
          { cells: ["1942", "Quit India Movement (Do or Die), August"] },
          { cells: ["1947", "Independence, 15 August"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which year did India become independent?",
        steps: ["The last row of the line."],
        answer: "1947",
      },
      practiceSet: [
        { prompt: "In which year was the Dandi March?", answer: "1930" },
        { prompt: "Who founded the Brahmo Samaj?", answer: "Raja Ram Mohan Roy" },
        { prompt: "Where was Gandhiji's first satyagraha in India?", answer: "Champaran (1917)" },
        { prompt: "In which year was the Indian National Congress founded?", answer: "1885" },
      ],
      pyqExampleId: "b4a03656-0c3f-4a8e-8247-a4bd6b9527b3",
      traps: [
        {
          title: "Dates one year apart",
          body: "Date options sit next to each other (1915, 1916, 1917). Learn each date with its event, not as a rough decade.",
        },
        {
          title: "Three Samajs",
          body: "Brahmo, Arya and Prarthana Samaj had different founders. Tie each to its founder by name.",
        },
      ],
    },
  ],
};
