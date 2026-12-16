import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SN_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Plants",
  title: "Plants",
  oneLineDefinition:
    "Each part of a plant has a job, many plants store food in a root, stem or leaf, and a seed carries a baby plant with its own store of food.",
  whyItMatters:
    "Eight questions are here: four EASY and four MODERATE. Four ask about the parts of a plant (which part takes in water, which vegetables are roots, and the roots of the banyan tree) and four about seeds and plant care (the seed coat, the seed leaves, cow dung manure and neem leaves).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6snpl-parts",
      name: "Parts of a plant and where food is stored",
      intuition:
        "A plant is like a team. The root holds it down and drinks from the soil, the stem carries water up like a pipe, and the leaves are the kitchen where food is made. Extra food is packed away in some part, and that part is often what we eat.",
      definition:
        "- **Root:** holds the plant in the soil and takes in water and nutrients.\n" +
        "- **Stem:** holds the plant up and carries water from the roots to the leaves.\n" +
        "- **Leaf:** makes food using sunlight, air and water.\n" +
        "- **Flower:** turns into fruit and seeds.\n" +
        "- A **potato** is a stem, not a root: it has eyes (buds) that sprout. A **sweet potato** is a root.\n" +
        "- A **banyan tree** has roots under the ground like other trees. It also sends **prop roots** down from its branches; they grow until they reach the ground and hold the branches up like pillars.",
      table: {
        columns: ["Part that stores food", "Examples"],
        rows: [
          { cells: ["Root", "carrot, radish, beetroot, turnip, sweet potato"] },
          { cells: ["Underground stem", "potato, ginger, turmeric"] },
          { cells: ["Leaves", "onion (its fleshy leaves), cabbage, spinach"] },
          { cells: ["Seeds", "wheat, rice, gram, peas"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is a potato a root or a stem?",
        steps: ["A potato has eyes, which are buds. Buds grow on stems, not on roots."],
        answer: "A stem",
      },
      practiceSet: [
        { prompt: "Name a vegetable that is a root storing food.", answer: "Carrot (or radish, beetroot, turnip, sweet potato)" },
        { prompt: "Which part of a plant makes food using sunlight?", answer: "The leaf" },
        { prompt: "Which part of a plant carries water up to the leaves?", answer: "The stem" },
        { prompt: "What are the roots that grow down from the branches of a banyan tree called?", answer: "Prop roots" },
      ],
      pyqExampleId: "c73db74d-f981-41e0-b045-254051f8a453",
      traps: [
        {
          title: "Potato and ginger are stems",
          body: "Potato and ginger grow under the ground but they are stems. Carrot, radish and sweet potato are roots.",
        },
        {
          title: "Onion stores food in its leaves",
          body: "The layers of an onion are fleshy leaves, so an onion is neither a root nor a stem.",
        },
        {
          title: "The banyan still has ordinary roots",
          body: "A banyan has roots under the ground like any tree. Its prop roots from the branches are extra roots.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6snpl-seeds",
      name: "Seeds, manure and plant care",
      intuition:
        "A seed is a tiny packed lunch box. Inside is a baby plant and its food, and outside is a tough cover. The farmer's job is to feed the soil and keep insects away from stored seeds.",
      definition:
        "- The **seed coat** is the protective outer cover of a seed. It protects everything inside: the baby plant and its food.\n" +
        "- The **seed leaves** (cotyledons) store food. A young plant uses this food until it can make its own, so the seed leaves slowly shrink.\n" +
        "- A seed needs **water, air and warmth** to germinate (sprout).\n" +
        "- **Manure** is made from rotted cow dung and plant waste. It adds **nitrogen** and other nutrients to the soil.\n" +
        "- Dried **neem** leaves are kept with stored seeds and grain because they keep insects away.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Seed coat", "the protective outer cover of a seed"] },
          { cells: ["Seed leaves", "store food for the baby plant"] },
          { cells: ["Germination", "a seed sprouting into a young plant"] },
          { cells: ["Manure", "rotted cow dung and plant waste that feeds the soil"] },
          { cells: ["Fertiliser", "plant food made in factories"] },
        ],
      },
      selfCheckExample: {
        prompt: "What three things does a seed need to germinate?",
        steps: ["A seed sprouts only when it gets moisture, air and some warmth."],
        answer: "Water, air and warmth",
      },
      practiceSet: [
        { prompt: "What is the outer covering of a seed called?", answer: "The seed coat" },
        { prompt: "Which part of a bean seed stores food for the baby plant?", answer: "The seed leaves" },
        { prompt: "Which nutrient does cow dung manure add to the soil?", answer: "Nitrogen" },
        { prompt: "What is the sprouting of a seed called?", answer: "Germination" },
      ],
      pyqExampleId: "36795a11-68f1-46b7-84ae-623df5f6b984",
      traps: [
        {
          title: "The seed coat protects the whole seed",
          body: "The seed coat covers both the baby plant and its stored food. It is the outer coat of the whole seed.",
        },
        {
          title: "Why seed leaves shrink",
          body: "Seed leaves shrink because the growing plant uses up the food stored in them, not because of sunlight.",
        },
        {
          title: "Manure and fertiliser",
          body: "Manure is natural, made from rotted cow dung and plant waste. Fertilisers are made in factories.",
        },
      ],
    },
  ],
};
