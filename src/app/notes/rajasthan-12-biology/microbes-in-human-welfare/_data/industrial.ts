import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MW_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Industrial Products",
  title: "Microbes in Industrial Products",
  oneLineDefinition:
    "Grown in huge fermentors, microbes make antibiotics such as penicillin, organic acids, enzymes like pectinase and lipase, and medicines such as streptokinase, cyclosporin A and statins.",
  whyItMatters:
    "5 Rajasthan Board questions. The 2023 paper asked the name of brewer's yeast with one use. The 2025 paper asked four: define an antibiotic and name the one from Penicillium notatum, name the fungus that makes cyclosporin A, fill the blank on what statins lower, and pick the enzymes that clear bottled fruit juice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmw-beverages",
      name: "Fermented beverages and brewer's yeast",
      intuition:
        "The yeast that raises bread dough also turns sugar into alcohol. Give it malted grain or fruit juice in a large vat and you get beer or wine; distil the fermented liquid and you get whisky or rum.",
      definition:
        "- Microbes, especially **yeast**, have been used since ancient times to make beverages such as **wine, beer, whisky, brandy and rum**.\n" +
        "- The yeast is **Saccharomyces cerevisiae**, the same species used for making bread. In this use it is commonly called **brewer's yeast**.\n" +
        "- Brewer's yeast **ferments malted cereals and fruit juices** to produce **ethanol**.\n" +
        "- The drink depends on the raw material and on the processing: **wine and beer are made without distillation**, while **whisky, brandy and rum are made by distilling** the fermented broth.",
      table: {
        columns: ["Drink", "Made by distillation?"],
        rows: [
          { cells: ["Wine", "No"] },
          { cells: ["Beer", "No"] },
          { cells: ["Whisky", "Yes"] },
          { cells: ["Brandy", "Yes"] },
          { cells: ["Rum", "Yes"] },
        ],
      },
      practiceSet: [
        { prompt: "Which yeast is commonly called brewer's yeast?", answer: "Saccharomyces cerevisiae" },
        { prompt: "Name two drinks made without distillation.", answer: "Wine and beer" },
        { prompt: "What does brewer's yeast produce when it ferments malted cereals?", answer: "Ethanol" },
      ],
      pyqExampleId: "57a40c35-7401-4e70-a589-af3d70db4341",
      traps: [
        {
          title: "One species, two names",
          body: "Baker's yeast and brewer's yeast are both Saccharomyces cerevisiae. The name changes with the use, not the species.",
        },
        {
          title: "Distilled or not",
          body: "Wine and beer are not distilled; whisky, brandy and rum are. A list that puts beer among the distilled drinks loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmw-antibiotics",
      name: "Antibiotics and the story of penicillin",
      intuition:
        "Some microbes make chemicals that stop other microbes. We borrow those chemicals as medicines, and the first one was found by accident on a plate that was never washed.",
      definition:
        "- On an industrial scale, microbes are grown in very large vessels called **fermentors**.\n" +
        "- **Antibiotics** are **chemical substances made by some microbes** that **kill or slow the growth of other, disease-causing microbes**.\n" +
        "- The word means 'against life' (anti = against, bio = life), but only for the germs; for human beings antibiotics are **'pro life'**.\n" +
        "- **Penicillin** was the **first antibiotic**, found **by chance**. **Alexander Fleming**, working on **Staphylococci** bacteria, saw that they could not grow around a **mould** on an unwashed culture plate. He named the chemical after the mould, **Penicillium notatum**.\n" +
        "- **Ernest Chain and Howard Florey** later showed its full power as a medicine. It treated American soldiers wounded in World War II, and the three shared the **Nobel Prize in 1945**.\n" +
        "- Antibiotics have made diseases such as **plague, whooping cough, diphtheria and leprosy** treatable.",
      table: {
        columns: ["Name", "Part in the penicillin story"],
        rows: [
          { cells: ["Penicillium notatum", "The mould that makes penicillin"] },
          { cells: ["Staphylococci", "The bacteria that failed to grow near the mould"] },
          { cells: ["Alexander Fleming", "Noticed the effect and named penicillin"] },
          { cells: ["Ernest Chain and Howard Florey", "Established it as an effective antibiotic"] },
        ],
      },
      selfCheckExample: {
        prompt: "Antibiotic literally means 'against life'. Why does NCERT call antibiotics 'pro life' for human beings?",
        steps: [
          "Anti means against and bio means life, but the 'life' here is the disease-causing microbe.",
          "By killing or slowing those microbes, antibiotics save the patient.",
        ],
        answer: "They act against the life of germs only; for the patient they protect life, so they are pro life",
      },
      practiceSet: [
        { prompt: "Which bacteria was Fleming working on when he found penicillin?", answer: "Staphylococci" },
        { prompt: "Who showed the full potential of penicillin as a medicine?", answer: "Ernest Chain and Howard Florey" },
        { prompt: "In which year did Fleming, Chain and Florey receive the Nobel Prize?", answer: "1945" },
        { prompt: "Name two diseases that antibiotics have made treatable.", answer: "Any two of plague, whooping cough, diphtheria and leprosy" },
      ],
      pyqExampleId: "2e085f21-9b37-4ac5-8290-a17427e7617c",
      traps: [
        {
          title: "Mould and medicine are different names",
          body: "Penicillium notatum is the mould; penicillin is the chemical it makes. Writing one for the other loses the mark.",
        },
        {
          title: "Finding it was not proving it",
          body: "Fleming found penicillin by chance. Chain and Florey are the ones who established it as an effective antibiotic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmw-enzymes",
      name: "Organic acids and enzymes",
      intuition:
        "Each acid has one microbe behind it, so learn them as pairs. Enzymes are sorted by the job: lipase for grease, pectinase and protease for cloudy juice.",
      definition:
        "- Microbes are used to make **organic acids, alcohols and enzymes** for industry.\n" +
        "- **Citric acid** from **Aspergillus niger**, a **fungus**.\n" +
        "- **Acetic acid** from **Acetobacter aceti**, a **bacterium**.\n" +
        "- **Butyric acid** from **Clostridium butylicum**, a **bacterium**.\n" +
        "- **Lactic acid** from **Lactobacillus**, a **bacterium**.\n" +
        "- **Ethanol** on a commercial scale from the yeast **Saccharomyces cerevisiae**.\n" +
        "- **Lipases** go into **detergents** and help remove **oily stains** from clothes.\n" +
        "- Bottled fruit juice is **clearer** than juice made at home because it is clarified with **pectinases and proteases**.",
      table: {
        columns: ["Product", "Microbe", "Type of microbe"],
        rows: [
          { cells: ["Citric acid", "Aspergillus niger", "Fungus"] },
          { cells: ["Acetic acid", "Acetobacter aceti", "Bacterium"] },
          { cells: ["Butyric acid", "Clostridium butylicum", "Bacterium"] },
          { cells: ["Lactic acid", "Lactobacillus", "Bacterium"] },
          { cells: ["Ethanol", "Saccharomyces cerevisiae", "Yeast"] },
        ],
      },
      selfCheckExample: {
        prompt: "A factory wants to make vinegar, which is acetic acid, by fermentation. Which microbe should it use, and is that microbe a bacterium or a fungus?",
        steps: [
          "NCERT pairs acetic acid with Acetobacter aceti.",
          "Acetobacter aceti is a bacterium; the only fungus among the acid makers is Aspergillus niger.",
        ],
        answer: "Acetobacter aceti, a bacterium",
      },
      practiceSet: [
        { prompt: "Which enzyme in a detergent removes oily stains?", answer: "Lipase" },
        { prompt: "Which acid is made by Clostridium butylicum?", answer: "Butyric acid" },
        { prompt: "Name the fungus that makes citric acid.", answer: "Aspergillus niger" },
      ],
      pyqExampleId: "f80f95af-0d55-46bd-a9b4-6104d3ef2e8a",
      traps: [
        {
          title: "Lipase is for laundry",
          body: "Lipases remove oily stains in detergents. Juice is cleared by a different pair, pectinases and proteases.",
        },
        {
          title: "Only one acid maker is a fungus",
          body: "Aspergillus niger (citric acid) is a fungus. Acetobacter, Clostridium and Lactobacillus are bacteria.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmw-bioactive",
      name: "Medicines from microbes: streptokinase, cyclosporin A and statins",
      intuition:
        "Three medicines, three different microbes, three different jobs in the body. Learn each as a row: molecule, microbe, use.",
      definition:
        "- **Streptokinase** is made by the bacterium **Streptococcus** and **modified by genetic engineering**. It is a **'clot buster'** that removes clots from the blood vessels of patients who had a **myocardial infarction** leading to a heart attack.\n" +
        "- **Cyclosporin A** is an **immunosuppressive agent** given to **organ-transplant patients**. It is made by the fungus **Trichoderma polysporum**.\n" +
        "- **Statins** are made by the yeast **Monascus purpureus** and are sold as **blood-cholesterol lowering agents**. They **competitively inhibit the enzyme** that makes cholesterol.",
      table: {
        columns: ["Molecule", "Made by", "Use"],
        rows: [
          { cells: ["Streptokinase", "Streptococcus (bacterium)", "Clot buster after myocardial infarction"] },
          { cells: ["Cyclosporin A", "Trichoderma polysporum (fungus)", "Suppresses immunity in transplant patients"] },
          { cells: ["Statins", "Monascus purpureus (yeast)", "Lowers blood cholesterol"] },
        ],
      },
      selfCheckExample: {
        prompt: "A man whose blood cholesterol is high is prescribed a statin. Name the microbe that makes statins and say how the drug lowers cholesterol.",
        steps: [
          "Statins come from the yeast Monascus purpureus.",
          "They competitively inhibit the enzyme responsible for making cholesterol, so less cholesterol is made.",
        ],
        answer: "Monascus purpureus, a yeast; statins competitively inhibit the enzyme that synthesises cholesterol",
      },
      practiceSet: [
        { prompt: "Which bacterium produces streptokinase?", answer: "Streptococcus" },
        { prompt: "Why is cyclosporin A given after an organ transplant?", answer: "It suppresses the immune system so the new organ is not rejected" },
        { prompt: "What is streptokinase used for?", answer: "As a clot buster, to remove clots from blood vessels after a myocardial infarction" },
      ],
      pyqExampleId: "30fbace6-2a9c-403b-9f46-4a49a9e3c51e",
      traps: [
        {
          title: "Streptococcus, not Streptomyces",
          body: "Streptokinase comes from the bacterium Streptococcus. A look-alike name in the options is a distractor.",
        },
        {
          title: "Which Trichoderma?",
          body: "Trichoderma polysporum makes cyclosporin A. Other Trichoderma species are biocontrol fungi of plant diseases. Read whether the question asks about a medicine or a plant disease.",
        },
        {
          title: "Monascus is a yeast",
          body: "NCERT calls Monascus purpureus a yeast. Do not call it a bacterium or a mould in a one-line answer.",
        },
      ],
    },
  ],
};
