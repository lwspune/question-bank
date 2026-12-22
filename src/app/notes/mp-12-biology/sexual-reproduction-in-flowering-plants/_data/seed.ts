import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_SR_SEED_NOTE: SubtopicNote = {
  subtopicName: "Post-fertilisation: Structures and Events",
  title: "Post-fertilisation: Endosperm, Embryo, Seed and Fruit",
  oneLineDefinition:
    "How the endosperm and embryo develop, the parts of dicot and grass embryos, the seed with its perisperm and dormancy, and how the ovary becomes a true or false fruit.",
  whyItMatters:
    "6 questions, the busiest page of the chapter: the apple as a false fruit and the inactive state of the embryo (2023), the persistent nucellus called perisperm (2024), the part that forms the fruit and a labelled L.S. of a grass embryo (2025), and dormancy again as an MCQ (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbsr-grass-embryo",
      name: "Endosperm, and the dicot and grass embryos",
      intuition:
        "The endosperm is the packed lunch and the embryo is the traveller. The lunch is made first, so the traveller never starts hungry. A grass embryo carries one big shield-like seed leaf at its side, and both of its ends are wrapped: the shoot in one sheath and the root in another.",
      definition:
        "- **Endosperm first:** the primary endosperm cell divides repeatedly into a triploid endosperm that stores food. Its development comes before the embryo's, to give the embryo assured nutrition.\n" +
        "- In the common **free-nuclear** type, the nucleus divides many times without walls; walls form later and the endosperm becomes **cellular**. Tender **coconut water** is free-nuclear endosperm; the white kernel around it is cellular endosperm.\n" +
        "- The **embryo** develops at the **micropylar end** of the embryo sac, where the zygote lies.\n" +
        "- **Dicot embryo:** **two cotyledons** on an embryonal axis. The axis part over the cotyledons, the **epicotyl**, carries the **plumule** (stem tip) at its end; the part under them, the **hypocotyl**, carries the **radicle** (root tip), capped by a root cap.\n" +
        "- **Grass (monocot) embryo:** **one cotyledon**, the **scutellum**, at one side of the embryonal axis.\n" +
        "- At its lower end the axis has the **radicle** and root cap inside a sheath, the **coleorrhiza**.\n" +
        "- Above the scutellum is the **epicotyl**, with the shoot apex and a few leaf primordia inside a hollow foliar sheath, the **coleoptile**.",
      table: {
        columns: ["Part of the grass embryo", "Where it is", "What it is"],
        rows: [
          {
            cells: ["Scutellum", "To one side of the axis", "The single cotyledon"],
            noteAmber: "Board 2025 asked for an L.S. of a grass embryo labelling the scutellum, coleoptile and radicle.",
          },
          { cells: ["Coleoptile", "Upper end", "Hollow sheath over the shoot apex"] },
          { cells: ["Radicle", "Lower end", "Root tip with its root cap"] },
          { cells: ["Coleorrhiza", "Lower end", "Sheath around the radicle"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student draws a maize embryo and writes coleorrhiza over the shoot end and coleoptile over the root end. Correct the two labels.",
        steps: [
          "The coleoptile is the hollow foliar sheath over the shoot apex at the upper end.",
          "The coleorrhiza is the sheath over the radicle and root cap at the lower end.",
        ],
        answer: "Coleoptile covers the shoot end; coleorrhiza covers the root end",
      },
      practiceSet: [
        { prompt: "What is the coconut water of a tender coconut?", answer: "Free-nuclear endosperm" },
        { prompt: "Name the part of a dicot embryo that ends in the plumule.", answer: "The epicotyl" },
        { prompt: "At which end of the embryo sac does the embryo develop?", answer: "The micropylar end" },
      ],
      pyqExampleId: "b0220ded-e197-4443-acd7-10d093058417",
      traps: [
        {
          title: "Coleoptile and coleorrhiza swapped",
          body: "Rhiza means root, so the coleorrhiza is the sheath round the radicle. The coleoptile is the other sheath, round the shoot apex at the upper end.",
        },
        {
          title: "The diagram carries the marks",
          body: "The 2025 question was marked on a drawn L.S. with the three named labels. A written list of parts without a figure loses most of it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbsr-seed-dormancy",
      name: "The seed: perisperm, albuminous seeds and dormancy",
      intuition:
        "A seed is a baby plant packed for a long wait. It is dried out, wrapped in a tough coat and given a food store, and it switches itself almost off. In that sleeping state it can wait through bad seasons, sometimes for centuries, until water, air and warmth wake it.",
      definition:
        "- The **seed** is the final product of sexual reproduction: a fertilised ovule, formed inside the fruit, with **seed coat(s), cotyledon(s) and an embryo axis**.\n" +
        "- If the growing embryo eats up all the endosperm, the seed is **non-albuminous** (pea, groundnut). If some endosperm is left over, the seed is **albuminous** (wheat, maize, barley, castor).\n" +
        "- **Perisperm:** usually the nucellus is used up, but in a few seeds such as **black pepper and beet** some of it remains. That leftover nucellus is called the perisperm.\n" +
        "- The **integuments** harden into the seed coat; the **micropyle** stays as a small pore for oxygen and water during germination.\n" +
        "- As the seed matures it dries to **10 to 15 percent moisture by mass**, and the embryo's metabolism slows down.\n" +
        "- **Dormancy:** the embryo may enter this **state of inactivity**. Given moisture, oxygen and a suitable temperature, the seed germinates.\n" +
        "- Some seeds stay viable for very long: a **Lupinus arcticus** seed from the Arctic tundra germinated after about **10,000 years**, and a **2000 year old** date palm seed (Phoenix dactylifera) was found near the Dead Sea.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          {
            cells: ["Perisperm", "Persistent nucellus in the seed", "Black pepper, beet"],
            noteAmber: "Board 2024 asked the name of the persistent nucellus.",
          },
          { cells: ["Albuminous seed", "Keeps part of the endosperm", "Wheat, maize, castor"] },
          { cells: ["Non-albuminous seed", "Endosperm fully used up", "Pea, groundnut"] },
          {
            cells: ["Dormancy", "Inactive state of the embryo in the seed", "Mature dry seeds"],
            noteAmber: "Board 2023 and Board 2026 both asked this as an MCQ.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A groundnut seed has no endosperm left, while a castor seed still has some. Classify each and say what used up the groundnut's endosperm.",
        steps: [
          "A seed with no residual endosperm is non-albuminous; one that keeps some is albuminous.",
          "The endosperm of groundnut was completely consumed by the developing embryo.",
        ],
        answer: "Groundnut is non-albuminous and castor albuminous; the embryo used up the groundnut's endosperm",
      },
      practiceSet: [
        { prompt: "What does the micropyle of a seed allow in during germination?", answer: "Oxygen and water" },
        { prompt: "What three conditions does a dormant seed need to germinate?", answer: "Adequate moisture, oxygen and a suitable temperature" },
        { prompt: "Name the plant whose seed germinated after about 10,000 years of dormancy.", answer: "Lupinus arcticus" },
      ],
      pyqExampleId: "40da860e-16ff-4e78-9d6f-6633cacaa8c7",
      traps: [
        {
          title: "Perisperm and pericarp confused",
          body: "Perisperm is leftover nucellus inside the seed. Pericarp is the wall of the fruit, made from the ovary wall.",
        },
        {
          title: "Apomixis or polyembryony for dormancy",
          body: "These options appear beside dormancy in MCQs. Apomixis is seed without fertilisation, polyembryony is many embryos; the inactive state is dormancy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbsr-true-false-fruit",
      name: "Fruit from the ovary: true, false and parthenocarpic fruits",
      intuition:
        "After fertilisation the ovule becomes the seed and the ovary around it becomes the fruit. In most fruits nothing else joins in. In a few, like the apple, the flower's thalamus swells too and becomes the part you eat, so the fruit is not made from the ovary alone.",
      definition:
        "- As ovules mature into seeds, the **ovary develops into the fruit**. The ovary wall becomes the fruit wall, the **pericarp**.\n" +
        "- Fruits may be **fleshy** (guava, orange, mango) or **dry** (groundnut, mustard).\n" +
        "- **True fruits:** most fruits, which develop only from the ovary.\n" +
        "- **False fruits:** in **apple, strawberry and cashew**, the **thalamus** also contributes to the fruit.\n" +
        "- **Parthenocarpic fruits** develop without fertilisation, as in **banana**. Parthenocarpy can be induced with growth hormones, and such fruits are seedless.",
      table: {
        columns: ["Kind", "Develops from", "Example"],
        rows: [
          {
            cells: ["True fruit", "Ovary only", "Mango, guava"],
            noteAmber: "Board 2025 asked which part of the flower forms the fruit: the ovary.",
          },
          {
            cells: ["False fruit", "Ovary plus thalamus", "Apple, strawberry, cashew"],
            noteAmber: "Board 2023 asked apple as an example of this kind (blank).",
          },
          { cells: ["Parthenocarpic fruit", "Ovary, without fertilisation", "Banana"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a strawberry, which flower part besides the ovary forms the fruit, and what is such a fruit called?",
        steps: [
          "In strawberry the thalamus also contributes to the fruit.",
          "A fruit with a part other than the ovary is a false fruit.",
        ],
        answer: "The thalamus; it is a false fruit",
      },
      practiceSet: [
        { prompt: "What does the ovary wall become in a fruit?", answer: "The pericarp" },
        { prompt: "Name a fruit that develops without fertilisation.", answer: "Banana" },
        { prompt: "What do the ovules become after fertilisation?", answer: "Seeds" },
      ],
      pyqExampleId: "123c572b-ce4e-4d5f-ba6c-4d5a428a28dd",
      traps: [
        {
          title: "Apple as a true fruit",
          body: "The fleshy part of an apple comes from the thalamus, so the apple is a false fruit, not a true one.",
        },
        {
          title: "Ovule for ovary",
          body: "The ovary becomes the fruit; the ovule becomes the seed. One letter apart, so read the question twice.",
        },
      ],
    },
  ],
};
