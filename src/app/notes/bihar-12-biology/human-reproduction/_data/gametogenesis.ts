import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HR_GAMETOGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Gametogenesis",
  title: "Gametogenesis: Sperm Formation, the Sperm and Oogenesis",
  oneLineDefinition:
    "The steps from spermatogonium to sperm with the chromosome number at each, the hormones that act on the Sertoli and Leydig cells, the parts of a human sperm, and oogenesis from the foetal ovary to the secondary oocyte.",
  whyItMatters:
    "8 questions in this bank, the most in this chapter, from all three papers of 2024 to 2026. Which cell of oogenesis is haploid came as an MCQ in both 2024 and 2026. The board also asked the part of the sperm that holds the enzymes, a labelled diagram of the sperm (2026), which human cell can move, what Sertoli cells do and which hormone acts on them (2025), and a 2-mark answer on spermatogonia and spermatocytes (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhr-spermatogenesis",
      name: "Spermatogenesis: spermatogonium to sperm",
      intuition:
        "Follow the cells from the wall of the tubule towards its hollow centre. At the wall they copy themselves (mitosis). Then one division halves the chromosomes, a second division splits the cells again, and finally the round cells change shape into swimming sperms. Copy, halve, split, reshape.",
      definition:
        "- **Spermatogenesis** is the making of sperms in the testis. It **starts at puberty**.\n" +
        "- **Spermatogonia** are the immature male germ cells on the inner wall of the seminiferous tubules. They are **diploid (46 chromosomes)** and multiply by **mitosis**.\n" +
        "- Some spermatogonia become **primary spermatocytes**, still **diploid (46)**, which go through meiosis from time to time.\n" +
        "- The **first meiotic division** (the reduction division) of a primary spermatocyte gives **two equal, haploid secondary spermatocytes** (23 chromosomes each).\n" +
        "- The **second meiotic division** of each secondary spermatocyte gives **two haploid spermatids**, so one primary spermatocyte gives **four spermatids**.\n" +
        "- **Spermiogenesis**: spermatids change into sperms (spermatozoa). The sperm heads then stay embedded in the Sertoli cells.\n" +
        "- **Spermiation**: the sperms are finally released from the seminiferous tubules.",
      table: {
        columns: ["Stage", "Chromosomes", "What it does next"],
        rows: [
          { cells: ["Spermatogonium", "46, diploid", "Divides by mitosis; some grow into primary spermatocytes"] },
          { cells: ["Primary spermatocyte", "46, diploid", "Undergoes meiosis I and gives two secondary spermatocytes"] },
          { cells: ["Secondary spermatocyte", "23, haploid", "Undergoes meiosis II and gives two spermatids"] },
          { cells: ["Spermatid", "23, haploid", "Changes into a sperm by spermiogenesis"] },
          { cells: ["Sperm", "23, haploid", "Released from the tubule by spermiation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Twenty-five primary spermatocytes finish both meiotic divisions. How many secondary spermatocytes and how many spermatids are formed?",
        steps: [
          "Meiosis I: each primary spermatocyte gives two secondary spermatocytes, so \\(25 \\times 2 = 50\\).",
          "Meiosis II: each secondary spermatocyte gives two spermatids, so \\(50 \\times 2 = 100\\).",
        ],
        answer: "50 secondary spermatocytes and 100 spermatids",
      },
      practiceSet: [
        { prompt: "At what stage of life does spermatogenesis begin in a human male?", answer: "At puberty" },
        { prompt: "Name the process in which spermatids change into sperms.", answer: "Spermiogenesis" },
        { prompt: "What is spermiation?", answer: "The release of sperms from the seminiferous tubules" },
      ],
      pyqExampleId: "a47947e7-e642-41c9-bbae-7457ec743ee4",
      traps: [
        {
          title: "Meiosis II as the reduction division",
          body: "The chromosome number is halved in meiosis I, when the primary spermatocyte divides. Meiosis II splits haploid cells into more haploid cells.",
        },
        {
          title: "\"Primary spermatocytes are haploid\"",
          body: "A primary spermatocyte has not divided yet, so it is still diploid. The secondary spermatocytes are the first haploid cells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-hormones",
      name: "Sertoli and Leydig cells under FSH and LH",
      intuition:
        "Two hormones, two cells, and a letter hook: L for LH goes with L for Leydig. That leaves FSH with the Sertoli cells. Leydig cells answer with androgens; Sertoli cells feed the germ cells and release factors that finish the sperms.",
      definition:
        "- At puberty the **hypothalamus** sharply raises its secretion of **GnRH** (gonadotropin releasing hormone).\n" +
        "- GnRH acts on the **anterior pituitary**, which then releases two gonadotropins, **LH** (luteinising hormone) and **FSH** (follicle stimulating hormone).\n" +
        "- **LH acts on the Leydig cells**, which then make and release **androgens**. Androgens drive spermatogenesis and keep the accessory ducts and glands working.\n" +
        "- **FSH acts on the Sertoli cells**, which then release some factors that help **spermiogenesis**.\n" +
        "- **Sertoli cells also nourish** the germ cells, and the heads of new sperms stay embedded in them until spermiation.",
      table: {
        columns: ["Cell", "Hormone acting on it", "What the cell then does"],
        rows: [
          { cells: ["Anterior pituitary", "GnRH from the hypothalamus", "Releases LH and FSH"] },
          { cells: ["Leydig cells", "LH", "Make and release androgens, which drive spermatogenesis"] },
          { cells: ["Sertoli cells", "FSH", "Release factors that help spermiogenesis; nourish the germ cells"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a boy past the age of puberty, the hypothalamus still secretes very little GnRH. Which two pituitary hormones stay low, and what happens to sperm production?",
        steps: [
          "GnRH is the signal that makes the anterior pituitary release LH and FSH, so both stay low.",
          "Without LH the Leydig cells make little androgen, and without FSH the Sertoli cells get no signal, so spermatogenesis does not get going.",
        ],
        answer: "LH and FSH stay low; spermatogenesis does not start properly",
      },
      practiceSet: [
        { prompt: "Which part of the brain secretes GnRH?", answer: "The hypothalamus" },
        { prompt: "Besides spermatogenesis, what do androgens keep working in the male?", answer: "The accessory ducts and glands" },
        { prompt: "In which cells do the heads of newly formed sperms stay embedded?", answer: "In the Sertoli cells" },
      ],
      pyqExampleId: "2e67b284-313d-4cf3-827f-213d8ea12289",
      traps: [
        {
          title: "LH and FSH on the wrong cells",
          body: "LH goes to the Leydig cells and FSH to the Sertoli cells. Use the L with L hook to keep them apart.",
        },
        {
          title: "\"Leydig cells feed the sperms\"",
          body: "Leydig cells make androgens. The cells that feed the developing sperms are the Sertoli cells inside the tubule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-sperm",
      name: "The human sperm and its labelled diagram",
      intuition:
        "Read a sperm from front to back like a small rocket. At the tip is a cap of enzymes to cut a way into the egg (acrosome), then the cargo of genes (the nucleus in the head), a short joint (neck), the fuel tank of mitochondria (middle piece) and the motor (tail).",
      definition:
        "- A sperm has a **head, neck, middle piece and tail**, and the whole cell is covered by a **plasma membrane**.\n" +
        "- The **head** holds an **elongated haploid nucleus**. The front of the head carries a cap called the **acrosome**, filled with **enzymes that help fertilisation** of the ovum.\n" +
        "- The **middle piece** is packed with **mitochondria**, which make the **energy for the tail** to move.\n" +
        "- The **tail** makes the sperm swim. This **motility** is needed for fertilisation. The sperm is the one human cell built to swim; the ovum cannot move by itself and is carried along the fallopian tube.\n" +
        "- In one ejaculation a man releases about **200 to 300 million** sperms. For normal fertility at least **60 per cent** should have a normal shape and size, and at least **40 per cent** should swim vigorously.",
      table: {
        columns: ["Label", "What is in it", "Its job"],
        rows: [
          { cells: ["Acrosome", "Enzymes", "Help the sperm enter the ovum"] },
          { cells: ["Head", "Elongated haploid nucleus", "Carries the father's chromosomes"] },
          { cells: ["Neck", "A short joining region", "Links the head to the middle piece"] },
          { cells: ["Middle piece", "Many mitochondria", "Give energy for the movement of the tail"] },
          { cells: ["Tail", "A long, thin whip", "Moves the sperm"] },
          { cells: ["Plasma membrane", "The outer covering", "Encloses the whole sperm"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a semen sample the sperms are normal in shape but their acrosomes failed to form. At which step would they fail?",
        steps: [
          "The acrosome holds the enzymes whose secretion helps a sperm pass through the zona pellucida and the plasma membrane of the ovum.",
          "Without it the sperm reaches the ovum but cannot get into its cytoplasm.",
        ],
        answer: "They could not enter the ovum, so fertilisation would fail",
      },
      practiceSet: [
        { prompt: "Which part of a sperm lies between the head and the middle piece?", answer: "The neck" },
        { prompt: "For normal fertility, at least what share of ejaculated sperms should have a normal shape and size?", answer: "At least 60 per cent" },
        { prompt: "What covers the whole body of a sperm?", answer: "The plasma membrane" },
      ],
      pyqExampleId: "7380ca69-22a2-4f1e-ad11-7986e224d591",
      traps: [
        {
          title: "Mitochondria in the head",
          body: "The mitochondria sit in the middle piece. The head holds the nucleus with the acrosome over its front end.",
        },
        {
          title: "An unlabelled sperm",
          body: "In a \"draw a well labelled diagram\" answer the labels carry most of the marks. Draw the four parts in order and label at least the acrosome, nucleus, neck, middle piece with mitochondria, and tail.",
        },
        {
          title: "\"The egg is motile\"",
          body: "The ovum has no tail and cannot swim. Of the human cells usually offered in an MCQ, only the sperm moves on its own.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-oogenesis",
      name: "Oogenesis: oogonium to secondary oocyte",
      intuition:
        "Oogenesis is a long pause. All the egg mother cells are made before birth and stopped early in the first meiotic division. Years later, about one a month restarts. When it divides, it hands almost all its cytoplasm to one daughter and pushes out a tiny polar body, so one mother cell gives just one egg.",
      definition:
        "- **Oogenesis** begins in the **embryo**: a couple of million **oogonia** form in each foetal ovary, and **none are added after birth**.\n" +
        "- The oogonia start meiosis and stop at **prophase I**. These cells are the **primary oocytes**, still **diploid**.\n" +
        "- A primary oocyte wrapped in a layer of **granulosa cells** is a **primary follicle**. Many of them die between birth and puberty, so only **60,000 to 80,000** are left in each ovary at puberty.\n" +
        "- More granulosa layers and a new **theca** give a **secondary follicle**; a fluid-filled cavity, the **antrum**, then gives a **tertiary follicle**.\n" +
        "- In the tertiary follicle the primary oocyte finishes **meiosis I unequally**: a large **haploid secondary oocyte** and a tiny **first polar body**.\n" +
        "- The tertiary follicle matures into the **Graafian follicle**, the secondary oocyte forms the **zona pellucida**, and the follicle bursts to release it (**ovulation**).\n" +
        "- Meiosis II is completed only when a sperm enters, giving the haploid **ovum (ootid)** and a **second polar body**.",
      table: {
        columns: ["Cell", "Diploid or haploid", "Where or when it is found"],
        rows: [
          { cells: ["Oogonium", "Diploid", "In the foetal ovary, before birth"] },
          { cells: ["Primary oocyte", "Diploid", "Held at prophase I inside a follicle until puberty"] },
          { cells: ["Secondary oocyte", "Haploid", "Formed in the tertiary follicle; released at ovulation"] },
          { cells: ["First polar body", "Haploid", "The tiny cell from meiosis I"] },
          { cells: ["Ovum (ootid)", "Haploid", "Formed when a sperm enters and meiosis II is completed"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many functional eggs does one primary oocyte give, and why not four as in sperm formation?",
        steps: [
          "Both meiotic divisions of the oocyte are unequal: each gives one large cell and one tiny polar body.",
          "The polar bodies do not become eggs, so one primary oocyte gives a single ovum.",
        ],
        answer: "One ovum, because each division throws out a polar body",
      },
      practiceSet: [
        { prompt: "At which stage of meiosis do primary oocytes stay held until puberty?", answer: "Prophase I" },
        { prompt: "What is the fluid-filled cavity of a tertiary follicle called?", answer: "The antrum" },
        { prompt: "About how many primary follicles are left in each ovary at puberty?", answer: "60,000 to 80,000" },
      ],
      pyqExampleId: "72e2b6b8-d254-471c-958a-10bab35c135c",
      traps: [
        {
          title: "Primary oocyte taken as haploid",
          body: "The primary oocyte is stopped inside meiosis I, so its chromosome number has not halved. The secondary oocyte is the first haploid cell of oogenesis.",
        },
        {
          title: "\"Ovulation releases a mature ovum\"",
          body: "What leaves the Graafian follicle is the secondary oocyte. It becomes the ovum only after a sperm enters and meiosis II is completed.",
        },
      ],
    },
  ],
};
