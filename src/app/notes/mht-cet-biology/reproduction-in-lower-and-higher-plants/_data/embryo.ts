import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_EMBRYO_NOTE: SubtopicNote = {
  subtopicName: "Development of Embryo",
  title: "Development of Embryo",
  oneLineDefinition:
    "How the zygote becomes a dicot embryo through the proembryo, suspensor, hypophysis and octant, the shapes it passes through, and the parts of a monocot embryo with their sheaths.",
  whyItMatters:
    "4 questions: one from 2025 and three from 2026, two of them MODERATE. They ask what the hypophysis forms, the final horse-shoe shape of the dicot embryo, the labels of a monocot embryo figure, and a five-pair match of monocot parts with their jobs. One table of parts and their origins covers all four.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-dicot-embryogeny",
      name: "The dicot embryo, from zygote to horse-shoe",
      intuition:
        "The zygote first splits into a stalk end and a body end. The stalk (suspensor) pushes the young embryo into the food store and lends its last cell to the root tip. The body end divides into eight cells in two tiers: the lower tier builds the lower axis, the upper tier builds the shoot tip and the seed leaves.",
      definition:
        "- **Embryogenesis** is the growth of the zygote into an embryo, at the **micropylar end** of the embryo sac. It starts only after some endosperm has formed.\n" +
        "- The zygote divides into a **two-celled proembryo**: a **larger basal (suspensor) cell** towards the micropyle and a **smaller terminal (embryonal) cell** towards the chalaza.\n" +
        "- The suspensor cell divides in one plane into a **suspensor of 6 to 10 cells**. Its first cell, at the micropylar end, swells into a **haustorium**. Its last cell, next to the embryo, is the **hypophysis**.\n" +
        "- The suspensor **pushes the embryo into the endosperm**.\n" +
        "- The embryonal cell divides three times, in planes at right angles, into an **octant**.\n" +
        "- **Lower tier** of four cells: **hypocotyl and radicle**. **Upper tier**: **plumule and cotyledons**. **Hypophysis**: the rest of the **radicle and the root cap**.\n" +
        "- Shapes in a dicot: **globular**, then **heart shaped** (two cotyledons and the plumule appear), then **horse-shoe shaped** as the hypocotyl and cotyledons enlarge and the embryo curves.",
      table: {
        columns: ["Cell or tier", "Comes from", "Gives rise to"],
        rows: [
          { cells: ["Suspensor (6 to 10 cells)", "Basal cell of the proembryo", "Pushes the embryo into the endosperm"] },
          { cells: ["Haustorium", "First suspensor cell, micropylar end", "A swollen absorbing cell"] },
          {
            cells: ["Hypophysis", "Last suspensor cell", "Part of the radicle and the root cap"],
          },
          { cells: ["Lower tier of the octant", "Embryonal cell", "Hypocotyl and part of the radicle"] },
          { cells: ["Upper tier of the octant", "Embryonal cell", "Plumule and the cotyledons"] },
          {
            cells: ["Whole embryo, final shape", "Heart-shaped stage", "Horse-shoe shape"],
            noteAmber: "MHT-CET 2026, 23 April Shift II: the fully developed dicot embryo is horse-shoe shaped.",
            pyqExampleId: "b7e92146-0979-4b91-a4a5-02a83e132331",
          },
        ],
      },
      pyqExampleId: "5af28adc-06bd-4176-8a4d-f8696d5837ab",
      selfCheckExample: {
        prompt: "In a developing dicot embryo, which cells build the plumule, and which cell finishes the root tip?",
        steps: [
          "The octant has two tiers of four cells.",
          "The upper tier forms the plumule and the cotyledons.",
          "The hypophysis, the last suspensor cell, gives the rest of the radicle and the root cap.",
        ],
        answer: "The upper tier of the octant builds the plumule; the hypophysis finishes the radicle and root cap.",
      },
      practiceSet: [
        { prompt: "Which cell of the two-celled proembryo lies towards the micropyle?", answer: "The larger basal (suspensor) cell" },
        { prompt: "How many cells does the suspensor usually have?", answer: "6 to 10" },
        { prompt: "What does the first suspensor cell at the micropylar end become?", answer: "A haustorium" },
        { prompt: "Name the stage that comes between globular and horse-shoe in a dicot embryo.", answer: "Heart shaped" },
      ],
      traps: [
        {
          title: "Heart is the middle stage, horse-shoe the last",
          body: "The heart shape is the famous one, so it is the hurried pick. The **fully developed** dicot embryo is **horse-shoe shaped**.",
        },
        {
          title: "Hypophysis is not the haustorium",
          body: "Both are suspensor cells, but at opposite ends. The **haustorium** is at the **micropylar** end; the **hypophysis** is next to the embryo and makes the **root cap**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-monocot-embryo",
      name: "Parts of the monocot embryo",
      intuition:
        "A monocot embryo grows the same way as a dicot one up to the octant. After that it has only one big seed leaf, which takes the end position and pushes the shoot tip to the side. Its shoot tip and root tip each wear a protective sleeve.",
      definition:
        "- Development is the same in dicots and monocots **up to the octant**; the difference comes later.\n" +
        "- The **single cotyledon** takes the **terminal** position and the **plumule** becomes **lateral**.\n" +
        "- The single shield-shaped cotyledon is the **scutellum**.\n" +
        "- The protective sheath of the **plumule** is the **coleoptile**; that of the **radicle** is the **coleorhiza**.\n" +
        "- The grass embryo figure also shows the **epiblast** and the **root cap**.\n" +
        "- In the end the **ovule** becomes the **seed** and the **ovary** the **fruit**.",
      table: {
        columns: ["Part", "What it is"],
        rows: [
          {
            cells: ["Suspensor", "Stalk at the micropylar end that pushes the embryo into the endosperm"],
            noteAmber: "MHT-CET 2025, 9 April Shift II: on a monocot embryo figure, i, ii and iii were suspensor, radicle and cotyledon.",
            pyqExampleId: "1cca78dd-e66a-42f3-aec8-ddff96d7ec41",
          },
          { cells: ["Scutellum", "The single shield-shaped cotyledon"] },
          { cells: ["Coleoptile", "Protective sheath of the plumule"] },
          { cells: ["Coleorhiza", "Protective sheath of the radicle"] },
          { cells: ["Hypophysis", "Gives part of the radicle and the root cap"] },
        ],
      },
      pyqExampleId: "4b8784ed-5361-4b8f-863b-c833ec50e2a6",
      selfCheckExample: {
        prompt: "A young maize seedling shows its shoot tip pushing up through the soil inside a sheath. Name that sheath, and name the sheath on the young root.",
        steps: [
          "The shoot tip of the embryo is the plumule.",
          "Its protective sheath is the coleoptile.",
          "The radicle's sheath is the coleorhiza.",
        ],
        answer: "Coleoptile on the shoot; coleorhiza on the root.",
      },
      practiceSet: [
        { prompt: "What is the single cotyledon of a grass embryo called?", answer: "The scutellum" },
        { prompt: "In a monocot embryo, is the plumule terminal or lateral?", answer: "Lateral" },
        { prompt: "Up to which stage is embryo development the same in dicots and monocots?", answer: "The octant stage" },
        { prompt: "Which part of the ovary becomes the fruit, and which part becomes the seed?", answer: "The ovary becomes the fruit; the ovule becomes the seed" },
      ],
      traps: [
        {
          title: "Coleoptile for the shoot, coleorhiza for the root",
          body: "The matches swap these two. **Rhiza** means root: the **coleorhiza** covers the **radicle**, and the **coleoptile** covers the **plumule**.",
        },
        {
          title: "Scutellum is a cotyledon, not a sheath",
          body: "The scutellum is the **single cotyledon** of the monocot embryo. Matching it to a sheath or to pushing the embryo is the wrong pick; pushing is the **suspensor**'s job.",
        },
      ],
    },
  ],
};
