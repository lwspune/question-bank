import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SN_LIVING_NOTE: SubtopicNote = {
  subtopicName: "Plants and Animals",
  title: "Plants and Animals",
  oneLineDefinition:
    "Plants make their own food, grow from seeds and sense the world through their parts; animals have young ones with their own names and senses suited to how they live.",
  whyItMatters:
    "Eleven questions are here: eight EASY and three MODERATE. Four are about plants (a tree's age, the part that senses touch, the gas taken in for food, a seed sprouting) and seven about animals (young ones twice, senses three times, the largest lizard and an animal that helps farmers).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6snli-plants",
      name: "How plants live and grow",
      intuition:
        "A plant takes in water through its roots and carbon dioxide through its leaves, and uses sunlight to turn them into food. Everything else, from a seed sprouting to a climber holding on, is the plant reaching for water and light.",
      definition:
        "- **Photosynthesis**: carbon dioxide + water, with sunlight and **chlorophyll** (the green pigment), make food; **oxygen** is given out.\n" +
        "- Plants also **breathe** (respire) day and night, taking in oxygen.\n" +
        "- A tree adds one **growth ring** each year, so counting the rings gives its age.\n" +
        "- **Tendrils** of climbers (pea, grapevine) feel a support and coil round it.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Germination", "a seed sprouting into a young plant; needs water, air and warmth"] },
          { cells: ["Transpiration", "water lost as vapour from the leaves"] },
          { cells: ["Stomata", "tiny pores on leaves through which gases pass"] },
          { cells: ["Pollination", "pollen carried from one flower to another"] },
          { cells: ["Fertilisation", "pollen joining the egg, so a seed can form"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which gas do plants give out in photosynthesis?",
        steps: ["The gas we breathe in."],
        answer: "Oxygen",
      },
      practiceSet: [
        { prompt: "What is the green pigment in leaves called?", answer: "Chlorophyll" },
        { prompt: "What is the loss of water vapour from leaves called?", answer: "Transpiration" },
        { prompt: "What are the tiny pores on a leaf called?", answer: "Stomata" },
        { prompt: "Name the three things a seed needs to germinate.", answer: "Water, air and warmth" },
      ],
      pyqExampleId: "fbf6f6e8-e41d-49f0-a3a1-7f1d0bf93048",
      traps: [
        {
          title: "Plants breathe too",
          body: "Photosynthesis happens only in light, but plants take in oxygen and give out carbon dioxide all the time when they respire.",
        },
        {
          title: "Words that sound alike",
          body: "Transpiration is water leaving the leaves; respiration is breathing. Pollination and fertilisation are two steps, in that order.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6snli-animals",
      name: "Animals: young ones and senses",
      intuition:
        "Many young ones have their own names, and many animals lean on one sense far more than we do. Learn both as pairs: animal and young one, animal and special sense.",
      definition:
        "- Special senses: a **dog's** smell is far sharper than ours; a **snake** smells by flicking its tongue; a **chameleon** moves each eye on its own; an **owl** sees well at night; a **bat** finds its way by the echoes of its own sounds.\n" +
        "- The **Komodo dragon** (Indonesia) is the largest living lizard; the **reticulated python** is the longest snake.\n" +
        "- Animals that help farmers: the **ox** and buffalo pull ploughs and carts; the **earthworm**, the farmer's friend, loosens the soil.",
      table: {
        columns: ["Animal", "Young one"],
        rows: [
          { cells: ["Cat", "kitten"] },
          { cells: ["Dog", "puppy"] },
          { cells: ["Cow", "calf"] },
          { cells: ["Horse", "foal"] },
          { cells: ["Deer", "fawn"] },
          { cells: ["Frog", "tadpole"] },
          { cells: ["Bat", "pup"] },
          { cells: ["Goat", "kid"] },
          { cells: ["Sheep", "lamb"] },
          { cells: ["Lion", "cub"] },
          { cells: ["Duck", "duckling"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the young one of a goat called?",
        steps: ["Read the table."],
        answer: "A kid",
      },
      practiceSet: [
        { prompt: "What is the young one of a sheep called?", answer: "A lamb" },
        { prompt: "What is the young one of a lion called?", answer: "A cub" },
        { prompt: "How does a bat find its way in the dark?", answer: "By the echoes of its own sounds" },
        { prompt: "Which worm is called the farmer's friend?", answer: "The earthworm" },
      ],
      pyqExampleId: "4deacada-7a65-4bf6-ac32-7dcb485ffdf9",
      traps: [
        {
          title: "Lizard or snake",
          body: "The Komodo dragon is a lizard, with legs. The longest snake is a python. Read which kind of animal is asked.",
        },
        {
          title: "One young-one name for many animals",
          body: "Calf is the young of a cow, and also of an elephant and a whale. Pup is a young dog, bat or seal.",
        },
      ],
    },
  ],
};
