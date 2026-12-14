import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_LACTATION_NOTE: SubtopicNote = {
  subtopicName: "Lactation",
  title: "Lactation and Colostrum",
  oneLineDefinition:
    "Milk production by the mammary glands under prolactin at the end of pregnancy, and colostrum, the first milk rich in antibodies.",
  whyItMatters:
    "Two questions, one from the 2026 board paper: name the milk secreted soon after childbirth. The exercise asks what colostrum is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-colostrum",
      name: "Lactation and colostrum",
      intuition:
        "A newborn's own defences are not ready yet, so the first milk is less a food than a shield: thick, yellow and packed with the mother's antibodies.",
      definition:
        "**Lactation** is milk production by the mammary glands, starting at the **end of pregnancy**. **Prolactin** is the hormone responsible for milk production.\n\n" +
        "**Colostrum** is the **sticky, yellow** fluid secreted by the mammary glands **soon after childbirth**.\n" +
        "- It contains **proteins, lactose** and the mother's **antibodies (IgA)**.\n" +
        "- Its **fat content is low**.\n" +
        "- Its antibodies build resistance in the newborn while its own immune response is not fully developed: this is **natural passive immunity**.\n\n" +
        "**Weaning** is the gradual replacement of mother's milk by solid food.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Milk hormone", "Prolactin"] },
          { cells: ["First milk", "Colostrum, sticky and yellow"], pyqExampleId: "003ff323-458a-449a-b843-0d0ce48f756e" },
          { cells: ["Antibody in colostrum", "IgA"] },
          { cells: ["Fat in colostrum", "Low"] },
        ],
      },
      pyqExampleId: "0d295499-f32c-4ccb-b002-f7a2ac85a386",
      selfCheckExample: {
        prompt: "Why are newborns advised to be fed colostrum?",
        steps: ["Colostrum carries the mother's IgA antibodies.", "The newborn's own immune system is not yet developed."],
        answer: "Its maternal antibodies protect the baby until its own immunity develops.",
      },
      practiceSet: [
        { prompt: "Which hormone is responsible for milk production?", answer: "Prolactin" },
        { prompt: "Which antibody does colostrum contain?", answer: "IgA" },
        { prompt: "What is weaning?", answer: "Gradually replacing mother's milk with solid food" },
      ],
      traps: [
        {
          title: "Prolactin, not progesterone",
          body: "**Prolactin** is the hormone for milk production. **Progesterone** is the pregnancy hormone that keeps the endometrium ready; the two are easily swapped in a one-word answer.",
        },
      ],
    },
  ],
};
