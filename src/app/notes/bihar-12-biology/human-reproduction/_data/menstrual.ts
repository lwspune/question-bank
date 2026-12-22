import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HR_MENSTRUAL_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle",
  title: "Menstrual Cycle: Phases, the LH Surge and the Corpus Luteum",
  oneLineDefinition:
    "The four phases of the menstrual cycle, what the ovary and the uterus do in each, the pituitary and ovarian hormones behind them, ovulation by the LH surge, and what the corpus luteum and its progesterone do.",
  whyItMatters:
    "2 questions in this bank, one in 2024 and one in 2026, both MCQs on the corpus luteum: which structure secretes large amounts of progesterone, and what that progesterone is for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhr-phases",
      name: "The four phases of the menstrual cycle",
      intuition:
        "Watch two pictures change together through the month: a follicle in the ovary and the lining of the uterus. First the old lining is shed. Then a follicle ripens while the lining is rebuilt. Near mid-cycle the follicle bursts and lets the egg go. For the rest of the cycle the burst follicle becomes the corpus luteum and keeps the lining thick and ready.",
      definition:
        "- The reproductive cycle of female primates (monkeys, apes and humans) is the **menstrual cycle**. The first menstruation, at puberty, is **menarche**. In women it repeats about every **28 to 29 days**, and one ovum is released in the middle of each cycle.\n" +
        "- **Menstrual phase** (the start of the cycle): the flow lasts **3 to 5 days**. It comes from the **breakdown of the endometrium** of the uterus and its blood vessels, and happens **only when the released ovum is not fertilised**.\n" +
        "- **Follicular (proliferative) phase**: primary follicles in the ovary grow into a mature **Graafian follicle**, and at the same time the **endometrium regenerates** by proliferation.\n" +
        "- **Ovulatory phase**: at mid-cycle (about the **14th day**) the Graafian follicle bursts and releases the ovum: **ovulation**.\n" +
        "- **Luteal (secretory) phase**: what is left of the Graafian follicle becomes the **corpus luteum**, which secretes **large amounts of progesterone**.\n" +
        "- A missed period may mean pregnancy, but stress or poor health can also cause it. Cycles stop at about **50 years** of age: **menopause**.",
      table: {
        columns: ["Phase", "In the ovary", "In the uterus"],
        rows: [
          { cells: ["Menstrual", "The last cycle's corpus luteum has broken down", "Endometrium and its blood vessels are shed as the flow"] },
          { cells: ["Follicular (proliferative)", "Primary follicles grow into a Graafian follicle and secrete estrogens", "Endometrium is rebuilt by proliferation"] },
          { cells: ["Ovulatory", "The Graafian follicle bursts and releases the ovum", "Endometrium is thick"] },
          { cells: ["Luteal (secretory)", "The corpus luteum forms and secretes progesterone", "Endometrium is kept ready for implantation"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman has a regular 28-day cycle and her flow lasts 4 days. About which day does she ovulate, and which phase follows ovulation?",
        steps: [
          "Ovulation falls in the middle of the cycle, about the 14th day of a 28-day cycle.",
          "After ovulation comes the luteal (secretory) phase, when the corpus luteum forms.",
        ],
        answer: "About day 14; the luteal (secretory) phase",
      },
      practiceSet: [
        { prompt: "What is menarche?", answer: "The first menstruation, at puberty" },
        { prompt: "Give the other name of the follicular phase and say why it has that name.", answer: "The proliferative phase, because the endometrium is rebuilt by proliferation in it" },
        { prompt: "Give two causes of a missed period other than pregnancy.", answer: "Stress and poor health" },
      ],
      pyqExampleId: "c943ffef-52c2-4801-b37c-6c07af468276",
      traps: [
        {
          title: "The Graafian follicle as the progesterone source",
          body: "The growing follicles secrete estrogens. Large amounts of progesterone come only after ovulation, from the corpus luteum that the burst follicle turns into.",
        },
        {
          title: "Menstruation as the last phase",
          body: "The cycle begins with the menstrual phase: day 1 is the first day of flow. The luteal phase is the last.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-luteal",
      name: "Hormones of the cycle and the work of progesterone",
      intuition:
        "Progesterone is the hormone that says: keep the bed ready. The corpus luteum makes it after ovulation so the endometrium stays thick for an embryo. If no embryo comes, the corpus luteum breaks down, the progesterone falls, and the lining is shed as the next period.",
      definition:
        "- The changes in the ovary and the uterus are driven by the **pituitary hormones (LH and FSH)** and the **ovarian hormones (estrogens and progesterone)**.\n" +
        "- In the follicular phase **LH and FSH rise slowly**. They make the follicles grow and make the growing follicles **secrete estrogens**.\n" +
        "- Both LH and FSH **peak at mid-cycle**, about the **14th day**. The fast rise of LH to its highest level is the **LH surge**, and it makes the **Graafian follicle burst** (ovulation).\n" +
        "- The **corpus luteum** then secretes **large amounts of progesterone**, which is **needed to maintain the endometrium**. Such an endometrium is necessary for **implantation** and for the rest of pregnancy.\n" +
        "- **If fertilisation happens**, all events of the cycle stop and there is no menstruation during pregnancy.\n" +
        "- **If it does not**, the corpus luteum degenerates, the endometrium breaks down, and menstruation starts a new cycle.",
      table: {
        columns: ["Hormone", "Made by", "Its part in the cycle"],
        rows: [
          { cells: ["FSH", "Anterior pituitary", "Rises in the follicular phase; makes the follicles grow"] },
          { cells: ["LH", "Anterior pituitary", "Its mid-cycle surge bursts the Graafian follicle"] },
          { cells: ["Estrogens", "Growing follicles", "Secreted in the follicular phase, while the endometrium is rebuilt"] },
          { cells: ["Progesterone", "Corpus luteum", "Maintains the endometrium for implantation"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a cycle where the ovum is not fertilised, put these in order: the endometrium breaks down; the corpus luteum degenerates; progesterone falls; menstruation begins.",
        steps: [
          "With no embryo, the corpus luteum degenerates first.",
          "So its progesterone falls, the endometrium it was maintaining breaks down, and menstruation begins.",
        ],
        answer: "Corpus luteum degenerates, progesterone falls, endometrium breaks down, menstruation begins",
      },
      practiceSet: [
        { prompt: "What is the LH surge, and what does it cause?", answer: "The fast rise of LH to its highest level at mid-cycle; it bursts the Graafian follicle and causes ovulation" },
        { prompt: "Which two pituitary hormones peak in the middle of the cycle?", answer: "LH and FSH" },
        { prompt: "Why is there no menstruation during pregnancy?", answer: "During pregnancy all events of the menstrual cycle stop, and the endometrium is kept" },
      ],
      pyqExampleId: "4055f838-c29b-4211-b390-32e5bfe460d4",
      traps: [
        {
          title: "Progesterone and the wrong layer",
          body: "The uterus has three layers (perimetrium, myometrium, endometrium). Progesterone maintains the endometrium, the inner glandular layer where the embryo implants.",
        },
        {
          title: "\"FSH causes ovulation\"",
          body: "Both hormones peak at mid-cycle, but it is the LH surge that bursts the Graafian follicle.",
        },
      ],
    },
  ],
};
