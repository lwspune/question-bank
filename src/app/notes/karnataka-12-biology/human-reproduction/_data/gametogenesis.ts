import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HR_GAMETOGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Gametogenesis",
  title: "Gametogenesis: Meiosis in the Testis, Spermiogenesis and the Ovum",
  oneLineDefinition:
    "Spermatogenesis from the diploid spermatogonium through primary and secondary spermatocytes to haploid spermatids, the change of spermatids into sperms and their release, its hormones, and how oogenesis differs.",
  whyItMatters:
    "2 questions here, both MCQs from board papers: the cells formed by the second meiotic division of spermatogenesis (2024) and the name of the step that turns spermatids into sperms (2025). Both test one exact word, so the names of each stage must be sharp.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhr-meiosis",
      name: "Spermatogenesis: the cells and their chromosome numbers",
      intuition:
        "Follow the chromosome count, 46 or 23, and the stages fall into place. Spermatogonia and primary spermatocytes are full sets (46). The first meiotic division halves the count, so everything after it carries 23. One primary spermatocyte makes two secondary spermatocytes, and those two make four spermatids.",
      definition:
        "- **Spermatogenesis** starts at **puberty**. The **spermatogonia** on the inside wall of the seminiferous tubules multiply by **mitosis**. Each is **diploid, with 46 chromosomes**.\n" +
        "- Some spermatogonia, now called **primary spermatocytes**, go through meiosis from time to time.\n" +
        "- A primary spermatocyte completes the **first meiotic division (reduction division)**, giving **two equal, haploid secondary spermatocytes** with **23 chromosomes** each.\n" +
        "- Each secondary spermatocyte completes the **second meiotic division**, so one primary spermatocyte gives **four equal, haploid spermatids** (23 chromosomes each).\n" +
        "- **How oogenesis differs:** it begins before birth in the foetal ovary, and its divisions are **unequal**. Meiosis I gives a large **secondary oocyte** and a tiny **first polar body**; meiosis II, completed only when a sperm enters, gives the **ovum** and a **second polar body**. So one primary oocyte gives one ovum, while one primary spermatocyte gives four spermatids.",
      table: {
        columns: ["Cell", "Chromosomes", "Formed by"],
        rows: [
          { cells: ["Spermatogonium", "46 (diploid)", "Mitosis of earlier spermatogonia"] },
          { cells: ["Primary spermatocyte", "46 (diploid)", "A spermatogonium that enters meiosis"] },
          { cells: ["Secondary spermatocyte", "23 (haploid)", "First meiotic division"] },
          { cells: ["Spermatid", "23 (haploid)", "Second meiotic division"] },
        ],
      },
      selfCheckExample: {
        prompt: "Eight primary spermatocytes complete meiosis. How many secondary spermatocytes and how many spermatids form, and how many chromosomes does each spermatid carry?",
        steps: [
          "Each primary spermatocyte gives two secondary spermatocytes: 8 × 2 = 16.",
          "Each secondary spermatocyte gives two spermatids: 16 × 2 = 32.",
          "Meiosis halves the 46 chromosomes, so each spermatid has 23.",
        ],
        answer: "16 secondary spermatocytes and 32 spermatids, each spermatid with 23 chromosomes",
      },
      practiceSet: [
        { prompt: "In spermatogenesis, after which division does the chromosome number first fall from 46 to 23?", answer: "After the first meiotic division (the reduction division) of the primary spermatocyte" },
        { prompt: "How many chromosomes does a human secondary spermatocyte have?", answer: "23 (haploid)" },
        { prompt: "How many ova does one primary oocyte finally give?", answer: "One ovum (with polar bodies)" },
        { prompt: "At what age does spermatogenesis begin?", answer: "At puberty" },
      ],
      pyqExampleId: "6b5b32d2-0457-4975-b18b-16bf285b9d7c",
      traps: [
        {
          title: "Choosing secondary spermatocyte as the product of meiosis II",
          body: "The secondary spermatocyte is what the second division starts with, so it sits in the options to catch you. The second meiotic division produces spermatids.",
        },
        {
          title: "Counting a primary spermatocyte as haploid",
          body: "A primary spermatocyte has not yet divided, so it is diploid with 46 chromosomes. Cells become haploid only after the first meiotic division.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhr-spermiogenesis",
      name: "Spermiogenesis, spermiation and the hormones behind them",
      intuition:
        "Three words sound alike, so tie each to its own job. Spermatogenesis is the whole factory, from spermatogonium to sperm. Spermiogenesis is the last finishing step, when a round spermatid gets its head and tail. Spermiation is the delivery, when the finished sperm is let go into the tubule.",
      definition:
        "- **Spermatogenesis:** the whole process of sperm formation, from spermatogonia to sperms, in the seminiferous tubules.\n" +
        "- **Spermiogenesis:** the change of **spermatids into spermatozoa (sperms)**.\n" +
        "- After spermiogenesis the sperm heads stay **embedded in the Sertoli cells**. **Spermiation** is their final **release from the seminiferous tubules**.\n" +
        "- **Hormones:** at puberty the hypothalamus raises its **GnRH**. GnRH acts on the anterior pituitary, which releases **LH and FSH**. **LH acts on the Leydig cells**, which make androgens, and androgens stimulate spermatogenesis. **FSH acts on the Sertoli cells**, which secrete factors that help spermiogenesis.\n" +
        "- A sperm has a **head** (haploid nucleus with a cap, the **acrosome**, full of enzymes for fertilisation), a **neck**, a **middle piece** with many mitochondria that give energy for swimming, and a **tail**.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          { cells: ["Spermatogenesis", "Whole process: spermatogonia to sperms"] },
          { cells: ["Spermiogenesis", "Spermatids changed into sperms"] },
          { cells: ["Spermiation", "Sperms released from the seminiferous tubules"] },
        ],
      },
      selfCheckExample: {
        prompt: "A drug stops FSH from acting on the testis but leaves LH working. Which cells lose their signal, and which step of sperm formation is hit?",
        steps: [
          "FSH acts on the Sertoli cells, so these lose their signal. LH still reaches the Leydig cells, so androgens are still made.",
          "Sertoli cells, under FSH, secrete factors that help spermiogenesis, so the change of spermatids into sperms is affected.",
        ],
        answer: "The Sertoli cells; spermiogenesis (spermatids becoming sperms) is affected",
      },
      practiceSet: [
        { prompt: "What is spermiation?", answer: "The release of sperms from the seminiferous tubules" },
        { prompt: "Which hormone from the hypothalamus starts spermatogenesis at puberty?", answer: "GnRH (gonadotropin releasing hormone)" },
        { prompt: "On which cells does LH act in the testis?", answer: "The Leydig cells" },
        { prompt: "What fills the acrosome of a sperm?", answer: "Enzymes that help fertilise the ovum" },
      ],
      pyqExampleId: "2c6af2b0-9e08-4554-8083-907be718e4e7",
      traps: [
        {
          title: "Spermatogenesis for spermiogenesis",
          body: "Spermatogenesis is the whole process and appears first in the options. The single step from spermatid to sperm is spermiogenesis.",
        },
        {
          title: "Shaping and releasing the sperm in the wrong order",
          body: "Spermiogenesis shapes the sperm; spermiation releases it from the tubule. Release comes after shaping.",
        },
        {
          title: "FSH on the Leydig cells",
          body: "LH acts on the Leydig cells. FSH acts on the Sertoli cells.",
        },
      ],
    },
  ],
};
