import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HR_PREGNANCY_NOTE: SubtopicNote = {
  subtopicName: "Pregnancy and Embryonic Development",
  title: "Pregnancy: the Placenta, the Foetus and its Months",
  oneLineDefinition:
    "How the placenta forms, what crosses it and which hormones it makes, the labelled diagram of the foetus inside the uterus, the germ layers, and the milestones of the foetus month by month, with twins and the gastrula.",
  whyItMatters:
    "7 questions in this bank, from all three papers of 2024 to 2026. The month in which limbs and digits form was an MCQ in both 2024 and 2026. The board also asked the placental hormones (2026), what cannot cross the placenta, twin brothers and the blastopore as MCQs (2025), and a 5-mark labelled diagram of the embryo inside the uterus (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhr-placenta",
      name: "The placenta: formation, exchange and hormones",
      intuition:
        "The placenta is the border post between mother and baby. The two bloodstreams come close but do not mix, and the post lets some things through: oxygen and food in, carbon dioxide and waste out. It also sends out its own orders, the hormones that keep the pregnancy going.",
      definition:
        "- After implantation, finger-like **chorionic villi** grow out of the **trophoblast**. They are surrounded by uterine tissue and the mother's blood.\n" +
        "- The villi and the uterine tissue **interlock** and together form the **placenta**, the working link between the foetus and the mother's body.\n" +
        "- The placenta **supplies oxygen and nutrients** to the embryo and **removes carbon dioxide and wastes**. It joins the embryo by the **umbilical cord**, which carries substances both ways.\n" +
        "- It is a **selective barrier**, not a perfect one: alcohol and many drugs cross it, and so do some of the mother's antibodies, which protect the baby after birth.\n" +
        "- The placenta is also an **endocrine tissue**. It makes **hCG** (human chorionic gonadotropin), **hPL** (human placental lactogen), **estrogens** and **progestogens**.\n" +
        "- Late in pregnancy **relaxin** is secreted as well; NCERT names the **ovary** as its source. hCG, hPL and relaxin are made **only during pregnancy**.\n" +
        "- The levels of estrogens, progestogens, cortisol, prolactin and thyroxine in the mother's blood also rise **several-fold**. They support the growth of the foetus, the mother's changed metabolism and the pregnancy itself.",
      table: {
        columns: ["Hormone of pregnancy", "Comes from", "Note"],
        rows: [
          { cells: ["hCG", "Placenta", "Made only during pregnancy"] },
          { cells: ["hPL", "Placenta", "Made only during pregnancy"] },
          { cells: ["Estrogens and progestogens", "Placenta", "Their level in the mother's blood rises several-fold"] },
          { cells: ["Relaxin", "Ovary, late in pregnancy", "Made only during pregnancy"] },
          { cells: ["Cortisol, prolactin, thyroxine", "The mother's adrenal, pituitary and thyroid glands", "Their levels rise several-fold"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the two kinds of work the placenta does, with one example of each.",
        steps: [
          "As an exchange organ it passes oxygen and nutrients to the embryo and takes away its carbon dioxide and wastes.",
          "As an endocrine tissue it secretes hormones such as hCG and hPL.",
        ],
        answer: "Exchange (oxygen in, carbon dioxide out) and hormone secretion (hCG, hPL)",
      },
      practiceSet: [
        { prompt: "On which layer of the blastocyst do the chorionic villi grow?", answer: "The trophoblast" },
        { prompt: "What forms when the chorionic villi and the uterine tissue interlock?", answer: "The placenta" },
        { prompt: "Name two hormones, not made by the placenta, whose levels rise several-fold in the mother's blood during pregnancy.", answer: "Any two of cortisol, prolactin and thyroxine" },
      ],
      pyqExampleId: "e9b1ac8f-5208-418e-8cfd-84ac80f266d5",
      traps: [
        {
          title: "Relaxin's source",
          body: "NCERT says relaxin is secreted by the ovary late in pregnancy. If a paper lists hCG, hPL and relaxin as placental hormones with an \"all of these\" option, hCG and hPL are both right, so \"all of these\" is the answer to mark.",
        },
        {
          title: "\"Nothing harmful crosses the placenta\"",
          body: "The placenta keeps the two bloods apart, but alcohol and many drugs still reach the foetus. That is why they are a danger in pregnancy.",
        },
        {
          title: "Half an answer on the placenta's role",
          body: "When the paper asks what the placenta does, give its two sides: it passes food, oxygen and waste across, and it works as a gland making hormones. Stopping after the first side costs marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-foetus",
      name: "The foetus inside the uterus: the labelled diagram",
      intuition:
        "Draw it from the outside in: the thick wall of the uterus, a disc of placenta stuck to that wall, a cord running from the placenta to the baby's belly, and the baby curled up in a bag of fluid. Close the bottom of the uterus with the cervix and its plug of mucus.",
      definition:
        "- **Uterine wall**: the thick muscular wall (myometrium), lined inside by the endometrium.\n" +
        "- **Placenta**: a disc fixed to the uterine wall, made of the **chorionic villi** of the embryo interlocked with the mother's uterine tissue.\n" +
        "- **Umbilical cord**: joins the foetus to the placenta and carries the **umbilical blood vessels**.\n" +
        "- **Amnion** and **amniotic cavity**: the membrane and the fluid-filled sac in which the foetus floats; the **amniotic fluid** cushions it against shocks.\n" +
        "- **Yolk sac**: a small sac near the root of the umbilical cord.\n" +
        "- **Foetus**: curled up in the amniotic fluid, usually head down near the end of pregnancy.\n" +
        "- **Cervix**: the narrow lower end of the uterus, closed by a **plug of mucus** during pregnancy.",
      table: {
        columns: ["Label", "What it is", "Its job"],
        rows: [
          { cells: ["Placenta", "Chorionic villi interlocked with uterine tissue", "Exchange of materials; secretes hormones"] },
          { cells: ["Umbilical cord", "A cord with blood vessels", "Joins the foetus to the placenta"] },
          { cells: ["Amniotic cavity", "A sac of fluid bounded by the amnion", "Cushions the foetus against shocks"] },
          { cells: ["Plug of mucus", "Mucus in the cervical canal", "Closes the cervix during pregnancy"] },
          { cells: ["Uterine wall", "Myometrium lined by endometrium", "Holds and protects the foetus"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a diagram of the foetus in the uterus, which structure would you label as the link carrying blood vessels between the foetus and the placenta, and which as the fluid sac the foetus floats in?",
        steps: [
          "The cord running from the foetus to the placenta, with blood vessels inside, is the umbilical cord.",
          "The fluid-filled sac around the foetus, bounded by the amnion, is the amniotic cavity.",
        ],
        answer: "The umbilical cord; the amniotic cavity",
      },
      practiceSet: [
        { prompt: "What fills the amniotic cavity, and what is its use?", answer: "Amniotic fluid; it cushions the foetus against shocks" },
        { prompt: "What closes the cervix of a pregnant uterus?", answer: "A plug of mucus" },
        { prompt: "Is the placenta inside the amniotic sac or fixed to the uterine wall?", answer: "Fixed to the uterine wall, outside the amniotic sac" },
      ],
      pyqExampleId: "76427cf3-5745-485f-a4f4-f6e482e3dcd4",
      traps: [
        {
          title: "A diagram with too few labels",
          body: "In a 5-mark \"well labelled diagram\" the labels carry most of the marks. Label at least the placenta, umbilical cord, amniotic cavity, foetus, uterine wall and the plug of mucus in the cervix, with neat ruled lines.",
        },
        {
          title: "Placenta drawn inside the sac",
          body: "The placenta is fixed to the wall of the uterus. The foetus floats in the amniotic fluid and is tied to the placenta only by the cord.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-development",
      name: "Germ layers, the months of pregnancy, twins and the gastrula",
      intuition:
        "Hang the nine months on a few fixed pegs. The heart beats first; a month on, the hands and feet with their fingers and toes appear; the main organs are in place when the first three months end; the first movements and head hair come in the fifth month; soft body hair and eyelashes are there by about week 24; then it is ready to be born.",
      definition:
        "- Just after implantation the **inner cell mass** forms an outer **ectoderm** and an inner **endoderm**; a **mesoderm** soon appears between them. These **three germ layers** give rise to every tissue of the adult. The inner cell mass also holds **stem cells**, which can give rise to all tissues and organs.\n" +
        "- Human pregnancy lasts about **9 months**.\n" +
        "- **After one month**: the embryo's **heart** has formed; its sound can be heard with a stethoscope.\n" +
        "- **By the end of the second month**: **limbs and digits**.\n" +
        "- **By the end of 12 weeks** (first trimester): most major organ systems; the limbs and external genital organs are well developed.\n" +
        "- **Fifth month**: the first movements of the foetus and hair on the head.\n" +
        "- **By the end of about 24 weeks** (second trimester): fine body hair, eyelids separate, eyelashes form. **By nine months** the foetus is ready for delivery.\n" +
        "- **Twins**: identical twins come from **one zygote** that splits into two embryos, so they have the same genes and the same sex. Fraternal twins come from **two ova fertilised by two sperms**, and may be of the same or different sex.\n" +
        "- **Gastrula** (asked in 2025; the present NCERT book does not teach it): after the hollow blastula stage, cells move inwards and form a cavity, the **archenteron** (primitive gut). Its opening to the outside is the **blastopore**.",
      table: {
        columns: ["When", "What develops"],
        rows: [
          { cells: ["After one month", "Heart; heart sound can be heard"] },
          { cells: ["End of the second month", "Limbs and digits"] },
          { cells: ["End of 12 weeks", "Most major organ systems; limbs and external genitals well developed"] },
          { cells: ["Fifth month", "First movements; hair on the head"] },
          { cells: ["End of about 24 weeks", "Fine body hair; eyelids separate; eyelashes"] },
          { cells: ["End of nine months", "Fully developed, ready for delivery"] },
        ],
      },
      selfCheckExample: {
        prompt: "A doctor notes that a foetus has begun to move and hair is appearing on its head. In which month of pregnancy is this usually seen, and in which trimester does that month fall?",
        steps: [
          "First movements and hair on the head are usually seen in the fifth month.",
          "The second trimester runs from the end of the first trimester to about week 24, so the fifth month lies in it.",
        ],
        answer: "The fifth month, in the second trimester",
      },
      practiceSet: [
        { prompt: "Which germ layer appears between the ectoderm and the endoderm?", answer: "The mesoderm" },
        { prompt: "Which cells of the inner cell mass can give rise to all tissues and organs?", answer: "Stem cells" },
        { prompt: "A brother and a sister are twins. Did they come from one zygote or two?", answer: "Two zygotes: they are fraternal twins" },
        { prompt: "What is the primitive gut formed during gastrulation called?", answer: "The archenteron" },
      ],
      pyqExampleId: "c22e9a0a-ad2d-449a-970e-61a61b3abff9",
      traps: [
        {
          title: "Limbs before the heart",
          body: "The heart forms first, after the first month. Limbs and digits come a month later, by the end of the second month.",
        },
        {
          title: "Identical twins of different sex",
          body: "Identical twins share one zygote and so the same genes and the same sex. A brother and a sister can only be fraternal twins.",
        },
        {
          title: "The blastopore in the wrong stage",
          body: "The morula is a solid ball and the blastula a hollow ball with no opening. The blastopore belongs to the gastrula.",
        },
      ],
    },
  ],
};
