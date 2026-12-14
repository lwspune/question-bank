import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Disorders of Nervous System",
  title: "Disorders of the Nervous System: Parkinson's and Alzheimer's",
  oneLineDefinition:
    "Psychological disorders in brief, Parkinson's disease from loss of dopamine neurons, and Alzheimer's disease, the commonest dementia.",
  whyItMatters:
    "On the board twice: the cause of Parkinson's disease (2024) and a note on Alzheimer's disease (2026); the exercise has a case of trembling hands.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-disorders",
      name: "Nervous disorders",
      intuition:
        "Lose the neurons that make one neurotransmitter and a whole function fails: dopamine neurons and movement in Parkinson's, cholinergic neurons and memory in Alzheimer's.",
      definition:
        "- **Psychological disorders** affect mood, thinking or behaviour: intellectual disability, autism spectrum disorder, bipolar disorder, depression, anxiety disorder, ADHD and stress-related disorders.\n" +
        "- **Parkinson's disease:** **degeneration of dopamine-producing neurons** in the CNS. Symptoms develop gradually: **tremors**, stiffness, difficulty in walking, poor balance and coordination.\n" +
        "- **Alzheimer's disease:** the most common **dementia**, more frequent with age; loss of thinking, remembering and reasoning that interferes with daily life. Caused by the **loss of cholinergic and other neurons** and the **accumulation of amyloid proteins**. No cure; treatment slows it.",
      table: {
        columns: ["Disorder", "Cause", "Main symptoms"],
        rows: [
          { cells: ["Parkinson's", "Loss of dopamine neurons", "Tremors, stiffness, poor balance"], pyqExampleId: "3de60c6e-3346-4368-9605-f5c756d956b1" },
          { cells: ["Alzheimer's", "Loss of cholinergic neurons; amyloid build-up", "Memory loss, poor reasoning"], pyqExampleId: "24c9f187-2c28-4e63-a2ec-39ccdf2bf246" },
        ],
      },
      pyqExampleId: "4e6cf5f5-74db-4425-804c-10cba10d9603",
      selfCheckExample: {
        prompt: "An elderly man forgets recent events and cannot manage his daily routine, but walks steadily. Parkinson's or Alzheimer's?",
        steps: ["Memory and reasoning loss with normal movement points to dementia."],
        answer: "Alzheimer's disease.",
      },
      practiceSet: [
        { prompt: "Which protein builds up in Alzheimer's disease?", answer: "Amyloid protein" },
        { prompt: "Name the main symptom of Parkinson's disease.", answer: "Tremors (also stiffness, poor balance)" },
      ],
      traps: [
        {
          title: "Dopamine is Parkinson's",
          body: "**Parkinson's**: dopamine neurons, movement. **Alzheimer's**: cholinergic neurons, memory. Addison's and Graves' are hormone disorders.",
        },
      ],
    },
  ],
};
