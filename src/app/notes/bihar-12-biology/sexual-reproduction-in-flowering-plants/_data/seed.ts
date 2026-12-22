import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SR_SEED_NOTE: SubtopicNote = {
  subtopicName: "Post-fertilisation: Structures and Events",
  title: "Post-fertilisation: Endosperm, Embryo, Seed and Fruit",
  oneLineDefinition:
    "How the endosperm develops from free-nuclear to cellular, the parts of the dicot and grass embryo, what each part of the ovule becomes in the seed, perisperm, and how the ovary wall becomes the pericarp of the fruit.",
  whyItMatters:
    "6 questions, four of them Section A MCQs, with the chapter's only 5-mark long answer. The grass cotyledon, the scutellum, was asked in 2024 and again in 2026. In 2025 the board asked the mesocarp of coconut and two differences between integument and testa; in 2026, which seed lacks perisperm, and a long answer comparing endosperm with perisperm and describing how endosperm develops.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsr-endodev",
      name: "Endosperm: free nuclei first, walls later",
      intuition:
        "The embryo cannot grow without food, so the plant builds the food store first. The primary endosperm cell splits its nucleus again and again without making walls, so the tissue is for a while a pool of free nuclei. Later walls form and the tissue turns solid. A tender coconut shows both stages at once: the water is the free-nuclear stage and the white kernel around it is the cellular stage.",
      definition:
        "- **Endosperm development comes before embryo development**, so the embryo has assured food.\n" +
        "- The **primary endosperm cell (PEC)** divides repeatedly to form **triploid** endosperm tissue, whose cells store **reserve food** for the developing embryo.\n" +
        "- In the **most common type**, the PEN undergoes successive **nuclear divisions** without walls, giving **free nuclei**: the **free-nuclear endosperm**. Later **cell walls form** and the endosperm becomes **cellular**. The number of free nuclei before walls form varies greatly.\n" +
        "- **Coconut**: the water of a tender coconut is free-nuclear endosperm (thousands of nuclei); the surrounding white kernel is cellular endosperm.\n" +
        "- The endosperm may be **fully used up** by the embryo before the seed matures (pea, groundnut, beans), or it may **persist** in the mature seed (castor, coconut) and be used during germination.",
      table: {
        columns: ["Stage or fate", "What happens", "Example"],
        rows: [
          { cells: ["Free-nuclear stage", "The PEN divides again and again with no walls between the nuclei", "Water of a tender coconut"] },
          { cells: ["Cellular stage", "Cell walls form around the free nuclei", "White kernel of coconut"] },
          { cells: ["Used up before seed maturity", "The embryo absorbs all of it", "Pea, groundnut, beans"] },
          { cells: ["Persists in the mature seed", "Stays as food for germination", "Castor, coconut"] },
        ],
      },
      selfCheckExample: {
        prompt: "In most seeds the zygote waits until some endosperm has formed before it divides. Why is this useful to the embryo?",
        steps: [
          "The endosperm cells are filled with reserve food.",
          "If the endosperm forms first, the young embryo has assured nutrition from the start of its growth.",
        ],
        answer: "It gives the developing embryo an assured supply of food",
      },
      practiceSet: [
        { prompt: "What is the ploidy of endosperm tissue?", answer: "Triploid (3n)" },
        { prompt: "Name two seeds in which the endosperm is used up before the seed matures.", answer: "Pea and groundnut (beans too)" },
        { prompt: "What is the stage of endosperm in which nuclei divide but no walls form?", answer: "The free-nuclear endosperm" },
      ],
      pyqExampleId: "a80792d2-bde3-4ff3-a77f-49cebeed7766",
      traps: [
        {
          title: "\"The embryo forms first and the endosperm later\"",
          body: "Endosperm development precedes embryo development. That order is what gives the embryo assured food.",
        },
        {
          title: "Coconut water as cellular endosperm",
          body: "Coconut water is the free-nuclear endosperm. The white kernel is the cellular endosperm.",
        },
        {
          title: "A 5-mark answer with only one half",
          body: "\"Compare endosperm and perisperm and describe the development of endosperm\" has two parts. Give the comparison as a table (origin, ploidy, examples) AND the development in steps, from the PEC through the free-nuclear stage to the cellular stage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-grassembryo",
      name: "The embryo: dicot axis and the grass scutellum",
      intuition:
        "Every embryo is a tiny plant folded up: a shoot tip, a root tip, and one or two seed leaves (cotyledons). A bean embryo has two cotyledons on either side. A grass embryo, as in maize or wheat, has only one, a large shield-shaped cotyledon called the scutellum, set to one side. Its shoot and root tips also come wrapped in sheaths of their own.",
      definition:
        "- The embryo develops at the **micropylar end** of the embryo sac, where the zygote lies.\n" +
        "- Stages: **zygote, proembryo, globular, heart-shaped, mature embryo**. These early stages are alike in monocots and dicots.\n" +
        "- A **dicot embryo** has an **embryonal axis** and **two cotyledons**. Above the cotyledons is the **epicotyl**, ending in the **plumule** (stem tip); below is the **hypocotyl**, ending in the **radicle** (root tip), which has a **root cap**.\n" +
        "- A **monocot embryo** has **one cotyledon**. In the **grass family** it is called the **scutellum** and lies to **one side (lateral)** of the embryonal axis.\n" +
        "- In a grass embryo the radicle and root cap are enclosed in a sheath, the **coleorhiza**; the epicotyl's shoot apex and a few leaf primordia are enclosed in a hollow foliar sheath, the **coleoptile**.",
      table: {
        columns: ["Part", "Dicot embryo", "Grass embryo"],
        rows: [
          { cells: ["Cotyledons", "Two", "One, the scutellum, lateral to the axis"] },
          { cells: ["Shoot end", "Epicotyl ending in the plumule", "Shoot apex and leaf primordia inside the coleoptile"] },
          { cells: ["Root end", "Hypocotyl ending in the radicle with a root cap", "Radicle and root cap inside the coleorhiza"] },
        ],
      },
      selfCheckExample: {
        prompt: "A soaked maize grain is split open. Name the sheath covering the radicle of its embryo and the sheath covering its shoot apex.",
        steps: [
          "In a grass embryo the radicle and root cap lie inside the coleorhiza.",
          "The shoot apex and leaf primordia lie inside the hollow coleoptile.",
        ],
        answer: "Radicle in the coleorhiza; shoot apex in the coleoptile",
      },
      practiceSet: [
        { prompt: "Arrange in order: heart-shaped, proembryo, mature embryo, globular.", answer: "Proembryo, globular, heart-shaped, mature embryo" },
        { prompt: "At which end of the embryo sac does the embryo develop?", answer: "At the micropylar end" },
        { prompt: "What is the part of the embryonal axis below the cotyledons called, and what does it end in?", answer: "The hypocotyl; it ends in the radicle" },
      ],
      pyqExampleId: "e890dc10-a71c-4910-aba4-1704d87e9ebd",
      traps: [
        {
          title: "Scutellum taken for endosperm or seed coat",
          body: "The scutellum is the single cotyledon of a grass embryo. It is part of the embryo, not the food tissue around it and not the seed coat.",
        },
        {
          title: "Plumule and radicle swapped",
          body: "The plumule is the shoot tip at the end of the epicotyl; the radicle is the root tip at the end of the hypocotyl.",
        },
        {
          title: "Coleoptile over the root",
          body: "The coleoptile covers the shoot apex; the coleorhiza covers the radicle. Remember: rhiza means root.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-ovuletoseed",
      name: "From ovule to seed: seed coat, albuminous seeds and perisperm",
      intuition:
        "A seed is an ovule that has been fertilised and has grown up. Almost every part of the ovule has a matching part in the seed: the integuments harden into the seed coat, the micropyle stays as a tiny pore, the egg's zygote becomes the embryo, and the central cell's endosperm becomes the food store. The nucellus is usually eaten up, but in a few seeds a bit of it lasts. That leftover is the perisperm.",
      definition:
        "- The **seed** is the final product of sexual reproduction, often called a **fertilised ovule**. It has **seed coat(s)**, **cotyledon(s)** and an **embryo axis**.\n" +
        "- The **integuments** harden into the tough **seed coat**. The outer layer of the seed coat is the **testa** and the inner layer the **tegmen**. The **micropyle** stays as a small pore that lets **oxygen and water** in at germination.\n" +
        "- **Non-albuminous** (ex-albuminous) seeds keep no endosperm: **pea, groundnut**. **Albuminous** seeds keep part of it: **wheat, maize, barley, castor**.\n" +
        "- In a few seeds, such as **black pepper and beet**, part of the **nucellus persists**: this **residual, persistent nucellus** is the **perisperm**. It is **diploid**, unlike the triploid endosperm.\n" +
        "- A mature seed dries to **10 to 15 per cent moisture** by mass; the embryo may enter **dormancy** or germinate if moisture, oxygen and a suitable temperature are present.\n" +
        "- Viability varies: the oldest record is a lupine, *Lupinus arcticus*, from the Arctic Tundra, which germinated after about **10,000 years**; a **2000-year-old** date palm seed (*Phoenix dactylifera*) was found near the Dead Sea.",
      table: {
        columns: ["Part of the ovule (before fertilisation)", "Part of the seed (after fertilisation)"],
        rows: [
          { cells: ["Integuments (thin, soft covers of the nucellus)", "Seed coat (tough): outer testa and inner tegmen"] },
          { cells: ["Micropyle", "A small pore in the seed coat, for water and oxygen"] },
          { cells: ["Egg cell", "Zygote, then the embryo"] },
          { cells: ["Central cell", "Primary endosperm cell, then the endosperm (3n)"] },
          { cells: ["Nucellus", "Usually used up; persists as perisperm (2n) in black pepper and beet"] },
        ],
      },
      selfCheckExample: {
        prompt: "Castor and groundnut are both oily seeds. Which one is albuminous, and what does that word mean?",
        steps: [
          "An albuminous seed keeps part of its endosperm in the mature seed.",
          "Castor keeps its endosperm; groundnut uses it all up during embryo development.",
        ],
        answer: "Castor is albuminous: it keeps part of its endosperm; groundnut is non-albuminous",
      },
      practiceSet: [
        { prompt: "What is the moisture content of a mature seed, by mass?", answer: "10 to 15 per cent" },
        { prompt: "What is the inner layer of the seed coat called?", answer: "The tegmen" },
        { prompt: "What does the micropyle do in a seed?", answer: "It lets oxygen and water enter the seed during germination" },
        { prompt: "Name the oldest viable seed on record and its estimated age.", answer: "Lupinus arcticus, about 10,000 years" },
      ],
      pyqExampleId: "82cffa27-dd51-4804-87b5-ca37b72eb8cf",
      traps: [
        {
          title: "Perisperm in wheat",
          body: "Wheat is albuminous because it keeps endosperm, but it has no perisperm. Perisperm is found in a few seeds such as black pepper and beet.",
        },
        {
          title: "Perisperm and pericarp confused",
          body: "Perisperm is leftover nucellus inside the seed. Pericarp is the fruit wall, formed from the ovary wall.",
        },
        {
          title: "A difference that covers one side only",
          body: "In \"differences between integument and testa\", every point must say something about both: when it exists (before or after fertilisation), what it covers (nucellus or seed) and its texture (thin and soft or tough).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-pericarp",
      name: "The fruit: pericarp, true, false and parthenocarpic fruits",
      intuition:
        "While the ovules turn into seeds, the ovary around them turns into the fruit, and the ovary wall becomes the fruit wall, the pericarp. In a stone fruit (a drupe) the pericarp has three layers, and the middle one decides what the fruit feels like: juicy in mango, a mat of fibres in coconut, which is where coir comes from.",
      definition:
        "- The ovules become seeds and the **ovary becomes the fruit** at the same time. The ovary wall becomes the fruit wall, the **pericarp**.\n" +
        "- Fruits may be **fleshy** (guava, orange, mango) or **dry** (groundnut, mustard).\n" +
        "- In a **drupe** such as mango or coconut, the pericarp has three layers: the outer **epicarp**, the middle **mesocarp** and the inner hard **endocarp**. The mesocarp is **fleshy** and eaten in **mango** but **fibrous** in **coconut**.\n" +
        "- Fruits that develop only from the ovary are **true fruits**. In **apple, strawberry and cashew** the **thalamus** also forms part of the fruit: these are **false fruits**.\n" +
        "- **Parthenocarpic** fruits develop **without fertilisation** and are seedless, as in **banana**. Parthenocarpy can be induced with **growth hormones**.",
      table: {
        columns: ["Term", "What it means", "Example from the book"],
        rows: [
          { cells: ["Pericarp", "The fruit wall, from the ovary wall", "Every fruit"] },
          { cells: ["Drupe", "A one-seeded stone fruit with epicarp, mesocarp and a hard endocarp", "Mango, coconut"] },
          { cells: ["True fruit", "Formed from the ovary alone", "Mango, coconut"] },
          { cells: ["False fruit", "The thalamus also forms part of the fruit", "Apple, strawberry, cashew"] },
          { cells: ["Parthenocarpic fruit", "Formed without fertilisation, so seedless", "Banana"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is an apple called a false fruit while a mango is a true fruit?",
        steps: [
          "In apple, the thalamus, and not the ovary alone, grows into part of the fruit.",
          "Mango develops from the ovary only.",
        ],
        answer: "Apple includes the thalamus in its fruit (false fruit); mango forms from the ovary alone (true fruit)",
      },
      practiceSet: [
        { prompt: "What part of the flower forms the pericarp?", answer: "The wall of the ovary" },
        { prompt: "Name a parthenocarpic fruit, and say how parthenocarpy can be induced.", answer: "Banana; by applying growth hormones" },
        { prompt: "Name two dry fruits mentioned in the NCERT book.", answer: "Groundnut and mustard" },
      ],
      pyqExampleId: "8478534d-4127-4cd2-b60b-a8b6f27e7ee7",
      traps: [
        {
          title: "Coir from the epicarp",
          body: "The coconut's thin outer skin is the epicarp. The thick fibrous husk (coir) is the mesocarp, and the hard shell is the endocarp.",
        },
        {
          title: "Parthenocarpy called apomixis",
          body: "Parthenocarpy is a fruit without fertilisation and has no seeds. Apomixis gives seeds without fertilisation.",
        },
      ],
    },
  ],
};
