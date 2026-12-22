import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_EB_LAPSE_NOTE: SubtopicNote = {
  subtopicName: "Doctrine of Lapse and Consolidation of British Power",
  title: "Lord Dalhousie and the Doctrine of Lapse",
  oneLineDefinition:
    "Lord Dalhousie added more land to British India than anyone before him: by war (Punjab), by the Doctrine of Lapse (states whose rulers died without a natural son) and by the charge of misgovernment (Awadh).",
  whyItMatters:
    "2 questions: a 2024 MCQ on who annexed Punjab, and a 2-mark question in 2026 asking you to justify that the Doctrine of Lapse helped British power expand.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxeb-dalhousie",
      name: "Dalhousie's three ways of annexing",
      intuition:
        "Dalhousie believed British rule was best for India, so he took every chance to bring states under it. Where a war gave him a chance he conquered; where a king died without a son he took the throne; where he called a ruler bad he removed him.",
      definition:
        "- **Lord Dalhousie** was Governor-General from 1848 to 1856.\n" +
        "- **By war:** after the **Second Anglo-Sikh War (1848 to 1849)** he annexed **Punjab in 1849**.\n" +
        "- **By the Doctrine of Lapse:** states such as Satara, Jhansi and Nagpur.\n" +
        "- **By the charge of misgovernment:** **Awadh** was annexed in **1856**, saying the Nawab ruled badly.",
      table: {
        columns: ["Method", "State annexed", "Year"],
        rows: [
          { cells: ["War (Second Anglo-Sikh War)", "Punjab", "1849"], pyqExampleId: "564ab659-c068-4550-9eb0-ba9b90ecbb5b", noteAmber: "Board 2024 MCQ: Punjab was annexed by Dalhousie, not Wellesley." },
          { cells: ["Doctrine of Lapse", "Satara", "1848"] },
          { cells: ["Doctrine of Lapse", "Jhansi", "1850s"] },
          { cells: ["Doctrine of Lapse", "Nagpur", "1850s"] },
          { cells: ["Misgovernment", "Awadh", "1856"] },
        ],
      },
      practiceSet: [
        { prompt: "On what ground did Dalhousie annex Awadh in 1856?", answer: "Misgovernment: he said the Nawab ruled badly" },
        { prompt: "Which war ended with the annexation of Punjab?", answer: "The Second Anglo-Sikh War" },
      ],
      pyqExampleId: "564ab659-c068-4550-9eb0-ba9b90ecbb5b",
      traps: [
        {
          title: "Wellesley for Punjab",
          body: "Wellesley (1798 to 1805) used the Subsidiary Alliance. Punjab was annexed half a century later by Dalhousie.",
        },
        {
          title: "Awadh under the Doctrine of Lapse",
          body: "Awadh was taken on the charge of misgovernment, not by lapse. The Nawab had heirs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxeb-lapse",
      name: "The Doctrine of Lapse",
      intuition:
        "Indian kings without a son often adopted one to carry on the line. Dalhousie refused to accept such an heir in the states under the British, so the kingdom simply passed, or lapsed, to the Company.",
      definition:
        "- **The rule:** if the ruler of a dependent state died **without a natural male heir**, his adopted son could not succeed him. The state **lapsed** to the British.\n" +
        "- **States annexed this way:** **Satara (the first, in 1848), Jaitpur, Sambalpur, Udaipur, Nagpur and Jhansi**. This Udaipur is a small state of central India, not the Rajput kingdom.\n" +
        "- **How it helped British power:** a large area came under direct British rule without a war, and the kings who were left lived in fear.\n" +
        "- **The anger it caused:** Rani Lakshmibai of Jhansi, whose adopted son was refused, became a leader of the revolt of 1857.",
      authoredExample: {
        prompt: "Why did Rani Lakshmibai of Jhansi turn against the British?",
        steps: [
          "Her husband, the ruler of Jhansi, died without a natural son, so they had adopted one.",
          "Under the Doctrine of Lapse, Dalhousie refused to accept the adopted son as heir and annexed Jhansi.",
          "Having lost her kingdom, she joined the revolt of 1857.",
        ],
        answer: "Jhansi was taken under the Doctrine of Lapse because her adopted son was not accepted as heir",
      },
      selfCheckExample: {
        prompt: "A ruler under British protection dies, leaving only an adopted son. What happens to his state under the Doctrine of Lapse?",
        steps: [
          "The adopted son is not accepted as the heir.",
          "So the state lapses to the British and comes under direct British rule.",
        ],
        answer: "The state lapses to the British",
      },
      practiceSet: [
        { prompt: "Which Governor-General introduced the Doctrine of Lapse?", answer: "Lord Dalhousie" },
        { prompt: "Which state was the first to be annexed under the Doctrine of Lapse?", answer: "Satara, in 1848" },
        { prompt: "Write one way the Doctrine of Lapse added to British power.", answer: "States passed to the British without a war when a ruler died without a natural son" },
      ],
      pyqExampleId: "2faaf76e-797b-40e8-bf63-18bb1d6fc916",
      traps: [
        {
          title: "Any heir counts",
          body: "Only a natural son could succeed. The point of the doctrine was that an adopted son was refused.",
        },
        {
          title: "Jaipur for Jaitpur",
          body: "The small state of Jaitpur lapsed to the British. Jaipur, the big Rajput kingdom, was never annexed by lapse.",
        },
        {
          title: "Justifying without naming states",
          body: "A \"justify\" answer needs the rule and the proof: name at least two states taken by lapse, such as Satara and Jhansi.",
        },
      ],
    },
  ],
};
