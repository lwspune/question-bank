import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_PARTHENOCARPY_NOTE: SubtopicNote = {
  subtopicName: "Parthenocarpy",
  title: "Parthenocarpy",
  oneLineDefinition:
    "Development of a fruit without fertilization: who named it, where it happens naturally, the hormone behind it, and how it is induced artificially.",
  whyItMatters:
    "1 question, from the textbook exercise: define parthenocarpy. The board has also asked for it inside mixed \"explain the terms\" questions in March 2024 and February 2026 (filed on the Apomixis and Double Fertilization pages), so learn the definition with two examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-parthenocarpy",
      name: "Parthenocarpy: seedless fruit without fertilization",
      intuition:
        "Normally the developing seeds make the hormone that swells the ovary into a fruit. In a parthenocarpic plant the ovary gets that hormone without any fertilization, so it swells into a normal-looking fruit with no seeds inside. Seedless bananas are the everyday example.",
      definition:
        "- **Parthenocarpy** is the condition in which a **fruit develops without fertilization**. The fruit looks like a normal fruit but is **seedless**. The term was coined by **Noll (1902)**.\n" +
        "- It occurs **naturally** in some varieties of **pineapple, banana and papaya**.\n" +
        "- In these plants the **placental tissue** of the unfertilized ovary seems to produce the auxin **IAA (indole-3-acetic acid)**, which enlarges the ovary into a fruit.\n" +
        "- It can be **induced artificially** by spraying **gibberellins**, by **delaying pollination**, or by using **foreign pollen**.",
      table: {
        columns: ["Point", "Detail"],
        rows: [
          { cells: ["Term coined by", "Noll, 1902"] },
          { cells: ["Meaning", "A fruit develops without fertilization"] },
          { cells: ["Nature of the fruit", "Resembles a normal fruit but is seedless"] },
          { cells: ["Natural examples", "Some varieties of pineapple, banana and papaya"] },
          { cells: ["Natural cause", "Placental tissue of the unfertilized ovary makes auxin IAA, which enlarges the ovary"] },
          { cells: ["Artificial induction", "Spraying gibberellins, delaying pollination, using foreign pollen"] },
        ],
      },
      pyqExampleId: "7ab02234-347e-45ac-ad10-f3285c60ad32",
      selfCheckExample: {
        prompt: "Name the hormone that causes natural parthenocarpy in banana, and the tissue that makes it.",
        steps: [
          "In parthenocarpic plants the unfertilized ovary still enlarges into a fruit.",
          "The placental tissue of the ovary produces auxin IAA, which causes the enlargement.",
        ],
        answer: "Auxin IAA (indole-3-acetic acid), made by the placental tissue of the ovary.",
      },
      practiceSet: [
        { prompt: "Give two ways of inducing parthenocarpy artificially.", answer: "Any two of: spraying gibberellins, delaying pollination, using foreign pollen" },
        { prompt: "Why are parthenocarpic fruits seedless?", answer: "No fertilization takes place, so the ovules do not develop into seeds" },
        { prompt: "Name three fruits in which parthenocarpy occurs naturally in some varieties.", answer: "Pineapple, banana and papaya" },
      ],
      traps: [
        {
          title: "Parthenocarpy is not parthenogenesis",
          body: "**Parthenocarpy** gives a **fruit** without fertilization. **Parthenogenesis** gives an **embryo** directly from an egg cell or a male gamete.",
        },
        {
          title: "Two hormones, two roles",
          body: "Natural parthenocarpy is due to **auxin (IAA)** from the placenta; artificial parthenocarpy is induced by spraying **gibberellins**. Do not swap them.",
        },
      ],
    },
  ],
};
