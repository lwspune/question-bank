import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MW_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Industrial Products",
  title: "Microbes in Industrial Products",
  oneLineDefinition:
    "Microbes grown in huge fermentors make beverages, antibiotics such as penicillin, organic acids and enzymes, and three medicines: streptokinase, cyclosporin A and statins.",
  whyItMatters:
    "7 questions on this page, the most in the chapter, in every paper from 2024 to 2026. Statins as the cholesterol-lowering agent came in all three years. The rest: which bacteria Fleming was working on (2024), the wrong microbe and product pair (2026), and two short answers of 2 marks on cyclosporin A (2024) and the clot buster with its source (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmw-fleming",
      name: "Fermentors, beverages and penicillin",
      intuition:
        "Fleming's discovery began with an untidy bench. A culture plate left unwashed grew a mould, and the bacteria close to the mould did not grow. Asking why gave the world its first antibiotic.",
      definition:
        "- Microbes are grown on an industrial scale in very large vessels called **fermentors**.\n" +
        "- **Saccharomyces cerevisiae**, here called **brewer's yeast**, ferments malted cereals and fruit juices to **ethanol**. **Wine and beer** are made without distillation; **whisky, brandy and rum** are made by distilling the fermented broth.\n" +
        "- **Antibiotics** are chemicals made by some microbes that **kill or retard the growth** of disease-causing microbes.\n" +
        "- **Penicillin** was the **first antibiotic**, and it was found **by chance**. **Alexander Fleming** was working on **Staphylococci** bacteria when a mould grew on one unwashed culture plate, and the Staphylococci could not grow around it. The chemical from the mould was named penicillin after the mould, **Penicillium notatum**.\n" +
        "- **Ernest Chain and Howard Florey** later showed its full value as an antibiotic, and it treated American soldiers wounded in **World War II**. The three shared the **Nobel Prize in 1945**.\n" +
        "- Antibiotics made killers such as **plague, whooping cough, diphtheria and leprosy** treatable.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          { cells: ["First antibiotic", "Penicillin"] },
          { cells: ["Mould that makes it", "Penicillium notatum"] },
          { cells: ["Bacteria Fleming was studying", "Staphylococci"] },
          { cells: ["Who proved its full value", "Ernest Chain and Howard Florey"] },
          { cells: ["Nobel Prize", "1945, shared by Fleming, Chain and Florey"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "One factory ferments grape juice with yeast and bottles it as it is; another distils its fermented barley broth. Name a drink each could be making.",
        steps: [
          "Drinks made without distillation are wine and beer; grape juice gives wine.",
          "Distilling the fermented broth gives whisky, brandy or rum; barley broth gives whisky.",
        ],
        answer: "The first makes wine (no distillation); the second makes whisky (distilled)",
      },
      practiceSet: [
        { prompt: "Name the mould after which penicillin is named.", answer: "Penicillium notatum" },
        {
          prompt: "Which two scientists established the full potential of penicillin as an antibiotic?",
          answer: "Ernest Chain and Howard Florey",
        },
        { prompt: "What are the large vessels used to grow microbes in industry called?", answer: "Fermentors" },
      ],
      pyqExampleId: "7dc480ce-074f-483b-ade8-46a8d5dd95d2",
      traps: [
        {
          title: "Staphylococcus, not Streptococcus",
          body: "Fleming's plates carried Staphylococci. Streptococcus is the source of streptokinase, and the two names are easy to swap in a hurry.",
        },
        {
          title: "Fleming found it, Chain and Florey proved it",
          body: "Fleming discovered penicillin; Ernest Chain and Howard Florey later established it as an effective antibiotic. All three shared the Nobel Prize.",
        },
        {
          title: "Not every drink is distilled",
          body: "Wine and beer are made without distillation. Only whisky, brandy and rum come from distilling the fermented broth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmw-acidmakers",
      name: "Acids, ethanol and enzymes from microbes",
      intuition:
        "Pair each product with its maker, and say what kind of microbe the maker is. Board options swap exactly that: a bacterium called a fungus, or a fungus called a bacterium.",
      definition:
        "- Microbes are used to make **organic acids, alcohols and enzymes** on a commercial scale.\n" +
        "- **Citric acid**: **Aspergillus niger**, a **fungus**.\n" +
        "- **Acetic acid**: **Acetobacter aceti**, a **bacterium**.\n" +
        "- **Butyric acid**: **Clostridium butylicum**, a **bacterium**.\n" +
        "- **Lactic acid**: **Lactobacillus**, a **bacterium**.\n" +
        "- **Ethanol**: the yeast **Saccharomyces cerevisiae**.\n" +
        "- **Lipases** are added to detergents to lift **oily stains** from laundry. **Pectinases and proteases** make bottled fruit juice **clear**, which is why it looks cleaner than juice pressed at home.",
      table: {
        columns: ["Product", "Made by", "Kind of microbe"],
        rows: [
          { cells: ["Citric acid", "Aspergillus niger", "Fungus"] },
          { cells: ["Acetic acid", "Acetobacter aceti", "Bacterium"] },
          { cells: ["Butyric acid", "Clostridium butylicum", "Bacterium"] },
          { cells: ["Lactic acid", "Lactobacillus", "Bacterium"] },
          { cells: ["Ethanol", "Saccharomyces cerevisiae", "Yeast"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A shop sells clear bottled apple juice, while the juice pressed at home is cloudy. Which microbial enzymes explain the difference?",
        steps: ["Bottled juices are clarified with enzymes made by microbes: pectinases and proteases."],
        answer: "Pectinases and proteases",
      },
      practiceSet: [
        { prompt: "Which fungus is used to make citric acid?", answer: "Aspergillus niger" },
        { prompt: "Name the bacterium that produces acetic acid.", answer: "Acetobacter aceti" },
        { prompt: "Why are lipases added to washing powders?", answer: "They remove oily stains from laundry" },
      ],
      pyqExampleId: "c7732889-0e1f-4f5b-ad06-f35f3c0364f2",
      traps: [
        {
          title: "Only citric acid comes from a fungus",
          body: "Of the four acids in the book, only citric acid (Aspergillus niger) is made by a fungus. The makers of acetic, butyric and lactic acid are all bacteria.",
        },
        {
          title: "Clostridium is a bacterium",
          body: "Clostridium butylicum gives butyric acid. Any pair that calls the butyric acid maker a fungus is the wrong pair.",
        },
        {
          title: "Lipases for stains, pectinases for juice",
          body: "Lipases act on oily stains in detergents. Juice is cleared by pectinases and proteases, not by lipases.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmw-statins",
      name: "Statins from Monascus",
      intuition:
        "The body makes cholesterol with the help of an enzyme. A statin competes for that enzyme's active site, the way a wrong key jammed in a lock stops the right one, so less cholesterol is made.",
      definition:
        "- **Statins** are made by the yeast **Monascus purpureus**.\n" +
        "- They are sold as **blood-cholesterol lowering agents**.\n" +
        "- They act by **competitively inhibiting** the enzyme responsible for the **synthesis of cholesterol**: the statin competes with the enzyme's substrate, so less cholesterol is made.\n" +
        "- This is the competitive inhibition of Class 11, where malonate blocks succinic dehydrogenase because it looks like succinate.",
      table: {
        columns: ["What the paper asks", "Answer"],
        rows: [
          { cells: ["Source of statins", "The yeast Monascus purpureus"] },
          { cells: ["Use", "Lowering blood cholesterol"] },
          { cells: ["How it acts", "Competitively inhibits the enzyme that makes cholesterol"] },
          {
            cells: ["Wrong options set beside it", "Streptokinase (clot buster), cyclosporin A (immunosuppressant), lipase (detergent enzyme)"],
            noteAmber: "Board 2024, 2025 and 2026 each asked for the cholesterol-lowering agent; the answer was statin every time.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a statin called a competitive inhibitor of cholesterol synthesis?",
        steps: [
          "Cholesterol is made by an enzyme acting on its substrate.",
          "The statin competes with that substrate for the enzyme, so the enzyme makes less cholesterol.",
        ],
        answer: "It competes with the substrate for the cholesterol-making enzyme, so less cholesterol is synthesised",
      },
      practiceSet: [
        { prompt: "Which yeast produces statins?", answer: "Monascus purpureus" },
        { prompt: "Is Monascus purpureus a bacterium, a yeast or a mould?", answer: "A yeast" },
      ],
      pyqExampleId: "655088f2-4681-476d-80c0-1ece199fecb9",
      traps: [
        {
          title: "Statin lowers, streptokinase dissolves",
          body: "The options beside statin are other microbial products. Streptokinase breaks clots and cyclosporin A suppresses immunity; only statin lowers cholesterol.",
        },
        {
          title: "Statins stop cholesterol being made",
          body: "A statin blocks the enzyme that makes cholesterol. Writing that it breaks down cholesterol already in the blood is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmw-clotbuster",
      name: "Streptokinase and cyclosporin A",
      intuition:
        "One drug clears a blocked artery after a heart attack; the other calms the immune system so a new kidney is not attacked. The first comes from a bacterium, the second from a fungus.",
      definition:
        "- **Streptokinase** is made by the bacterium **Streptococcus** and **modified by genetic engineering**.\n" +
        "- It is used as a **'clot buster'**: it removes **clots from blood vessels** in patients who have had a **myocardial infarction** leading to a heart attack.\n" +
        "- **Cyclosporin A** is made by the fungus **Trichoderma polysporum**.\n" +
        "- It is an **immunosuppressive agent**: it damps the immune response, so **organ-transplant** patients do not reject the new organ.\n" +
        "- A 2-mark answer names the molecule, its **source microbe** and its **use**, one line each.",
      table: {
        columns: ["Molecule", "Source", "Use"],
        rows: [
          {
            cells: ["Streptokinase", "Bacterium Streptococcus, modified by genetic engineering", "Clot buster after myocardial infarction"],
          },
          {
            cells: ["Cyclosporin A", "Fungus Trichoderma polysporum", "Immunosuppressive agent for organ-transplant patients"],
            noteAmber: "Board 2024 asked what cyclosporin A is and what it is used for, as a 2-mark short answer.",
            pyqExampleId: "218d07ef-4a33-4dc7-ad22-b50efa291853",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A patient has just received a donated kidney. Which microbial drug would stop the body rejecting it, and which microbe makes that drug?",
        steps: [
          "Rejection is an immune response, so the patient needs an immunosuppressive agent.",
          "Cyclosporin A is that agent, and it is produced by the fungus Trichoderma polysporum.",
        ],
        answer: "Cyclosporin A, made by the fungus Trichoderma polysporum",
      },
      practiceSet: [
        {
          prompt: "After which heart condition is streptokinase given?",
          answer: "Myocardial infarction (heart attack), to remove clots from the blood vessels",
        },
        {
          prompt: "What has been done to the streptokinase made by Streptococcus before it is used as a medicine?",
          answer: "It has been modified by genetic engineering",
        },
      ],
      pyqExampleId: "c8e04b46-9619-4506-9b76-6ddf275d0f90",
      traps: [
        {
          title: "Streptococcus, not Streptomyces",
          body: "The source of streptokinase is the bacterium Streptococcus. A look-alike name in the options is a distractor.",
        },
        {
          title: "Which Trichoderma?",
          body: "Cyclosporin A comes from Trichoderma polysporum. Other Trichoderma species are free-living biocontrol fungi of root ecosystems, a different topic.",
        },
        {
          title: "Both halves earn marks",
          body: "When a question asks what the molecule is and what its source is, each half carries a mark. Naming streptokinase without Streptococcus loses one.",
        },
      ],
    },
  ],
};
