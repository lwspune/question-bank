import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HR_PREGNANCY_NOTE: SubtopicNote = {
  subtopicName: "Pregnancy and Embryonic Development",
  title: "Pregnancy: the Placenta and the Growing Embryo",
  oneLineDefinition:
    "How the placenta forms from chorionic villi and uterine tissue, what it exchanges and which hormones it makes, the three germ layers of the embryo, and what forms in each month of pregnancy.",
  whyItMatters:
    "4 questions. Two are on the placenta: three hormones it secretes (2023) and its name as a fill in the blank (2025). The 2020 paper, on the old syllabus, asked what gastrulation is and what quickening is, with the organs formed in weeks three to six.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhr-placenta",
      name: "The placenta: how it forms, what it does, its hormones",
      intuition:
        "The placenta is a meeting point built by two partners. The embryo sends out tiny finger-like villi, the mother's uterine tissue grows round them, and the two lock together. Across this joint food and oxygen pass to the baby and wastes pass back, and the same organ also works as a hormone gland.",
      definition:
        "- After implantation, finger-like **chorionic villi** grow out of the **trophoblast**. They are surrounded by uterine tissue and maternal blood.\n" +
        "- The villi and the uterine tissue **interdigitate** (fit into each other) and together form the **placenta**: the structural and functional unit between the foetus and the mother's body.\n" +
        "- It supplies **oxygen and nutrients** to the embryo and removes **carbon dioxide and wastes**. The **umbilical cord** links it to the embryo and carries substances both ways.\n" +
        "- It is also an **endocrine tissue**. It makes **hCG** (human chorionic gonadotropin), **hPL** (human placental lactogen), **estrogens** and **progestogens**.\n" +
        "- **Relaxin** is made by the **ovary**, not the placenta, in the later phase of pregnancy. hCG, hPL and relaxin are made in women only during pregnancy.",
      table: {
        columns: ["Hormone", "Made by", "Note"],
        rows: [
          {
            cells: ["hCG", "Placenta", "Made only in pregnancy"],
            noteAmber: "Board 2023 asked for three hormones secreted by the placenta.",
          },
          { cells: ["hPL", "Placenta", "Made only in pregnancy"] },
          { cells: ["Estrogens and progestogens", "Placenta", "Their levels rise several times in the mother's blood"] },
          { cells: ["Relaxin", "Ovary", "Later phase of pregnancy only"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student lists hCG, relaxin and oxytocin as placental hormones. Which two are wrong, and what is the right source of each?",
        steps: [
          "hCG is made by the placenta, so it is right.",
          "Relaxin comes from the ovary in late pregnancy.",
          "Oxytocin is released from the mother's pituitary at childbirth.",
        ],
        answer: "Relaxin (ovary) and oxytocin (maternal pituitary) are wrong",
      },
      practiceSet: [
        { prompt: "From which layer of the blastocyst do the chorionic villi arise?", answer: "The trophoblast" },
        { prompt: "What joins the placenta to the embryo?", answer: "The umbilical cord" },
        { prompt: "Give two jobs of the placenta other than making hormones.", answer: "It supplies oxygen and nutrients to the embryo, and removes carbon dioxide and wastes" },
      ],
      pyqExampleId: "ba56bf62-49ad-409c-b59c-297223e7ae5d",
      traps: [
        {
          title: "Relaxin from the placenta",
          body: "The placenta makes hCG, hPL, estrogens and progestogens. Relaxin is secreted by the ovary in the later phase of pregnancy.",
        },
        {
          title: "A placenta made by the embryo alone",
          body: "The placenta is formed jointly: the chorionic villi come from the embryo's trophoblast and the uterine tissue comes from the mother. A definition naming only one partner is incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhr-embryo-growth",
      name: "Germ layers, gastrulation and the months of pregnancy",
      intuition:
        "Soon after it settles in the uterus, the inner cell mass sorts into three sheets of cells, and every organ later grows from one of them. After that the baby follows a timetable: heart first, then limbs, most organ systems by three months, the first kicks in the fifth month, and a full-term baby at nine months.",
      definition:
        "- Right after implantation the **inner cell mass** (the embryo) forms an outer **ectoderm** and an inner **endoderm**. A **mesoderm** soon appears between them. These three **germ layers** give rise to all the tissues and organs.\n" +
        "- The forming of the three germ layers from the inner cell mass is called **gastrulation**. The 2020 paper, on the old RBSE syllabus, asked this term; the present NCERT book describes the layers without using the word.\n" +
        "- The inner cell mass has **stem cells**, which can give rise to all tissues and organs.\n" +
        "- **After one month:** the heart is formed. Its sound through a stethoscope is the first sign of a growing foetus. Organ formation starts in these early weeks.\n" +
        "- **End of the second month:** limbs and digits.\n" +
        "- **End of 12 weeks (first trimester):** most major organ systems are formed.\n" +
        "- **Fifth month:** the first movements of the foetus, called **quickening**, and hair on the head.\n" +
        "- **End of about 24 weeks (second trimester):** fine body hair, eyelids separate, eyelashes form. **End of nine months:** fully developed and ready for birth.",
      table: {
        columns: ["When", "What forms or happens"],
        rows: [
          { cells: ["Just after implantation", "Ectoderm, endoderm, then mesoderm (gastrulation)"] },
          {
            cells: ["After one month", "Heart formed; heart sound can be heard"],
            noteAmber: "Board 2020 asked which organs form in weeks three to six of pregnancy.",
          },
          { cells: ["End of second month", "Limbs and digits"] },
          { cells: ["End of first trimester (12 weeks)", "Most major organ systems"] },
          { cells: ["Fifth month", "First movements (quickening), hair on the head"] },
          { cells: ["End of second trimester (about 24 weeks)", "Fine body hair, eyelids separate, eyelashes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman first feels her baby move in the 19th week of pregnancy. What is this event called, and in which month does it usually fall?",
        steps: [
          "The first movements of the foetus felt by the mother are called quickening.",
          "Four months of pregnancy is about 17 weeks, so week 19 falls in the fifth month, when the first movements are usually felt.",
        ],
        answer: "Quickening, in the fifth month",
      },
      practiceSet: [
        { prompt: "Name the germ layer that appears between the ectoderm and the endoderm.", answer: "The mesoderm" },
        { prompt: "Which cells of the inner cell mass can form every tissue and organ?", answer: "Stem cells" },
        { prompt: "By the end of which trimester do eyelashes form?", answer: "The second trimester, about 24 weeks" },
      ],
      pyqExampleId: "4d456b6d-8828-4f22-ab34-d40999b689e5",
      traps: [
        {
          title: "Germ layers from the trophoblast",
          body: "The trophoblast forms the chorionic villi and joins the placenta. The germ layers come from the inner cell mass.",
        },
        {
          title: "Limbs before the heart",
          body: "The heart is formed after one month; limbs and digits come only by the end of the second month.",
        },
      ],
    },
  ],
};
