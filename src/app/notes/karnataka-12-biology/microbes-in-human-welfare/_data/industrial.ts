import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MW_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Industrial Products",
  title: "Microbes in Industrial Products",
  oneLineDefinition:
    "Grown in huge fermentors, microbes make alcoholic drinks, antibiotics such as penicillin, organic acids, enzymes, and medicines like streptokinase, cyclosporin A and statins.",
  whyItMatters:
    "7 questions, the most of any page in this chapter: one in 2024, one in 2025 and five in 2026. The board asked citric acid and the clot buster as MCQs, a match-the-list of microbes and products, the meaning of antibiotic and the first one found, and the three bioactive molecules in both directions (molecule from microbe, and microbe from molecule).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmw-acids",
      name: "Fermentors, drinks, acids and enzymes",
      intuition:
        "Industry uses the same trick as the kitchen, only in tanks the size of a room. Learn each product with its maker and whether that maker is a fungus, a bacterium or a yeast: the MCQs are built from exactly these pairs.",
      definition:
        "- Making a product on an industrial scale needs microbes grown in very large vessels called **fermentors**.\n" +
        "- **Brewer's yeast** is **Saccharomyces cerevisiae**, the same yeast as in bread. It ferments **malted cereals and fruit juices** into **ethanol**.\n" +
        "- The raw material and the processing decide the drink: **wine and beer** are made **without distillation**, while **whisky, brandy and rum** come from **distilling** the fermented broth.\n" +
        "- Organic acids: **Aspergillus niger** (a **fungus**) gives **citric acid**; **Acetobacter aceti** (a bacterium) gives **acetic acid**; **Clostridium butylicum** (a bacterium) gives **butyric acid**; **Lactobacillus** (a bacterium) gives **lactic acid**.\n" +
        "- **Saccharomyces cerevisiae** is also used to make **ethanol** commercially.\n" +
        "- Enzymes: **lipases** in detergents remove **oily stains** from laundry; **pectinases and proteases** make bottled fruit juice **clearer** than home-made juice.",
      table: {
        columns: ["Product", "Microbe", "Fungus, bacterium or yeast"],
        rows: [
          {
            cells: ["Citric acid", "Aspergillus niger", "Fungus"],
            pyqExampleId: "1beb31bc-973e-4952-a00f-4848de383fd8",
            noteAmber: "Board 2024 asked this as an MCQ.",
          },
          { cells: ["Acetic acid", "Acetobacter aceti", "Bacterium"] },
          { cells: ["Butyric acid", "Clostridium butylicum", "Bacterium"] },
          { cells: ["Lactic acid", "Lactobacillus", "Bacterium"] },
          { cells: ["Ethanol", "Saccharomyces cerevisiae", "Yeast"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pickle factory needs vinegar, whose sour taste is acetic acid. Which microbe should it grow, and is that microbe a fungus or a bacterium?",
        steps: [
          "NCERT names Acetobacter aceti as the producer of acetic acid.",
          "Acetobacter aceti is a bacterium. Of NCERT's four acid makers, only Aspergillus niger (citric acid) is a fungus.",
        ],
        answer: "Acetobacter aceti, a bacterium",
      },
      practiceSet: [
        { prompt: "What are the very large vessels used to grow microbes in industry called?", answer: "Fermentors" },
        { prompt: "Is beer made with or without distillation of the fermented broth?", answer: "Without distillation" },
        { prompt: "Which enzyme in a washing powder removes oily stains?", answer: "Lipase" },
        { prompt: "Which bacterium is grown commercially to make lactic acid?", answer: "Lactobacillus" },
      ],
      pyqExampleId: "74dc1f95-b824-4ebc-b158-fd1077a4c67b",
      traps: [
        {
          title: "Aspergillus is the only fungus in the list",
          body: "Aspergillus niger, the citric acid maker, is a fungus. Acetobacter aceti, Clostridium butylicum and Lactobacillus are all bacteria.",
        },
        {
          title: "Penicillium makes no acid",
          body: "Penicillium notatum appears as a distractor in acid MCQs. It is the mould behind penicillin, an antibiotic.",
        },
        {
          title: "Distilled or not",
          body: "Whisky, brandy and rum are distilled. Wine and beer are not: an option that pairs beer with distillation is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmw-antibiotics",
      name: "Antibiotics and the story of penicillin",
      intuition:
        "The word sounds harsh, but the harm is aimed only at the germ. The first one was found because a scientist looked closely at a plate he had not washed.",
      definition:
        "- **Antibiotics** are chemical substances made by some microbes that **kill or slow the growth of other, disease-causing microbes**.\n" +
        "- **Anti** (Greek) means against and **bio** means life. So an antibiotic is **against life** for the disease-causing organism, but **pro life** for human beings.\n" +
        "- **Penicillin** was the **first antibiotic** discovered, and it was a **chance discovery**.\n" +
        "- **Alexander Fleming**, working on **Staphylococci**, saw a **mould** in an unwashed culture plate, and no Staphylococci grew around it. A chemical from the mould was the cause; he named it penicillin after the mould **Penicillium notatum**.\n" +
        "- **Ernest Chain and Howard Florey** later established its full power as an antibiotic. It was used widely on soldiers wounded in **World War II**, and the three shared the **Nobel Prize in 1945**.\n" +
        "- Antibiotics have made deadly diseases such as **plague, whooping cough, diphtheria and leprosy** treatable.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["Definition", "Chemicals made by microbes that kill or retard other, disease-causing microbes"],
            pyqExampleId: "36ac9713-687f-4208-91a3-7a0409def876",
            noteAmber: "Board 2026 (Exam 2) asked the definition and the first antibiotic found.",
          },
          { cells: ["First antibiotic", "Penicillin, from the mould Penicillium notatum"] },
          { cells: ["Discovered by", "Alexander Fleming, by chance"] },
          { cells: ["Full potential shown by", "Ernest Chain and Howard Florey"] },
          { cells: ["Nobel Prize", "1945, to Fleming, Chain and Florey"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fleming found penicillin, yet three people shared the 1945 Nobel Prize for it. Who were the other two, and what did they add?",
        steps: [
          "Fleming saw that a chemical from the mould Penicillium notatum stopped Staphylococci from growing.",
          "Ernest Chain and Howard Florey later established its full potential as an effective antibiotic.",
        ],
        answer: "Ernest Chain and Howard Florey, who showed its full potential as an effective antibiotic",
      },
      practiceSet: [
        { prompt: "Which bacteria was Fleming working on when he saw the mould?", answer: "Staphylococci" },
        { prompt: "In which war was penicillin used widely to treat wounded soldiers?", answer: "World War II" },
        { prompt: "Give two diseases that antibiotics have made treatable.", answer: "Any two of plague, whooping cough, diphtheria and leprosy" },
      ],
      pyqExampleId: "8c36acda-6f72-4485-b70e-119184ef4d3d",
      traps: [
        {
          title: "Say whom each side applies to",
          body: "In the 'against life and pro life' answer, name both sides: against life for the pathogen, pro life for the human patient. An answer with only one side is incomplete.",
        },
        {
          title: "Fleming discovered, Chain and Florey proved",
          body: "Fleming found penicillin by chance. Its full potential as an antibiotic was established later by Chain and Florey.",
        },
        {
          title: "Mould, not bacterium",
          body: "Penicillium notatum is a mould (a fungus). The Staphylococci on Fleming's plate were the bacteria it stopped.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmw-bioactive",
      name: "Streptokinase, cyclosporin A and statins",
      intuition:
        "Three medicines, each with one microbe and one job. Learn them as triples, because the board asks them from either end: give the molecule, or give the microbe.",
      definition:
        "- **Streptokinase** is made by the bacterium **Streptococcus** and **modified by genetic engineering**. It is a **clot buster**: it removes clots from the blood vessels of patients who have had a **myocardial infarction**, which leads to a heart attack.\n" +
        "- **Cyclosporin A** comes from the fungus **Trichoderma polysporum**. It is an **immunosuppressive agent** given to **organ-transplant** patients.\n" +
        "- **Statins** come from **Monascus purpureus**, which NCERT calls a yeast. They **lower blood cholesterol** by **competitively inhibiting** the enzyme that makes cholesterol.",
      table: {
        columns: ["Molecule", "Microbe", "Use"],
        rows: [
          {
            cells: ["Streptokinase", "Streptococcus (bacterium)", "Clot buster after myocardial infarction"],
            pyqExampleId: "cf5b33c0-2495-4a73-8c5a-d9207170c461",
            noteAmber: "Board 2025 asked the clot buster as an MCQ.",
          },
          {
            cells: ["Cyclosporin A", "Trichoderma polysporum (fungus)", "Immunosuppressant for organ-transplant patients"],
            pyqExampleId: "be31617d-d6ca-400f-98e8-28c4174f457d",
            noteAmber: "Board 2026 (Exam 2) gave the three molecules and asked for their microbes.",
          },
          { cells: ["Statins", "Monascus purpureus (yeast)", "Lower blood cholesterol"] },
        ],
      },
      selfCheckExample: {
        prompt: "A kidney has just been transplanted into a patient. Which microbial molecule stops the body from rejecting it, and how does it help?",
        steps: [
          "The body's immune system attacks the new organ as foreign, so the response must be held back.",
          "Cyclosporin A is NCERT's immunosuppressive agent for organ-transplant patients.",
        ],
        answer: "Cyclosporin A, which suppresses the immune response so the new kidney is not rejected",
      },
      practiceSet: [
        { prompt: "How do statins bring blood cholesterol down?", answer: "By competitively inhibiting the enzyme responsible for making cholesterol" },
        { prompt: "What was done to streptokinase before its use as a clot buster?", answer: "It was modified by genetic engineering" },
        { prompt: "Which condition, leading to a heart attack, is streptokinase given for?", answer: "Myocardial infarction (clots in the blood vessels of the heart)" },
      ],
      pyqExampleId: "7b44d00b-7d30-48df-b3bc-2052697a2473",
      traps: [
        {
          title: "Clot buster is not a juice enzyme",
          body: "In the clot buster MCQ, lipase, pectinase and protease are the distractors: they are used for detergents and fruit juice. Streptokinase is the clot buster.",
        },
        {
          title: "Two Trichoderma roles",
          body: "Trichoderma polysporum gives cyclosporin A. Other Trichoderma species are biocontrol agents against plant pathogens. Read which one the question asks.",
        },
        {
          title: "Streptococcus, not Streptomyces",
          body: "Streptokinase is named after Streptococcus, a bacterium. A similar-looking name in the options is a distractor.",
        },
        {
          title: "Write the full name",
          body: "A 3-mark naming answer wants genus and species: Trichoderma polysporum, Monascus purpureus. 'Trichoderma' alone may lose the mark.",
        },
      ],
    },
  ],
};
