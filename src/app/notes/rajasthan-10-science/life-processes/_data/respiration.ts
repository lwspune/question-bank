import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LP_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Respiration",
  title: "Respiration: Freeing Energy from Glucose",
  oneLineDefinition:
    "Respiration breaks glucose down inside cells to free energy: glucose becomes pyruvate in the cytoplasm, and with oxygen the pyruvate is broken into carbon dioxide and water in the mitochondria.",
  whyItMatters:
    "5 questions. Two Section A items wanted a definition of respiration (2025) and the cell part where pyruvate gives carbon dioxide, water and energy (an MCQ, 2026), and a 2025 short answer asked the difference between aerobic and anaerobic respiration. The long answer of 2023 and the OR of 2026 asked the human respiratory system: the air passage or the exchange of gases in the lungs, with a labelled diagram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtslp-pyruvate-routes",
      name: "Glucose to pyruvate, and the three routes after it",
      intuition:
        "Picture a road that splits after the first town. Every cell drives the first stretch the same way, turning glucose into pyruvate. After that, the road taken depends on oxygen: with plenty of it, the trip goes all the way and pays the most energy.",
      definition:
        "- **Respiration:** the breakdown of food, such as glucose, inside the cells to release energy.\n" +
        "- **First step, in the cytoplasm:** glucose (six carbon atoms) is broken into **pyruvate** (three carbon atoms).\n" +
        "- **With oxygen, in the mitochondria:** pyruvate gives carbon dioxide and water and much energy. This is **aerobic** respiration.\n" +
        "- **Without oxygen, in yeast:** pyruvate gives ethanol and carbon dioxide. This is **anaerobic** respiration (fermentation).\n" +
        "- **Lack of oxygen in our muscle cells:** pyruvate becomes **lactic acid**; its build-up during sudden activity causes cramps.\n" +
        "- The energy freed is used at once to make **ATP**, the energy currency that runs the other work of the cell.",
      formula: {
        label: "The first step and the aerobic route",
        latex: "\\text{Glucose} \\xrightarrow{\\text{in cytoplasm}} \\text{Pyruvate} + \\text{energy} \\xrightarrow[\\text{in mitochondria}]{\\text{oxygen}} \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{energy}",
      },
      authoredExample: {
        prompt: "Dough mixed with yeast and kept in a warm place swells up. Which kind of respiration is going on, where in the yeast cell, and what are its products?",
        steps: [
          "Inside the soft dough the yeast has little or no oxygen.",
          "Its cells break glucose into pyruvate in the cytoplasm.",
          "Without oxygen, the pyruvate is turned into ethanol and carbon dioxide, still in the cytoplasm.",
          "The carbon dioxide gas makes small bubbles that swell the dough.",
        ],
        answer: "Anaerobic respiration in the cytoplasm, giving ethanol, carbon dioxide and a little energy",
      },
      selfCheckExample: {
        prompt: "Glucose has six carbon atoms and pyruvate has three. How many pyruvate molecules come from one glucose molecule, and how many carbon dioxide molecules does one pyruvate give in the mitochondria?",
        steps: [
          "Six carbon atoms split into groups of three give 6 ÷ 3 = 2 pyruvate molecules.",
          "In the mitochondria the three-carbon pyruvate is broken up to give three molecules of carbon dioxide, one for each carbon atom.",
        ],
        answer: "Two pyruvate molecules; three carbon dioxide molecules from each pyruvate",
      },
      practiceSet: [
        { prompt: "In which part of the cell is glucose broken into pyruvate?", answer: "The cytoplasm" },
        { prompt: "What collects in a muscle that is short of oxygen during a sudden sprint?", answer: "Lactic acid" },
        { prompt: "Name the molecule called the energy currency of the cell.", answer: "ATP" },
        { prompt: "Which organism turns pyruvate into ethanol and carbon dioxide?", answer: "Yeast" },
      ],
      pyqExampleId: "4dea499c-2eb9-4b31-93a8-5622376dc16f",
      traps: [
        {
          title: "Chloroplast for respiration",
          body: "The chloroplast makes food in photosynthesis. The breakdown of pyruvate with oxygen happens in the MITOCHONDRIA, and the first step in the cytoplasm.",
        },
        {
          title: "Respiration defined as breathing",
          body: "Breathing is only taking air in and out. Respiration is the breakdown of food INSIDE the cells to release energy. Write the second when asked to define respiration.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslp-oxygen-or-not",
      name: "Aerobic and anaerobic respiration compared",
      intuition:
        "Burning wood in an open fire gives full heat and only ash and smoke are left. Starve the fire of air and it smoulders, giving little heat and leaving half-burnt wood. Glucose behaves the same way inside a cell.",
      definition:
        "- **Aerobic:** with oxygen. Glucose is broken down **completely**, so the energy freed is a lot greater.\n" +
        "- **Anaerobic:** without oxygen. Glucose is broken down only **partly**, so much less energy is freed.\n" +
        "- In a \"write the difference\" answer, set out each point for BOTH kinds side by side, as in the table.",
      table: {
        columns: ["Point", "Aerobic respiration", "Anaerobic respiration"],
        rows: [
          { cells: ["Oxygen", "Used", "Not used"] },
          { cells: ["Site", "Cytoplasm and mitochondria", "Cytoplasm only"] },
          { cells: ["End products", "Carbon dioxide and water", "Ethanol and carbon dioxide in yeast; lactic acid in muscle"] },
          { cells: ["Energy freed", "A lot", "Much less"] },
          { cells: ["Example", "Human cells, most plants and animals", "Yeast in dough, a muscle during a sudden sprint"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does anaerobic respiration free less energy than aerobic respiration?", answer: "Glucose is broken down only partly" },
        { prompt: "Which kind of respiration takes place in the mitochondria?", answer: "Aerobic respiration" },
        { prompt: "Name the end products of aerobic respiration.", answer: "Carbon dioxide and water" },
      ],
      pyqExampleId: "f5c9de9d-bec6-4b73-919a-42a002930851",
      traps: [
        {
          title: "One side of the difference only",
          body: "Writing \"aerobic needs oxygen\" and stopping earns half. Each point must say what happens in BOTH kinds: \"aerobic uses oxygen, anaerobic does not\".",
        },
        {
          title: "Lactic acid placed in yeast",
          body: "Yeast gives ethanol and carbon dioxide. Lactic acid is made in our muscle cells when oxygen runs short.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslp-air-route",
      name: "The air passage and gas exchange in the lungs",
      intuition:
        "The air passage is like a tree turned upside down. The windpipe is the trunk, the bronchi are the big branches, the bronchioles the twigs, and the alveoli are the leaves at the tips, where the real work of swapping gases is done.",
      definition:
        "- **Nostrils:** air enters; fine hairs and **mucus** lining the passage filter it.\n" +
        "- **Throat (pharynx and larynx), then trachea:** **rings of cartilage** keep the air passage from collapsing.\n" +
        "- **Bronchi and bronchioles:** in the lungs the passage divides into smaller and smaller tubes.\n" +
        "- **Alveoli:** the tubes end in balloon-like air sacs. They give a surface for exchange of gases, and their walls carry a dense network of blood vessels.\n" +
        "- **Breathing in:** we lift the ribs and flatten the diaphragm, the chest cavity grows, and air is sucked into the alveoli.\n" +
        "- **Exchange:** oxygen from the alveolar air passes into the blood, where **haemoglobin** in the red blood corpuscles carries it to every cell. Carbon dioxide brought by the blood passes into the alveoli and is breathed out.\n" +
        "- The lungs always keep a **residual volume** of air, so there is enough time for oxygen to be absorbed and carbon dioxide to be released.",
      table: {
        columns: ["Part", "Its job"],
        rows: [
          { cells: ["Nostrils with hairs and mucus", "Let air in and filter it"] },
          { cells: ["Trachea with cartilage rings", "Carries air and stays open"] },
          { cells: ["Bronchi and bronchioles", "Spread the air through the lungs"] },
          { cells: ["Alveoli with blood vessels", "Exchange oxygen and carbon dioxide with the blood"] },
          { cells: ["Ribs and diaphragm", "Enlarge the chest cavity to draw air in"] },
        ],
      },
      practiceSet: [
        { prompt: "What stops the trachea from collapsing?", answer: "Rings of cartilage in its wall" },
        { prompt: "Name the balloon-like sacs at the ends of the bronchioles.", answer: "Alveoli" },
        { prompt: "Which pigment carries oxygen in human blood?", answer: "Haemoglobin, in the red blood corpuscles" },
        { prompt: "Why do the lungs always hold some air even after we breathe out?", answer: "So that there is time for oxygen to be absorbed and carbon dioxide to be released" },
      ],
      pyqExampleId: "134116c4-91c2-44e2-8665-7618de7ac35e",
      traps: [
        {
          title: "Gas exchange in the bronchi",
          body: "The bronchi and bronchioles only carry air. Gases are exchanged across the walls of the ALVEOLI, which are lined with blood vessels.",
        },
        {
          title: "Respiratory diagram without the small parts",
          body: "The labelled diagram earns its marks for every part named: nasal passage, pharynx, larynx, trachea with cartilage rings, bronchi, bronchioles, lungs, alveoli, ribs and diaphragm. Drawing only two lungs and a pipe loses most of them.",
        },
      ],
    },
  ],
};
