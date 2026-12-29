import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_EV_ALL_NOTE: SubtopicNote = {
  subtopicName: "Medicines, Sweeteners and Detergents",
  title: "Medicines, Sweeteners and Detergents",
  oneLineDefinition:
    "Classes of drugs with examples, where they act, and chemicals in food and in washing.",
  whyItMatters:
    "6 questions, all of them EASY. The latest is a matching question from 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccev-pain",
      name: "Pain, fever and sleep",
      intuition:
        "Medicines for pain fall into two groups: those that can cause addiction and those that do not.",
      definition:
        "- **Non-narcotic analgesics**: **aspirin**, paracetamol, ibuprofen. No addiction.\n" +
        "- **Narcotic**: morphine, codeine, heroin (opium group). For strong pain, addictive.\n" +
        "- **Antipyretic** (lowers fever): paracetamol, aspirin.\n" +
        "- **Aspirin** also stops platelets from clumping, so it helps against heart attacks.\n" +
        "- **Tranquillisers**: equanil, meprobamate, valium, barbiturates such as luminal and seconal.\n" +
        "- **Heroin** is the diacetyl compound of morphine.",
      formula: {
        label: "Aspirin",
        latex: "\\mathrm{\\text{2-acetoxybenzoic acid},\\ C_9H_8O_4}",
      },
      authoredExample: {
        prompt: "Which drug fits a patient with fever and pain who must not get an addictive drug: codeine or paracetamol?",
        steps: [
          "Codeine is a narcotic.",
        ],
        answer: "Paracetamol",
      },
      selfCheckExample: {
        prompt: "To which class does equanil belong?",
        steps: [
          "It calms the mind.",
        ],
        answer: "Tranquilliser",
      },
      practiceSet: [
        { prompt: "Is codeine narcotic?", answer: "yes" },
        { prompt: "Two effects of paracetamol?", answer: "lowers pain and fever" },
        { prompt: "Acid from which aspirin is made?", answer: "salicylic acid" },
        { prompt: "Source of morphine?", answer: "opium poppy" },
      ],
      pyqExampleId: "5cd6cb91-ea92-426b-85ce-e18dde74faca",
      traps: [
        {
          title: "Three from one family",
          body: "Heroin, codeine and morphine are all opiates. The one that does not belong is the answer.",
        },
        {
          title: "Narcotic means strong",
          body: "Narcotic drugs do relieve strong pain, but the word points to sleep and addiction.",
        },
        {
          title: "Aspirin on an empty stomach",
          body: "Aspirin is an acid in the stomach and can cause bleeding. Not addictive does not mean harmless.",
        },
        {
          title: "Analgesic and antiseptic",
          body: "An analgesic stops pain, an antiseptic stops germs on the skin. The words begin alike.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccev-targets",
      name: "Receptors and other drug targets",
      intuition:
        "A drug works by joining a large molecule in the body, most often a protein.",
      definition:
        "- **Targets**: enzymes, receptors, carrier proteins, nucleic acids.\n" +
        "- **Receptors**: proteins in the **cell membrane**, active site facing **outside**. They pass on messages from hormones.\n" +
        "- **Agonist**: acts like the natural messenger. **Antagonist**: blocks the receptor.\n" +
        "- **Enzyme inhibitors**: competitive (at the active site) or non-competitive (at an **allosteric** site).\n" +
        "- **Approval** of a medicine in India: the **Drugs Controller General of India**. 2-DG was approved for emergency use in May 2021 and was developed by DRDO.",
      formula: {
        label: "Drug and receptor",
        latex: "\\text{messenger}+\\text{receptor}\\to\\text{signal in the cell}",
      },
      authoredExample: {
        prompt: "A drug fits the receptor of histamine and stops histamine from joining. Is it an agonist or an antagonist?",
        steps: [
          "It blocks the message.",
        ],
        answer: "Antagonist",
      },
      selfCheckExample: {
        prompt: "An inhibitor joins an enzyme away from the active site and changes its shape. What is this site called?",
        steps: [
          "The other site.",
        ],
        answer: "Allosteric site",
      },
      practiceSet: [
        { prompt: "Receptors are made of?", answer: "protein" },
        { prompt: "Which way does the active site of a receptor face?", answer: "outside the cell" },
        { prompt: "Who approves drugs in India?", answer: "DCGI" },
        { prompt: "Is an antacid an enzyme inhibitor?", answer: "no" },
      ],
      pyqExampleId: "3421c293-8127-40db-a361-a7a503e687bd",
      traps: [
        {
          title: "Receptors are proteins",
          body: "\"Protein\" is an option because receptors are made of it. The question asks where they sit.",
        },
        {
          title: "Endocrine gland",
          body: "Glands send the messenger. The receptor is on the cell that gets the message.",
        },
        {
          title: "ICMR or DCGI",
          body: "ICMR does research and gives advice. Permission to use a medicine comes from the DCGI. KEA gave this mark to all.",
        },
        {
          title: "Agonist and antagonist",
          body: "Both join the receptor. Only the agonist starts the signal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccev-uses",
      name: "Medicines by use, sweeteners and detergents",
      intuition:
        "This is a list of names with their uses. The questions give four names and ask for the right four uses.",
      definition:
        "- **Antibiotics**: penicillin, **chloramphenicol** (typhoid). **Antimalarial**: **chloroquine**, quinine.\n" +
        "- **Anaesthetic**: chloroform (old use). **Antacid**: ranitidine, \\(\\mathrm{Mg(OH)_2}\\). **Antihistamine**: terfenadine.\n" +
        "- **Antiseptic**: Dettol, iodine tincture. **Disinfectant**: 1% phenol.\n" +
        "- **Sweeteners**: saccharin (550 times as sweet as sugar), aspartame (100, not for cooking), sucralose (600), alitame (2000).\n" +
        "- **Cationic detergent**: cetyltrimethylammonium bromide. **Anionic**: sodium dodecylbenzene sulphonate. **Non-ionic**: from polyethylene glycol.",
      visualizationSlug: "carb-micelle",
      formula: {
        label: "Dettol",
        latex: "\\text{chloroxylenol}+\\text{terpineol}",
      },
      authoredExample: {
        prompt: "Sort sodium lauryl sulphate and cetyltrimethylammonium bromide by type of detergent.",
        steps: [
          "Look at the charge on the long chain.",
          "Sulphate is negative, ammonium positive.",
        ],
        answer: "Anionic and cationic",
      },
      selfCheckExample: {
        prompt: "Why is aspartame used only in cold drinks and cold food?",
        steps: [
          "It is a small peptide ester.",
        ],
        answer: "It breaks down at cooking temperature",
      },
      practiceSet: [
        { prompt: "Concentration of phenol as an antiseptic?", answer: "0.2%" },
        { prompt: "Drug for malaria?", answer: "chloroquine" },
        { prompt: "Sweetener with a high risk of being too sweet?", answer: "alitame" },
        { prompt: "Detergent type in hair conditioners?", answer: "cationic" },
      ],
      pyqExampleId: "9c45a2e6-0e28-428c-9dab-e51e4da29f35",
      traps: [
        {
          title: "Thyroxine and goitre",
          body: "Thyroxine is a hormone, not a medicine by nature. Goitre is linked to low thyroxine, so the two are matched.",
        },
        {
          title: "Chloro in three names",
          body: "Chloramphenicol, chloroquine and chloroform: typhoid, malaria, anaesthetic. Learn them as a set.",
        },
        {
          title: "Sodium means anionic",
          body: "In sodium dodecylbenzene sulphonate the washing part is the negative chain. The bromide of a quaternary ammonium ion is the cationic one.",
        },
        {
          title: "Saccharin's ring",
          body: "Of the four sweeteners only saccharin has a benzene ring joined to a five-membered ring. One group in that ring is \\(\\mathrm{SO_2}\\); the printed figure shows two CO groups.",
        },
      ],
    },
  ],
};
