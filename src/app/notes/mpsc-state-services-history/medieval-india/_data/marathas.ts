import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_ME_MARATHAS_NOTE: SubtopicNote = {
  subtopicName: "Later Mughals, Marathas and Composite Culture",
  title: "Later Mughals, Marathas and Composite Culture",
  oneLineDefinition:
    "The later Mughals in order, the Nizam of Hyderabad, Sawai Jai Singh's observatories, chauth and sardeshmukhi, why the Maratha power fell, Vidyapati, and the practices of Sufism.",
  whyItMatters:
    "Eight questions in the bank. Two are about the Marathas: their taxes and the weaknesses that brought them down. Learn the later Mughals in order, each successor state with its founder, and each Maratha tax with its share.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmema-successors",
      name: "Later Mughals and the successor states",
      intuition:
        "After Aurangzeb died in 1707, weak emperors followed one another and governors turned their provinces into kingdoms.",
      definition:
        "- Later Mughals in order: **Bahadur Shah I** (1707), **Jahandar Shah** (1712), **Muhammad Shah** (1719), **Ahmad Shah** (1748).\n" +
        "- **Chin Qilich Khan** took the title **Nizam-ul-Mulk**, became **Governor of the Deccan** and founded the **Asaf Jahi** dynasty, the **Nizams of Hyderabad**.\n" +
        "- **Sawai Jai Singh** of Amber built **Jaipur** and observatories at **Delhi**, **Jaipur**, **Ujjain**, **Varanasi** and **Mathura**, none at Udaipur or Allahabad.",
      table: {
        columns: ["Name", "Fact"],
        rows: [
          { cells: ["Bahadur Shah I", "First of the later Mughals, 1707"], pyqExampleId: "4e774568-7f4a-46f3-bf27-7d460abdc4a5" },
          { cells: ["Ahmad Shah", "Last of the four, 1748"], pyqExampleId: "4e774568-7f4a-46f3-bf27-7d460abdc4a5" },
          { cells: ["Chin Qilich Khan", "Nizam-ul-Mulk; Asaf Jahi dynasty"], pyqExampleId: "8869793d-3464-40a4-8941-4221f0379c9c" },
          { cells: ["Sawai Jai Singh", "Jaipur; observatories at five places"], pyqExampleId: "caa662c3-f70a-4b0d-b063-304e44a72065" },
        ],
      },
      pyqExampleId: "4e774568-7f4a-46f3-bf27-7d460abdc4a5",
      selfCheckExample: {
        prompt: "Of Ujjain, Udaipur, Mathura and Allahabad, where did Sawai Jai Singh not build an observatory?",
        steps: [
          "His five observatories were at Delhi, Jaipur, Ujjain, Varanasi and Mathura.",
          "Udaipur and Allahabad are not on that list.",
        ],
        answer: "Udaipur and Allahabad.",
      },
      practiceSet: [
        { prompt: "Who founded the Asaf Jahi dynasty of Hyderabad?", answer: "Chin Qilich Khan (Nizam-ul-Mulk)" },
        { prompt: "Which later Mughal came first: Jahandar Shah or Muhammad Shah?", answer: "Jahandar Shah (1712)" },
        { prompt: "Which city did Sawai Jai Singh build?", answer: "Jaipur" },
      ],
      traps: [
        {
          title: "Murshid Quli Khan is Bengal",
          body: "**Murshid Quli Khan** founded the line of **Bengal** and **Saadat Khan** that of **Awadh**. The **Nizam of Hyderabad** line began with **Chin Qilich Khan**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmema-marathas",
      name: "Maratha taxes and their weaknesses",
      intuition:
        "The Marathas raised money from lands they did not rule through two claims, chauth (चौथ) and sardeshmukhi (सरदेशमुखी), and the same raids that paid for them made them enemies.",
      definition:
        "- **Chauth**: one **fourth** of the revenue, taken from areas outside the Maratha domain.\n" +
        "- **Sardeshmukhi**: a further **one tenth** of the land revenue.\n" +
        "- A **misl** (मिसल) was a **Sikh** confederacy, **not** a Rajput unit.\n" +
        "- Weaknesses of the Maratha power: its political system **alienated** other peoples, its **raids** made new enemies, and its **levies** burdened peasants and traders.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Chauth", "One fourth of the revenue"], pyqExampleId: "e133efa4-c6a5-4a43-a972-48135443ea2b" },
          { cells: ["Sardeshmukhi", "One tenth of the land revenue"], pyqExampleId: "e133efa4-c6a5-4a43-a972-48135443ea2b" },
          { cells: ["Misl", "A Sikh confederacy"], pyqExampleId: "e133efa4-c6a5-4a43-a972-48135443ea2b" },
        ],
      },
      pyqExampleId: "e133efa4-c6a5-4a43-a972-48135443ea2b",
      selfCheckExample: {
        prompt: "Name two weaknesses that led to the fall of the Maratha power.",
        steps: [
          "Their raids into other rulers' lands made them new enemies.",
          "Their levies pressed hard on peasants and traders, and their political system alienated other peoples.",
        ],
        answer: "Any two of: alienating other peoples, raids that made enemies, levies that oppressed peasants and traders.",
      },
      practiceSet: [
        { prompt: "What share of the revenue was chauth?", answer: "One fourth" },
        { prompt: "What share of the land revenue was sardeshmukhi?", answer: "One tenth" },
        { prompt: "Among whom was a misl a political unit?", answer: "The Sikhs" },
      ],
      traps: [
        {
          title: "A misl is Sikh, not Rajput",
          body: "The definitions of **chauth** and **sardeshmukhi** are correct; the incorrect one calls a **misl** a **Rajput** unit. Misls were the **Sikh** confederacies.",
        },
        {
          title: "None of the above can be the answer",
          body: "When all three listed causes are real weaknesses of the Marathas, the one that was **not** a weakness is **none of the above**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmema-composite",
      name: "Bhakti, Sufism and composite culture",
      intuition:
        "Medieval India mixed its traditions: poets served Hindu and Muslim patrons, and Sufi saints (सुफी संप्रदाय) built their own spiritual discipline.",
      definition:
        "- **Vidyapati** of **Mithila** was patronised by a **Hindu ruler** and by the **Sultans of Bengal**.\n" +
        "- Three practices of Sufism: **mujahada** (inner struggle), **zikr** (remembrance of God) and **muraqaba** (meditation).",
      table: {
        columns: ["Name or term", "Fact"],
        rows: [
          { cells: ["Vidyapati", "Poet of Mithila; Hindu and Sultan patrons"], pyqExampleId: "ee4eee32-fb30-48fa-bea8-721494d41f46" },
          { cells: ["Mujahada, zikr, muraqaba", "Practices of Sufism"] },
        ],
      },
      pyqExampleId: "ee4eee32-fb30-48fa-bea8-721494d41f46",
      selfCheckExample: {
        prompt: "What do zikr and muraqaba mean in Sufi practice?",
        steps: [
          "Zikr is the repeated remembrance of God's name.",
          "Muraqaba is meditation, watching over one's own heart.",
        ],
        answer: "Zikr is remembrance of God; muraqaba is meditation.",
      },
      practiceSet: [
        { prompt: "Which poet of Mithila was patronised by both a Hindu ruler and the Sultans of Bengal?", answer: "Vidyapati" },
        { prompt: "Name three practices of Sufism.", answer: "Mujahada, zikr and muraqaba" },
        { prompt: "What does mujahada mean?", answer: "Inner struggle against the self" },
      ],
      traps: [
        {
          title: "Vidyapati, not Chandidas",
          body: "**Chandidas** was a Bengali poet too, but the poet **of Mithila** with Hindu and Sultan patrons was **Vidyapati**.",
        },
      ],
    },
  ],
};
