import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_HR_CYCLE_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle, Fertilisation and Pregnancy",
  title: "Menstrual Cycle, Fertilisation and Pregnancy",
  oneLineDefinition:
    "The phases and hormones of the menstrual cycle, fertilisation in the ampulla and the path from zygote to implanted blastocyst, the inner cell mass and the placenta, and the hormones of parturition and lactation.",
  whyItMatters:
    "This page has 5 of the chapter's 12 questions, three of them from 2026. Two are on the menstrual cycle (the order of its events, the hormone at its peak at ovulation), two on development (the steps from zygote to chorionic villi, the cells that can form every tissue), and one on the hormones of birth.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbhr-menstrual",
      name: "The menstrual cycle",
      intuition:
        "Each month the body prepares one ovum and a bed for it. A follicle ripens, bursts in mid-cycle to release the ovum, and what is left behind becomes a yellow body that keeps the bed ready. If no baby comes, the yellow body fades, the bed is shed, and the cycle starts again.",
      definition:
        "- The first menstruation begins at puberty (**menarche**). The cycle repeats on average every **28 or 29 days**, and stops at about 50 years (**menopause**).\n" +
        "- **Menstrual phase** (days 1 to 5): the endometrial lining breaks down and is shed as menstrual flow, which happens only if the released ovum is not fertilised.\n" +
        "- **Follicular phase**: the primary follicles grow into a fully mature **Graafian follicle**, and the endometrium regenerates. Pituitary **LH** and **FSH** rise gradually and the follicles secrete **estrogens**.\n" +
        "- In the **middle of the cycle** (about day 14), both LH and FSH reach a peak. A rapid surge of the gonadotropins induces rupture of the Graafian follicle and the release of the ovum: **ovulation**.\n" +
        "- **Luteal phase**: the remaining parts of the Graafian follicle become the **corpus luteum**, which secretes large amounts of **progesterone**, essential to maintain the endometrium.\n" +
        "- Without fertilisation the corpus luteum degenerates, the endometrium disintegrates, and a new cycle begins.",
      table: {
        columns: ["Phase", "Ovary", "Uterus"],
        rows: [
          { cells: ["Menstrual (days 1 to 5)", "", "Lining shed"] },
          { cells: ["Follicular", "Primary follicle to Graafian follicle; estrogens", "Endometrium regenerates"] },
          { cells: ["Ovulation (about day 14)", "Graafian follicle ruptures", ""] },
          { cells: ["Luteal", "Corpus luteum; progesterone", "Endometrium maintained"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which hormone from the corpus luteum keeps the endometrium ready?",
        steps: ["The corpus luteum forms after ovulation and secretes large amounts of one hormone."],
        answer: "Progesterone",
      },
      practiceSet: [
        { prompt: "What is the first menstruation called?", answer: "Menarche" },
        { prompt: "On about which day does ovulation occur?", answer: "Day 14" },
        { prompt: "What do the growing follicles secrete?", answer: "Estrogens" },
      ],
      pyqExampleId: "42cb7f3e-c818-4a1e-b4a3-542541c9d4dc",
      traps: [
        {
          title: "Corpus luteum comes after ovulation",
          body: "The corpus luteum forms from what is left of the Graafian follicle after it releases the ovum, never before.",
        },
        {
          title: "Menstruation means no fertilisation",
          body: "Menstrual flow follows only when the ovum is not fertilised; a lack of menstruation may indicate pregnancy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhr-fertilisation",
      name: "Fertilisation, implantation and the placenta",
      intuition:
        "The ovum and sperm meet in the wide part of the oviduct. The zygote divides as it travels to the uterus, becomes a hollow ball with an outer layer and an inner cluster, and buries itself in the uterine wall. The outer layer builds the link to the mother; the inner cluster builds the baby.",
      definition:
        "- **Fertilisation** takes place in the **ampulla** of the oviduct. Sperm entry completes the second meiotic division of the secondary oocyte; the haploid nuclei fuse to form the diploid **zygote**.\n" +
        "- The zygote divides by **mitosis** (cleavage) as it moves through the isthmus towards the uterus, forming 2, 4, 8, 16 daughter cells called **blastomeres**. The embryo with 8 to 16 blastomeres is a **morula**.\n" +
        "- The morula becomes a **blastocyst**: its blastomeres arrange into an outer layer, the **trophoblast**, and an inner group of cells, the **inner cell mass**.\n" +
        "- The trophoblast attaches to the endometrium and the inner cell mass becomes the embryo. The uterine cells divide rapidly and cover the blastocyst, which becomes embedded in the endometrium: **implantation**.\n" +
        "- After implantation, finger-like projections called **chorionic villi** appear on the trophoblast. With uterine tissue and maternal blood they form the **placenta**, which supplies oxygen and nutrients, removes CO₂ and waste, and secretes hCG, hPL, estrogens and progestogens.\n" +
        "- The inner cell mass differentiates into **ectoderm, mesoderm and endoderm**. Its cells have the potency to give rise to all the tissues and organs.",
      table: {
        columns: ["Stage", "What it is"],
        rows: [
          { cells: ["Zygote", "Fertilised ovum, in the ampulla"] },
          { cells: ["Morula", "8 to 16 blastomeres"] },
          { cells: ["Blastocyst", "Trophoblast + inner cell mass"] },
          { cells: ["Implantation", "Blastocyst embeds in the endometrium"] },
          { cells: ["Chorionic villi", "Projections of the trophoblast; part of the placenta"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which part of the blastocyst becomes the embryo?",
        steps: ["The outer layer attaches to the uterus; the inner group of cells builds the body."],
        answer: "The inner cell mass",
      },
      practiceSet: [
        { prompt: "Where in the oviduct does fertilisation happen?", answer: "In the ampulla" },
        { prompt: "What is an embryo of 8 to 16 blastomeres called?", answer: "A morula" },
        { prompt: "Name two hormones secreted by the placenta.", answer: "hCG and hPL (also estrogens, progestogens)" },
      ],
      pyqExampleId: "9c11b31f-185e-4434-aa17-ba894a1caa5a",
      traps: [
        {
          title: "Trophoblast attaches, inner cell mass builds",
          body: "The trophoblast attaches to the endometrium and forms the chorionic villi; the inner cell mass becomes the embryo.",
        },
        {
          title: "Cleavage is mitosis",
          body: "The zygote's divisions into blastomeres are mitotic; meiosis happened earlier, in making the gametes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhr-parturition",
      name: "Parturition and lactation",
      intuition:
        "Birth is started by the baby. When the foetus is fully developed, signals from it and from the placenta set off mild contractions of the uterus, and those contractions make the mother's pituitary release a hormone that makes them stronger: a loop that ends only when the baby is out.",
      definition:
        "- Human pregnancy lasts about **9 months** (the gestation period). Vigorous contraction of the uterus at its end causes the delivery of the foetus: **parturition**.\n" +
        "- Parturition is induced by a complex **neuroendocrine mechanism**. The signals come from the fully developed foetus and the placenta, and they induce mild uterine contractions called the **foetal ejection reflex**.\n" +
        "- The reflex triggers the release of **oxytocin** from the maternal pituitary. Oxytocin acts on the uterine muscle and causes stronger contractions, which in turn stimulate further secretion of oxytocin, and the cycle continues until the baby is delivered.\n" +
        "- Pregnancy raises hormones such as **estrogens**, progestogens, **cortisol**, prolactin and thyroxine in the mother.\n" +
        "- **Lactation**: the mammary glands produce milk towards the end of pregnancy. The milk of the first few days, **colostrum**, contains several antibodies (IgA) essential to develop resistance in the newborn. Milk production is under **prolactin**.",
      table: {
        columns: ["Hormone", "Role around birth"],
        rows: [
          { cells: ["Oxytocin", "Strong uterine contractions"] },
          { cells: ["Cortisol, estrogens", "Raised in pregnancy; part of the signal for birth"] },
          { cells: ["Prolactin", "Milk production (lactation)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is colostrum important for a newborn?",
        steps: ["The first milk carries antibodies (IgA)."],
        answer: "It gives the baby resistance to infections",
      },
      practiceSet: [
        { prompt: "Which hormone causes strong uterine contractions?", answer: "Oxytocin" },
        { prompt: "What are the mild contractions at the start of labour called?", answer: "The foetal ejection reflex" },
        { prompt: "How long is human gestation?", answer: "About 9 months" },
      ],
      pyqExampleId: "dfeee963-c563-4df2-b937-ed45bcb906e0",
      traps: [
        {
          title: "The signal starts with the foetus",
          body: "Parturition begins with signals from the fully developed foetus and the placenta; the mother's oxytocin then strengthens the contractions.",
        },
        {
          title: "Oxytocin comes from the mother's pituitary",
          body: "The oxytocin that drives labour is released by the maternal pituitary, not by the placenta.",
        },
      ],
    },
  ],
};
