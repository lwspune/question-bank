import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CO_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Coordination in Plants",
  title: "Coordination in Plants: Tropisms and Plant Hormones",
  oneLineDefinition:
    "Plants have no nerves, so they respond by slow directional growth (tropism) towards or away from light, gravity, water and chemicals, and by plant hormones such as auxin and gibberellin that control growth.",
  whyItMatters:
    "4 questions, one or more every year from 2024 to 2026. Three are on plant hormones: a one-word answer on the stem-growth hormone (2024), the jobs of auxin and gibberellin (2025) and what plant hormones are with two examples (2026). The fourth asked what geotropism is (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsco-geotropism",
      name: "Tropic movements and geotropism",
      intuition:
        "Turn a potted seedling on its side and leave it for three or four days. The tip of the stem curves up again and the root tip curves down. The plant has felt the pull of the earth and grown to match it.",
      definition:
        "- Plants also respond to touch at once without growing: the leaves of the **touch-me-not** (chhui-mui) fold when touched.\n" +
        "- Most plant movements, though, are slow and come from **growth** in one direction. These are called **tropic movements** (tropisms). Growth towards the stimulus is positive; growth away from it is negative.\n" +
        "- **Geotropism:** the growth of a plant part in response to **gravity**. Roots grow down, towards gravity (**positive geotropism**). Shoots grow up, away from it (**negative geotropism**).\n" +
        "- **Phototropism:** the response to **light**. Shoots bend towards light; roots bend away from it.\n" +
        "- **Hydrotropism** is the response to water, and **chemotropism** the response to chemicals, such as the pollen tube growing towards the ovule.",
      table: {
        columns: ["Tropism", "Stimulus", "Root", "Shoot"],
        rows: [
          { cells: ["Geotropism", "Gravity", "Grows down (positive)", "Grows up (negative)"] },
          { cells: ["Phototropism", "Light", "Bends away from light (negative)", "Bends towards light (positive)"] },
        ],
        caption: "Hydrotropism is growth in response to water, and chemotropism is shown by the pollen tube, which grows towards the ovule.",
      },
      practiceSet: [
        { prompt: "What stimulus causes geotropism?", answer: "Gravity (the pull of the earth)" },
        { prompt: "Is the upward growth of a stem positive or negative geotropism?", answer: "Negative geotropism, since it grows away from gravity" },
        { prompt: "Name the tropism shown when a pollen tube grows towards the ovule.", answer: "Chemotropism" },
      ],
      pyqExampleId: "d28ec4cd-64fe-4baf-b87d-f24c74134f18",
      traps: [
        {
          title: "Defining geotropism without the root and the shoot",
          body: "\"Growth in response to gravity\" is the definition. Add that roots grow towards gravity and shoots away from it, with the words positive and negative.",
        },
        {
          title: "Shoots called positively geotropic",
          body: "A shoot grows AWAY from gravity, so it is negatively geotropic. It is the root that is positively geotropic.",
        },
        {
          title: "Touch-me-not as a tropism",
          body: "The folding of touch-me-not leaves is quick and involves no growth. A tropism is a slow growth movement in one direction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsco-phytohormones",
      name: "Plant hormones and their jobs",
      intuition:
        "A plant has no nerves to send orders, so it sends chemical notes instead. One note says grow longer, another says divide, and one says stop and rest.",
      definition:
        "- **Plant hormones (phytohormones)** are chemicals made in plants that control growth, development and the response to the surroundings.\n" +
        "- **Auxin** is made at the **shoot tip** and helps cells grow longer. When light comes from one side, auxin spreads to the **shady side**; cells there grow longer, so the shoot bends towards the light.\n" +
        "- **Gibberellins**, like auxins, help in the **growth of the stem**.\n" +
        "- **Cytokinins** promote **cell division**, so there is plenty of them in fruits and seeds.\n" +
        "- **Abscisic acid** stops growth; one of its effects is the **wilting of leaves**.\n" +
        "- The first three promote growth; abscisic acid inhibits it.",
      table: {
        columns: ["Plant hormone", "Main job", "Growth promoter or inhibitor"],
        rows: [
          { cells: ["Auxin", "Cells grow longer; shoot bends towards light", "Promoter"] },
          { cells: ["Gibberellin", "Growth of the stem", "Promoter"] },
          { cells: ["Cytokinin", "Cell division, mostly in fruits and seeds", "Promoter"] },
          { cells: ["Abscisic acid", "Stops growth; wilting of leaves", "Inhibitor"] },
        ],
      },
      practiceSet: [
        { prompt: "Which plant hormone promotes cell division?", answer: "Cytokinin" },
        { prompt: "Where in a plant is auxin made?", answer: "At the shoot tip" },
        { prompt: "Name a plant hormone that stops growth.", answer: "Abscisic acid" },
      ],
      pyqExampleId: "4f1dd1a5-2f81-4c68-999f-e669bd35a71e",
      traps: [
        {
          title: "Auxin gathering on the sunny side",
          body: "Auxin moves to the SHADY side. That side grows faster, which is why the shoot curves towards the light.",
        },
        {
          title: "An animal hormone given as a plant hormone",
          body: "Insulin, thyroxin and adrenaline are made in animals. Auxin, gibberellin, cytokinin and abscisic acid are the plant hormones to name.",
        },
        {
          title: "Only one name for stem growth",
          body: "Gibberellins are the one-word answer for stem growth, but auxins help the stem grow too. When two hormones are asked, name both.",
        },
      ],
    },
  ],
};
