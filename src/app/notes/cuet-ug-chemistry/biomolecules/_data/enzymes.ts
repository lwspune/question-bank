import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_BM_ENZYMES_NOTE: SubtopicNote = {
  subtopicName: "Enzymes, Vitamins and Hormones",
  title: "Enzymes, Vitamins and Hormones",
  oneLineDefinition:
    "Which enzyme digests which food, the vitamins and the diseases their lack causes, and the hormones with the glands that make them.",
  whyItMatters:
    "This page has 3 of the chapter's 16 questions, all EASY and all from 2023 and 2024: the two enzymes that digest protein, a false statement about hormones, and a four-way match of vitamins and hormones to their roles and deficiency diseases.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcbm-enzymes",
      name: "Enzymes as biological catalysts",
      intuition:
        "Enzymes are proteins that speed up the reactions of living things, each one fitting only its own substrate. Digestion is a chain of enzymes, each breaking one kind of food into smaller pieces, and most enzyme names end in -ase after the thing they act on.",
      definition:
        "- Enzymes are mostly globular proteins; they are highly **specific** and work best at body temperature and a particular pH.\n" +
        "- They lower the activation energy of a reaction; they are not used up.\n" +
        "- Names usually end in **-ase** and name the substrate: maltase acts on maltose, lipase on lipids.\n" +
        "- **Starch digestion**: amylase (diastase) turns starch into maltose; maltase turns maltose into glucose.\n" +
        "- **Sugar fermentation**: invertase turns sucrose into glucose and fructose; zymase turns glucose into ethanol and CO₂.\n" +
        "- **Fat digestion**: lipase turns fats into fatty acids and glycerol.\n" +
        "- **Protein digestion**: proteins are broken into polypeptides in the stomach and then into amino acids in the intestine, by protein-splitting enzymes (proteases).",
      table: {
        columns: ["Enzyme", "Acts on", "Gives"],
        rows: [
          { cells: ["Amylase (diastase)", "Starch", "Maltose"] },
          { cells: ["Maltase", "Maltose", "Glucose"] },
          { cells: ["Invertase", "Sucrose", "Glucose + fructose"] },
          { cells: ["Zymase", "Glucose", "Ethanol + CO₂"] },
          { cells: ["Lipase", "Fats", "Fatty acids + glycerol"] },
          { cells: ["Urease", "Urea", "NH₃ + CO₂"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which two enzymes take starch all the way to glucose?",
        steps: ["Starch is first broken to the disaccharide maltose, which is then split."],
        answer: "Amylase (diastase), then maltase",
      },
      practiceSet: [
        { prompt: "Which enzyme turns glucose into ethanol?", answer: "Zymase" },
        { prompt: "What does lipase act on?", answer: "Fats (lipids)" },
        { prompt: "Are enzymes used up in the reaction they speed up?", answer: "No" },
      ],
      pyqExampleId: "87c865a2-77a9-4820-81ad-e6fd9990fd52",
      traps: [
        {
          title: "Match the enzyme to its food",
          body: "Amylase, maltase, invertase and zymase all work on sugars or starch; lipase works on fat. None of them breaks down protein.",
        },
        {
          title: "Enzymes are proteins",
          body: "An enzyme is itself a (mostly globular) protein, so heat and strong acid denature it and stop it working.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcbm-vitamins-hormones",
      name: "Vitamins and hormones",
      intuition:
        "Vitamins are small molecules the body needs in tiny amounts but cannot make enough of, so a shortage shows up as a named deficiency disease. Hormones are chemical messengers released by ductless glands straight into the blood, each controlling some organ far away.",
      definition:
        "- **Fat-soluble vitamins**: A, D, E, K (stored in the liver and fat). **Water-soluble**: the B group and C (must be taken regularly). B₁₂ is the exception that is stored.\n" +
        "- **Hormones** are made by ductless (endocrine) glands and carried in the blood or lymph. Chemically they are proteins or peptides (insulin), steroids (oestrogens, glucocorticoids) or amino-acid derivatives (thyroxine, adrenaline).\n" +
        "- **Insulin** and **glucagon** keep blood glucose in range: insulin lowers it, glucagon raises it.\n" +
        "- **Thyroxine** (thyroid gland) controls the rate of metabolism; too little iodine causes goitre.\n" +
        "- **Glucocorticoids** (adrenal cortex) control carbohydrate metabolism and inflammation; their low level causes Addison's disease.\n" +
        "- **Oestrogens** (estradiol) and **progesterone** regulate the menstrual cycle; **testosterone** is the male sex hormone.",
      table: {
        columns: ["Vitamin", "Deficiency disease"],
        rows: [
          { cells: ["A", "Xerophthalmia, night blindness"] },
          { cells: ["B₁ (thiamine)", "Beri-beri"] },
          { cells: ["B₂ (riboflavin)", "Cracked lips, sore tongue"] },
          { cells: ["B₆ (pyridoxine)", "Convulsions"] },
          { cells: ["B₁₂", "Pernicious anaemia"] },
          { cells: ["C (ascorbic acid)", "Scurvy, bleeding gums"] },
          { cells: ["D", "Rickets, osteomalacia"] },
          { cells: ["E", "Fragile red blood cells, muscle weakness"] },
          { cells: ["K", "Blood does not clot"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which vitamin's lack causes scurvy, and is it fat- or water-soluble?",
        steps: ["Scurvy is the ascorbic acid deficiency disease."],
        answer: "Vitamin C, water-soluble",
      },
      practiceSet: [
        { prompt: "Which vitamin deficiency causes rickets?", answer: "Vitamin D" },
        { prompt: "Which hormone raises blood glucose?", answer: "Glucagon" },
        { prompt: "Which gland makes thyroxine?", answer: "The thyroid" },
      ],
      pyqExampleId: "fb25435a-3914-4ba6-9f78-c1ca2596da63",
      traps: [
        {
          title: "Vitamin C is water-soluble",
          body: "The fat-soluble four are A, D, E and K. B-group vitamins and C dissolve in water and are lost from the body, so they are needed daily.",
        },
        {
          title: "Hormones come from ductless glands",
          body: "A hormone goes straight into the blood, not through a duct. Saliva, bile and sweat come from glands with ducts and are not hormones.",
        },
      ],
    },
  ],
};
