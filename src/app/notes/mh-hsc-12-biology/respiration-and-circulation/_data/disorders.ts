import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Common Disorders of Respiratory System",
  title: "Common Disorders of the Respiratory System",
  oneLineDefinition:
    "Emphysema, bronchitis, sinusitis, laryngitis, pneumonia, asthma and occupational disorders such as silicosis and asbestosis, with their symptoms, causes and treatment.",
  whyItMatters:
    "Three questions, two from the board: match disorders to symptoms (emphysema, sinusitis, laryngitis, silicosis, 2024) and identify asthma and sinusitis (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-disorders",
      name: "Respiratory disorders",
      intuition:
        "Match the symptom to the place: wheezing from narrowed bronchioles is asthma, a hoarse voice is the larynx, a blocked face is the sinuses, breathlessness from broken alveoli is emphysema.",
      definition:
        "**Artificial ventilation** induces breathing when natural breathing has stopped (drowning, choking, electric shock): keep the airway open and force air in and out, as in mouth-to-mouth respiration; a **ventilator** does this mechanically in hospitals.",
      table: {
        columns: ["Disorder", "Symptoms", "Cause", "Treatment"],
        rows: [
          { cells: ["Emphysema", "Breakdown of alveoli, shortness of breath", "Smoking, air pollution", "Quit smoking, give oxygen"], pyqExampleId: "57ee0803-3abc-422c-b475-f6f3086789b8" },
          { cells: ["Chronic bronchitis", "Coughing, shortness of breath", "Smoking, air pollution", "Quit smoking, move to a warmer drier climate"] },
          { cells: ["Acute bronchitis", "Inflamed bronchi, yellow mucus", "Bacteria, viruses", "Antibiotics if bacterial, cough medicine"] },
          { cells: ["Sinusitis", "Inflamed sinuses, mucous discharge", "Viruses, bacteria", "Antibiotics, decongestants"] },
          { cells: ["Laryngitis", "Inflamed larynx, sore throat, hoarse voice", "Viruses, bacteria", "Voice rest, antibiotics if bacterial"] },
          { cells: ["Pneumonia", "Inflamed lungs, fever, chest pain", "Bacteria, viruses", "Antibiotics, see a doctor at once"] },
          { cells: ["Asthma", "Constricted bronchioles, mucus, wheezing", "Allergy to pollen, food, pet hair", "Inhalers, avoid irritants"], pyqExampleId: "2cf4a82f-2452-4e5a-8f4f-32476ccf3348" },
          { cells: ["Silicosis, asbestosis", "Lung fibrosis", "Long exposure to silica or asbestos dust", "Protective mask at work"] },
        ],
      },
      pyqExampleId: "c945e119-798d-47d3-ad73-283e2f6bdbfc",
      selfCheckExample: {
        prompt: "A stone-quarry worker develops breathlessness after many years. Which disorder is likely, and how could it have been prevented?",
        steps: ["Long exposure to silica dust at work damages the lungs.", "This is an occupational disorder."],
        answer: "Silicosis; wearing a protective mask at work.",
      },
      practiceSet: [
        { prompt: "Which disorder shows breakdown of alveoli?", answer: "Emphysema" },
        { prompt: "Which disorder shows periodic wheezing due to allergy?", answer: "Asthma" },
      ],
      traps: [
        {
          title: "Bronchi or bronchioles",
          body: "**Bronchitis** inflames the **bronchi**; **asthma** narrows the **bronchioles**.",
        },
      ],
    },
  ],
};
