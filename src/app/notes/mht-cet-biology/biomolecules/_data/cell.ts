import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BA_CELL_NOTE: SubtopicNote = {
  subtopicName: "Biomolecules in the Cell",
  title: "Biomolecules in the Cell",
  oneLineDefinition:
    "The elements a cell is built from, the four big groups of biomolecules, and the split between primary metabolites that keep a cell alive and secondary metabolites that people extract and use.",
  whyItMatters:
    "6 questions: one from a 2025 shift and five from the 2026 shifts. Glucosinolates of cabbage came up three times (22 April Shift I, 24 April Shift I and inside a match on 22 April Shift II). The rest asked which element is not a prime element, what plant chemicals extracted on a commercial scale are called, and a two-statement check on terpenes and phenolics.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbace-elements",
      name: "Prime elements and what each biomolecule is made of",
      intuition:
        "A cell is mostly water, plus a few kinds of large carbon compounds. Look at what each group is built from and a pattern appears: sugars and fats need only three elements, while proteins and nucleic acids add nitrogen, and nucleic acids add phosphorus too.",
      definition:
        "Elements:\n" +
        "- **Carbon, hydrogen and oxygen** are the **prime elements**. Every carbohydrate and every simple fat is built from these three alone.\n" +
        "- **Nitrogen** is common in living matter, in every protein and nucleic acid, but it is **not** one of the prime elements.\n" +
        "- **Water** is the most abundant chemical in a living cell.\n\n" +
        "The four groups of biomolecules:\n" +
        "- **Carbohydrates** and **lipids** (C, H, O).\n" +
        "- **Proteins** (C, H, O, N, and usually S).\n" +
        "- **Nucleic acids** (C, H, O, N and P).\n" +
        "- Small units such as sugars, amino acids and nucleotides join into large **polymers**: polysaccharides, proteins and nucleic acids.",
      table: {
        columns: ["Biomolecule", "Elements", "Building unit"],
        rows: [
          { cells: ["Carbohydrate", "C, H, O", "Monosaccharide (simple sugar)"] },
          { cells: ["Lipid", "C, H, O (phospholipids add P and N)", "Glycerol and fatty acids"] },
          { cells: ["Protein", "C, H, O, N (often S)", "Amino acid"] },
          { cells: ["Nucleic acid", "C, H, O, N, P", "Nucleotide"] },
        ],
      },
      pyqExampleId: "8f849ea8-37d3-4074-9e55-dffff2497599",
      selfCheckExample: {
        prompt: "A sample of a biomolecule gives phosphorus and nitrogen as well as carbon, hydrogen and oxygen. Is it more likely a starch or a nucleic acid?",
        steps: [
          "Starch is a carbohydrate, made only of carbon, hydrogen and oxygen.",
          "Every nucleotide carries a phosphate group and a nitrogen base, so a nucleic acid contains both phosphorus and nitrogen.",
        ],
        answer: "A nucleic acid.",
      },
      practiceSet: [
        { prompt: "Which two elements does a nucleic acid contain besides carbon, hydrogen and oxygen?", answer: "Nitrogen and phosphorus" },
        { prompt: "Which element is present in every protein but absent from glucose?", answer: "Nitrogen" },
        { prompt: "Which chemical makes up the largest share of a living cell?", answer: "Water" },
        { prompt: "What is the building unit of a nucleic acid?", answer: "The nucleotide" },
      ],
      traps: [
        {
          title: "Nitrogen is common but not prime",
          body: "Nitrogen is in every amino acid and every nitrogen base, so it feels essential. The prime elements are still only **carbon, hydrogen and oxygen**. In a \"NOT a prime element\" list, nitrogen is the pick.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbace-metabolites",
      name: "Primary and secondary metabolites",
      intuition:
        "Some chemicals a plant cannot live without: sugars, amino acids, fats, nucleotides. Others it makes for defence, colour or smell, and could survive without. People value that second group most, because it gives drugs, dyes, perfumes and flavours.",
      definition:
        "- **Primary metabolites** take part in the basic metabolism of every cell: sugars, amino acids, fatty acids, nucleotides.\n" +
        "- **Secondary metabolites** are not needed for basic metabolism. A wide variety of them is **extracted from plants on a commercial scale** for drugs, dyes, perfumes and flavours.\n\n" +
        "Three groups of secondary metabolites:\n" +
        "- **Terpenes:** made from **mevalonic acid**; composed mainly of **carbon and hydrogen**.\n" +
        "- **Phenolics:** carry a **benzene ring with hydroxyl groups**; tannins belong here.\n" +
        "- **Nitrogen containing compounds:** an **extremely diverse** class that **may also contain sulphur**; alkaloids such as morphine, and the **glucosinolates**, belong here.\n\n" +
        "**Glucosinolates** of **cabbage** give it its typical flavour and smell and **protect it from pests**.",
      table: {
        columns: ["Secondary metabolite", "Group", "Use or role"],
        rows: [
          { cells: ["Terpene cannabinol", "Terpene", "Recreation and stimulation"] },
          {
            cells: ["Glucosinolates", "Nitrogen containing (with sulphur)", "Flavour and smell of cabbage; keep pests away"],
            noteAmber: "24 April 2026 Shift I: glucosinolates were named as the protection of cabbage, against tomato, soyabean and cotton.",
            pyqExampleId: "27dc61b1-7384-4708-a196-18ce8729bedc",
          },
          { cells: ["Tannin in chocolate", "Phenolic", "Improves astringency (the dry, puckering taste)"] },
          { cells: ["Morphine", "Alkaloid (nitrogen containing)", "Pain reliever"] },
        ],
      },
      pyqExampleId: "af714ff9-0764-4a25-a198-540275366365",
      selfCheckExample: {
        prompt: "A new plant compound is built from mevalonic acid and contains almost nothing but carbon and hydrogen. To which group of secondary metabolites does it belong?",
        steps: [
          "Mevalonic acid is the starting material of terpenes.",
          "Terpenes are made mainly of carbon and hydrogen, which fits this compound.",
        ],
        answer: "Terpenes.",
      },
      practiceSet: [
        { prompt: "Are amino acids primary or secondary metabolites?", answer: "Primary metabolites" },
        { prompt: "Which group of secondary metabolites is extremely diverse and may also contain sulphur?", answer: "The nitrogen containing compounds" },
        { prompt: "From which acid are terpenes made?", answer: "Mevalonic acid" },
        { prompt: "What ring structure marks a phenolic compound?", answer: "A benzene ring carrying hydroxyl groups" },
      ],
      traps: [
        {
          title: "Sulphur goes with the nitrogen compounds, not phenolics",
          body: "A statement \"phenolics are an extremely diverse class that may also contain sulphur\" is false. Phenolics are defined by a **benzene ring with hydroxyl groups**; the diverse class that may carry sulphur is the **nitrogen containing compounds**.",
        },
        {
          title: "Commercial plant chemicals are secondary",
          body: "Drugs, dyes and perfumes pulled from plants on a large scale are **secondary metabolites**. \"Primary metabolites\" is the hurried pick, because primary sounds more important.",
        },
      ],
    },
  ],
};
