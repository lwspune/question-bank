import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HR_PARTURITION_NOTE: SubtopicNote = {
  subtopicName: "Parturition and Lactation",
  title: "Parturition and Lactation: Oxytocin and Colostrum",
  oneLineDefinition:
    "The gestation period, how signals from the foetus and placenta start the foetal ejection reflex and the oxytocin loop of childbirth, and lactation with its first milk, colostrum.",
  whyItMatters:
    "3 questions here, all fill in the blanks from board papers: the hormone that brings on the strong contractions of childbirth (2024, and again in 2025) and the name of the first few days' milk (2026 Exam 1). Each wants one exact word, picked from the list printed with the question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhr-oxytocin",
      name: "Childbirth: the foetal ejection reflex and the oxytocin loop",
      intuition:
        "Childbirth runs on a loop that feeds itself. A contraction makes the mother's pituitary release oxytocin; oxytocin makes the next contraction stronger; that stronger contraction releases still more oxytocin. The loop keeps rising until the baby is pushed out. The ready baby and the placenta are what start it.",
      definition:
        "- Human pregnancy lasts about **9 months**: the **gestation period**.\n" +
        "- **Parturition** is the delivery of the foetus (childbirth) by vigorous contraction of the uterus at the end of pregnancy. It is brought about by a **complex neuroendocrine mechanism**.\n" +
        "- The signals for parturition come from the **fully developed foetus and the placenta**. They cause mild uterine contractions called the **foetal ejection reflex**.\n" +
        "- This reflex triggers the release of **oxytocin** from the **maternal pituitary**. Oxytocin acts on the **uterine muscle** and causes stronger contractions, which in turn stimulate more oxytocin secretion.\n" +
        "- The contractions grow stronger and stronger until the baby is expelled through the **birth canal**. Soon after, the **placenta** is also expelled.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Start", "Fully developed foetus and placenta send the signals"] },
          { cells: ["Foetal ejection reflex", "Mild contractions of the uterus"] },
          {
            cells: ["Oxytocin", "Released from the maternal pituitary; makes the uterine muscle contract harder"],
            noteAmber: "Board 2024 asked the hormone that helps in parturition.",
            pyqExampleId: "4535dcdd-ca67-484b-bcf3-a7d0facd5c97",
          },
          { cells: ["Loop", "Each stronger contraction releases more oxytocin"] },
          { cells: ["End", "Baby delivered through the birth canal, then the placenta expelled"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where do the signals that start childbirth come from, and what are the first mild contractions of the uterus called?",
        steps: [
          "The signals for parturition originate from the fully developed foetus and the placenta.",
          "They cause mild uterine contractions, called the foetal ejection reflex, which then trigger oxytocin release.",
        ],
        answer: "From the fully developed foetus and the placenta; the foetal ejection reflex",
      },
      practiceSet: [
        { prompt: "How long does a human pregnancy last on average, and what is this time called?", answer: "About 9 months; the gestation period" },
        { prompt: "From which gland of the mother is oxytocin released during parturition?", answer: "The pituitary" },
        { prompt: "What is expelled from the uterus soon after the baby is born?", answer: "The placenta" },
      ],
      pyqExampleId: "6e6b0a5b-194d-4e92-b514-6eaf4adc2eed",
      traps: [
        {
          title: "Writing a word that is not in the list",
          body: "These blanks print a list of words, and the answer must be one of them, spelled as printed. Write \"Oxytocin\", not \"relaxin\" or \"progesterone\", which are not in the list and are wrong anyway.",
        },
        {
          title: "Thinking the mother's body decides the day",
          body: "The signals for parturition come from the fully developed foetus and the placenta. The mother's pituitary only answers them with oxytocin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhr-colostrum",
      name: "Lactation and colostrum",
      intuition:
        "A newborn's own defences are weak. The mother's first milk is a ready-made shield: it carries her antibodies straight into the baby. That is why the first few days of feeding matter so much.",
      definition:
        "- The mammary glands **differentiate during pregnancy** and start producing milk **towards the end of pregnancy**. This is **lactation**, and it lets the mother feed the newborn.\n" +
        "- The milk produced in the **initial few days of lactation** is **colostrum**. It contains **several antibodies** that are essential for developing **resistance** in the newborn.\n" +
        "- Doctors recommend **breastfeeding** in the early period of the infant's growth for a healthy baby.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Lactation", "Milk production by the mammary glands, starting towards the end of pregnancy"] },
          { cells: ["Colostrum", "Milk of the first few days of lactation, rich in antibodies"] },
        ],
      },
      selfCheckExample: {
        prompt: "When do the mammary glands get ready to make milk, and why is breastfeeding urged in the first days after birth?",
        steps: [
          "The mammary glands differentiate during pregnancy and begin producing milk towards its end.",
          "The milk of the first days carries several antibodies, which build resistance in the newborn.",
        ],
        answer: "During pregnancy, making milk from near its end; the first milk gives the baby antibodies and resistance",
      },
      practiceSet: [
        { prompt: "What is lactation?", answer: "The production of milk by the mammary glands, which begins towards the end of pregnancy" },
        { prompt: "What does colostrum contain that protects the newborn?", answer: "Several antibodies" },
        { prompt: "Name the process by which the mother's milk feeds the newborn, which doctors advise in the first months.", answer: "Breastfeeding" },
      ],
      pyqExampleId: "ebf5da58-3e9f-44e1-bd1a-1a7674d1ad6d",
      traps: [
        {
          title: "Milk starts only after birth",
          body: "The mammary glands begin producing milk towards the end of pregnancy, not only once the baby is born.",
        },
        {
          title: "Colostrum as a hormone",
          body: "Colostrum is milk, the first few days' milk. Prolactin and oxytocin are hormones; do not put a hormone name in this blank.",
        },
      ],
    },
  ],
};
