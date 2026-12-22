import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MW_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Industrial Products",
  title: "Microbes in Industrial Products",
  oneLineDefinition:
    "Grown in large fermentors, microbes give beverages, antibiotics such as penicillin, organic acids, enzymes and medicines such as cyclosporin A, statins and streptokinase.",
  whyItMatters:
    "4 questions, three of them on the 2025 paper: the fungus that makes cyclosporin A (a blank), the first antibiotic's source (an MCQ), and a written answer naming the antibiotic fungus and its discoverer. The 2026 paper set a match the column pairing Swiss cheese, butyric acid and statin with their microbe or use.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmw-fleming",
      name: "Antibiotics and the discovery of penicillin",
      intuition:
        "A dirty dish led to one of medicine's biggest finds. A mould that landed by accident on a plate of bacteria cleared a ring around itself where the bacteria could not grow, and the chemical behind that clear ring became the first antibiotic.",
      definition:
        "- **Antibiotics** are substances made by certain microbes that **kill disease-causing microbes or slow their growth**. They rank among the great discoveries of the twentieth century.\n" +
        "- **Penicillin was the first antibiotic** to be discovered, and it was a **chance discovery**. **Alexander Fleming**, working on **Staphylococci** bacteria, saw a mould growing in an unwashed culture plate, around which Staphylococci could not grow. The mould made a chemical he named **penicillin**, after the mould **Penicillium notatum**.\n" +
        "- Its full potential as an effective antibiotic was established later by **Ernest Chain and Howard Florey**. It was used widely to treat soldiers wounded in **World War II**. **Fleming, Chain and Florey** shared the **Nobel Prize in 1945**.\n" +
        "- Thanks to antibiotics, killers such as **plague, whooping cough, diphtheria and leprosy** can now be treated far better.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["First antibiotic", "Penicillin"] },
          { cells: ["Fungus that makes it", "Penicillium notatum"] },
          { cells: ["Discovered by", "Alexander Fleming, while working on Staphylococci"] },
          { cells: ["Full potential shown by", "Ernest Chain and Howard Florey"] },
          { cells: ["Nobel Prize", "1945, shared by Fleming, Chain and Florey"] },
        ],
      },
      selfCheckExample: {
        prompt: "On a plate of bacteria a clear zone forms round a patch of mould. What does the clear zone tell you about the mould?",
        steps: [
          "The bacteria cannot grow in the zone around the mould.",
          "So the mould releases a chemical that kills or stops the growth of the bacteria: an antibiotic.",
        ],
        answer: "The mould is making an antibiotic, as Penicillium notatum does with penicillin",
      },
      practiceSet: [
        { prompt: "On which bacteria was Fleming working when he discovered penicillin?", answer: "Staphylococci" },
        { prompt: "Who established the full potential of penicillin as an antibiotic?", answer: "Ernest Chain and Howard Florey" },
        { prompt: "Name two diseases that antibiotics have made easier to treat.", answer: "Any two: plague, whooping cough, diphtheria, leprosy" },
      ],
      pyqExampleId: "70814af2-3fcc-4f39-9ac8-f806da223c65",
      traps: [
        {
          title: "Penicillium is a fungus",
          body: "In the MCQ on the first antibiotic's source, Streptococcus and Vibrio are bacteria. Penicillin comes from the mould Penicillium notatum.",
        },
        {
          title: "Fleming discovered, Chain and Florey developed",
          body: "Write Fleming as the discoverer. Chain and Florey showed its full use as a medicine; all three shared the 1945 Nobel Prize.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbmw-bioactive",
      name: "Beverages, acids, enzymes and bioactive molecules from microbes",
      intuition:
        "Each microbe is a tiny factory that turns out one product very well. Industry picks the right factory for each job: a fungus for citric acid, a bacterium for butyric acid, a yeast for alcohol or for a heart medicine.",
      definition:
        "- **Beverages**: **Saccharomyces cerevisiae** (brewer's yeast) ferments malted cereals and fruit juices to give **ethanol**. **Wine and beer** are made **without distillation**; **whisky, brandy and rum** by **distilling** the fermented broth.\n" +
        "- **Organic acids**: **Aspergillus niger** (fungus) gives **citric acid**; **Acetobacter aceti** (bacterium) **acetic acid**; **Clostridium butylicum** (bacterium) **butyric acid**; **Lactobacillus** (bacterium) **lactic acid**.\n" +
        "- **Enzymes**: **lipases** are used in **detergents** to remove oily stains; bottled fruit juices are made clearer with **pectinases and proteases**.\n" +
        "- **Streptokinase**, made by the bacterium **Streptococcus** and modified by genetic engineering, is a **clot buster** for removing clots from blood vessels of heart attack patients.\n" +
        "- **Cyclosporin A**, an **immunosuppressive agent** for **organ-transplant** patients, is produced by the fungus **Trichoderma polysporum**.\n" +
        "- **Statins**, produced by the yeast **Monascus purpureus**, bring down **blood cholesterol**: they are competitive inhibitors of the enzyme that builds cholesterol.",
      table: {
        columns: ["Product", "Microbe", "Use"],
        rows: [
          { cells: ["Citric acid", "Aspergillus niger (fungus)", "Organic acid for industry"] },
          { cells: ["Butyric acid", "Clostridium butylicum (bacterium)", "Organic acid"] },
          { cells: ["Streptokinase", "Streptococcus (bacterium)", "Clot buster after heart attack"] },
          { cells: ["Cyclosporin A", "Trichoderma polysporum (fungus)", "Immunosuppressant for transplant patients"] },
          { cells: ["Statins", "Monascus purpureus (yeast)", "Lower blood cholesterol"] },
        ],
      },
      selfCheckExample: {
        prompt: "One patient has high blood cholesterol and another has a blood clot after a heart attack. Name the microbial medicine each needs and the microbe that makes it.",
        steps: [
          "High blood cholesterol is lowered by statins, made by the yeast Monascus purpureus.",
          "A clot in a blood vessel is dissolved by a clot buster: streptokinase, from the bacterium Streptococcus.",
        ],
        answer: "Cholesterol: statins from Monascus purpureus; clot: streptokinase from Streptococcus",
      },
      practiceSet: [
        { prompt: "Which beverages are made without distillation?", answer: "Wine and beer" },
        { prompt: "Name the enzyme used in detergents to remove oily stains.", answer: "Lipase" },
        { prompt: "Which microbe produces citric acid?", answer: "Aspergillus niger, a fungus" },
      ],
      pyqExampleId: "4548574a-b070-40a7-8163-d5f346255103",
      traps: [
        {
          title: "Trichoderma polysporum, not Trichoderma alone",
          body: "Cyclosporin A comes from Trichoderma polysporum. Plain 'Trichoderma' is the biocontrol fungus; write the full species name in the blank.",
        },
        {
          title: "Statins come from a yeast",
          body: "Monascus purpureus is a yeast and statins lower blood cholesterol. Do not pair statins with Streptococcus, which gives streptokinase.",
        },
        {
          title: "Butyric acid is bacterial",
          body: "Butyric acid is made by the bacterium Clostridium butylicum; citric acid by the fungus Aspergillus niger. Swapping them is a common slip in a match the column.",
        },
      ],
    },
  ],
};
