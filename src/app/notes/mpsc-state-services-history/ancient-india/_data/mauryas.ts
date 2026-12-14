import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AN_MAURYAS_NOTE: SubtopicNote = {
  subtopicName: "Mahajanapadas, Magadha and the Mauryas",
  title: "Mahajanapadas, Magadha and the Mauryas",
  oneLineDefinition:
    "The sixteen Mahajanapadas, their regions and kings, Ajatashatru of Magadha, the Achaemenid north-west, Chandragupta and Chanakya, Megasthenes and the Mauryan provinces.",
  whyItMatters:
    "Eleven questions in the bank. Four are match-the-pairs, two of them pairing Mahajanapadas with their kings. Learn each Mahajanapada with its region and king, and each Mauryan province with its capital.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsanma-janapadas",
      name: "Mahajanapadas and Magadha",
      intuition:
        "By the sixth century BC north India had sixteen great states, the Mahajanapadas (महाजनपदे). Magadha, in south Bihar, swallowed the others.",
      definition:
        "- The Buddhist text **Anguttara Nikaya** lists the **sixteen Mahajanapadas**.\n" +
        "- Regions: **Anga**, **East Bihar**; **Magadha**, **South Bihar**; **Vajji**, **North Bihar**; **Malla**, **Gorakhpur district**.\n" +
        "- Kings: **Kashi**, **Ashwasena**; **Kosala**, **Prasenjit**; **Magadha**, **Bimbisara**; **Vatsa**, **Udayana**; **Avanti**, **Pradyota**.\n" +
        "- **Ajatashatru**, also called **Kunika**, brought the **Lichchhavi** state into Magadha, and the **First Buddhist Council** met at **Rajagriha** in his reign. He was **not** the last Haryanka king.\n" +
        "- The **Achaemenid** (Persian) conquest of the north-west started a **blanket-making** industry in **Kamboja**.",
      table: {
        columns: ["Mahajanapada", "Region or king"],
        rows: [
          { cells: ["Anga", "East Bihar"], pyqExampleId: "386cf908-cea3-4fe9-8112-cca1423805ed" },
          { cells: ["Vajji", "North Bihar"], pyqExampleId: "386cf908-cea3-4fe9-8112-cca1423805ed" },
          { cells: ["Kosala", "King Prasenjit"], pyqExampleId: "90608a3c-cddc-4dbd-b22a-5a44ebcdd191" },
          { cells: ["Vatsa", "King Udayana"], pyqExampleId: "90608a3c-cddc-4dbd-b22a-5a44ebcdd191" },
          { cells: ["Avanti", "King Pradyota"], pyqExampleId: "9d4fe318-80c5-42c3-bad5-24822db286c0" },
          { cells: ["Kashi", "King Ashwasena"], pyqExampleId: "90608a3c-cddc-4dbd-b22a-5a44ebcdd191" },
        ],
      },
      pyqExampleId: "90608a3c-cddc-4dbd-b22a-5a44ebcdd191",
      selfCheckExample: {
        prompt: "Which three of these are true of Ajatashatru: called Kunika, last Haryanka king, First Buddhist Council in his reign, conquered the Lichchhavis?",
        steps: [
          "Kunika was his other name, the First Buddhist Council met at Rajagriha in his time, and he absorbed the Lichchhavi state.",
          "The Haryanka line went on after him, so he was not its last king.",
        ],
        answer: "Kunika, the First Buddhist Council, and the conquest of the Lichchhavis.",
      },
      practiceSet: [
        { prompt: "Which Buddhist text lists the sixteen Mahajanapadas?", answer: "The Anguttara Nikaya" },
        { prompt: "Which Mahajanapada lay in the Gorakhpur district?", answer: "Malla" },
        { prompt: "Which industry did the Achaemenid conquest start in Kamboja?", answer: "Blanket making" },
      ],
      traps: [
        {
          title: "Anguttara, not Digha",
          body: "Both are Buddhist Nikayas, but the list of **sixteen Mahajanapadas** is in the **Anguttara Nikaya**.",
        },
        {
          title: "Prasenjit is Kosala, Udayana is Vatsa",
          body: "Kings are rotated across states in the options. **Prasenjit, Kosala**; **Udayana, Vatsa**; **Pradyota, Avanti**; **Bimbisara, Magadha**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsanma-mauryas",
      name: "The Mauryas",
      intuition:
        "Chandragupta Maurya built his empire with Chanakya's help after Alexander died, and governed it through provinces (प्रांत) run from regional capitals.",
      definition:
        "- When news came of **Alexander's death at Babylon (323 BC)**, **Chandragupta** and **Chanakya** roused the people against the Greeks.\n" +
        "- **Chanakya**, **Vishnugupta**, **Kautilya** and **Pakshila Swami** are names of one man, the author of the **Arthashastra**. **Ramagupta** was a Gupta king and **Vishnu Sharma** wrote the **Panchatantra**.\n" +
        "- **Megasthenes** wrote of **seven castes**, because he took **professions** for castes.\n" +
        "- Provinces and capitals: **Uttarapatha**, **Takshashila**; the west, **Ujjayini**; the east, **Pataliputra**; **Dakshinapatha**, **Suvarnagiri**.",
      table: {
        columns: ["Province", "Capital"],
        rows: [
          { cells: ["Uttarapatha", "Takshashila"], pyqExampleId: "0bb36de0-3738-4b02-a596-b2120ccf5191" },
          { cells: ["West (Paschim path)", "Ujjayini"], pyqExampleId: "0bb36de0-3738-4b02-a596-b2120ccf5191" },
          { cells: ["East (Purva path)", "Pataliputra"], pyqExampleId: "0bb36de0-3738-4b02-a596-b2120ccf5191" },
          { cells: ["Dakshinapatha", "Suvarnagiri"], pyqExampleId: "0bb36de0-3738-4b02-a596-b2120ccf5191" },
        ],
      },
      pyqExampleId: "0bb36de0-3738-4b02-a596-b2120ccf5191",
      selfCheckExample: {
        prompt: "Megasthenes described seven castes in India. What mistake lay behind the number?",
        steps: [
          "His seven groups were philosophers, farmers, herdsmen, artisans, soldiers, overseers and councillors.",
          "These are occupations, so he had taken professions for castes.",
        ],
        answer: "He confused professions with castes.",
      },
      practiceSet: [
        { prompt: "What was the capital of the Mauryan province of Dakshinapatha?", answer: "Suvarnagiri" },
        { prompt: "Which two men roused the people against the Greeks after Alexander died?", answer: "Chandragupta and Chanakya" },
        { prompt: "Who wrote the Panchatantra?", answer: "Vishnu Sharma" },
      ],
      traps: [
        {
          title: "Vishnugupta yes, Vishnu Sharma no",
          body: "**Vishnugupta** is another name of **Chanakya**. **Vishnu Sharma** wrote the **Panchatantra** and **Ramagupta** was a **Gupta** king: those two are the odd ones out.",
        },
      ],
    },
  ],
};
