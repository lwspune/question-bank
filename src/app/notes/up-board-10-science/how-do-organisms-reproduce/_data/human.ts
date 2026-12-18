import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_RP_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Reproduction in Human Beings",
  title: "Reproduction in Human Beings",
  oneLineDefinition:
    "The ovaries release an egg each month, fertilisation happens in the oviduct and the embryo grows in the uterus; family planning methods prevent pregnancy, and some diseases spread by sexual contact.",
  whyItMatters:
    "5 questions, all 2026: the female reproductive system with a diagram, a long answer asked twice, a note on two methods of family planning, and MCQs on where a loop (Copper-T) is placed and which disease is not sexually transmitted.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsrp-human-systems",
      name: "The human reproductive systems",
      intuition:
        "The female system is a pathway: the ovary releases an egg, the oviduct is where a sperm meets it, and the uterus is the room where the baby grows for nine months.",
      definition:
        "- **Female system:**\n" +
        "- **Ovaries** (a pair): make eggs and the hormones oestrogen and progesterone. A girl is born with thousands of immature eggs; from puberty one matures and is released each month.\n" +
        "- **Oviducts (fallopian tubes):** carry the egg from the ovary to the uterus; **fertilisation** happens here.\n" +
        "- **Uterus (womb):** the embryo is implanted in its thick lining and grows, getting food from the mother's blood through the **placenta**. If no egg is fertilised, the lining breaks down and comes out as **menstruation**.\n" +
        "- **Cervix** opens into the **vagina**, which receives sperm and is the birth canal.\n" +
        "- **Male system:** testes make sperm and testosterone (outside the body, in the scrotum, where it is cooler); the vas deferens carries sperm to the urethra; the seminal vesicles and prostate add fluid.\n" +
        "- The diagram labels ovary, oviduct with its funnel, uterus, cervix and vagina.",
      table: {
        columns: ["Organ", "Job"],
        rows: [
          { cells: ["Ovary", "Makes eggs and female hormones"] },
          { cells: ["Oviduct", "Carries the egg; site of fertilisation"] },
          { cells: ["Uterus", "Embryo implants and develops"] },
          { cells: ["Placenta", "Passes food and oxygen from mother to embryo"] },
          { cells: ["Vagina", "Receives sperm; birth canal"] },
        ],
      },
      practiceSet: [
        { prompt: "Where does fertilisation take place in humans?", answer: "In the oviduct (fallopian tube)" },
        { prompt: "How does the embryo get food in the uterus?", answer: "From the mother's blood through the placenta" },
        { prompt: "What is menstruation?", answer: "The breakdown and removal of the uterus lining when the egg is not fertilised" },
      ],
      pyqExampleId: "a6c74609-ec7d-4016-82d9-1bd8ebfcb9b3",
      traps: [
        {
          title: "Fertilisation in the uterus",
          body: "The egg is fertilised in the OVIDUCT; the zygote then moves to the UTERUS to implant.",
        },
        {
          title: "Diagram without labels",
          body: "The marks are on labels: both ovaries, both oviducts, uterus, cervix and vagina.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsrp-contraception",
      name: "Family planning and sexually transmitted diseases",
      intuition:
        "Every family planning method blocks one step: stop the sperm meeting the egg, stop the egg being released, or stop the embryo settling in.",
      definition:
        "- **Sexually transmitted diseases** spread by sexual contact: bacterial ones like **gonorrhoea** and **syphilis**, viral ones like **warts** and **HIV-AIDS**. A condom helps prevent them. Cholera is NOT sexually transmitted; it spreads by dirty water and food.",
      table: {
        columns: ["Method", "How it works"],
        rows: [
          { cells: ["Barrier (condom)", "Stops sperm reaching the egg; also protects against STDs"] },
          { cells: ["Hormonal (oral pills)", "Change the hormone balance so no egg is released"] },
          { cells: ["Loop or Copper-T", "Placed in the uterus to prevent pregnancy"] },
          { cells: ["Surgery", "Vasectomy (vas deferens blocked) or tubectomy (oviduct blocked)"] },
        ],
      },
      practiceSet: [
        { prompt: "Where is a Copper-T placed?", answer: "In the uterus" },
        { prompt: "Which contraceptive method also protects against sexually transmitted diseases?", answer: "The condom (barrier method)" },
        { prompt: "Name two sexually transmitted diseases.", answer: "Gonorrhoea and syphilis (also HIV-AIDS)" },
      ],
      pyqExampleId: "e386c478-6e38-4fc3-9588-84545585f956",
      traps: [
        {
          title: "Copper-T in the vagina",
          body: "A loop or Copper-T is placed in the UTERUS, not the vagina or oviduct.",
        },
        {
          title: "Cholera as an STD",
          body: "Cholera spreads through contaminated water and food. Gonorrhoea, syphilis and AIDS are the sexually transmitted ones.",
        },
      ],
    },
  ],
};
