import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_PREGNANCY_NOTE: SubtopicNote = {
  subtopicName: "Pregnancy",
  title: "Pregnancy: Three Trimesters and the Hormones of Pregnancy",
  oneLineDefinition:
    "The weeks of each trimester and what the foetus and mother go through in each, and the hormones that keep a pregnancy going or appear only during it.",
  whyItMatters:
    "5 questions, all from 2026 (21, 23 and 24 April). Three are on the trimesters: the weeks of the second trimester, the week the heartbeat can be detected, and which developments belong to the first trimester. Two are on hormones: the combination that maintains pregnancy and the one found only in pregnancy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-trimesters",
      name: "The three trimesters",
      intuition:
        "Think of pregnancy as build, grow, finish. The first three months build every organ in small form, the middle three months make the baby grow fast and kick, and the last three months add weight until it is ready to be born.",
      definition:
        "**Pregnancy (gestation)** lasts about **266 days** from fertilization, or **280 days** counted from the last menstrual cycle, and is split into three trimesters.\n\n" +
        "**First trimester (fertilization to week 12):** the main period of **organogenesis**.\n" +
        "- For the first 2 to 4 weeks the embryo feeds directly from the endometrium.\n" +
        "- **Heartbeat can be heard from the 6th week.**\n" +
        "- By 8 weeks the major structures are formed in rudimentary form; the embryo is now a **foetus**, about 3 cm.\n" +
        "- Arms, hands, fingers, feet and toes form; the foetus can **open and close its mouth and fists**; the CNS is formed and the excretory and circulatory systems start working.\n" +
        "- The foetus moves, but the **mother cannot feel it**. Foetus about 7 to 10 cm by the end. The mother has morning sickness; high progesterone suspends her cycles.\n\n" +
        "**Second trimester (week 13 to 26):** rapid growth to about 30 cm; brain development begins. **hCG declines**, the corpus luteum regresses and the **placenta takes over progesterone**. Ultrasound at 18 to 20 weeks; the **mother clearly feels the movements**; hair, eyebrows and eyelashes appear.\n\n" +
        "**Third trimester (week 27 to birth):** foetus reaches about **3 to 4 kg** and 50 cm, eyes open; the mother has frequent urination and back strain.",
      table: {
        columns: ["Trimester", "Weeks", "Hallmark"],
        rows: [
          { cells: ["First", "Fertilization to 12", "Organs form; heartbeat from week 6; movements not felt"], pyqExampleId: "9d71229d-e87a-491c-b3da-ae6f814573ca" },
          {
            cells: ["Second", "13 to 26", "Rapid growth; mother feels movements; placenta makes progesterone"],
            noteAmber: "23 April 2026 Shift I: the baby's movements easily felt by the mother belong here, so that item is wrong for the first trimester.",
            pyqExampleId: "7a2763ab-f835-441f-8fa6-971fa91d8c19",
          },
          { cells: ["Third", "27 to birth", "Foetus 3 to 4 kg, 50 cm; eyes open"] },
        ],
      },
      pyqExampleId: "89d44c02-b842-44b4-ac5a-5dadff8d95d4",
      selfCheckExample: {
        prompt: "A pregnant woman says she has just begun to feel her baby kick clearly, and a scan the same week checks the baby's position. Which trimester is she in, and which organ now makes most of her progesterone?",
        steps: [
          "Movements felt clearly by the mother and a scan at 18 to 20 weeks both fall in the second trimester.",
          "In the second trimester hCG falls, the corpus luteum regresses and the placenta takes over progesterone.",
        ],
        answer: "The second trimester; the placenta.",
      },
      practiceSet: [
        { prompt: "How many days does pregnancy last counted from the last menstrual cycle?", answer: "About 280 days" },
        { prompt: "By the end of which week are the major structures formed and the embryo called a foetus?", answer: "The 8th week" },
        { prompt: "About how much does the foetus weigh at the end of the third trimester?", answer: "3 to 4 kg" },
        { prompt: "In which trimester does development of the brain begin?", answer: "The second trimester" },
      ],
      traps: [
        {
          title: "Moving is not felt yet",
          body: "The foetus begins to move in the **first** trimester, but the mother **feels** the movements only in the **second**. An option that puts felt movements in the first trimester is wrong.",
        },
        {
          title: "Weeks, not months",
          body: "Trimester boundaries are **12** and **26** weeks: the second runs 13 to 26, the third from 27. Options of 5 to 12 or 2 to 4 weeks are pieces of the first trimester.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-pregnancy-hormones",
      name: "Hormones of pregnancy",
      intuition:
        "A pregnancy has to stop the next period from coming. The embryo sends hCG to keep the corpus luteum alive, and later the placenta itself makes the progesterone and estrogen that hold the lining in place.",
      definition:
        "- **hCG** (human chorionic gonadotropin) from the implanted embryo extends the life of the corpus luteum; its presence in blood or urine **indicates pregnancy**. It rises until the end of the first trimester and then declines.\n" +
        "- **Progesterone** and **estrogen** maintain the endometrium; after the first trimester the **placenta** makes the progesterone.\n" +
        "- **hCG, progesterone and estrogen** together are needed for **foetal growth and maintenance of pregnancy**.\n" +
        "- **Produced only during pregnancy:** **hCG**, **hPL (human placental lactogen)** and **relaxin** (relaxin from the ovary late in pregnancy).\n" +
        "- FSH, LH and progesterone are present outside pregnancy too, so their presence proves nothing.",
      table: {
        columns: ["Hormone", "Source", "Found only in pregnancy?"],
        rows: [
          { cells: ["hCG", "Embryo and placenta", "Yes"] },
          { cells: ["hPL", "Placenta", "Yes"] },
          { cells: ["Relaxin", "Ovary, late in pregnancy", "Yes"] },
          { cells: ["Progesterone", "Corpus luteum, then placenta", "No"], pyqExampleId: "601efca1-5a3e-4345-922f-0ca6932e7515" },
          { cells: ["FSH and LH", "Anterior pituitary", "No"] },
        ],
      },
      pyqExampleId: "75bf285e-e4a4-4371-ad47-8dfc36f95ce3",
      selfCheckExample: {
        prompt: "A home test reads a hormone in a woman's urine to tell her she is pregnant. Which hormone, where does it come from, and what does it do for the pregnancy?",
        steps: [
          "The hormone whose presence in blood and urine indicates pregnancy is hCG.",
          "It is secreted after the embryo implants (by its trophoblast, later the placenta).",
          "It keeps the corpus luteum alive and secreting, so the endometrium is not shed.",
        ],
        answer: "hCG, from the implanted embryo; it extends the life of the corpus luteum.",
      },
      practiceSet: [
        { prompt: "When does hCG reach its peak?", answer: "At the end of the first trimester" },
        { prompt: "Which organ produces relaxin late in pregnancy?", answer: "The ovary" },
        { prompt: "Name the three hormones needed for foetal growth and maintenance of pregnancy.", answer: "hCG, progesterone and estrogen" },
        { prompt: "Who makes progesterone after the first trimester?", answer: "The placenta" },
      ],
      traps: [
        {
          title: "Progesterone is not unique to pregnancy",
          body: "Progesterone rises in every luteal phase. For a hormone found **only** in pregnancy, pick **hPL** or **hCG**.",
        },
        {
          title: "Oxytocin and prolactin come later",
          body: "Oxytocin drives labour and prolactin makes milk. Neither maintains pregnancy; that is the job of hCG, progesterone and estrogen.",
        },
      ],
    },
  ],
};
