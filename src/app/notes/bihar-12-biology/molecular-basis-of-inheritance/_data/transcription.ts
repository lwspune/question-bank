import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_TRANSCRIPTION_NOTE: SubtopicNote = {
  subtopicName: "Transcription",
  title: "Transcription: Unit, Polymerases and RNA Processing",
  oneLineDefinition:
    "Transcription copies one strand of a stretch of DNA into RNA; the transcription unit is a promoter, a structural gene and a terminator, and in eukaryotes three RNA polymerases share the work and the first transcript is spliced, capped and tailed.",
  whyItMatters:
    "4 questions on this page, all one-mark MCQs: the polymerase that makes rRNA (2024), the name of the process that makes RNA from DNA (2025), who coined muton, cistron and recon (2025) and the removal of introns (2026). The 2024 long answer on the RNA World page also asked the three parts of a transcription unit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-template",
      name: "The transcription unit and its two strands",
      intuition:
        "A promoter works like the green flag and a terminator like the chequered flag of a race. Where the green flag stands decides which way the polymerase runs, and so which of the two strands it reads.",
      definition:
        "- **Transcription** is copying the genetic information of **one strand** of DNA into **RNA**. Adenine now pairs with **uracil**.\n" +
        "- Only a segment of DNA and only **one strand** is copied. If both were copied, the two RNAs would differ in sequence and would also pair with each other into double-stranded RNA, which cannot be translated.\n" +
        "- A transcription unit has three regions: a **promoter**, the **structural gene** and a **terminator**.\n" +
        "- RNA polymerase works 5' to 3', so the strand with polarity **3' to 5'** is the **template strand**. The other strand, 5' to 3', has the same sequence as the RNA (T in place of U) and is called the **coding strand**.\n" +
        "- The **promoter** sits towards the **5' end (upstream)** of the structural gene, taking the coding strand as reference. It is the binding site for RNA polymerase and decides which strand is the template.\n" +
        "- The **terminator** sits towards the **3' end (downstream)** of the coding strand and marks the end of transcription.",
      table: {
        columns: ["Part of the unit", "Where it lies", "Its role"],
        rows: [
          { cells: ["Promoter", "5' end (upstream) of the structural gene", "Binds RNA polymerase and fixes which strand is the template"] },
          { cells: ["Structural gene", "Between promoter and terminator", "The stretch that is copied into RNA"] },
          { cells: ["Terminator", "3' end (downstream) of the coding strand", "Marks where transcription stops"] },
        ],
      },
      selfCheckExample: {
        prompt: "The template strand of a structural gene reads 3'-TACGGA-5'. Write the RNA made from it and the coding strand, with polarity.",
        steps: [
          "RNA pairs with the template: T to A, A to U, C to G, G to C.",
          "RNA: 5'-AUGCCU-3'.",
          "The coding strand has the RNA's sequence with T for U: 5'-ATGCCT-3'.",
        ],
        answer: "RNA 5'-AUGCCU-3'; coding strand 5'-ATGCCT-3'",
      },
      practiceSet: [
        { prompt: "In which direction does RNA polymerase build RNA?", answer: "5' to 3'" },
        { prompt: "Which strand of the structural gene has the same sequence as the RNA, apart from T for U?", answer: "The coding strand" },
        { prompt: "What would happen to the template and coding strands if the promoter and terminator swapped places?", answer: "The two strands would swap roles" },
      ],
      pyqExampleId: "bc3b7468-67de-4ddf-8cd5-6f6cfe856091",
      traps: [
        {
          title: "Transcription, not translation or transduction",
          body: "DNA to RNA is transcription; DNA to DNA is replication; mRNA to protein is translation. Transduction is a different word altogether and is a distractor here.",
        },
        {
          title: "The coding strand is not read",
          body: "The coding strand is displaced and codes for nothing; the template strand, 3' to 5', is the one read. The names sound backwards, so learn them as a pair.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-cistron",
      name: "The gene, the cistron and split genes",
      intuition:
        "A gene is easy to point at but hard to mark off, because a protein's message is often broken into pieces with junk in between, and switches outside the message also shape the trait.",
      definition:
        "- A **gene** is the functional unit of inheritance. A DNA stretch coding for a tRNA or an rRNA is also a gene.\n" +
        "- A **cistron** is a segment of DNA coding for one **polypeptide**. A structural gene is **monocistronic** (mostly in eukaryotes) or **polycistronic** (mostly in bacteria).\n" +
        "- Eukaryotic genes are **split**: coding sequences, **exons**, are broken up by **introns**, which do not appear in the mature RNA.\n" +
        "- Promoter and regulatory sequences also affect a character, so they are loosely called **regulatory genes**, though they code for no RNA or protein.\n" +
        "- **Seymour Benzer** studied the fine structure of a gene in the rII region of phage T4 and named three units: **cistron** (unit of function), **muton** (smallest unit of mutation) and **recon** (smallest unit of recombination). Bihar asked this in 2025; the present NCERT book defines the cistron but does not name Benzer or the other two terms, so give it a quick read only.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Cistron", "A DNA segment coding for one polypeptide (Benzer's unit of function)"], noteAmber: "Board 2025 asked who named muton, cistron and recon." },
          { cells: ["Muton", "The smallest unit that can mutate"] },
          { cells: ["Recon", "The smallest unit that can recombine"] },
          { cells: ["Exon", "A coding sequence that stays in the mature RNA"] },
          { cells: ["Intron", "An intervening sequence removed before the RNA is used"] },
        ],
      },
      selfCheckExample: {
        prompt: "The lac operon has three structural genes copied into one mRNA. Is it monocistronic or polycistronic?",
        steps: [
          "Each structural gene codes for its own polypeptide, so each is a cistron.",
          "Three cistrons in one transcript make it polycistronic, which is common in bacteria.",
        ],
        answer: "Polycistronic",
      },
      practiceSet: [
        { prompt: "Which sequences of a split gene appear in the mature RNA?", answer: "Exons" },
        { prompt: "Are eukaryotic structural genes mostly monocistronic or polycistronic?", answer: "Monocistronic" },
      ],
      pyqExampleId: "f0b95d10-d4db-4f77-85db-ca9417fa0003",
      traps: [
        {
          title: "Benzer, not Bateson",
          body: "Seymour Benzer named the muton, cistron and recon. Bateson coined the word genetics, and Ingram and Lederberg worked on other problems; they are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-polymerases",
      name: "One polymerase in bacteria, three in eukaryotes",
      intuition:
        "A small workshop has one worker who does every job. A big factory splits the jobs among specialists. Bacteria are the workshop; the eukaryotic nucleus is the factory with three RNA polymerases.",
      definition:
        "- In bacteria **one DNA-dependent RNA polymerase** makes all three RNAs: **mRNA** (the template), **tRNA** (brings amino acids and reads the code) and **rRNA** (structural and catalytic role in translation).\n" +
        "- Bacterial RNA polymerase can itself only **elongate**. It joins the initiation factor (**sigma**) to start and the termination factor (**rho**) to stop.\n" +
        "- In bacteria transcription and translation can be **coupled**, since there is no nucleus to separate them and mRNA needs no processing.\n" +
        "- The eukaryotic nucleus has at least **three RNA polymerases**, besides those of the organelles.",
      table: {
        columns: ["Eukaryotic enzyme", "What it transcribes"],
        rows: [
          { cells: ["RNA polymerase I", "rRNAs: 28S, 18S and 5.8S"] },
          { cells: ["RNA polymerase II", "The precursor of mRNA, hnRNA"] },
          { cells: ["RNA polymerase III", "tRNA, 5S rRNA and snRNAs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A eukaryotic cell is making a new transfer RNA. Which RNA polymerase does the work?",
        steps: [
          "Polymerase I makes the large rRNAs and polymerase II makes hnRNA.",
          "tRNA, with 5S rRNA and snRNAs, is the work of polymerase III.",
        ],
        answer: "RNA polymerase III",
      },
      practiceSet: [
        { prompt: "Which eukaryotic RNA polymerase makes hnRNA?", answer: "RNA polymerase II" },
        { prompt: "Which factor helps bacterial RNA polymerase stop transcription?", answer: "The rho factor" },
        { prompt: "Why can translation begin before transcription ends in bacteria?", answer: "There is no nucleus between them and the mRNA needs no processing" },
      ],
      pyqExampleId: "fb14a9cb-707d-4ce3-b0a0-31312243b6b3",
      traps: [
        {
          title: "5S rRNA is not made by polymerase I",
          body: "Polymerase I makes the 28S, 18S and 5.8S rRNAs. The small 5S rRNA is made by polymerase III, with tRNA. A plain 'RNA polymerase' option fits bacteria, not a eukaryote's rRNA.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-splicing",
      name: "Processing hnRNA: splicing, capping and tailing",
      intuition:
        "The first copy of a eukaryotic gene is a rough draft with useless paragraphs in it. The cell cuts out those paragraphs, joins the useful ones, and adds a cover at the front and a long tail at the back before the message leaves the nucleus.",
      definition:
        "- The **primary transcript** (hnRNA) carries both exons and introns and does **not work** as it is.\n" +
        "- **Splicing**: the **introns are removed** and the **exons are joined** in a defined order.\n" +
        "- **Capping**: an unusual nucleotide, **methyl guanosine triphosphate**, is added at the **5' end**.\n" +
        "- **Tailing**: **200-300 adenylate residues** are added at the **3' end**, without a template.\n" +
        "- The fully processed hnRNA, now **mRNA**, leaves the nucleus for translation.\n" +
        "- Split genes are thought to be an ancient feature, and splicing points to the RNA world.",
      table: {
        columns: ["Step", "End of the RNA", "What happens"],
        rows: [
          { cells: ["Capping", "5' end", "Methyl guanosine triphosphate is added"] },
          { cells: ["Tailing", "3' end", "200-300 adenylate residues added without a template"] },
          { cells: ["Splicing", "Along the whole transcript", "Introns cut out, exons joined in order"] },
        ],
      },
      selfCheckExample: {
        prompt: "A primary transcript has four exons and three introns. How many pieces are removed by splicing, and how many are joined?",
        steps: [
          "Splicing removes every intron, so three pieces are cut out.",
          "The four exons are joined in their order to give the coding part of the mRNA.",
        ],
        answer: "Three introns removed; four exons joined",
      },
      practiceSet: [
        { prompt: "What is added at the 5' end of hnRNA?", answer: "Methyl guanosine triphosphate (the cap)" },
        { prompt: "Which residues form the tail at the 3' end?", answer: "Adenylate residues" },
        { prompt: "Does a bacterial mRNA need splicing before translation?", answer: "No, it needs no processing" },
      ],
      pyqExampleId: "236ea8f7-8c04-4b0f-935c-d7051847e8ee",
      traps: [
        {
          title: "Cap at 5', tail at 3'",
          body: "Capping is at the 5' end and tailing at the 3' end. Swapping the ends, or calling the removal of introns 'capping', loses the mark.",
        },
        {
          title: "Introns go, exons stay",
          body: "The exons are the expressed parts and stay in the mRNA. A student who writes that exons are removed has reversed splicing.",
        },
      ],
    },
  ],
};
