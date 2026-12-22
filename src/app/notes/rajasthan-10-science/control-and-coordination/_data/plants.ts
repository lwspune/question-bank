import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CO_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Coordination in Plants",
  title: "How Plants Respond: Tropisms and Plant Hormones",
  oneLineDefinition:
    "Plants have no nerves or muscles, so they respond to light, gravity, water and chemicals by slow growth movements, controlled by plant hormones such as auxin, gibberellin, cytokinin and abscisic acid.",
  whyItMatters:
    "5 questions. Plant hormones are asked most: abscisic acid as the hormone that inhibits growth (2023 MCQ), cytokinin picked out from animal hormones (2025 MCQ), cytokinin as the hormone for cell division (2026), and how chemical coordination takes place in plants (2026, written). The 2025 paper asked for an explanation of phototropic movements.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsco-growth-towards",
      name: "Tropisms: growth towards or away from a stimulus",
      intuition:
        "A plant on a window sill slowly leans towards the glass. It is not moving like an animal: the cells on one side of the stem simply grow longer than those on the other side, so the stem curves.",
      definition:
        "- A **tropism** is a slow movement of a plant part caused by **growth**, in the direction of the stimulus or away from it.\n" +
        "- **Phototropism** is the response to **light**. Shoots bend towards light; roots bend away from it.\n" +
        "- **How it happens:** **auxin** is made at the shoot tip. When light comes from one side, auxin diffuses to the **shady side**. The cells there grow longer, so the shoot bends towards the light.\n" +
        "- **Geotropism** is the response to gravity: roots grow downwards, shoots grow upwards.\n" +
        "- A quick movement with no growth is different. Leaves of the touch-me-not plant fold up at once when touched, because their cells change shape by changing the amount of water in them.",
      table: {
        columns: ["Tropism", "Stimulus", "Example"],
        rows: [
          { cells: ["Phototropism", "Light", "A shoot bends towards a window"] },
          { cells: ["Geotropism", "Gravity", "Roots grow down into the soil"] },
          { cells: ["Hydrotropism", "Water", "Roots grow towards moist soil"] },
          { cells: ["Chemotropism", "Chemicals", "A pollen tube grows towards the ovule"] },
        ],
      },
      practiceSet: [
        { prompt: "Which hormone makes a shoot bend towards light?", answer: "Auxin" },
        { prompt: "Does a root bend towards light or away from it?", answer: "Away from light" },
        { prompt: "Give one example of chemotropism.", answer: "The growth of a pollen tube towards the ovule" },
      ],
      pyqExampleId: "9392b56c-d9d7-4c60-8289-5be8c4f95e51",
      traps: [
        {
          title: "Auxin on the lit side",
          body: "Auxin moves to the side AWAY from light. Cells on the shady side grow longer, which tips the shoot towards the light.",
        },
        {
          title: "Calling the touch-me-not response a tropism",
          body: "Folding leaves of the touch-me-not plant is quick and has no growth in it. A tropism is slow and is caused by growth.",
        },
        {
          title: "One direction only",
          body: "For full marks on phototropism, say that shoots bend towards light AND roots bend away from it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsco-plant-signals",
      name: "Plant hormones: chemical coordination in plants",
      intuition:
        "A plant has no nervous system to send quick messages. Instead, it makes chemicals in one place that spread to another and change how the cells there grow.",
      definition:
        "- Plants coordinate their activities through **plant hormones** (phytohormones). These chemicals are made in one part and **diffuse** to the area where they act.\n" +
        "- **Auxin** helps cells grow longer and makes shoots bend towards light.\n" +
        "- **Gibberellins**, like auxins, help the stem grow.\n" +
        "- **Cytokinins** promote **cell division**, so there is more of them where cells divide fast, as in fruits and seeds.\n" +
        "- **Abscisic acid** **inhibits growth**. Its effects include wilting of leaves.\n" +
        "- Insulin, thyroxin and oestrogen are animal hormones, not plant hormones.",
      table: {
        columns: ["Plant hormone", "Effect", "Promotes or inhibits growth"],
        rows: [
          { cells: ["Auxin", "Cells grow longer; shoot bends to light", "Promotes"] },
          { cells: ["Gibberellin", "Growth of the stem", "Promotes"] },
          { cells: ["Cytokinin", "Cell division, mostly in fruits and seeds", "Promotes"], pyqExampleId: "4adc3375-88cb-4a5d-a488-701e54b3c724", noteAmber: "Board 2025 MCQ: the plant hormone among insulin, thyroxin and oestrogen." },
          { cells: ["Abscisic acid", "Wilting of leaves", "Inhibits"], pyqExampleId: "b385a4a0-975b-4272-84a5-74128303c4b3", noteAmber: "Board 2023 MCQ: the hormone that inhibits growth." },
        ],
      },
      practiceSet: [
        { prompt: "Which plant hormone, like auxin, helps the stem grow?", answer: "Gibberellin" },
        { prompt: "Why are cytokinins found in greater amounts in fruits and seeds?", answer: "Because cells divide fast there, and cytokinins promote cell division" },
        { prompt: "Name one effect of abscisic acid.", answer: "Wilting of leaves (it inhibits growth)" },
      ],
      pyqExampleId: "5d9a152a-0d67-474a-87c4-be16bc8ffc60",
      traps: [
        {
          title: "Picking gibberellin as the growth stopper",
          body: "Gibberellin, auxin and cytokinin all help growth. Only abscisic acid inhibits it.",
        },
        {
          title: "An animal hormone in a plant list",
          body: "Insulin, thyroxin and oestrogen are made by animal glands. In a plant hormone MCQ, they are the wrong options.",
        },
        {
          title: "Saying plants use nerves",
          body: "Plants have no nervous system. Their coordination is chemical: hormones made in one part diffuse to another.",
        },
      ],
    },
  ],
};
