import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_MB_RNA_NOTE: SubtopicNote = {
  subtopicName: "RNA World",
  title: "The RNA World: Why RNA Came First and DNA Took Over",
  oneLineDefinition:
    "RNA was the first genetic material and also a catalyst; DNA, chemically more stable, evolved from it and took over as the store of genetic information.",
  whyItMatters:
    "1 UP Board question, in 2024: two differences between DNA and RNA. The differences in sugar, bases, strands and stability are also the reason the RNA world gave way to DNA, so learn them as one table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbmb-rnaworld",
      name: "RNA as the first genetic material, and DNA versus RNA",
      intuition:
        "Early life needed one molecule that could both carry information and do chemical work. RNA can do both: it stores a sequence and some RNAs act as enzymes. But a molecule that reacts easily also breaks easily, so a steadier copy, DNA, evolved to keep the information safe, while proteins took over most of the chemical work.",
      definition:
        "- **RNA was the first genetic material.** Essential life processes such as metabolism, translation and splicing evolved around RNA.\n" +
        "- RNA acted both as **genetic material** and as a **catalyst**: some important biochemical reactions in living systems are still catalysed by RNA catalysts (**ribozymes**), not by protein enzymes.\n" +
        "- Being a catalyst, RNA was **reactive and hence unstable**. **DNA evolved from RNA** with chemical modifications that make it **more stable**.\n" +
        "- DNA, being **double stranded** with a complementary strand, further **resists changes** by evolving a process of **repair**.\n" +
        "- So DNA is preferred for **storage** of genetic information, while RNA is better for the **transmission** of genetic information, since it can directly code for proteins.",
      table: {
        columns: ["Feature", "DNA", "RNA"],
        rows: [
          { cells: ["Sugar", "Deoxyribose (no 2'-OH)", "Ribose (with 2'-OH)"] },
          { cells: ["Pyrimidine bases", "Thymine and cytosine", "Uracil and cytosine"] },
          { cells: ["Strands", "Usually double stranded", "Usually single stranded"] },
          { cells: ["Stability", "More stable", "Labile and easily degraded"] },
          { cells: ["Catalytic role", "None", "Some RNAs are catalysts (ribozymes)"] },
          { cells: ["Main job", "Stores genetic information", "Carries it to make proteins (mRNA, tRNA, rRNA)"] },
        ],
      },
      selfCheckExample: {
        prompt: "The 2'-OH group sits on every nucleotide of RNA but not of DNA. How does this help explain why DNA replaced RNA as the genetic material?",
        steps: [
          "The 2'-OH group is reactive, so it makes RNA labile and easily degraded.",
          "DNA lacks it and is more stable, which suits a molecule that must store information unchanged across generations.",
        ],
        answer: "The 2'-OH makes RNA reactive and unstable; DNA, without it, is stable enough to store genetic information",
      },
      practiceSet: [
        { prompt: "What is a ribozyme?", answer: "An RNA that acts as a catalyst (an RNA enzyme)" },
        { prompt: "Which base of DNA is replaced by uracil in RNA?", answer: "Thymine" },
        { prompt: "Why is DNA preferred for storing genetic information?", answer: "It is more stable, and being double stranded it can resist changes through repair" },
      ],
      pyqExampleId: "f148e6b5-d999-49dd-818a-88817e9de98d",
      traps: [
        {
          title: "RNA came first, not DNA",
          body: "In the RNA world idea RNA was the first genetic material, and DNA evolved from it later. Reversing the order is a common slip.",
        },
        {
          title: "Uracil replaces thymine only",
          body: "RNA has uracil in place of thymine. Adenine, guanine and cytosine are common to both DNA and RNA.",
        },
      ],
    },
  ],
};
