import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BP_ISOLATION_NOTE: SubtopicNote = {
  subtopicName: "Isolation, Cutting and Amplification of DNA",
  title: "Isolation, Cutting and Amplification of DNA",
  oneLineDefinition:
    "DNA is set free from the cell with enzymes, cleaned of RNA and proteins, pulled out with chilled ethanol, cut with a restriction enzyme, and copied many times over by the polymerase chain reaction (PCR).",
  whyItMatters:
    "2 questions on this page, both from the 2025 paper: explain the polymerase chain reaction, and a fill in the blank on the enzyme that removes RNA while DNA is being isolated.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbbp-isolate",
      name: "Getting pure DNA out of a cell and cutting it",
      intuition:
        "DNA sits inside walls and membranes, wrapped in proteins and mixed with RNA. Each wrapper is removed by the enzyme made for it, and cold ethanol then makes the clean DNA come out as threads.",
      definition:
        "- A restriction enzyme can cut DNA only when the DNA is **pure**, free of other large molecules.\n" +
        "- The cell is broken open with an enzyme that suits its wall: **lysozyme** for **bacteria**, **cellulase** for **plant** cells, **chitinase** for **fungi**.\n" +
        "- DNA is wound round proteins such as **histones**. **RNA** is removed with **ribonuclease** and **proteins** with **protease**.\n" +
        "- Adding **chilled ethanol** makes the purified DNA **precipitate** as fine threads, which are lifted out by **spooling**.\n" +
        "- **Cutting:** the pure DNA is kept with a restriction enzyme under the best conditions for that enzyme. **Agarose gel electrophoresis** checks how far the cutting has gone. The vector is cut with the same enzyme.\n" +
        "- In the gel, DNA is **negatively charged** and moves towards the **anode**; the **smaller** the fragment, the **farther** it runs. Agarose comes from **sea weeds**. Bands are seen after staining with **ethidium bromide** under **UV light** (bright orange), cut out and recovered (**elution**).\n" +
        "- The cut gene and the cut vector are mixed with **DNA ligase**, giving **recombinant DNA**.",
      table: {
        columns: ["What has to be removed or broken", "Enzyme or chemical used"],
        rows: [
          { cells: ["Bacterial cell wall", "Lysozyme"] },
          { cells: ["Plant cell wall", "Cellulase"] },
          { cells: ["Fungal cell wall", "Chitinase"] },
          { cells: ["RNA", "Ribonuclease"] },
          { cells: ["Proteins such as histones", "Protease"] },
          { cells: ["Bringing DNA out of solution", "Chilled ethanol"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student tries to isolate DNA from a fungus by treating it with lysozyme, and gets almost no DNA. Why, and what should be used instead?",
        steps: [
          "Lysozyme breaks the wall of bacterial cells; it does not open a fungal cell.",
          "A fungal cell wall is broken with chitinase.",
        ],
        answer: "Lysozyme acts on bacteria only; use chitinase to open fungal cells",
      },
      practiceSet: [
        { prompt: "What makes purified DNA come out of solution as fine threads?", answer: "Adding chilled ethanol" },
        { prompt: "Which enzyme removes the histone proteins mixed with DNA?", answer: "Protease" },
        { prompt: "Towards which electrode does DNA move in gel electrophoresis, and why?", answer: "Towards the anode, because DNA fragments are negatively charged" },
      ],
      pyqExampleId: "aaa271b3-0567-4a28-b9fc-863851bd37bf",
      traps: [
        {
          title: "Name the exact enzyme",
          body: "Writing nuclease in a blank is too vague. RNA is removed by ribonuclease, proteins by protease.",
        },
        {
          title: "Each wall has its own enzyme",
          body: "Lysozyme opens bacteria, cellulase plant cells and chitinase fungi. Swapping them is a common slip.",
        },
        {
          title: "Chilled ethanol",
          body: "The DNA comes out of solution when chilled (ice cold) ethanol is added. Writing just ethanol, or warm ethanol, misses the point of the step.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbbp-pcr",
      name: "Polymerase chain reaction (PCR)",
      intuition:
        "PCR is a photocopier for one gene. Heat pulls the two strands apart, short primers mark where copying starts, and a heat-proof enzyme writes the new strand. Every round doubles what you have.",
      definition:
        "- **PCR** stands for **Polymerase Chain Reaction**: a way to copy a chosen gene again and again **in vitro** (in a tube, outside a cell).\n" +
        "- The tube holds the **template DNA**, **two sets of primers** (small, chemically synthesised **oligonucleotides** that are complementary to regions of the DNA), the **nucleotides**, and a **DNA polymerase**.\n" +
        "- Each cycle has three steps, in this order:\n" +
        "- **1. Denaturation:** high temperature separates the two strands of the DNA.\n" +
        "- **2. Primer annealing:** the primers bind to their complementary regions on the single strands.\n" +
        "- **3. Extension of primers:** the DNA polymerase extends the primers using the nucleotides, with the DNA as template.\n" +
        "- Each cycle doubles the number of DNA molecules. Repeated many times, the segment is amplified about **a billion times** (1 billion copies).\n" +
        "- Repeated cycles need a **thermostable DNA polymerase**, taken from the bacterium **Thermus aquaticus** (Taq polymerase), which stays active through the heat of denaturation.\n" +
        "- The amplified piece can then be joined to a vector for further cloning.",
      table: {
        columns: ["Step of one PCR cycle", "What happens", "What it needs"],
        rows: [
          { cells: ["Denaturation", "The two DNA strands separate", "High temperature"] },
          { cells: ["Primer annealing", "Primers bind to complementary regions of each strand", "Two sets of primers"] },
          { cells: ["Extension", "Primers are extended into new strands", "Thermostable DNA polymerase and nucleotides"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A PCR is started with 3 molecules of a DNA segment. If every cycle doubles the DNA, how many molecules are there after 4 cycles?",
        steps: [
          "Each cycle doubles the number: 3, then 6, 12, 24 and 48.",
          "Number after n cycles = starting number × 2 to the power n = 3 × 16 = 48.",
        ],
        answer: "48 molecules",
      },
      practiceSet: [
        { prompt: "Expand PCR.", answer: "Polymerase Chain Reaction" },
        { prompt: "What are the primers used in PCR?", answer: "Small chemically synthesised oligonucleotides complementary to regions of the DNA" },
        { prompt: "Why must the DNA polymerase used in PCR be thermostable?", answer: "It has to stay active through the high temperature used to separate the strands in every cycle" },
      ],
      pyqExampleId: "2262fc68-77e9-481b-9353-43b2e425cd3f",
      traps: [
        {
          title: "Denaturation comes first",
          body: "The strands are separated by heat in denaturation. Annealing is the step where primers bind, and extension comes last.",
        },
        {
          title: "Taq comes from a bacterium",
          body: "The heat-stable polymerase is from the bacterium Thermus aquaticus. It is not from E. coli and not from a virus.",
        },
        {
          title: "Explain means all three steps",
          body: "An answer to explain PCR must name the three steps in order with what happens in each, and the heat-stable enzyme. A full form alone earns little.",
        },
      ],
    },
  ],
};
