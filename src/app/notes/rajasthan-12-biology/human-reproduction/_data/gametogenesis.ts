import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HR_GAMETOGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Gametogenesis",
  title: "Gametogenesis: Spermatogenesis and the Sperm",
  oneLineDefinition:
    "How a diploid spermatogonium becomes four haploid sperms through mitosis, two meiotic divisions and spermiogenesis, the hormones that control it, and the four parts of a sperm.",
  whyItMatters:
    "4 questions, in 2025 and 2026: the chromosome number of a secondary spermatocyte, defining spermiogenesis, the labelled flow chart of spermatogenesis, and where the acrosome sits in a sperm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhr-spermatogenesis",
      name: "Spermatogenesis step by step, with chromosome numbers",
      intuition:
        "Picture a staircase with four steps. The germ cell first copies itself by mitosis, then halves its chromosomes in meiosis I, splits again in meiosis II, and finally changes shape into a swimming sperm. The number to remember changes only once: 46 up to the primary spermatocyte, 23 from the secondary spermatocyte onward.",
      definition:
        "- **Spermatogenesis** is the making of sperms from spermatogonia in the seminiferous tubules. It starts at **puberty**.\n" +
        "- **Spermatogonium** (2n = 46) divides by mitosis to increase in number. Some grow into **primary spermatocytes** (2n = 46).\n" +
        "- A primary spermatocyte finishes **meiosis I** (the reduction division) and gives two **secondary spermatocytes**, each haploid with 23 chromosomes.\n" +
        "- Each secondary spermatocyte undergoes **meiosis II** and gives two **spermatids** (n = 23). So one primary spermatocyte gives four spermatids.\n" +
        "- **Spermiogenesis:** spermatids change into **spermatozoa** (sperms). The sperm heads then stay embedded in Sertoli cells.\n" +
        "- **Spermiation:** the release of sperms from the seminiferous tubules.\n" +
        "- **Control:** at puberty the hypothalamus raises **GnRH**. GnRH makes the anterior pituitary release **LH** and **FSH**. LH acts on Leydig cells, whose androgens drive spermatogenesis; FSH acts on Sertoli cells, whose factors help spermiogenesis.",
      table: {
        columns: ["Stage", "Chromosomes", "Formed by"],
        rows: [
          { cells: ["Spermatogonium", "46 (2n)", "Mitosis of spermatogonia"] },
          { cells: ["Primary spermatocyte", "46 (2n)", "Growth of a spermatogonium"] },
          {
            cells: ["Secondary spermatocyte", "23 (n)", "Meiosis I"],
            noteAmber: "Board 2025 asked this number as an MCQ.",
          },
          { cells: ["Spermatid", "23 (n)", "Meiosis II"] },
          {
            cells: ["Sperm (spermatozoon)", "23 (n)", "Spermiogenesis (no division)"],
            noteAmber: "Board 2025 asked for the definition of spermiogenesis.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A section of a seminiferous tubule has 30 primary spermatocytes. How many secondary spermatocytes and how many sperms can they form?",
        steps: [
          "Meiosis I turns each primary spermatocyte into 2 secondary spermatocytes: 30 × 2 = 60.",
          "Meiosis II turns each secondary spermatocyte into 2 spermatids: 60 × 2 = 120, and each spermatid becomes one sperm.",
        ],
        answer: "60 secondary spermatocytes and 120 sperms",
      },
      practiceSet: [
        { prompt: "Define spermiation.", answer: "The release of sperms from the seminiferous tubules" },
        { prompt: "Which pituitary hormone acts on the Sertoli cells during sperm formation?", answer: "FSH (follicle stimulating hormone)" },
        { prompt: "How many chromosomes does a human spermatid carry?", answer: "23 (haploid)" },
      ],
      pyqExampleId: "1f1981ef-0cf4-4061-9279-f28d12b3750f",
      traps: [
        {
          title: "Spermiogenesis and spermiation mixed up",
          body: "Spermiogenesis is the change of a spermatid into a sperm. Spermiation is the release of sperms from the tubule. The two words differ by one syllable, so write the process beside each.",
        },
        {
          title: "Halving at the wrong step",
          body: "The primary spermatocyte still has 46 chromosomes. The number drops to 23 at meiosis I, so the secondary spermatocyte is already haploid.",
        },
        {
          title: "Arrows without division names",
          body: "In the flow chart, write mitosis, meiosis I, meiosis II and spermiogenesis on the arrows and the chromosome number beside every cell. A chart of bare cell names misses those marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhr-sperm-structure",
      name: "Structure of a human sperm",
      intuition:
        "A sperm is built for one trip. The head carries the father's chromosomes and a cap of enzymes to break into the egg; the middle piece is the engine full of mitochondria; the tail is the propeller.",
      definition:
        "- A sperm has four parts: **head, neck, middle piece and tail**, all covered by a plasma membrane.\n" +
        "- The **head** has an elongated haploid **nucleus**. The front of the nucleus is covered by a cap called the **acrosome**, filled with enzymes that help fertilise the ovum.\n" +
        "- The **middle piece** has many **mitochondria**, which give energy for the tail's movement.\n" +
        "- The **tail** moves the sperm (sperm motility), which fertilisation needs.\n" +
        "- A man releases about 200 to 300 million sperms in one ejaculation. For normal fertility at least 60 per cent must have normal shape and size, and at least 40 per cent must show vigorous motility.",
      table: {
        columns: ["Part", "What it has", "Use"],
        rows: [
          {
            cells: ["Head", "Haploid nucleus with the acrosome cap", "Carries chromosomes; acrosome enzymes help entry into the ovum"],
            noteAmber: "Board 2026 asked in which part the acrosome is found.",
          },
          { cells: ["Neck", "Short link between head and middle piece", "Joins the head to the rest of the sperm"] },
          { cells: ["Middle piece", "Numerous mitochondria", "Energy for tail movement"] },
          { cells: ["Tail", "Long thin part", "Swimming (motility)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A sperm has a normal head and tail but its mitochondria do not work. Why can it not fertilise the egg?",
        steps: [
          "The mitochondria are in the middle piece and supply energy to the tail.",
          "Without energy the tail cannot move, so the sperm cannot swim to the ovum.",
        ],
        answer: "The tail gets no energy, so the sperm cannot move to the ovum",
      },
      practiceSet: [
        { prompt: "What fills the acrosome?", answer: "Enzymes that help fertilisation of the ovum" },
        { prompt: "Name the four parts of a human sperm in order from the front.", answer: "Head, neck, middle piece, tail" },
      ],
      pyqExampleId: "4d9e7e93-c9a0-4f2d-919d-4c05a961cef6",
      traps: [
        {
          title: "Mitochondria in the head",
          body: "The head holds the nucleus and the acrosome. The mitochondria are packed in the middle piece.",
        },
        {
          title: "A diploid sperm",
          body: "The sperm nucleus is haploid. If the sperm were diploid, the zygote would have twice the right number of chromosomes.",
        },
      ],
    },
  ],
};
