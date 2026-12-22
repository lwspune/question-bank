import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HR_PARTURITION_NOTE: SubtopicNote = {
  subtopicName: "Parturition and Lactation",
  title: "Parturition and Lactation",
  oneLineDefinition:
    "The gestation period, how the foetal ejection reflex and oxytocin bring about childbirth, and the start of milk production with colostrum.",
  whyItMatters:
    "1 question, an MCQ in the 2026 paper on the hormone that induces parturition. The same facts answer a short question on lactation or colostrum.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhr-birth-milk",
      name: "Childbirth by the oxytocin loop, and lactation",
      intuition:
        "Childbirth works like a snowball rolling downhill. The ready baby and placenta give the first push: small contractions. Those contractions call out oxytocin, oxytocin makes the next contraction stronger, and the stronger one calls out still more oxytocin, until the baby is born.",
      definition:
        "- The average length of human pregnancy, about **9 months**, is the **gestation period**.\n" +
        "- **Parturition** (childbirth) is the delivery of the foetus by strong contractions of the uterus at the end of pregnancy. A **complex neuroendocrine mechanism** brings it about.\n" +
        "- The signals start from the **fully developed foetus and the placenta**. They cause mild uterine contractions, the **foetal ejection reflex**.\n" +
        "- This reflex makes the **maternal pituitary** release **oxytocin**. Oxytocin acts on the uterine muscle and makes the contractions stronger, and the stronger contractions release more oxytocin.\n" +
        "- This **stimulatory reflex** goes on until the baby is pushed out through the birth canal. Soon after, the placenta is also expelled.\n" +
        "- **Lactation:** the mammary glands differentiate in pregnancy and begin making milk towards its end. The milk of the first few days, **colostrum**, carries antibodies that build resistance in the newborn.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Signal", "Fully developed foetus and placenta send signals"] },
          { cells: ["Foetal ejection reflex", "Mild contractions of the uterus"] },
          {
            cells: ["Oxytocin", "Released from the maternal pituitary; makes contractions stronger"],
            noteAmber: "Board 2026 asked which hormone induces parturition.",
          },
          { cells: ["Delivery", "Baby out through the birth canal, then the placenta"] },
          { cells: ["Lactation", "Milk from the mammary glands; colostrum first, rich in antibodies"] },
        ],
      },
      selfCheckExample: {
        prompt: "Labour has started but the contractions are weak. Which hormone would a doctor give to strengthen them, and where does the body normally get it from?",
        steps: [
          "Strong uterine contractions in labour are caused by oxytocin.",
          "In normal labour oxytocin comes from the mother's pituitary gland.",
        ],
        answer: "Oxytocin; normally released by the maternal pituitary",
      },
      practiceSet: [
        { prompt: "What is the gestation period of humans?", answer: "About 9 months" },
        { prompt: "Name the mild uterine contractions that begin childbirth.", answer: "The foetal ejection reflex" },
        { prompt: "Why is colostrum important for a newborn?", answer: "It contains antibodies that help the baby develop resistance" },
      ],
      pyqExampleId: "428f3d53-9d76-4752-9f7f-619a9f4ad2dd",
      traps: [
        {
          title: "Prolactin for childbirth",
          body: "Oxytocin causes the uterine contractions of childbirth. Prolactin is linked with milk, not with delivery, so it is the hurried wrong option.",
        },
        {
          title: "The mother sends the first signal",
          body: "The signals for parturition come from the fully developed foetus and the placenta, not from the mother.",
        },
      ],
    },
  ],
};
