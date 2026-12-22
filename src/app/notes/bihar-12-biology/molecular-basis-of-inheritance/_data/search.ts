import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_SEARCH_NOTE: SubtopicNote = {
  subtopicName: "The Search for Genetic Material",
  title: "The Search for Genetic Material: From Griffith to Hershey and Chase",
  oneLineDefinition:
    "Griffith showed that something passes from dead to living bacteria, Avery, MacLeod and McCarty showed it was DNA, and Hershey and Chase proved with labelled viruses that DNA is the genetic material.",
  whyItMatters:
    "2 questions on this page, both one-mark MCQs, in 2024 and 2026, and both on the same thing: what Hershey and Chase concluded. Learn which label went into which part of the virus, and which label turned up inside the bacteria.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbmb-transforming",
      name: "The transforming principle",
      intuition:
        "Griffith saw a harmless germ turn deadly after it met the dead remains of a deadly one. Something had passed across and changed it for good. The later experiments only had to find out what that something was.",
      definition:
        "- **Frederick Griffith (1928)** worked with **Streptococcus pneumoniae**. The **S strain** has a smooth polysaccharide coat and kills mice; the **R strain** has no coat and is harmless.\n" +
        "- Heat-killed S alone did not kill the mice. Live R mixed with heat-killed S killed them, and live S bacteria were recovered from the dead mice.\n" +
        "- So some **transforming principle** from the dead S cells had changed R into S. Griffith could not say what it was chemically.\n" +
        "- **Oswald Avery, Colin MacLeod and Maclyn McCarty (1933-44)** purified proteins, DNA and RNA from heat-killed S cells. Only DNA transformed R cells.\n" +
        "- Proteases and RNases did not stop transformation; **DNase** did. So the transforming principle was DNA.",
      authoredExample: {
        prompt: "Live R cells are mixed with an extract of heat-killed S cells that has first been treated with DNase, and the mixture is injected into mice. Predict the result and give the reason.",
        steps: [
          "DNase digests DNA, so the extract no longer carries intact DNA.",
          "Without DNA the R cells cannot be transformed into coated S cells.",
          "The R cells stay harmless, so the mice live.",
        ],
        answer: "The mice survive, because DNase destroyed the DNA that does the transforming",
      },
      selfCheckExample: {
        prompt: "Why did heat-killed S cells alone not kill the mice, while the same cells mixed with live R cells did?",
        steps: [
          "Dead cells cannot multiply, so they cannot cause an infection on their own.",
          "Their DNA, which survived the heat, entered the live R cells and made them grow the coat, so the transformed cells multiplied and killed the mice.",
        ],
        answer: "Dead S cells cannot multiply; their surviving DNA transformed live R cells into deadly S cells",
      },
      practiceSet: [
        { prompt: "Which strain of Streptococcus pneumoniae has a polysaccharide coat?", answer: "The S (smooth) strain" },
        { prompt: "Which enzyme stopped transformation in the experiments of Avery, MacLeod and McCarty?", answer: "DNase" },
      ],
      traps: [
        {
          title: "Griffith did not name DNA",
          body: "Griffith only showed that a transforming principle exists. Avery, MacLeod and McCarty identified it as DNA. Giving Griffith the credit for DNA loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-blender",
      name: "Hershey and Chase: which label entered the bacteria",
      intuition:
        "Tag the inside of a virus with one colour and its coat with another, let it infect a bacterium, then shake the empty coats off. Whatever colour is left inside the bacterium is what the virus really handed over.",
      definition:
        "- **Alfred Hershey and Martha Chase (1952)** gave the clear proof that DNA is the genetic material, using **bacteriophages** (viruses that infect bacteria).\n" +
        "- Some phages were grown on **radioactive phosphorus** (\\(^{32}\\)P). Only DNA contains phosphorus, so their DNA was labelled.\n" +
        "- Others were grown on **radioactive sulphur** (\\(^{35}\\)S). Only protein contains sulphur, so their protein coat was labelled.\n" +
        "- The phages infected **E. coli**. A **blender** knocked the viral coats off the bacteria, and a **centrifuge** separated the light virus particles from the heavier bacteria.\n" +
        "- Bacteria infected with \\(^{32}\\)P phages were radioactive; those infected with \\(^{35}\\)S phages were not.\n" +
        "- So DNA, not protein, passes from the virus into the bacterium: DNA is the genetic material.",
      table: {
        columns: ["Label", "What it marked", "Radioactivity found in", "Meaning"],
        rows: [
          { cells: ["Radioactive phosphorus", "Viral DNA", "The bacteria", "DNA enters the bacterium"] },
          { cells: ["Radioactive sulphur", "Viral protein coat", "The liquid with the empty coats", "Protein stays outside"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why was sulphur, and not phosphorus, used to label the protein of the phage?",
        steps: [
          "Proteins contain sulphur in some amino acids, but DNA has none.",
          "Phosphorus is in DNA but not in protein, so each label marks only one of the two molecules.",
        ],
        answer: "Sulphur is found in protein but not in DNA, so it marks the coat alone",
      },
      practiceSet: [
        { prompt: "What was the job of the blender in the Hershey and Chase experiment?", answer: "It removed the viral coats from the surface of the bacteria" },
        { prompt: "Name the bacterium the phages infected.", answer: "Escherichia coli" },
        { prompt: "In which year did Hershey and Chase publish their proof?", answer: "1952" },
      ],
      pyqExampleId: "8d29fd54-2ff1-47d6-a5e3-017c1f5b85f5",
      traps: [
        {
          title: "The genetic material of a virus, not of bacteria",
          body: "The experiment showed that the DNA of the bacteriophage enters the bacterium, so DNA is the virus's genetic material. An option saying 'genetic material of bacteria is DNA' sounds right but is not what was shown.",
        },
        {
          title: "Phosphorus for DNA, sulphur for protein",
          body: "Swapping the two labels reverses the whole result. Phosphorus marks DNA; sulphur marks protein.",
        },
      ],
    },
  ],
};
