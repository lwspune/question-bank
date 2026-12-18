import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_BP_ISOLATION_NOTE: SubtopicNote = {
  subtopicName: "Isolation, Cutting and Amplification of DNA",
  title: "Isolation, Cutting and Amplification of DNA",
  oneLineDefinition:
    "DNA is freed from the cell with enzymes, purified and precipitated with chilled ethanol, cut with a restriction enzyme, and copied about a billion times by PCR with primers and a thermostable DNA polymerase.",
  whyItMatters:
    "9 UP Board questions, in every year from 2023 to 2026. PCR is asked six times, three of them just its full form, and gel electrophoresis twice. One 2024 question asks the steps in making recombinant DNA.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbbp-isolation",
      name: "Isolating and cutting DNA",
      intuition:
        "Open the cell with the enzyme that suits its wall, strip away RNA and proteins, and pull the DNA out as threads with cold ethanol. Then cut it, and the vector, with the same enzyme.",
      definition:
        "- Recombinant DNA technology runs in order: **isolation of DNA**, **fragmentation** by restriction endonucleases and isolation of the desired fragment, **amplification of the gene of interest** by PCR, **ligation** into a vector, **transfer into the host**, **culturing** the host on a large scale, **obtaining the product**, and **downstream processing**.\n" +
        "- To cut DNA with restriction enzymes it must be **pure**, free from other macromolecules. Since DNA is enclosed in membranes, the cell is broken open with enzymes: **lysozyme** (bacteria), **cellulase** (plant cells), **chitinase** (fungus).\n" +
        "- DNA is intertwined with proteins such as **histones**. **RNA** is removed with **ribonuclease** and **proteins** with **protease**; other molecules by suitable treatments.\n" +
        "- Purified DNA **precipitates** on adding **chilled ethanol**, seen as fine threads in the suspension, which can be removed by **spooling**.\n" +
        "- **Cutting**: purified DNA is incubated with the restriction enzyme at its optimal conditions; **agarose gel electrophoresis** checks the progress of the digestion. The vector DNA is cut the same way.\n" +
        "- The cut **gene of interest** and the cut vector are mixed and **ligase** is added, giving **recombinant DNA**.",
      table: {
        columns: ["Cell or molecule", "Enzyme used"],
        rows: [
          {
            cells: ["Bacterial cell wall", "Lysozyme"],
          },
          {
            cells: ["Plant cell wall", "Cellulase"],
          },
          { cells: ["Fungal cell wall", "Chitinase"] },
          { cells: ["RNA", "Ribonuclease"] },
          { cells: ["Proteins (such as histones)", "Protease"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student breaks open plant cells but the DNA sample still carries a lot of RNA. Which enzyme should be added, and what makes the DNA come out of solution at the end?",
        steps: [
          "RNA is removed by treatment with ribonuclease.",
          "Purified DNA then precipitates out on adding chilled ethanol, as fine threads.",
        ],
        answer: "Ribonuclease; then chilled ethanol precipitates the DNA",
      },
      practiceSet: [
        { prompt: "Which enzyme opens a fungal cell?", answer: "Chitinase" },
        { prompt: "How is precipitated DNA collected?", answer: "By spooling the fine threads" },
        { prompt: "Which enzyme joins the cut gene and vector?", answer: "DNA ligase" },
      ],
      pyqExampleId: "1b48333b-1f17-45d6-98dc-45c7d6a2394d",
      traps: [
        {
          title: "Match the enzyme to the cell",
          body: "Lysozyme for bacteria, cellulase for plants, chitinase for fungi. Chitinase will not open a plant cell.",
        },
        {
          title: "Chilled ethanol, not warm",
          body: "Purified DNA precipitates after the addition of chilled ethanol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbbp-pcr",
      name: "Polymerase chain reaction",
      intuition:
        "Heat to split the strands, cool so primers stick, warm so the polymerase extends them. Each round doubles the DNA, and a heat-proof enzyme survives every round.",
      definition:
        "- **PCR** stands for **Polymerase Chain Reaction**. It makes multiple copies of a gene (or DNA) of interest **in vitro**.\n" +
        "- It uses **two sets of primers**, small **chemically synthesised oligonucleotides** complementary to regions of the DNA, and the enzyme **DNA polymerase**, which extends the primers using the **nucleotides** provided and the **genomic DNA as template**.\n" +
        "- Each cycle has three steps: **denaturation** (high temperature separates the double strands), **primer annealing**, and **extension of primers**.\n" +
        "- Each cycle **doubles** the number of DNA molecules: after n cycles one molecule has become 2 to the power n molecules (8 after 3 cycles).\n" +
        "- Repeated many times, the segment is amplified about **a billion times** (1 billion copies).\n" +
        "- Repeated amplification needs a **thermostable DNA polymerase**, isolated from the bacterium **Thermus aquaticus**, which stays active during the high-temperature denaturation.\n" +
        "- The amplified fragment can be ligated with a vector for further cloning.",
      table: {
        columns: ["Step of a PCR cycle", "What happens"],
        rows: [
          { cells: ["Denaturation", "High temperature separates the two strands"] },
          {
            cells: ["Primer annealing", "Primers bind to their complementary regions on the template"],
          },
          {
            cells: ["Extension", "Thermostable DNA polymerase extends the primers"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In one PCR cycle, which step comes right after denaturation, and what happens in it?",
        steps: [
          "Denaturation at high temperature separates the two strands of the DNA.",
          "Next comes primer annealing: the primers bind to their complementary regions on the single strands.",
        ],
        answer: "Primer annealing: the primers bind to their complementary regions on the template",
      },
      practiceSet: [
        { prompt: "Name the source of the thermostable DNA polymerase used in PCR.", answer: "Thermus aquaticus" },
        { prompt: "What are primers?", answer: "Small chemically synthesised oligonucleotides complementary to regions of the DNA" },
        { prompt: "Why must the polymerase be thermostable?", answer: "It must stay active through the high-temperature denaturation of every cycle" },
      ],
      pyqExampleId: "df49f603-18f5-4c82-b70b-439432175f66",
      traps: [
        {
          title: "Denaturation separates the strands",
          body: "It is denaturation at high temperature that separates the strands. Annealing is when primers bind.",
        },
        {
          title: "No restriction enzyme or ligase in PCR",
          body: "PCR needs template DNA, two primers, nucleotides and a thermostable DNA polymerase. Restriction enzymes and ligase are not part of it.",
        },
      ],
    },
  ],
};
