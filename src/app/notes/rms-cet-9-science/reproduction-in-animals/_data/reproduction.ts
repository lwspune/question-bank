import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_RA_REPRODUCTION_NOTE: SubtopicNote = {
  subtopicName: "Reproduction in Animals",
  title: "Reproduction in Animals",
  oneLineDefinition:
    "In sexual reproduction a male gamete (sperm) and a female gamete (egg) fuse to form a one-celled zygote that grows into a new animal; asexual reproduction, such as budding or cloning, needs only one parent.",
  whyItMatters:
    "All seven questions of the chapter are on this page: five on sexual reproduction (the sperm, where eggs form, where fertilisation happens, internal fertilisation, the zygote's nucleus), and two on modes of reproduction (egg-laying animals and cloning).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9rare-sexual",
      name: "Gametes, fertilisation and the zygote",
      intuition:
        "A sperm is one tiny cell with a tail to swim; an egg is one much bigger cell. When the two meet, their nuclei join into one, and that single cell, the zygote, divides again and again to become an embryo and then a baby.",
      definition:
        "- **Male gamete: sperm**, made in the **testes**; a **single cell** with a head, middle piece and tail.\n" +
        "- **Female gamete: egg (ovum)**, made in the **ovaries**.\n" +
        "- **Fertilisation**: sperm and egg fuse; in humans this happens in the **fallopian tube (oviduct)**.\n" +
        "- The **zygote** is one cell with **one nucleus** (the two nuclei fuse). It grows into an **embryo**, which settles in the uterus; a fully formed one is a **foetus**.\n" +
        "- **Internal fertilisation**: inside the female's body (humans, cows, hens). **External**: outside, in water (frogs, fish).",
      table: {
        columns: ["Part", "Job"],
        rows: [
          { cells: ["Testes", "Make sperm"] },
          { cells: ["Ovary", "Makes eggs"] },
          { cells: ["Fallopian tube (oviduct)", "Where fertilisation happens"] },
          { cells: ["Uterus", "Where the embryo grows"] },
        ],
      },
      selfCheckExample: {
        prompt: "Does a frog have internal or external fertilisation?",
        steps: ["Frogs lay eggs in water and the sperm meet them there."],
        answer: "External",
      },
      practiceSet: [
        { prompt: "Where in a woman's body does the embryo grow?", answer: "In the uterus" },
        { prompt: "How many cells does a zygote have?", answer: "One" },
        { prompt: "What is the stage of the embryo called once all its body parts can be seen?", answer: "Foetus" },
        { prompt: "Name an animal with internal fertilisation.", answer: "A hen, a cow or a human" },
      ],
      pyqExampleId: "40803430-9e58-43b3-8237-a28fce358853",
      traps: [
        {
          title: "Where it grows and where it starts",
          body: "The uterus is where the embryo GROWS. Keep growing and meeting apart when you read the options.",
        },
        {
          title: "Judging cells by size",
          body: "A hen's egg yolk is a single cell, though it is huge. Size does not tell you how many cells something has.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9rare-modes",
      name: "Egg-laying, live birth and asexual reproduction",
      intuition:
        "A hen lays an egg and the chick grows inside it, outside the mother. A cow carries her calf inside her body until it is born. Some animals skip partners altogether: a hydra grows a bud that breaks off as a new hydra.",
      definition:
        "- **Oviparous**: lay eggs (hen, frog, lizard, butterfly).\n" +
        "- **Viviparous**: give birth to young ones (human, cow, dog).\n" +
        "- **Asexual reproduction**: one parent, no gametes. **Budding** (hydra), **binary fission** (amoeba splits into two), **cloning** (an exact copy, like Dolly the sheep, 1996).\n" +
        "- **Metamorphosis**: a big change in form while growing up (tadpole to frog, caterpillar to butterfly).",
      table: {
        columns: ["Word", "Meaning", "Example"],
        rows: [
          { cells: ["Oviparous", "Lays eggs", "Hen"] },
          { cells: ["Viviparous", "Gives birth to young", "Cow"] },
          { cells: ["Budding", "New animal grows from a bud", "Hydra"] },
          { cells: ["Binary fission", "One cell splits into two", "Amoeba"] },
          { cells: ["Cloning", "An exact copy from one parent", "Dolly the sheep"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is a dog oviparous or viviparous?",
        steps: ["A dog gives birth to puppies."],
        answer: "Viviparous",
      },
      practiceSet: [
        { prompt: "How does an amoeba reproduce?", answer: "By binary fission" },
        { prompt: "Name the first cloned mammal.", answer: "Dolly the sheep" },
        { prompt: "Is a lizard oviparous or viviparous?", answer: "Oviparous" },
        { prompt: "What is the change of a caterpillar into a butterfly called?", answer: "Metamorphosis" },
      ],
      pyqExampleId: "eb376ea4-d08a-457b-a280-74d100ca59d9",
      traps: [
        {
          title: "Ovi and vivi",
          body: "OVI is Latin for egg (oval); VIVI is for alive. Egg-layers are ovi-, live-bearers vivi-.",
        },
        {
          title: "Test-tube babies are clones",
          body: "A test-tube (IVF) baby comes from a sperm and an egg joined in a dish, so it is still sexual reproduction, not cloning.",
        },
      ],
    },
  ],
};
