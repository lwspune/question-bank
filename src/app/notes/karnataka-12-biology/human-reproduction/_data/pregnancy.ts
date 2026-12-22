import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HR_PREGNANCY_NOTE: SubtopicNote = {
  subtopicName: "Pregnancy and Embryonic Development",
  title: "Pregnancy: the Placenta, Its Hormones and the Growing Foetus",
  oneLineDefinition:
    "How the chorionic villi and uterine tissue form the placenta, what it supplies and removes, the hormones it makes, the hormones made only in pregnancy, and the main steps of the foetus month by month.",
  whyItMatters:
    "2 questions here, both 3-mark answers from board papers and both on the placenta: what it is with four of its hormones (2024), and what it is with two of its functions (2026 Exam 1). Every answer opens with the same definition, so learn it word for word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhr-placenta",
      name: "The placenta: how it forms and what it does",
      intuition:
        "The embryo cannot eat or breathe, so it borrows from the mother. Tiny fingers from the embryo's outer layer push into the uterus wall and lock with it, close to the mother's blood. That locked zone is the placenta: food and oxygen cross one way, wastes cross the other, and the umbilical cord is the pipe to the baby.",
      definition:
        "- Once the blastocyst has implanted, its **trophoblast** grows finger-like projections, the **chorionic villi**, which lie in uterine tissue bathed in maternal blood.\n" +
        "- The chorionic villi and the uterine tissue **interdigitate** (lock into each other) and together form the **placenta**, a **structural and functional unit between the developing embryo (foetus) and the maternal body**.\n" +
        "- The placenta supplies **oxygen and nutrients** to the embryo and removes **carbon dioxide and excretory wastes** made by the embryo. It also acts as an **endocrine tissue**.\n" +
        "- The placenta is joined to the embryo by the **umbilical cord**, which carries substances to and from the embryo.\n" +
        "- **The growing foetus:** after one month the heart forms; by the end of the second month limbs and digits appear; by the end of 12 weeks (first trimester) most major organ systems are formed; in the fifth month the first movements and hair on the head appear; by about 24 weeks (end of the second trimester) the body has fine hair, the eyelids separate and eyelashes form; by nine months the foetus is ready for delivery.",
      table: {
        columns: ["Function of the placenta", "What it means for the embryo"],
        rows: [
          { cells: ["Supply", "Oxygen and nutrients pass from the mother's blood to the embryo"] },
          { cells: ["Removal", "Carbon dioxide and excretory wastes pass from the embryo to the mother's blood"] },
          { cells: ["Endocrine", "Makes hormones that keep the pregnancy going"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which part of the blastocyst sends out the chorionic villi, and what joins the placenta to the embryo?",
        steps: [
          "After implantation the chorionic villi grow out from the trophoblast, the outer layer of the blastocyst.",
          "The placenta is joined to the embryo by the umbilical cord, which carries substances to and from it.",
        ],
        answer: "The trophoblast; the umbilical cord",
      },
      practiceSet: [
        { prompt: "By the end of which month of pregnancy does the foetus develop limbs and digits?", answer: "The second month" },
        { prompt: "In which month are the first movements of the foetus usually felt?", answer: "The fifth month" },
        { prompt: "What is the first sign of a growing foetus that a doctor can hear through a stethoscope?", answer: "The heart sound" },
      ],
      pyqExampleId: "e7b660dc-50c8-4cc7-ad3e-65b7dc9cacd4",
      traps: [
        {
          title: "Placenta made by the embryo alone",
          body: "The placenta is formed jointly: the chorionic villi from the embryo's trophoblast and the uterine tissue of the mother. Name both in the definition.",
        },
        {
          title: "Leaving out the waste half",
          body: "A function answer that gives only oxygen and food is half the story. The placenta also removes carbon dioxide and excretory wastes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhr-placentahormones",
      name: "Hormones of the placenta and of pregnancy",
      intuition:
        "Pregnancy needs its own chemical messages. The placenta itself makes several hormones, and in the last part of pregnancy the ovary adds one more. Three of these are pregnancy only: if they show up, a baby is on the way.",
      definition:
        "- The placenta, as an endocrine tissue, makes **human chorionic gonadotropin (hCG)**, **human placental lactogen (hPL)**, **estrogens** and **progestogens**.\n" +
        "- In the later phase of pregnancy the **ovary** secretes **relaxin**.\n" +
        "- **hCG, hPL and relaxin** are produced in women **only during pregnancy**.\n" +
        "- During pregnancy the levels of other hormones such as **estrogens, progestogens, cortisol, prolactin and thyroxine** rise several times in the mother's blood. These support the growth of the foetus, changes in the mother's metabolism and the maintenance of pregnancy.",
      table: {
        columns: ["Hormone", "Made by", "Only in pregnancy?"],
        rows: [
          {
            cells: ["hCG (human chorionic gonadotropin)", "Placenta", "Yes"],
            noteAmber: "Board 2024 asked what the placenta is and four of its hormones.",
            pyqExampleId: "b4c68fbd-d4de-4298-9669-9a128bcae128",
          },
          { cells: ["hPL (human placental lactogen)", "Placenta", "Yes"] },
          { cells: ["Estrogens", "Placenta (and the ovary outside pregnancy)", "No"] },
          { cells: ["Progestogens", "Placenta (and the corpus luteum)", "No"] },
          { cells: ["Relaxin", "Ovary, in the later phase of pregnancy", "Yes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the hormones produced in a woman only during pregnancy, and say which of them is not made by the placenta.",
        steps: [
          "hCG and hPL are made by the placenta, and relaxin is secreted in the later phase of pregnancy.",
          "All three are produced only during pregnancy.",
          "Relaxin comes from the ovary, not from the placenta.",
        ],
        answer: "hCG, hPL and relaxin; relaxin is secreted by the ovary",
      },
      practiceSet: [
        { prompt: "Write the full form of hPL.", answer: "Human placental lactogen" },
        { prompt: "Name two hormones other than placental ones whose levels rise several times during pregnancy.", answer: "Any two of cortisol, prolactin and thyroxine" },
        { prompt: "Which hormone is secreted by the ovary in the later phase of pregnancy?", answer: "Relaxin" },
      ],
      pyqExampleId: "b4c68fbd-d4de-4298-9669-9a128bcae128",
      traps: [
        {
          title: "Relaxin listed as a placental hormone",
          body: "Relaxin appears in pregnancy but is secreted by the ovary. For a list of placental hormones write hCG, hPL, estrogens and progestogens.",
        },
        {
          title: "Writing oxytocin among placental hormones",
          body: "Oxytocin comes from the mother's pituitary and acts during childbirth. It is not made by the placenta.",
        },
      ],
    },
  ],
};
