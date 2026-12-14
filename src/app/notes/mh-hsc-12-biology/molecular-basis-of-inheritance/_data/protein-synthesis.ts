import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_PROTEIN_SYNTHESIS_NOTE: SubtopicNote = {
  subtopicName: "Protein Synthesis",
  title: "Protein Synthesis: Transcription, the Genetic Code and Translation",
  oneLineDefinition:
    "The central dogma from DNA to protein: transcription and processing of hnRNA, the properties of the genetic code, and translation on the ribosome.",
  whyItMatters:
    "Twenty questions, the most in the chapter. The board asked hnRNA processing (2024, 2025), the initiation codon (2025) and six characters of the genetic code (2026). The exercise adds RNA polymerase, codons, tRNA and the steps of translation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-transcription",
      name: "Transcription and processing of hnRNA",
      intuition:
        "Transcription photocopies one gene from the DNA library into a working copy of RNA. In eukaryotes the copy first comes out with filler pages, the introns, which are cut out before it leaves the nucleus.",
      definition:
        "**Central dogma** (Crick, 1958): DNA to RNA to protein. Protein synthesis = **transcription** + **translation**. (In retroviruses, reverse transcriptase makes DNA from RNA: Temin and Baltimore, 1970.)\n\n" +
        "**Transcription** copies one (**template**) strand of DNA into single-stranded RNA, catalysed by **RNA polymerase**. RNA has **uracil** in place of thymine. In eukaryotes it occurs in the **nucleus**.\n" +
        "- A **transcription unit** = **promoter** (5' end, upstream; RNA polymerase binds here), **structural gene**, **terminator** (3' end, downstream).\n" +
        "- The template strand has 3' to 5' polarity; the other is the **coding (sense) strand**, whose sequence matches the RNA.\n" +
        "- Stages: initiation, elongation, termination. In *E. coli* the **rho factor** can stop it.\n" +
        "- Eukaryotes have three RNA polymerases: **I** (rRNA), **II** (hnRNA / mRNA), **III** (tRNA, snRNA).\n\n" +
        "**Processing of hnRNA to mRNA** (eukaryotes): the primary transcript **hnRNA** has **exons** (coding) and **introns** (non-coding).\n" +
        "- **Splicing:** introns are removed and exons joined in order.\n" +
        "- **Capping:** methylated guanosine triphosphate is added at the **5' end**.\n" +
        "- **Tailing:** a **poly-A tail** is added at the **3' end**.\n" +
        "- The mRNA then leaves through a nuclear pore.",
      table: {
        columns: ["Step of processing", "What happens", "Where"],
        rows: [
          { cells: ["Splicing", "Introns removed, exons joined", "Along the transcript"], pyqExampleId: "47688dec-9df6-4c15-93f0-4add610acb44" },
          { cells: ["Capping", "Methyl guanosine triphosphate added", "5' end"] },
          { cells: ["Tailing", "Poly-A tail added", "3' end"] },
          { cells: ["Transcription enzyme", "RNA polymerase", "Nucleus"], pyqExampleId: "06515892-aee0-400c-afb8-303cd83c3dac" },
          { cells: ["Base in place of thymine", "Uracil", "RNA"], pyqExampleId: "be01fb57-7c3f-4786-a482-6cd808120c4b" },
        ],
      },
      pyqExampleId: "582ef457-1a56-4ede-8a52-7b3268b096a0",
      selfCheckExample: {
        prompt: "A coding strand reads 5' ATG CAT 3'. What is the mRNA?",
        steps: ["The mRNA has the same sequence as the coding strand.", "Replace T with U."],
        answer: "5' AUG CAU 3'.",
      },
      practiceSet: [
        { prompt: "Transcription is the transfer of genetic information from ...", answer: "DNA to RNA" },
        { prompt: "Which RNA polymerase transcribes hnRNA in eukaryotes?", answer: "RNA polymerase II" },
        { prompt: "What is added at the 5' end of hnRNA?", answer: "A cap of methylated guanosine triphosphate" },
        { prompt: "Which process is not part of protein synthesis: replication, transcription or translation?", answer: "Replication" },
      ],
      traps: [
        {
          title: "Introns out, exons stay",
          body: "**Ex**ons are **ex**pressed and stay in the mRNA; **in**trons are **in**terruptions and are spliced out. Bacterial mRNA needs no splicing; it has no introns.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbmb-genetic-code",
      name: "The genetic code",
      intuition:
        "Four letters must spell twenty amino acids. One letter gives 4 words, two give 16, three give 64: so every word in the code is three letters long.",
      definition:
        "The **genetic code** is the set of base sequences (codons) for each amino acid. Gamow (1954) argued it must be a **triplet**: 4³ = **64** codons for 20 amino acids. Nirenberg and Matthaei found **UUU = phenylalanine**; **Har Gobind Khorana** made RNAs with repeated sequences; Nirenberg, Matthaei and Ochoa deciphered all 64.\n\n" +
        "**Characteristics:**\n" +
        "- **Triplet:** three bases make one codon for one amino acid.\n" +
        "- **Non-overlapping:** each base belongs to one codon only.\n" +
        "- **Commaless:** no gaps or punctuation between codons.\n" +
        "- **Degenerate:** some amino acids have several codons (cysteine 2, isoleucine 3), differing usually in the third base (**wobble** hypothesis).\n" +
        "- **Universal:** the same codon means the same amino acid in nearly all organisms.\n" +
        "- **Non-ambiguous:** one codon never codes two amino acids.\n" +
        "- **Start and stop:** **AUG** (methionine) always starts; **UAA, UAG, UGA** stop and code no amino acid.\n\n" +
        "A **codon** is on mRNA (5' AUG 3'); an **anticodon** is on tRNA (3' UAC 5'); a **codogen** is the triplet on DNA.",
      table: {
        columns: ["Property", "Meaning"],
        rows: [
          { cells: ["Degenerate", "One amino acid, several codons"], pyqExampleId: "0196129e-be35-4c8a-af37-80c1cf44eb0e" },
          { cells: ["Commaless", "No gaps between codons"], pyqExampleId: "dd924bc2-c3a2-4032-9436-6c9f68b640e1" },
          { cells: ["Initiation codon", "AUG (methionine)"], pyqExampleId: "444a4969-bdcc-4c95-bdbe-1cd1b86f960a" },
          { cells: ["Stop codons", "UAA, UAG, UGA"] },
          { cells: ["Triplet", "Three bases per amino acid"], pyqExampleId: "12125cb0-509a-483c-b7c0-31c4bfadfc2a" },
        ],
      },
      pyqExampleId: "5d50ea4f-d74d-45da-8edf-101a6de1a2f2",
      selfCheckExample: {
        prompt: "How many bases of mRNA code for a polypeptide of 50 amino acids, counting the stop codon?",
        steps: ["50 amino acids need 50 codons.", "Add 1 stop codon: 51 codons.", "51 × 3 = 153 bases."],
        answer: "153 bases.",
      },
      practiceSet: [
        { prompt: "What is degeneracy of the genetic code?", answer: "Some amino acids are coded by more than one codon" },
        { prompt: "Define codon and codogen.", answer: "Codon: a triplet of bases on mRNA for one amino acid. Codogen: the matching triplet on DNA" },
        { prompt: "Which codon codes for phenylalanine, found first?", answer: "UUU" },
        { prompt: "How many codons code for amino acids?", answer: "61 (64 minus the 3 stop codons)" },
      ],
      traps: [
        {
          title: "Degenerate is not ambiguous",
          body: "**Degenerate:** one amino acid, many codons (allowed). **Ambiguous:** one codon, many amino acids (never happens; the code is non-ambiguous).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbmb-translation",
      name: "Translation on the ribosome",
      intuition:
        "The ribosome reads the mRNA three letters at a time. For each codon a tRNA with the matching anticodon brings its amino acid, and the ribosome links it to the growing chain.",
      definition:
        "**Translation** joins amino acids into a polypeptide on **ribosomes** in the **cytoplasm**, using mRNA, tRNA, ATP, Mg²⁺ and enzymes.\n\n" +
        "- **mRNA** carries the message; **rRNA** (ribosome) gives the binding site; **tRNA** is the **adapter**: a cloverleaf (inverted L in 3D) with an **anticodon** loop and a **CCA 3' end** that carries the amino acid.\n" +
        "- The ribosome has one mRNA site and three tRNA sites: **P** (peptidyl), **A** (aminoacyl), **E** (exit).\n\n" +
        "**Steps:**\n" +
        "- **Initiation:** amino acids are activated by ATP. The **small subunit** binds the mRNA at its 5' end; the initiator **met-tRNA** (anticodon UAC) pairs with **AUG**; the **large subunit** joins (Mg²⁺). Met-tRNA sits at the **P site**.\n" +
        "- **Elongation:** the next charged tRNA enters the **A site** (codon recognition); a **peptide bond** forms, catalysed by a **ribozyme**; the ribosome **translocates**, moving the tRNA to P and releasing the empty one from E.\n" +
        "- **Termination:** a stop codon at the A site binds a **release factor**; the polypeptide is released and the subunits separate.\n\n" +
        "mRNA has untranslated regions (**UTRs**) at both ends.",
      table: {
        columns: ["RNA", "Role in translation"],
        rows: [
          { cells: ["mRNA", "Carries the codons"], pyqExampleId: "dba0f426-816a-4719-9e35-844615cfb610" },
          { cells: ["tRNA", "Brings amino acids; anticodon pairs with codon"], pyqExampleId: "cf105893-a006-442c-bf89-34f00e748599" },
          { cells: ["rRNA", "Forms the ribosome; ribozyme makes peptide bonds"] },
          { cells: ["Site of translation", "Ribosomes in the cytoplasm"], pyqExampleId: "26fb8778-1a55-4944-8cc8-d5438b857a42" },
        ],
      },
      pyqExampleId: "f18e675c-6518-4847-8c5e-7ab3e7cee44a",
      selfCheckExample: {
        prompt: "Order these: large subunit joins; peptide bond forms; met-tRNA binds AUG; second tRNA enters the A site.",
        steps: [
          "Met-tRNA pairs with AUG on the small subunit.",
          "The large subunit then joins.",
          "The second charged tRNA enters the A site.",
          "A peptide bond joins the two amino acids.",
        ],
        answer: "Met-tRNA binds AUG, large subunit joins, second tRNA enters, peptide bond forms.",
      },
      practiceSet: [
        { prompt: "Which RNA picks up amino acids and brings them to the ribosome?", answer: "tRNA" },
        { prompt: "Name the three tRNA binding sites of a ribosome.", answer: "P site, A site and E site" },
        { prompt: "What ends translation at a stop codon?", answer: "A release factor binding the stop codon" },
        { prompt: "Which ion joins the two ribosomal subunits?", answer: "Mg²⁺" },
      ],
      traps: [
        {
          title: "mRNA carries the message, tRNA carries amino acids",
          body: "A true or false item often says mRNA picks up amino acids. That job belongs to **tRNA**; mRNA carries the **code**.",
        },
      ],
    },
  ],
};
