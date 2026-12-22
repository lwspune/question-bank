import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HR_MENSTRUAL_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle",
  title: "Menstrual Cycle: Phases, the LH Surge and the Corpus Luteum",
  oneLineDefinition:
    "The menstrual, follicular, ovulatory and luteal phases with the changes in the ovary and uterus, the hormones LH, FSH, estrogen and progesterone, the LH surge, and menarche and menopause.",
  whyItMatters:
    "4 questions here, all from board papers and the most of any page in this chapter. Three are MCQs: which hormone maintains the endometrium (2024, and again in 2025) and which hormone's surge causes ovulation (2026 Exam 2). The fourth, a 3-mark question in 2026 Exam 2, asks the changes in the ovary and uterus in the follicular phase and the meaning of menopause.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhr-follicular",
      name: "Menstrual and follicular phases, the LH surge and menopause",
      intuition:
        "Every month the body gets ready for a baby. First the old lining is shed. Then a follicle grows in the ovary while the uterus rebuilds its lining. In the middle of the cycle a sudden flood of LH bursts the ripe follicle and the ovum is released. Keep two columns, ovary and uterus, for each phase, because the board asks them side by side.",
      definition:
        "- The reproductive cycle of female primates (monkeys, apes and humans) is the **menstrual cycle**. In humans menstruation repeats about every **28 or 29 days**. The first menstruation, at puberty, is **menarche**.\n" +
        "- **Menstrual phase:** menstrual flow for **3 to 5 days**, caused by the breakdown of the **endometrial lining** and its blood vessels. It happens only when the released ovum is **not fertilised**.\n" +
        "- **Follicular phase:** in the **ovary**, the **primary follicles grow into a fully mature Graafian follicle**; in the **uterus**, the **endometrium regenerates through proliferation**. The pituitary hormones **LH and FSH** rise gradually and drive follicle growth and the **secretion of estrogens by the growing follicles**.\n" +
        "- **Ovulatory phase:** LH and FSH both peak in the middle of the cycle (**about day 14**). The rapid rise of LH to its maximum, the **LH surge**, makes the Graafian follicle **rupture and release the ovum**: this is **ovulation**.\n" +
        "- **Menopause:** menstrual cycles stop at **around 50 years** of age. Cyclic menstruation marks the normal reproductive phase, from menarche to menopause.",
      table: {
        columns: ["Phase", "In the ovary", "In the uterus"],
        rows: [
          { cells: ["Menstrual", "The corpus luteum of the last cycle has degenerated", "Endometrium breaks down; menstrual flow"] },
          { cells: ["Follicular", "Primary follicles grow into a Graafian follicle", "Endometrium regenerates by proliferation"] },
          {
            cells: ["Ovulatory", "LH surge ruptures the Graafian follicle; ovum released", "Endometrium has regenerated"],
            noteAmber: "Board 2026 asked which hormone's surge causes ovulation.",
            pyqExampleId: "643c2a69-6192-4837-b330-523a6c0ea7b0",
          },
          { cells: ["Luteal", "Corpus luteum forms and secretes progesterone", "Endometrium is maintained"] },
        ],
      },
      selfCheckExample: {
        prompt: "What causes the menstrual flow, and why can a missed period not always be taken as a sign of pregnancy?",
        steps: [
          "The flow is the breakdown of the endometrial lining of the uterus and its blood vessels, which comes out through the vagina.",
          "It happens only when the ovum is not fertilised, so a missed period may mean pregnancy.",
          "But stress and poor health can also stop menstruation, so a missed period alone does not prove pregnancy.",
        ],
        answer: "Breakdown of the endometrium and its blood vessels; a missed period can also be due to stress or poor health",
      },
      practiceSet: [
        { prompt: "What name is given to a girl's first menstruation, and when does it happen?", answer: "Menarche; at puberty" },
        { prompt: "Which hormone do the growing follicles secrete in the follicular phase?", answer: "Estrogen" },
        { prompt: "On about which day of a 28-day cycle does ovulation happen?", answer: "About day 14" },
        { prompt: "Which two hormones reach their peak in the middle of the cycle?", answer: "LH and FSH" },
      ],
      pyqExampleId: "7c8cabec-77bc-4931-8db5-7316d406fe5e",
      traps: [
        {
          title: "Picking FSH for ovulation",
          body: "FSH rises too and helps the follicle grow, so it tempts a hurried student. The rupture of the Graafian follicle is caused by the LH surge.",
        },
        {
          title: "Answering for the ovary only",
          body: "A question on the follicular phase asks two organs. Write the ovary change (follicle grows into a Graafian follicle) and the uterus change (endometrium regenerates), or you lose half the marks.",
        },
        {
          title: "hCG in the menstrual cycle",
          body: "hCG and hPL are made only during pregnancy. They play no part in an ordinary cycle, so they are wrong in any question on ovulation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhr-lutealphase",
      name: "The luteal phase: corpus luteum and progesterone",
      intuition:
        "After the ovum leaves, the empty follicle does not go to waste. It becomes the corpus luteum, a small hormone gland that pours out progesterone to keep the uterus lining thick, just in case an embryo arrives. No embryo, no need: the corpus luteum dies, the lining falls, and a new cycle begins.",
      definition:
        "- **Luteal phase:** after ovulation, the remaining parts of the Graafian follicle change into the **corpus luteum**.\n" +
        "- The corpus luteum secretes **large amounts of progesterone**, which is essential for the **maintenance of the endometrium**.\n" +
        "- Such an endometrium is needed for the **implantation of the fertilised ovum** and the other events of pregnancy.\n" +
        "- During pregnancy all events of the menstrual cycle stop and there is **no menstruation**.\n" +
        "- If fertilisation does not happen, the **corpus luteum degenerates**. The endometrium then disintegrates, giving **menstruation** and the start of a new cycle.",
      table: {
        columns: ["If the ovum is", "Corpus luteum", "Endometrium"],
        rows: [
          {
            cells: ["Fertilised", "Stays and keeps secreting progesterone", "Maintained for implantation; no menstruation"],
            noteAmber: "Board 2024 asked what progesterone from the corpus luteum maintains.",
            pyqExampleId: "69a444c2-b950-4a45-9965-f80b15285de1",
          },
          { cells: ["Not fertilised", "Degenerates", "Disintegrates; menstruation begins"] },
        ],
      },
      selfCheckExample: {
        prompt: "A released ovum is not fertilised. What happens to the corpus luteum, and how does that lead to the next menstruation?",
        steps: [
          "Without fertilisation the corpus luteum degenerates, so its progesterone output falls.",
          "Without progesterone the endometrium cannot be maintained and disintegrates.",
          "The breakdown of the endometrium is the menstrual flow, which marks a new cycle.",
        ],
        answer: "The corpus luteum degenerates, progesterone falls, the endometrium breaks down and menstruation starts",
      },
      practiceSet: [
        { prompt: "Which structure in the ovary changes into the corpus luteum after the ovum is released?", answer: "The remaining parts of the Graafian follicle" },
        { prompt: "Why is there no menstruation during pregnancy?", answer: "All events of the menstrual cycle stop during pregnancy, as the endometrium is maintained" },
        { prompt: "Name the phase of the cycle in which the corpus luteum is active.", answer: "The luteal phase" },
      ],
      pyqExampleId: "9dec2ed8-6fd5-4a23-bb62-2d948790c7d5",
      traps: [
        {
          title: "Estrogen for the endometrium of the luteal phase",
          body: "Estrogen from the growing follicles helps the lining regrow in the follicular phase. Keeping the lining ready for implantation is the work of progesterone from the corpus luteum.",
        },
        {
          title: "Endometrium and myometrium confused",
          body: "Progesterone maintains the endometrium, the inner glandular lining where the embryo implants. The myometrium is the muscle layer and is the distractor in the options.",
        },
      ],
    },
  ],
};
