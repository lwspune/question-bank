import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CO_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Coordination in Plants",
  title: "Coordination in Plants: Movements and Hormones",
  oneLineDefinition:
    "Plants have no nerves or muscles: the sensitive plant moves at once by changing the water in its cells, while tropic movements are slow growth towards or away from light, gravity, water, chemicals or touch, controlled by plant hormones such as auxin.",
  whyItMatters:
    "50 questions, forty-one of them from the board papers, the most of any page in this chapter. Tropic movements and plant hormones were each asked every year from 2023 to 2026: how auxin bends a shoot towards light, roots against shoots, tendrils, the pollen tube, and which hormone divides cells, inhibits growth or wilts leaves. The board also asks how the touch-me-not's movement differs from a tropic one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsco-tropisms",
      name: "Tropic movements and how auxin bends a shoot",
      intuition:
        "A plant cannot walk to the light, so it grows towards it. It does this by making the cells on the dark side grow longer than those on the lit side, which tips the shoot over like a bent straw.",
      definition:
        "- **Tropic movements (tropisms)** are **directional growth movements**: the direction of the stimulus decides the direction of the response, towards it (positive) or away from it (negative). They are slow.\n" +
        "- **Phototropism** (light): shoots bend **towards** light, roots grow **away** from it.\n" +
        "- **Geotropism** (gravity): roots grow **downwards**, towards gravity (positive); shoots grow **upwards** (negative).\n" +
        "- **Hydrotropism** (water): roots grow **towards water**, so the plant can absorb water and the minerals in it.\n" +
        "- **Chemotropism** (chemicals): the **pollen tube grows towards the ovule**.\n" +
        "- **Growth in response to touch**: a **tendril** of a pea plant grows less on the side **in contact** with the support and more on the side **away** from it, so it coils around the support.\n" +
        "- **Auxin** is made at the **shoot tip**. When light comes from one side, auxin **diffuses to the shaded side**, where it makes the cells **grow longer**, so the shoot **bends towards the light**.",
      formula: {
        label: "Phototropism",
        latex: "\\text{Light from one side} \\rightarrow \\text{auxin moves to the shaded side} \\rightarrow \\text{shaded cells elongate} \\rightarrow \\text{shoot bends towards light}",
      },
      authoredExample: {
        prompt: "Name the plant hormone made at the shoot tip and explain how it helps the plant bend towards light.",
        steps: [
          "The hormone is auxin, synthesised at the tip of the shoot.",
          "When light falls from one side, auxin diffuses towards the shaded side of the shoot.",
          "Its higher concentration there makes those cells grow longer.",
          "The shaded side grows more than the lit side, so the shoot bends towards the light.",
        ],
        answer: "Auxin; it collects on the shaded side and lengthens those cells, bending the shoot towards light",
      },
      selfCheckExample: {
        prompt: "How do roots and shoots differ in their response to gravity?",
        steps: [
          "Roots grow downwards, towards gravity.",
          "Shoots grow upwards, away from gravity.",
        ],
        answer: "Roots show positive geotropism; shoots show negative geotropism",
      },
      practiceSet: [
        { prompt: "Name the tropic movement of a pollen tube towards the ovule.", answer: "Chemotropism" },
        { prompt: "Why is hydrotropism important for plants?", answer: "Roots grow towards water, so the plant can absorb water and dissolved minerals" },
        { prompt: "How does a tendril coil around a support?", answer: "The side in contact grows less than the side away from it, so it bends around the support" },
        { prompt: "Design a simple test of hydrotropism.", answer: "Grow a seedling in dry soil with water supplied from one side (a porous pot of water); the root grows towards the water" },
      ],
      pyqExampleId: "82224688-e9db-49c9-9088-1a22177c83b0",
      traps: [
        {
          title: "Auxin on the lit side",
          body: "Auxin moves to the shaded side; the cells there grow longer, which is why the shoot bends towards the light (board 2025).",
        },
        {
          title: "Tendril cells in contact growing faster",
          body: "The cells away from the support grow faster; that is what makes the tendril coil (board 2026).",
        },
        {
          title: "Pollen tube as phototropism",
          body: "The pollen tube follows chemicals from the ovule: chemotropism (boards 2025 and 2026).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsco-sensitive-plant",
      name: "Immediate response: the sensitive plant",
      intuition:
        "Touch a touch-me-not and its leaves fold within seconds. That is too fast to be growth; the cells simply let water out and go limp, like a balloon losing air.",
      definition:
        "- The leaves of the **sensitive plant** (*chhui-mui*, touch-me-not) fold up and droop when touched. There is **no growth** involved.\n" +
        "- Plants have no nervous tissue, so the information about the touch is passed **from cell to cell** by **electrical-chemical means**.\n" +
        "- Plant cells have no muscle proteins. They move by **changing the amount of water** in them, which makes them **swell or shrink** and so change shape.\n" +
        "- This movement does not depend on the direction of the stimulus, unlike a tropic movement.",
      table: {
        columns: ["Basis", "Sensitive plant", "Tropic movement (shoot towards light)"],
        rows: [
          { cells: ["Growth involved?", "No", "Yes"] },
          { cells: ["Speed", "Quick", "Slow"] },
          {
            cells: ["Direction of stimulus", "Does not matter", "Decides the direction of growth"],
            pyqExampleId: "2c7dda95-c0ac-4a6a-9c01-5e52573ad0fb",
          },
          {
            cells: ["How it happens", "Cells lose or gain water and change shape", "Auxin makes cells on one side grow longer"],
            noteAmber: "Board 2025: the leaves fold because of a change in the amount of water in the cells.",
          },
        ],
      },
      practiceSet: [
        { prompt: "How is the stimulus of touch communicated in a sensitive plant?", answer: "From cell to cell by electrical-chemical means" },
        { prompt: "Is there any growth when the leaves of a touch-me-not fold?", answer: "No" },
        { prompt: "How does the movement of a sensitive plant differ from the movement of our legs?", answer: "Plant cells change shape by changing their water content; our muscle cells use proteins that change shape and arrangement" },
      ],
      pyqExampleId: "90ca5f09-07ed-4c26-afde-25ef63b709eb",
      traps: [
        {
          title: "Calling it a hormonal effect",
          body: "The folding is due to a change in the water in the cells, not a hormone (board 2025).",
        },
        {
          title: "Calling it a tropism",
          body: "It is a non-directional, non-growth movement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsco-plant-hormones",
      name: "Plant hormones",
      intuition:
        "Plants coordinate with chemicals that diffuse from cell to cell. Three of the four in the book help growth in different ways, and one, abscisic acid, puts on the brakes.",
      definition:
        "- **Plant hormones** are chemical compounds that help coordinate **growth, development and responses** to the environment. They are made at places away from where they act and simply **diffuse** to the area of action.\n" +
        "- **Auxin**: made at the shoot tip, makes cells **grow longer**; controls phototropism.\n" +
        "- **Gibberellins**: help the **growth of the stem**.\n" +
        "- **Cytokinins**: promote **cell division**; present in greater concentration in areas of **rapid cell division**, such as **fruits and seeds**.\n" +
        "- **Abscisic acid**: **inhibits growth**; its effects include the **wilting of leaves** (and their falling).",
      table: {
        columns: ["Hormone", "Effect", "Promotes or inhibits"],
        rows: [
          { cells: ["Auxin", "Cell elongation; bending towards light", "Promotes"] },
          { cells: ["Gibberellins", "Growth of the stem", "Promotes"] },
          {
            cells: ["Cytokinins", "Cell division, in fruits and seeds", "Promotes"],
            pyqExampleId: "747d5321-e4e2-4b78-80e2-b59e308ed471",
          },
          {
            cells: ["Abscisic acid", "Inhibits growth; wilting of leaves", "Inhibits"],
            noteAmber: "The one growth inhibitor in the chapter (board 2024).",
            pyqExampleId: "8d61c4e2-2891-43c8-aaa8-325f5c7f5d4b",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which plant hormone promotes cell division?", answer: "Cytokinin" },
        { prompt: "Name a plant hormone that inhibits growth.", answer: "Abscisic acid" },
        { prompt: "Name a plant hormone that promotes the growth of the stem.", answer: "Gibberellin" },
        { prompt: "How does chemical coordination occur in plants?", answer: "Plant hormones made in one part diffuse to the area of action and control growth and responses" },
      ],
      pyqExampleId: "aded0bc0-fed9-406a-b441-db51bf7dd530",
      traps: [
        {
          title: "Mixing animal and plant hormones",
          body: "Insulin, thyroxin, oestrogen and adrenaline are animal hormones; the plant hormone in such a list is the cytokinin (or auxin).",
        },
        {
          title: "Cytokinin for stomata or stem growth",
          body: "Cytokinin promotes cell division; stem growth is gibberellins (boards 2023 and 2026).",
        },
      ],
    },
  ],
};
