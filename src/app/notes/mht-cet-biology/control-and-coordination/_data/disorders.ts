import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Disorders of Nervous System",
  title: "Disorders of the Nervous System: Parkinson's, Alzheimer's and Psychological Disorders",
  oneLineDefinition:
    "The cause and signs of Parkinson's disease and Alzheimer's disease, and the major categories of psychological disorders named in the book.",
  whyItMatters:
    "5 questions: one from 2025 and four from 2026. Four are on the two degenerative diseases: amyloid build-up (9 April 2025 Shift I), the most common dementia (24 April 2026 Shift II), the cause of Parkinson's (22 April Shift II) and a sign it does not show (21 April Shift II). One asks which name is not a psychological disorder. Five quick marks for a single page of the book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-degenerative",
      name: "Parkinson's disease and Alzheimer's disease",
      intuition:
        "Each disease is the loss of one team of neurons. Lose the dopamine team and the body's movements go shaky and stiff: Parkinson's. Lose the cholinergic team while sticky amyloid protein piles up, and memory and reasoning fade: Alzheimer's.",
      definition:
        "- **Parkinson's disease:** caused by **degeneration of dopamine-producing neurons** in the CNS. Its symptoms come **gradually over years**: **tremors**, **stiffness**, **difficulty in walking**, and poor balance and coordination. The tremors are **involuntary**.\n" +
        "- **Alzheimer's disease:** the **most common form of dementia**; it becomes more frequent with age. Thinking, remembering, reasoning and behaviour decline until daily life suffers. It is due to **loss of cholinergic and other neurons** and the **accumulation of amyloid proteins** in the CNS. There is **no cure**; treatment slows it down.",
      table: {
        columns: ["Disease", "Cause", "Main signs"],
        rows: [
          { cells: ["Parkinson's", "Loss of dopamine-producing neurons", "Tremors, stiff muscles, difficulty in walking"] },
          {
            cells: ["Alzheimer's", "Loss of cholinergic neurons; amyloid proteins pile up", "Loss of memory, thinking and reasoning"],
            noteAmber: "9 April 2025 Shift I: the disorder from amyloid build-up in the CNS was Alzheimer's, with Cushing's and Addison's as hormone traps.",
            pyqExampleId: "8a91c6db-871d-4feb-8311-075316d2cebf",
          },
        ],
      },
      pyqExampleId: "daceb1cc-8bf8-463e-a37f-b4979469d45b",
      selfCheckExample: {
        prompt: "A 70 year old woman's hands shake at rest and she walks with short, stiff steps, but her memory is sharp. Name the disease and the neurons it destroys.",
        steps: [
          "Tremor, stiffness and trouble walking with a clear memory point to a movement disease.",
          "That disease follows the loss of dopamine-producing neurons.",
        ],
        answer: "Parkinson's disease, from loss of dopamine-producing neurons.",
      },
      practiceSet: [
        { prompt: "Which is the most common form of dementia?", answer: "Alzheimer's disease" },
        { prompt: "Which protein piles up in the CNS in Alzheimer's disease?", answer: "Amyloid protein" },
        { prompt: "Do the symptoms of Parkinson's disease appear suddenly or gradually?", answer: "Gradually, over the years" },
        { prompt: "Can Alzheimer's disease be cured?", answer: "No; treatment only slows it" },
      ],
      traps: [
        {
          title: "Dopamine for Parkinson's, cholinergic for Alzheimer's",
          body: "Loss of **cholinergic** neurons and **amyloid** build-up are Alzheimer's. **Dopamine** neurons are Parkinson's. Under-activity of beta cells is diabetes, not a brain disease.",
        },
        {
          title: "Parkinson's movements are involuntary",
          body: "Tremors, stiffness and trouble walking are its signs. 'Voluntary jerky movements' is the planted non-symptom.",
        },
        {
          title: "Disease names that sound alike",
          body: "Cushing's, Addison's, Graves' and Gull's are **endocrine** disorders. For a nervous system question they are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-psychological",
      name: "Psychological disorders",
      intuition:
        "Psychological disorders change how a person feels, thinks or behaves. They are grouped by the kind of difficulty, not by a damaged part you could point to on a scan.",
      definition:
        "**Psychological (mental) disorders** are a wide range of conditions that affect **mood, thinking or behaviour** and cause distress in many areas of life. The major categories named in the book:\n" +
        "- **ID**, intellectual disability (formerly called mental retardation)\n" +
        "- **ASD**, autism spectrum disorder\n" +
        "- **BD**, bipolar disorder\n" +
        "- **Depression** and **anxiety disorder**\n" +
        "- **ADHD**, attention deficit hyperactivity disorder\n" +
        "- **Stress related disorders**\n\n" +
        "**Alzheimer's** and **Parkinson's** are not in this list: they are diseases of **degenerating neurons**.",
      table: {
        columns: ["Short form", "Full name"],
        rows: [
          { cells: ["ID", "Intellectual disability"] },
          { cells: ["ASD", "Autism spectrum disorder"] },
          { cells: ["BD", "Bipolar disorder"] },
          { cells: ["ADHD", "Attention deficit hyperactivity disorder"] },
        ],
      },
      pyqExampleId: "552c01a6-5685-42d7-8a9c-53d049ac6529",
      selfCheckExample: {
        prompt: "From this list pick the one that is NOT a psychological disorder: depression, bipolar disorder, Parkinson's disease, anxiety disorder.",
        steps: [
          "Depression, bipolar disorder and anxiety disorder are on the book's list of psychological disorders.",
          "Parkinson's disease is a loss of dopamine neurons, a degenerative disease.",
        ],
        answer: "Parkinson's disease.",
      },
      practiceSet: [
        { prompt: "What was intellectual disability formerly called?", answer: "Mental retardation" },
        { prompt: "What does ASD stand for?", answer: "Autism spectrum disorder" },
        { prompt: "Which three aspects of a person do psychological disorders affect?", answer: "Mood, thinking and behaviour" },
        { prompt: "Name the disorder abbreviated BD.", answer: "Bipolar disorder" },
      ],
      traps: [
        {
          title: "Dementia is not on the psychological list",
          body: "Alzheimer's affects memory, so it feels 'mental'. In the book it is a **degenerative disease** of neurons, so it is the odd one out among ASD, ADHD and ID.",
        },
      ],
    },
  ],
};
