import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Common Disorders of Respiratory System",
  title: "Common Disorders of the Respiratory System",
  oneLineDefinition:
    "Emphysema, chronic and acute bronchitis, sinusitis, laryngitis, pneumonia, asthma and the dust diseases: their symptoms, causes and treatment, then artificial ventilation.",
  whyItMatters:
    "5 questions: one from 2025 and four from 2026, one MODERATE. All of them come out of one Balbharati table: match the disorder to its symptom, pick the one not caused by microbes, say where a vaporizer helps, and name the disease treated with a protective mask. Learn the table by its columns.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-lung-disorders",
      name: "Respiratory disorders: symptom, cause and treatment",
      intuition:
        "Sort the disorders by cause first. Smoke and pollution give the long-term ones (emphysema, chronic bronchitis); germs give the -itis ones and pneumonia; allergy gives asthma; dust at work gives silicosis and asbestosis. The treatment follows the cause.",
      definition:
        "- **Emphysema:** **alveoli break down**, shortness of breath. Cause: **smoking, air pollution**. Treatment: quit smoking, avoid polluted air, **oxygen** to ease symptoms.\n" +
        "- **Chronic bronchitis:** coughing, shortness of breath. Cause: **smoking, air pollution** (not microbes). Treatment: quit smoking, avoid polluted air, move to a warmer, drier climate.\n" +
        "- **Acute bronchitis:** inflamed bronchi, shortness of breath, yellow mucus. Cause: **viruses and bacteria**. If bacterial: antibiotics, cough medicine, **vaporizer**.\n" +
        "- **Sinusitis:** inflamed sinuses, mucus discharge. Cause: **viruses and bacteria**. If bacterial: antibiotics, decongestants, **vaporizer**.\n" +
        "- **Laryngitis:** inflamed larynx and **vocal cords**, sore throat, **hoarse voice**. Cause: viruses and bacteria. Treatment: antibiotics if bacterial, cough medicine, **voice rest**, avoid smoke.\n" +
        "- **Pneumonia:** **inflammation of the lungs**, mild to severe, with cough, fever, chills, sweating, shortness of breath, chest pain. Cause: bacteria, viruses. Treatment: see a doctor at once, antibiotics, cough medicine, stay warm.\n" +
        "- **Asthma:** **constricted bronchioles**, mucus, wheezing, difficulty in breathing. Cause: **allergy** (pollen, some foods, additives, pet hair). Treatment: **inhalants** to open the airways, avoid irritants.\n" +
        "- **Occupational disorders (silicosis, asbestosis):** inflammation and fibrosis from long exposure to **silica or asbestos dust** at work. Treatment: **protective mask and gear**.\n\n" +
        "**Artificial ventilation** restarts breathing that has stopped (drowning, choking, electric shock): open the air passage, then force air in and out, by mouth-to-mouth or a **ventilator**.",
      table: {
        columns: ["Disorder", "Key sign", "Cause", "Treatment to remember"],
        rows: [
          { cells: ["Emphysema", "Alveoli break down", "Smoking, pollution", "Oxygen; quit smoking"] },
          { cells: ["Chronic bronchitis", "Cough, breathlessness", "Smoking, pollution", "Warmer, drier climate"], pyqExampleId: "53241f4c-dfd1-4720-8409-0262fc1ef3fd" },
          { cells: ["Acute bronchitis", "Inflamed bronchi, yellow mucus", "Viruses, bacteria", "Antibiotics, vaporizer"], pyqExampleId: "9b9001a3-4bbd-4d67-b0ec-4ed3efced0d6" },
          { cells: ["Sinusitis", "Inflamed sinuses", "Viruses, bacteria", "Decongestants, vaporizer"] },
          { cells: ["Laryngitis", "Hoarse voice", "Viruses, bacteria", "Voice rest"] },
          { cells: ["Pneumonia", "Inflamed lungs, fever, chills", "Bacteria, viruses", "Antibiotics, stay warm"], pyqExampleId: "dc56174e-ae93-45a5-ad4a-babfbbb8a585" },
          { cells: ["Asthma", "Constricted bronchioles, wheezing", "Allergy", "Inhalants"] },
          { cells: ["Silicosis, asbestosis", "Fibrosis of the lung", "Dust at work", "Protective mask and gear"], pyqExampleId: "b2695d41-1bb6-43fc-9a50-ccdf0eb98c73" },
        ],
      },
      pyqExampleId: "05cb093e-e173-4b17-8dad-a469172dad7c",
      selfCheckExample: {
        prompt: "A worker who has cut stone for twenty years has scarred, fibrous lungs. Name the disorder and what should have protected him.",
        steps: [
          "Long exposure to silica dust at work causes inflammation and fibrosis of the lungs.",
          "That occupational disorder is silicosis, and its treatment and prevention is a protective mask and gear.",
        ],
        answer: "Silicosis; a protective mask and gear during work.",
      },
      practiceSet: [
        { prompt: "Which disorder is treated by inhalants that open the air passages?", answer: "Asthma" },
        { prompt: "Name a respiratory disorder in which the alveoli break down.", answer: "Emphysema" },
        { prompt: "For which two disorders does Balbharati suggest a vaporizer when the cause is bacterial?", answer: "Acute bronchitis and sinusitis" },
        { prompt: "Which machine supports breathing in hospital when normal breathing fails?", answer: "A ventilator" },
      ],
      traps: [
        {
          title: "Chronic is not acute",
          body: "**Acute** bronchitis is caused by viruses and bacteria. **Chronic** bronchitis comes from **smoking and pollution**; it is the answer when the question asks for the one not caused by microbes.",
        },
        {
          title: "No vaporizer for pneumonia",
          body: "Pneumonia's treatment is antibiotics, cough medicine and staying warm. The vaporizer belongs to **acute bronchitis** and **sinusitis**; emphysema is not bacterial at all.",
        },
      ],
    },
  ],
};
