import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_SR_SEED_NOTE: SubtopicNote = {
  subtopicName: "Post-fertilisation: Structures and Events",
  title: "Post-fertilisation: Endosperm, Embryo, Seed and Fruit",
  oneLineDefinition:
    "Free-nuclear and cellular endosperm and why it forms before the embryo, the stages of embryo development and the parts of dicot and monocot embryos, albuminous and non-albuminous seeds, perisperm, seed dormancy and viability, and true, false and parthenocarpic fruits.",
  whyItMatters:
    "37 questions, and thirty of them come from board papers, in every year from 2023 to 2026. The board asks which seeds keep their endosperm and which do not, what perisperm is and where it is found, which part of the ovule becomes the seed coat, the order of embryo stages, the parts of dicot and monocot embryos from labelled figures, the L.S. of a maize grain, why endosperm develops before the embryo, and why the apple is a false fruit. Several are \"select the true statements\" MCQs: test each statement against one fact.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbsr-endosperm",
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
            pyqExampleId: "2c9b2884-64ae-415d-9dc8-4840f014cdd1",
            noteAmber: "Board 2024 asked you to justify why endosperm development precedes embryo development.",
          },
          { cells: ["Cellular", "Walls form around the nuclei", "The white kernel"] },
          {
            cells: ["Dormant zygote", "The zygote waits until enough endosperm forms", "Not a stage of endosperm: an adaptation for assured nutrition"],
            pyqExampleId: "95b39cbc-21cd-4288-a362-a798b72676ed",
            noteAmber: "The NCERT exercise asks why the zygote is dormant for some time in a fertilised ovule.",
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
        { prompt: "Why do most zygotes divide only after some endosperm has formed?", answer: "It is an adaptation to provide assured nutrition to the developing embryo" },
      ],
      pyqExampleId: "71655bad-d264-42db-9f40-cd5b020c3405",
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
      slug: "cbbsr-embryo",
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
            pyqExampleId: "f4a5e9b0-70d8-4998-8e31-0ce67fbcbc18",
            noteAmber: "The NCERT exercise asks you to differentiate hypocotyl and epicotyl.",
          },
          {
            cells: ["Hypocotyl and radicle", "Dicot", "Axis below the cotyledons; ends in the root tip with a root cap"],
            pyqExampleId: "80aa8c8d-adb4-4264-8706-822c767b1362",
            noteAmber: "Board 2025 MCQ: pick the true statements about a dicot embryo (two cotyledons, not a scutellum).",
          },
          {
            cells: ["Scutellum", "Grass (monocot)", "The single cotyledon, on one side of the axis"],
            pyqExampleId: "4c2bb605-7168-41e7-8890-27b1a4e240a2",
            noteAmber: "Board 2025 MCQ: pick the true statements about a monocot embryo; the scutellum is lateral, not central.",
          },
          {
            cells: ["Coleoptile", "Grass (monocot)", "Hollow foliar sheath over the shoot apex and leaf primordia"],
            pyqExampleId: "5e3fb767-7b17-490d-adc5-603999519547",
            noteAmber: "The NCERT exercise asks you to differentiate coleoptile and coleorhiza.",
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
      pyqExampleId: "1f51eff1-0688-42b2-835c-dbd6cbd13dc8",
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
      slug: "cbbsr-seed",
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
            pyqExampleId: "0ff7369e-a5eb-4072-8ea0-2a029ffbfe7d",
            noteAmber: "Board 2025 MCQ: the endosperm is completely consumed in pea and groundnut.",
          },
          {
            cells: ["Albuminous seed", "Part of the endosperm remains", "Wheat, maize, barley, castor"],
            pyqExampleId: "f0367715-f71d-4945-957c-e33d7ab26ecc",
            noteAmber: "Board 2023 assertion-reason: castor is albuminous, so a Reason grouping castor with pea and beans is false.",
          },
          {
            cells: ["Perisperm", "Residual, persistent nucellus (2n)", "Black pepper, beet"],
            pyqExampleId: "a82ff57f-e7b5-4592-9828-e5f02c711754",
            noteAmber: "Board 2025 assertion-reason: perisperm is diploid because it is the remains of the nucellus.",
          },
          {
            cells: ["Seed coat (testa)", "The hardened integuments", "Every seed"],
            pyqExampleId: "8fe3e13d-214a-4f8c-b27e-87a4394b8034",
            noteAmber: "Board 2026 MCQ: the integuments harden to form the seed coat.",
          },
          { cells: ["Pore in the seed coat", "The micropyle, letting in oxygen and water for germination", "Every seed"] },
          {
            cells: ["Oldest viable seeds", "Germinated after very long dormancy", "Lupinus arcticus; Phoenix dactylifera"],
            pyqExampleId: "bd0ab5b9-b892-4aab-a4db-6e341eb95fc0",
            noteAmber: "Board 2023 MCQ asked which of four seeds stayed alive longest; the date palm was the only one on the list.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A seed of beet has a diploid storage tissue that is not endosperm. Name it and give its origin.",
        steps: [
          "Endosperm is triploid, so a diploid storage tissue must come from a parent tissue.",
          "In beet and black pepper the nucellus persists in the seed: that residual nucellus is the perisperm.",
        ],
        answer: "The perisperm, the residual persistent nucellus",
      },
      practiceSet: [
        { prompt: "Give two examples each of albuminous and non-albuminous seeds.", answer: "Albuminous: wheat, castor (also maize, barley); non-albuminous: pea, groundnut" },
        { prompt: "What is the role of the micropyle in a mature seed?", answer: "It remains as a small pore that lets oxygen and water into the seed during germination" },
        { prompt: "How does a farmer benefit from seed dormancy?", answer: "Dormant, dry seeds can be stored, used as food through the year and sown in the next season" },
        { prompt: "Differentiate between integument and testa.", answer: "The integument is the protective envelope of the ovule; the testa is the seed coat formed when the integument hardens after fertilisation" },
      ],
      pyqExampleId: "9a7573fe-103c-4b87-952f-abe13c148318",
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
      slug: "cbbsr-fruit",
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
            pyqExampleId: "7512475d-63ae-4878-bc30-8ea1ede3276a",
            noteAmber: "The NCERT exercise asks why the apple is a false fruit and which parts of the flower form it.",
          },
          {
            cells: ["Parthenocarpic fruit", "The ovary, without fertilisation", "Banana; seedless"],
            pyqExampleId: "2d4b8d65-108f-41e9-9bd3-796d32772580",
            noteAmber: "The NCERT exercise asks which fruits you would choose to induce parthenocarpy, and why.",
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
      pyqExampleId: "719ded4a-98e9-47fb-9705-edcc20428c86",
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
  ],
};
