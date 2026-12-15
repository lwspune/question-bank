import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_HR_GAMETOGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Gametogenesis",
  title: "Gametogenesis: Spermatogenesis, the Sperm and Oogenesis",
  oneLineDefinition:
    "How spermatogonia become sperms in the seminiferous tubule and which hormones control it, the parts of a human sperm, and how oogenesis runs from the fetal ovary to the secondary oocyte released at ovulation, with the chromosome number at each step.",
  whyItMatters:
    "43 questions, the biggest page of the chapter, and thirty of them come from board papers, in every year from 2023 to 2026. The board asks the schematic of spermatogenesis or oogenesis with chromosome numbers (2024, 2025, 2026), labelling a seminiferous tubule, the roles of GnRH, LH and FSH, the labelled sperm, the follicle in which the primary oocyte completes meiosis I, and the differences between spermatogenesis and oogenesis. Write every cell with its chromosome number (46 or 23) and every step with its division.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbhr-spermatogenesis",
      name: "Spermatogenesis: spermatogonium to sperm",
      intuition:
        "In the seminiferous tubule, cells move from the wall towards the centre as they mature. At the wall, spermatogonia multiply by mitosis. Some become primary spermatocytes and go through meiosis: the first division halves the chromosomes, the second gives four equal spermatids. The spermatids then change shape into sperms and are let go into the lumen.",
      definition:
        "- **Spermatogenesis** is the production of sperms from the immature male germ cells (**spermatogonia**) in the testis. It **begins at puberty**.\n" +
        "- The spermatogonia on the inside wall of the seminiferous tubules **multiply by mitosis**. Each is **diploid, with 46 chromosomes**.\n" +
        "- Some spermatogonia, the **primary spermatocytes** (2n, 46), periodically undergo meiosis.\n" +
        "- A primary spermatocyte completes the **first meiotic division (reduction division)**, forming **two equal, haploid secondary spermatocytes** with **23 chromosomes** each.\n" +
        "- The secondary spermatocytes undergo the **second meiotic division** to produce **four equal, haploid spermatids** (23 each).\n" +
        "- **Spermiogenesis**: the spermatids are transformed into spermatozoa (sperms). After it, the sperm heads are embedded in the Sertoli cells.\n" +
        "- **Spermiation**: the release of sperms from the seminiferous tubules.",
      table: {
        columns: ["Cell", "Chromosomes", "Formed by", "Forms"],
        rows: [
          { cells: ["Spermatogonium", "46 (2n)", "Mitosis", "More spermatogonia; some become primary spermatocytes"] },
          {
            cells: ["Primary spermatocyte", "46 (2n)", "Differentiation of a spermatogonium", "Two secondary spermatocytes, by meiosis I"],
            pyqExampleId: "6d766a8f-402a-40c1-bae9-83ce3a265c58",
            noteAmber: "Board 2024 asked which cells undergo mitosis and differentiation, and which undergo meiosis I and II.",
          },
          {
            cells: ["Secondary spermatocyte", "23 (n)", "Meiosis I", "Two spermatids, by meiosis II"],
            pyqExampleId: "3b9eea16-05a4-42fa-8801-7a1fb2557a21",
            noteAmber: "Board 2025 MCQ asked the number of autosomes in a secondary spermatocyte: 22 autosomes plus one sex chromosome.",
          },
          { cells: ["Spermatid", "23 (n)", "Meiosis II", "A sperm, by spermiogenesis"] },
          {
            cells: ["Spermatozoon (sperm)", "23 (n)", "Spermiogenesis", "Released into the lumen by spermiation"],
            pyqExampleId: "b76b029e-2dcf-4751-a7ef-b55de1d4f100",
            noteAmber: "The NCERT exercise asks you to define spermiogenesis and spermiation.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Ten primary spermatocytes complete meiosis. How many spermatids form, and how many chromosomes does each carry?",
        steps: [
          "Each primary spermatocyte gives two secondary spermatocytes, and each of those gives two spermatids: four spermatids per primary spermatocyte.",
          "\\(10 \\times 4 = 40\\) spermatids, each haploid with 23 chromosomes.",
        ],
        answer: "40 spermatids, each with 23 chromosomes",
      },
      practiceSet: [
        { prompt: "What is the difference between spermiogenesis and spermiation?", answer: "Spermiogenesis turns spermatids into sperms; spermiation releases the sperms from the seminiferous tubules" },
        { prompt: "Which division of spermatogenesis is the reduction division?", answer: "The first meiotic division, of the primary spermatocyte" },
        { prompt: "How many chromosomes does a spermatogonium of a human male carry?", answer: "46 (diploid)" },
      ],
      pyqExampleId: "59389299-bb97-43e3-afd9-e15002331251",
      traps: [
        {
          title: "\"Primary spermatocytes are haploid\"",
          body: "Primary spermatocytes are still diploid (46). The first haploid cells are the secondary spermatocytes (23).",
        },
        {
          title: "Spermiogenesis and spermiation swapped",
          body: "Spermiogenesis is the change of shape from spermatid to sperm. Spermiation is the release of the sperm from the tubule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhr-hormones",
      name: "Hormonal control of spermatogenesis: GnRH, LH and FSH",
      intuition:
        "The chain starts in the brain. At puberty the hypothalamus raises GnRH, which tells the anterior pituitary to release two hormones. Each one has a different target in the testis: LH goes to the Leydig cells, FSH to the Sertoli cells. Learn the pairs: LH with Leydig, FSH with Sertoli.",
      definition:
        "- Spermatogenesis starts at puberty because of a **significant increase in the secretion of GnRH** (gonadotropin releasing hormone), a **hypothalamic hormone**.\n" +
        "- GnRH acts on the **anterior pituitary** and stimulates the secretion of two gonadotropins, **LH** (luteinising hormone) and **FSH** (follicle stimulating hormone).\n" +
        "- **LH acts on the Leydig cells** and stimulates the synthesis and secretion of **androgens**. Androgens in turn **stimulate spermatogenesis**.\n" +
        "- **FSH acts on the Sertoli cells** and stimulates the secretion of some factors that **help in spermiogenesis**.\n" +
        "- The functions of the male accessory ducts and glands are also maintained by the androgens.",
      table: {
        columns: ["Hormone", "Secreted by", "Acts on", "Effect"],
        rows: [
          {
            cells: ["GnRH", "Hypothalamus", "Anterior pituitary", "Stimulates secretion of LH and FSH"],
            pyqExampleId: "8201f5a1-396c-4529-9964-078c0bc96b79",
            noteAmber: "The NCERT exercise asks you to name the hormones that regulate spermatogenesis.",
          },
          {
            cells: ["LH", "Anterior pituitary", "Leydig cells", "Synthesis and secretion of androgens, which stimulate spermatogenesis"],
            pyqExampleId: "5fc9a52f-5875-425e-accf-0e2a0bb6cba2",
            noteAmber: "Board 2024 asked the role of LH in spermatogenesis.",
          },
          {
            cells: ["FSH", "Anterior pituitary", "Sertoli cells", "Secretion of factors that help spermiogenesis"],
            pyqExampleId: "d4d3258a-5f89-463b-bbce-3fc9ce472a1d",
            noteAmber: "Board 2024 asked the site of action of FSH in the testes and what it does there.",
          },
          { cells: ["Androgens", "Leydig cells", "Germ cells; accessory ducts and glands", "Stimulate spermatogenesis; maintain the accessory organs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A drug blocks FSH but not LH in an adult male. Which cells of the testis lose their hormonal signal, and which step of sperm formation is affected?",
        steps: [
          "FSH acts on the Sertoli cells, so they lose their signal; LH still reaches the Leydig cells.",
          "FSH makes Sertoli cells secrete factors that help spermiogenesis, so that step is affected.",
        ],
        answer: "The Sertoli cells; spermiogenesis",
      },
      practiceSet: [
        { prompt: "Which hormone's rise at puberty starts spermatogenesis, and where is it made?", answer: "GnRH; the hypothalamus" },
        { prompt: "On which cells does LH act in the testis, and what do they make?", answer: "Leydig cells; androgens" },
        { prompt: "Which gland secretes LH and FSH?", answer: "The anterior pituitary" },
      ],
      pyqExampleId: "29448cc1-4d75-497c-9c5c-c7f477e56aa1",
      traps: [
        {
          title: "FSH acting on Leydig cells",
          body: "LH acts on Leydig cells; FSH acts on Sertoli cells. Swapping them costs the whole answer.",
        },
        {
          title: "GnRH from the pituitary",
          body: "GnRH comes from the hypothalamus and acts on the anterior pituitary. LH and FSH come from the pituitary.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhr-sperm",
      name: "Structure of a human sperm",
      intuition:
        "A sperm is built for one trip. The head carries the genes and a cap of enzymes to break into the egg. The middle piece is packed with mitochondria, the engine. The tail is the propeller.",
      definition:
        "- A sperm is a microscopic structure of a **head, neck, middle piece and tail**, enveloped by a **plasma membrane**.\n" +
        "- The **head** contains an **elongated haploid nucleus**. Its anterior part is covered by a cap-like **acrosome**, filled with **enzymes that help fertilisation** of the ovum.\n" +
        "- The **middle piece** has **numerous mitochondria**, which produce **energy for the movement of the tail**.\n" +
        "- The **tail** gives the **sperm motility** essential for fertilisation.\n" +
        "- A human male ejaculates about **200 to 300 million** sperms in a coitus. For normal fertility at least **60 per cent** must have normal shape and size and at least **40 per cent** must show vigorous motility.\n" +
        "- Secretions of the epididymis, vas deferens, seminal vesicle and prostate are essential for the **maturation and motility** of sperms. Seminal plasma with the sperms is **semen**.",
      table: {
        columns: ["Part of the sperm", "Contains", "Function"],
        rows: [
          {
            cells: ["Acrosome", "Enzymes", "Help the sperm penetrate the ovum's layers at fertilisation"],
            pyqExampleId: "3e6e0045-0c02-4d68-a12c-3c217affe1f8",
            noteAmber: "The NCERT exercise asks the function of the acrosome.",
          },
          { cells: ["Head (nucleus)", "Elongated haploid nucleus", "Carries the father's chromosomes into the ovum"] },
          {
            cells: ["Middle piece", "Numerous mitochondria", "Energy for the movement of the tail"],
            pyqExampleId: "3703e8bc-8588-46e2-ad77-ea482fd987e1",
            noteAmber: "Board 2024 asked you to draw a sperm and label the parts for motility, for penetration and for entry into the ovum.",
          },
          {
            cells: ["Tail", "Moves with energy from the middle piece", "Motility, essential for fertilisation"],
            pyqExampleId: "e8d9a02a-8002-4a5b-b943-cbba06522b0c",
            noteAmber: "The NCERT exercise asks the function of the sperm tail.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A sample of semen shows normal sperm counts but very poor swimming. Which part of the sperm would you suspect, and why?",
        steps: [
          "The tail moves the sperm, and the energy for its movement comes from the mitochondria of the middle piece.",
          "So a defect in the middle piece (its mitochondria) or the tail would cause poor motility.",
        ],
        answer: "The middle piece (mitochondria) or the tail, since together they give motility",
      },
      practiceSet: [
        { prompt: "Name the four regions of a human sperm.", answer: "Head, neck, middle piece and tail" },
        { prompt: "What covers the anterior part of the sperm head?", answer: "The cap-like acrosome, filled with enzymes" },
        { prompt: "What share of ejaculated sperms must show vigorous motility for normal fertility?", answer: "At least 40 per cent" },
      ],
      pyqExampleId: "dccaec1e-919f-4db4-9ddc-b3b4100f10d1",
      traps: [
        {
          title: "\"The sperm head has a lot of cytoplasm\"",
          body: "The head contains an elongated haploid nucleus with very little else. The ovum, not the sperm, carries the cytoplasm.",
        },
        {
          title: "Mitochondria in the head",
          body: "The mitochondria are in the middle piece. The head carries the nucleus and the acrosome.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhr-oogenesis",
      name: "Oogenesis: from the fetal ovary to ovulation",
      intuition:
        "Oogenesis starts before birth and then waits for years. All the egg mother cells are made in the fetal ovary and stop early in meiosis I. Each month after puberty, one follicle grows, its oocyte finishes meiosis I unequally (keeping almost all the cytoplasm), and the secondary oocyte is released. Meiosis II finishes only if a sperm enters.",
      definition:
        "- **Oogenesis** is the formation of a mature female gamete. It is **initiated during embryonic development**, when a **couple of million oogonia** form in each fetal ovary; **no more oogonia** are added after birth.\n" +
        "- The oogonia enter **prophase-I** of meiosis and are **temporarily arrested** there: these are **primary oocytes** (2n, 46).\n" +
        "- Each primary oocyte is surrounded by a layer of **granulosa cells**: the **primary follicle**. Many degenerate from birth to puberty, so at puberty only **60,000 to 80,000** primary follicles are left in each ovary.\n" +
        "- More layers of granulosa cells and a new **theca** make a **secondary follicle**. It becomes a **tertiary follicle**, with a fluid-filled cavity, the **antrum**, and a theca interna and theca externa.\n" +
        "- In the **tertiary follicle** the primary oocyte grows and **completes meiosis I**: an **unequal division** giving a **large haploid secondary oocyte** (23) and a **tiny first polar body**. The secondary oocyte keeps the bulk of the nutrient-rich cytoplasm.\n" +
        "- The tertiary follicle becomes the mature **Graafian follicle**. The secondary oocyte forms a new membrane, the **zona pellucida**. The Graafian follicle ruptures to release the secondary oocyte (ovum): **ovulation**.\n" +
        "- Meiosis II is completed only when a sperm enters the secondary oocyte, giving the ovum and a second polar body.",
      table: {
        columns: ["Basis", "Spermatogenesis", "Oogenesis"],
        rows: [
          {
            cells: ["When it begins", "At puberty", "In the fetal ovary, before birth"],
            pyqExampleId: "1abdbe96-e5d3-4c6b-a148-13fc3981d2a2",
            noteAmber: "Board 2024 asked you to differentiate the two processes on when they start, how many functional gametes each mother cell gives and where each is completed.",
          },
          { cells: ["Functional gametes per mother cell", "Four sperms per primary spermatocyte", "One ovum per primary oocyte"] },
          {
            cells: ["Meiosis I", "Equal: two secondary spermatocytes", "Unequal: a secondary oocyte and a first polar body"],
            pyqExampleId: "2664dca9-87f1-4708-834f-08c885c15bc5",
            noteAmber: "Board 2026 asked the follicle in which the primary oocyte completes meiosis I and the products of that division.",
          },
          { cells: ["Polar bodies", "None", "Formed in both meiotic divisions"] },
          {
            cells: ["Completed", "In the seminiferous tubule", "Meiosis II only after a sperm enters, in the fallopian tube"],
            pyqExampleId: "6588676a-b1e7-43bf-bdf1-c7c4ae18a396",
            noteAmber: "Board 2025 asked why polar bodies form in oogenesis and not in spermatogenesis.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange these follicles in order of development and name the one in which the primary oocyte completes meiosis I: Graafian, primary, tertiary, secondary.",
        steps: [
          "The order is primary follicle, secondary follicle, tertiary follicle, Graafian follicle.",
          "The primary oocyte completes meiosis I inside the tertiary follicle, the one with the antrum.",
        ],
        answer: "Primary, secondary, tertiary, Graafian; meiosis I is completed in the tertiary follicle",
      },
      practiceSet: [
        { prompt: "At what stage of meiosis are primary oocytes arrested before birth?", answer: "Prophase-I" },
        { prompt: "What is the antrum?", answer: "The fluid-filled cavity of the tertiary follicle" },
        { prompt: "What membrane does the secondary oocyte form in the Graafian follicle?", answer: "The zona pellucida" },
        { prompt: "True or false: oogenesis takes place in the corpus luteum.", answer: "False; it takes place in the ovary, in the developing follicles" },
      ],
      pyqExampleId: "f0775702-ff91-4cd6-96df-f3ac1d0363a3",
      traps: [
        {
          title: "Equal division in oogenesis",
          body: "Meiosis I of the primary oocyte is unequal: a large secondary oocyte and a tiny polar body. Only spermatogenesis gives equal cells.",
        },
        {
          title: "\"Oogonia keep forming after birth\"",
          body: "All oogonia are formed in the fetal ovary. No more are added after birth.",
        },
        {
          title: "The ovum released is not a mature ovum",
          body: "Ovulation releases the secondary oocyte, still in meiosis II. It completes meiosis II only when a sperm enters.",
        },
      ],
    },
  ],
};
