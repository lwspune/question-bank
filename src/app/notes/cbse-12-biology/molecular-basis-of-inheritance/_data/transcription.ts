import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_TRANSCRIPTION_NOTE: SubtopicNote = {
  subtopicName: "Transcription",
  title: "Transcription",
  oneLineDefinition:
    "Transcription copies one strand of a gene into RNA: RNA polymerase binds the promoter, reads the 3' to 5' template strand, and stops at the terminator; in eukaryotes the hnRNA is then spliced, capped and tailed.",
  whyItMatters:
    "47 questions, 41 of them from board papers: three in 2023, eleven in 2024, seventeen in 2025 and ten in 2026. This is the heaviest page of the chapter. The board asks you to build and label a transcription unit from a coding strand, to write the mRNA with its polarity, to explain why only one strand is copied, to match the three eukaryotic RNA polymerases with their products, and to describe splicing, capping and tailing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-unit",
      name: "The transcription unit: template and coding strands",
      intuition:
        "The mRNA is a copy of the coding strand written in RNA letters. It is made by pairing with the other strand, the template. So to get the mRNA, copy the coding strand and change every T to U, keeping the same 5' and 3' ends.",
      definition:
        "- Transcription is the process of copying genetic information from **one strand** of DNA into RNA. Adenine pairs with **uracil** instead of thymine.\n" +
        "- Only one strand is copied, for two reasons: (i) the two strands would give RNAs of different sequences, so one segment of DNA would code for **two different proteins**; (ii) the two RNAs would be **complementary** and form double-stranded RNA, which would prevent translation and make transcription futile.\n" +
        "- A **transcription unit** has three regions: a **promoter**, the **structural gene** and a **terminator**.\n" +
        "- RNA polymerase works only **5' to 3'**, so the strand with polarity **3' to 5'** is the **template strand**. The other strand, **5' to 3'**, has the same sequence as the RNA (T in place of U) and is called the **coding strand**, though it codes for nothing. All references are made to the coding strand.\n" +
        "- The **promoter** lies towards the **5' end (upstream)** of the structural gene, with respect to the coding strand. It provides the **binding site for RNA polymerase**, and its presence defines which strand is template and which is coding; switching it with the terminator would reverse them.\n" +
        "- The **terminator** lies towards the **3' end (downstream)** of the coding strand and usually defines the end of transcription.",
      table: {
        columns: ["Part", "Position (on the coding strand)", "Role"],
        rows: [
          {
            cells: ["Promoter", "5' end, upstream", "Binding site for RNA polymerase; decides template and coding strands"],
            pyqExampleId: "411d51fd-7174-4485-b1ca-5fb1605be094",
            noteAmber: "Board 2025: the sequence where RNA polymerase binds in E. coli.",
          },
          { cells: ["Structural gene", "Between promoter and terminator", "The stretch copied into RNA"] },
          {
            cells: ["Terminator", "3' end, downstream", "Defines the end of transcription"],
            pyqExampleId: "fd93d4e3-31be-41ca-b08f-dcd4ad439cf8",
            noteAmber: "Board 2024: the end towards which the terminator lies.",
          },
          { cells: ["Template strand", "Polarity 3' to 5'", "Read by RNA polymerase"] },
          { cells: ["Coding strand", "Polarity 5' to 3'", "Same sequence as the RNA, with T for U; displaced"] },
        ],
      },
      selfCheckExample: {
        prompt: "The template strand of a gene reads 3'-TACGGATC-5'. Write the coding strand and the mRNA, each with its polarity.",
        steps: [
          "The coding strand is complementary and anti-parallel to the template: 5'-ATGCCTAG-3'.",
          "The mRNA matches the coding strand with U for T, same polarity.",
        ],
        answer: "Coding 5'-ATGCCTAG-3'; mRNA 5'-AUGCCUAG-3'",
      },
      practiceSet: [
        { prompt: "Which strand of DNA has the same sequence as the mRNA?", answer: "The coding strand (with T in place of U)" },
        { prompt: "Which region of a transcription unit decides which strand is the template?", answer: "The promoter" },
        { prompt: "Give one reason why both strands are not transcribed.", answer: "The two RNAs would be complementary, form double-stranded RNA and prevent translation" },
      ],
      pyqExampleId: "8f69ec86-496f-4dca-a0ed-016b0c3462a8",
      traps: [
        {
          title: "Copy the coding strand, not its complement",
          body: "The mRNA has the coding strand's sequence with U for T. Taking the complement gives the template's partner, which is a different sequence.",
        },
        {
          title: "No thymine in RNA",
          body: "An option that keeps a T in an mRNA sequence is wrong however well the rest matches.",
        },
        {
          title: "Upstream is 5' of the coding strand",
          body: "Promoter at the 5' end and terminator at the 3' end are both stated with respect to the coding strand. On the template strand the ends are reversed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-gene",
      name: "Cistron, split genes, exons and introns",
      intuition:
        "A eukaryotic gene is written with interruptions. The parts that end up in the mature RNA are kept, the interruptions are cut out. That makes it hard to say exactly where a gene begins and ends.",
      definition:
        "- A **gene** is the functional unit of inheritance. DNA sequences coding for tRNA or rRNA also define a gene.\n" +
        "- A **cistron** is a segment of DNA coding for a **polypeptide**.\n" +
        "- Structural genes are **monocistronic** mostly in **eukaryotes** and **polycistronic** mostly in **bacteria (prokaryotes)**.\n" +
        "- In eukaryotes the monocistronic structural genes have interrupted coding sequences: the genes are **split**.\n" +
        "- **Exons** are the coding or expressed sequences: they **appear in the mature or processed RNA**. **Introns** (intervening sequences) interrupt them and **do not appear** in the mature RNA.\n" +
        "- Promoter and regulatory sequences also affect inheritance; regulatory sequences are sometimes loosely called **regulatory genes**, though they code for no RNA or protein.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Cistron", "Segment of DNA coding for a polypeptide"] },
          { cells: ["Monocistronic", "One cistron per transcription unit; mostly eukaryotes"] },
          { cells: ["Polycistronic", "Several cistrons in one unit; mostly bacteria"] },
          {
            cells: ["Split gene", "Coding sequence interrupted by introns; eukaryotes"],
            pyqExampleId: "51c8c39a-d421-4011-be3f-6c387e24d4b3",
            noteAmber: "Board 2026: the name for a gene with introns and exons.",
          },
          { cells: ["Exon", "Appears in the mature RNA"] },
          { cells: ["Intron", "Removed; does not appear in the mature RNA"] },
        ],
      },
      selfCheckExample: {
        prompt: "An hnRNA reads exon, intron, exon, intron, exon, intron, exon from 5' to 3'. How many pieces join to make the mature mRNA, and what is the gene called?",
        steps: [
          "Only exons appear in the mature RNA; introns are cut out.",
          "Count the exons: four. A gene interrupted by introns is a split gene.",
        ],
        answer: "Four exons are joined; it is a split gene",
      },
      practiceSet: [
        { prompt: "Are bacterial structural genes usually monocistronic or polycistronic?", answer: "Polycistronic" },
        { prompt: "Which sequences appear in the processed RNA: exons or introns?", answer: "Exons" },
      ],
      pyqExampleId: "85cece82-ebfd-4080-9104-5619c7ad1c2a",
      traps: [
        {
          title: "Mono for eukaryotes, poly for bacteria",
          body: "Eukaryotic structural genes are mostly monocistronic; bacterial ones mostly polycistronic. Statement questions swap the two.",
        },
        {
          title: "A gene is more than protein",
          body: "A cistron codes for a polypeptide, but sequences for tRNA and rRNA are genes too. A definition limited to protein is incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-prokaryote",
      name: "Transcription in bacteria",
      intuition:
        "One enzyme does everything in a bacterium. Helper factors tell it where to start and where to stop, and since there is no nucleus, ribosomes can start reading the mRNA while it is still being made.",
      definition:
        "- In bacteria a **single DNA-dependent RNA polymerase** transcribes all types of RNA: **mRNA** (provides the template), **tRNA** (brings amino acids and reads the genetic code) and **rRNA** (structural and catalytic role in translation).\n" +
        "- **Initiation**: RNA polymerase binds the **promoter**. It is helped by the **initiation factor, sigma (\\(\\sigma\\))**.\n" +
        "- **Elongation**: it uses **nucleoside triphosphates** as substrate and polymerises in a template-dependent way, following complementarity. It also opens the helix as it goes. Only a short stretch of RNA stays bound to the enzyme.\n" +
        "- **Termination**: at the **terminator**, helped by the **termination factor, rho (\\(\\rho\\))**, the nascent RNA and the polymerase fall off.\n" +
        "- The RNA polymerase itself can only catalyse elongation; the factors alter its specificity to initiate or terminate.\n" +
        "- Bacterial mRNA needs **no processing**, and transcription and translation take place in the **same compartment** (no separation of nucleus and cytosol), so translation can begin before the mRNA is fully made: they are **coupled**.",
      table: {
        columns: ["Feature", "Bacteria", "Eukaryotes"],
        rows: [
          { cells: ["RNA polymerases", "One for all RNAs", "Three in the nucleus (I, II, III)"] },
          {
            cells: ["Where transcription happens", "Cytoplasm, same compartment as translation", "Nucleus; mRNA moves out for translation"],
            pyqExampleId: "1d303bfc-ab73-46a6-9e68-17366b28492b",
            noteAmber: "Board 2024: the difference in the site of transcription.",
          },
          { cells: ["Processing of the transcript", "None", "Splicing, capping, tailing"] },
          { cells: ["Coupled with translation", "Yes", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a bacterium, which factor helps RNA polymerase stop, and why can ribosomes start translating before transcription ends?",
        steps: [
          "Termination is helped by the rho factor.",
          "There is no nucleus and no processing, so the mRNA is available to ribosomes as it is made.",
        ],
        answer: "The rho factor; transcription and translation occur in the same compartment and the mRNA needs no processing",
      },
      practiceSet: [
        { prompt: "Which factor helps bacterial RNA polymerase initiate transcription?", answer: "The sigma factor" },
        { prompt: "Name the three major types of RNA in bacteria.", answer: "mRNA, tRNA and rRNA" },
        { prompt: "What substrate does RNA polymerase use?", answer: "Nucleoside triphosphates (ribonucleoside triphosphates)" },
      ],
      pyqExampleId: "0bd1235b-a118-4040-870e-6a6dbe694445",
      traps: [
        {
          title: "Sigma starts, rho stops",
          body: "Sigma is the initiation factor and rho the termination factor. Diagram questions label one of them and ask you to name it.",
        },
        {
          title: "Coupling is only in bacteria",
          body: "In eukaryotes the transcript must be processed in the nucleus and carried out, so transcription and translation cannot be coupled.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-eukaryote",
      name: "Eukaryotic transcription: three polymerases and hnRNA processing",
      intuition:
        "Eukaryotes split the work among three polymerases, and the first copy of a gene, the hnRNA, is not ready for use. Its introns must be cut out, a cap put on the front and a tail of A's on the back before it may leave the nucleus.",
      definition:
        "- There are at least **three RNA polymerases** in the nucleus, besides the one in organelles, with a clear division of labour:\n" +
        "- **RNA polymerase I**: rRNAs **28S, 18S and 5.8S**.\n" +
        "- **RNA polymerase II**: the precursor of mRNA, the **heterogeneous nuclear RNA (hnRNA)**.\n" +
        "- **RNA polymerase III**: **tRNA, 5S rRNA and snRNAs** (small nuclear RNAs).\n" +
        "- The primary transcript has both exons and introns and is **non-functional**. **Splicing** removes the introns and joins the exons **in a defined order**.\n" +
        "- **Capping**: an unusual nucleotide, **methyl guanosine triphosphate**, is added to the **5' end** of hnRNA.\n" +
        "- **Tailing**: **200-300 adenylate residues** are added at the **3' end** in a **template-independent** manner.\n" +
        "- The fully processed hnRNA, now called **mRNA**, is transported out of the nucleus for translation.\n" +
        "- Split genes are probably an **ancient feature** of the genome; introns are reminiscent of antiquity, and **splicing represents the dominance of the RNA world**.",
      table: {
        columns: ["Enzyme", "Transcribes"],
        rows: [
          {
            cells: ["RNA polymerase I", "rRNAs: 28S, 18S, 5.8S"],
            pyqExampleId: "b35baa99-3752-4d34-b6ea-df19294d2359",
            noteAmber: "Board 2025: match the three RNA polymerases with their products.",
          },
          { cells: ["RNA polymerase II", "hnRNA, the precursor of mRNA"] },
          { cells: ["RNA polymerase III", "tRNA, 5S rRNA, snRNAs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mature eukaryotic mRNA has no introns but carries a cap and a poly-A tail. Which polymerase made its precursor, and which three steps changed that precursor?",
        steps: [
          "mRNA comes from hnRNA, which RNA polymerase II transcribes.",
          "Splicing removed the introns, capping added the 5' cap and tailing added the 3' tail.",
        ],
        answer: "RNA polymerase II made the hnRNA; splicing, capping and tailing changed it",
      },
      practiceSet: [
        { prompt: "What is added to the 5' end of hnRNA during capping?", answer: "Methyl guanosine triphosphate" },
        { prompt: "How many adenylate residues are added in tailing, and at which end?", answer: "200 to 300, at the 3' end" },
        { prompt: "Which polymerase makes the 5S rRNA?", answer: "RNA polymerase III" },
      ],
      pyqExampleId: "aba110f0-50c4-4413-873a-1481cd90255d",
      traps: [
        {
          title: "5S rRNA is with polymerase III",
          body: "Polymerase I makes 28S, 18S and 5.8S rRNA, but 5S rRNA is made by polymerase III with tRNA and snRNAs.",
        },
        {
          title: "Cap at 5', tail at 3'",
          body: "The methyl guanosine triphosphate cap goes on the 5' end; the poly-A tail goes on the 3' end, without a template.",
        },
        {
          title: "Three steps, not one",
          body: "When asked how hnRNA becomes mRNA, name all three: splicing, capping and tailing, with the end each one works on.",
        },
      ],
    },
  ],
};
