import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_TRANSLATION_NOTE: SubtopicNote = {
  subtopicName: "Translation",
  title: "Translation: Charging tRNA and Building the Polypeptide",
  oneLineDefinition:
    "Translation joins amino acids by peptide bonds in the order set by mRNA codons; each amino acid is first charged onto its own tRNA, the adapter that reads the codon with its anticodon.",
  whyItMatters:
    "2 questions on this page, both one-mark MCQs: what charging of tRNA means (2024) and which RNA is called soluble RNA (2025). In 2026 a five-mark question, filed on The DNA page, also offered a short note on transfer RNA, so know its structure as well.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-aminoacylation",
      name: "Charging of tRNA and the three steps",
      intuition:
        "Making a peptide bond costs energy. The cell pays in advance: it uses ATP to fix each amino acid onto its own tRNA. Two such loaded tRNAs brought side by side join up easily, and the ribosome speeds this up.",
      definition:
        "- **Translation** is joining amino acids into a **polypeptide**; the order is set by the base sequence of mRNA. Amino acids are joined by **peptide bonds**.\n" +
        "- **Charging (aminoacylation) of tRNA**: amino acids are activated with **ATP** and linked to their **cognate tRNA**. This is the first phase.\n" +
        "- The **ribosome** has structural RNAs and about **80 proteins**, in a **large** and a **small subunit**. Translation begins when the small subunit meets an mRNA.\n" +
        "- The large subunit has **two sites** where incoming charged tRNAs sit close enough for a peptide bond to form. In bacteria the **23S rRNA** is the enzyme for this bond, a **ribozyme**.\n" +
        "- **Initiation**: the ribosome binds the mRNA at **AUG**, read only by the **initiator tRNA**.\n" +
        "- **Elongation**: charged tRNAs pair their anticodons with the codons one after another, and the ribosome moves codon to codon, adding amino acids.\n" +
        "- **Termination**: a **release factor** binds the stop codon and frees the polypeptide.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Charging", "Amino acid activated by ATP and joined to its own tRNA"] },
          { cells: ["Initiation", "Ribosome binds the start codon AUG with the initiator tRNA"] },
          { cells: ["Elongation", "Anticodons pair with codons in turn; peptide bonds form; the ribosome moves along"] },
          { cells: ["Termination", "A release factor binds the stop codon and the polypeptide is released"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which RNA acts as the enzyme that forms peptide bonds in bacteria, and what is such an RNA enzyme called?",
        steps: [
          "The ribosome itself catalyses the peptide bond.",
          "In bacteria the catalyst is its 23S rRNA, an RNA that acts as an enzyme.",
        ],
        answer: "23S rRNA; a ribozyme",
      },
      practiceSet: [
        { prompt: "Which molecule supplies energy to activate amino acids?", answer: "ATP" },
        { prompt: "Which subunit of the ribosome first meets the mRNA?", answer: "The small subunit" },
        { prompt: "Which tRNA reads the start codon?", answer: "The initiator tRNA" },
      ],
      pyqExampleId: "def7d891-6fb0-43e2-bb59-b17538e4080d",
      traps: [
        {
          title: "Charging is not ribosome binding",
          body: "Charging links an amino acid to its tRNA, before the tRNA ever reaches the ribosome. Attaching tRNA to the ribosome is a later step, and is the distractor.",
        },
        {
          title: "Peptide bonds, not hydrogen bonds",
          body: "Amino acids in a chain are joined by peptide bonds. Hydrogen bonds only hold the anticodon to the codon for a while.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-adapter",
      name: "tRNA, the soluble adapter",
      intuition:
        "An amino acid cannot read mRNA, and mRNA cannot grip an amino acid. tRNA has a hand for each: an anticodon that reads the codon at one end, and an arm that holds the amino acid at the other.",
      definition:
        "- **Francis Crick** proposed an **adapter molecule** that reads the code on one side and binds an amino acid on the other.\n" +
        "- **tRNA** was known earlier as **sRNA (soluble RNA)**; its role as the adapter was found later.\n" +
        "- It has an **anticodon loop**, whose bases are complementary to the codon, and an **amino acid acceptor end**, where the amino acid binds.\n" +
        "- tRNAs are **specific** for each amino acid. A special **initiator tRNA** starts translation. There are **no tRNAs for stop codons**.\n" +
        "- Drawn flat (secondary structure), tRNA looks like a **clover-leaf**; its real shape is a compact **inverted L**.",
      table: {
        columns: ["Part or fact", "Detail"],
        rows: [
          { cells: ["Old name", "sRNA (soluble RNA)"] },
          { cells: ["Anticodon loop", "Bases pair with the codon of mRNA"] },
          { cells: ["Amino acid acceptor end", "Holds the amino acid"] },
          { cells: ["Shape on paper", "Clover-leaf"] },
          { cells: ["Real shape", "Inverted L"] },
        ],
      },
      selfCheckExample: {
        prompt: "A codon on mRNA reads 5'-GCA-3'. What is the anticodon of the tRNA that pairs with it, written 3' to 5'?",
        steps: [
          "Pair G with C, C with G and A with U, keeping the strands antiparallel.",
          "The anticodon reads 3'-CGU-5'.",
        ],
        answer: "3'-CGU-5'",
      },
      practiceSet: [
        { prompt: "Who proposed that an adapter molecule links codons to amino acids?", answer: "Francis Crick" },
        { prompt: "What is the actual three-dimensional shape of tRNA?", answer: "An inverted L" },
        { prompt: "Which part of tRNA binds the amino acid?", answer: "The amino acid acceptor end" },
      ],
      pyqExampleId: "25788fb9-2879-4061-bfe3-dc463bfd795d",
      traps: [
        {
          title: "Clover-leaf is only the drawing",
          body: "The clover-leaf is the secondary structure drawn flat. The real molecule is an inverted L. A note that gives only the clover-leaf is incomplete.",
        },
        {
          title: "Soluble RNA means tRNA",
          body: "sRNA is the old name of tRNA. It is not mRNA or rRNA, and a 'c-RNA' option is only a distractor.",
        },
        {
          title: "The tRNA short note needs a sketch",
          body: "A five-mark note on tRNA earns marks for a labelled clover-leaf: anticodon loop at the bottom and amino acid acceptor end at the top. Describe it and draw it.",
        },
      ],
    },
  ],
};
