import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_EMBRYO_NOTE: SubtopicNote = {
  subtopicName: "Development of Embryo",
  title: "Development of Embryo",
  oneLineDefinition:
    "Embryogenesis in a dicot, as in Capsella, from the two-celled proembryo through the octant to the heart-shaped and horse-shoe shaped embryo, and the parts of a monocot embryo.",
  whyItMatters:
    "2 questions. One was set in the board paper of July 2024: the name of the protective sheath of the plumule in a monocot embryo. The textbook adds a long answer on the development of the dicot embryo, so learn its stages in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-dicot-embryo",
      name: "Development of the dicot embryo",
      intuition:
        "The zygote first splits into two unequal cells with different futures. The bigger one builds a stalk, the suspensor, that pushes the young embryo into the food store. The smaller one divides into eight cells in two tiers: the lower tier makes the root end, the upper tier makes the shoot end and the seed leaves.",
      definition:
        "- **Embryogenesis** is the development of the zygote into an embryo. It takes place at the **micropylar end** of the embryo sac, and begins only after some endosperm has formed. The book's example is *Capsella*.\n\n" +
        "Steps, in order:\n" +
        "- The zygote (oospore) divides into a **two-celled proembryo**: a larger **basal (suspensor) initial** towards the micropyle and a smaller **terminal (embryonal) initial** towards the chalaza.\n" +
        "- The suspensor initial divides transversely to form a filamentous **suspensor of 6 to 10 cells**. Its first cell, at the micropylar end, swells and works as a **haustorium**; its lowermost cell is the **hypophysis**. The suspensor pushes the embryo into the endosperm.\n" +
        "- The embryonal initial undergoes **three successive mitotic divisions**, in planes at right angles, to form an **octant** (eight cells).\n" +
        "- The **lower tier** of four cells gives the **hypocotyl and radicle**; the **upper tier** of four cells gives the **plumule and cotyledons**.\n" +
        "- The **hypophysis** divides to give part of the **radicle and the root cap**.\n" +
        "- The upper tier divides in several planes, and the embryo becomes **heart shaped**, with two lateral cotyledons and a terminal plumule.\n" +
        "- Further growth of the hypocotyl and cotyledons curves the embryo into a **horse-shoe shape**. Finally the ovule becomes the seed and the ovary the fruit.",
      table: {
        columns: ["Structure", "Formed from", "Gives rise to"],
        rows: [
          { cells: ["Suspensor (6 to 10 cells)", "Suspensor (basal) initial", "Pushes the embryo into the endosperm"] },
          { cells: ["Haustorium", "First suspensor cell, at the micropylar end", "Swollen cell that works as a haustorium"] },
          { cells: ["Hypophysis", "Lowermost cell of the suspensor", "Part of the radicle and the root cap"] },
          { cells: ["Octant", "Embryonal initial, by three mitoses at right angles", "Two tiers of four cells each"] },
          { cells: ["Lower tier of the octant", "Octant", "Hypocotyl and radicle"] },
          { cells: ["Upper tier of the octant", "Octant", "Plumule and cotyledons"] },
        ],
      },
      pyqExampleId: "ae673120-f667-4acc-8dd4-cad3b5f2e160",
      selfCheckExample: {
        prompt: "What is the job of the suspensor, and what does its first cell at the micropylar end become?",
        steps: [
          "The suspensor pushes the developing embryo into the endosperm.",
          "Its first cell towards the micropyle swells and works as a haustorium.",
        ],
        answer: "It pushes the embryo into the endosperm; its first cell becomes a haustorium.",
      },
      practiceSet: [
        { prompt: "What is the lowermost cell of the suspensor called, and what does it form?", answer: "The hypophysis; it forms part of the radicle and the root cap" },
        { prompt: "What do the four cells of the lower tier of the octant form?", answer: "The hypocotyl and the radicle" },
        { prompt: "Which of the two cells of the proembryo lies towards the chalaza?", answer: "The smaller terminal (embryonal) initial" },
        { prompt: "Name the plant the book uses to show dicot embryo development.", answer: "*Capsella*" },
      ],
      traps: [
        {
          title: "Basal towards the micropyle, terminal towards the chalaza",
          body: "The **larger basal (suspensor) initial** faces the **micropyle**; the **smaller terminal (embryonal) initial** faces the **chalaza**. Reversing them reverses the whole embryo.",
        },
        {
          title: "Shapes in the right order",
          body: "Octant first, then **heart shaped**, then **horse-shoe shaped**. A long answer that jumps from octant to mature embryo misses two stages.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-monocot-embryo",
      name: "The monocot embryo",
      intuition:
        "Dicot and monocot embryos grow the same way up to the octant; after that the monocot goes its own way. It has one cotyledon, which takes the end position and pushes the shoot tip to the side, and both the shoot and the root get their own protective sheaths.",
      definition:
        "- Embryo development is **similar in dicots and monocots up to the octant stage**; the difference appears later.\n" +
        "- In a monocot embryo the **single cotyledon is terminal** and the **plumule is lateral**.\n" +
        "- The single, shield-shaped cotyledon is the **scutellum**.\n" +
        "- The protective sheath of the plumule is the **coleoptile**; that of the radicle is the **coleorhiza**.\n" +
        "- Labels of a monocot (grass) embryo in the book's figure: scutellum, coleoptile, shoot apex, epiblast, radicle, root cap, coleorhiza.",
      table: {
        columns: ["Part", "What it is"],
        rows: [
          { cells: ["Scutellum", "The single shield-shaped cotyledon, in the terminal position"] },
          {
            cells: ["Coleoptile", "Protective sheath of the plumule"],
            noteAmber: "Board July 2024 asked the name of this sheath.",
          },
          { cells: ["Coleorhiza", "Protective sheath of the radicle"] },
          { cells: ["Plumule", "Lies in a lateral position in a monocot embryo"] },
        ],
      },
      pyqExampleId: "c20d931f-7272-4706-9631-cad2492d740d",
      selfCheckExample: {
        prompt: "In a monocot embryo, which part takes the terminal position and which is pushed to the side: the cotyledon or the plumule?",
        steps: [
          "In a dicot the plumule is terminal and the cotyledons lateral.",
          "In a monocot it is the other way round.",
        ],
        answer: "The single cotyledon is terminal; the plumule is lateral.",
      },
      practiceSet: [
        { prompt: "Up to which stage is embryo development the same in dicots and monocots?", answer: "Up to the octant stage" },
        { prompt: "What is the single cotyledon of a monocot embryo called?", answer: "The scutellum" },
        { prompt: "What shape is the scutellum?", answer: "Shield shaped" },
      ],
      traps: [
        {
          title: "Coleoptile over the shoot, coleorhiza over the root",
          body: "Remember \"ptile\" with **plumule** and \"rhiza\" (root) with **radicle**. The scutellum is the cotyledon, not a sheath.",
        },
      ],
    },
  ],
};
