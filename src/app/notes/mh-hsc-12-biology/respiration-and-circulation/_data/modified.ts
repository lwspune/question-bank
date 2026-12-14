import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_MODIFIED_NOTE: SubtopicNote = {
  subtopicName: "Modified Respiratory Movements",
  title: "Regulation of Breathing and Modified Respiratory Movements",
  oneLineDefinition:
    "How the respiratory centres in the medulla and pons control breathing, the Hering-Breuer reflex, and modified movements such as coughing, sneezing, yawning and laughing.",
  whyItMatters:
    "One exercise question: identify modified respiratory movements from their descriptions (sneezing and laughing).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-modified",
      name: "Regulation of breathing and modified movements",
      intuition:
        "Breathing runs on autopilot from the brainstem, speeding up when carbon dioxide builds up. Sneezes, coughs and laughs are special versions of a breath, made to clear the airway or show feeling.",
      definition:
        "**Regulation of breathing:** under nervous and chemical control. Adults breathe about **12 times a minute**, newborns about 44.\n" +
        "- **Respiratory centres** in the **medulla** (dorsal inspiratory group, ventrolateral group) and the **pons** (**pneumotaxic centre**, which limits inspiration; the apneustic centre opposes it) set the rate and depth.\n" +
        "- A rise in **CO₂** in the blood stimulates breathing directly; O₂ sensors also send impulses.\n" +
        "- **Hering-Breuer reflex:** stretch receptors in the inflated lungs send impulses along the **vagus** to stop inspiration, so the lungs do not over-inflate.\n" +
        "- Voluntary control is limited: CO₂ build-up forces breathing to resume.\n\n" +
        "**Modified respiratory movements** differ from normal breathing and clear the air passage or express emotion; some are reflexes, some can be started at will.",
      table: {
        columns: ["Movement", "What happens"],
        rows: [
          { cells: ["Coughing", "Deep inspiration, then forceful expiration through the mouth to clear the airway"] },
          { cells: ["Sneezing", "Spasmodic contraction of expiratory muscles, forceful expulsion through nose and mouth"] },
          { cells: ["Yawning", "Slow, deep inspiration with the mouth wide open"] },
          { cells: ["Laughing", "An inspiration followed by many short convulsive expirations, with facial expression"] },
        ],
      },
      pyqExampleId: "65a8ff23-248f-40c8-9954-e99f0fef41fa",
      selfCheckExample: {
        prompt: "Why can no one hold their breath until they faint in most cases?",
        steps: ["CO₂ builds up in the blood.", "Rising CO₂ strongly stimulates the respiratory centre and overrides voluntary control."],
        answer: "Rising CO₂ forces breathing to restart.",
      },
      practiceSet: [
        { prompt: "Where are the respiratory centres?", answer: "In the medulla and pons" },
        { prompt: "Which reflex prevents over-inflation of the lungs?", answer: "Hering-Breuer reflex" },
      ],
      traps: [
        {
          title: "Sneeze through the nose, cough through the mouth",
          body: "A **sneeze** forces air out through the **nose and mouth**; a **cough** through the **mouth**.",
        },
      ],
    },
  ],
};
