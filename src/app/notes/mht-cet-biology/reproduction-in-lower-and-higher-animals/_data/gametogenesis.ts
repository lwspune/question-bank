import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_GAMETOGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Gametogenesis",
  title: "Gametogenesis: Spermatogenesis, Gamete Counts and the Ovarian Follicle",
  oneLineDefinition:
    "The phases of spermatogenesis and oogenesis in order, how many sperms or ova a number of primary cells gives, and the layers and stages of the ovarian follicle.",
  whyItMatters:
    "10 questions: two from 2025 (both 9 April shifts) and eight from 2026, four of them from the two shifts of 25 April. The shifts ask the order of cells in spermatogenesis, which cell does meiosis II, a quick count of sperms and ova from primary cells, and the layers of the Graafian follicle: the fibrous one, the one that makes estrogen, and where the antrum lies.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-spermatogenesis",
      name: "Phases of spermatogenesis and oogenesis",
      intuition:
        "Both sexes make gametes in the same three steps: multiply the cells, let some grow, then halve their chromosomes. The last step has two divisions, so each cell that enters it can give four products.",
      definition:
        "Gametes form from the **primordial germ cells** of the gonads in three phases.\n\n" +
        "**Spermatogenesis** (germinal epithelium of the testis, from puberty):\n" +
        "- **Multiplication:** primordial germ cells (2n) divide by **mitosis** into many **spermatogonia** (2n, 46 chromosomes).\n" +
        "- **Growth:** some spermatogonia stop dividing and grow into **primary spermatocytes** (2n).\n" +
        "- **Maturation:** **meiosis I** gives two **secondary spermatocytes** (n, 23 chromosomes); each does **meiosis II**, giving in all **four spermatids** (n).\n" +
        "- **Spermiogenesis:** the non-motile spermatid changes into a motile **spermatozoon** (acrosome from the Golgi complex, mitochondria coil, centrioles rearrange). It is a change of shape, with no division.\n\n" +
        "**Oogenesis** (ovary; starts before birth): oogonia (2n) by mitosis in the embryo, primary oocytes (2n) by growth, then an **unequal** meiosis I giving a large **secondary oocyte** and a small **first polar body**. Meiosis II stops at metaphase II and is completed only when a sperm enters, giving the **ovum** and a **second polar body**.",
      table: {
        columns: ["Phase", "Division", "Cell formed (male)"],
        rows: [
          { cells: ["Multiplication", "Mitosis", "Spermatogonia (2n)"] },
          { cells: ["Growth", "None", "Primary spermatocyte (2n)"], pyqExampleId: "eb6ab1aa-d1b1-4990-af70-73b973672d86" },
          { cells: ["Maturation, first step", "Meiosis I", "Secondary spermatocytes (n)"] },
          { cells: ["Maturation, second step", "Meiosis II", "Spermatids (n)"], pyqExampleId: "21136569-3b7c-4cff-8c9a-a16f6fd26be6" },
          { cells: ["Spermiogenesis", "No division", "Spermatozoa (n)"] },
        ],
      },
      pyqExampleId: "3d8b693a-f3c9-498e-9535-cca4e0cb1deb",
      selfCheckExample: {
        prompt: "In a section of a seminiferous tubule, a student finds a haploid cell that is about to divide and will give two spermatids. Name the cell and the division it is entering.",
        steps: [
          "Spermatids come from meiosis II.",
          "The haploid cell that undergoes meiosis II is the secondary spermatocyte.",
        ],
        answer: "A secondary spermatocyte, entering meiosis II.",
      },
      practiceSet: [
        { prompt: "By which division are spermatogonia formed from primordial germ cells?", answer: "Mitosis" },
        { prompt: "Which process changes a spermatid into a spermatozoon?", answer: "Spermiogenesis" },
        { prompt: "How many chromosomes does a human secondary spermatocyte carry?", answer: "23 (haploid)" },
        { prompt: "At which stage is meiosis II of the secondary oocyte arrested?", answer: "Metaphase II" },
      ],
      traps: [
        {
          title: "Growth gives the primary spermatocyte",
          body: "In a match, the **growth** phase pairs with the primary spermatocyte, the **maturation** phase with meiosis, and spermiogenesis with the spermatid. Pairing spermiogenesis with meiosis is the hurried choice.",
        },
        {
          title: "Primary before secondary",
          body: "In any order question: primordial cell, spermatogonia, **primary** spermatocyte, **secondary** spermatocyte, spermatids. An option that puts the secondary spermatocyte before the primary one is out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbrl-gamete-count",
      name: "Counting sperms and ova from primary cells",
      intuition:
        "Meiosis splits one cell into four. In the male all four become sperms. In the female the food goes to one big cell and the other products are thrown away as polar bodies, so one primary oocyte gives only one ovum.",
      definition:
        "- One **primary spermatocyte** gives **2** secondary spermatocytes and then **4 spermatids**, so **4 sperms**.\n" +
        "- One **secondary spermatocyte** gives **2 sperms**.\n" +
        "- One **primary oocyte** gives **1 ovum** and up to **3 polar bodies** (the first polar body may also divide).\n" +
        "- One **secondary oocyte** gives **1 ovum** and **1** second polar body.\n\n" +
        "The reason is the **unequal division of cytoplasm** in oogenesis: the large cell keeps the food and goes on, the small cell is a polar body.",
      formula: {
        label: "Gametes from primary cells",
        latex: "\\text{sperms} = 4 \\times N_{\\text{spermatocytes}}, \\qquad \\text{ova} = 1 \\times N_{\\text{oocytes}}",
        symbols: [
          { symbol: "N spermatocytes", meaning: "number of primary spermatocytes" },
          { symbol: "N oocytes", meaning: "number of primary oocytes" },
        ],
      },
      authoredExample: {
        prompt: "A tissue sample holds 30 primary spermatocytes and 30 primary oocytes, and every cell completes gametogenesis. How many sperms and how many ova form, and how many polar bodies at most?",
        steps: [
          "Sperms = 4 × 30 = 120.",
          "Ova = 1 × 30 = 30.",
          "Each primary oocyte gives at most 3 polar bodies, so 3 × 30 = 90.",
        ],
        answer: "120 sperms, 30 ova and at most 90 polar bodies.",
      },
      pyqExampleId: "998ad913-e23b-455d-b3db-f978e2b6c2f9",
      selfCheckExample: {
        prompt: "How many primary spermatocytes are needed to make 300 sperms?",
        steps: ["Each primary spermatocyte gives 4 sperms.", "300 ÷ 4 = 75."],
        answer: "75 primary spermatocytes.",
      },
      practiceSet: [
        { prompt: "How many sperms do 25 primary spermatocytes give?", answer: "4 × 25 = 100" },
        { prompt: "How many sperms do 40 secondary spermatocytes give?", answer: "2 × 40 = 80" },
        { prompt: "How many ova do 12 secondary oocytes give?", answer: "12" },
        { prompt: "How many primary oocytes are needed for 15 ova?", answer: "15" },
      ],
      traps: [
        {
          title: "Four for the male, one for the female",
          body: "Multiplying oocytes by 4 gives the trap option. A primary oocyte yields **one** ovum; only the male side multiplies by 4.",
        },
        {
          title: "Primary or secondary changes the factor",
          body: "Read whether the stem gives **primary** or **secondary** spermatocytes: the factor is 4 for primary, 2 for secondary.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-follicles",
      name: "Ovarian follicles and the Graafian follicle",
      intuition:
        "A follicle is an egg in a nest of helper cells. With each stage the nest gets more layers, a coat from the ovary's stroma, and finally a pool of fluid. The mature one bulges on the ovary like a blister before it bursts.",
      definition:
        "**Origin:** the immature ova come from cells of the **dorsal endoderm of the yolk sac**, which migrate to the gonad. The germinal epithelium forms **egg tubes of Pflüger** ending in **egg nests**, from which the **primordial follicles** arise. The foetal ovary holds over two million; their large-scale destruction is **atresia**.\n\n" +
        "**Stages:**\n" +
        "- **Primordial follicle:** primary oocyte in a **single layer of flat** follicular cells.\n" +
        "- **Primary follicle:** multilayered **cuboidal** follicular cells.\n" +
        "- **Secondary follicle:** stroma adds a **theca**; granulosa cells increase. Development of follicles restarts at **puberty**.\n" +
        "- **Graafian follicle:** the mature follicle.\n\n" +
        "**Graafian follicle, outside in:**\n" +
        "- **Theca externa:** outer, protective and **fibrous**.\n" +
        "- **Theca interna:** cellular; secretes **estrogen**.\n" +
        "- **Membrana granulosa:** gives the discus proligerus and the **corona radiata** cells.\n" +
        "- **Antrum:** fluid cavity (liquor folliculi) **between the oocyte and the membrana granulosa**.\n" +
        "- An eccentric **secondary oocyte** in its zona pellucida; the oocyte with its surrounding granulosa cells is the **cumulus oophorus**.",
      table: {
        columns: ["Layer", "Nature", "Job"],
        rows: [
          { cells: ["Theca externa", "Fibrous", "Protects the follicle"] },
          { cells: ["Theca interna", "Cellular, glandular", "Secretes estrogen"], pyqExampleId: "db7d181e-9980-43bf-b567-d79b15bd5904" },
          { cells: ["Membrana granulosa", "Follicular cells", "Gives corona radiata and discus proligerus"] },
          { cells: ["Antrum", "Fluid-filled cavity", "Lies between the oocyte and the membrana granulosa"], pyqExampleId: "e60cf42f-bf1f-4225-b249-95786438af00" },
          { cells: ["Secondary follicle", "Has a theca", "Begins to develop at puberty"] },
        ],
      },
      pyqExampleId: "26e98ed6-b0bb-4de2-b80b-9bfe4b97462d",
      selfCheckExample: {
        prompt: "In a section of a mature follicle, a student sees a pool of fluid with the oocyte on one side and a sheet of follicular cells on the other, and two coats of stroma outside the sheet. Name the pool, the sheet, and the coat that makes estrogen.",
        steps: [
          "The fluid pool is the antrum, filled with liquor folliculi.",
          "The sheet of follicular cells bounding it is the membrana granulosa.",
          "Of the two theca coats, the inner, cellular theca interna secretes estrogen.",
        ],
        answer: "Antrum; membrana granulosa; theca interna.",
      },
      practiceSet: [
        { prompt: "What surrounds the primary oocyte in a primordial follicle?", answer: "A single layer of flat follicular cells" },
        { prompt: "From which cells of the embryo do the immature ova arise?", answer: "Cells of the dorsal endoderm of the yolk sac" },
        { prompt: "What is the large-scale destruction of primordial follicles called?", answer: "Atresia" },
        { prompt: "What is the fluid in the antrum called?", answer: "Liquor folliculi" },
      ],
      traps: [
        {
          title: "Externa protects, interna secretes",
          body: "Both are theca layers. The **outer** one is fibrous and protective; the **inner** one is cellular and makes estrogen. Pick by position, not by the word theca.",
        },
        {
          title: "Dorsal endoderm of the yolk sac",
          body: "The immature ova come from the **dorsal** endoderm of the yolk sac. A statement that says ventral has changed one word to make it false.",
        },
      ],
    },
  ],
};
