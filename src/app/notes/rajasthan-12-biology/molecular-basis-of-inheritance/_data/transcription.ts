import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_TRANSCRIPTION_NOTE: SubtopicNote = {
  subtopicName: "Transcription",
  title: "Transcription: the Transcription Unit and the Bacterial Process",
  oneLineDefinition:
    "Transcription copies the information of one DNA strand into RNA: RNA polymerase binds the promoter, reads the 3' to 5' template strand and leaves at the terminator, helped in bacteria by the sigma and rho factors.",
  whyItMatters:
    "3 Rajasthan Board questions. Two are written answers: in 2025 the process of transcription with a schematic transcription unit, and in 2026 a definition with a line diagram of transcription in bacteria. The third is a 2025 MCQ on the type of RNA that provides the template in bacteria.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-template",
      name: "The transcription unit: promoter, gene, terminator and two strands",
      intuition:
        "Only one strand of a gene is read, and the promoter decides which. RNA polymerase can build RNA in the 5' to 3' direction only, so it must read the strand that runs the other way. The RNA it makes ends up with the same letters as the strand it did not read, with U written for T.",
      definition:
        "- **Transcription**: copying the genetic information of **one strand of DNA** into RNA. Base pairing follows complementarity, except that **adenine pairs with uracil**.\n" +
        "- A **transcription unit** has three parts: a **promoter**, a **structural gene** and a **terminator**.\n" +
        "- The strand with polarity **3' to 5'** acts as the **template strand**. The other strand, **5' to 3'**, has the same sequence as the RNA (T in place of U) and is called the **coding strand**, even though it codes for nothing.\n" +
        "- The **promoter** sits at the **5' end (upstream)** of the structural gene, reckoned on the coding strand. It is where RNA polymerase binds, and it fixes which strand is template.\n" +
        "- The **terminator** sits at the **3' end (downstream)** of the coding strand and marks where transcription ends.\n" +
        "- Both strands are not copied: they would give two different RNAs, so one stretch would code for two proteins, and the two RNAs, being complementary, would pair into double-stranded RNA that cannot be translated.\n" +
        "- In eukaryotes the first copy (**hnRNA**) is processed: **splicing** removes introns and joins exons, **capping** adds methyl guanosine triphosphate at the 5' end, **tailing** adds 200 to 300 adenylate residues at the 3' end.",
      table: {
        columns: ["Part", "Where it lies", "What it does"],
        rows: [
          { cells: ["Promoter", "5' end of the coding strand, upstream", "Binding site for RNA polymerase; decides the template"] },
          { cells: ["Structural gene", "Between promoter and terminator", "The stretch copied into RNA"] },
          { cells: ["Terminator", "3' end of the coding strand, downstream", "Marks the end of transcription"] },
          { cells: ["Template strand", "Runs 3' to 5'", "Read by RNA polymerase"] },
          { cells: ["Coding strand", "Runs 5' to 3'", "Same sequence as the RNA, T in place of U"] },
        ],
      },
      selfCheckExample: {
        prompt: "The coding strand of a gene reads 5'-ATGCTTGGA-3'. Write the template strand and the RNA made from it, each with both ends marked.",
        steps: [
          "The template is complementary and antiparallel to the coding strand: 3'-TACGAACCT-5'.",
          "The RNA is built on the template, so it matches the coding strand with U for T, in the same direction: 5'-AUGCUUGGA-3'.",
        ],
        answer: "Template 3'-TACGAACCT-5'; RNA 5'-AUGCUUGGA-3'",
      },
      practiceSet: [
        { prompt: "Expand hnRNA.", answer: "Heterogeneous nuclear RNA" },
        { prompt: "Which strand of a transcription unit does RNA polymerase read?", answer: "The template strand, of polarity 3' to 5'" },
        { prompt: "What is added at the 3' end of hnRNA during tailing?", answer: "200 to 300 adenylate residues (a poly-A tail)" },
      ],
      pyqExampleId: "8eac6517-21ce-4df8-a5e2-311fae8644f5",
      traps: [
        {
          title: "The RNA copies the coding strand's letters",
          body: "RNA is made on the template, but its sequence matches the coding strand, with U for T. Writing the complement of the coding strand gives the template, not the RNA.",
        },
        {
          title: "Upstream and downstream refer to the coding strand",
          body: "Promoter at the 5' end and terminator at the 3' end are stated with respect to the coding strand. Write that in the diagram labels.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmb-sigmarho",
      name: "Transcription in bacteria: initiation, elongation, termination",
      intuition:
        "Bacteria use one RNA polymerase for every RNA. By itself it can only keep a chain growing; a helper attached at the start tells it where to begin, and another helper at the end tells it where to let go.",
      definition:
        "- A bacterium has **one DNA-dependent RNA polymerase** for all its RNAs.\n" +
        "- **Initiation**: the polymerase binds the **promoter**, helped by the **initiation factor sigma (\\(\\sigma\\))**.\n" +
        "- **Elongation**: it uses **nucleoside triphosphates** as substrates, adds them by complementarity to the template, and opens the helix as it moves. Only a short stretch of RNA stays attached to the enzyme.\n" +
        "- **Termination**: at the **terminator**, the **termination factor rho (\\(\\rho\\))** joins, and the polymerase and the new RNA fall off.\n" +
        "- The polymerase alone can only **elongate**; sigma and rho let it start and stop.\n" +
        "- Bacteria have three major RNAs: **mRNA** gives the template **for making protein**, **tRNA** brings amino acids and reads the code, **rRNA** has structural and catalytic roles in translation.\n" +
        "- Bacterial mRNA needs **no processing**, and transcription and translation happen in the **same compartment**, so ribosomes can begin on an mRNA that is still being made.\n" +
        "- **Labels for the line diagram**: DNA with promoter and terminator, RNA polymerase with sigma at the start, the growing RNA (5' to 3'), the template strand (3' to 5'), rho at the terminator.",
      table: {
        columns: ["Step", "Helper", "What happens"],
        rows: [
          { cells: ["Initiation", "Sigma factor", "RNA polymerase binds the promoter and starts the chain"] },
          { cells: ["Elongation", "None needed", "Nucleotides added 5' to 3' on the template; helix opened ahead"] },
          { cells: ["Termination", "Rho factor", "At the terminator, enzyme and RNA are released"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bacterial RNA polymerase is purified without its sigma factor. Which step of transcription can it still carry out, and which can it not begin properly?",
        steps: [
          "The polymerase itself can only catalyse elongation, the adding of nucleotides to a chain.",
          "Binding the promoter and starting a chain needs the initiation factor sigma.",
        ],
        answer: "It can still elongate a chain, but it cannot initiate transcription at the promoter without sigma",
      },
      practiceSet: [
        { prompt: "Name the factor that helps bacterial RNA polymerase stop at the terminator.", answer: "The rho factor" },
        { prompt: "How many kinds of RNA polymerase does a bacterium use?", answer: "One, for all its RNAs" },
        { prompt: "Which RNA has a structural and catalytic role in translation?", answer: "rRNA" },
      ],
      pyqExampleId: "03f05014-0741-4377-b1fb-43a847721984",
      traps: [
        {
          title: "Transcription reads DNA, not mRNA",
          body: "The template for transcription is one strand of DNA. mRNA is the template for translation. The 2025 MCQ asked for the RNA that 'provides template', and mRNA was the intended answer because it is the template for protein synthesis.",
        },
        {
          title: "Sigma starts, rho stops",
          body: "Sigma is the initiation factor and rho the termination factor. Swapping them in a diagram label costs the mark.",
        },
        {
          title: "No processing in bacteria",
          body: "Splicing, capping and tailing belong to eukaryotic hnRNA. In a bacterial answer, say the mRNA needs no processing and translation can begin while transcription goes on.",
        },
      ],
    },
  ],
};
