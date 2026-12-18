import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LP_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Respiration",
  title: "Respiration: Breaking Down Glucose",
  oneLineDefinition:
    "Cells break glucose down to pyruvate in the cytoplasm, then further with or without oxygen, and store the energy released as ATP; the lungs bring in the oxygen and remove the carbon dioxide.",
  whyItMatters:
    "10 questions. The breakdown of glucose by its different pathways is a 2026 long answer, asked twice, and three 2025 MCQs ask where glucose becomes pyruvate or what glycolysis ends in. ATP came three times in 2026: a note and two MCQs. 2025 asked the human respiratory system as a long answer and an MCQ on where pulmonary cells are.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utslp-glucose-breakdown",
      name: "Pathways of glucose breakdown",
      intuition:
        "The first cut is always the same: glucose, with six carbons, is split into two pyruvates of three carbons in the cytoplasm. What happens next depends on how much oxygen there is, and the more oxygen, the more energy is released.",
      definition:
        "- **Step 1 (cytoplasm, every cell):** glucose (6 carbons) → 2 pyruvate (3 carbons) + a little energy. This step needs no oxygen.\n" +
        "- **Without oxygen, in yeast (fermentation):** pyruvate → ethanol + carbon dioxide + energy, in the cytoplasm.\n" +
        "- **Lack of oxygen, in our muscles:** pyruvate → lactic acid + energy. Lactic acid building up causes muscle cramps after hard exercise.\n" +
        "- **With oxygen, in mitochondria (aerobic):** pyruvate → carbon dioxide + water + much more energy.\n" +
        "- Aerobic respiration releases far more energy than anaerobic, because glucose is broken down completely.",
      formula: {
        label: "Aerobic respiration overall",
        latex: "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{energy}",
      },
      selfCheckExample: {
        prompt: "A sprinter's leg muscles cramp at the end of a 400 m race. Which pathway caused it, and what was produced?",
        steps: [
          "During the race the muscles needed energy faster than oxygen could reach them, so oxygen was short.",
          "With a lack of oxygen, muscle cells turn pyruvate into lactic acid.",
          "Lactic acid building up in the muscles causes the cramp.",
        ],
        answer: "Anaerobic breakdown in muscle: pyruvate to lactic acid",
      },
      authoredExample: {
        prompt: "Dough with yeast rises and smells slightly of alcohol. Name the pathway and write it in words.",
        steps: [
          "Inside the dough there is little oxygen, so the yeast respires without oxygen.",
          "Glucose → pyruvate in the cytoplasm; then pyruvate → ethanol + carbon dioxide + energy.",
          "The carbon dioxide bubbles make the dough rise; the ethanol gives the smell.",
        ],
        answer: "Fermentation (anaerobic): glucose → pyruvate → ethanol + carbon dioxide + energy",
      },
      practiceSet: [
        { prompt: "Where does glucose break down to pyruvate?", answer: "In the cytoplasm" },
        { prompt: "What are the products of aerobic breakdown of pyruvate?", answer: "Carbon dioxide, water and energy" },
        { prompt: "Which pathway gives the most energy?", answer: "Aerobic respiration (in the mitochondria)" },
      ],
      pyqExampleId: "0861c6ed-9ed7-45ec-be66-2f9aba8fd867",
      traps: [
        {
          title: "Glycolysis in the mitochondria",
          body: "Glucose to pyruvate happens in the CYTOPLASM. Only the aerobic step after it happens in the mitochondria.",
        },
        {
          title: "Two products swapped",
          body: "YEAST makes ethanol and carbon dioxide; MUSCLES make lactic acid. Do not give muscles alcohol.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utslp-atp",
      name: "ATP, the energy currency",
      intuition:
        "Glucose is like a big bank note; ATP is the small change. Respiration breaks the note into many ATP coins, and the cell spends them one at a time wherever energy is needed.",
      definition:
        "- **ATP (adenosine triphosphate)** is the **energy currency** of the cell.\n" +
        "- The energy released in respiration is used to make ATP from ADP (adenosine diphosphate) and inorganic phosphate.\n" +
        "- When the cell needs energy, ATP is broken down with water and releases about 30.5 kJ/mol.\n" +
        "- The energy is used for muscle contraction, making proteins, carrying nerve impulses and other cell work.",
      formula: {
        label: "Making and using ATP",
        latex: "\\text{ADP} + \\text{P}_i + \\text{energy} \\rightarrow \\text{ATP};\\quad \\text{ATP} + \\text{H}_2\\text{O} \\rightarrow \\text{ADP} + \\text{P}_i + 30.5\\,\\text{kJ/mol}",
      },
      authoredExample: {
        prompt: "Why is ATP, and not glucose, called the energy currency of the cell?",
        steps: [
          "Glucose holds a large amount of energy that cannot be used in small amounts directly.",
          "Respiration converts it into many ATP molecules, each holding a small, ready amount.",
          "Every energy-using process in the cell is run by breaking ATP, just as everything is bought with currency.",
        ],
        answer: "ATP is the form in which energy is stored and spent for all cell work",
      },
      practiceSet: [
        { prompt: "Expand ATP.", answer: "Adenosine triphosphate" },
        { prompt: "In which process is ATP made?", answer: "Respiration" },
        { prompt: "How much energy does one mole of ATP release on breakdown?", answer: "About 30.5 kJ" },
      ],
      pyqExampleId: "eff9703d-124b-4fa9-992e-4a22fd36539a",
      traps: [
        {
          title: "ADP as the currency",
          body: "ADP is what is left after ATP is spent. The energy currency is ATP; the MCQ lists both.",
        },
        {
          title: "Glucose as the currency",
          body: "Glucose is the fuel; ATP is the currency made from it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-breathing",
      name: "Human respiratory system",
      intuition:
        "The lungs are built like a tree turned upside down: one trunk (trachea), branches (bronchi, bronchioles) and millions of tiny balloons (alveoli) at the tips, which give a huge surface for gases to cross into the blood.",
      definition:
        "- Air enters through the **nostrils**, where hairs and mucus filter it and it is warmed and moistened.\n" +
        "- It passes the **pharynx** and **larynx** to the **trachea**, whose **rings of cartilage** keep it from collapsing.\n" +
        "- The trachea divides into two **bronchi**, then **bronchioles**, which end in balloon-like **alveoli** covered with blood capillaries. 'Pulmonary' means of the lungs.\n" +
        "- **Breathing in:** the ribs lift and the diaphragm flattens, the chest gets larger and air is sucked in. Breathing out reverses this. The lungs always keep some air (residual volume).\n" +
        "- In the alveoli oxygen passes into the blood, where **haemoglobin** in red blood cells carries it; carbon dioxide, carried mostly dissolved in plasma, passes out.\n" +
        "- The diagram labels nasal passage, pharynx, larynx, trachea, bronchi, bronchioles, alveoli, lungs and diaphragm.",
      table: {
        columns: ["Part", "Job"],
        rows: [
          { cells: ["Nasal cavity", "Filters, warms and moistens air"] },
          { cells: ["Trachea", "Carries air; cartilage rings keep it open"] },
          { cells: ["Bronchi and bronchioles", "Branch to carry air into each lung"] },
          { cells: ["Alveoli", "Exchange of gases with the blood"] },
          { cells: ["Diaphragm and ribs", "Change chest size for breathing in and out"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does the trachea not collapse when there is little air in it?", answer: "It has rings of cartilage" },
        { prompt: "Where are gases exchanged in the lungs?", answer: "In the alveoli" },
        { prompt: "Which pigment carries oxygen in the blood?", answer: "Haemoglobin" },
      ],
      pyqExampleId: "64779262-4712-4c5c-9713-93935be189b7",
      traps: [
        {
          title: "Breathing and respiration as one word",
          body: "BREATHING moves air in and out of the lungs; RESPIRATION breaks down glucose in the cells. A long answer on the respiratory system should show both the air path and the gas exchange.",
        },
        {
          title: "No diagram",
          body: "\"Describe the respiratory system\" earns marks for a labelled diagram from nostrils to alveoli and the diaphragm.",
        },
      ],
    },
  ],
};
