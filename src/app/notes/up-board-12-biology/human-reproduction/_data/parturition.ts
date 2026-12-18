import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_HR_PARTURITION_NOTE: SubtopicNote = {
  subtopicName: "Parturition and Lactation",
  title: "Parturition and Lactation",
  oneLineDefinition:
    "The gestation period, the neuroendocrine mechanism of childbirth from the foetal ejection reflex to the oxytocin loop, and lactation with colostrum.",
  whyItMatters:
    "2 UP Board questions, in 2023 and 2026: the hormones of parturition, and what colostrum is and why it matters.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbhr-parturition",
      name: "Parturition: the foetal ejection reflex and oxytocin",
      intuition:
        "The baby sets the start time. When it is fully developed, signals from the foetus and placenta cause mild contractions. These make the mother's pituitary release oxytocin, which makes the contractions stronger, which releases more oxytocin. The loop keeps building until the baby is pushed out.",
      definition:
        "- The average duration of human pregnancy, about **9 months**, is the **gestation period**.\n" +
        "- **Parturition** is the delivery of the foetus (childbirth) by vigorous contraction of the uterus at the end of pregnancy. It is induced by a **complex neuroendocrine mechanism**.\n" +
        "- The signals for parturition originate from the **fully developed foetus and the placenta**. They induce mild uterine contractions called the **foetal ejection reflex**.\n" +
        "- This reflex triggers the release of **oxytocin from the maternal pituitary**. Oxytocin acts on the **uterine muscle** and causes stronger contractions, which in turn stimulate further secretion of oxytocin.\n" +
        "- This **stimulatory reflex** between uterine contraction and oxytocin secretion continues, giving stronger and stronger contractions, and the baby is expelled through the birth canal. Soon after, the **placenta is also expelled**.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          {
            cells: ["Signal", "The fully developed foetus and the placenta send signals for parturition"],
          },
          { cells: ["Foetal ejection reflex", "Mild uterine contractions"] },
          {
            cells: ["Oxytocin release", "Acts on the uterine muscle and causes stronger contractions"],
          },
          {
            cells: ["Positive loop", "Stronger contractions release more oxytocin, until the baby and then the placenta are expelled"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the uterine contractions during childbirth keep getting stronger instead of staying mild?",
        steps: [
          "Oxytocin makes the uterine muscle contract more strongly.",
          "Stronger contractions stimulate more oxytocin secretion, so the two keep raising each other.",
        ],
        answer: "Because of a stimulatory reflex: contractions release more oxytocin, which causes stronger contractions",
      },
      practiceSet: [
        { prompt: "What is the gestation period of humans?", answer: "About 9 months" },
        { prompt: "Name the mild contractions that start parturition.", answer: "The foetal ejection reflex" },
        { prompt: "What is expelled from the uterus soon after the baby?", answer: "The placenta" },
      ],
      pyqExampleId: "704263b7-dfad-494a-aa6a-4a5d73400b30",
      traps: [
        {
          title: "The mother starts the delivery",
          body: "The signals originate from the fully developed foetus and the placenta, not from the mother.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhr-lactation",
      name: "Lactation and colostrum",
      intuition:
        "The breasts get ready during pregnancy and start making milk near its end. The very first milk is special: it carries the mother's antibodies, which protect a baby whose own defences are not yet ready.",
      definition:
        "- The mammary glands **differentiate during pregnancy** and start producing milk towards the end of pregnancy: this is **lactation**.\n" +
        "- The milk produced during the initial few days of lactation is **colostrum**. It contains **several antibodies** absolutely essential to develop **resistance** in the newborn.\n" +
        "- Breastfeeding during the initial period of infant growth is recommended for a healthy baby.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Lactation", "Production of milk by the mammary glands towards the end of pregnancy"] },
          {
            cells: ["Colostrum", "Milk of the first few days, rich in antibodies"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the process of milk production, and say when the mammary glands become ready for it.",
        steps: [
          "Milk production by the mammary glands is called lactation.",
          "The mammary glands differentiate during pregnancy and start producing milk towards its end.",
        ],
        answer: "Lactation; the glands differentiate during pregnancy and start making milk towards its end",
      },
      practiceSet: [
        { prompt: "What do doctors recommend during the initial period of infant growth for bringing up a healthy baby?", answer: "Breastfeeding" },
        { prompt: "Name the glands that produce milk after childbirth.", answer: "The mammary glands" },
      ],
      pyqExampleId: "f3f4c31c-6e46-4553-80d2-f054dee43772",
      traps: [
        {
          title: "Milk production starts before birth",
          body: "The mammary glands differentiate during pregnancy and start producing milk towards the end of pregnancy, not only after the baby is born.",
        },
      ],
    },
  ],
};
