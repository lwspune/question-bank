import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HR_MENSTRUAL_NOTE: SubtopicNote = {
  subtopicName: "Menstrual Cycle",
  title: "The Menstrual Cycle and the Corpus Luteum",
  oneLineDefinition:
    "The four phases of the human menstrual cycle, the LH surge that causes ovulation, the corpus luteum and its progesterone, and how the menstrual cycle differs from the estrus cycle of other mammals.",
  whyItMatters:
    "3 questions, in 2020, 2025 and 2026. Two are on the corpus luteum (the hormone it secretes, and its name as a fill in the blank); the 2020 paper asked how the estrus cycle differs from the menstrual cycle.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhr-cycle-phases",
      name: "Phases of the menstrual cycle and the corpus luteum",
      intuition:
        "Each month the body prepares for a baby and then, if none comes, starts over. The ovary ripens a follicle while the uterus rebuilds its lining; an LH peak releases the egg; the empty follicle turns into a yellow gland that keeps the lining ready with progesterone. With no fertilisation that gland fades, the lining breaks down and the bleeding starts the next round.",
      definition:
        "- The reproductive cycle of female **primates** (monkeys, apes, humans) is the **menstrual cycle**. In women it repeats about every **28 or 29 days**. The first menstruation, at puberty, is **menarche**; the cycles stop around 50 years, at **menopause**.\n" +
        "- **Menstrual phase** (3 to 5 days): the endometrium and its blood vessels break down and flow out. It happens only when the released ovum is not fertilised.\n" +
        "- **Follicular phase:** primary follicles grow into a mature **Graafian follicle** and the endometrium regrows by proliferation. LH and FSH rise slowly and the growing follicles secrete **estrogens**.\n" +
        "- **Ovulatory phase:** LH and FSH peak around the **14th day**. The sharp rise of LH, the **LH surge**, ruptures the Graafian follicle and releases the ovum (**ovulation**).\n" +
        "- **Luteal phase:** what is left of the Graafian follicle becomes the **corpus luteum**, which secretes large amounts of **progesterone**. Progesterone keeps the endometrium ready for implantation.\n" +
        "- Without fertilisation the corpus luteum degenerates, the endometrium breaks down and menstruation begins a new cycle. In pregnancy the cycle stops and there is no menstruation.",
      table: {
        columns: ["Phase", "In the ovary", "In the uterus", "Key hormone"],
        rows: [
          { cells: ["Menstrual", "Corpus luteum of the last cycle has degenerated", "Endometrium breaks down, flow for 3 to 5 days", "Progesterone falls"] },
          { cells: ["Follicular", "Primary follicles grow into a Graafian follicle", "Endometrium regrows", "FSH, LH rising; estrogens"] },
          { cells: ["Ovulatory", "Graafian follicle ruptures, ovum released", "Endometrium thick", "LH surge"] },
          {
            cells: ["Luteal", "Corpus luteum forms from the follicle", "Endometrium kept ready", "Progesterone"],
            noteAmber: "Board 2025 asked the hormone of the corpus luteum (MCQ) and Board 2026 asked its name (fill in the blank).",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A woman with a regular 28-day cycle starts bleeding on 3 March. Around which date is she likely to ovulate, and which hormone peak causes it?",
        steps: [
          "The first day of bleeding is day 1 of the cycle, so 3 March is day 1.",
          "Ovulation comes around day 14, which is 13 days later: 3 + 13 = 16 March.",
          "The rupture of the Graafian follicle is caused by the LH surge.",
        ],
        answer: "Around 16 March, caused by the LH surge",
      },
      practiceSet: [
        { prompt: "What is menarche?", answer: "The first menstruation, which begins at puberty" },
        { prompt: "Which hormones do the growing follicles secrete during the follicular phase?", answer: "Estrogens" },
        { prompt: "What happens to the corpus luteum when the ovum is not fertilised?", answer: "It degenerates, the endometrium breaks down and menstruation follows" },
      ],
      pyqExampleId: "185ca89a-fe90-4415-9f85-d66ed4a1e226",
      traps: [
        {
          title: "Estrogen from the corpus luteum",
          body: "The hormone the corpus luteum secretes in large amounts is progesterone. Estrogens come mainly from the growing follicles in the follicular phase.",
        },
        {
          title: "FSH causes ovulation",
          body: "Both LH and FSH peak in mid-cycle, but it is the LH surge that ruptures the Graafian follicle.",
        },
        {
          title: "Every missed period means pregnancy",
          body: "A missed period may point to pregnancy, but stress and poor health can also stop menstruation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhr-estrus-menstrual",
      name: "Menstrual cycle and estrus cycle compared",
      intuition:
        "Humans and other primates shed the uterus lining with bleeding every month. Cows, dogs and most other mammals do not bleed this way; instead the female comes into heat for a short time, and only then accepts a mate.",
      definition:
        "- The **menstrual cycle** is seen only in **primates**: monkeys, apes and humans.\n" +
        "- The **estrus cycle** is the reproductive cycle of **non-primate mammals** such as cows, sheep, dogs and rats.\n" +
        "- In the menstrual cycle the endometrium breaks down and flows out as **menstrual bleeding** at the end of every cycle without fertilisation. In the estrus cycle there is **no menstrual bleeding**.\n" +
        "- In the estrus cycle the female is sexually receptive only during a short period called **estrus (heat)**. There is no such single period of heat in the menstrual cycle.\n" +
        "- This comparison was asked in 2020, on the old RBSE syllabus. The present NCERT book names only the menstrual cycle of primates, so give it less time than the phases above.",
      table: {
        columns: ["Point", "Menstrual cycle", "Estrus cycle"],
        rows: [
          {
            cells: ["Found in", "Primates (monkeys, apes, humans)", "Non-primate mammals (cow, sheep, dog, rat)"],
            noteAmber: "Board 2020 asked for the differences between the two cycles.",
          },
          { cells: ["Bleeding", "Menstrual flow at the end of the cycle", "No menstrual flow"] },
          { cells: ["Sexual receptivity", "Not limited to one short period", "Only during estrus (heat)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer says his cow is \"in heat\". Which reproductive cycle does a cow have, and what does \"in heat\" mean?",
        steps: [
          "A cow is a non-primate mammal, so it has the estrus cycle.",
          "\"In heat\" is the estrus period, the only time the female is sexually receptive.",
        ],
        answer: "The estrus cycle; heat is the short period when she accepts mating",
      },
      practiceSet: [
        { prompt: "Name two animals that show the menstrual cycle other than humans.", answer: "Monkeys and apes" },
        { prompt: "Is there menstrual bleeding in a dog's reproductive cycle?", answer: "No: a dog has the estrus cycle, which has no menstrual flow" },
      ],
      pyqExampleId: "34efc433-14ea-4da3-ae4d-12b55142aec1",
      traps: [
        {
          title: "One-sided differences",
          body: "A difference must say what happens in both cycles on the same point. \"Menstrual cycle has bleeding\" alone is half a point; add \"the estrus cycle has none\".",
        },
      ],
    },
  ],
};
