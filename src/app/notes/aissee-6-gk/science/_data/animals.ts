import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SN_ANIMALS_NOTE: SubtopicNote = {
  subtopicName: "Animals and Their Senses",
  title: "Animals and Their Senses",
  oneLineDefinition:
    "Animals find food and warn each other of danger with sharp senses and signals, and each animal has its own young one and its own way of living.",
  whyItMatters:
    "Ten questions are here, the most on any science page: four EASY and six MODERATE. Five ask about senses and signals (the eagle's eyesight, the ant's smell, the langur's call, the bee's dance, and which animals see colour) and five about how animals live (the frog's young, the sea horse, the camel, and the earthworm twice).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6snan-senses",
      name: "Animal senses and signals",
      intuition:
        "Animals cannot talk, so they use their senses. Some see from far away, some smell a path, some feel the ground shake, and some send a message with a call or a dance.",
      definition:
        "- **Eagles, kites and vultures** see about **four times as far** as we do. What we see clearly from 2 metres, they see from 8 metres.\n" +
        "- **Ants** leave a smell on their path, and other ants follow the smell to the food.\n" +
        "- A **bee** that finds nectar does a special **dance** in the hive to show the others where the flowers are.\n" +
        "- A **langur** sits high in a tree and gives a loud warning call when it sees a tiger, so the animals below are warned by **sound**.\n" +
        "- **Snakes** have no outer ears. They feel the vibrations of the ground.\n" +
        "- Many animals that are awake at **night** see mostly in black and white. Many **day** animals see colours.",
      table: {
        columns: ["Animal", "Special sense or signal"],
        rows: [
          { cells: ["Eagle, kite, vulture", "very sharp eyesight, about four times ours"] },
          { cells: ["Ant", "follows a smell trail"] },
          { cells: ["Dog", "a very strong sense of smell"] },
          { cells: ["Bee", "a dance that shows where the nectar is"] },
          { cells: ["Langur", "a loud warning call from the treetop"] },
          { cells: ["Snake", "feels vibrations of the ground"] },
          { cells: ["Owl", "sees well at night"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which insect follows a smell trail left by others of its kind to reach food?",
        steps: ["Ants leave a smell on their path, and the others follow it."],
        answer: "The ant",
      },
      practiceSet: [
        { prompt: "How does a snake sense an animal coming, though it has no outer ears?", answer: "It feels the vibrations of the ground" },
        { prompt: "About how many times as far as us can an eagle see?", answer: "About four times as far" },
        { prompt: "Which monkey warns the deer of a tiger with a loud call from a treetop?", answer: "The langur" },
        { prompt: "Which bird can see well at night?", answer: "The owl" },
      ],
      pyqExampleId: "b2d23476-91c1-460c-bbb1-89506dad1b60",
      traps: [
        {
          title: "The eagle's 8 metres is a comparison",
          body: "Eagles see about four times as far as we do. So what we see from 2 metres, they see from 4 × 2 = 8 metres.",
        },
        {
          title: "Snakes do sense sound",
          body: "Snakes have no outer ears, but they feel the vibrations of the ground through their bodies.",
        },
        {
          title: "Night animals, not day animals, see in black and white",
          body: "Many animals awake at night see mostly in black and white. Many animals awake in the day can see colours.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6snan-life",
      name: "Young ones and animal facts",
      intuition:
        "Every animal has a name for its young, and some animals live in surprising ways. A few of these facts come up again and again.",
      definition:
        "- **Earthworms** are called the friends of the farmer and the soil's best friends. Their tunnels let air and water into the soil, and their waste makes it rich.\n" +
        "- A **tadpole** is the young one of a frog. It hatches from an egg in water, grows legs and becomes a frog.\n" +
        "- In the **sea horse**, the female puts her eggs in the male's pouch, and the **male** carries them and gives birth.\n" +
        "- The **camel** can go many days without water, so it is called the ship of the desert. Its hump stores fat, not water.",
      table: {
        columns: ["Animal", "Young one"],
        rows: [
          { cells: ["Frog", "tadpole"] },
          { cells: ["Butterfly", "caterpillar"] },
          { cells: ["Cow", "calf"] },
          { cells: ["Dog", "puppy"] },
          { cells: ["Cat", "kitten"] },
          { cells: ["Lion", "cub"] },
          { cells: ["Hen", "chick"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the young one of a butterfly called?",
        steps: ["A butterfly lays eggs; what hatches is a caterpillar."],
        answer: "A caterpillar",
      },
      practiceSet: [
        { prompt: "In which animal does the male carry the eggs and give birth to the young?", answer: "The sea horse" },
        { prompt: "Which animal is called the ship of the desert?", answer: "The camel" },
        { prompt: "What is the young one of a frog called?", answer: "A tadpole" },
        { prompt: "What does a camel's hump store?", answer: "Fat" },
      ],
      pyqExampleId: "95f59cab-9136-469e-89dc-10a9d5f93153",
      traps: [
        {
          title: "A tadpole is not a fish",
          body: "A tadpole lives in water and has a tail, but it is the young one of a frog.",
        },
        {
          title: "The sea horse is a fish",
          body: "A sea horse is a fish, and in it the male, not the female, carries the eggs until the young are born.",
        },
        {
          title: "The camel's hump",
          body: "A camel's hump stores fat. The camel can still go many days without drinking water.",
        },
      ],
    },
  ],
};
