import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CO_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Coordination in Plants",
  title: "Coordination in Plants: Tropisms and Plant Hormones",
  oneLineDefinition:
    "Plants have no nerves or muscles: they respond by slow, directional growth (tropisms towards or away from light, gravity, water and chemicals) and by plant hormones, the phytohormones auxin, gibberellin, cytokinin and abscisic acid.",
  whyItMatters:
    "5 questions: two from 2024, two from 2025 and one from 2026. The MCQs asked what gibberellin is (2024), which hormone wilts leaves (2024), what plant hormones are called (2025) and an example of geotropism (2026); a 2025 written answer asked what phototropism is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsco-tropisms",
      name: "Tropic movements: light, gravity, water and chemicals",
      intuition:
        "Keep a potted seedling near a window for a few days. Its stem bends towards the glass. The plant has not walked anywhere: the cells on its dark side simply grew longer, and the stem curved towards the light.",
      definition:
        "- Plants show two kinds of movement. **Immediate response to touch:** the leaves of the **sensitive plant** (chhui-mui) fold at once when touched, with **no growth**; cells change shape by changing the **amount of water** in them.\n" +
        "- **Movement due to growth:** the plant grows in a particular **direction** in response to a stimulus. Such a directional growth movement is a **tropism**.\n" +
        "- **Phototropism:** response to **light**. Shoots bend **towards** light; roots grow **away** from it.\n" +
        "- **Geotropism:** response to **gravity**. Roots grow **downwards** (towards gravity); shoots grow **upwards** (away from it).\n" +
        "- **Hydrotropism:** response to **water**; roots grow towards water.\n" +
        "- **Chemotropism:** response to **chemicals**; for example the **pollen tube** grows towards the **ovule**.\n" +
        "- **Tendrils** of the pea plant are sensitive to touch: the side touching the support grows more slowly, so the tendril coils round it.\n" +
        "- **How a shoot bends to light:** **auxin**, made at the shoot tip, moves to the **shady side**, and the cells there grow longer, so the shoot bends towards the light.",
      table: {
        columns: ["Tropism", "Stimulus", "Example"],
        rows: [
          { cells: ["Phototropism", "Light", "A shoot bending towards a window"] },
          { cells: ["Geotropism", "Gravity", "A root growing down, a shoot growing up"] },
          { cells: ["Hydrotropism", "Water", "A root growing towards moist soil"] },
          { cells: ["Chemotropism", "Chemicals", "A pollen tube growing towards an ovule"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the response of a plant part to gravity called?", answer: "Geotropism" },
        { prompt: "Give one example of chemotropism.", answer: "The growth of a pollen tube towards the ovule" },
        { prompt: "Why does a shoot bend towards light coming from one side?", answer: "Auxin moves to the shady side, and the cells there grow longer" },
      ],
      pyqExampleId: "43538dd5-a658-4279-86b2-cedda3b1cdd9",
      traps: [
        {
          title: "Roots said to bend towards light",
          body: "Shoots grow towards light; roots grow away from it. In geotropism it is the other way round: roots go towards gravity and shoots away from it.",
        },
        {
          title: "Touch response of the sensitive plant called a tropism",
          body: "The folding of chhui-mui leaves is quick and involves no growth. A tropism is a slow movement due to growth in one direction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsco-phytohormones",
      name: "Plant hormones (phytohormones)",
      intuition:
        "A plant needs signals both to grow and to stop growing. Some of its hormones say \"grow longer\" or \"divide faster\"; one says \"stop\", and when it acts the leaves droop.",
      definition:
        "- **Plant hormones** are called **phytohormones**. They are chemicals that control growth, development and responses to the surroundings. (A **pheromone** is a chemical signal between animals, not a plant hormone.)\n" +
        "- **Auxin:** made at the **shoot tip**; helps cells **grow longer**; makes shoots bend to light and tendrils coil.\n" +
        "- **Gibberellins:** like auxins, help the **growth of the stem**.\n" +
        "- **Cytokinins:** promote **cell division**, so they are found in larger amounts where cells divide fast, as in **fruits and seeds**.\n" +
        "- **Abscisic acid:** **inhibits growth**; its effects include the **wilting of leaves**.",
      table: {
        columns: ["Phytohormone", "Effect", "Type"],
        rows: [
          { cells: ["Auxin", "Cells grow longer; shoot bends to light", "Promotes growth"] },
          { cells: ["Gibberellin", "Stem grows", "Promotes growth"] },
          { cells: ["Cytokinin", "Cells divide", "Promotes growth"] },
          { cells: ["Abscisic acid", "Growth stops; leaves wilt", "Inhibits growth"] },
        ],
      },
      practiceSet: [
        { prompt: "Which plant hormone promotes cell division?", answer: "Cytokinin" },
        { prompt: "Name a plant hormone that inhibits growth.", answer: "Abscisic acid" },
        { prompt: "Where in a plant is auxin made?", answer: "At the tip of the shoot" },
      ],
      pyqExampleId: "43d648da-7196-4bb4-a4a4-f526d046de33",
      traps: [
        {
          title: "Auxin blamed for wilting",
          body: "Auxin, gibberellin and cytokinin promote growth. The hormone that inhibits growth and wilts leaves is abscisic acid.",
        },
        {
          title: "Gibberellin called an enzyme",
          body: "Gibberellin is a plant hormone (a phytohormone), not an enzyme, a carbohydrate or a fat.",
        },
      ],
    },
  ],
};
