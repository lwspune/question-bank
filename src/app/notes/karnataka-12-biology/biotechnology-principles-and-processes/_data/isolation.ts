import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BP_ISOLATION_NOTE: SubtopicNote = {
  subtopicName: "Isolation, Cutting and Amplification of DNA",
  title: "Isolation, Cutting and Amplification of DNA",
  oneLineDefinition:
    "DNA is freed from the cell with enzymes that suit its wall, cleaned of RNA and protein, drawn out with chilled ethanol, cut, and then copied about a billion times by PCR with two primers and a thermostable DNA polymerase.",
  whyItMatters:
    "2 questions, both 1-mark MCQs on PCR: 2024 asked which statements about Taq polymerase are true, and 2026 asked which figure shows primer annealing correctly. Isolating and cutting DNA come first in every flow chart of the process, so learn them with PCR.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabbp-extract",
      name: "Isolating pure DNA and cutting it",
      intuition:
        "Pick the enzyme that breaks this cell's wall, digest away everything that is not DNA, then make the DNA fall out of solution as threads you can wind up on a rod.",
      definition:
        "- DNA must be **pure**, free from other macromolecules, before a restriction enzyme can cut it.\n" +
        "- The cell is opened with an enzyme that suits its wall: **lysozyme** for bacteria, **cellulase** for plant cells, **chitinase** for fungi.\n" +
        "- DNA is wound with proteins such as **histones**. **RNA** is removed with **ribonuclease** and **proteins** with **protease**.\n" +
        "- Adding **chilled ethanol** makes the purified DNA **precipitate** as fine threads, which are taken out by **spooling**.\n" +
        "- The pure DNA is incubated with the restriction enzyme under its optimal conditions, and **agarose gel electrophoresis** checks the progress of the digestion. The vector is cut with the same enzyme.\n" +
        "- The gene of interest and the cut vector are mixed with **ligase** to give recombinant DNA.",
      authoredExample: {
        prompt:
          "A student wants pure DNA from a mushroom (a fungus). List, in order, what she adds and why.",
        steps: [
          "Chitinase, to break the fungal cell wall.",
          "Ribonuclease to remove RNA, and protease to remove proteins such as histones.",
          "Chilled ethanol, so the purified DNA precipitates as fine threads.",
          "Spool out the threads of DNA.",
        ],
        answer: "Chitinase, then ribonuclease and protease, then chilled ethanol; collect the DNA by spooling",
      },
      selfCheckExample: {
        prompt: "Which enzyme should be used to open bacterial cells to get their DNA?",
        steps: [
          "The enzyme must break the bacterial cell wall.",
          "Lysozyme does this for bacteria.",
        ],
        answer: "Lysozyme",
      },
      practiceSet: [
        { prompt: "Which enzyme breaks open plant cells for DNA isolation?", answer: "Cellulase" },
        { prompt: "What is seen when chilled ethanol is added to purified DNA?", answer: "The DNA precipitates out as fine threads" },
        { prompt: "Which enzyme removes the proteins mixed with DNA?", answer: "Protease" },
      ],
      traps: [
        {
          title: "Each wall has its own enzyme",
          body: "Lysozyme for bacteria, cellulase for plants, chitinase for fungi. Cellulase cannot open a fungal wall.",
        },
        {
          title: "The ethanol must be chilled",
          body: "Purified DNA precipitates on adding chilled ethanol. Leaving out the word chilled makes the step incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kabbp-pcrcycle",
      name: "Polymerase chain reaction and its cycles",
      intuition:
        "Hot to pull the two strands apart, cooler so the primers stick, warm so the polymerase builds on them. Every round doubles the DNA, and only a heat-proof polymerase survives the rounds.",
      definition:
        "- **PCR** is the **Polymerase Chain Reaction**. It makes many copies of a gene or DNA of interest **in vitro**.\n" +
        "- It needs the template DNA, **two sets of primers** (small, chemically synthesised **oligonucleotides** complementary to regions of the DNA), **nucleotides** and **DNA polymerase**, which extends the primers on the genomic DNA template.\n" +
        "- Each cycle has three steps: **denaturation** (high temperature separates the two strands), **primer annealing** (each primer pairs with its complementary region at the **3′ end of its template strand**), and **extension** (the polymerase lengthens each primer, building the new strand from 5′ to 3′).\n" +
        "- Every cycle **doubles** the DNA, so many repeats amplify the segment about a **billion times**.\n" +
        "- Repeated cycles need a **thermostable DNA polymerase**, isolated from the bacterium **Thermus aquaticus** (Taq polymerase), which stays active at the high temperature of denaturation.\n" +
        "- The amplified fragment can then be ligated into a vector for further cloning.",
      formula: {
        label: "DNA molecules after n cycles of PCR",
        latex: "N=N_0\\times 2^{n}",
        symbols: [
          { symbol: "\\(N_0\\)", meaning: "Number of DNA molecules at the start" },
          { symbol: "\\(n\\)", meaning: "Number of PCR cycles run" },
          { symbol: "\\(N\\)", meaning: "Number of DNA molecules at the end" },
        ],
      },
      authoredExample: {
        prompt:
          "A PCR tube starts with 3 molecules of a DNA segment and runs 7 cycles. How many molecules of the segment are there at the end, if every cycle doubles them?",
        steps: [
          "Given: \\(N_0 = 3\\), \\(n = 7\\).",
          "Formula: \\(N = N_0 \\times 2^{n}\\).",
          "Substitution: \\(N = 3 \\times 2^{7} = 3 \\times 128\\).",
          "Answer: \\(N = 384\\) molecules.",
        ],
        answer: "384 molecules",
      },
      selfCheckExample: {
        prompt: "Starting from 5 molecules of DNA, how many molecules does PCR give after 4 cycles?",
        steps: [
          "\\(N = 5 \\times 2^{4}\\).",
          "\\(2^{4} = 16\\), so \\(N = 5 \\times 16 = 80\\).",
        ],
        answer: "80 molecules",
      },
      practiceSet: [
        { prompt: "How many PCR cycles turn 1 molecule of DNA into 512 molecules?", answer: "9 cycles, since \\(2^{9} = 512\\)" },
        { prompt: "Write the three steps of one PCR cycle in order.", answer: "Denaturation, primer annealing, extension" },
        { prompt: "Expand PCR.", answer: "Polymerase Chain Reaction" },
      ],
      pyqExampleId: "2a301e7f-84d1-436c-a149-ba013049996a",
      traps: [
        {
          title: "Taq polymerase is thermostable",
          body: "Its whole value is that it survives the heat of denaturation. A statement calling it thermally unstable is false, so any option that includes it is wrong.",
        },
        {
          title: "Strands run in opposite directions",
          body: "In a drawing of annealing the two template strands must be antiparallel, and each primer sits at the 3′ end of its own template. A figure with both strands in one direction is wrong.",
        },
        {
          title: "Denaturation separates, annealing binds",
          body: "High temperature splits the strands in denaturation. The primers bind in annealing. Swapping the two step names is a common slip.",
        },
      ],
    },
  ],
};
