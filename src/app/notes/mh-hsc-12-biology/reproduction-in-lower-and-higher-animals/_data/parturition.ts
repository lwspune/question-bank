import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_PARTURITION_NOTE: SubtopicNote = {
  subtopicName: "Parturition",
  title: "Parturition: The Hormones and Three Stages of Birth",
  oneLineDefinition:
    "Childbirth controlled by a neuroendocrine reflex: foetal ACTH and corticosteroids trigger maternal oxytocin, and labour runs through dilation, expulsion and after birth.",
  whyItMatters:
    "Two exercise questions: the steps of parturition and the hormones involved. Both answers rest on the foetal signal and the oxytocin reflex.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-birth-hormones",
      name: "Hormonal control of parturition",
      intuition:
        "The baby decides when to be born. A fully formed foetus sends a hormone signal; the mother answers with oxytocin, and each contraction calls for more oxytocin until the baby is out.",
      definition:
        "**Parturition** is giving birth; humans are **viviparous**. The physical activity is **labour**, with **labour pains**. It is controlled by a **neuroendocrine** mechanism:\n\n" +
        "- The fully developed **foetus** secretes **ACTH** from its pituitary and **corticosteroids** from its adrenal gland.\n" +
        "- The **estrogen to progesterone ratio rises**, and **oxytocin receptors** increase in the uterine muscle.\n" +
        "- This triggers **oxytocin** from the **mother's pituitary**, which causes vigorous contractions of the **myometrium**.\n" +
        "- The contractions cause more oxytocin release (a **stimulatory reflex**), so they grow stronger.",
      table: {
        columns: ["Hormone", "Source", "Role"],
        rows: [
          { cells: ["ACTH", "Foetal pituitary", "Signal to start labour"] },
          { cells: ["Corticosteroids", "Foetal adrenal gland", "Signal to start labour"] },
          { cells: ["Estrogen (rising ratio)", "Placenta", "More oxytocin receptors"] },
          { cells: ["Oxytocin", "Mother's pituitary", "Contractions of the myometrium"] },
        ],
      },
      pyqExampleId: "7cdd0dcf-f932-4ed6-8dc3-391acd9255b3",
      selfCheckExample: {
        prompt: "Why do labour contractions keep getting stronger once they start?",
        steps: ["Contractions stimulate more oxytocin release.", "More oxytocin causes stronger contractions."],
        answer: "A stimulatory reflex: each contraction releases more oxytocin, which strengthens the next.",
      },
      practiceSet: [
        { prompt: "Which hormone from the mother causes uterine contractions in labour?", answer: "Oxytocin" },
        { prompt: "Which hormones does the foetus secrete to signal birth?", answer: "ACTH and corticosteroids" },
      ],
      traps: [
        {
          title: "The signal starts in the foetus",
          body: "Labour is triggered by the **foetus** (ACTH, corticosteroids); oxytocin then comes from the **mother**. Do not write that the mother's pituitary starts it unprompted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-labour-stages",
      name: "The three stages of labour",
      intuition:
        "First the exit opens, then the baby comes out, then the placenta follows. Each stage is driven by stronger contractions.",
      definition:
        "- **Dilation stage:** contractions begin at the top of the uterus and push the baby towards the cervix; the head presses on the cervix, which dilates with the vagina. It lasts a few hours and ends with the **rupture of the amniotic membrane**.\n" +
        "- **Expulsion stage:** stronger uterine and abdominal contractions push the foetus out through the cervix and vagina, **head first**, in **20 to 60 minutes**. The umbilical cord is tied and cut near the navel.\n" +
        "- **After birth:** within **10 to 45 minutes**, contractions separate the **placenta** and expel it as the **after birth**.",
      table: {
        columns: ["Stage", "Main event", "Duration"],
        rows: [
          { cells: ["Dilation", "Cervix dilates; amnion ruptures", "A few hours"] },
          { cells: ["Expulsion", "Baby delivered head first", "20 to 60 minutes"] },
          { cells: ["After birth", "Placenta expelled", "10 to 45 minutes after delivery"] },
        ],
      },
      pyqExampleId: "0952e845-40f0-406d-9312-bb7369324a9f",
      selfCheckExample: {
        prompt: "The amniotic membrane has just ruptured. Which stage of labour has ended?",
        steps: ["The dilation stage ends with the rupture of the amniotic membrane."],
        answer: "The dilation stage; expulsion comes next.",
      },
      practiceSet: [
        { prompt: "What is expelled as the after birth?", answer: "The placenta" },
        { prompt: "How long does the expulsion stage take?", answer: "20 to 60 minutes" },
      ],
      traps: [
        {
          title: "After birth is the placenta",
          body: "The **after birth** is not a time; it is the **placenta** expelled after the baby.",
        },
      ],
    },
  ],
};
