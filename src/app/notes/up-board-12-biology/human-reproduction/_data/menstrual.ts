import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_HR_MENSTRUAL_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle",
  title: "Menstrual Cycle: Phases, Hormones and the Corpus Luteum",
  oneLineDefinition:
    "The four phases of the menstrual cycle with what happens in the ovary and in the uterus in each, how FSH, LH, estrogen and progesterone drive them, the LH surge and ovulation, and the fate of the corpus luteum with and without fertilisation.",
  whyItMatters:
    "7 UP Board questions, in 2023, 2024 and 2025. Three ask you to describe the menstrual cycle and its phases, and three ask the hormones: their interplay, the follicular and luteal phases, and what the corpus luteum secretes. One MCQ asks the length of the cycle.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbhr-phases",
      name: "The four phases: menstrual, follicular, ovulatory, luteal",
      intuition:
        "Watch two things at once: a follicle in the ovary and the lining of the uterus. The lining breaks down (menstrual), then the follicle grows while the lining rebuilds (follicular), then the follicle bursts (ovulatory), then the empty follicle becomes the corpus luteum and keeps the lining ready (luteal). No pregnancy means the corpus luteum dies, the lining falls, and the cycle starts again.",
      definition:
        "- The reproductive cycle of female primates (monkeys, apes, humans) is the **menstrual cycle**. The first menstruation, at puberty, is **menarche**. It repeats at an average interval of about **28/29 days**, and one ovum is released in the middle of each cycle.\n" +
        "- **Menstrual phase**: menstrual flow lasts **3 to 5 days**. It results from the **breakdown of the endometrial lining** and its blood vessels. Menstruation occurs **only if the released ovum is not fertilised**. Lack of menstruation may indicate pregnancy, but may also be caused by stress or poor health.\n" +
        "- **Follicular (proliferative) phase**: in the ovary, **primary follicles grow into a fully mature Graafian follicle**; in the uterus, the **endometrium regenerates through proliferation**.\n" +
        "- **Ovulatory phase**: around the middle of the cycle (about the **14th day**), the **LH surge** induces the **rupture of the Graafian follicle** and the release of the ovum (**ovulation**).\n" +
        "- **Luteal (secretory) phase**: the remaining parts of the Graafian follicle become the **corpus luteum**, which secretes progesterone and maintains the endometrium.\n" +
        "- Menstrual cycles cease around **50 years** of age: **menopause**. Cyclic menstruation is an indicator of the normal reproductive phase, between menarche and menopause.",
      table: {
        columns: ["Phase", "In the ovary", "In the uterus"],
        rows: [
          { cells: ["Menstrual", "Corpus luteum of the last cycle has degenerated", "Endometrium and its blood vessels break down: menstrual flow"] },
          {
            cells: ["Follicular (proliferative)", "Primary follicles grow into a Graafian follicle; they secrete estrogens", "Endometrium regenerates by proliferation"],
          },
          { cells: ["Ovulatory", "LH surge ruptures the Graafian follicle; ovum released", "Endometrium thick"] },
          {
            cells: ["Luteal (secretory)", "Corpus luteum forms and secretes progesterone", "Endometrium maintained, ready for implantation"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the follicular phase also called the proliferative phase?",
        steps: [
          "The name follicular comes from the ovary: the primary follicles grow into a Graafian follicle.",
          "At the same time the endometrium of the uterus regenerates through proliferation, which gives the second name.",
        ],
        answer: "Because during it the endometrium of the uterus regenerates through proliferation",
      },
      practiceSet: [
        { prompt: "What is menarche?", answer: "The first menstruation, which begins at puberty" },
        { prompt: "How long does menstrual flow last, and what causes it?", answer: "3 to 5 days; breakdown of the endometrial lining of the uterus and its blood vessels" },
        { prompt: "Give two causes of a lack of menstruation other than pregnancy.", answer: "Stress and poor health" },
        { prompt: "True or false: the menstrual cycle ceases during pregnancy.", answer: "True" },
      ],
      pyqExampleId: "9ba57a91-a523-4635-9942-0de96edd4e0f",
      traps: [
        {
          title: "Two names for one phase",
          body: "Follicular and proliferative are the same phase seen in the ovary and the uterus. Luteal and secretory are also one phase.",
        },
        {
          title: "Menstruation as the end of the cycle",
          body: "The cycle starts with the menstrual phase. Day 1 is the first day of flow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhr-cyclehormones",
      name: "Hormones of the cycle and the LH surge",
      intuition:
        "Two pituitary hormones run the ovary, and two ovarian hormones run the uterus. FSH and LH rise slowly and make the follicle grow and secrete estrogen. Mid-cycle both peak, and the sudden LH surge bursts the follicle. After that, progesterone from the corpus luteum takes over.",
      definition:
        "- The changes in the ovary and uterus are induced by changes in the levels of **pituitary hormones (FSH, LH)** and **ovarian hormones (estrogens, progesterone)**.\n" +
        "- The secretion of **gonadotropins (LH and FSH)** increases gradually during the follicular phase. They stimulate **follicular development** and the **secretion of estrogens** by the growing follicles.\n" +
        "- **Both LH and FSH** attain a **peak** in the middle of the cycle (about the 14th day).\n" +
        "- The rapid secretion of LH to its maximum at mid-cycle, the **LH surge**, **induces the rupture of the Graafian follicle**, and so ovulation.\n" +
        "- In the luteal phase the corpus luteum secretes large amounts of **progesterone**.\n" +
        "- So the dominant hormones in order are **FSH**, then **estrogen**, then **progesterone**. Above them all, the hypothalamus secretes **GnRH**, which stimulates the pituitary.",
      table: {
        columns: ["Hormone", "Source", "Peak or rise", "What it does in the cycle"],
        rows: [
          {
            cells: ["FSH", "Anterior pituitary", "Rises in the follicular phase; peaks mid-cycle", "Stimulates follicle growth"],
          },
          {
            cells: ["LH", "Anterior pituitary", "Surge to its maximum mid-cycle", "Ruptures the Graafian follicle: ovulation"],
          },
          {
            cells: ["Estrogen", "Growing follicles of the ovary", "Rises through the follicular phase", "Regeneration of the endometrium"],
          },
          {
            cells: ["Progesterone", "Corpus luteum", "High in the luteal phase", "Maintains the endometrium"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which hormones regulate the menstrual cycle, and which gland makes each pair?",
        steps: [
          "The menstrual cycle is regulated by changes in the levels of pituitary and ovarian hormones.",
          "The pituitary makes LH and FSH; the ovary makes estrogen and progesterone.",
        ],
        answer: "LH and FSH from the pituitary; estrogen and progesterone from the ovary",
      },
      practiceSet: [
        { prompt: "Which two hormones peak in the middle of the menstrual cycle?", answer: "LH and FSH (both)" },
        { prompt: "Name the hormone secreted by the growing follicles.", answer: "Estrogen" },
        { prompt: "How does the secretion of LH and FSH change during the follicular phase?", answer: "It increases gradually" },
      ],
      pyqExampleId: "660a5bdc-19db-4485-9488-4891d72f263e",
      traps: [
        {
          title: "\"Only LH peaks mid-cycle\"",
          body: "Both LH and FSH peak in the middle of the cycle. It is the LH surge that ruptures the follicle.",
        },
        {
          title: "Estrogen from the corpus luteum",
          body: "In the follicular phase estrogen comes from the growing follicles. The corpus luteum is the source of progesterone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhr-corpusluteum",
      name: "The corpus luteum: with and without fertilisation",
      intuition:
        "The corpus luteum is the empty follicle turned into a hormone gland. Its progesterone keeps the uterine lining ready for an embryo. If an embryo comes, the lining is kept and periods stop. If not, the corpus luteum dies, the progesterone drops, and the lining comes away as menstruation.",
      definition:
        "- After ovulation, in the luteal phase, the remaining parts of the Graafian follicle **transform into the corpus luteum**.\n" +
        "- The corpus luteum **secretes large amounts of progesterone**, which is **essential for the maintenance of the endometrium**.\n" +
        "- Such an endometrium is **necessary for implantation** of the fertilised ovum and other events of pregnancy. During pregnancy all events of the menstrual cycle stop and there is no menstruation.\n" +
        "- **In the absence of fertilisation, the corpus luteum degenerates.** This causes **disintegration of the endometrium**, leading to **menstruation** and a new cycle.",
      table: {
        columns: ["If", "Corpus luteum", "Endometrium", "Result"],
        rows: [
          {
            cells: ["The ovum is fertilised", "Stays functional, secreting progesterone", "Maintained", "Implantation; no menstruation"],
          },
          {
            cells: ["The ovum is not fertilised", "Degenerates", "Disintegrates", "Menstruation and a new cycle"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In which phase of the cycle should an early embryo be placed in the uterus for a successful pregnancy, and why?",
        steps: [
          "The endometrium is ready for implantation only when progesterone maintains it.",
          "Progesterone is high in the luteal (secretory) phase, from the corpus luteum.",
        ],
        answer: "In the luteal (secretory) phase, when progesterone from the corpus luteum maintains the endometrium",
      },
      practiceSet: [
        { prompt: "From what does the corpus luteum form?", answer: "From the remaining parts of the Graafian follicle after ovulation" },
        { prompt: "What is the function of the corpus luteum?", answer: "It secretes large amounts of progesterone, which maintains the endometrium" },
        { prompt: "Name the phase in which the Graafian follicle transforms into the corpus luteum.", answer: "The luteal (secretory) phase" },
      ],
      pyqExampleId: "37c125e9-8469-4851-a31d-9f6f98a8c18c",
      traps: [
        {
          title: "\"The corpus luteum makes more hormone when there is no fertilisation\"",
          body: "Without fertilisation the corpus luteum degenerates. That drop in progesterone is what brings on menstruation.",
        },
        {
          title: "Corpus luteum in the follicular phase",
          body: "The corpus luteum forms after ovulation, in the luteal phase. In the follicular phase the follicle is still growing.",
        },
      ],
    },
  ],
};
