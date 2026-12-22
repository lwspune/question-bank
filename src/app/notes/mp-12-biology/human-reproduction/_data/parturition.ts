import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HR_PARTURITION_NOTE: SubtopicNote = {
  subtopicName: "Parturition and Lactation",
  title: "Parturition and Lactation",
  oneLineDefinition:
    "The gestation period, the foetal ejection reflex and oxytocin loop that bring about childbirth, and milk production with colostrum.",
  whyItMatters:
    "2 questions, both from the 2023 paper as one question with its OR: define parturition, or say what colostrum is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhr-oxytocin-loop",
      name: "Parturition: the signal and the oxytocin loop",
      intuition:
        "Childbirth runs on a loop that feeds itself. A small squeeze of the uterus calls out oxytocin, oxytocin causes a bigger squeeze, and the bigger squeeze calls out still more oxytocin. The loop keeps building until the baby is out.",
      definition:
        "- The average length of human pregnancy, about **9 months**, is the **gestation period**.\n" +
        "- **Parturition** is the delivery of the fully developed foetus from the uterus by strong uterine contractions at the end of pregnancy (childbirth).\n" +
        "- It is brought about by a **complex neuroendocrine mechanism**.\n" +
        "- The signals come from the **fully developed foetus and the placenta**. They cause mild contractions: the **foetal ejection reflex**.\n" +
        "- The reflex makes the **maternal pituitary** release **oxytocin**, which acts on the uterine muscle and makes the contractions stronger. Stronger contractions cause still more oxytocin release.\n" +
        "- The baby is pushed out through the **birth canal**, and the placenta is expelled soon after.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Signal", "From the fully developed foetus and the placenta"] },
          { cells: ["Foetal ejection reflex", "Mild contractions of the uterus"] },
          { cells: ["Oxytocin from the maternal pituitary", "Stronger contractions, then more oxytocin"] },
          {
            cells: ["Delivery", "Baby through the birth canal, then the placenta"],
            noteAmber: "Board 2023 asked: what is parturition?",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is parturition called a neuroendocrine process and not just a muscle action?",
        steps: [
          "It starts with a reflex: the mild contractions signal the mother's pituitary.",
          "The pituitary answers with a hormone, oxytocin, which drives the muscle.",
        ],
        answer: "A nerve reflex and a hormone (oxytocin) work together to cause the contractions",
      },
      practiceSet: [
        { prompt: "What is the gestation period of humans?", answer: "About 9 months" },
        { prompt: "From where does the oxytocin of labour come?", answer: "The maternal pituitary" },
        { prompt: "What comes out of the uterus soon after the baby?", answer: "The placenta" },
      ],
      pyqExampleId: "0bf369fb-d644-4ad7-b659-4db45892c54d",
      traps: [
        {
          title: "Defining parturition without its cause",
          body: "\"Parturition is childbirth\" is thin for a written answer. Add how: signals from the foetus and placenta, the foetal ejection reflex and oxytocin.",
        },
        {
          title: "The signal from the mother",
          body: "The first signals come from the fully developed foetus and the placenta. The mother's pituitary only answers with oxytocin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-colostrum-milk",
      name: "Lactation and colostrum",
      intuition:
        "The first milk is a starter kit, not just food. A newborn has met almost no germs, so the mother's first milk comes loaded with ready-made antibodies to guard the baby while its own defences grow.",
      definition:
        "- The mammary glands differentiate during pregnancy and begin making milk towards its end: **lactation**.\n" +
        "- Each breast has **15 to 20 mammary lobes** with clusters of **alveoli**, whose cells secrete milk.\n" +
        "- The milk path: alveoli, mammary tubules, mammary duct, mammary ampulla, lactiferous duct, nipple.\n" +
        "- The milk of the first few days of lactation is **colostrum**. It contains several **antibodies** that the newborn needs to develop resistance.\n" +
        "- Doctors recommend breastfeeding in the early period of growth for a healthy baby.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Lactation", "Milk production by the mammary glands, starting towards the end of pregnancy"] },
          {
            cells: ["Colostrum", "First milk of the first few days; rich in antibodies"],
            noteAmber: "Board 2023 asked: what is colostrum?",
          },
          { cells: ["Alveoli", "Clusters of cells in the mammary lobes that secrete milk"] },
          { cells: ["Lactiferous duct", "Carries milk to the nipple"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mother is advised not to throw away the thick first milk after delivery. Give the reason.",
        steps: [
          "The first milk of the first few days is colostrum.",
          "It carries antibodies that help the newborn resist disease.",
        ],
        answer: "It is colostrum, rich in antibodies that protect the newborn",
      },
      practiceSet: [
        { prompt: "How many mammary lobes does each breast have?", answer: "15 to 20" },
        { prompt: "Which cells of the mammary gland secrete milk?", answer: "The cells of the alveoli" },
        { prompt: "When do the mammary glands start making milk?", answer: "Towards the end of pregnancy" },
      ],
      pyqExampleId: "56fa113e-6d96-498e-93b8-80483f46cac9",
      traps: [
        {
          title: "Colostrum as any breast milk",
          body: "Colostrum is only the milk of the first few days after birth. Its point is the antibodies, so name them in the answer.",
        },
        {
          title: "Saying the baby makes these antibodies",
          body: "The antibodies in colostrum are made by the mother and handed to the baby ready-made. The newborn has not made them itself.",
        },
      ],
    },
  ],
};
