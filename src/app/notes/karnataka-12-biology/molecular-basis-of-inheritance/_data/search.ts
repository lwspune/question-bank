import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MB_SEARCH_NOTE: SubtopicNote = {
  subtopicName: "The Search for Genetic Material",
  title: "The Search for Genetic Material",
  oneLineDefinition:
    "Griffith showed that something from dead S bacteria transformed live R bacteria; Avery, MacLeod and McCarty showed it was DNA; Hershey and Chase proved DNA is the genetic material; and DNA beats RNA for storage because it is more stable.",
  whyItMatters:
    "3 Karnataka II PUC questions. A 2024 MCQ asked which strain of Streptococcus pneumoniae kills mice in Griffith's experiment. The criteria a genetic material must meet were asked twice: three of them for 3 marks in 2024, four for 2 marks in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmb-transform",
      name: "From the transforming principle to DNA",
      intuition:
        "Three experiments, one question each. Griffith asked whether something can pass from dead bacteria to living ones (yes). Avery's team asked what that something is (DNA). Hershey and Chase asked what a virus actually puts into a bacterium (its DNA, not its protein).",
      definition:
        "- **Frederick Griffith (1928)** worked with **Streptococcus pneumoniae**. The **S strain** has a mucous (polysaccharide) coat, forms smooth shiny colonies and is **virulent**. The **R strain** has no coat, forms rough colonies and is harmless.\n" +
        "- Live S injected: mice die. Live R: mice live. Heat-killed S: mice live. **Heat-killed S + live R: mice die**, and living S bacteria are recovered from them.\n" +
        "- Griffith concluded that a **transforming principle** from the dead S cells had let the R cells make a coat and become virulent. He did not find out what it was chemically.\n" +
        "- **Oswald Avery, Colin MacLeod and Maclyn McCarty (1933-44)** purified proteins, DNA and RNA from heat-killed S cells. Only **DNA** transformed R cells. Proteases and RNases did not stop transformation; **DNase did**.\n" +
        "- **Alfred Hershey and Martha Chase (1952)** grew bacteriophages with **radioactive phosphorus** (labels DNA) or **radioactive sulfur** (labels protein), let them infect E. coli, then blended and centrifuged.\n" +
        "- Bacteria infected by phages with radioactive DNA became radioactive; those infected by phages with radioactive protein did not. So **DNA enters the bacterium**: DNA is the genetic material.",
      table: {
        columns: ["Scientists and year", "Organism", "Finding"],
        rows: [
          { cells: ["Griffith, 1928", "Streptococcus pneumoniae and mice", "A transforming principle passes from heat-killed S to live R"] },
          { cells: ["Avery, MacLeod and McCarty, 1933-44", "Streptococcus pneumoniae", "Only DNA transforms; DNase stops it"] },
          { cells: ["Hershey and Chase, 1952", "Bacteriophage and E. coli", "Radioactive DNA, not protein, enters the bacterium"] },
        ],
      },
      selfCheckExample: {
        prompt: "An extract of heat-killed S cells is treated with DNase and then mixed with live R cells. Will the R cells be transformed? Give the reason.",
        steps: [
          "DNase digests DNA.",
          "The transforming substance is DNA, so once it is destroyed nothing can transform the R cells.",
        ],
        answer: "No. DNase destroys the DNA, which is the transforming principle",
      },
      practiceSet: [
        { prompt: "Which radioactive element marks the DNA of a phage, and why?", answer: "Phosphorus, because DNA contains phosphorus and protein does not" },
        { prompt: "What did Griffith recover from the mice that died after the mixed injection?", answer: "Living S strain bacteria" },
        { prompt: "Which enzymes did not stop transformation in Avery's experiment?", answer: "Proteases and RNases" },
      ],
      pyqExampleId: "ae2d7674-106f-40bd-bf86-d517ffa135d1",
      traps: [
        {
          title: "S kills, R does not",
          body: "The coated S strain is the virulent one. An option that makes the R strain kill mice, or lets both kill, is the usual slip.",
        },
        {
          title: "Griffith did not name DNA",
          body: "Griffith only showed that transformation happens. That the transforming principle is DNA came from Avery, MacLeod and McCarty.",
        },
        {
          title: "Sulfur for protein, phosphorus for DNA",
          body: "DNA has phosphorus and no sulfur; protein has sulfur and no phosphorus. Swapping the two labels reverses the whole conclusion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmb-criteria",
      name: "What a genetic material must do: DNA versus RNA",
      intuition:
        "A genetic material is like a family recipe book. It must be copied for every child, must not fade with age, may change a little over many generations, and must be readable so the dish can actually be cooked.",
      definition:
        "- A molecule that acts as genetic material meets **four criteria**, given in the next four points.\n" +
        "- (i) It can make its own **replica** (replication).\n" +
        "- (ii) It is **stable** chemically and structurally.\n" +
        "- (iii) It allows **slow changes (mutation)**, which evolution needs.\n" +
        "- (iv) It can **express itself** as Mendelian characters.\n" +
        "- **Replication**: DNA and RNA can both direct their copying through base pairing; proteins fail this first test.\n" +
        "- **Stability**: the 2'-OH on every ribose makes RNA reactive and easily broken, and RNA is also catalytic. DNA is less reactive, and thymine in place of uracil adds stability. So **DNA is better for storing** information.\n" +
        "- **Mutation**: both mutate, but RNA faster; RNA viruses therefore mutate and evolve faster.\n" +
        "- **Expression**: RNA can directly code for protein; DNA depends on RNA. So **RNA is better for transmitting** information.\n" +
        "- RNA is the genetic material in some viruses, such as Tobacco Mosaic Virus and QB bacteriophage.",
      table: {
        columns: ["Criterion", "DNA", "RNA"],
        rows: [
          { cells: ["Replication", "Yes, by base pairing", "Yes, by base pairing"] },
          { cells: ["Stability", "More stable, less reactive", "Labile: the 2'-OH is reactive"] },
          { cells: ["Mutation", "Slower", "Faster"] },
          { cells: ["Expression", "Needs RNA to make protein", "Can code for protein directly"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student says RNA would be a better store of genes than DNA because it can make proteins directly. Which criterion does this argument ignore, and why does DNA win on it?",
        steps: [
          "Storing genes for a lifetime needs stability.",
          "RNA carries a reactive 2'-OH on every ribose and is easily broken; DNA lacks it and also has thymine in place of uracil.",
        ],
        answer: "Stability: DNA is chemically less reactive and structurally more stable",
      },
      practiceSet: [
        { prompt: "Which group makes RNA labile?", answer: "The 2'-OH group on every ribose" },
        { prompt: "Name one virus whose genetic material is RNA.", answer: "Tobacco Mosaic Virus (or QB bacteriophage)" },
        { prompt: "Why are proteins ruled out as genetic material?", answer: "They cannot make copies of themselves (they fail the replication criterion)" },
      ],
      pyqExampleId: "3119662c-92e6-418f-9a86-74e0b3f03a84",
      traps: [
        {
          title: "Mutation is a requirement",
          body: "Slow change is one of the four criteria, because evolution needs it. Do not leave it out thinking a good genetic material should never change.",
        },
        {
          title: "Better at what",
          body: "DNA is better for storage (stability); RNA is better for transmission (direct expression). A one-word answer 'DNA is better' without the reason loses marks.",
        },
      ],
    },
  ],
};
