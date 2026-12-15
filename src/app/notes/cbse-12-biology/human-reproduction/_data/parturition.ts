import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_HR_PARTURITION_NOTE: SubtopicNote = {
  subtopicName: "Parturition and Lactation",
  title: "Parturition and Lactation",
  oneLineDefinition:
    "The gestation period, the neuroendocrine mechanism of childbirth from the foetal ejection reflex to the oxytocin loop, and lactation with colostrum.",
  whyItMatters:
    "7 questions, and six of them come from board papers in 2023, 2025 and 2026. The board asks what the foetal ejection reflex is and which hormone it releases from where (an MCQ in 2026, twice), the neuroendocrine mechanism of parturition as a short answer, why a fully developed foetus starts its own delivery, and why colostrum matters to the newborn. Name the source of oxytocin exactly: the maternal pituitary.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbhr-parturition",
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
            pyqExampleId: "e32e4be1-ebdb-4d85-85fa-3aa242920572",
            noteAmber: "Board 2025 asked you to explain how a fully developed foetus initiates its own delivery.",
          },
          { cells: ["Foetal ejection reflex", "Mild uterine contractions"] },
          {
            cells: ["Oxytocin release", "From the maternal pituitary; acts on the uterine muscle"],
            pyqExampleId: "7bad5895-0edb-47e7-a5a6-9e7d76ad21c0",
            noteAmber: "Board 2026 MCQ: the foetal ejection reflex triggers oxytocin from the maternal pituitary.",
          },
          {
            cells: ["Positive loop", "Stronger contractions release more oxytocin, until the baby and then the placenta are expelled"],
            pyqExampleId: "2a5ea47c-32fd-4a61-ae6c-6f61a1e9db9d",
            noteAmber: "Board 2025 asked the neuroendocrine mechanism of parturition.",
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
      pyqExampleId: "5d62651e-5969-4463-8f0d-3c75ab712688",
      traps: [
        {
          title: "Oxytocin from the foetal pituitary",
          body: "The oxytocin that drives childbirth comes from the maternal pituitary.",
        },
        {
          title: "The mother starts the delivery",
          body: "The signals originate from the fully developed foetus and the placenta, not from the mother.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhr-lactation",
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
        prompt: "A doctor tells a new mother not to skip feeding in the first days after birth. What is the first milk called, and why does it matter?",
        steps: [
          "The milk of the initial few days of lactation is colostrum.",
          "It contains several antibodies that help the newborn develop resistance.",
        ],
        answer: "Colostrum; its antibodies give the newborn resistance",
      },
      practiceSet: [
        { prompt: "When do the mammary glands start producing milk?", answer: "Towards the end of pregnancy" },
        { prompt: "What does colostrum contain that a newborn needs?", answer: "Several antibodies" },
      ],
      pyqExampleId: "29503e76-5641-47a8-b40e-7d19c69ff285",
      traps: [
        {
          title: "Colostrum is not ordinary milk",
          body: "Colostrum is the milk of the first few days, and its value is its antibodies. Writing only \"it is nutritious\" misses the point.",
        },
      ],
    },
  ],
};
