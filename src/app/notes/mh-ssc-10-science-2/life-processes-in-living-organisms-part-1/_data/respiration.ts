import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Cellular Respiration",
  title: "Cellular Respiration: Aerobic and Anaerobic",
  oneLineDefinition:
    "Cells oxidise glucose step by step to get energy as ATP: with oxygen, through glycolysis, the Krebs cycle and the electron transfer chain, glucose is fully oxidised to carbon dioxide and water; without oxygen, glycolysis and fermentation give less energy and acids or alcohol.",
  whyItMatters:
    "31 questions, the most of any page in this chapter; sixteen of them from the board papers. The board asked every year from 2022 to 2026: why muscles respire anaerobically and why we feel tired after exercise (2020, 2024, 2025), the energy chart of carbohydrates, fats and proteins to complete or correct (2019, 2024, 2025), glycolysis and the ATP count (2026), and aerobic against anaerobic respiration (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-steps",
      name: "Cellular respiration and the three steps of aerobic respiration",
      intuition:
        "Glucose is not burnt in one go. The cell takes it apart in small steps, first in the cytoplasm and then inside the mitochondria, catching the energy of each step in ATP.",
      definition:
        "- Respiration happens at two levels. At the **body level**, oxygen and carbon dioxide are exchanged between the body and the surroundings. At the **cellular level**, food is oxidised with or without oxygen.\n" +
        "- **Cellular respiration**: glucose is oxidised step by step in the cells, and the energy is obtained as **ATP**. It has two methods: **aerobic** (oxygen is involved) and **anaerobic** (oxygen is not involved).\n" +
        "- **1. Glycolysis** takes place in the **cytoplasm**. One glucose molecule is oxidised step by step, giving **two molecules each of pyruvic acid, ATP, NADH₂ and water**. It was discovered by Gustav Embden, Otto Meyerhof and Jacob Parnas from experiments on muscles, so it is also called the **EMP pathway**.\n" +
        "- The pyruvic acid is converted into **acetyl coenzyme A (acetyl-CoA)**, releasing two NADH₂ and two CO₂.\n" +
        "- **2. Tricarboxylic acid cycle (Krebs cycle)**: both acetyl-CoA molecules enter the **mitochondria**. A cyclic chain of reactions completely oxidises the acetyl part, giving CO₂, H₂O, NADH₂ and FADH₂. Sir Hans Krebs discovered it and won the Nobel Prize in 1953.\n" +
        "- **3. Electron transfer chain reaction** runs in the **mitochondria only**. NADH₂ and FADH₂ take part and give ATP; water is also formed.\n" +
        "- **NAD** is nicotinamide adenine dinucleotide and **FAD** is flavin adenine dinucleotide: coenzymes made in the cells and used in respiration.\n" +
        "- Older papers (2016, 2017) asked about breathing at the body level: plant cells exchange gases by **diffusion**, and aquatic animals breathe **faster** than land animals because water holds far less oxygen than air. The present book does not cover these, so give them little time.",
      table: {
        columns: ["Step", "Where or when", "What it gives"],
        rows: [
          { cells: ["Glycolysis", "Cytoplasm", "Two molecules each of pyruvic acid, ATP, NADH₂ and water"] },
          { cells: ["Pyruvic acid to acetyl-CoA", "Before the Krebs cycle", "Acetyl-CoA, two NADH₂ and two CO₂"] },
          {
            cells: ["Krebs cycle (TCA cycle)", "Mitochondria", "CO₂, H₂O, NADH₂, FADH₂"],
            noteAmber: "The book's exercise asks you to distinguish glycolysis from the TCA cycle: compare where, what is oxidised and what is formed.",
            pyqExampleId: "1e34fcaa-b6ab-408a-ba41-7205f3ed75d6",
          },
          { cells: ["Electron transfer chain", "Mitochondria only", "ATP and water"] },
        ],
      },
      practiceSet: [
        { prompt: "Where does the Krebs cycle take place?", answer: "In the mitochondria" },
        { prompt: "Name the three scientists who discovered glycolysis.", answer: "Gustav Embden, Otto Meyerhof and Jacob Parnas" },
        { prompt: "Give the full form of FAD.", answer: "Flavin adenine dinucleotide" },
        { prompt: "Write the three steps of aerobic respiration in order.", answer: "Glycolysis, Krebs cycle (TCA cycle), electron transfer chain reaction" },
      ],
      pyqExampleId: "4a08299d-a191-4435-b6a8-3ad1a688fd60",
      traps: [
        {
          title: "Putting glycolysis in the mitochondria",
          body: "Glycolysis runs in the cytoplasm. Only the Krebs cycle and the electron transfer chain run in the mitochondria.",
        },
        {
          title: "Naming only pyruvic acid as the product of glycolysis",
          body: "Glycolysis gives two molecules each of pyruvic acid, ATP, NADH₂ and water. In a long answer, write all four.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2l1-atp",
      name: "ATP, the energy currency, and counting it",
      intuition:
        "ATP is like cash in the cell's pocket. Food is the bank balance; the cell turns it into ATP and spends one phosphate bond at a time wherever work needs doing.",
      definition:
        "- **ATP (adenosine triphosphate)** is an energy-rich molecule. Energy is stored in the bonds that join its phosphate groups.\n" +
        "- It contains a nitrogenous compound **adenine**, a pentose sugar **ribose** and **three phosphate groups**.\n" +
        "- When energy is needed, a phosphate bond is broken: ATP becomes **ADP** and inorganic phosphate, and energy is released. So ATP is the **energy currency** of the cell.\n" +
        "- In the electron transfer chain, **each NADH₂ gives 3 ATP** and **each FADH₂ gives 2 ATP**.\n" +
        "- In all, the complete oxidation of one glucose molecule in aerobic respiration gives **38 ATP**, along with **CO₂ and H₂O**.",
      formula: {
        label: "ATP from the electron transfer chain",
        latex: "\\text{ATP} = 3 \\times (\\text{number of NADH}_2) + 2 \\times (\\text{number of FADH}_2)",
      },
      authoredExample: {
        prompt: "Glycolysis of one glucose molecule gives 2 ATP directly and 2 NADH₂. How many ATP does glycolysis give in all once its NADH₂ pass through the electron transfer chain?",
        steps: [
          "Given: 2 ATP formed directly, 2 NADH₂.",
          "Formula: each NADH₂ gives 3 ATP.",
          "Substitution: \\(2 + 3 \\times 2 = 2 + 6\\)",
          "Answer: 8 ATP",
        ],
        answer: "8 ATP",
      },
      selfCheckExample: {
        prompt: "During the Krebs cycle, a cell forms 6 NADH₂ and 2 FADH₂. How many ATP will these give in the electron transfer chain?",
        steps: [
          "NADH₂: \\(6 \\times 3 = 18\\) ATP",
          "FADH₂: \\(2 \\times 2 = 4\\) ATP",
          "Total: \\(18 + 4 = 22\\) ATP",
        ],
        answer: "22 ATP",
      },
      practiceSet: [
        { prompt: "Which sugar is present in ATP?", answer: "Ribose (a pentose sugar)" },
        { prompt: "Why is ATP called the energy currency of the cell?", answer: "Energy is stored in its phosphate bonds and released by breaking a bond whenever the cell needs it" },
        { prompt: "How many ATP do 5 FADH₂ molecules give?", answer: "10 ATP" },
        { prompt: "What does ATP become when one phosphate bond is broken?", answer: "ADP and inorganic phosphate" },
      ],
      pyqExampleId: "5a527ef8-a0d9-4cf0-b88b-fc89cd0a91f0",
      traps: [
        {
          title: "Swapping the ATP yields",
          body: "NADH₂ gives 3 ATP and FADH₂ gives 2 ATP, not the other way round.",
        },
        {
          title: "Saying oxygen is produced",
          body: "Oxygen is used up in aerobic respiration. Glucose is oxidised to carbon dioxide and water (board 2025).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l1-anaerobic",
      name: "Anaerobic respiration and fermentation",
      intuition:
        "Without oxygen the cell can still run the first step, glycolysis, but it must stop short. It gets a little energy and is left with acids or alcohol instead of carbon dioxide and water.",
      definition:
        "- Some organisms, such as **many bacteria**, cannot live in the presence of oxygen and get their energy only by anaerobic respiration.\n" +
        "- Its two steps are **glycolysis and fermentation**. Glucose is **incompletely oxidised** and **less energy** is obtained.\n" +
        "- **Fermentation**: pyruvic acid from glycolysis is converted into **other organic acids or alcohol** with the help of enzymes. Yeast forms **alcohol**; various microbes form products such as vinegar and vitamins; **erythrocytes and muscle cells** form **lactic acid**.\n" +
        "- **Reason: sometimes higher plants and animals too perform anaerobic respiration.** Statement: they normally respire aerobically. Principle: when the **oxygen level around them falls**, they switch to anaerobic respiration. Example: **seeds** in soil submerged under water during germination, and **muscle cells** during exercise. Conclusion: so they too respire anaerobically at such times.\n" +
        "- **Reason: we feel tired after exercise.** Muscle cells do not get enough oxygen, so they respire anaerobically. **Less energy** is produced and **lactic acid accumulates**, so we feel tired.\n" +
        "- **Reason: oxygen is necessary for complete oxidation of glucose.** Without oxygen only glycolysis and fermentation run, and glucose is incompletely oxidised. Only aerobic respiration oxidises it completely to CO₂ and H₂O.",
      table: {
        columns: ["Point", "Aerobic respiration", "Anaerobic respiration"],
        rows: [
          { cells: ["Oxygen", "Involved", "Not involved"] },
          { cells: ["Steps", "Three: glycolysis, Krebs cycle, electron transfer chain", "Two: glycolysis and fermentation"] },
          { cells: ["Oxidation of glucose", "Complete", "Incomplete"] },
          { cells: ["Energy obtained", "More", "Less"] },
          {
            cells: ["End products", "CO₂ and H₂O with energy", "Organic acids (such as lactic acid) or alcohol"],
            noteAmber: "Board 2025 MCQ: during exercise muscle cells perform anaerobic respiration, not 'fermentation', which is only one of its steps.",
            pyqExampleId: "2d51f0c2-d30e-4cc5-b1f2-b3f6945473ce",
          },
        ],
      },
      practiceSet: [
        { prompt: "What does yeast form by fermentation?", answer: "Alcohol" },
        { prompt: "When do germinating seeds respire anaerobically?", answer: "When the soil is submerged under water" },
        { prompt: "Which acid accumulates in muscles during heavy exercise?", answer: "Lactic acid" },
        { prompt: "Name organisms that cannot live in the presence of oxygen.", answer: "Many bacteria" },
      ],
      pyqExampleId: "de11bb73-7cfb-419a-b499-e6bbce2b2672",
      traps: [
        {
          title: "Stating the fact but not the reason",
          body: "\"Lactic acid forms\" alone loses marks. Say why: oxygen falls short, so the muscles respire anaerobically and make less energy.",
        },
        {
          title: "Thinking only microbes respire anaerobically",
          body: "Higher plants and animals also do it when oxygen runs short, as in waterlogged seeds and exercising muscles.",
        },
        {
          title: "A one-sided distinguish",
          body: "Every point of a distinguish needs both columns: write what happens in aerobic AND in anaerobic respiration.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l1-fuels",
      name: "Energy from carbohydrates, fats and proteins",
      intuition:
        "Three roads, one junction. Carbohydrates, fats and proteins each start on their own road, but all three meet at acetyl-CoA and finish in the same Krebs cycle.",
      definition:
        "- Normally **carbohydrates** give the energy: glucose goes through **glycolysis** to **pyruvic acid**, which becomes **acetyl-CoA**.\n" +
        "- When carbohydrates are insufficient, as in **fasting and hunger**, **lipids and proteins** are used for energy.\n" +
        "- **Lipids** are converted into **fatty acids**; **proteins** into **amino acids**. Both are converted into **acetyl-CoA**.\n" +
        "- Acetyl-CoA is completely oxidised by the **Krebs cycle** in the mitochondria, giving **CO₂ + H₂O + energy**.\n" +
        "- So proteins too can be oxidised in aerobic respiration: the book's chart is titled 'Process of energy production through aerobic respiration of carbohydrates, proteins and fats'.\n" +
        "- In a **complete the chart** or **correct the diagram** item, check the order: food at the bottom, then fatty acids, pyruvic acid and amino acids, then acetyl-CoA, then the Krebs cycle, and CO₂ + H₂O + energy at the end.",
      table: {
        columns: ["Food", "Changed first into", "Then"],
        rows: [
          {
            cells: ["Carbohydrates", "Pyruvic acid, through glycolysis", "Acetyl-CoA, then the Krebs cycle"],
            noteAmber: "Board 2019 asked to complete this chart and name the process: aerobic respiration.",
            pyqExampleId: "ebd393d8-ed84-4684-93e6-28c50b9fcfe7",
          },
          { cells: ["Lipids (fats)", "Fatty acids", "Acetyl-CoA, then the Krebs cycle"] },
          { cells: ["Proteins", "Amino acids", "Acetyl-CoA, then the Krebs cycle"] },
          {
            cells: ["Acetyl-CoA", "Oxidised in the Krebs cycle", "CO₂ + H₂O + energy"],
            noteAmber: "Board 2024 gave a jumbled chart to correct: the Krebs cycle is not a food, and fats and proteins each lead to their own product.",
            pyqExampleId: "12881d38-8b3f-403f-9dbc-6cd417c25165",
          },
        ],
      },
      practiceSet: [
        { prompt: "When does the body use lipids and proteins for energy?", answer: "When carbohydrates are insufficient, as in fasting and hunger" },
        { prompt: "Into what are proteins converted before they are oxidised?", answer: "Amino acids" },
        { prompt: "Where is acetyl-CoA completely oxidised?", answer: "In the mitochondria, by the Krebs cycle" },
      ],
      pyqExampleId: "0cafbfcf-eb45-438b-9719-90032a0afbcb",
      traps: [
        {
          title: "Saying only glucose is ever oxidised",
          body: "In fasting and hunger, lipids and proteins are also oxidised, through acetyl-CoA and the Krebs cycle.",
        },
        {
          title: "Pairing fats with amino acids",
          body: "Lipids give fatty acids; proteins give amino acids. Do not swap the two boxes.",
        },
      ],
    },
  ],
};
