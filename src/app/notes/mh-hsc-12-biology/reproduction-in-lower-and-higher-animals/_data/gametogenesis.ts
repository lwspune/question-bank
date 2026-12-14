import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_GAMETOGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Gametogenesis",
  title: "Gametogenesis: Spermatogenesis, Oogenesis, the Sperm and the Egg",
  oneLineDefinition:
    "How sperms and eggs form in three phases (multiplication, growth, maturation), spermiogenesis, and the structure of the sperm and the secondary oocyte.",
  whyItMatters:
    "Seven questions, six from the board: spermiogenesis, nebenkern and zona pellucida, and sperm against ovum in 2024; the structure of the sperm in 2025 and twice in 2026. Practise the labelled sperm diagram.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-gamete-formation",
      name: "Spermatogenesis and oogenesis",
      intuition:
        "Both sexes make gametes the same three-step way: multiply, grow, then halve the chromosomes. The male gets four sperms from each cell; the female puts all the food into one egg and throws the rest away as polar bodies.",
      definition:
        "**Gametogenesis** forms gametes from the primordial germ cells of the gonads, in three phases.\n\n" +
        "**Spermatogenesis** (germinal epithelium of the testis, from puberty under **GnRH** and **FSH**):\n" +
        "- **Multiplication:** germ cells divide by mitosis into **spermatogonia** (2n, 46 chromosomes).\n" +
        "- **Growth:** some grow into **primary spermatocytes** (2n).\n" +
        "- **Maturation:** meiosis I gives two **secondary spermatocytes** (n, 23 chromosomes); meiosis II gives **four spermatids** (n).\n" +
        "- **Spermiogenesis:** the non-motile spermatid changes into a functional **spermatozoon**. The acrosome forms from the Golgi complex, mitochondria coil spirally and the centrioles rearrange.\n\n" +
        "**Oogenesis** (ovary; begins before birth):\n" +
        "- **Multiplication** into **oogonia** (2n) is completed in the embryo.\n" +
        "- **Growth** into **primary oocytes** (2n).\n" +
        "- **Maturation:** meiosis I is **unequal**, giving a large **secondary oocyte** (n) and a small **first polar body**. Meiosis II stops at **metaphase II**; the secondary oocyte is ovulated. Meiosis II is completed only when a sperm enters, giving the **ovum** and a **second polar body**.",
      table: {
        columns: ["Basis", "Spermatogenesis", "Oogenesis"],
        rows: [
          { cells: ["Where", "Testis", "Ovary"] },
          { cells: ["When it starts", "At puberty", "Before birth"] },
          { cells: ["Product of one primary cell", "Four sperms", "One ovum and polar bodies"] },
          { cells: ["Division of cytoplasm", "Equal", "Unequal"] },
        ],
      },
      pyqExampleId: "0ea7a759-7503-4729-a512-fe48e1f2edc1",
      selfCheckExample: {
        prompt: "How many functional gametes come from 10 primary spermatocytes and from 10 primary oocytes?",
        steps: [
          "Each primary spermatocyte gives four spermatids, each becoming a sperm: 40.",
          "Each primary oocyte gives one ovum; the rest are polar bodies: 10.",
        ],
        answer: "40 sperms and 10 ova.",
      },
      practiceSet: [
        { prompt: "Spermatids become functional sperms by ...", answer: "Spermiogenesis" },
        { prompt: "At which stage is the secondary oocyte arrested when ovulated?", answer: "Metaphase II" },
        { prompt: "Which phase of oogenesis is completed in the embryo?", answer: "The multiplication phase" },
        { prompt: "How many chromosomes does a secondary spermatocyte have?", answer: "23" },
      ],
      traps: [
        {
          title: "Spermatogenesis versus spermiogenesis",
          body: "**Spermatogenesis** is the whole process from spermatogonia to sperms. **Spermiogenesis** is only its last step: spermatid to spermatozoon, with no division.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-sperm",
      name: "Structure of the human sperm",
      intuition:
        "A sperm is built for one trip: a head carrying the genes and a drill of enzymes, a middle piece full of mitochondria as the engine, and a long tail to swim.",
      definition:
        "The **sperm** is a motile, microscopic, elongated male gamete.\n\n" +
        "- **Head:** oval, with the **haploid nucleus**. Over it lies the cap-like **acrosome**, formed from the **Golgi body**, holding hydrolytic enzymes: **hyaluronidase**, zona lysins and corona penetrating enzymes.\n" +
        "- **Neck:** very short, with the **proximal** and **distal centrioles**.\n" +
        "- **Middle piece:** the axial filament wrapped by **10 to 14 spiral turns of mitochondria**, the **nebenkern**, which gives energy for movement.\n" +
        "- **Tail:** long and tapering, with the **axial filament** arising from the distal centriole. The part covered by plasma membrane is the **main piece**; the bare tip is the **end piece**.",
      table: {
        columns: ["Part", "Contents", "Function"],
        rows: [
          { cells: ["Acrosome", "Hydrolytic enzymes", "Penetrates the egg coverings"], pyqExampleId: "845eda96-bd65-42b0-a170-5a8f0818ed15" },
          { cells: ["Nucleus", "Haploid chromosomes", "Carries the father's genes"], pyqExampleId: "37a7cf96-3e82-45fe-a7ed-5a1ff26606ea" },
          { cells: ["Neck", "Proximal and distal centrioles", "Distal one gives the axial filament"] },
          { cells: ["Middle piece", "Nebenkern (mitochondria)", "Energy for movement"], pyqExampleId: "509e6cdc-8587-46a2-b86e-fb571dc18d53" },
          { cells: ["Tail", "Axial filament", "Swimming"] },
        ],
      },
      pyqExampleId: "69e5d612-045d-4547-a5d7-132b936b476c",
      selfCheckExample: {
        prompt: "A sperm has a normal head but its mitochondria are faulty. Which part is affected and what fails?",
        steps: ["Mitochondria form the nebenkern of the middle piece.", "The nebenkern supplies energy for movement."],
        answer: "The middle piece; the sperm cannot swim properly.",
      },
      practiceSet: [
        { prompt: "From which organelle is the acrosome formed?", answer: "The Golgi body" },
        { prompt: "What is the nebenkern?", answer: "10 to 14 spiral turns of mitochondria in the middle piece" },
        { prompt: "Which centriole gives rise to the axial filament?", answer: "The distal centriole" },
        { prompt: "What is the end piece of the tail?", answer: "The part of the tail without plasma membrane" },
      ],
      traps: [
        {
          title: "Read labels from the tip of the head",
          body: "In a labelled sperm the label at the very **tip** is the **acrosome**, then the nucleus, the neck, the middle piece and the tail. Match the letter to the part, not to the option letter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-egg",
      name: "The secondary oocyte and sperm against ovum",
      intuition:
        "The egg is the opposite of the sperm: big, round, still, and wrapped in layers that let only the right sperm through.",
      definition:
        "The human egg released at ovulation is the **secondary oocyte**: **non-cleidoic** (no shell), **microlecithal** (very little yolk), about **0.1 mm** (100 microns), rounded, non-motile and haploid. Its large nucleus is the **germinal vesicle**; its cytoplasm is **ooplasm**; it has **no centrioles**.\n\n" +
        "**Coverings, inside out:**\n" +
        "- **Vitelline membrane** (egg membrane).\n" +
        "- **Perivitelline space**, holding the first polar body.\n" +
        "- **Zona pellucida:** non-cellular glycoprotein layer with **fertilizin** receptor proteins (ZP3, ZP2); fertilizin binds the sperm's **antifertilizin** in a species-specific **compatibility reaction**.\n" +
        "- **Corona radiata:** radial granulosa cells held by **hyaluronic acid**.\n\n" +
        "The side with the germinal vesicle and polar body is the **animal pole**; the opposite side is the **vegetal pole**.",
      table: {
        columns: ["Feature", "Sperm", "Ovum"],
        rows: [
          { cells: ["Motility", "Motile", "Non-motile"] },
          { cells: ["Shape and size", "Elongated, microscopic", "Round, about 0.1 mm"] },
          { cells: ["Acrosome", "Present", "Absent"] },
          { cells: ["Centrioles", "Present", "Absent"] },
          { cells: ["Coverings", "None", "Vitelline membrane, zona pellucida, corona radiata"], pyqExampleId: "468f64c6-493f-48f6-9dce-6fb18aeb594b" },
        ],
      },
      pyqExampleId: "ca11a256-49b5-4dc5-8017-558426d16186",
      selfCheckExample: {
        prompt: "The zygote needs centrioles to divide. Where do they come from, given the egg has none?",
        steps: ["The ovum is devoid of centrioles.", "The sperm's centrioles enter the egg at fertilization."],
        answer: "From the sperm: its proximal centriole helps form the first spindle.",
      },
      practiceSet: [
        { prompt: "Why is the human egg called microlecithal?", answer: "It has very little yolk" },
        { prompt: "What holds the corona radiata cells together?", answer: "Hyaluronic acid" },
        { prompt: "Give the function of the zona pellucida.", answer: "Carries fertilizin receptors that bind the right sperm (species-specific), and prevents implantation at an abnormal site" },
      ],
      traps: [
        {
          title: "The ovulated egg is not yet an ovum",
          body: "What leaves the ovary is a **secondary oocyte** arrested at metaphase II. It becomes a true **ovum** only when a sperm enters and meiosis II is completed.",
        },
      ],
    },
  ],
};
