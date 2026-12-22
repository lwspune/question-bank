import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MB_RNAWORLD_NOTE: SubtopicNote = {
  subtopicName: "RNA World",
  title: "RNA World: RNA as the First Genetic Material",
  oneLineDefinition:
    "What RNA is, why it is thought to be the first genetic material, and why DNA, being more stable, later took over as the store of information.",
  whyItMatters:
    "1 question, a 2025 written OR asking for a definition of RNA. The same facts answer why DNA is a better genetic material than RNA.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmb-rna-first",
      name: "RNA: what it is and why it came first",
      intuition:
        "RNA was the early all-rounder: it could store a message and also run reactions. But an all-rounder is restless. The reactive group on each RNA sugar makes it break easily, so life later moved its long-term records to DNA, a calmer, double stranded copy.",
      definition:
        "- **RNA (ribonucleic acid)** is a polymer of ribonucleotides, usually **single stranded**. Each ribonucleotide has **ribose**, a phosphate and a base: **adenine, guanine, cytosine or uracil**.\n" +
        "- RNA is the genetic material in **some viruses**. In most organisms it works as a **messenger** (mRNA), an **adapter** (tRNA) and a structural and catalytic part of ribosomes (rRNA).\n" +
        "- **RNA was the first genetic material.** Essential life processes such as metabolism, translation and splicing evolved around RNA.\n" +
        "- RNA acted as both a genetic material and a **catalyst**; some reactions in cells are still catalysed by RNA, not protein enzymes.\n" +
        "- The **2'-OH group** on every RNA nucleotide is reactive, so RNA is **labile and easily degraded**. RNA also mutates faster.\n" +
        "- So **DNA evolved from RNA** with chemical changes that make it more stable. Being double stranded with a complementary strand, DNA also resists change through repair.\n" +
        "- For storing genetic information DNA is preferred; for **transmitting** it, RNA is better.",
      table: {
        columns: ["Property", "RNA", "DNA"],
        rows: [
          {
            cells: ["Sugar", "Ribose, with a reactive 2'-OH", "Deoxyribose"],
            noteAmber: "Board 2025 asked for a definition of RNA.",
          },
          { cells: ["Strands", "Usually single", "Double, complementary"] },
          { cells: ["Stability", "Labile, easily degraded", "More stable"] },
          { cells: ["Catalysis", "Can act as a catalyst", "Does not catalyse"] },
          { cells: ["Best for", "Transmitting and expressing information", "Storing information"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two reasons why DNA is a more stable genetic material than RNA.",
        steps: [
          "RNA has a reactive 2'-OH group on every nucleotide, which makes it easily degradable; DNA lacks it.",
          "DNA is double stranded, and its complementary strand helps it resist changes by repair.",
        ],
        answer: "No reactive 2'-OH group, and a double stranded, complementary structure",
      },
      practiceSet: [
        { prompt: "Which nucleic acid was the first genetic material?", answer: "RNA" },
        { prompt: "Name the three main kinds of RNA in a cell.", answer: "mRNA, tRNA and rRNA" },
        { prompt: "Which base does RNA have in place of thymine?", answer: "Uracil" },
      ],
      pyqExampleId: "94c3001f-da37-4ab0-84da-f1d2279dbc35",
      traps: [
        {
          title: "Calling RNA the more stable molecule",
          body: "RNA is the reactive, easily degraded one because of its 2'-OH group. DNA is the stable store.",
        },
        {
          title: "Defining RNA without its parts",
          body: "A definition of RNA for marks names the sugar (ribose), the phosphate and the four bases with uracil, and says it is usually single stranded.",
        },
      ],
    },
  ],
};
