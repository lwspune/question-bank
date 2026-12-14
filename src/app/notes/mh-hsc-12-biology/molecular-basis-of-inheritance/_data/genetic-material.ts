import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_GENETIC_MATERIAL_NOTE: SubtopicNote = {
  subtopicName: "The Genetic Material is DNA",
  title: "DNA Is the Genetic Material: Griffith, Avery and Hershey-Chase",
  oneLineDefinition:
    "The three experiments, 1928 to 1952, that showed DNA and not protein carries heredity: Griffith's transformation, Avery, MacLeod and McCarty's enzyme test, and Hershey and Chase's labelled phages.",
  whyItMatters:
    "Three questions. The 2026 board paper asked the bacterium Griffith used and his conclusion; the 2024 paper asked the protein-digesting enzyme from Avery's experiment.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-griffith",
      name: "Griffith's transformation experiment",
      intuition:
        "Griffith found that something in dead deadly bacteria could turn harmless live bacteria deadly, and the change was passed on. He did not know what it was; he called it the transforming principle.",
      definition:
        "In **1928** **Frederick Griffith** worked with *Streptococcus pneumoniae*, which causes pneumonia, using two strains:\n" +
        "- **S strain:** virulent, smooth, encapsulated.\n" +
        "- **R strain:** non-virulent, rough, non-capsulated.\n\n" +
        "**Four experiments on mice:**\n" +
        "- Live R injected: mouse **lives**.\n" +
        "- Live S injected: mouse **dies**.\n" +
        "- Heat-killed S injected: mouse **lives**.\n" +
        "- Heat-killed S **plus** live R injected: mouse **dies**, and live S bacteria are recovered from its blood.\n\n" +
        "**Conclusion:** a **transforming principle** from the heat-killed S bacteria changed the R strain into the S strain, and the change was **genetic**.",
      table: {
        columns: ["Injected", "Result"],
        rows: [
          { cells: ["Live R", "Mouse lives"] },
          { cells: ["Live S", "Mouse dies"] },
          { cells: ["Heat-killed S", "Mouse lives"] },
          { cells: ["Heat-killed S + live R", "Mouse dies; live S recovered"], pyqExampleId: "6e993e3e-35ad-4ece-b96a-b20016c5db83" },
        ],
      },
      pyqExampleId: "5e7cb954-37ef-48c4-8f7c-91c80bafdca1",
      selfCheckExample: {
        prompt: "Why did the mouse die in the fourth experiment, when neither heat-killed S nor live R alone could kill it?",
        steps: ["Live R bacteria took up the transforming principle from dead S bacteria.", "They became live, virulent S bacteria, which caused pneumonia."],
        answer: "R bacteria were transformed into virulent S bacteria by the transforming principle.",
      },
      practiceSet: [
        { prompt: "Griffith worked on which bacterium?", answer: "*Streptococcus pneumoniae*" },
        { prompt: "Which strain of the bacterium is virulent?", answer: "The smooth, encapsulated S strain" },
        { prompt: "What did Griffith call the substance that changed R into S?", answer: "The transforming principle" },
      ],
      traps: [
        {
          title: "Griffith did not identify DNA",
          body: "Griffith showed **transformation** happens. It was **Avery, MacLeod and McCarty (1944)** who showed the transforming principle is **DNA**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbmb-avery-hershey",
      name: "Avery's enzyme test and the Hershey-Chase experiment",
      intuition:
        "Avery destroyed each molecule in turn and asked which one transformation could not do without. Hershey and Chase labelled the virus's DNA and protein with different tags and watched which one went inside the bacterium.",
      definition:
        "**Avery, MacLeod and McCarty (1944):**\n" +
        "- They purified DNA, RNA and proteins from S cells and tested which could transform R cells: **only DNA** could.\n" +
        "- **Proteases** (protein-digesting) and **RNases** (RNA-digesting) did **not** stop transformation.\n" +
        "- **DNase** (DNA-digesting) **did** stop it. So the transforming principle is DNA.\n\n" +
        "**Hershey and Chase (1952)** used **bacteriophages** (DNA plus protein coat):\n" +
        "- Phages grown with **³²P** got radioactive **DNA** (DNA has phosphorus, protein does not).\n" +
        "- Phages grown with **³⁵S** got radioactive **protein** (protein has sulphur, DNA does not).\n" +
        "- After infecting *E. coli*, the coats were removed by centrifuging. Bacteria infected by ³²P phages were radioactive; those infected by ³⁵S phages were not.\n" +
        "- So **DNA** enters the bacterium and is the genetic material.",
      table: {
        columns: ["Enzyme added", "Transformation", "Meaning"],
        rows: [
          { cells: ["Protease", "Still occurs", "Not protein"] },
          { cells: ["RNase", "Still occurs", "Not RNA"] },
          { cells: ["DNase", "Stops", "The transforming principle is DNA"] },
        ],
      },
      pyqExampleId: "9f9070cf-1283-41b6-a6cf-86f90ab5b16a",
      selfCheckExample: {
        prompt: "In the Hershey-Chase experiment, which label ended up inside the bacteria, and what does that prove?",
        steps: ["³²P labels DNA; ³⁵S labels protein.", "Only bacteria infected by ³²P phages were radioactive."],
        answer: "³²P, so DNA entered the bacteria: DNA is the genetic material.",
      },
      practiceSet: [
        { prompt: "Name the protein-digesting enzyme.", answer: "Protease" },
        { prompt: "Which radioactive isotope labels phage protein?", answer: "³⁵S (sulphur)" },
        { prompt: "Which enzyme stopped transformation in Avery's experiment?", answer: "DNase" },
      ],
      traps: [
        {
          title: "Phosphorus for DNA, sulphur for protein",
          body: "DNA has **phosphorus** but no sulphur; protein has **sulphur** but no phosphorus. That is why ³²P and ³⁵S can tell them apart.",
        },
      ],
    },
  ],
};
