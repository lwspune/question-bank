import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_MENSTRUAL_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle",
  title: "Menstrual Cycle: Four Phases, Their Hormones and the Egg Count",
  oneLineDefinition:
    "The menstrual, proliferative, ovulatory and secretory phases with their days and events, the hormones that drive each one, and how many eggs a woman releases in her reproductive years.",
  whyItMatters:
    "9 questions: one from 2025 (9 April Shift I) and eight from 2026. The papers ask a match of phase to event, the order of the hormone events, the endometrium thickness in each phase, why menstrual blood does not clot, which follicle makes estrogen, and one calculation: about 416 eggs in 32 years.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-cycle-phases",
      name: "The four phases and what happens in each",
      intuition:
        "Every month the uterus prepares a soft bed. Estrogen builds it, a burst of LH frees the egg, and progesterone keeps the bed ready. If no embryo arrives, the hormones fall and the bed is shed, which starts the next month.",
      definition:
        "The **menstrual cycle** is a feature of **primates**. It repeats about every **28 days**, and in each cycle one egg is released, alternately from the two ovaries.\n\n" +
        "- **Menstrual phase (day 1 to 5):** progesterone and estrogen **fall**; prostaglandins break down the endometrium, which is shed with 45 to 100 ml of blood and the unfertilized oocyte. The blood does **not clot** because of **fibrinolysin**. The endometrium thins to about **1 mm**.\n" +
        "- **Proliferative (follicular) phase (day 5 to 13):** a few (**6 to 12**) **secondary** follicles develop; usually one becomes the Graafian follicle and the rest degenerate (**atresia**). Rising **estrogen** regenerates the endometrium to **3 to 5 mm**.\n" +
        "- **Ovulatory phase (day 14):** the **shortest** phase. A rapid secretion of **LH** (positive feedback) **ruptures** the Graafian follicle and releases the secondary oocyte.\n" +
        "- **Secretory (luteal) phase (day 15 to 28):** the **longest** phase, 14 days. The follicle becomes the **corpus luteum**, which releases **progesterone**, a small amount of estrogen and **inhibin** (stops FSH). The endometrial glands grow, coil and secrete, and the endometrium thickens to **8 to 10 mm**.\n\n" +
        "Without fertilization the corpus luteum lives about two weeks and becomes the white **corpus albicans**.",
      table: {
        columns: ["Phase", "Days", "Main event", "Endometrium"],
        rows: [
          { cells: ["Menstrual", "1 to 5", "Fall of estrogen and progesterone; blood kept fluid by fibrinolysin", "Thins to about 1 mm"], pyqExampleId: "22c4daf2-0926-4a11-ae59-369048b8d74f" },
          {
            cells: ["Proliferative", "5 to 13", "6 to 12 secondary follicles develop; Graafian follicle forms", "Regenerates to 3 to 5 mm"],
            noteAmber: "9 April 2025 Shift I: it is 6 to 12 secondary follicles that develop here, not primary follicles.",
            pyqExampleId: "a84333cb-5dda-4b5c-8707-d3ccb0750bb3",
          },
          { cells: ["Ovulatory", "14", "LH surge ruptures the Graafian follicle", "Ready for the secretory changes"] },
          { cells: ["Secretory", "15 to 28", "Corpus luteum releases progesterone, some estrogen, inhibin", "Glands coil and secrete; 8 to 10 mm"], pyqExampleId: "04693ab8-58ed-4bf8-9199-ef03000b60af" },
        ],
      },
      pyqExampleId: "5863f606-9f72-4b9d-8c06-48b59900be70",
      selfCheckExample: {
        prompt: "On day 22 of a 28-day cycle, a woman's uterine lining is 9 mm thick and its glands are coiled and secreting. Which phase is she in, which structure is driving it, and what will happen to the lining if no embryo implants?",
        steps: [
          "Day 22 falls between day 15 and day 28, the secretory (luteal) phase.",
          "A thick (8 to 10 mm), secreting lining is kept up by progesterone from the corpus luteum.",
          "Without implantation the corpus luteum degenerates, progesterone and estrogen fall, and the lining is shed as the next menstruation.",
        ],
        answer: "Secretory (luteal) phase, driven by the corpus luteum; the lining will be shed in menstruation.",
      },
      practiceSet: [
        { prompt: "Which is the shortest phase of the menstrual cycle?", answer: "The ovulatory phase" },
        { prompt: "Which is the longest phase, and how many days does it last?", answer: "The secretory (luteal) phase; 14 days" },
        { prompt: "What does inhibin from the corpus luteum stop?", answer: "The secretion of FSH" },
        { prompt: "What does the corpus luteum become if the egg is not fertilized?", answer: "The corpus albicans, a white scar" },
      ],
      traps: [
        {
          title: "Three thicknesses, three phases",
          body: "About **1 mm** after menstruation, **3 to 5 mm** in the proliferative phase, **8 to 10 mm** in the secretory phase. A statement giving 8 to 10 mm for the follicular phase is false.",
        },
        {
          title: "Rising progesterone is the luteal phase",
          body: "In a match, the **fall** of estrogen and progesterone goes with the menstrual phase and the **rise** of progesterone with the luteal phase. Rupture of the Graafian follicle is the ovulatory phase.",
        },
        {
          title: "Order of the hormone events",
          body: "GnRH releases FSH first, then the LH surge, then the corpus luteum's progesterone and estrogen, and last their fall that brings menstruation. A sequence that starts with the fall of hormones has the cycle backwards.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-cycle-hormones",
      name: "Hormones that run the cycle",
      intuition:
        "The cycle is run from the top: the hypothalamus sends GnRH, the pituitary answers with FSH and LH, and the ovary answers with estrogen and progesterone. Each layer only acts when the one above it signals.",
      definition:
        "**Control:** menarche, the cycles and menopause are controlled by the **gonadotropic** hormones.\n" +
        "- **GnRH** (hypothalamus) stimulates the release of **FSH**; the proliferation of new follicles is influenced by GnRH.\n" +
        "- **FSH** makes the developing **secondary follicles** secrete **estrogen**.\n" +
        "- **LH**, by a rapid surge, causes ovulation and turns the follicle into the corpus luteum.\n" +
        "- **ICSH** is the name of LH in **males**, where it acts on the Leydig cells; it is not a female cycle hormone by that name.\n" +
        "- **hCG** from the implanted embryo keeps the corpus luteum alive; it signals pregnancy.",
      table: {
        columns: ["Hormone", "Source", "Role in the cycle"],
        rows: [
          { cells: ["GnRH", "Hypothalamus", "Releases FSH; starts new follicles growing"] },
          { cells: ["FSH", "Anterior pituitary", "Makes secondary follicles secrete estrogen"], pyqExampleId: "ac0fdbb9-4d1f-419a-8cdd-74247fe1665d" },
          { cells: ["LH", "Anterior pituitary", "Surge causes ovulation; forms the corpus luteum"] },
          { cells: ["ICSH", "Anterior pituitary of males", "Male name of LH; not a female cycle control"], pyqExampleId: "ffadfd53-d2a9-4cf4-b1d5-10a48abf6bbd" },
          { cells: ["Progesterone", "Corpus luteum", "Keeps the endometrium secretory"] },
        ],
      },
      pyqExampleId: "da2af191-9072-416c-a08d-78aacb3e1159",
      selfCheckExample: {
        prompt: "A woman's pituitary is damaged so that it can no longer release LH, though FSH is normal. Which event of her cycle fails, and which structure never forms?",
        steps: [
          "The rapid surge of LH is what ruptures the Graafian follicle, so ovulation fails.",
          "LH also turns the remains of the follicle into the corpus luteum, so no corpus luteum forms.",
        ],
        answer: "Ovulation fails, and no corpus luteum forms.",
      },
      practiceSet: [
        { prompt: "Which gland releases GnRH?", answer: "The hypothalamus" },
        { prompt: "Which hormone, from which structure, keeps the endometrium secretory?", answer: "Progesterone, from the corpus luteum" },
        { prompt: "Which hormone from the implanted embryo keeps the corpus luteum alive?", answer: "hCG" },
        { prompt: "What is the male name for LH?", answer: "ICSH (interstitial cell stimulating hormone)" },
      ],
      traps: [
        {
          title: "ICSH is the male word",
          body: "In an EXCEPT question on female control, GnRH, FSH and LH all belong. **ICSH** is LH named for its action on the male interstitial cells, so it is the odd one.",
        },
        {
          title: "Secondary follicles make the estrogen",
          body: "Under FSH it is the developing **secondary** follicles that secrete estrogen. Primordial and primary follicles and oogonia do not; pick the secondary follicle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbrl-egg-count",
      name: "How many eggs in a lifetime",
      intuition:
        "One egg leaves the ovary in each cycle, so counting eggs is just counting cycles. A 28-day cycle fits 13 times into a year, not 12.",
      definition:
        "**Span:** menarche at about **13 years**, menopause at about **45 to 55 years**; the reproductive age of a woman is about **32 years**.\n\n" +
        "One egg is released per 28-day cycle, alternately from the two ovaries, and 365 ÷ 28 gives about **13 cycles a year**. So a woman releases at most about **13 × 32 = 416 eggs** in her life, out of the more than two million primordial follicles her foetal ovary once held.",
      formula: {
        label: "Eggs released in the reproductive span",
        latex: "\\text{eggs} = 13 \\times \\text{years of reproductive life}",
        symbols: [
          { symbol: "13", meaning: "cycles (and eggs) a year, one egg every 28 days" },
          { symbol: "years", meaning: "years from menarche to menopause" },
        ],
      },
      authoredExample: {
        prompt: "A woman has her menarche at 12 and her menopause at 47, with regular 28-day cycles throughout. About how many eggs does she release?",
        steps: [
          "Years of reproductive life = 47 − 12 = 35 years.",
          "One egg per 28-day cycle is 13 eggs a year.",
          "Eggs = 13 × 35 = 455.",
        ],
        answer: "About 455 eggs.",
      },
      pyqExampleId: "c619ec72-27e6-4235-a212-ce6c82683d02",
      selfCheckExample: {
        prompt: "A woman's reproductive span is 30 years with regular 28-day cycles. About how many eggs does she release, and which hormone surge releases each one?",
        steps: ["Eggs = 13 × 30 = 390.", "Each egg is released when an LH surge ruptures the Graafian follicle."],
        answer: "About 390 eggs; each one by an LH surge.",
      },
      practiceSet: [
        { prompt: "About how many eggs are released in 20 years of regular 28-day cycles?", answer: "13 × 20 = 260" },
        { prompt: "How many 28-day cycles fit into one year?", answer: "About 13" },
        { prompt: "About how many eggs in 25 years of regular 28-day cycles?", answer: "13 × 25 = 325" },
        { prompt: "About how long is the reproductive age of a woman?", answer: "About 32 years" },
      ],
      traps: [
        {
          title: "Count 13, not 12",
          body: "A 28-day cycle gives **13** cycles a year (365 ÷ 28 is about 13), not 12 as months suggest. 12 × 32 = 384 is the trap option; 13 × 32 = 416 is right.",
        },
      ],
    },
  ],
};
