import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_PARTURITION_NOTE: SubtopicNote = {
  subtopicName: "Parturition",
  title: "Parturition: The Signals and Stages of Birth",
  oneLineDefinition:
    "How the fully formed foetus sets off its own birth through ACTH, corticosteroids and the mother's oxytocin, and the three stages of labour.",
  whyItMatters:
    "3 questions, all from 2026 (21 and 22 April). Two were EXCEPT questions on which hormone has no role in birth (hCG each time), and one asked which hormone causes the strong uterine contractions (oxytocin). Learn the chain of signals and the odd hormone out.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-parturition",
      name: "Signals for birth and the stages of labour",
      intuition:
        "The baby decides when it is ready. Its own glands send a signal, the mother's pituitary answers with oxytocin, and the uterus squeezes harder and harder until the baby and then the placenta are pushed out.",
      definition:
        "**Parturition** is giving birth; humans are **viviparous**. The uterine and abdominal contractions, the dilation of the cervix and the passage of the baby together are **labour**.\n\n" +
        "**Neuroendocrine control, in order:**\n" +
        "- Signals from the **fully formed foetus** and the placenta cause mild uterine contractions.\n" +
        "- The **estrogen to progesterone ratio rises** and **oxytocin receptors** increase in the uterine muscle.\n" +
        "- The foetus secretes **ACTH** from its pituitary and **corticosteroids** from its adrenal gland.\n" +
        "- This triggers release of **oxytocin** from the **mother's** pituitary, which causes **vigorous contractions** of the myometrium. A stimulatory reflex makes them stronger and stronger.\n\n" +
        "**Stages:**\n" +
        "- **Dilation:** contractions push the baby towards the cervix, which dilates; ends with rupture of the amniotic membrane.\n" +
        "- **Expulsion:** the baby passes out head first in 20 to 60 minutes; the cord is tied and cut.\n" +
        "- **After birth:** the placenta separates and is expelled within 10 to 45 minutes.\n\n" +
        "**hCG has no role in birth**; it maintains the corpus luteum early in pregnancy and declines after the first trimester.",
      table: {
        columns: ["Hormone", "Source", "Role in birth"],
        rows: [
          { cells: ["ACTH", "Foetal pituitary", "Signals readiness for contractions"] },
          { cells: ["Corticosteroids", "Foetal adrenal gland", "Signal for contractions"], pyqExampleId: "e29b6581-192c-445c-b43b-4b9d72b6bd24" },
          { cells: ["Oxytocin", "Mother's pituitary", "Vigorous contractions of the myometrium"], pyqExampleId: "670013e5-7196-4a96-9028-087e6007fce2" },
          { cells: ["hCG", "Embryo and placenta", "None; it maintains early pregnancy"] },
        ],
      },
      pyqExampleId: "340be295-505a-4952-8423-d3adb4ee9544",
      selfCheckExample: {
        prompt: "A woman gives birth, and twenty minutes later strong uterine contractions push out a mass of tissue. Name this stage and the tissue expelled.",
        steps: [
          "After the baby is delivered, the placenta separates from the uterus.",
          "Severe uterine contractions expel it within 10 to 45 minutes.",
          "This last stage is called the after birth.",
        ],
        answer: "The after-birth stage; the placenta is expelled.",
      },
      practiceSet: [
        { prompt: "Which gland of the foetus secretes corticosteroids before birth?", answer: "The adrenal gland" },
        { prompt: "What happens to the estrogen to progesterone ratio near the end of pregnancy?", answer: "It rises" },
        { prompt: "Which stage of labour ends with rupture of the amniotic membrane?", answer: "The dilation stage" },
        { prompt: "How long does the expulsion stage usually take?", answer: "20 to 60 minutes" },
      ],
      traps: [
        {
          title: "hCG is the odd hormone out",
          body: "In a which-is-not-involved question, ACTH, corticosteroids and oxytocin all belong. **hCG** maintains early pregnancy, and its level has already fallen by term.",
        },
        {
          title: "Oxytocin, not prolactin",
          body: "**Oxytocin** contracts the uterus in labour. **Prolactin** produces milk afterwards; LH and FSH have no part in birth.",
        },
      ],
    },
  ],
};
