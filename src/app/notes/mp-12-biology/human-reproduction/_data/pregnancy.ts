import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HR_PREGNANCY_NOTE: SubtopicNote = {
  subtopicName: "Pregnancy and Embryonic Development",
  title: "Pregnancy, the Placenta and Embryo Growth",
  oneLineDefinition:
    "How the placenta forms and what it does, the hormones of pregnancy, the germ layers and stem cells of the embryo, and what develops in each month.",
  whyItMatters:
    "3 questions: an MCQ naming the inner cell mass cells that can form all tissues (2023), a true or false on whether humans are oviparous (2024), and short notes on the placenta, menopause, stem cells and the zona pellucida (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhr-placenta-jobs",
      name: "The placenta and the hormones of pregnancy",
      intuition:
        "The placenta is the meeting desk between mother and baby. The baby's side sends out finger-like villi, the mother's side wraps them in blood, and across that desk food and oxygen go in while waste comes out. The same desk also runs a small hormone office.",
      definition:
        "- After implantation, finger-like **chorionic villi** grow from the trophoblast. They and the uterine tissue interlock and together form the **placenta**, the structural and functional link between foetus and mother.\n" +
        "- **Supply:** oxygen and nutrients to the embryo. **Removal:** carbon dioxide and excretory wastes of the embryo.\n" +
        "- An **umbilical cord** joins the placenta to the embryo and carries substances both ways.\n" +
        "- **Endocrine tissue:** the placenta makes **hCG, hPL, estrogens and progestogens**. Late in pregnancy the ovary also secretes **relaxin**.\n" +
        "- hCG, hPL and relaxin are made in women only during pregnancy. Estrogens, progestogens, cortisol, prolactin and thyroxine rise several-fold in the mother's blood.",
      table: {
        columns: ["Job of the placenta", "What it means"],
        rows: [
          { cells: ["Nutrition and breathing", "Passes oxygen and nutrients to the embryo"] },
          { cells: ["Excretion", "Takes away carbon dioxide and wastes"] },
          {
            cells: ["Hormones", "Makes hCG, hPL, estrogens and progestogens"],
            noteAmber: "Board 2026 asked for the functions of the placenta in short notes.",
          },
          { cells: ["Link", "Joined to the embryo by the umbilical cord"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pregnancy test looks for a hormone that is made only during pregnancy and comes from the placenta. Name one such hormone, and one pregnancy hormone that does NOT come from the placenta.",
        steps: [
          "The placenta makes hCG and hPL, which appear only in pregnancy.",
          "Relaxin, also made only in pregnancy, comes from the ovary late in pregnancy.",
        ],
        answer: "hCG (or hPL) from the placenta; relaxin comes from the ovary",
      },
      practiceSet: [
        { prompt: "What are chorionic villi?", answer: "Finger-like projections of the trophoblast that grow into the uterine tissue after implantation" },
        { prompt: "Which structure joins the placenta to the embryo?", answer: "The umbilical cord" },
        { prompt: "Expand hPL.", answer: "Human placental lactogen" },
      ],
      pyqExampleId: "f7b45bf6-0300-4216-8b9d-d0f2c0f5961a",
      traps: [
        {
          title: "Relaxin from the placenta",
          body: "Relaxin is secreted by the ovary in the later phase of pregnancy. The placental hormones are hCG, hPL, estrogens and progestogens.",
        },
        {
          title: "A one-job placenta",
          body: "A short note on the placenta needs both sides: exchange (food and oxygen in, wastes out) and its hormones. Writing only nutrition misses half the point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-embryo-months",
      name: "Germ layers, stem cells and the months of growth",
      intuition:
        "The inner cell mass is like a box of blank tiles that can be painted into any picture. First it sorts itself into three sheets, and from those sheets every organ is built. Month by month the picture fills in: heart first, then limbs, then hair and eyelashes.",
      definition:
        "- Humans are **viviparous**: the young grow inside the mother and are born alive.\n" +
        "- Right after implantation the inner cell mass forms an outer **ectoderm** and an inner **endoderm**; a **mesoderm** soon appears between them. These three layers give rise to all adult tissues.\n" +
        "- The inner cell mass holds **stem cells**, which have the potency to give rise to all tissues and organs.\n" +
        "- **After one month:** the heart forms (its sound can be heard by stethoscope).\n" +
        "- **End of the second month:** limbs and digits.\n" +
        "- **End of 12 weeks (first trimester):** most major organ systems, with limbs and external genital organs well developed.\n" +
        "- **Fifth month:** first movements and hair on the head.\n" +
        "- **End of about 24 weeks (second trimester):** fine hair on the body, eyelids separate, eyelashes form.\n" +
        "- **End of nine months:** the foetus is fully developed and ready for delivery.",
      table: {
        columns: ["Time", "What appears"],
        rows: [
          { cells: ["After 1 month", "Heart"] },
          { cells: ["End of month 2", "Limbs and digits"] },
          { cells: ["End of 12 weeks", "Most major organ systems"] },
          { cells: ["Month 5", "First movements, hair on the head"] },
          {
            cells: ["End of 24 weeks", "Fine body hair, eyelids separate, eyelashes"],
            noteAmber: "Board 2023 asked which inner cell mass cells can form all tissues: stem cells.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A doctor first hears a baby's heartbeat with a stethoscope. Has the pregnancy passed one month or not yet, and which organ has formed?",
        steps: [
          "The heart of the embryo forms after one month of pregnancy.",
          "Its sound is the first sign of the growing foetus.",
        ],
        answer: "Past one month; the heart has formed",
      },
      practiceSet: [
        { prompt: "Name the three germ layers of the embryo.", answer: "Ectoderm, mesoderm and endoderm" },
        { prompt: "In which month are the first movements of the foetus usually noticed?", answer: "The fifth month" },
        { prompt: "What does the word viviparous mean?", answer: "Giving birth to live young that have grown inside the mother's body" },
      ],
      pyqExampleId: "5aed62f5-75df-4701-9e38-5542d305d27f",
      traps: [
        {
          title: "Oviparous and viviparous swapped",
          body: "Oviparous animals lay eggs. Humans are viviparous, giving birth to live young, so \"humans are oviparous\" is false.",
        },
        {
          title: "Stem cells from the trophoblast",
          body: "The stem cells are in the inner cell mass, which becomes the embryo. The trophoblast forms the outer layer that attaches to the uterus.",
        },
      ],
    },
  ],
};
