import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_LACTATION_NOTE: SubtopicNote = {
  subtopicName: "Lactation",
  title: "Lactation: Prolactin, Colostrum and Weaning",
  oneLineDefinition:
    "The production of milk by the mammary glands after birth, the hormone behind it, what colostrum contains and why it protects the newborn.",
  whyItMatters:
    "1 question, from 21 April 2026 Shift II: what colostrum contains (proteins, lactose and IgA). Learn the three contents and the one thing it is low in.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-colostrum",
      name: "Milk, prolactin and colostrum",
      intuition:
        "A newborn's own defences are not ready, so the first milk is less food and more medicine: thick, yellow and full of the mother's antibodies.",
      definition:
        "**Lactation** is the production of milk by the mammary glands, which begins at the end of pregnancy. **Prolactin** is the hormone responsible for milk production.\n\n" +
        "**Colostrum** is the sticky, **yellow** fluid secreted soon after childbirth:\n" +
        "- It contains **proteins**, **lactose** and the mother's antibodies, especially **IgA**.\n" +
        "- Its **fat content is low**.\n" +
        "- The antibodies give the newborn resistance while its own immune response is not fully developed.\n\n" +
        "**Weaning** is the gradual replacement of mother's milk by solid food.\n\n" +
        "Lactation also delays the return of ovulation, which is the basis of the lactational amenorrhea method of birth control, though that method often fails.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Hormone for milk production", "Prolactin"] },
          { cells: ["Colostrum contents", "Proteins, lactose, IgA antibodies"] },
          { cells: ["Colostrum is low in", "Fat"] },
          { cells: ["Weaning", "Mother's milk replaced gradually by solid food"] },
        ],
      },
      pyqExampleId: "de712881-9e1f-470c-8aaa-527e844d8a42",
      selfCheckExample: {
        prompt: "A doctor tells a new mother to feed her baby the thick yellow milk of the first days rather than discard it. Give the reason.",
        steps: [
          "The thick yellow first milk is colostrum.",
          "It carries the mother's IgA antibodies.",
          "The newborn's immune response is not yet fully developed, so these antibodies protect it.",
        ],
        answer: "Colostrum carries IgA antibodies that protect a newborn whose own immunity is not yet developed.",
      },
      practiceSet: [
        { prompt: "Which hormone is responsible for milk production?", answer: "Prolactin" },
        { prompt: "What is the colour of colostrum?", answer: "Yellow" },
        { prompt: "What is the gradual change from mother's milk to solid food called?", answer: "Weaning" },
        { prompt: "When do the mammary glands start producing milk?", answer: "At the end of pregnancy" },
      ],
      traps: [
        {
          title: "IgA, not IgG",
          body: "Colostrum's antibody is **IgA**. IgG is the antibody that crosses the placenta; an option pairing colostrum with IgG and glucose is the wrong one.",
        },
        {
          title: "Colostrum is low in fat",
          body: "Colostrum is rich in **proteins** and antibodies with lactose, but its **fat is low**. An option of fats alone does not describe it.",
        },
      ],
    },
  ],
};
