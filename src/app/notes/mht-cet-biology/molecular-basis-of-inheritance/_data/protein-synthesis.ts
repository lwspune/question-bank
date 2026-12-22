import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_PROTEIN_SYNTHESIS_NOTE: SubtopicNote = {
  subtopicName: "Protein Synthesis",
  title: "Protein Synthesis: Transcription, the Genetic Code and Translation",
  oneLineDefinition:
    "How a gene is copied into RNA, how hnRNA is trimmed into mRNA, the properties of the triplet genetic code and who found them, how to read codons from a DNA strand, and how the ribosome and tRNA build a polypeptide.",
  whyItMatters:
    "22 questions, the most of any page in the chapter: four from the two 9 April 2025 shifts and eighteen from the 2026 shifts. The genetic code alone is seven of them (wobble and degeneracy twice, non-ambiguity, universality, three bases for one amino acid, a pick the true features item and Crick's frame shift proof). The rest ask the ribosome's P, A and E sites, the DHU arm, the ribozyme, the first step of initiation, splicing, capping and tailing, the promoter and the coding strand, and reading codons.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-transcription",
      name: "Transcription: the unit and the two strands",
      visualizationSlug: "imat-transcription",
      intuition:
        "Only one strand of the gene is read, the template. The RNA made from it is complementary to the template, so it ends up with the same letters as the other strand, the coding strand, except that U stands in for T. The promoter is the start sign where RNA polymerase lands; the terminator is the stop sign.",
      definition:
        "**Central dogma** (F.H.C. Crick, 1958): DNA → RNA → protein. **Transcription** copies the information of **one** DNA strand into RNA, catalysed by **RNA polymerase**. In eukaryotes it happens in the **nucleus**.\n\n" +
        "A **transcription unit** has three parts:\n" +
        "- **Promoter:** towards the **5' end** (upstream) of the structural gene; the **binding site for RNA polymerase**. In prokaryotes the enzyme finds it with its **sigma factor**.\n" +
        "- **Structural gene:** two strands of opposite polarity. The **template (antisense) strand** has **3' → 5'** polarity and is copied. The **coding (sense) strand** has **5' → 3'** polarity; its sequence is the **same as the RNA**, with uracil for thymine, and **complementary** to the template.\n" +
        "- **Terminator:** at the **3' end of the coding strand** (downstream); it marks the end of transcription.\n\n" +
        "After binding the promoter, **RNA polymerase** moves along and causes **local unwinding** of the DNA. Bacteria have **one** RNA polymerase; eukaryotes have three: **I** (rRNA), **II** (mRNA, hnRNA), **III** (tRNA, snRNA). In *E. coli* the **rho factor** can stop transcription. A **cistron** is a DNA segment coding one polypeptide.",
      table: {
        columns: ["Part", "Where", "Job"],
        rows: [
          { cells: ["Promoter", "5' end, upstream", "Binding site for RNA polymerase"], pyqExampleId: "73cd9ec0-898c-4c0f-9978-766b8c469344" },
          { cells: ["Template strand", "3' to 5' polarity", "Copied into RNA (antisense)"] },
          { cells: ["Coding strand", "5' to 3' polarity", "Same sequence as RNA, T for U (sense)"] },
          { cells: ["Terminator", "3' end of coding strand, downstream", "Ends transcription"] },
          { cells: ["RNA polymerase", "Moves along the gene", "Unwinds DNA locally and makes RNA"], pyqExampleId: "fc4216fa-852a-4d1c-a06a-bee90faddd2a" },
        ],
      },
      pyqExampleId: "a08013be-5749-48a0-a04c-85654f327d10",
      selfCheckExample: {
        prompt: "The template strand of a gene reads 3' GCA TTA 5'. Write the coding strand and the RNA made from this stretch.",
        steps: [
          "The coding strand is complementary to the template and runs 5' to 3': 5' CGT AAT 3'.",
          "The RNA has the coding strand's sequence with U in place of T.",
        ],
        answer: "Coding strand 5' CGT AAT 3'; RNA 5' CGU AAU 3'.",
      },
      practiceSet: [
        { prompt: "Which RNA polymerase of eukaryotes transcribes tRNA and snRNA?", answer: "RNA polymerase III" },
        { prompt: "Which strand of DNA is also called the antisense strand?", answer: "The template strand" },
        { prompt: "What stops transcription in E. coli in some genes?", answer: "The rho factor" },
        { prompt: "What is a cistron?", answer: "A segment of DNA that codes for one polypeptide" },
      ],
      traps: [
        {
          title: "Same as RNA, complementary to the template",
          body: "The coding strand has the **same** sequence as the RNA (T for U) and is **complementary** to the template, with 5' → 3' polarity. An option saying it is the same as the template strand is the false one.",
        },
        {
          title: "RNA polymerase, not DNA polymerase",
          body: "The promoter binds **RNA polymerase**, and the same enzyme opens the helix during transcription. Helicase and DNA polymerase belong to replication; a hurried student picks them because they sound right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-hnrna-processing",
      name: "Processing hnRNA: splicing, capping and tailing",
      intuition:
        "A eukaryotic gene is like a sentence broken up by meaningless filler. The first RNA copy keeps the filler (introns). Before it can be used, the filler is cut out, the useful parts (exons) are stuck together, a protective cap goes on the front and a tail of A's on the back.",
      definition:
        "In eukaryotes the first copy, the **primary transcript** or **hnRNA** (heterogeneous nuclear RNA), is not functional. It has **exons** (coding, expressed sequences) and **introns** (non-coding). Processing makes mRNA:\n" +
        "- **Splicing:** **introns are removed** and exons joined in order.\n" +
        "- **Capping:** **methylated guanosine triphosphate** is added at the **5' end**.\n" +
        "- **Tailing (polyadenylation):** a string of adenylate residues, the **poly A tail**, is added at the **3' end**.\n" +
        "- The mRNA then leaves the nucleus through a nuclear pore.\n\n" +
        "Introns are **transcribed but not translated**; exons code for the **protein**. Bacterial mRNA needs no processing because bacterial genes have no introns.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Exons", "Coding (expressed) sequences, kept in mRNA"], pyqExampleId: "45b6760a-d36b-4d76-89b6-043b4cd52cb3" },
          { cells: ["Introns", "Non-coding; transcribed, then spliced out"] },
          { cells: ["Splicing", "Removal of introns"], pyqExampleId: "16c7f58c-7855-476a-a293-46463b12e7c0" },
          { cells: ["Capping", "Methylated GTP added at the 5' end"] },
          { cells: ["Tailing", "Polyadenylation at the 3' end"] },
        ],
      },
      pyqExampleId: "789bc771-bcaa-4945-a4a0-906886f5c72b",
      selfCheckExample: {
        prompt: "An hnRNA has three exons of 120, 90 and 60 bases and two introns of 200 and 150 bases. How many bases of it remain in the mature mRNA, leaving out the cap and tail?",
        steps: [
          "Splicing removes both introns.",
          "Only the exons stay: 120 + 90 + 60.",
        ],
        answer: "270 bases.",
      },
      practiceSet: [
        { prompt: "What is added at the 5' end of hnRNA during processing?", answer: "A cap of methylated guanosine triphosphate" },
        { prompt: "What is another name for tailing of hnRNA?", answer: "Polyadenylation" },
        { prompt: "Why does bacterial mRNA need no splicing?", answer: "Bacterial genes have no introns" },
        { prompt: "What is the primary transcript of a eukaryotic gene called?", answer: "hnRNA (heterogeneous nuclear RNA)" },
      ],
      traps: [
        {
          title: "Cap at 5', tail at 3'",
          body: "The cap goes on the **5' end** and the poly A tail on the **3' end**. In a match the columns, a hurried student swaps them.",
        },
        {
          title: "Introns are transcribed",
          body: "An intron is copied into hnRNA and only then cut out. So \"transcribed but not translated\" is the **intron**, not the exon, the codon or the cistron.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-genetic-code",
      name: "The genetic code: properties and who found them",
      intuition:
        "Four letters have to name twenty amino acids. Single letters give only 4 words and pairs only 16, but triplets give 64, more than enough. That is why the code is read three letters at a time, and why several triplets can share one amino acid.",
      definition:
        "The **genetic code** is the set of base sequences (codons) that stand for each amino acid. A **codon** of **three bases** specifies **one amino acid**.\n\n" +
        "**Who found what:**\n" +
        "- **G. Gamow (1954):** argued the code must be a triplet (4³ = 64).\n" +
        "- **F.H.C. Crick (1961):** first evidence of a triplet code, using **frame shift mutations**.\n" +
        "- **Nirenberg and Matthaei:** a synthetic poly U mRNA made a chain of phenylalanine, so **UUU = phenylalanine**.\n" +
        "- **Har Gobind Khorana:** made mRNAs with known repeats; CUC UCU repeats gave leucine and serine alternately.\n" +
        "- **Nirenberg, Matthaei and Ochoa** finally worked out all 64 codons. Watson and Crick gave the double helix, not the code.\n\n" +
        "**Properties:**\n" +
        "- **Triplet:** three bases per codon.\n" +
        "- **Polarity:** read in a fixed direction, 5' → 3'.\n" +
        "- **Non-overlapping:** each base belongs to one codon only.\n" +
        "- **Commaless:** no gap between codons.\n" +
        "- **Degenerate:** some amino acids have more than one codon, usually differing in the third base; explained by the **wobble hypothesis**.\n" +
        "- **Universal:** a codon means the same amino acid in nearly all organisms, bacteria to humans.\n" +
        "- **Non-ambiguous:** one codon never codes two different amino acids.",
      table: {
        columns: ["Property", "What it means", "Exam wording"],
        rows: [
          { cells: ["Triplet", "Three bases specify one amino acid", "Three successive bases, one amino acid"], pyqExampleId: "f342b799-4258-404e-978a-233890f765df" },
          { cells: ["Degenerate", "One amino acid, several codons", "Explained by the wobble hypothesis"], pyqExampleId: "a1c97743-bf8a-47f2-bbc0-035844846cf2" },
          { cells: ["Non-ambiguous", "One codon, one amino acid only", "Two amino acids never share a codon"], pyqExampleId: "4559219d-cbe9-46f6-b722-73f0f4af8d48" },
          { cells: ["Universal", "Same meaning in prokaryotes and eukaryotes", "GGA is glycine in every cell"], pyqExampleId: "4d33a7b6-1ffc-4144-970b-949d5a43b23b" },
          { cells: ["Non-overlapping", "Each base read once", "Six bases give two amino acids"] },
          { cells: ["Frame shift proof", "Triplet nature first shown", "F.H.C. Crick, 1961"], pyqExampleId: "a9f4c7c5-955c-40de-9d4e-fe5e4227748f" },
        ],
      },
      pyqExampleId: "a43e64a7-a944-4dde-9a0e-ac9a36ae3e25",
      selfCheckExample: {
        prompt: "An mRNA stretch has 12 bases with no stop codon. How many amino acids does it code if the code is non-overlapping, and how many would it code if the code were overlapping?",
        steps: [
          "Non-overlapping: each base is used once, so 12 ÷ 3 = 4 codons.",
          "Overlapping: a new codon would start at every base that still has two bases after it, so 12 minus 2 = 10 codons.",
        ],
        answer: "4 amino acids (non-overlapping); 10 if it were overlapping.",
      },
      practiceSet: [
        { prompt: "Which codon was the first to be deciphered, and for which amino acid?", answer: "UUU, for phenylalanine" },
        { prompt: "Who first argued that the genetic code must be a triplet?", answer: "G. Gamow (1954)" },
        { prompt: "Which property of the code means there is no gap between successive codons?", answer: "It is commaless" },
        { prompt: "Which Indian born scientist made mRNAs with known repeated sequences to read the code?", answer: "Dr Har Gobind Khorana" },
      ],
      traps: [
        {
          title: "Degenerate is not ambiguous",
          body: "**Degenerate:** one amino acid, many codons (true of the code). **Ambiguous:** one codon, many amino acids (never true). The wobble hypothesis explains **degeneracy**; a hurried student picks non-ambiguity or universality.",
        },
        {
          title: "Crick proved the triplet, Watson and Crick did not decipher the code",
          body: "Crick's frame shift work showed the code is a triplet. The codons themselves were read by Nirenberg, Matthaei, Khorana and Ochoa. A statement crediting Watson and Crick with deciphering the code is false.",
        },
        {
          title: "Non-overlapping, but it does have polarity",
          body: "The code is **not** overlapping, yet it **is** read in one fixed direction. In a pick the correct statements item, polarity is true and overlapping is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbmb-codons",
      name: "Reading codons from DNA and counting bases",
      intuition:
        "Go from the template strand to mRNA by pairing (A gives U, T gives A, G gives C, C gives G). Then cut the mRNA into threes from AUG and look each triplet up. The anticodon is simply the pairing partner of the codon. Counting is easy too: every amino acid needs one codon, plus one stop codon at the end.",
      definition:
        "- **mRNA from the template strand:** pair each base (A → U, T → A, G → C, C → G); the mRNA runs 5' → 3'.\n" +
        "- **mRNA from the coding strand:** copy it and change T to U.\n" +
        "- **Codon** on mRNA, **anticodon** on tRNA: the anticodon is **complementary to the mRNA codon** (codon 5' AUG 3', anticodon 3' UAC 5'). The matching triplet on DNA is the **codogen**.\n" +
        "- **AUG** (methionine) is the **start** codon; **UAA, UAG and UGA** are **stop** codons, code for no amino acid and have no tRNA.\n" +
        "- 64 codons in all; **61** code for amino acids.\n" +
        "- Codons worth knowing: UUU phenylalanine; CUU, CUC, CUA, CUG leucine; UCU, UCC, UCA, UCG serine; GGA glycine; CCU proline; GAA glutamic acid.",
      formula: {
        label: "Codons and mRNA bases for a polypeptide",
        latex: "\\text{codons} = n + 1,\\qquad \\text{coding bases of mRNA} = 3(n + 1)",
        symbols: [
          { symbol: "n", meaning: "number of amino acids in the polypeptide" },
          { symbol: "+ 1", meaning: "the stop codon, which codes for no amino acid" },
        ],
      },
      authoredExample: {
        prompt: "The template strand of a gene reads 3' TAC GGA CTT ATT 5'. Write the mRNA, the anticodons of the tRNAs that read it, and the amino acids it codes.",
        steps: [
          "Pair each base: TAC → AUG, GGA → CCU, CTT → GAA, ATT → UAA. mRNA: 5' AUG CCU GAA UAA 3'.",
          "Anticodons pair with the codons: 3' UAC 5', 3' GGA 5', 3' CUU 5'. UAA is a stop codon and has no tRNA.",
          "AUG = methionine, CCU = proline, GAA = glutamic acid, UAA = stop.",
          "Check the count: 3 amino acids need 3 + 1 = 4 codons, or 12 bases. The mRNA has 12.",
        ],
        answer: "mRNA 5' AUG CCU GAA UAA 3'; a chain of methionine, proline and glutamic acid.",
      },
      pyqExampleId: "08d30c93-b0fb-4e0b-9e2e-e4895702db4a",
      selfCheckExample: {
        prompt: "How many coding bases of mRNA, from the start codon to the stop codon, are needed for a polypeptide of 120 amino acids?",
        steps: ["Codons = 120 + 1 = 121.", "Bases = 3 × 121."],
        answer: "363 bases.",
      },
      practiceSet: [
        { prompt: "A coding strand reads 5' GCA TTC 3'. What is the mRNA?", answer: "5' GCA UUC 3'" },
        { prompt: "An mRNA codon is 5' GAU 3'. What is the anticodon on its tRNA?", answer: "3' CUA 5'" },
        { prompt: "Of the 64 codons, how many code for amino acids?", answer: "61" },
        { prompt: "Which amino acid does the start codon AUG code for in eukaryotes?", answer: "Methionine" },
      ],
      traps: [
        {
          title: "The anticodon pairs with mRNA, not DNA",
          body: "The anticodon of tRNA is complementary to the **codon on mRNA**. A hurried student picks DNA because mRNA and DNA both carry the message.",
        },
        {
          title: "UGA stops, AUG starts",
          body: "UAA, UAG and **UGA** are the three stop codons. AUG starts a chain and is not a stop codon. Read the letters slowly: UGA and AUG use the same three bases.",
        },
        {
          title: "Leucine CU_, serine UC_",
          body: "Leucine codons begin **CU** and serine codons begin **UC**. Swapping the order of the two letters swaps the answer, and both orders are always in the options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-translation",
      name: "Translation: tRNA, the ribosome and its sites",
      visualizationSlug: "imat-translation",
      intuition:
        "The ribosome is a reading machine with three parking bays for tRNA. A loaded tRNA parks in the A bay, its amino acid is handed on to the chain in the P bay, the ribosome shifts one codon along, and the empty tRNA drives out through the E bay.",
      definition:
        "**Translation** builds a polypeptide on **ribosomes** in the **cytoplasm**, using amino acids, mRNA, tRNA, ATP, **Mg²⁺** and enzymes.\n" +
        "- **tRNA** is the **adapter**: it reads the codon and carries the amino acid. Cloverleaf in 2D, inverted L in 3D.\n" +
        "- A ribosome has one site for mRNA and three for tRNA: **P** (peptidyl tRNA), **A** (aminoacyl tRNA), **E** (exit).\n\n" +
        "**Initiation:**\n" +
        "- Amino acids are activated with ATP.\n" +
        "- The very first step on the ribosome: the **small subunit binds the mRNA** at its 5' end.\n" +
        "- The initiator tRNA (anticodon UAC) pairs with **AUG**; it carries methionine (formyl methionine in prokaryotes).\n" +
        "- The **large subunit** joins with Mg²⁺. The initiator tRNA sits at the **P site**; the A site is empty.\n\n" +
        "**Elongation:** a **charged tRNA** enters at the **A site** (codon recognition); a **peptide bond** forms, catalysed by a **ribozyme** (peptidyl transferase, an RNA enzyme); the ribosome **translocates**; the **uncharged tRNA** leaves from the **E site**.\n\n" +
        "**Termination:** a stop codon reaches the A site, a **release factor** binds, the polypeptide is set free and the subunits separate.",
      table: {
        columns: ["Part", "Role"],
        rows: [
          { cells: ["A site", "Receives the charged (aminoacyl) tRNA"] },
          { cells: ["P site", "Holds the peptidyl tRNA with the growing chain"], pyqExampleId: "48415d36-fb30-4ee0-b9f5-271107bb28dc" },
          { cells: ["E site", "Exit for the uncharged tRNA"] },
          { cells: ["Ribozyme (peptidyl transferase)", "Catalyses the peptide bond"], pyqExampleId: "e336828a-ce88-465c-a6ad-0114deb8658a" },
          { cells: ["Small subunit", "Binds mRNA first, at its 5' end"], pyqExampleId: "aea0a2c5-8684-42a6-82d6-9f1af84a5e1e" },
          { cells: ["tRNA anticodon loop", "Codon recognition site"] },
          { cells: ["tRNA CCA 3' end", "Amino acid binding (acceptor) site"] },
          { cells: ["tRNA DHU arm", "Amino acid recognition site, where the attaching enzyme binds"], pyqExampleId: "4f958dc1-efa0-4736-b6a9-379e61254565" },
        ],
      },
      pyqExampleId: "325dc059-5ddb-408b-9a6b-acd02665334b",
      selfCheckExample: {
        prompt: "Put these in order: the large subunit joins; the small subunit binds mRNA; the second charged tRNA enters; the initiator tRNA pairs with AUG.",
        steps: [
          "The small subunit binds the mRNA first.",
          "The initiator tRNA pairs with AUG.",
          "The large subunit joins, and the initiator tRNA sits at the P site.",
          "The second charged tRNA enters the empty A site.",
        ],
        answer: "Small subunit binds mRNA, initiator tRNA pairs with AUG, large subunit joins, second tRNA enters.",
      },
      practiceSet: [
        { prompt: "Which ion is needed for the two ribosomal subunits to join?", answer: "Mg²⁺" },
        { prompt: "Why is tRNA called an adapter molecule?", answer: "It reads the codon and also carries the matching amino acid" },
        { prompt: "What ends translation when a stop codon reaches the A site?", answer: "A release factor binds the stop codon" },
        { prompt: "What is the shape of tRNA in three dimensions?", answer: "An inverted L" },
      ],
      traps: [
        {
          title: "In at A, out at E",
          body: "The charged tRNA enters at **A** and the empty tRNA leaves from **E**. A hurried student picks A and P, because the chain moves to P; but P is not where tRNA is released.",
        },
        {
          title: "The small subunit binds first",
          body: "The ribosome does not arrive whole. The **small subunit** binds the mRNA first; the large subunit joins later. Binding of tRNA to AUG comes after.",
        },
        {
          title: "Recognition is not binding",
          body: "On tRNA the **CCA end binds** the amino acid, while the **DHU arm** is the **recognition** site. The anticodon recognises the codon, not the amino acid.",
        },
      ],
    },
  ],
};
