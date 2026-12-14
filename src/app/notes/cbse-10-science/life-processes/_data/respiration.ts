import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LP_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Respiration",
  title: "Respiration and Breathing",
  oneLineDefinition:
    "Glucose is first broken into pyruvate in the cytoplasm; with oxygen, the mitochondria break pyruvate to carbon dioxide and water for a lot of energy, while without oxygen yeast makes ethanol and muscles make lactic acid; the energy is stored as ATP, and the lungs and haemoglobin bring the oxygen in.",
  whyItMatters:
    "41 questions, thirty-three of them from the board papers. The pathways of glucose breakdown were asked every year from 2023 to 2026, as flow charts, as fill-in-the-blanks, and as the cause of muscle cramps. On breathing the board asks about rings of cartilage, the residual volume of air, ribs and diaphragm, why aquatic animals breathe faster, and how haemoglobin carries oxygen.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslp-glucose-breakdown",
      name: "Breakdown of glucose",
      intuition:
        "Every pathway starts the same way: glucose is split in the cytoplasm into pyruvate. What happens next depends on oxygen. With plenty of it, mitochondria burn pyruvate completely and release a lot of energy; without it, the cell makes do with a quick, incomplete breakdown.",
      definition:
        "- **Step 1, in the cytoplasm:** glucose (6 carbons) → **pyruvate** (3 carbons) + a little energy. This step is common to all pathways.\n" +
        "- **Aerobic (with oxygen), in mitochondria:** pyruvate → **carbon dioxide + water + much energy**.\n" +
        "- **Anaerobic, in yeast (fermentation):** pyruvate → **ethanol + carbon dioxide + energy**.\n" +
        "- **Lack of oxygen, in our muscle cells:** pyruvate → **lactic acid + energy**. Lactic acid building up during vigorous exercise causes **muscle cramps**.\n" +
        "- Aerobic respiration releases **far more energy** than anaerobic, because glucose is broken down completely.\n" +
        "- The energy is used to make **ATP**, the **energy currency** of the cell: breaking its terminal phosphate bond releases 30.5 kJ/mol to drive other reactions.",
      formula: {
        label: "Pathways",
        latex: "\\text{Glucose} \\xrightarrow{\\text{cytoplasm}} \\text{Pyruvate} \\xrightarrow{\\text{mitochondria, O}_2} \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{Energy}",
      },
      authoredExample: {
        prompt: "Show the breakdown of glucose (i) in yeast, (ii) in our muscle cells during vigorous exercise, and (iii) in the presence of oxygen, giving the site of each step.",
        steps: [
          "All three: glucose → pyruvate + energy, in the cytoplasm.",
          "(i) Yeast, no oxygen: pyruvate → ethanol + carbon dioxide + energy (cytoplasm).",
          "(ii) Muscle cells, lack of oxygen: pyruvate → lactic acid + energy (cytoplasm).",
          "(iii) With oxygen: pyruvate → carbon dioxide + water + energy, in the mitochondria.",
        ],
        answer: "Yeast: ethanol + CO₂; muscle: lactic acid; aerobic: CO₂ + H₂O in mitochondria",
      },
      selfCheckExample: {
        prompt: "Glucose → (a) → pyruvate → (b) → lactic acid. Name the sites (a) and (b).",
        steps: [
          "Glucose to pyruvate always happens in the cytoplasm.",
          "Pyruvate to lactic acid happens in muscle cells short of oxygen.",
        ],
        answer: "(a) cytoplasm; (b) oxygen-deficient muscle cells",
      },
      practiceSet: [
        { prompt: "Where does the breakdown of pyruvate to CO₂, water and energy take place?", answer: "Mitochondria" },
        { prompt: "Why do athletes sometimes get muscle cramps?", answer: "Lack of oxygen makes muscles convert pyruvate to lactic acid, which builds up" },
        { prompt: "Why is ATP called the energy currency of the cell?", answer: "Energy released in respiration is stored in ATP and used from it to drive all other activities" },
      ],
      pyqExampleId: "1e5f6442-8542-4564-85be-f3b77960851d",
      traps: [
        {
          title: "Saying yeast makes an acid",
          body: "Yeast makes ethanol and carbon dioxide; lactic acid is made in muscles (board 2023: that Assertion is false).",
        },
        {
          title: "Putting the first step in mitochondria",
          body: "Glucose to pyruvate is in the cytoplasm; only the aerobic breakdown of pyruvate is in mitochondria.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-breathing",
      name: "Breathing and the human respiratory system",
      intuition:
        "Lungs are built to put as much air as possible next to as much blood as possible. The airways branch again and again into millions of tiny balloons, the alveoli, each wrapped in blood capillaries. Haemoglobin in red blood cells then grabs the oxygen and carries it around.",
      definition:
        "- Air enters through the **nostrils**, where **fine hairs and mucus** filter it, then passes the **throat**, kept open by **rings of cartilage** so the air passage does not collapse.\n" +
        "- In the lungs the passage divides into **bronchi** and **bronchioles**, ending in balloon-like **alveoli**, which give a large surface for gas exchange and are richly supplied with **blood capillaries**.\n" +
        "- **Breathing in:** the **ribs are lifted** and the **diaphragm flattens**, so the chest cavity grows and air is sucked in.\n" +
        "- The lungs always hold a **residual volume** of air, so there is time for oxygen to be absorbed and CO₂ released.\n" +
        "- **Haemoglobin** in red blood cells is the **respiratory pigment**: it has a very high **affinity for oxygen** and carries it to the tissues. **Carbon dioxide** is more soluble in water and is carried mostly **dissolved in plasma**.\n" +
        "- **Aquatic** organisms breathe **much faster**, because the amount of oxygen dissolved in water is **low** compared with air.",
      table: {
        columns: ["Structure", "Role"],
        rows: [
          { cells: ["Hairs and mucus in the nostrils", "Filter the incoming air"] },
          { cells: ["Rings of cartilage", "Keep the air passage from collapsing"] },
          { cells: ["Alveoli", "Large surface for exchange of gases with the blood"] },
          {
            cells: ["Diaphragm and ribs", "Change the size of the chest cavity: ribs lift and diaphragm flattens when we breathe in"],
            pyqExampleId: "244ffa01-8c67-4fe2-bd5f-d134ebd01826",
          },
          {
            cells: ["Haemoglobin", "Carries oxygen (high affinity for O₂); CO₂ goes dissolved in plasma"],
            noteAmber: "Board 2026: haemoglobin's high affinity is for oxygen, not carbon dioxide.",
            pyqExampleId: "382cce5a-77ed-4e2b-9c8b-3dca187ec8e5",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why do the lungs always contain a residual volume of air?", answer: "So that there is enough time for oxygen to be absorbed and carbon dioxide released" },
        { prompt: "Why is the rate of breathing in aquatic organisms much faster than in terrestrial ones?", answer: "Water holds much less dissolved oxygen than air" },
        { prompt: "What would be the consequence of a deficiency of haemoglobin?", answer: "Less oxygen carried to the cells, so less energy: tiredness (anaemia)" },
      ],
      pyqExampleId: "0b52a7cf-f6a1-43a1-a1fa-463795b55adf",
      traps: [
        {
          title: "Saying water holds more oxygen",
          body: "Dissolved oxygen in water is low, which is why aquatic animals breathe faster (board 2024: that Reason is false).",
        },
        {
          title: "Dome-shaped diaphragm when breathing in",
          body: "When we breathe in, the ribs lift and the diaphragm flattens. It is dome-shaped when we breathe out.",
        },
      ],
    },
  ],
};
