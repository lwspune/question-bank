import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_GENES_NOTE: SubtopicNote = {
  subtopicName: "Genes and Heredity",
  title: "Genes and Heredity",
  oneLineDefinition:
    "DNA's structure and base pairs, messenger RNA, the start codon, golden rice, jumping genes, Mendel's peas, one gene one enzyme, linkage groups and sex-linked eye colour.",
  whyItMatters:
    "Ten questions in the bank, six of them on DNA, RNA and genes at work. Base pairing alone answers two.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbige-dna",
      name: "DNA, RNA and the genetic code",
      intuition: "DNA's two strands pair base to base; RNA copies a gene and carries it to the ribosome.",
      definition:
        "- DNA is two chains of **nucleotides** in a helix; **A pairs with T**, **C with G**. RNA has uracil instead of thymine.\n" +
        "- **mRNA** carries the code for protein synthesis. The start codon **AUG** codes N-formyl methionine in prokaryotes.\n" +
        "- **Golden rice** carries three added genes for making vitamin A.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["In DNA, thymine pairs with", "Adenine"], pyqExampleId: "c18f5c77-85c1-4c3d-b1ed-1d6a5ed532d9" },
          { cells: ["Two relevant statements on DNA's structure", "(a) and (c)"], pyqExampleId: "78bcb7e2-45ec-4cbc-8ac5-ff6f70d0d1fa" },
          { cells: ["Start codon for N-formyl methionine", "AUG"], pyqExampleId: "53ea31fc-352c-4019-85d1-5bfccdf00d4b" },
          { cells: ["RNA important in protein synthesis", "mRNA"], pyqExampleId: "7d124879-98df-4a74-aa67-42b1d9332547" },
          { cells: ["Transgenic crop with three vitamin A genes", "Golden rice"], pyqExampleId: "ea24ada9-678c-4fa6-ad3e-3ca33c935c59" },
        ],
      },
      pyqExampleId: "78bcb7e2-45ec-4cbc-8ac5-ff6f70d0d1fa",
      selfCheckExample: {
        prompt: "In RNA, which base pairs with adenine?",
        steps: ["RNA has no thymine.", "Uracil takes its place."],
        answer: "Uracil.",
      },
      practiceSet: [{ prompt: "Which codon starts protein synthesis?", answer: "AUG" }],
      traps: [
        {
          title: "Nucleotides and thymine",
          body: "DNA is built of **nucleotides**, not nucleosides, and it has **thymine**, not uracil. Statements (b) and (d) each swap one word.",
        },
        {
          title: "Kalyan Sona is a wheat",
          body: "Kalyan Sona is a high-yield wheat of the Green Revolution, not a transgenic crop. The vitamin A crop is **golden rice**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbige-heredity",
      name: "Heredity",
      intuition: "Genes (जनुक) pass to offspring on chromosomes; genes on the X chromosome follow the X.",
      definition:
        "- **Mendel**, the father of genetics, worked on the **pea plant**.\n" +
        "- **Beadle and Tatum**: one gene, one enzyme.\n" +
        "- Number of **linkage groups** = haploid chromosome number: **12** in both grasshopper sexes.\n" +
        "- Eye colour in *Drosophila* is X-linked; daughters get one X from their father.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["One gene, one enzyme hypothesis", "Beadle and Tatum"], pyqExampleId: "d2a32c9f-d118-45dc-bb6b-a2dce82e8608" },
          { cells: ["Mendel's experimental material", "Pea plant"], pyqExampleId: "3d623d24-7d2c-49e5-b51f-400b49da6aa0" },
          { cells: ["Linkage groups in female and male grasshopper", "12 and 12"], pyqExampleId: "0220cf12-03b6-4af2-a2da-08318f3f43fd" },
          { cells: ["White-eyed female × red-eyed male: F1 females", "Red-eyed"], pyqExampleId: "8063e0b0-f96e-474a-934f-f4a94a05d75f" },
        ],
      },
      pyqExampleId: "8063e0b0-f96e-474a-934f-f4a94a05d75f",
      selfCheckExample: {
        prompt: "A white-eyed female fruit fly is crossed with a red-eyed male. What eye colour will the F1 males have?",
        steps: ["A son gets his only X from his mother.", "The mother's X carries the white allele."],
        answer: "White.",
      },
      practiceSet: [{ prompt: "On which plant did Mendel work?", answer: "The garden pea" }],
      traps: [
        {
          title: "Daughters take the father's X",
          body: "Each F1 daughter gets the red-eye X from her father, and red is dominant, so **all** daughters are red-eyed.",
        },
        {
          title: "Bread mould is Beadle and Tatum's",
          body: "Mendel used peas, Morgan the fruit fly, Beadle and Tatum the bread mould *Neurospora*.",
        },
      ],
    },
  ],
};
