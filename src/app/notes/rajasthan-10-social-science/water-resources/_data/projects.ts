import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_WR_PROJECTS_NOTE: SubtopicNote = {
  subtopicName: "Multi-purpose River Projects",
  title: "Multi-purpose River Projects",
  oneLineDefinition:
    "A multi-purpose river project is a dam whose stored water serves many uses together: irrigation, power, water supply, flood control, navigation and fish breeding.",
  whyItMatters:
    "2 questions, both one-mark parts of the 2025 paper: an MCQ on the dam built on the Narmada, and a blank on the river of the Hirakud dam. Learn each dam with its river and state.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxwr-many-uses",
      name: "What a multi-purpose project does",
      intuition:
        "Once a river is held behind a dam, the same water can turn turbines, flow into canals for farms, fill city taps and keep a flood in check. Doing many jobs with one store of water is what makes it multi-purpose.",
      definition:
        "- A **dam** is a barrier across flowing water that blocks, directs or slows the flow, often making a reservoir or lake. A **spillway** lets water pass over or through it.\n" +
        "- Dams were first built to store river and rain water for irrigation. Today they also give **electricity, water for homes and industry, flood control, recreation, inland navigation and fish breeding**.\n" +
        "- **Bhakra Nangal** (Sutlej-Beas basin) gives both hydel power and irrigation. **Hirakud** (Mahanadi basin) joins water conservation with flood control.\n" +
        "- Jawaharlal Nehru called dams the **temples of modern India**, because they would join farming and the village economy with fast industrial and urban growth.",
      formula: {
        label: "One reservoir, many uses",
        latex: "\\text{dam} \\rightarrow \\text{irrigation} + \\text{power} + \\text{water supply} + \\text{flood control} + \\text{navigation} + \\text{fish}",
      },
      authoredExample: {
        prompt: "Why did Jawaharlal Nehru call dams the temples of modern India?",
        steps: [
          "Dams would help farming and the village economy with irrigation.",
          "Their power and water would also drive fast industrialisation and the growth of cities.",
          "So dams would link rural and urban development, which is why he praised them so.",
        ],
        answer: "Because they would join the growth of farming and villages with rapid industrial and urban growth.",
      },
      selfCheckExample: {
        prompt: "Name two uses the Bhakra Nangal project makes of its water.",
        steps: ["In the Sutlej-Beas basin, Bhakra Nangal water is used for hydel power.", "The same water is used for irrigation."],
        answer: "Hydel power and irrigation",
      },
      practiceSet: [
        { prompt: "What is the part of a dam over or through which water flows called?", answer: "A spillway (or weir)" },
        { prompt: "Name four uses of dams today other than irrigation.", answer: "Electricity, domestic and industrial water supply, flood control, inland navigation (also recreation, fish breeding)" },
        { prompt: "Which two aims does the book say the Hirakud project joins?", answer: "Conservation of water and flood control" },
      ],
      pyqExampleId: "43136dbb-73c0-41fb-8ca6-4b39402d2438",
      traps: [
        {
          title: "Dams only for irrigation",
          body: "That was the old purpose. A multi-purpose project uses the same water for power, water supply, flood control, navigation and fish breeding too.",
        },
        {
          title: "Hirakud on the Godavari",
          body: "Hirakud is in the Mahanadi basin, in Odisha.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxwr-dams-rivers",
      name: "Dams with their rivers and states",
      intuition:
        "A dam MCQ gives four dam names and one river. If you know each dam with its river, three options fall away at once.",
      definition:
        "- **Sardar Sarovar Dam** is built over the **Narmada** in Gujarat. It is one of India's largest water projects and covers four states: Maharashtra, Madhya Pradesh, Gujarat and **Rajasthan**.\n" +
        "- It is meant to supply water to drought-prone and desert areas.\n" +
        "- Rajasthan's own dams on the paper's options: **Rana Pratap Sagar** on the Chambal and **Jawai** in Pali district.",
      table: {
        columns: ["Dam or project", "River", "State"],
        rows: [
          {
            cells: ["Sardar Sarovar", "Narmada", "Gujarat (covers Maharashtra, Madhya Pradesh, Gujarat, Rajasthan)"],
            noteAmber: "Board 2025 asked which dam is on the Narmada: Sardar Sarovar.",
          },
          { cells: ["Hirakud", "Mahanadi", "Odisha"] },
          { cells: ["Bhakra Nangal", "Sutlej (Satluj)", "Himachal Pradesh and Punjab"] },
          { cells: ["Rana Pratap Sagar", "Chambal", "Rajasthan"] },
          { cells: ["Harike Barrage", "Where the Beas meets the Sutlej", "Punjab"] },
          { cells: ["Jawai", "Jawai (a tributary of the Luni)", "Rajasthan (Pali district)"] },
          { cells: ["Tehri", "Bhagirathi", "Uttarakhand"] },
        ],
      },
      selfCheckExample: {
        prompt: "On which river is the Rana Pratap Sagar dam?",
        steps: ["Rana Pratap Sagar is a dam of Rajasthan.", "It stands on the Chambal."],
        answer: "The Chambal",
      },
      practiceSet: [
        { prompt: "Which four states does the Sardar Sarovar project cover?", answer: "Maharashtra, Madhya Pradesh, Gujarat and Rajasthan" },
        { prompt: "Where does the Harike Barrage stand?", answer: "Where the Beas meets the Sutlej, in Punjab" },
        { prompt: "On which river is the Tehri dam?", answer: "The Bhagirathi" },
      ],
      pyqExampleId: "0370d7a8-b60e-4fee-b502-7548323f6916",
      traps: [
        {
          title: "Sardar Sarovar in Madhya Pradesh",
          body: "The dam stands in Gujarat. Madhya Pradesh, Maharashtra and Rajasthan share the project's water and work.",
        },
        {
          title: "Rana Pratap Sagar on the Narmada",
          body: "Rana Pratap Sagar is on the Chambal, in Rajasthan. The Narmada dam in the book is Sardar Sarovar.",
        },
      ],
    },
  ],
};
