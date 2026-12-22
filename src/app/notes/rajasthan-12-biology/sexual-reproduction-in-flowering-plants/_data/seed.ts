import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_SR_SEED_NOTE: SubtopicNote = {
  subtopicName: "Post-fertilisation: Structures and Events",
  title: "Double Fertilisation, Endosperm, Embryo and Fruit",
  oneLineDefinition:
    "Syngamy and triple fusion inside the embryo sac, how the triploid endosperm forms, the parts of the dicot and monocot embryo, the three kinds of seed by their endosperm, and true, false and parthenocarpic fruits.",
  whyItMatters:
    "5 questions, one or more from every paper year in the bank: cellular endosperm with a diagram (2020, old syllabus), double fertilisation with the fertilised embryo sac diagram (2023), an MCQ on a false fruit and a blank on the dicot embryo (2025), and an MCQ on a parthenocarpic fruit (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjbsr-double-fusion",
      name: "Double fertilisation: syngamy and triple fusion",
      intuition:
        "The pollen tube brings two male gametes, and both get a job. One joins the egg and starts the next plant. The other joins the two polar nuclei and starts its food store. Two fusions in one embryo sac is why it is called double, and it happens only in flowering plants.",
      definition:
        "- The pollen tube enters one **synergid** and releases its **two male gametes** into it.\n" +
        "- One male gamete fuses with the **egg cell**: this is **syngamy**. It gives the **diploid zygote**.\n" +
        "- The other male gamete fuses with the **two polar nuclei** in the central cell. Three haploid nuclei fuse, so this is **triple fusion**. It gives the **triploid primary endosperm nucleus (PEN)**.\n" +
        "- Two kinds of fusion in one embryo sac make **double fertilisation**, an event unique to flowering plants.\n" +
        "- After triple fusion the central cell is the **primary endosperm cell (PEC)**; it grows into the **endosperm**. The zygote grows into the **embryo**.",
      formula: {
        label: "Ploidy after the two fusions",
        latex: "\\text{zygote} = n + n = 2n, \\qquad \\text{PEN} = n + n + n = 3n",
        symbols: [
          { symbol: "\\(n\\)", meaning: "chromosome set of one haploid nucleus (egg, male gamete or polar nucleus)" },
          { symbol: "\\(2n\\)", meaning: "diploid: zygote, embryo and the plant body" },
          { symbol: "\\(3n\\)", meaning: "triploid: primary endosperm nucleus and the endosperm" },
        ],
      },
      authoredExample: {
        prompt: "The leaf cells of a flowering plant have 26 chromosomes. Find the chromosome number of its egg cell, male gamete, zygote and endosperm cell.",
        steps: [
          "Leaf cells are diploid: \\(2n = 26\\), so \\(n = 13\\).",
          "Egg cell and male gamete are haploid: \\(13\\) each.",
          "Zygote \\(= n + n = 13 + 13 = 26\\).",
          "Endosperm \\(= n + n + n = 3 \\times 13 = 39\\).",
        ],
        answer: "Egg 13, male gamete 13, zygote 26, endosperm 39",
      },
      selfCheckExample: {
        prompt: "The endosperm cells of a plant have 45 chromosomes. How many chromosomes are there in its zygote?",
        steps: [
          "Endosperm is triploid: \\(3n = 45\\), so \\(n = 15\\).",
          "Zygote is diploid: \\(2n = 2 \\times 15 = 30\\).",
        ],
        answer: "30 chromosomes",
      },
      practiceSet: [
        { prompt: "A plant has 2n = 32. How many chromosomes are in its primary endosperm nucleus?", answer: "\\(3n = 3 \\times 16 = 48\\)" },
        { prompt: "Name the nuclei that take part in triple fusion.", answer: "One male gamete and the two polar nuclei" },
        { prompt: "Into which cell does the pollen tube release its male gametes?", answer: "One of the synergids" },
      ],
      pyqExampleId: "a8772824-5575-4b00-96f7-b69d836225d5",
      traps: [
        {
          title: "Calling the endosperm diploid",
          body: "The endosperm comes from three haploid nuclei, so it is triploid (3n). Only the zygote and embryo are diploid.",
        },
        {
          title: "Two male gametes fusing with the egg",
          body: "Only one male gamete fuses with the egg. The second one fuses with the two polar nuclei. Double fertilisation means two fusions, not two gametes on one egg.",
        },
        {
          title: "Leaving the fertilised embryo sac unlabelled",
          body: "When the diagram is asked, label the zygote at the micropylar end, the primary endosperm nucleus in the centre and the pollen tube entering the synergid. A drawing with no labels earns little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbsr-endosperm",
      name: "The endosperm and what is left of it in the seed",
      intuition:
        "The endosperm is the packed lunch for the young embryo, and the plant makes it before the embryo starts to grow. Some seeds eat the whole lunch before they are ripe; others still carry some of it when they are sown. The amount left over is how we name the seed.",
      definition:
        "- **Endosperm development comes before embryo development.** Most zygotes divide only after some endosperm has formed, so the embryo is assured of food.\n" +
        "- Repeated divisions of the **primary endosperm cell** build the **triploid endosperm**, a tissue filled with reserve food for the growing embryo.\n" +
        "- In the commonest type the PEN divides many times **without walls** (the **free-nuclear endosperm**); walls form later and the endosperm becomes **cellular**. Tender **coconut water** is free-nuclear endosperm, and the white **kernel** around it is cellular endosperm.\n" +
        "- **Cellular endosperm** as a separate type (walls form right after every division, from the very first one, with no free-nuclear stage) was asked in the 2020 paper on the old RBSE syllabus. The present NCERT book teaches only the free-nuclear pattern, so give it less time.\n" +
        "- **Non-albuminous** seeds have no endosperm left; the embryo used it all (pea, groundnut). **Albuminous** seeds keep part of the endosperm (wheat, maize, barley, castor).\n" +
        "- In a few seeds the **nucellus** also persists as the **perisperm** (black pepper, beet).",
      table: {
        columns: ["Kind", "What happens to the food store", "Examples"],
        rows: [
          { cells: ["Free-nuclear, then cellular endosperm", "Many free nuclei first, walls come later", "Coconut (water free-nuclear, kernel cellular)"] },
          {
            cells: ["Cellular endosperm (old syllabus)", "A wall follows every division from the start; no free-nuclear stage", "Datura, Petunia, Balsam"],
            noteAmber: "Board 2020 asked the structure of cellular endosperm with a diagram.",
          },
          { cells: ["Non-albuminous seed", "Endosperm fully used up by the embryo", "Pea, groundnut"] },
          { cells: ["Albuminous seed", "Part of the endosperm stays in the seed", "Wheat, maize, barley, castor"] },
          {
            cells: ["Perispermic seed", "Remnant of the nucellus stays as perisperm", "Black pepper, beet"],
            noteAmber: "Board 2023 asked one example each of non-albuminous, albuminous and perispermic seeds.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a tender coconut, which part is free-nuclear endosperm and which part is cellular endosperm?",
        steps: [
          "The liquid inside holds thousands of free nuclei with no walls between them.",
          "The white flesh around it has walls between its cells.",
        ],
        answer: "Coconut water is free-nuclear endosperm; the white kernel is cellular endosperm",
      },
      practiceSet: [
        { prompt: "What is the ploidy of the endosperm?", answer: "Triploid (3n)" },
        { prompt: "What is perisperm, and what is it a remnant of?", answer: "The residual, persistent tissue in some seeds; it is a remnant of the nucellus" },
        { prompt: "Why does the endosperm develop before the embryo?", answer: "So that the young embryo has an assured supply of food" },
      ],
      pyqExampleId: "bc76f836-1df7-4bc7-82d3-40f5fda709df",
      traps: [
        {
          title: "Coconut water is not cellular",
          body: "Coconut water is the free-nuclear stage. The white kernel is the cellular endosperm.",
        },
        {
          title: "Mixing up perisperm and endosperm",
          body: "Endosperm comes from triple fusion and is triploid. Perisperm is left-over nucellus, which is diploid tissue of the parent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbsr-embryo-axis",
      name: "Parts of the dicot and monocot embryo",
      intuition:
        "Think of the embryo as a seedling folded up small. Its central rod, the embryonal axis, has a top end that will become the shoot and a bottom end that will become the root. The cotyledons hang from the rod. Above them is the epicotyl, below them the hypocotyl.",
      definition:
        "- A typical **dicotyledonous embryo** has an **embryonal axis** and **two cotyledons**.\n" +
        "- The part of the axis above the cotyledons is the **epicotyl**; it ends in the **plumule** (stem tip).\n" +
        "- The part below the cotyledons is the **hypocotyl**; it ends in the **radicle** (root tip), covered by a **root cap**.\n" +
        "- A **monocot embryo** has one cotyledon. In the grass family it is the **scutellum**, on one side of the axis.\n" +
        "- In the monocot embryo the radicle and root cap are enclosed in a sheath, the **coleorhiza**; the shoot apex and a few leaf primordia are enclosed in a hollow sheath, the **coleoptile**.\n" +
        "- Before it matures, the embryo passes through the **proembryo**, **globular** and **heart-shaped** stages.",
      table: {
        columns: ["Part", "Where it is", "What it ends in or covers"],
        rows: [
          { cells: ["Epicotyl", "Axis above the cotyledons", "Ends in the plumule (stem tip)"] },
          {
            cells: ["Hypocotyl", "Axis below the cotyledons", "Ends in the radicle (root tip), with a root cap"],
            noteAmber: "Board 2025 asked to fill in that a dicot embryo has an embryonal axis and two cotyledons.",
          },
          { cells: ["Scutellum", "One side of the axis in grasses", "The single cotyledon of the grass family"] },
          { cells: ["Coleoptile", "Monocot embryo, upper end", "Covers the shoot apex and leaf primordia"] },
          { cells: ["Coleorhiza", "Monocot embryo, lower end", "Covers the radicle and root cap"] },
        ],
      },
      selfCheckExample: {
        prompt: "A soaked bean seed is opened and its tiny root tip is found. Which part of the embryonal axis carries it?",
        steps: [
          "The root tip is the radicle.",
          "The radicle is at the lower end of the hypocotyl, the part of the axis below the cotyledons.",
        ],
        answer: "The hypocotyl, which ends in the radicle",
      },
      practiceSet: [
        { prompt: "What is the scutellum?", answer: "The single cotyledon of a grass embryo" },
        { prompt: "Which sheath encloses the radicle and root cap in a monocot embryo?", answer: "The coleorhiza" },
        { prompt: "In which part of the embryonal axis does the plumule lie?", answer: "At the tip of the epicotyl" },
      ],
      pyqExampleId: "a28a6a95-85c9-46e3-8332-42f73f561d58",
      traps: [
        {
          title: "Swapping epicotyl and hypocotyl",
          body: "Read the prefix: epi (over) puts the epicotyl over the cotyledons, carrying the plumule; hypo (under) puts the hypocotyl under them, carrying the radicle.",
        },
        {
          title: "Coleoptile and coleorhiza the wrong way round",
          body: "The coleoptile sheathes the shoot end; the coleorhiza sheathes the root end. Both are monocot sheaths, not found in a dicot embryo.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbsr-fruit-origin",
      name: "True, false and parthenocarpic fruits",
      intuition:
        "Ask two things of any fruit. Did only the ovary swell, or did the thalamus join in? And was there fertilisation at all? Ovary only gives a true fruit; ovary plus thalamus gives a false fruit; no fertilisation gives a parthenocarpic fruit with no seeds.",
      definition:
        "- After fertilisation the **ovary** becomes the **fruit** and the ovules become **seeds**. The ovary wall becomes the fruit wall, the **pericarp**.\n" +
        "- Fruits may be **fleshy** (guava, orange, mango) or **dry** (groundnut, mustard).\n" +
        "- A **true fruit** develops from the ovary alone; most fruits are true fruits.\n" +
        "- In a **false fruit** the **thalamus** also forms part of the fruit, as in **apple**, **strawberry** and **cashew**.\n" +
        "- A **parthenocarpic fruit** develops **without fertilisation** and is **seedless**; **banana** is the standard example. Parthenocarpy can be **induced by applying growth hormones**.",
      table: {
        columns: ["Kind of fruit", "Develops from", "Examples"],
        rows: [
          { cells: ["True fruit", "The ovary only", "Mango, guava, orange"] },
          {
            cells: ["False fruit", "The ovary and the thalamus", "Apple, strawberry, cashew"],
            noteAmber: "Board 2025 asked which of four fruits is a false fruit.",
          },
          {
            cells: ["Parthenocarpic fruit", "The ovary, without fertilisation (no seeds)", "Banana; also induced by growth hormones"],
            noteAmber: "Board 2026 asked which of four fruits is parthenocarpic.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In cashew, the swollen fleshy part is not formed by the ovary. Is cashew a true or a false fruit, and why?",
        steps: [
          "A fruit in which a part other than the ovary joins in is a false fruit.",
          "In cashew the thalamus contributes to the fruit.",
        ],
        answer: "A false fruit, because the thalamus also forms part of it",
      },
      practiceSet: [
        { prompt: "Which part of the flower forms the pericarp?", answer: "The wall of the ovary" },
        { prompt: "How can parthenocarpy be brought about by people?", answer: "By applying growth hormones" },
        { prompt: "Give one example each of a fleshy fruit and a dry fruit.", answer: "Fleshy: guava (or orange, mango); dry: groundnut (or mustard)" },
      ],
      pyqExampleId: "4b4ab7b6-48dc-4f76-800b-97be5022e045",
      traps: [
        {
          title: "Parthenocarpy is not apomixis",
          body: "Parthenocarpy gives a fruit without fertilisation, and that fruit has no seeds. Apomixis gives seeds without fertilisation. Do not swap the two.",
        },
        {
          title: "Strawberry as a true fruit",
          body: "In strawberry, as in apple and cashew, the thalamus forms part of the fruit, so it is a false fruit.",
        },
      ],
    },
  ],
};
