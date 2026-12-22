import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BP_ISOLATION_NOTE: SubtopicNote = {
  subtopicName: "Isolation, Cutting and Amplification of DNA",
  title: "Isolation, Cutting and Amplification of DNA",
  oneLineDefinition:
    "Pure DNA is freed from cells with enzymes and chilled ethanol, cut with a restriction enzyme, its fragments sorted by size in an agarose gel, and a chosen gene copied over and over by PCR.",
  whyItMatters:
    "6 questions, in 2023, 2024, 2025 and 2026. Four were one-mark parts: the charge on DNA (asked in both 2025 and 2026), what separates DNA in agarose gel (2024) and which is not a step of PCR (2026). The written ones asked PCR with a diagram (2024) and the steps of recombinant DNA technology in sequence (2023).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbbp-gelrun",
      name: "Isolating pure DNA, and separating fragments by gel electrophoresis",
      intuition:
        "To read a book you must first take it out of its box, its plastic wrap and its cover. A cell's DNA is packed the same way, in a wall, a membrane, proteins and RNA, and each layer has its own enzyme to remove it.",
      definition:
        "- **Isolation**: DNA must be **pure**, free of other macromolecules, before a restriction enzyme can cut it. The cell is opened with **lysozyme** (bacteria), **cellulase** (plant cells) or **chitinase** (fungi). **RNA** is removed with **ribonuclease**, and **proteins** (such as histones) with **protease**. Adding **chilled ethanol** makes the purified DNA **precipitate** as fine threads, collected by **spooling**.\n" +
        "- **Cutting**: pure DNA is incubated with the restriction enzyme at the best conditions for that enzyme. Agarose gel electrophoresis checks how far the digestion has gone.\n" +
        "- **Gel electrophoresis**: DNA is a **negatively charged** molecule (from the phosphate groups of its backbone), so in an electric field it moves **towards the anode** (positive electrode).\n" +
        "- The fragments separate **according to their size**, through the **sieving effect** of the **agarose** gel (agarose is a natural polymer from **sea weeds**). The **smaller** the fragment, the **farther** it moves.\n" +
        "- The bands are seen after staining with **ethidium bromide** and exposing to **UV radiation**: they show as **bright orange** bands. The wanted bands are cut out of the gel and the DNA extracted: this step is **elution**.",
      table: {
        columns: ["Point", "Fact to write"],
        rows: [
          { cells: ["Charge on DNA", "Negative"] },
          { cells: ["Moves towards", "The anode (positive electrode)"] },
          { cells: ["Separates by", "Size, through the sieving of agarose"] },
          { cells: ["Stain and light", "Ethidium bromide, UV light, orange bands"] },
          { cells: ["Recovering a band", "Elution"] },
        ],
      },
      selfCheckExample: {
        prompt: "Three DNA fragments of 800, 3,500 and 1,600 base pairs are run on the same agarose gel. In which order do they lie from the well, nearest first?",
        steps: [
          "Smaller fragments pass through the gel's pores faster and move farther.",
          "So the largest stays nearest the well and the smallest goes farthest.",
          "Nearest first: 3,500, then 1,600, then 800 base pairs.",
        ],
        answer: "3,500 bp nearest the well, then 1,600 bp, then 800 bp farthest",
      },
      practiceSet: [
        { prompt: "Which enzyme removes RNA during DNA isolation?", answer: "Ribonuclease" },
        { prompt: "What is added to bring purified DNA out of solution?", answer: "Chilled ethanol" },
        { prompt: "What is the step of extracting DNA from a cut gel piece called?", answer: "Elution" },
      ],
      pyqExampleId: "de4bb5b1-6f1e-4d2d-8419-35107264566c",
      traps: [
        {
          title: "Size only, not charge",
          body: "Every DNA fragment carries negative charge in step with its length, so charge does not sort them. In agarose they separate by size alone.",
        },
        {
          title: "Negative, so towards the anode",
          body: "A blank on DNA's charge wants 'negatively'. Writing that DNA runs to the cathode is the matching slip: it runs to the anode.",
        },
        {
          title: "Small runs far",
          body: "The smallest fragment moves farthest from the well, not the largest.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpbbp-pcrcopy",
      name: "Polymerase chain reaction: three steps and doubling every cycle",
      intuition:
        "Each cycle of PCR is a copying round in which every DNA copy present is copied once more. Like a rumour that each listener tells one new person, the number doubles every round and quickly becomes enormous.",
      definition:
        "- **PCR** (polymerase chain reaction) makes **many copies of a chosen gene (or DNA) in vitro**, using **two sets of primers** (small chemically synthesised **oligonucleotides** complementary to the ends of the region) and the enzyme **DNA polymerase**.\n" +
        "- **Each cycle has three steps**:\n" +
        "- **1. Denaturation**: the double-stranded DNA is heated to a high temperature and its two strands separate.\n" +
        "- **2. Primer annealing**: on cooling, the primers bind to their complementary regions on each strand.\n" +
        "- **3. Extension of primers**: DNA polymerase extends the primers using the **nucleotides** provided, with the genomic DNA as template.\n" +
        "- The polymerase used is **thermostable**: **Taq polymerase**, isolated from the bacterium **Thermus aquaticus**, stays active during the high temperature of denaturation.\n" +
        "- Repeating the cycle many times amplifies the segment about **a billion times**. The amplified DNA can then be ligated with a vector for cloning.\n" +
        "- **Diagram**: draw the three steps as a cycle, showing the separated strands, the primers bound at each end and the new strands being made, with arrows back to the start.",
      formula: {
        label: "Copies of DNA after n cycles of PCR",
        latex: "N=N_{0}\\times2^{n}",
        symbols: [
          { symbol: "\\(N_{0}\\)", meaning: "Number of DNA molecules at the start" },
          { symbol: "\\(n\\)", meaning: "Number of PCR cycles" },
          { symbol: "\\(N\\)", meaning: "Number of copies after n cycles" },
        ],
      },
      authoredExample: {
        prompt: "A forensic sample holds 6 molecules of a DNA region. How many copies will there be after 12 cycles of PCR?",
        steps: [
          "Given: \\(N_{0}=6\\), \\(n=12\\).",
          "Formula: \\(N=N_{0}\\times2^{n}\\).",
          "Substitution: \\(N=6\\times2^{12}=6\\times4096=24576\\).",
        ],
        answer: "24,576 copies",
      },
      selfCheckExample: {
        prompt: "Starting from a single DNA molecule, how many PCR cycles are needed to get 512 copies?",
        steps: [
          "\\(2^{n}=512\\).",
          "\\(512=2^{9}\\), so \\(n=9\\).",
        ],
        answer: "9 cycles",
      },
      practiceSet: [
        { prompt: "Name the source of the thermostable DNA polymerase used in PCR.", answer: "The bacterium Thermus aquaticus (Taq polymerase)" },
        { prompt: "What are primers?", answer: "Small chemically synthesised oligonucleotides complementary to the regions of DNA to be copied" },
        { prompt: "In which step of PCR do the two strands of DNA separate?", answer: "Denaturation" },
      ],
      pyqExampleId: "58f4f06d-d278-4f79-97e1-ef8bc0dfad17",
      traps: [
        {
          title: "Only three steps in a cycle",
          body: "Denaturation, primer annealing and extension. 'Identification of DNA with desirable genes' is a step of genetic modification in general, not of the PCR cycle.",
        },
        {
          title: "Why Taq polymerase",
          body: "Write that it is thermostable and so survives the heating of denaturation. Just naming it earns half the point.",
        },
      ],
    },
  ],
};
