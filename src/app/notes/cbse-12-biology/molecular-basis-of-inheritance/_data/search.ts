import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_SEARCH_NOTE: SubtopicNote = {
  subtopicName: "The Search for Genetic Material",
  title: "The Search for Genetic Material",
  oneLineDefinition:
    "Griffith's transformation, Avery, MacLeod and McCarty's enzyme tests and Hershey and Chase's labelled phages showed that DNA is the genetic material; DNA's stability makes it better than RNA for storing information.",
  whyItMatters:
    "13 questions, 12 of them from board papers: two in 2023, five in 2024, two in 2025 and three in 2026. The board asks you to describe Griffith's experiment and its conclusion, to explain why Hershey and Chase used radioactive sulphur and phosphorus and what blending and centrifugation did, and to judge DNA against RNA on the criteria for a genetic material.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-griffith",
      name: "Transforming principle: Griffith, and Avery, MacLeod and McCarty",
      intuition:
        "Dead virulent bacteria could still turn harmless bacteria into killers. Something passed from the dead cells to the living ones and changed them for good. The next question was which molecule that something was.",
      definition:
        "- **Frederick Griffith (1928)** worked with **Streptococcus pneumoniae**. The **S strain** has a smooth, shiny polysaccharide coat and is **virulent**; the **R strain** has rough colonies and is not.\n" +
        "- Results in mice: live S strain, mice die; live R strain, mice live; heat-killed S strain, mice live; **heat-killed S + live R**, mice die, and **live S bacteria** are recovered from the dead mice.\n" +
        "- Conclusion: the R strain was **transformed** by some **transforming principle** transferred from the heat-killed S strain, letting it make a coat and become virulent. This must be due to the transfer of genetic material. Griffith could not identify its biochemical nature.\n" +
        "- **Avery, MacLeod and McCarty (1933-44)** purified biochemicals (proteins, DNA, RNA) from heat-killed S cells. **Proteases and RNases did not affect transformation**; **DNase inhibited it**. So the transforming substance was **DNA**, though not all biologists were convinced.",
      table: {
        columns: ["Injected into mice", "Result"],
        rows: [
          { cells: ["Live S strain", "Mice die"] },
          { cells: ["Live R strain", "Mice live"] },
          { cells: ["Heat-killed S strain", "Mice live"] },
          {
            cells: ["Heat-killed S + live R strain", "Mice die; live S bacteria recovered"],
            pyqExampleId: "05190b79-9b7f-4c3b-9969-365d7e2ad1ea",
            noteAmber: "Board 2026: describe Griffith's series of experiments and state Avery, MacLeod and McCarty's contribution.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "An extract of heat-killed S cells is treated with RNase and then mixed with live R cells. Will transformation occur? Why?",
        steps: [
          "The transforming principle is DNA.",
          "RNase digests RNA, not DNA, so the DNA in the extract survives.",
        ],
        answer: "Yes. RNase leaves the DNA intact, and DNA is the transforming principle; only DNase stops transformation",
      },
      practiceSet: [
        { prompt: "Which strain of Streptococcus pneumoniae has a polysaccharide coat?", answer: "The S (smooth) strain" },
        { prompt: "Which enzyme inhibited transformation in Avery's experiments?", answer: "DNase" },
      ],
      pyqExampleId: "69885e85-7de1-4d10-9c03-57e827c3a5eb",
      traps: [
        {
          title: "Heat kills, it does not destroy DNA",
          body: "Heat-killed S cells alone are harmless, yet their DNA can still transform R cells. The dead cells supply the genetic material, not the infection.",
        },
        {
          title: "Griffith did not name DNA",
          body: "Griffith concluded only that a transforming principle existed. Avery, MacLeod and McCarty identified it as DNA.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-hershey",
      name: "Hershey and Chase: the blender experiment",
      intuition:
        "A phage injects something into a bacterium and leaves the rest outside. Tag the protein with one label and the DNA with another, shake off the outsides, and see which label ends up inside the bacteria.",
      definition:
        "- **Alfred Hershey and Martha Chase (1952)** used **bacteriophages** infecting **E. coli**.\n" +
        "- Phages grown with **radioactive phosphorus (\\(^{32}\\text{P}\\))** had radioactive **DNA** (DNA contains phosphorus, protein does not). Phages grown with **radioactive sulphur (\\(^{35}\\text{S}\\))** had radioactive **protein** (protein contains sulphur, DNA does not).\n" +
        "- The phages were allowed to attach and infect E. coli. **Blending** removed the viral coats from the bacteria. **Centrifugation** separated them: the bacteria form a pellet, the virus particles stay in the supernatant.\n" +
        "- Bacteria infected with \\(^{32}\\text{P}\\) phages were **radioactive**; with \\(^{35}\\text{S}\\) phages they were **not**, and the radioactivity stayed in the supernatant.\n" +
        "- Conclusion: **DNA**, not protein, passes from the virus into the bacterium. DNA is the genetic material.",
      table: {
        columns: ["Label", "Marks", "Found after centrifugation"],
        rows: [
          {
            cells: ["\\(^{32}\\text{P}\\)", "DNA", "Inside the bacteria (pellet)"],
            pyqExampleId: "a2355960-3619-4fcb-8a62-a40b7f4e6016",
            noteAmber: "Board 2024: why \\(^{35}\\text{S}\\) and \\(^{32}\\text{P}\\), and why blending and centrifugation.",
          },
          { cells: ["\\(^{35}\\text{S}\\)", "Protein coat", "In the supernatant, not in the bacteria"] },
        ],
      },
      selfCheckExample: {
        prompt: "If protein were the genetic material, where would the radioactivity of \\(^{35}\\text{S}\\)-labelled phages have been found after centrifugation?",
        steps: [
          "The genetic material is what enters the bacterium.",
          "If protein entered, its \\(^{35}\\text{S}\\) label would go into the cells, which settle as the pellet.",
        ],
        answer: "In the bacterial pellet, inside the cells",
      },
      practiceSet: [
        { prompt: "Which isotope labels the phage DNA?", answer: "Radioactive phosphorus, \\(^{32}\\text{P}\\)" },
        { prompt: "What does the blender do in this experiment?", answer: "It removes the viral coats from the bacteria" },
        { prompt: "Which host did the phages infect?", answer: "E. coli" },
      ],
      pyqExampleId: "e06d4477-635f-4248-a796-f3ccbb46674e",
      traps: [
        {
          title: "Phosphorus for DNA, sulphur for protein",
          body: "DNA has phosphorus and no sulphur; protein has sulphur and no phosphorus. Options swap the two, or offer non-radioactive \\(^{32}\\text{S}\\).",
        },
        {
          title: "Pellet is bacteria, supernatant is virus",
          body: "Centrifugation sends the heavier bacteria into the pellet and leaves the lighter virus particles in the supernatant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-criteria",
      name: "Properties of genetic material: DNA versus RNA",
      intuition:
        "Genetic material must copy itself faithfully, hold still chemically, change just a little over time, and show itself as traits. DNA is the steadier keeper of information; RNA is the faster mover and the older molecule.",
      definition:
        "- A genetic material must: (i) **replicate**; (ii) be **stable** chemically and structurally; (iii) allow slow changes (**mutation**) needed for evolution; (iv) **express itself** as Mendelian characters.\n" +
        "- Both DNA and RNA can direct their duplications, through the rule of base pairing.\n" +
        "- **Stability**: the **2'-OH** on every RNA nucleotide makes RNA **labile and easily degradable**; RNA is also catalytic, so reactive. DNA is less reactive. **Thymine** in place of uracil adds stability to DNA. The two DNA strands separate on heating and come together again.\n" +
        "- RNA is unstable and **mutates faster**; viruses with RNA genomes, with shorter life spans, mutate and evolve faster.\n" +
        "- RNA can directly code for proteins and so express the characters easily; DNA depends on RNA for synthesis of proteins.\n" +
        "- So **DNA** is preferred for **storing** genetic information, and **RNA** for **transmitting** it. Some viruses such as **TMV** and **QB bacteriophage** have RNA as genetic material.\n" +
        "- **RNA world**: RNA was the **first genetic material**; essential life processes evolved around it, acting as genetic material and catalyst. DNA evolved from RNA with chemical changes that made it more stable.",
      table: {
        columns: ["Criterion", "DNA", "RNA"],
        rows: [
          { cells: ["Replication", "Yes, by base pairing", "Yes, by base pairing"] },
          {
            cells: ["Stability", "More stable: no 2'-OH, thymine in place of uracil", "Labile: 2'-OH makes it easily degradable"],
            pyqExampleId: "0d9e3a5c-81a7-4979-afa8-2f7265d687c5",
            noteAmber: "Board 2026: justify that DNA is a more stable genetic material than RNA.",
          },
          { cells: ["Rate of mutation", "Slower", "Faster"] },
          { cells: ["Expression", "Needs RNA to make protein", "Can code for protein directly"] },
          { cells: ["Best suited for", "Storing information", "Transmitting information"] },
        ],
      },
      selfCheckExample: {
        prompt: "A virus has RNA as its genetic material. Predict how fast it will change into new forms compared with a DNA virus, and give the reason.",
        steps: [
          "RNA is less stable chemically than DNA.",
          "An unstable genetic material mutates at a faster rate.",
        ],
        answer: "Faster: RNA is unstable and mutates at a faster rate, so the virus evolves faster",
      },
      practiceSet: [
        { prompt: "Name two viruses with RNA as the genetic material.", answer: "TMV and QB bacteriophage" },
        { prompt: "Which was the first genetic material, according to the RNA world idea?", answer: "RNA" },
        { prompt: "Which base gives DNA extra stability over RNA?", answer: "Thymine (in place of uracil)" },
      ],
      pyqExampleId: "869d142c-d976-4d5f-b739-5af936052d2b",
      traps: [
        {
          title: "Four criteria, not three",
          body: "Replication, stability, scope for slow mutation and expression as Mendelian characters. Board answers that skip expression lose a point.",
        },
        {
          title: "RNA is not useless",
          body: "RNA is better for transmitting and expressing information because it codes for protein directly. DNA wins only for storing information.",
        },
        {
          title: "Mutation must be slow, not absent",
          body: "A genetic material must allow slow changes for evolution. A molecule that never changed would be no better than one that changes too fast.",
        },
      ],
    },
  ],
};
