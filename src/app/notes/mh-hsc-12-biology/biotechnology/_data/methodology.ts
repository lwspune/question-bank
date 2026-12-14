import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BT_METHODOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Methodology for rDNA Technology",
  title: "Methodology for rDNA Technology",
  oneLineDefinition:
    "The six steps of gene cloning in order, from isolating the gene to collecting its product, and how the recombinant DNA gets into the host and how the transformed cells are picked out.",
  whyItMatters:
    "Three exercise questions: the steps of rDNA technology with a diagram, the problem when two different restriction enzymes are used, and the role of calcium ions. The steps question is the long answer of the chapter, worth learning in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbt-rdna-steps",
      name: "The steps of gene cloning",
      intuition:
        "Gene cloning is like copying one recipe out of a big cookbook. Cut the recipe out, paste it into a small notebook the bacteria already know how to copy, slip the notebook into a bacterium, keep only the bacteria that got it, let them multiply, then collect what the recipe makes.",
      definition:
        "The steps, in order:\n" +
        "- **a. Isolation of the desired gene:** donor cells are broken (blender and detergent) and the DNA is purified; it can be spooled on a glass rod. A **restriction enzyme** cuts it into fragments, and the one carrying the desired gene is chosen: the **foreign (passenger) DNA**. A gene can also come from a **genomic library** or a **cDNA library**.\n" +
        "- **b. Insertion into a cloning vector:** the plasmid is cut with the **same restriction enzyme**, so its ends match the foreign DNA. **DNA ligase** joins them. The product is **recombinant (chimeric) DNA**.\n" +
        "- **c. Transfer into a competent host:** the host takes up the rDNA by **transformation**, helped by **Ca²⁺ ions**. The cell that has taken it up is a **transformed cell**.\n" +
        "- **d. Selection of transformed cells:** **marker genes** on the vector pick out the transformed cells from the rest.\n" +
        "- **e. Multiplication:** transformed cells are grown in fresh culture medium and divide, copying the rDNA each time.\n" +
        "- **f. Expression and product:** the gene makes its product (such as an enzyme, antibiotic or hormone), which is separated and purified by **downstream processing** in a bioreactor.\n\n" +
        "Gene libraries:\n" +
        "- **Genomic library:** clones that together carry the **whole genome**; made for prokaryotes, whose DNA has no repetitive DNA.\n" +
        "- **cDNA library:** DNA made from **mRNA** by **reverse transcription**; used for eukaryotes, whose genes carry introns and repetitive DNA.",
      table: {
        columns: ["Step", "Tool used", "Result"],
        rows: [
          {
            cells: ["a. Isolate the gene", "Restriction enzyme", "Foreign (passenger) DNA with the desired gene"],
            pyqExampleId: "698971ee-c1aa-4573-98e9-1433bedfb385",
          },
          {
            cells: ["b. Insert into the vector", "The same restriction enzyme and DNA ligase", "Recombinant (chimeric) DNA"],
            noteAmber: "Cut the vector with a different enzyme and the sticky ends do not match, so no rDNA forms.",
          },
          { cells: ["c. Transfer into the host", "Ca²⁺ ions (transformation)", "Transformed host cell"] },
          { cells: ["d. Select transformed cells", "Marker genes (antibiotic resistance)", "Only recombinant cells kept"] },
          { cells: ["e. Multiply", "Fresh culture medium", "Many cells, each with the rDNA"] },
          { cells: ["f. Express and harvest", "Bioreactor, downstream processing", "Pure product, such as insulin"] },
        ],
        caption: "Draw it as a flow chart from donor cell and vector down to protein harvest, labelling the enzyme used at each arrow.",
      },
      pyqExampleId: "5b41661a-6d03-4b11-aa34-899693acaa49",
      selfCheckExample: {
        prompt: "Why are the donor DNA and the plasmid cut with the same restriction enzyme?",
        steps: [
          "One enzyme always cuts at its own recognition sequence and leaves the same sticky ends.",
          "Matching sticky ends pair, and ligase can then seal them.",
        ],
        answer: "So that both carry the same complementary sticky ends, which pair up and are joined by DNA ligase to form recombinant DNA.",
      },
      practiceSet: [
        { prompt: "Which enzyme joins the foreign DNA to the vector?", answer: "DNA ligase" },
        { prompt: "What is another name for recombinant DNA?", answer: "Chimeric DNA" },
        { prompt: "What is the foreign DNA carrying the desired gene also called?", answer: "Passenger DNA" },
        { prompt: "How is cDNA made?", answer: "From mRNA, by reverse transcription" },
        { prompt: "What is the last step of gene cloning called, in which the product is purified?", answer: "Downstream processing" },
      ],
      traps: [
        {
          title: "Six steps, in order",
          body: "Isolation, insertion, transfer, selection, multiplication, expression. Skipping selection, or putting transfer before insertion, costs marks on the long answer.",
        },
        {
          title: "Ligase joins, restriction enzymes cut",
          body: "Do not write that the restriction enzyme joins the gene into the plasmid. Cutting is the restriction enzyme's job; joining is **DNA ligase**'s.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-transfer-selection",
      name: "Getting rDNA into the host and picking the transformed cells",
      intuition:
        "Bacteria do not take in DNA easily. Treating them with calcium makes their surface let the DNA through. Even then only a few cells take it in, so you need a way to find them. The trick is a gene on the plasmid that changes how the cell reacts to an antibiotic.",
      definition:
        "Transfer:\n" +
        "- The host takes up naked rDNA by **transformation**. Divalent **Ca²⁺ ions** assist the transfer into the bacterial cell.\n" +
        "- In plant biotechnology the hosts are *E. coli* and *Agrobacterium tumefaciens*; plants are transformed through the **Ti plasmid**.\n" +
        "- DNA can also be put straight into a cell or protoplast **without a vector**: **electroporation**, **microinjection**, lipofection, the shotgun method, ultrasonification and the **biolistic method**.\n\n" +
        "Selection:\n" +
        "- Transformation gives a **mixed population** of transformed and non-transformed cells.\n" +
        "- **pBR322** carries two marker genes: **ampicillin resistance** and **tetracycline resistance**.\n" +
        "- If the restriction enzyme **PstI** is used, the insert lands in the ampicillin resistance gene and switches it off. The recombinant cells become **sensitive to ampicillin** but stay resistant to tetracycline, which picks them out.",
      table: {
        columns: ["Method", "How the DNA enters"],
        rows: [
          { cells: ["Transformation with Ca²⁺", "Calcium ions help the bacterial cell take up naked rDNA"] },
          { cells: ["Ti plasmid of *Agrobacterium tumefaciens*", "The T-DNA carries the gene into the plant chromosome"] },
          { cells: ["Electroporation", "Without a vector, directly into the cell"] },
          { cells: ["Microinjection", "Without a vector, injected into the cell"] },
          { cells: ["Biolistic method", "Without a vector, directly into the cell"] },
        ],
      },
      pyqExampleId: "cfaaf46f-4fc3-4f93-a02b-08b16ab6d4b7",
      selfCheckExample: {
        prompt: "After PstI cuts pBR322 and a gene is inserted, the recombinant cells die on ampicillin but grow on tetracycline. Why?",
        steps: [
          "PstI cuts inside the ampicillin resistance gene, so the insert sits in it.",
          "A gene with an insert in the middle no longer works, while the tetracycline resistance gene is untouched.",
        ],
        answer: "The insert breaks the ampicillin resistance gene, so recombinant cells lose ampicillin resistance; the tetracycline resistance gene still works.",
      },
      practiceSet: [
        { prompt: "Which ions help a bacterial cell take up recombinant DNA?", answer: "Divalent calcium ions (Ca²⁺)" },
        { prompt: "What is a host cell that has taken up rDNA called?", answer: "A transformed cell" },
        { prompt: "Name two methods that put DNA into a cell without a vector.", answer: "Electroporation and microinjection (also lipofection, the biolistic method)" },
        { prompt: "Name the two marker genes of pBR322.", answer: "The ampicillin resistance gene and the tetracycline resistance gene" },
      ],
      traps: [
        {
          title: "Calcium helps entry, it does not join DNA",
          body: "Ca²⁺ ions make the bacterial cell take up the rDNA. Joining the gene into the plasmid is done earlier, by **DNA ligase**.",
        },
      ],
    },
  ],
};
