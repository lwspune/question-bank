import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_MENSTRUAL_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle",
  title: "Menstrual Cycle: Four Phases and Their Hormones",
  oneLineDefinition:
    "The 28 day cycle of changes in the ovary and uterus: menstrual, proliferative, ovulatory and secretory phases, each driven by FSH, LH, estrogen and progesterone.",
  whyItMatters:
    "Four questions. The 2024 board paper asked what the corpus luteum becomes without fertilization, and 2026 asked the phase after ovulation. The exercise asks all four phases with their hormonal control.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-cycle-phases",
      name: "The four phases and their hormonal control",
      intuition:
        "Each month the uterus builds a soft bed for a baby. If no embryo arrives, the bed is pulled down and rebuilt. FSH and estrogen do the building, an LH surge releases the egg, and progesterone keeps the bed ready.",
      definition:
        "The **menstrual cycle** is a feature of primates. It repeats about every **28 days**, under the **gonadotropins** (FSH, LH) and the **ovarian hormones** (estrogen, progesterone). The first cycle is **menarche** (about 13 years); cycles stop at **menopause** (45 to 55 years).\n\n" +
        "- **Menstrual phase (day 1 to 5):** a fall in progesterone and estrogen releases **prostaglandins**; the endometrium breaks down and is shed (45 to 100 ml of blood) with the unfertilized oocyte. The blood does not clot because of **fibrinolysin**. The endometrium thins to about 1 mm. Under **FSH**, primordial follicles start growing.\n" +
        "- **Proliferative (follicular) phase (day 5 to 13):** **GnRH** releases **FSH**; one secondary follicle becomes the Graafian follicle, the rest undergo atresia. Rising **estrogen** regenerates the endometrium to 3 to 5 mm.\n" +
        "- **Ovulatory phase (day 14):** the **shortest** phase. An **LH surge** (positive feedback) ruptures the Graafian follicle and releases the **secondary oocyte**.\n" +
        "- **Secretory (luteal) phase (day 15 to 28):** the **longest** phase, 14 days. Under LH the follicle becomes the **corpus luteum**, which secretes **progesterone**, some estrogen and **inhibin** (stops FSH). The endometrium thickens to 8 to 10 mm, its glands coil and secrete, ready for implantation.\n\n" +
        "If the egg is fertilized and implanted, **hCG** keeps the corpus luteum alive; hCG in blood or urine indicates pregnancy.",
      table: {
        columns: ["Phase", "Days", "Main hormone", "Endometrium"],
        rows: [
          { cells: ["Menstrual", "1 to 5", "Fall of progesterone and estrogen", "Shed; about 1 mm"] },
          { cells: ["Proliferative", "5 to 13", "FSH, estrogen", "Regenerates; 3 to 5 mm"], pyqExampleId: "fe2ed3f1-9d6a-4702-8b0a-d8851901a98b" },
          { cells: ["Ovulatory", "14", "LH surge", "Follicle ruptures"] },
          { cells: ["Secretory", "15 to 28", "Progesterone", "Secretory; 8 to 10 mm"] },
        ],
      },
      pyqExampleId: "6f7b8a56-4331-40a9-a75d-234b4ceee3db",
      selfCheckExample: {
        prompt: "Progesterone levels drop sharply on day 27. What happens next, and why?",
        steps: [
          "Progesterone from the corpus luteum keeps the endometrium thick.",
          "When it falls, prostaglandins break the endometrium down.",
        ],
        answer: "Menstruation begins: the endometrium is shed because the corpus luteum has degenerated without fertilization.",
      },
      practiceSet: [
        { prompt: "Which is the shortest phase of the menstrual cycle?", answer: "The ovulatory phase" },
        { prompt: "Which hormone surge causes ovulation?", answer: "LH" },
        { prompt: "Why does menstrual blood not clot?", answer: "It contains fibrinolysin" },
        { prompt: "Which hormone from the corpus luteum stops FSH secretion?", answer: "Inhibin" },
      ],
      traps: [
        {
          title: "Phase after ovulation: secretory, not proliferative",
          body: "The **proliferative** phase comes **before** ovulation (estrogen). The **secretory (luteal)** phase comes **after** it (progesterone) and is the longest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-corpus-luteum",
      name: "Ovulation and the corpus luteum",
      intuition:
        "The burst follicle does not go to waste. It turns into a small yellow gland that keeps the uterus ready. If no baby comes, it fades to a white scar in two weeks.",
      definition:
        "**Ovulation** is the rupture of the mature Graafian follicle and release of the **secondary oocyte**, usually on **day 14**, under an LH surge. It may bring mild pain in the lower abdomen. Each cycle the egg comes alternately from one ovary.\n\n" +
        "The remaining follicle becomes the **corpus luteum**, a temporary endocrine gland secreting progesterone. Without fertilization it lives about **two weeks** and degenerates into a white scar, the **corpus albicans**. With fertilization, **hCG** extends its life.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Ovulation", "Release of the secondary oocyte from the Graafian follicle"], pyqExampleId: "a986f7ba-add0-435e-a7a5-f2b153bb3ddb" },
          { cells: ["Corpus luteum", "Ruptured follicle; secretes progesterone"] },
          { cells: ["Corpus albicans", "White scar left by a degenerated corpus luteum"] },
        ],
      },
      pyqExampleId: "c493c88a-25e0-4329-b827-01c8852403bf",
      selfCheckExample: {
        prompt: "A woman is pregnant. Why does her corpus luteum not turn into a corpus albicans?",
        steps: ["The implanted embryo secretes hCG.", "hCG extends the life and secretion of the corpus luteum."],
        answer: "hCG from the implanted embryo keeps the corpus luteum alive and secreting.",
      },
      practiceSet: [
        { prompt: "On which day of the cycle does ovulation usually occur?", answer: "Day 14" },
        { prompt: "Rupturing of follicles and discharge of ova is called ...", answer: "Ovulation" },
        { prompt: "What does the corpus luteum secrete?", answer: "Progesterone (with some estrogen and inhibin)" },
      ],
      traps: [
        {
          title: "Capacitation and gestation are other words",
          body: "**Capacitation** activates sperms in the female tract; **gestation** is pregnancy. Release of the ovum is **ovulation**.",
        },
      ],
    },
  ],
};
