import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HR_MENSTRUAL_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle",
  title: "Menstrual Cycle: Phases, Hormones and the Corpus Luteum",
  oneLineDefinition:
    "The four phases of the 28 to 29 day cycle, the LH surge that causes ovulation, and the corpus luteum that forms in the ovary and keeps the endometrium ready.",
  whyItMatters:
    "3 questions, all objective parts: the word ovulation as a fill in the blank (2024), the hormone that induces ovulation as an MCQ (2025), and a true or false on where the corpus luteum is found (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhr-cycle-hormones",
      name: "Phases of the cycle and the LH surge",
      intuition:
        "Picture the cycle as a calendar with one big day in the middle. The first days clear out the old lining, the next days rebuild it and ripen a follicle, and on about day 14 a sudden rush of LH bursts the follicle. The days after that wait to see whether a pregnancy starts.",
      definition:
        "- The reproductive cycle of female primates (monkeys, apes, humans) is the **menstrual cycle**. The first menstruation, at puberty, is **menarche**.\n" +
        "- It repeats on average every **28/29 days**, and one ovum is released in the middle of each cycle.\n" +
        "- **Menstrual phase (3 to 5 days):** the endometrium and its blood vessels break down and flow out. It happens only when the released ovum is not fertilised.\n" +
        "- **Follicular phase:** primary follicles grow into a mature **Graafian follicle**, and the endometrium regenerates by proliferation. LH and FSH rise slowly and the growing follicles secrete **estrogens**.\n" +
        "- **Ovulatory phase:** LH and FSH peak about the **14th day**. The sharp peak of LH, the **LH surge**, makes the Graafian follicle burst and release the ovum: **ovulation**.\n" +
        "- **Luteal phase:** what is left of the follicle becomes the **corpus luteum**.",
      table: {
        columns: ["Phase", "In the ovary", "In the uterus"],
        rows: [
          { cells: ["Menstrual (3 to 5 days)", "No mature follicle yet", "Endometrium breaks down and flows out"] },
          { cells: ["Follicular", "Follicle grows to Graafian; estrogens rise", "Endometrium rebuilds"] },
          {
            cells: ["Ovulatory (about day 14)", "LH surge bursts the follicle", "Lining stays thick"],
            noteAmber: "Board 2024 asked the word ovulation; Board 2025 asked the hormone, LH.",
          },
          { cells: ["Luteal", "Corpus luteum forms", "Endometrium kept ready by progesterone"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman's cycle is regular at 28 days. On about which day is she likely to ovulate, and which hormone peak causes it?",
        steps: [
          "Ovulation comes in the middle of the cycle: half of 28 is 14.",
          "The burst of the Graafian follicle is caused by the LH surge.",
        ],
        answer: "Around day 14, caused by the LH surge",
      },
      practiceSet: [
        { prompt: "What is the first menstruation at puberty called?", answer: "Menarche" },
        { prompt: "How long does the menstrual flow usually last?", answer: "3 to 5 days" },
        { prompt: "Which hormones do the growing follicles secrete in the follicular phase?", answer: "Estrogens" },
      ],
      pyqExampleId: "9e9d14c2-2a01-4cb7-a1d8-0dc510f42739",
      traps: [
        {
          title: "FSH for ovulation",
          body: "FSH and LH both peak at mid-cycle, but it is the LH surge that bursts the Graafian follicle. An MCQ listing TSH, ACTH or STH beside LH is testing exactly this.",
        },
        {
          title: "Missing a period always means pregnancy",
          body: "Lack of menstruation may point to pregnancy, but stress or poor health can also cause it. Write \"may\" in a reason question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-corpus-luteum",
      name: "The corpus luteum and menopause",
      intuition:
        "After the follicle bursts, its leftover cells do not simply die. They turn into a short-lived gland that keeps the womb lining ready, like a caretaker who stays on to see whether a guest arrives. No guest, and the caretaker leaves; the lining then falls away.",
      definition:
        "- The **corpus luteum** forms **in the ovary** in the luteal phase, from the remaining parts of the burst Graafian follicle.\n" +
        "- It secretes large amounts of **progesterone**, which keeps up the endometrium. Such an endometrium is needed for implantation and the rest of pregnancy.\n" +
        "- In pregnancy all events of the menstrual cycle stop and there is no menstruation.\n" +
        "- **Without fertilisation** the corpus luteum degenerates. The endometrium then breaks down and menstruation starts a new cycle.\n" +
        "- The cycles stop at about **50 years of age**: this is **menopause**. Regular cycles show a normal reproductive phase, from menarche to menopause.",
      table: {
        columns: ["Statement", "True or false", "Reason"],
        rows: [
          {
            cells: ["The corpus luteum is found in the testis", "False", "It forms in the ovary from the burst Graafian follicle"],
            noteAmber: "Board 2025 asked this as a true or false.",
          },
          { cells: ["The corpus luteum secretes progesterone", "True", "Progesterone keeps the endometrium ready"] },
          { cells: ["The corpus luteum lasts even without fertilisation", "False", "It degenerates, and menstruation follows"] },
          { cells: ["Menstrual cycles stop at about 50 years", "True", "This stop is menopause"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a non-pregnant cycle, the corpus luteum stops working. What happens next in the uterus?",
        steps: [
          "Progesterone falls when the corpus luteum degenerates.",
          "Without progesterone the endometrium cannot be kept up, so it breaks down.",
        ],
        answer: "The endometrium disintegrates and menstruation begins a new cycle",
      },
      practiceSet: [
        { prompt: "From what does the corpus luteum form?", answer: "From the remaining parts of the Graafian follicle after ovulation" },
        { prompt: "Name the stopping of menstrual cycles at about 50 years.", answer: "Menopause" },
        { prompt: "Does menstruation occur during pregnancy?", answer: "No; all events of the menstrual cycle stop" },
      ],
      pyqExampleId: "b1dbc0bc-5769-40f4-bd0a-31752ef7ecbc",
      traps: [
        {
          title: "Estrogen as the corpus luteum hormone",
          body: "The corpus luteum is known for large amounts of progesterone. Estrogens are the main secretion of the growing follicles before ovulation.",
        },
        {
          title: "A bare \"False\"",
          body: "A true or false part earns its mark on the word, but the written answer is safer with the reason: the corpus luteum is in the ovary, not the testis.",
        },
      ],
    },
  ],
};
