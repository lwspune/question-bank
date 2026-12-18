import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_NUTRITION_NOTE: SubtopicNote = {
  subtopicName: "Nutrition in Living Organisms",
  title: "Nutrition: Nutrients and the Energy They Give",
  oneLineDefinition:
    "All life processes work together to make energy from food: carbohydrates and proteins give 4 Kcal and lipids 9 Kcal per gram, proteins build the body's own proteins, and vitamins, water and fibers keep the body working.",
  whyItMatters:
    "18 questions, thirteen of them from the board papers of 2016 to 2026. The board asked for the energy per gram of proteins (2024), the protein made in bones (2022, 2026), an organ and protein chart (2023), what vitamins are and how they are classified (2022, 2024), and why fibers are important nutrients (2024, 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-processes",
      name: "Life processes work together for energy",
      intuition:
        "Your body is like a factory that never shuts down. Each department does its own job, but every job ends in the same place: getting energy out of food inside each cell.",
      definition:
        "- Various organ systems work in the body all the time: **digestive, respiratory, circulatory, excretory and control systems**. Each works on its own, but in **complete co-ordination** with the others.\n" +
        "- They all need a **continuous source of energy**. Carbohydrates, fats and lipids are the main sources, and the energy is harvested by the **mitochondria** in each cell.\n" +
        "- Food alone is not enough: **oxygen** is also needed. The **circulatory system** carries food and oxygen up to each cell, and the **control system** co-ordinates the work.\n" +
        "- So **each life process contributes in its own way to energy production**, and every life process also uses that energy.\n" +
        "- **Plants are autotrophs**: they prepare their own food, use some of it and store the rest in fruits, leaves, stem and roots. Humans and other animals eat these plant parts to get carbohydrates, fats, proteins, vitamins and minerals.",
      table: {
        columns: ["System or fact", "Its part in getting energy from food"],
        rows: [
          { cells: ["Digestive system", "Breaks the food we eat into nutrients the cells can use"] },
          { cells: ["Respiratory system", "Takes in oxygen and gives out carbon dioxide"] },
          { cells: ["Circulatory system", "Carries food and oxygen up to each cell"] },
          { cells: ["Excretory system", "Removes the waste materials made in the body"] },
          { cells: ["Control system", "Co-ordinates all the other systems"] },
          {
            cells: ["Plants", "Autotrophs: they make their own food"],
            noteAmber: "Board 2018: 'All animals and fungi are autotrophs' is false. Animals cannot make their own food; they eat plants and other animals.",
            pyqExampleId: "b30f7724-45ef-41e2-9237-4080e1c80ee1",
          },
          {
            cells: ["Liver", "The largest gland in the body; excess carbohydrate is stored in it as glycogen"],
            noteAmber: "Board 2016 asked for the largest gland. The present book does not ask it, so give it little time.",
            pyqExampleId: "740aed30-5676-4aac-b457-78aafe5eb702",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which cell organelle harvests the energy from food?", answer: "The mitochondria" },
        { prompt: "Which system carries food and oxygen up to each cell?", answer: "The circulatory system" },
        { prompt: "Why are plants called autotrophs?", answer: "They prepare their own food" },
      ],
      pyqExampleId: "81810115-7cf4-413a-8a21-a1e82f0cf67e",
      traps: [
        {
          title: "Thinking food alone gives energy",
          body: "Oxygen is needed too. Food and oxygen both reach the cell through the circulatory system.",
        },
        {
          title: "Calling animals or fungi autotrophs",
          body: "Only plants prepare their own food. Animals and fungi depend on food made by others (board 2018).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2l1-energy",
      name: "Carbohydrates, proteins and lipids",
      intuition:
        "Lipids pack more than twice the energy of carbohydrates or proteins into each gram. But proteins have a bigger job than fuel: the body uses them to build its own parts.",
      definition:
        "- **Carbohydrates** come from milk, fruits, jaggery, cane sugar, vegetables, potatoes, sweet potatoes, sweetmeats and cereals (wheat, maize, ragi, jowar, millet, rice). **4 Kcal per gram.** Excess is stored in the **liver and muscles as glycogen**.\n" +
        "- **Proteins** are **macromolecules formed by bonding together many amino acids**. Proteins of animal origin are **first class** proteins. **4 Kcal per gram.** Digestion gives amino acids, from which organs and cells build the proteins they need.\n" +
        "- Excess amino acids are **not stored**: they are broken down and the ammonia formed is eliminated. If needed, excess proteins are turned into glucose by **gluconeogenesis**.\n" +
        "- **Lipids** are formed by a chemical bond between **fatty acids and alcohol**; digestion splits them back into fatty acids and alcohol. **9 Kcal per gram.** Excess is stored in **adipose connective tissue**.\n" +
        "- Cells use fatty acids to make **phospholipids** (needed for the **plasma membrane**), hormones (progesterone, estrogen, testosterone, aldosterone) and the covering around the axons of nerve cells.",
      formula: {
        label: "Energy from food",
        latex: "E = 4 \\times (\\text{carbohydrate in g}) + 4 \\times (\\text{protein in g}) + 9 \\times (\\text{lipid in g})\\ \\text{Kcal}",
        symbols: [
          { symbol: "\\(E\\)", meaning: "energy obtained, in Kcal" },
        ],
      },
      authoredExample: {
        prompt: "A snack contains 30 g of carbohydrates, 10 g of proteins and 5 g of lipids. How much energy does it give?",
        steps: [
          "Given: carbohydrates 30 g, proteins 10 g, lipids 5 g.",
          "Formula: \\(E = 4 \\times 30 + 4 \\times 10 + 9 \\times 5\\)",
          "Substitution: \\(E = 120 + 40 + 45\\)",
          "Answer: \\(E = 205\\) Kcal",
        ],
        answer: "205 Kcal",
      },
      selfCheckExample: {
        prompt: "How much energy do 12 g of lipids give?",
        steps: [
          "Each gram of lipid gives 9 Kcal.",
          "\\(E = 9 \\times 12 = 108\\) Kcal",
        ],
        answer: "108 Kcal",
      },
      practiceSet: [
        { prompt: "How much energy do 25 g of carbohydrates give?", answer: "100 Kcal" },
        { prompt: "In what form is excess carbohydrate stored, and where?", answer: "As glycogen, in the liver and muscles" },
        { prompt: "Which molecules needed for the plasma membrane are made from fatty acids?", answer: "Phospholipids" },
        { prompt: "What are first class proteins?", answer: "Proteins of animal origin" },
      ],
      pyqExampleId: "d93ad72f-3b86-43ad-9a83-3bffc417765f",
      traps: [
        {
          title: "Calling carbohydrates body-building nutrients",
          body: "Carbohydrates are used mainly to produce energy. Proteins build the body: organs and cells make their own proteins from amino acids (board 2017).",
        },
        {
          title: "Giving lipids the same energy as proteins",
          body: "Lipids give 9 Kcal per gram, more than twice what a gram of carbohydrate or protein gives.",
        },
        {
          title: "Saying excess amino acids are stored",
          body: "They are not stored. They are broken down and the ammonia formed is removed from the body.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l1-proteins",
      name: "Proteins made by organs from amino acids",
      intuition:
        "Amino acids are like bricks delivered by the blood to every organ. Each organ builds its own special protein from the same bricks: the skin makes one, the bones another, the muscles another.",
      definition:
        "- Amino acids from digested proteins are **absorbed** and carried by the **blood** to each organ and cell.\n" +
        "- From them, organs and cells make the proteins they and the whole body need. The book's diagram lists them (table below).\n" +
        "- **Plants** make the amino acids they need from minerals, **de novo**, and build their own proteins.\n" +
        "- **RUBISCO**, an enzyme in plant chloroplasts, is the **most abundant protein in nature**.",
      table: {
        columns: ["Organ", "Proteins it makes"],
        rows: [
          {
            cells: ["Skin", "Melanin, keratin"],
            noteAmber: "Board 2023 chart: melanin and keratin go with the skin, insulin with the pancreas, haemoglobin and antibodies with the blood.",
            pyqExampleId: "fa297fba-7514-4a62-a361-a92750d5d97e",
          },
          {
            cells: ["Bones", "Ossein"],
            noteAmber: "Board 2026 asked the protein of bones in a table: write ossein, the book's word.",
          },
          { cells: ["Pancreas", "Insulin, trypsin"] },
          { cells: ["Muscles", "Actin and myosin (flexible proteins)"] },
          { cells: ["Blood", "Haemoglobin, antibodies"] },
          { cells: ["Pituitary gland", "Various hormones"] },
          { cells: ["Cells", "Proteins of the cell membrane, various enzymes"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the flexible proteins of muscles.", answer: "Actin and myosin" },
        { prompt: "Name the most abundant protein in nature.", answer: "RUBISCO" },
        { prompt: "Name two proteins found in blood.", answer: "Haemoglobin and antibodies" },
      ],
      pyqExampleId: "55c5c963-14a4-4936-88b4-cff3e33a1792",
      traps: [
        {
          title: "Writing collagen for bones",
          body: "The book names ossein as the protein of bones. Write ossein in a board answer.",
        },
        {
          title: "Putting melanin in the blood",
          body: "Melanin and keratin belong to the skin; haemoglobin and antibodies belong to the blood.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l1-vitamins",
      name: "Vitamins, water and fibers",
      intuition:
        "These three give little or no energy, yet the body cannot run without them. Vitamins help the energy-making steps, water fills every cell, and fibers keep the gut moving.",
      definition:
        "- **Vitamins** are a group of different (heterogeneous) compounds, each **essential for the proper working** of various processes in the body.\n" +
        "- There are **six main types: A, B, C, D, E and K**. **A, D, E and K are fat-soluble**; **B and C are water-soluble**.\n" +
        "- **Riboflavin (vitamin B2)** is needed to make FADH₂ and **nicotinamide (vitamin B3)** to make NADH₂, both used in glycolysis and the Krebs cycle.\n" +
        "- **Water** is an essential nutrient: the body is about **65 to 70% water**, each cell about **70%** by weight and blood plasma about **90%**. Even a little loss of water disturbs the cells and the whole body.\n" +
        "- **Give scientific reason: fibers are one of the important nutrients.** Statement: we cannot digest fibers. Principle: they still **help in the digestion of other substances and the egestion of undigested substances**. Conclusion: so they are essential nutrients. We get them from leafy vegetables, fruits and cereals.",
      table: {
        columns: ["Nutrient", "What to remember"],
        rows: [
          { cells: ["Fat-soluble vitamins", "A, D, E, K"] },
          { cells: ["Water-soluble vitamins", "B, C"] },
          { cells: ["Vitamin B2 (riboflavin)", "Needed to make FADH₂"] },
          { cells: ["Vitamin B3 (nicotinamide)", "Needed to make NADH₂"] },
          { cells: ["Water", "65 to 70% of the body, 70% of each cell, 90% of blood plasma"] },
          {
            cells: ["Fibers", "Not digested, but help digestion of other food and egestion of undigested food"],
            noteAmber: "Board 2024 and 2025 asked this as a scientific reason.",
            pyqExampleId: "b91f37a4-3c92-4e0b-b510-e6b7d31a666b",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the vitamin needed to make NADH₂.", answer: "Nicotinamide (vitamin B3)" },
        { prompt: "Why is water called an essential nutrient?", answer: "Cells and the whole body are disturbed even by a little loss of water" },
        { prompt: "Give two sources of fibers.", answer: "Leafy vegetables and fruits (also cereals)" },
      ],
      pyqExampleId: "11263931-e09e-4121-ab6d-8cd23c49fde5",
      traps: [
        {
          title: "Saying fibers give energy",
          body: "We cannot digest fibers, so they give no energy. They matter because they help digestion and egestion.",
        },
        {
          title: "Listing vitamin A as water-soluble",
          body: "Only B and C are water-soluble. A, D, E and K are fat-soluble.",
        },
      ],
    },
  ],
};
