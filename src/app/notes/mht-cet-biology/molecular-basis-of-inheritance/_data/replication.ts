import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_REPLICATION_NOTE: SubtopicNote = {
  subtopicName: "DNA Replication",
  title: "DNA Replication: Meselson and Stahl, the Enzymes and the Two Strands",
  oneLineDefinition:
    "How DNA copies itself semiconservatively, how Meselson and Stahl proved it with heavy nitrogen and caesium chloride, which enzyme does which job in what order, and why one new strand grows smoothly while the other grows in Okazaki fragments.",
  whyItMatters:
    "Eleven questions: one from 9 April 2025 Shift II and ten from the 2026 shifts. Four are on the enzymes (the order helicase, polymerase, ligase, gyrase; a match of enzyme to job; which protein stops the strands rejoining; which enzyme forms the double helix), three on Meselson and Stahl (the isotope, 6M CsCl, the density gradient) and four on templates, Okazaki fragments, the 5' to 3' rule and the replicon.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbmb-meselson-stahl",
      name: "Semiconservative replication: Meselson and Stahl",
      intuition:
        "If each daughter DNA keeps one old strand, then a heavy DNA copied once in light nitrogen gives only half heavy molecules. Copy again and the two old heavy strands are still there, each now paired in a hybrid, while every other molecule is fully light. Counting the bands proves the model.",
      definition:
        "**Semiconservative replication:** each daughter DNA has **one parental strand and one new strand**. It happens in the **S phase** of interphase.\n\n" +
        "**Meselson and Stahl (1958):**\n" +
        "- Grew *E. coli* for many generations in **¹⁵N** (heavy nitrogen), so all its DNA was heavy.\n" +
        "- Moved the cells to **¹⁴N** (normal nitrogen) and took samples after each generation (about 20 minutes).\n" +
        "- Separated the DNA by **equilibrium density gradient centrifugation** in **6M CsCl** (caesium chloride). The density of 6M CsCl is **almost equal** to that of DNA, so each kind of DNA settles as a band at its own density.\n\n" +
        "**Results:** generation 0, one heavy band; generation 1, one **hybrid** band only; generation 2, **hybrid and light** bands in equal amounts.",
      formula: {
        label: "DNA molecules after n generations in light nitrogen",
        latex: "\\text{total} = 2^{n},\\qquad \\text{hybrid} = 2,\\qquad \\text{light} = 2^{n}-2",
        symbols: [
          { symbol: "n", meaning: "generations in ¹⁴N, starting from one fully heavy DNA (n at least 1)" },
          { symbol: "hybrid", meaning: "molecules with one ¹⁵N strand and one ¹⁴N strand" },
        ],
      },
      authoredExample: {
        prompt: "One fully heavy DNA molecule replicates for three generations in ¹⁴N medium. How many molecules are hybrid and how many are light, and what percentage is hybrid?",
        steps: [
          "Total molecules = 2³ = 8.",
          "The two old ¹⁵N strands are never lost, and each sits in its own hybrid molecule: 2 hybrid.",
          "Light = 8 minus 2 = 6.",
          "Hybrid share = 2 ÷ 8 = 25%.",
        ],
        answer: "2 hybrid, 6 light; 25% hybrid.",
      },
      pyqExampleId: "dc05e114-51dd-441c-8b47-afa56245628f",
      selfCheckExample: {
        prompt: "Heavy DNA replicates for four generations in ¹⁴N. What is the ratio of light to hybrid molecules?",
        steps: ["Total = 2⁴ = 16.", "Hybrid = 2, so light = 14.", "Light : hybrid = 14 : 2."],
        answer: "7 : 1.",
      },
      practiceSet: [
        { prompt: "After one generation in ¹⁴N, which band or bands appear?", answer: "Only the hybrid band" },
        { prompt: "After two generations in ¹⁴N, what is the ratio of hybrid to light DNA?", answer: "1 : 1" },
        { prompt: "One heavy DNA molecule replicates five times in ¹⁴N. How many daughter molecules are fully light?", answer: "30 (32 minus 2)" },
        { prompt: "Which technique did Meselson and Stahl use to separate heavy from light DNA?", answer: "Equilibrium density gradient centrifugation in caesium chloride" },
      ],
      traps: [
        {
          title: "Hybrid stays at two",
          body: "However many generations pass, a single heavy DNA leaves exactly **two** hybrid molecules. A hurried student halves the hybrid count each generation; it is the **share** that halves, not the number.",
        },
        {
          title: "¹⁵N, not ³²P",
          body: "³²P and ³⁵S belong to Hershey and Chase. Meselson and Stahl used the heavy isotope of **nitrogen**, which goes into the bases of DNA.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-replication-enzymes",
      name: "The enzymes of replication, in order",
      visualizationSlug: "imat-replication-fork",
      intuition:
        "Think of a zip. Someone has to open it (helicase), hold the two sides apart (SSB proteins), ease the twisting ahead (gyrase), lay the new teeth (polymerase), glue the short pieces (ligase), and finally twist the finished zip back into a coil (gyrase again).",
      definition:
        "Replication in the order the CET asks:\n" +
        "- **Activation:** dAMP, dGMP, dCMP, dTMP are turned into triphosphates (dATP and the rest) by ATP with the enzyme **phosphorylase**.\n" +
        "- **Origin:** replication starts at a fixed point, the origin.\n" +
        "- **Unwinding:** **helicase** breaks the hydrogen bonds and opens a Y shaped **replication fork**. **SSB proteins** (single strand binding) stop the strands from rejoining. A **topoisomerase** relieves the strain of unwinding.\n" +
        "- **New strands:** an **RNA primer** starts each one; **DNA polymerase** adds nucleotides.\n" +
        "- **Okazaki fragments** are joined by **DNA ligase**.\n" +
        "- RNA primers are **removed by DNA polymerase** and the gaps filled with DNA (DNA polymerase I in prokaryotes).\n" +
        "- Finally **DNA gyrase**, a topoisomerase, **forms the double helix** of each daughter DNA.",
      table: {
        columns: ["Enzyme or protein", "Job", "Order"],
        rows: [
          { cells: ["Phosphorylase", "Activates nucleotides into triphosphates", "Before replication starts"] },
          { cells: ["DNA helicase", "Unwinds DNA, breaks hydrogen bonds", "First, opens the fork"] },
          {
            cells: ["SSB proteins", "Keep separated strands from rejoining", "Along with helicase"],
            pyqExampleId: "2c97814a-aec5-4184-b86d-9e50f7ecb26a",
          },
          { cells: ["DNA polymerase", "Builds new strands; removes RNA primers", "Second, after helicase"], pyqExampleId: "ead8a197-e031-4611-873f-8eecf962c5c9" },
          { cells: ["DNA ligase", "Joins Okazaki fragments", "Third, after polymerase"] },
          {
            cells: ["DNA gyrase (topoisomerase)", "Forms the double helix of daughter DNA", "Last of all"],
            pyqExampleId: "99f1d627-a7ce-4704-a9da-4efde1b10914",
          },
        ],
      },
      pyqExampleId: "4dd9768b-f52f-4ee3-9b84-53f88a38a3e9",
      selfCheckExample: {
        prompt: "A cell lacks working DNA ligase. Which strand will be left in pieces, and why?",
        steps: [
          "Ligase joins Okazaki fragments.",
          "Okazaki fragments are made only on the lagging template.",
          "The leading strand is made in one piece and needs no joining.",
        ],
        answer: "The lagging strand stays as unjoined Okazaki fragments.",
      },
      practiceSet: [
        { prompt: "Which enzyme breaks the hydrogen bonds between the two strands of DNA?", answer: "DNA helicase" },
        { prompt: "Which enzyme joins Okazaki fragments?", answer: "DNA ligase" },
        { prompt: "Which enzyme activates dAMP, dGMP, dCMP and dTMP before replication?", answer: "Phosphorylase" },
        { prompt: "What starts each new DNA strand, since DNA polymerase cannot begin on its own?", answer: "A short RNA primer" },
      ],
      traps: [
        {
          title: "Ligase joins, gyrase coils",
          body: "A hurried student picks **ligase** for forming the double helix. Ligase only seals Okazaki fragments. The last step, coiling each daughter DNA into a double helix, is done by **DNA gyrase** (a topoisomerase).",
        },
        {
          title: "SSB proteins hold, helicase opens",
          body: "Helicase separates the strands; it does not keep them apart. Preventing the strands from coiling back is the job of **SSB proteins**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-leading-lagging",
      name: "Templates, leading and lagging strands, and the replicon",
      intuition:
        "DNA polymerase can only build in one direction, 5' to 3'. The two old strands run in opposite directions, so on one of them the polymerase can follow the opening fork smoothly, while on the other it has to keep starting again and work backwards in short pieces.",
      definition:
        "- Each separated parent strand acts as a **template** for a new complementary strand.\n" +
        "- New strands are always made in the **5' to 3' direction**, on **both** templates.\n" +
        "- **Leading strand:** made **continuously**, **towards** the replication fork.\n" +
        "- **Lagging strand:** made **discontinuously**, as short **Okazaki fragments**, each built **away** from the fork, then joined by ligase.\n" +
        "- The template with a free 3' end is the leading template; the one with a free 5' end is the lagging template.\n" +
        "- A **replicon** is the unit of DNA in which replication occurs: **one** in prokaryotes, **many** in eukaryotes.\n" +
        "- Replication copies itself (an **autocatalytic** function of DNA); making RNA is **heterocatalytic**.",
      table: {
        columns: ["Feature", "Leading strand", "Lagging strand"],
        rows: [
          { cells: ["How it is made", "Continuously", "In Okazaki fragments"], pyqExampleId: "230dd9de-afa4-4c78-83c3-93f6693cabfd" },
          { cells: ["Direction relative to the fork", "Towards the fork", "Away from the fork"] },
          { cells: ["Direction of synthesis", "5' to 3'", "5' to 3'"] },
          { cells: ["Needs ligase", "No", "Yes, to join fragments"] },
        ],
      },
      pyqExampleId: "49ff23a1-b336-4a07-af4f-7dbaef558874",
      selfCheckExample: {
        prompt: "A bacterium and a human cell are both copying their DNA. Which one uses many replicons, and why does that help?",
        steps: [
          "Prokaryotes have one replicon; eukaryotes have many.",
          "Human DNA is far longer, so copying from many origins at once finishes in time.",
        ],
        answer: "The human (eukaryotic) cell, so its very long DNA is copied from many points at once.",
      },
      practiceSet: [
        { prompt: "In which phase of the cell cycle does DNA replicate in eukaryotes?", answer: "The S phase of interphase" },
        { prompt: "Name the short pieces in which the lagging strand is made.", answer: "Okazaki fragments" },
        { prompt: "How many replicons does a prokaryotic DNA have?", answer: "One" },
        { prompt: "What does each separated parent strand act as during replication?", answer: "A template" },
      ],
      traps: [
        {
          title: "5' to 3' on both templates",
          body: "A hurried student picks \"5' to 3' on the leading, 3' to 5' on the lagging\". DNA polymerase works **only 5' to 3'**. The lagging strand is still made 5' to 3', just in pieces.",
        },
        {
          title: "One replicon is the bacterium",
          body: "Swapping the two is a favourite statement trap: **prokaryotes have one** replicon, **eukaryotes have several**.",
        },
        {
          title: "Template, not sense or antisense",
          body: "Sense and antisense are words for transcription. In replication each parent strand is simply a **template**.",
        },
      ],
    },
  ],
};
