import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RD_FORESTS_NOTE: SubtopicNote = {
  subtopicName: "Forests and Wildlife",
  title: "Forests and Wildlife",
  oneLineDefinition:
    "Forests keep the air's oxygen and carbon dioxide in balance and are part of natural ecosystems, and national parks, wildlife sanctuaries, biosphere reserves and laws like CITES protect plants and animals.",
  whyItMatters:
    "Five questions are on this page. Two ask about forests and ecosystems (the gases forests balance, and which ecosystem is not natural) and three about protecting wildlife (the kinds of protected area, where Jim Corbett National Park is, and the full form of CITES).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rdfo-ecosystem",
      name: "Forests and ecosystems",
      intuition:
        "A forest is a team: trees make food and oxygen, animals eat and spread seeds, and tiny organisms turn dead leaves back into soil. When all the members live together on their own, without people running the place, it is a natural ecosystem.",
      definition:
        "- An **ecosystem** is a group of plants, animals and their surroundings that depend on one another.\n" +
        "- **Natural ecosystems** form on their own: **forest, grassland, desert, pond, lake, river, sea**.\n" +
        "- **Artificial (human made) ecosystems** are made and looked after by people: an **aquarium**, a garden, a crop field.\n" +
        "- Trees take in **carbon dioxide** and give out **oxygen** while making food, so forests keep the **balance of oxygen and carbon dioxide** in the air.\n" +
        "- Forests also hold the soil with their roots, give shelter to animals, and give us wood, fruit, gum and medicines.",
      table: {
        columns: ["Ecosystem", "Natural or human made"],
        rows: [
          { cells: ["Forest", "Natural"] },
          { cells: ["Desert", "Natural"] },
          { cells: ["Sea", "Natural"] },
          { cells: ["Pond or lake", "Natural"] },
          { cells: ["Aquarium", "Human made"] },
          { cells: ["Crop field", "Human made"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is a garden in a school compound a natural or a human made ecosystem?",
        steps: ["People plant and look after the garden, so it is human made."],
        answer: "Human made",
      },
      practiceSet: [
        { prompt: "Which gas do trees take in from the air while making food?", answer: "Carbon dioxide" },
        { prompt: "Is a grassland a natural or a human made ecosystem?", answer: "Natural" },
        { prompt: "Which gas do trees give out while making food?", answer: "Oxygen" },
        { prompt: "How do forests help to stop soil from being washed away?", answer: "Their roots hold the soil together" },
      ],
      pyqExampleId: "438b9476-8821-45da-bb63-e4a5bb902a28",
      traps: [
        {
          title: "Water does not make it natural",
          body: "An aquarium holds water, fish and plants, but people make it and look after it. It is a human made ecosystem, unlike a pond or the sea.",
        },
        {
          title: "Oxygen and carbon dioxide, not nitrogen",
          body: "Nitrogen is most of the air, but forests balance oxygen and carbon dioxide, the two gases trees exchange while making food.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdfo-protect",
      name: "Protecting wildlife",
      intuition:
        "Animals lose their homes when forests are cut, and some are hunted for skin, horns or tusks. So we set aside land where they are safe, and countries agree not to trade in endangered species.",
      definition:
        "- **National parks**, **wildlife sanctuaries** and **biosphere reserves** are protected areas made to save **natural vegetation and wildlife**.\n" +
        "- **Jim Corbett National Park**, in the **Nainital** district of **Uttarakhand**, is India's oldest national park.\n" +
        "- **CITES** is the **Convention on International Trade in Endangered Species** of Wild Fauna and Flora. It is an agreement between countries to control trade in endangered animals and plants.\n" +
        "- **Van Mahotsav** is a tree planting festival. **Project Tiger** (1973) protects tigers.",
      table: {
        columns: ["Protected area", "State", "Known for"],
        rows: [
          { cells: ["Jim Corbett National Park", "Uttarakhand", "India's oldest national park; tigers"] },
          { cells: ["Kaziranga National Park", "Assam", "the one-horned rhinoceros"] },
          { cells: ["Gir National Park", "Gujarat", "the Asiatic lion"] },
          { cells: ["Sundarbans National Park", "West Bengal", "the Royal Bengal tiger in mangrove forest"] },
          { cells: ["Ranthambore National Park", "Rajasthan", "tigers"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which state is Kaziranga National Park, home of the one-horned rhinoceros?",
        steps: ["Kaziranga lies in Assam."],
        answer: "Assam",
      },
      practiceSet: [
        { prompt: "Which national park of Gujarat is the home of the Asiatic lion?", answer: "Gir National Park" },
        { prompt: "Name three kinds of protected areas made to save wildlife.", answer: "National parks, wildlife sanctuaries and biosphere reserves" },
        { prompt: "Which is India's oldest national park?", answer: "Jim Corbett National Park" },
        { prompt: "What is the tree planting festival of India called?", answer: "Van Mahotsav" },
      ],
      pyqExampleId: "43d31f24-8116-49cb-af64-af999aa2f8ce",
      traps: [
        {
          title: "Convention and International",
          body: "The C of CITES is Convention, not Contract, and the I is International, not Indiscriminate.",
        },
        {
          title: "Jim Corbett is in Uttarakhand",
          body: "Jim Corbett National Park is in Uttarakhand, not Uttar Pradesh. Kaziranga is the one in Assam.",
        },
        {
          title: "All three protect wildlife",
          body: "National parks, wildlife sanctuaries and biosphere reserves are all protected areas, so an option naming all of them is the full answer.",
        },
      ],
    },
  ],
};
