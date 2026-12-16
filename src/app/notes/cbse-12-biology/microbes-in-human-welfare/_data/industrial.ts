import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MW_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Industrial Products",
  title: "Microbes in Industrial Products",
  oneLineDefinition:
    "Grown in large fermentors, microbes give us alcoholic beverages, antibiotics such as penicillin, organic acids, enzymes and bioactive molecules like cyclosporin A, statins and streptokinase.",
  whyItMatters:
    "35 questions, 30 of them from board papers: three in 2022, three in 2023, six in 2024, thirteen in 2025 and five in 2026. It is the heaviest page of the chapter: nearly every paper asks you to match a product with the microbe that makes it, or to tell the story of penicillin.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmw-beverages",
      name: "Fermented beverages",
      intuition:
        "One yeast does two jobs: the same Saccharomyces cerevisiae that leavens bread ferments cereals and fruit juices into ethanol. Distil the broth or not, and you get different drinks.",
      definition:
        "- Industrial production needs microbes grown in very large vessels called **fermentors**.\n" +
        "- Yeasts have been used since time immemorial for **wine, beer, whisky, brandy and rum**.\n" +
        "- The same yeast used for bread, **Saccharomyces cerevisiae**, here called **brewer's yeast**, ferments **malted cereals and fruit juices** to produce **ethanol**.\n" +
        "- The raw material and the processing decide the drink: **wine and beer** are made **without distillation**; **whisky, brandy and rum** are made by **distillation** of the fermented broth.\n" +
        "- Yeast is also used for the **commercial production of ethanol**.",
      table: {
        columns: ["Drink", "Distilled?"],
        rows: [
          {
            cells: ["Wine, beer", "No"],
            pyqExampleId: "7a8cfc18-47a3-434e-a24d-37bdcd54a347",
            noteAmber: "Board 2025: a drink made with and one without distillation.",
          },
          { cells: ["Whisky, brandy, rum", "Yes, the fermented broth is distilled"] },
        ],
      },
      selfCheckExample: {
        prompt: "Grape juice left with yeast becomes less sweet and turns into a drink. Explain what the yeast did, and name a drink made this way without distillation.",
        steps: [
          "Brewer's yeast ferments the sugars of fruit juice into ethanol, so the sugar content falls.",
          "Wine and beer are produced without distillation.",
        ],
        answer: "Yeast fermented the sugar into ethanol; wine is made this way without distillation",
      },
      practiceSet: [
        { prompt: "What are the large vessels for industrial microbial growth called?", answer: "Fermentors" },
        { prompt: "Name two drinks produced by distillation.", answer: "Any two of whisky, brandy and rum" },
      ],
      pyqExampleId: "6014ab1d-e801-4b39-b9fc-08dc3ba0c222",
      traps: [
        {
          title: "Brewer's yeast is baker's yeast",
          body: "Both names refer to Saccharomyces cerevisiae. NCERT uses one yeast for bread and for beverages.",
        },
        {
          title: "Wine and beer are not distilled",
          body: "Only whisky, brandy and rum come from distilling the fermented broth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-antibiotics",
      name: "Antibiotics and penicillin",
      intuition:
        "An antibiotic is 'against life' only for the germ; for us it is pro-life. Penicillin was found by chance on a dirty culture plate.",
      definition:
        "- **Antibiotics** are chemical substances produced by some microbes that can **kill or retard the growth of other (disease-causing) microbes**. 'Anti' means against and 'bio' means life.\n" +
        "- **Penicillin** was the **first antibiotic** discovered, by **chance**. **Alexander Fleming**, while working on **Staphylococci** bacteria, saw a **mould** growing in one of his unwashed culture plates, around which Staphylococci could not grow. He found a chemical made by the mould and named it Penicillin after the mould **Penicillium notatum**.\n" +
        "- Its **full potential** as an effective antibiotic was established much later by **Ernest Chain and Howard Florey**. It was used extensively to treat American soldiers wounded in **World War II**.\n" +
        "- **Fleming, Chain and Florey** shared the **Nobel Prize in 1945**.\n" +
        "- Antibiotics have greatly improved the treatment of deadly diseases such as **plague, whooping cough, diphtheria and leprosy**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Anti", "Against"] },
          { cells: ["Bio", "Life"] },
          {
            cells: ["Antibiotic", "A microbial chemical that kills or retards other microbes"],
            pyqExampleId: "ae3c186e-5f8c-4b65-8d46-f14ada026f7d",
            noteAmber: "NCERT exercise: how microbes help control bacterial diseases.",
          },
          { cells: ["Diseases now treatable", "Plague, whooping cough, diphtheria, leprosy"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the discovery of penicillin called accidental?",
        steps: [
          "Fleming was not looking for an antibiotic; a mould happened to grow on an unwashed culture plate.",
          "He noticed that Staphylococci could not grow around it, and traced this to a chemical from the mould.",
        ],
        answer: "A mould happened to grow on an unwashed plate and stopped the Staphylococci around it; Fleming noticed it by chance",
      },
      practiceSet: [
        { prompt: "Name the mould from which penicillin is named.", answer: "Penicillium notatum" },
        { prompt: "Who received the Nobel Prize for penicillin in 1945?", answer: "Fleming, Chain and Florey" },
        { prompt: "Name two diseases that antibiotics have helped treat.", answer: "Any two of plague, whooping cough, diphtheria and leprosy" },
      ],
      pyqExampleId: "2d915905-7d38-4479-bd57-3d30b448383e",
      traps: [
        {
          title: "Chain and Florey proved its worth",
          body: "Fleming found penicillin; Ernest Chain and Howard Florey established its full potential as an antibiotic much later.",
        },
        {
          title: "He was working on Staphylococci",
          body: "Fleming was working on Staphylococci bacteria. Penicillium notatum is the mould, not what he was studying.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-acids",
      name: "Organic acids, alcohols and enzymes",
      intuition:
        "Learn the acid makers as pairs, each with whether it is a fungus or a bacterium, then the three enzyme uses.",
      definition:
        "- Microbes are used for commercial production of **organic acids, alcohols and enzymes**.\n" +
        "- **Aspergillus niger** (a **fungus**): **citric acid**.\n" +
        "- **Acetobacter aceti** (a **bacterium**): **acetic acid**.\n" +
        "- **Clostridium butylicum** (a **bacterium**): **butyric acid**.\n" +
        "- **Lactobacillus** (a **bacterium**): **lactic acid**.\n" +
        "- **Yeast (Saccharomyces cerevisiae)**: **ethanol**.\n" +
        "- **Lipases** are used in **detergents** to remove **oily stains** from laundry.\n" +
        "- Bottled fruit juices are clearer than home-made ones because they are **clarified with pectinases and proteases**.",
      table: {
        columns: ["Product", "Microbe", "Kind"],
        rows: [
          {
            cells: ["Citric acid", "Aspergillus niger", "Fungus"],
            pyqExampleId: "40542da7-b523-4017-9a9c-7f7ad0d5b5a8",
            noteAmber: "Board 2025: the microbe for citric acid.",
          },
          { cells: ["Acetic acid", "Acetobacter aceti", "Bacterium"] },
          {
            cells: ["Butyric acid", "Clostridium butylicum", "Bacterium"],
            pyqExampleId: "0c4361ac-504a-484f-bb39-cd363f48d1df",
            noteAmber: "Board 2025: the microbe for butyric acid.",
          },
          { cells: ["Lactic acid", "Lactobacillus", "Bacterium"] },
          { cells: ["Ethanol", "Saccharomyces cerevisiae", "Yeast"] },
        ],
      },
      selfCheckExample: {
        prompt: "A detergent label says it removes oil stains with an enzyme made by microbes. Which enzyme is it likely to be?",
        steps: [
          "Oily stains are fats; NCERT names lipases for detergent formulations.",
        ],
        answer: "Lipase",
      },
      practiceSet: [
        { prompt: "Which enzymes clarify bottled fruit juices?", answer: "Pectinases and proteases" },
        { prompt: "Is Aspergillus niger a bacterium or a fungus?", answer: "A fungus" },
        { prompt: "Which microbe produces acetic acid?", answer: "Acetobacter aceti" },
      ],
      pyqExampleId: "8c1ed7d0-082c-4e17-bb82-2319f5eabfda",
      traps: [
        {
          title: "Citric acid comes from a fungus",
          body: "Aspergillus niger, a fungus, makes citric acid. The other acid makers NCERT names are bacteria.",
        },
        {
          title: "Pectinases and proteases for juice",
          body: "Juice is clarified by pectinases and proteases. Lipases are for detergents.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-bioactive",
      name: "Bioactive molecules: streptokinase, cyclosporin A, statins",
      intuition:
        "Three medicines, three microbes, three uses: a clot buster from a bacterium, a transplant drug from a fungus, a cholesterol drug from a yeast.",
      definition:
        "- **Streptokinase** is produced by the bacterium **Streptococcus** and **modified by genetic engineering**. It is a **'clot buster'**, removing **clots from blood vessels** of patients who have had **myocardial infarction** leading to heart attack.\n" +
        "- **Cyclosporin A** is an **immunosuppressive agent** for **organ-transplant patients**, produced by the fungus **Trichoderma polysporum**.\n" +
        "- **Statins**, produced by the yeast **Monascus purpureus**, are commercialised as **blood-cholesterol lowering agents**. They act by **competitively inhibiting the enzyme** responsible for the synthesis of cholesterol.",
      table: {
        columns: ["Bioactive molecule", "Use"],
        rows: [
          {
            cells: ["Streptokinase", "Clot buster after myocardial infarction"],
            pyqExampleId: "d17100a9-6d5b-4a22-9378-a30616942038",
            noteAmber: "Board 2025: the microbe that makes streptokinase.",
          },
          {
            cells: ["Cyclosporin A", "Immunosuppressive agent for organ-transplant patients"],
            pyqExampleId: "8edf6f52-262b-4667-b0e3-3d48e4e9fb6d",
            noteAmber: "Board 2025: the source of cyclosporin A.",
          },
          { cells: ["Statins", "Lower blood cholesterol"] },
        ],
      },
      selfCheckExample: {
        prompt: "A heart patient with a clot in a coronary artery is given a microbial drug that dissolves it. Name the drug and the microbe that produces it.",
        steps: [
          "A clot buster used after myocardial infarction is streptokinase.",
          "Streptokinase is produced by the bacterium Streptococcus and modified by genetic engineering.",
        ],
        answer: "Streptokinase, from Streptococcus",
      },
      practiceSet: [
        { prompt: "How do statins lower cholesterol?", answer: "By competitively inhibiting the enzyme responsible for cholesterol synthesis" },
        { prompt: "Which fungus produces cyclosporin A?", answer: "Trichoderma polysporum" },
        { prompt: "Why is cyclosporin A given after a transplant?", answer: "It suppresses the immune response, so the organ is not rejected" },
      ],
      pyqExampleId: "63679aad-0695-4c19-87d5-c4b41a54312a",
      traps: [
        {
          title: "Monascus is a yeast",
          body: "Monascus purpureus, the source of statins, is a yeast. Trichoderma polysporum, the source of cyclosporin A, is a fungus of another kind.",
        },
        {
          title: "Trichoderma has two roles",
          body: "Trichoderma polysporum gives cyclosporin A; other Trichoderma species are biocontrol agents of plant pathogens. Read which one the question means.",
        },
        {
          title: "Streptococcus, not Streptomyces",
          body: "Streptokinase comes from Streptococcus. Options like Streptomyces or Streptobacilli are distractors.",
        },
      ],
    },
  ],
};
