import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_SR_SEED_NOTE: SubtopicNote = {
  subtopicName: "Post-fertilisation: Structures and Events",
  title: "Post-fertilisation: Endosperm, Embryo, Seed and Fruit",
  oneLineDefinition:
    "Free-nuclear and cellular endosperm and why it forms before the embryo, the stages of embryo development and the parts of dicot and monocot embryos, albuminous and non-albuminous seeds, perisperm, seed dormancy and viability, and true, false and parthenocarpic fruits.",
  whyItMatters:
    "26 UP Board questions, thirteen of them in 2023. Fruits are asked the most: true and false fruits, parthenocarpic fruits, and differences between drupe, schizocarp, legume and lomentum. The board also asks the development of the endosperm, the structure of a seed, a dicot embryo, and pairs such as perisperm and pericarp or integument and testa.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbsr-endosperm",
      name: "Endosperm: free-nuclear first, cellular later",
      intuition:
        "The embryo cannot grow without food, so the plant builds the larder first. The primary endosperm cell starts dividing straight after fertilisation, while the zygote waits. The tender coconut shows both stages at once: the watery part is endosperm still without walls, and the white kernel around it is endosperm that has formed cells.",
      definition:
        "- **Endosperm development precedes embryo development.** The primary endosperm cell divides repeatedly and forms a **triploid endosperm tissue**, whose cells are filled with reserve food used to nourish the developing embryo.\n" +
        "- In the most common type, the PEN undergoes successive nuclear divisions to give **free nuclei**: this is **free-nuclear endosperm**. Cell wall formation follows and the endosperm becomes **cellular**. The number of free nuclei before cellularisation varies greatly.\n" +
        "- **Coconut water** from a tender coconut is free-nuclear endosperm (thousands of nuclei); the surrounding **white kernel** is cellular endosperm.\n" +
        "- Most zygotes divide **only after a certain amount of endosperm is formed**. This is an adaptation to provide **assured nutrition** to the developing embryo; it is why the zygote stays dormant for some time.",
      table: {
        columns: ["Stage of endosperm", "What it looks like", "Coconut example"],
        rows: [
          {
            cells: ["Free-nuclear", "Many free nuclei with no walls between them", "Coconut water"],
          },
          { cells: ["Cellular", "Walls form around the nuclei", "The white kernel"] },
          {
            cells: ["Dormant zygote", "The zygote waits until enough endosperm forms", "Not a stage of endosperm: an adaptation for assured nutrition"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A tender coconut is cut open. Name the kind of endosperm in its liquid and in its white kernel.",
        steps: [
          "The liquid has thousands of nuclei with no walls between them: free-nuclear endosperm.",
          "The white kernel around it has formed walls: cellular endosperm.",
        ],
        answer: "The liquid is free-nuclear endosperm; the white kernel is cellular endosperm",
      },
      practiceSet: [
        { prompt: "What is the ploidy of the endosperm tissue, and what fills its cells?", answer: "Triploid; reserve food materials" },
        { prompt: "What is free-nuclear endosperm?", answer: "Endosperm in which the primary endosperm nucleus has divided many times without cell walls forming" },
        { prompt: "How does a tender coconut show both kinds of endosperm?", answer: "Its water is free-nuclear endosperm; the white kernel around it is cellular endosperm" },
      ],
      pyqExampleId: "836a8ae8-b686-4501-abb6-621ebbc9717b",
      traps: [
        {
          title: "\"The embryo develops first and the endosperm feeds it later\"",
          body: "Endosperm development comes first. Most zygotes wait until some endosperm has formed.",
        },
        {
          title: "Coconut water is not cellular endosperm",
          body: "Coconut water is free-nuclear endosperm; the white kernel is the cellular endosperm.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbsr-embryo",
      name: "The embryo: stages, dicot embryo and monocot embryo",
      intuition:
        "The zygote sits at the micropylar end and grows through a fixed order: proembryo, globular, heart-shaped, mature. A dicot embryo is an axis with two seed leaves; above them is the epicotyl ending in the plumule, below them the hypocotyl ending in the radicle. A grass embryo has one seed leaf on its side, the scutellum, and two sheaths: one over the shoot, one over the root.",
      definition:
        "- The embryo develops at the **micropylar end** of the embryo sac, where the zygote is. The early stages are similar in monocots and dicots: **zygote, proembryo, globular, heart-shaped, mature embryo**.\n" +
        "- A typical **dicot embryo** has an **embryonal axis and two cotyledons**. The part of the axis **above** the cotyledons is the **epicotyl**, ending in the **plumule** (stem tip). The cylindrical part **below** is the **hypocotyl**, ending in the **radicle** (root tip), which is covered by a **root cap**.\n" +
        "- A **monocot embryo** has **one cotyledon**. In the grass family it is the **scutellum**, situated towards **one side (lateral)** of the embryonal axis.\n" +
        "- At its lower end the axis has the radicle and root cap enclosed in an undifferentiated sheath, the **coleorhiza**.\n" +
        "- Above the attachment of the scutellum is the **epicotyl**, with the shoot apex and a few leaf primordia enclosed in a hollow foliar structure, the **coleoptile**.",
      table: {
        columns: ["Part", "Found in", "Where and what"],
        rows: [
          {
            cells: ["Epicotyl and plumule", "Dicot and monocot", "Axis above the cotyledon(s); ends in the shoot tip"],
          },
          {
            cells: ["Hypocotyl and radicle", "Dicot", "Axis below the cotyledons; ends in the root tip with a root cap"],
          },
          {
            cells: ["Scutellum", "Grass (monocot)", "The single cotyledon, on one side of the axis"],
          },
          {
            cells: ["Coleoptile", "Grass (monocot)", "Hollow foliar sheath over the shoot apex and leaf primordia"],
          },
          { cells: ["Coleorhiza", "Grass (monocot)", "Undifferentiated sheath over the radicle and root cap"] },
        ],
      },
      selfCheckExample: {
        prompt: "Put these stages of embryo development in order: heart-shaped, zygote, mature embryo, globular, proembryo.",
        steps: [
          "The zygote first gives rise to the proembryo.",
          "The proembryo becomes globular, then heart-shaped, then the mature embryo.",
        ],
        answer: "Zygote, proembryo, globular, heart-shaped, mature embryo",
      },
      practiceSet: [
        { prompt: "At which end of the embryo sac does the embryo develop?", answer: "The micropylar end, where the zygote is" },
        { prompt: "Name the cotyledon of the grass family and its position.", answer: "The scutellum, situated towards one side (lateral) of the embryonal axis" },
        { prompt: "What does the coleorhiza enclose?", answer: "The radicle and root cap of a monocot embryo" },
        { prompt: "What does the epicotyl of a dicot embryo end in?", answer: "The plumule (stem tip)" },
      ],
      pyqExampleId: "77f0ecf3-749d-46d9-bb2b-43835f7437fa",
      traps: [
        {
          title: "Heart-shaped before globular",
          body: "The order is proembryo, globular, heart-shaped, mature. Swapping the middle two is the usual slip in statement MCQs.",
        },
        {
          title: "Scutellum in a dicot",
          body: "A dicot embryo has two cotyledons. The scutellum is the single cotyledon of the grass family.",
        },
        {
          title: "Coleoptile and coleorhiza swapped",
          body: "The coleoptile covers the shoot apex and leaf primordia; the coleorhiza (rhiza means root) covers the radicle and root cap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbsr-seed",
      name: "The seed: albuminous or not, perisperm, seed coat and dormancy",
      intuition:
        "A seed is a packed lunch with a baby inside. Ask two questions of any seed: did the embryo eat all the endosperm, or is some left? And is any of the old nucellus left over too? Then remember what becomes of each part of the ovule: the integuments harden into the coat, and the micropyle stays as a pore.",
      definition:
        "- The **seed** is the final product of sexual reproduction: a **fertilised ovule**, with seed coat(s), cotyledon(s) and an embryo axis. Cotyledons are often thick and swollen with food (legumes).\n" +
        "- **Non-albuminous (ex-albuminous)** seeds have no residual endosperm: it is completely consumed during embryo development (**pea, groundnut**, beans).\n" +
        "- **Albuminous** seeds keep a part of the endosperm (**wheat, maize, barley, castor**; also coconut).\n" +
        "- In some seeds, such as **black pepper and beet**, remnants of the **nucellus** persist: this residual, persistent nucellus is the **perisperm** (diploid).\n" +
        "- **Integuments harden into the seed coat.** The **micropyle** remains as a small pore that lets **oxygen and water** in during germination.\n" +
        "- As the seed matures its water content falls to **10 to 15 per cent** moisture by mass; metabolic activity of the embryo slows and the embryo may enter **dormancy**. With adequate moisture, oxygen and suitable temperature, it germinates.\n" +
        "- Viability varies. The oldest record is a lupine, **Lupinus arcticus**, from the Arctic Tundra, which germinated after about **10,000 years**; a **2000-year-old** viable seed of the date palm, **Phoenix dactylifera**, came from King Herod's palace near the Dead Sea.\n" +
        "- **Advantages of seeds**: pollination and fertilisation do not need water, so seed formation is dependable; better dispersal; food reserves nourish the seedling; the hard coat protects the embryo; as products of sexual reproduction they give new genetic combinations. Dehydration and dormancy let seeds be stored.",
      table: {
        columns: ["Term", "What it is", "Example"],
        rows: [
          {
            cells: ["Non-albuminous seed", "Endosperm fully consumed by the embryo", "Pea, groundnut"],
          },
          {
            cells: ["Albuminous seed", "Part of the endosperm remains", "Wheat, maize, barley, castor"],
          },
          {
            cells: ["Perisperm", "Residual, persistent diploid tissue of the ovule", "Black pepper, beet"],
          },
          {
            cells: ["Seed coat (testa)", "The hardened integuments", "Every seed"],
          },
          { cells: ["Pore in the seed coat", "The micropyle, letting in oxygen and water for germination", "Every seed"] },
          {
            cells: ["Oldest viable seeds", "Germinated after very long dormancy", "Lupinus arcticus; Phoenix dactylifera"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A dry seed is soaked in water before sowing. Through which pore in the seed coat do water and oxygen enter, and what was that pore in the ovule?",
        steps: [
          "The integuments harden into the seed coat but leave a small pore.",
          "That pore is the micropyle of the ovule, and it lets in oxygen and water for germination.",
        ],
        answer: "The micropyle, the opening left by the integuments of the ovule",
      },
      practiceSet: [
        { prompt: "Give two examples each of albuminous and non-albuminous seeds.", answer: "Albuminous: wheat, castor (also maize, barley); non-albuminous: pea, groundnut" },
        { prompt: "What is the role of the micropyle in a mature seed?", answer: "It remains as a small pore that lets oxygen and water into the seed during germination" },
        { prompt: "How does a farmer benefit from seed dormancy?", answer: "Dormant, dry seeds can be stored, used as food through the year and sown in the next season" },
        { prompt: "Differentiate between integument and testa.", answer: "The integument is the protective envelope of the ovule; the testa is the seed coat formed when the integument hardens after fertilisation" },
      ],
      pyqExampleId: "54101a34-34cd-4607-b918-a74a3f6b7094",
      traps: [
        {
          title: "Castor is albuminous",
          body: "Castor keeps its endosperm. Pea, groundnut and beans are the non-albuminous examples.",
        },
        {
          title: "Perisperm is nucellus, pericarp is ovary wall",
          body: "Perisperm is the leftover nucellus inside the seed; pericarp is the wall of the fruit, from the ovary wall.",
        },
        {
          title: "Perisperm in wheat",
          body: "Perisperm is found in black pepper and beet. Wheat keeps endosperm, not nucellus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbsr-fruit",
      name: "The fruit: true, false and parthenocarpic",
      intuition:
        "While the ovules turn into seeds, the ovary around them turns into the fruit. Usually only the ovary does this, and the fruit is true. In a few plants the thalamus joins in and becomes the fleshy part: those are false fruits. And a few plants make a fruit without any fertilisation at all.",
      definition:
        "- As ovules mature into seeds, the **ovary develops into a fruit**; both happen together. The wall of the ovary becomes the wall of the fruit, the **pericarp**.\n" +
        "- Fruits may be **fleshy** (guava, orange, mango) or **dry** (groundnut, mustard).\n" +
        "- In most plants other floral parts fall off. In a few, such as **apple, strawberry and cashew**, the **thalamus** also contributes to the fruit: these are **false fruits**. Fruits from the ovary alone are **true fruits**.\n" +
        "- **Parthenocarpic fruits** develop **without fertilisation**, as in **banana**. Parthenocarpy can be induced with **growth hormones**, and such fruits are **seedless**.",
      table: {
        columns: ["Kind of fruit", "Develops from", "Example"],
        rows: [
          { cells: ["True fruit", "The ovary alone", "Mango, guava, orange"] },
          {
            cells: ["False fruit", "The ovary and the thalamus", "Apple, strawberry, cashew"],
          },
          {
            cells: ["Parthenocarpic fruit", "The ovary, without fertilisation", "Banana; seedless"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A strawberry's fleshy part does not come from the ovary. What kind of fruit is it, and which part forms the flesh?",
        steps: [
          "When a part other than the ovary contributes to the fruit, it is a false fruit.",
          "In strawberry, as in apple and cashew, the thalamus contributes to the fruit.",
        ],
        answer: "A false fruit; the thalamus forms the fleshy part",
      },
      practiceSet: [
        { prompt: "What does the wall of the ovary develop into?", answer: "The pericarp, the wall of the fruit" },
        { prompt: "What are parthenocarpic fruits? Give an example.", answer: "Fruits that develop without fertilisation; banana" },
        { prompt: "Name two dry fruits from the NCERT text.", answer: "Groundnut and mustard" },
      ],
      pyqExampleId: "1827e76a-cc90-48fc-a815-09d4037506f2",
      traps: [
        {
          title: "Parthenocarpy is not apomixis",
          body: "Parthenocarpy gives a fruit without fertilisation, usually seedless. Apomixis gives a seed without fertilisation.",
        },
        {
          title: "Calling guava a false fruit",
          body: "Guava develops from the ovary alone: a true fruit. Apple, strawberry and cashew are the false fruits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbsr-fruitkinds",
      name: "Kinds of fruit: drupe, legume, lomentum and schizocarp",
      intuition:
        "Fruits are sorted by two questions: is the wall fleshy or dry, and does it open to let the seeds out? A mango keeps its seed inside a stony layer. A pea pod splits open along both edges. Some dry fruits break across into pieces, each piece carrying one seed.",
      definition:
        "- A **drupe** is a **fleshy, one-seeded** fruit that does not open. Its pericarp has three layers: a thin outer **epicarp** (the skin), a **mesocarp** (fleshy in mango, fibrous in coconut) and a hard, stony **endocarp** around the seed. Examples: **mango, coconut**.\n" +
        "- A **berry** is a fleshy fruit with many seeds and no stony layer, as in **tomato and guava**. Drupes and berries are the succulent (fleshy) fruits.\n" +
        "- A **legume** (pod) is a **dry** fruit from a single carpel that **splits open along both its edges** (sutures) to free the seeds. Examples: **pea, bean**.\n" +
        "- A **schizocarpic fruit** is a dry fruit that **breaks up into one-seeded pieces** (mericarps); the pieces themselves do not open. Example: **coriander**.\n" +
        "- A **lomentum** is a legume-like pod **constricted between the seeds**; it breaks **across** at the constrictions into one-seeded pieces, so it is a kind of schizocarpic fruit. Examples: **Mimosa, Desmodium**.",
      table: {
        columns: ["Fruit", "Wall", "How the seeds get out", "Example"],
        rows: [
          { cells: ["Drupe", "Fleshy, with a stony endocarp", "Does not open; one seed", "Mango, coconut"] },
          { cells: ["Berry", "Fleshy, no stony layer", "Does not open; many seeds", "Tomato, guava"] },
          { cells: ["Legume", "Dry", "Splits along both sutures", "Pea, bean"] },
          { cells: ["Lomentum", "Dry, constricted between seeds", "Breaks across into one-seeded pieces", "Mimosa, Desmodium"] },
          { cells: ["Schizocarpic fruit", "Dry", "Breaks into one-seeded mericarps that stay closed", "Coriander"] },
        ],
      },
      selfCheckExample: {
        prompt: "A dry pod of a bean splits along two lines and its seeds fall out. Another dry pod breaks across into single-seeded joints. Name the two fruits.",
        steps: [
          "A dry pod that splits along both its sutures is a legume.",
          "A pod constricted between the seeds that breaks across into one-seeded joints is a lomentum.",
        ],
        answer: "The first is a legume, the second a lomentum",
      },
      practiceSet: [
        { prompt: "Name the three layers of the pericarp of a drupe.", answer: "Epicarp, mesocarp and endocarp" },
        { prompt: "Which layer of a mango fruit is stony?", answer: "The endocarp" },
        { prompt: "Give one example of a berry.", answer: "Tomato or guava" },
      ],
      pyqExampleId: "e65f0f83-6a15-4f40-aed5-7470558aee28",
      traps: [
        {
          title: "A lomentum is a legume that breaks across",
          body: "Both come from one carpel, but a legume splits lengthwise along its sutures while a lomentum breaks across at the constrictions into one-seeded pieces.",
        },
        {
          title: "Schizocarp pieces do not open",
          body: "A schizocarpic fruit breaks into mericarps, and each mericarp keeps its seed inside. A legume opens to release its seeds.",
        },
      ],
    },
  ],
};
