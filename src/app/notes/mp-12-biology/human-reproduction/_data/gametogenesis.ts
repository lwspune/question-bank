import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HR_GAMETOGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Gametogenesis",
  title: "Gametogenesis: Sperms and Ova",
  oneLineDefinition:
    "How spermatogonia give four sperms each, how oogonia give one ovum each with polar bodies, the hormones behind sperm making, and the differences the board asks between the two processes.",
  whyItMatters:
    "4 questions: a schematic of oogenesis (2023), four differences between oogenesis and spermatogenesis and the functions of the corpus luteum, acrosome and tapetum (both 2025), and a true or false on counting sperms (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpbhr-sperm-count",
      name: "Spermatogenesis and counting its products",
      intuition:
        "One primary spermatocyte goes through two meiotic divisions, and each division doubles the cell count. Two doublings make four. Every one of those four spermatids then changes shape into a sperm without dividing again, so the count stays four.",
      definition:
        "- **Spermatogenesis** starts at **puberty** in the seminiferous tubules.\n" +
        "- **Spermatogonia** (2n = 46) multiply by mitosis. Some grow into **primary spermatocytes** (2n = 46).\n" +
        "- **Meiosis I:** one primary spermatocyte gives two equal, haploid **secondary spermatocytes** (23 chromosomes each).\n" +
        "- **Meiosis II:** each secondary spermatocyte gives two haploid **spermatids**.\n" +
        "- **Spermiogenesis:** spermatids change into **sperms (spermatozoa)**; the heads stay embedded in Sertoli cells. **Spermiation:** the sperms are released from the tubules.\n" +
        "- **Hormones:** GnRH from the hypothalamus makes the anterior pituitary release **LH**, which acts on Leydig cells (androgens drive spermatogenesis), and **FSH**, which acts on Sertoli cells (their factors help spermiogenesis).\n" +
        "- **The sperm:** head (haploid nucleus under the **acrosome**, whose enzymes help the sperm enter the ovum), neck, middle piece (mitochondria for energy) and tail.",
      formula: {
        label: "Counting sperms",
        latex: "N_{\\text{secondary}} = 2 \\times N_{\\text{primary}}, \\qquad N_{\\text{sperms}} = 4 \\times N_{\\text{primary}}",
        symbols: [
          { symbol: "\\(N_{\\text{primary}}\\)", meaning: "number of primary spermatocytes" },
          { symbol: "\\(N_{\\text{secondary}}\\)", meaning: "number of secondary spermatocytes they give after meiosis I" },
          { symbol: "\\(N_{\\text{sperms}}\\)", meaning: "number of sperms after meiosis II and spermiogenesis" },
        ],
      },
      authoredExample: {
        prompt: "A testis section shows 35 primary spermatocytes. How many secondary spermatocytes, spermatids and sperms can they give?",
        steps: [
          "Meiosis I doubles the count: \\(2 \\times 35 = 70\\) secondary spermatocytes.",
          "Meiosis II doubles it again: \\(2 \\times 70 = 140\\) spermatids.",
          "Spermiogenesis has no division, so each spermatid gives one sperm: 140 sperms.",
        ],
        answer: "70 secondary spermatocytes, 140 spermatids and 140 sperms",
      },
      selfCheckExample: {
        prompt: "How many primary spermatocytes are needed to make 64 sperms?",
        steps: [
          "Each primary spermatocyte gives 4 sperms.",
          "Primary spermatocytes needed: \\(64 \\div 4 = 16\\).",
        ],
        answer: "16 primary spermatocytes",
      },
      practiceSet: [
        { prompt: "How many sperms can 18 secondary spermatocytes give?", answer: "36, since each secondary spermatocyte gives 2 spermatids" },
        { prompt: "How many chromosomes does a human secondary spermatocyte carry?", answer: "23 (haploid)" },
        { prompt: "What does the acrosome of a sperm contain?", answer: "Enzymes that help the sperm enter the ovum" },
      ],
      pyqExampleId: "48bb9e4b-ad8a-4ed6-8da3-53c97f707819",
      traps: [
        {
          title: "Counting two sperms per primary spermatocyte",
          body: "Two is the count after meiosis I only. After meiosis II one primary spermatocyte has given four spermatids, and so four sperms.",
        },
        {
          title: "Spermiogenesis taken as a division",
          body: "Spermiogenesis only changes the shape of a spermatid into a sperm. It does not add cells, so it does not change the count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-oogenesis-chart",
      name: "Oogenesis as a schematic, with chromosome numbers",
      intuition:
        "Oogenesis is a long pause with two short bursts. The process starts before birth and then waits for years. At each step the egg keeps almost all the food and pushes a tiny polar body aside, so a single large ovum is the result, not four small cells.",
      definition:
        "- **Before birth:** a couple of million **oogonia** (2n) form in each foetal ovary. No new oogonia are added after birth.\n" +
        "- They enter **meiosis I** and stay **arrested in prophase I** as **primary oocytes** (2n). Each is surrounded by granulosa cells: the **primary follicle**.\n" +
        "- Many follicles degenerate before puberty; about **60,000 to 80,000** primary follicles are left in each ovary at puberty.\n" +
        "- Primary follicle → **secondary follicle** (more granulosa layers and a theca) → **tertiary follicle** (with an antrum).\n" +
        "- **In the tertiary follicle** the primary oocyte finishes meiosis I, an **unequal** division: one large **secondary oocyte** (n) and a tiny **first polar body**.\n" +
        "- The tertiary follicle becomes the **Graafian follicle**, which bursts and releases the secondary oocyte at **ovulation**.\n" +
        "- **Meiosis II** finishes only when a sperm enters, giving the haploid **ovum (ootid)** and a **second polar body**.",
      table: {
        columns: ["Stage", "Chromosomes", "Where or when"],
        rows: [
          { cells: ["Oogonium", "2n", "Foetal ovary, before birth"] },
          { cells: ["Primary oocyte", "2n", "Arrested in prophase I inside a primary follicle"] },
          {
            cells: ["Secondary oocyte + first polar body", "n", "Meiosis I ends in the tertiary follicle"],
            noteAmber: "Board 2023 asked for the schematic representation of oogenesis.",
          },
          { cells: ["Ovum (ootid) + second polar body", "n", "Meiosis II ends after a sperm enters"] },
        ],
      },
      selfCheckExample: {
        prompt: "A primary oocyte completes oogenesis. How many functional ova and how many polar bodies come straight from its two divisions, if the first polar body does not divide?",
        steps: [
          "Meiosis I gives one secondary oocyte and one first polar body.",
          "Meiosis II of the secondary oocyte gives one ovum and one second polar body.",
        ],
        answer: "One ovum and two polar bodies",
      },
      practiceSet: [
        { prompt: "At which stage of meiosis is the primary oocyte held until puberty?", answer: "Prophase I" },
        { prompt: "Is a new oogonium formed in the ovary after birth?", answer: "No; all oogonia form before birth" },
        { prompt: "What triggers the completion of meiosis II in the secondary oocyte?", answer: "The entry of a sperm" },
      ],
      pyqExampleId: "071d5815-392e-455b-912b-18f0f3d602df",
      traps: [
        {
          title: "The ovum released at ovulation",
          body: "What leaves the ovary at ovulation is the secondary oocyte, still in meiosis II. It becomes the ovum only after a sperm enters.",
        },
        {
          title: "A schematic without numbers",
          body: "A flow chart of oogenesis is marked on its labels and chromosome numbers. Write 2n or n beside every box and show both polar bodies.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-gamete-contrast",
      name: "Spermatogenesis versus oogenesis",
      intuition:
        "Hold the two processes side by side. The male line is a factory: it starts late, never stops, divides equally and makes many small swimmers. The female line is a savings account: it starts before birth, stops at menopause, divides unequally and puts everything into one large, still cell.",
      definition:
        "- Both make haploid gametes from diploid germ cells through two meiotic divisions.\n" +
        "- They differ in place, start and end, the number of gametes from one mother cell, the equality of the divisions, and the size and movement of the gamete.\n" +
        "- A \"distinguish\" answer is written as a two column table, with the SAME point on each row for both sides.\n" +
        "- Function of the **corpus luteum** (asked in the same 2025 paper): it secretes large amounts of **progesterone**, which keeps the endometrium ready for implantation and pregnancy.\n" +
        "- Function of the **tapetum** (a flowering plant word set in the same question): it nourishes the developing pollen grains.",
      table: {
        columns: ["Point", "Spermatogenesis", "Oogenesis"],
        rows: [
          { cells: ["Where", "Testis", "Ovary"] },
          { cells: ["Starts", "At puberty, then all life", "Before birth; stops at menopause"] },
          {
            cells: ["Gametes from one mother cell", "Four sperms", "One ovum and polar bodies"],
            noteAmber: "Board 2025 asked for any four differences.",
          },
          { cells: ["Meiotic divisions", "Equal; no polar bodies", "Unequal; polar bodies form"] },
          { cells: ["Gamete", "Small and motile", "Large and non-motile"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write one difference between spermatogenesis and oogenesis based on what happens to the cytoplasm in the divisions.",
        steps: [
          "In spermatogenesis the cytoplasm is shared equally, so the cells are of the same size.",
          "In oogenesis the oocyte keeps nearly all the cytoplasm and the polar body gets very little.",
        ],
        answer: "Spermatogenesis divides the cytoplasm equally; oogenesis divides it unequally, giving polar bodies",
      },
      practiceSet: [
        { prompt: "Which of the two processes goes on through a man's whole adult life?", answer: "Spermatogenesis" },
        { prompt: "Which hormone does the corpus luteum secrete in large amounts?", answer: "Progesterone" },
        { prompt: "What is the job of the tapetum in an anther?", answer: "It nourishes the developing pollen grains" },
      ],
      pyqExampleId: "851d66de-1700-4c79-9ea2-a6e8b86f7c52",
      traps: [
        {
          title: "A difference that covers one side only",
          body: "\"Sperms are motile\" is half a point. Write both sides: sperms are motile, the ovum is non-motile.",
        },
        {
          title: "Saying both begin at puberty",
          body: "Only spermatogenesis begins at puberty. Oogenesis begins in the foetal ovary, before birth.",
        },
      ],
    },
  ],
};
