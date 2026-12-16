import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RA_MODES_NOTE: SubtopicNote = {
  subtopicName: "Sexual and Asexual Reproduction",
  title: "Sexual and Asexual Reproduction",
  oneLineDefinition:
    "In sexual reproduction a sperm and an egg join to form a zygote, inside or outside the body; the young are born or hatch from eggs, some through metamorphosis; and some animals make young from a single parent.",
  whyItMatters:
    "All ten questions of the chapter are on this page: 4 EASY, 5 MODERATE and 1 HARD. Three are on the reproductive organs and where fertilisation happens, five on how the young develop (egg-laying and young-bearing animals, metamorphosis and the frog's life cycle), and two on reproduction from one parent (regeneration and cloning).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9ramo-fertilisation",
      name: "Reproductive organs and fertilisation",
      intuition:
        "Every animal that comes from two parents starts as one single cell. That cell forms when a sperm from the father joins an egg from the mother. Whether they meet inside the mother's body or outside in water depends on the animal.",
      definition:
        "- **Male organs:** a pair of **testes** (make **sperms**), **sperm ducts** and the **penis**.\n" +
        "- **Female organs:** a pair of **ovaries** (release **eggs**), **oviducts** and the **uterus**, where the baby grows.\n" +
        "- Sperms are tiny cells with a **tail** and can **swim**. A man makes millions of sperms; a woman releases about one egg a month. Releasing an egg is **ovulation**.\n" +
        "- **Fertilisation:** a sperm fuses with an egg to form a **zygote**. The zygote divides again and again to become an **embryo**; in humans the embryo grows into a **foetus** in the uterus.\n" +
        "- **Internal fertilisation** (inside the female's body): humans, cows, dogs, hens and parrots.\n" +
        "- **External fertilisation** (outside, usually in water): **frogs** and **fish**. They lay hundreds of eggs because many are lost.",
      table: {
        columns: ["Organ", "System", "Job"],
        rows: [
          { cells: ["Testis", "male", "makes sperms"] },
          { cells: ["Sperm duct", "male", "carries sperms"] },
          { cells: ["Ovary", "female", "releases eggs"] },
          { cells: ["Oviduct", "female", "carries the egg; fertilisation happens here"] },
          { cells: ["Uterus", "female", "the embryo grows here"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fish lay eggs in water and the sperms join them there. Is this internal or external fertilisation?",
        steps: ["The sperm and egg meet outside the female's body, so it is external."],
        answer: "External fertilisation",
      },
      practiceSet: [
        { prompt: "What is formed when a sperm fuses with an egg?", answer: "A zygote" },
        { prompt: "Which organ in the male makes sperms?", answer: "The testis" },
        { prompt: "In which female organ does the embryo grow?", answer: "The uterus" },
        { prompt: "Name an animal with external fertilisation.", answer: "Frog (or fish)" },
      ],
      pyqExampleId: "add9f3dc-9eff-4ff6-8791-0a23e886f354",
      traps: [
        {
          title: "Hens have internal fertilisation",
          body: "A hen lays eggs, but the sperm meets the egg inside her body. Laying eggs does not mean fertilisation is external.",
        },
        {
          title: "Sperm belongs to the male system",
          body: "Sperm, testis and sperm duct are male terms; egg, ovary, oviduct and uterus are female terms. A list that mixes sperm with female organs is a wrong set.",
        },
        {
          title: "Sperms swim, eggs do not",
          body: "A sperm has a tail and moves. The egg is larger and does not move by itself.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9ramo-development",
      name: "Born or hatched, and metamorphosis",
      intuition:
        "A kitten is born looking like a small cat. A frog's baby does not: it comes out of the egg as a tadpole with a tail and gills, and only slowly turns into a frog. That big change of body form is metamorphosis.",
      definition:
        "- **Viviparous** animals give birth to young ones: humans, cows, dogs.\n" +
        "- **Oviparous** animals lay eggs: hens, frogs, lizards, butterflies.\n" +
        "- **Frog's life cycle:** the female lays eggs in water, the eggs are fertilised, each fertilised egg develops into an embryo, the embryo hatches as a **tadpole** (larva), and the tadpole changes into an adult frog.\n" +
        "- **Metamorphosis:** the sudden, drastic change of a **larva** into an **adult**. A tadpole has a tail and gills and no legs, so it does not look like a frog.\n" +
        "- A **butterfly** (and a silkworm moth) has four stages: **egg, larva, pupa, adult**.\n" +
        "- Humans have **no metamorphosis**: a baby already looks like an adult in body form.",
      table: {
        columns: ["Word", "Meaning", "Examples"],
        rows: [
          { cells: ["Viviparous", "gives birth to young ones", "human, cow, dog"] },
          { cells: ["Oviparous", "lays eggs", "hen, frog, lizard"] },
          { cells: ["Larva", "young form unlike the adult", "tadpole, caterpillar"] },
          { cells: ["Metamorphosis", "drastic change from larva to adult", "tadpole to frog, caterpillar to butterfly"] },
        ],
      },
      selfCheckExample: {
        prompt: "Put these stages of a butterfly in order: pupa, egg, adult, larva.",
        steps: ["The egg hatches into a larva, the larva becomes a pupa, and the adult comes out of the pupa."],
        answer: "Egg, larva, pupa, adult",
      },
      practiceSet: [
        { prompt: "What are animals that give birth to young ones called?", answer: "Viviparous" },
        { prompt: "Is a hen oviparous or viviparous?", answer: "Oviparous; it lays eggs" },
        { prompt: "What is the larva of a frog called?", answer: "A tadpole" },
        { prompt: "What is the drastic change of a larva into an adult called?", answer: "Metamorphosis" },
      ],
      pyqExampleId: "3c1f89ed-0f5a-47c9-9213-a7899ec17747",
      traps: [
        {
          title: "Vivi means alive, ovi means egg",
          body: "Viviparous animals give birth to live young. Oviparous animals lay eggs. Mixing up the two is the most common slip.",
        },
        {
          title: "A tadpole does not look like a frog",
          body: "A tadpole has a tail and gills and no legs. It becomes frog-like only through metamorphosis.",
        },
        {
          title: "Eggs are laid before they are fertilised",
          body: "In frogs fertilisation is external, so the eggs are laid first and fertilised after. Then come the embryo and the tadpole.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9ramo-asexual",
      name: "Young from one parent",
      intuition:
        "Some tiny animals do not need two parents. A Hydra grows a small bump that becomes a new Hydra, and an Amoeba simply splits in two. Every young one made this way is an exact copy of its single parent.",
      definition:
        "- **Asexual reproduction:** a new individual comes from **one parent**, with no sperm and egg. The young is an exact copy of the parent.\n" +
        "- **Budding:** a bud grows out of the parent and becomes a new individual (**Hydra**, and yeast among microorganisms).\n" +
        "- **Binary fission:** the parent splits into two (**Amoeba**).\n" +
        "- **Regeneration:** a cut piece grows into a whole new animal (**Planaria**).\n" +
        "- **Cloning:** making an exact copy of a living thing from one parent's cell. It is like asexual reproduction. **Dolly**, a sheep, was the first mammal cloned (by Ian Wilmut and his team in Scotland, 1996).",
      table: {
        columns: ["Method", "What happens", "Example"],
        rows: [
          { cells: ["Budding", "a bud grows into a new individual", "Hydra"] },
          { cells: ["Binary fission", "the body splits into two", "Amoeba"] },
          { cells: ["Regeneration", "a cut piece grows into a whole animal", "Planaria"] },
          { cells: ["Cloning", "an exact copy made from one parent", "Dolly the sheep"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which animal reproduces by splitting its body into two?",
        steps: ["Splitting into two is binary fission, seen in Amoeba."],
        answer: "Amoeba",
      },
      practiceSet: [
        { prompt: "How does Hydra reproduce?", answer: "By budding" },
        { prompt: "In which animal does a cut piece grow into a whole new animal?", answer: "Planaria" },
        { prompt: "What was the name of the first cloned mammal?", answer: "Dolly (a sheep)" },
        { prompt: "How many parents are needed in asexual reproduction?", answer: "One" },
      ],
      pyqExampleId: "af384b49-079f-470f-beb4-4ffa32f3bcd1",
      traps: [
        {
          title: "Cloning is not sexual reproduction",
          body: "A clone comes from one parent and copies it exactly, with no joining of sperm and egg. So it is like asexual reproduction.",
        },
        {
          title: "Regeneration belongs to Planaria",
          body: "Amoeba splits by fission and Hydra buds. The animal known for growing whole from a cut piece is Planaria.",
        },
      ],
    },
  ],
};
