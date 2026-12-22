import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_SR_SEED_NOTE: SubtopicNote = {
  subtopicName: "Post-fertilisation: Structures and Events",
  title: "Post-fertilisation: Endosperm, Embryo, Seed and Fruit",
  oneLineDefinition:
    "What forms after double fertilisation: the endosperm first, then the embryo, the parts of a dicot and a monocot embryo, how the ovule becomes a seed and the ovary a fruit, and true, false and parthenocarpic fruits.",
  whyItMatters:
    "3 questions, one from each year, all from Karnataka II PUC papers: true and false fruits with the meaning of a parthenocarpic fruit for 3 marks (2024), a labelled diagram of the dicot embryo for 2 marks (2025) and a monocot embryo with three labels for 3 marks (2026, Exam 1).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabsr-dicot",
      name: "Endosperm first, then the embryo: the dicot embryo",
      intuition:
        "Before a baby plant is built, its lunch box is packed: the endosperm forms first and feeds the growing embryo. A dicot embryo is then a short axis with two leaf-like cotyledons stuck on its sides. Everything above the cotyledons is shoot-to-be, everything below is root-to-be.",
      definition:
        "- **Endosperm development comes before embryo development.** The primary endosperm cell divides again and again to form the triploid **endosperm**, which stores food for the embryo.\n" +
        "- Most commonly the PEN first divides **without walls** (**free-nuclear endosperm**); walls form later and it becomes **cellular**. The water of a tender **coconut** is free-nuclear endosperm and the white kernel around it is cellular endosperm.\n" +
        "- The **embryo** develops at the **micropylar end** of the embryo sac where the zygote lies. The zygote gives the **proembryo**, then the **globular**, **heart-shaped** and finally the **mature** embryo.\n" +
        "- A typical **dicot embryo** has an **embryonal axis** and **two cotyledons**.\n" +
        "- The part of the axis **above** the cotyledons is the **epicotyl**, which ends in the **plumule** (stem tip).\n" +
        "- The part **below** the cotyledons is the **hypocotyl**, which ends in the **radicle** (root tip). The root tip is covered by a **root cap**.\n" +
        "- **Drawing it for 2 marks**: an upright axis with a cotyledon on each side; label cotyledons, epicotyl, plumule, hypocotyl, radicle and root cap.",
      table: {
        columns: ["Part of the dicot embryo", "Where it is", "What it becomes or does"],
        rows: [
          { cells: ["Cotyledons (two)", "On either side of the axis", "Often thick with stored food, as in legumes"] },
          { cells: ["Epicotyl", "Axis above the cotyledons", "Carries the plumule"] },
          { cells: ["Plumule", "Tip of the epicotyl", "Stem tip: the future shoot"] },
          { cells: ["Hypocotyl", "Axis below the cotyledons", "Carries the radicle"] },
          {
            cells: ["Radicle with root cap", "Lower end of the hypocotyl", "Root tip: the future root"],
            noteAmber: "Board 2025 asked a neat labelled diagram of the dicot embryo.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A cut bean seed shows the embryo. Which part of its axis lies between the cotyledons and the root tip, and what does it end in?",
        steps: [
          "The axis below the level of the cotyledons is the hypocotyl.",
          "The hypocotyl ends at its lower end in the radicle, covered by the root cap.",
        ],
        answer: "The hypocotyl; it ends in the radicle (root tip) with its root cap",
      },
      practiceSet: [
        { prompt: "Which develops first after double fertilisation, the endosperm or the embryo?", answer: "The endosperm" },
        { prompt: "What kind of endosperm is the water of a tender coconut?", answer: "Free-nuclear endosperm" },
        { prompt: "Give the stages of embryo development in order, starting from the zygote.", answer: "Zygote, proembryo, globular, heart-shaped, mature embryo" },
        { prompt: "What is the ploidy of endosperm cells?", answer: "Triploid (3n)" },
      ],
      pyqExampleId: "ed5c1c82-81c9-46d9-85e0-fa05d8e9c924",
      traps: [
        {
          title: "Epicotyl and hypocotyl swapped",
          body: "Epi means above: the epicotyl is above the cotyledons and ends in the plumule. Hypo means below: the hypocotyl is below them and ends in the radicle.",
        },
        {
          title: "Coconut water as cellular endosperm",
          body: "The coconut water is free-nuclear endosperm. The white kernel is the cellular part.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-monocot",
      name: "The monocot embryo: scutellum, coleoptile and coleorrhiza",
      intuition:
        "A monocot embryo, such as that of grass or wheat, has just one cotyledon pushed to one side, like a shield. Its growing tips travel in sleeves: the shoot tip in one sheath and the root tip in another, so they are protected as they push through soil.",
      definition:
        "- A monocot embryo has **only one cotyledon**. In the **grass family** it is called the **scutellum** and lies to **one side (lateral)** of the embryonal axis.\n" +
        "- At the **lower end**, the axis carries the **radicle and root cap**, enclosed in an undifferentiated sheath, the **coleorrhiza**.\n" +
        "- The part of the axis above the attachment of the scutellum is the **epicotyl**. It has a **shoot apex** and a few **leaf primordia**, enclosed in a hollow foliar structure, the **coleoptile**.\n" +
        "- **Drawing it for 3 marks**: the axis with the scutellum on one side; label any three of scutellum, coleoptile, shoot apex, radicle, root cap and coleorrhiza.",
      table: {
        columns: ["Part", "Dicot embryo", "Monocot (grass) embryo"],
        rows: [
          { cells: ["Cotyledons", "Two", "One, the scutellum, on one side"] },
          { cells: ["Shoot tip", "Plumule at the end of the epicotyl", "Shoot apex inside the coleoptile, a hollow sheath"] },
          {
            cells: ["Root tip", "Radicle with a root cap at the end of the hypocotyl", "Radicle and root cap inside the coleorrhiza"],
            noteAmber: "Board 2026 (Exam 1) asked a monocot embryo diagram with three parts labelled.",
          },
          { cells: ["Food in the mature seed", "Often stored in thick cotyledons (pea, groundnut)", "Endosperm kept in the seed (wheat, maize)"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a sprouting maize grain, a pointed sheath grows up around the first leaf, and another sheath covers the young root. Name the two sheaths.",
        steps: [
          "The hollow sheath enclosing the shoot apex and leaf primordia is the coleoptile.",
          "The sheath enclosing the radicle and root cap is the coleorrhiza.",
        ],
        answer: "Coleoptile over the shoot; coleorrhiza over the root",
      },
      practiceSet: [
        { prompt: "What is the cotyledon of a grass embryo called, and where does it lie?", answer: "The scutellum; to one side of the embryonal axis" },
        { prompt: "Which structures does the coleoptile enclose?", answer: "The shoot apex and a few leaf primordia" },
        { prompt: "How many cotyledons does a monocot embryo have?", answer: "One" },
      ],
      pyqExampleId: "66f885bf-8cd3-4c8f-85d5-c2938d045cd7",
      traps: [
        {
          title: "Putting the coleorrhiza on the shoot",
          body: "The coleoptile covers the shoot apex and leaf primordia; the coleorrhiza covers the radicle and root cap. Rhiza means root.",
        },
        {
          title: "A scutellum in a bean",
          body: "The scutellum is the single cotyledon of the grass family. A dicot such as bean has two cotyledons and no scutellum.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-fruit",
      name: "Seed and fruit: true, false and parthenocarpic fruits",
      intuition:
        "After fertilisation the flower rebuilds itself: each ovule becomes a seed and the ovary around it becomes the fruit. Usually only the ovary makes the fruit. When another part, such as the thalamus, joins in and swells, the fruit is called false. And a few plants skip fertilisation and still make a fruit, but then it has no seeds.",
      definition:
        "- **Ovule to seed**: the **integuments** harden into **seed coats**, and the **micropyle** stays as a small pore that lets in oxygen and water at germination. A seed has seed coat(s), cotyledon(s) and an embryo axis.\n" +
        "- **Non-albuminous** seeds have used up all their endosperm (pea, groundnut). **Albuminous** seeds keep a part of it (wheat, maize, barley, castor). In black pepper and beet a leftover of the nucellus, the **perisperm**, persists.\n" +
        "- A maturing seed dries to about **10 to 15 per cent moisture** by mass, and the embryo may enter **dormancy**.\n" +
        "- **Ovary to fruit**: the **ovary wall** becomes the **pericarp**, which may be fleshy (guava, orange, mango) or dry (groundnut, mustard).\n" +
        "- A **true fruit** develops **only from the ovary**; most fruits are true fruits.\n" +
        "- A **false fruit** has **other floral parts**, such as the **thalamus**, contributing to it, as in **apple, strawberry and cashew**.\n" +
        "- A **parthenocarpic fruit** develops **without fertilisation**, so it is **seedless**, as in **banana**. Parthenocarpy can be **induced by applying growth hormones**.",
      table: {
        columns: ["Kind of fruit", "Develops from", "Seeds", "Example"],
        rows: [
          { cells: ["True fruit", "The ovary only", "Present", "Guava, orange, mango"] },
          { cells: ["False fruit", "Ovary plus another floral part such as the thalamus", "Present", "Apple, strawberry, cashew"] },
          {
            cells: ["Parthenocarpic fruit", "The ovary, without fertilisation", "Absent", "Banana"],
            noteAmber: "Board 2024 asked the difference between true and false fruits and the meaning of a parthenocarpic fruit.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Much of the fleshy part of an apple does not come from the ovary. Which floral part forms it, and is the apple a true or a false fruit?",
        steps: [
          "In an apple the thalamus also grows and forms much of the fleshy part.",
          "A fruit with a floral part other than the ovary contributing to it is a false fruit.",
        ],
        answer: "The thalamus; the apple is a false fruit",
      },
      practiceSet: [
        { prompt: "What does the wall of the ovary become after fertilisation?", answer: "The pericarp, the wall of the fruit" },
        { prompt: "What is the perisperm, and name one seed that has it.", answer: "The persistent remnant of the nucellus in a seed; black pepper or beet" },
        { prompt: "Is a groundnut seed albuminous or non-albuminous?", answer: "Non-albuminous: its endosperm is used up as the embryo develops" },
        { prompt: "What does the micropyle of a seed allow at germination?", answer: "The entry of oxygen and water" },
      ],
      pyqExampleId: "34cecff7-d0ea-4a84-a1d9-00a9ee550d9b",
      traps: [
        {
          title: "\"A false fruit is a seedless fruit\"",
          body: "A false fruit, like the strawberry, does have seeds. False means the thalamus or another floral part joined the ovary in making it. A seedless fruit from no fertilisation is parthenocarpic.",
        },
        {
          title: "Parthenocarpy confused with apomixis",
          body: "Parthenocarpy makes a fruit without fertilisation and with no seed. Apomixis makes a seed without fertilisation.",
        },
        {
          title: "Castor as non-albuminous",
          body: "Castor keeps part of its endosperm, so it is albuminous, like wheat and maize. Pea and groundnut are non-albuminous.",
        },
        {
          title: "One side only in a distinguish answer",
          body: "A difference question earns marks for both columns: say what a true fruit develops from and what a false fruit develops from, with an example of each.",
        },
      ],
    },
  ],
};
