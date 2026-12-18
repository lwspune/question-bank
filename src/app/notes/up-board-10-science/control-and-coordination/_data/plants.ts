import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CO_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Coordination in Plants",
  title: "Coordination in Plants",
  oneLineDefinition:
    "Plants have no nerves, yet they respond: the touch-me-not folds at once by changing the water in its cells, shoots and roots slowly grow towards or away from light, gravity and water, and plant hormones control growth.",
  whyItMatters:
    "13 questions. Coordination or movement in plants with examples is a long answer or note asked four times in 2025, geotropism a note twice in 2026, and auxin a note in 2025. Six MCQs ask which is or is not a plant hormone, what cytokinin does, and which hormone wilts leaves.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsco-plant-movement",
      name: "Two kinds of movement in plants",
      intuition:
        "Plants move in two ways. One is fast and needs no growth: a touch-me-not leaf drooping in a second. The other is slow and IS growth: a shoot leaning towards a window over a few days.",
      definition:
        "- Plants have no nervous system or muscles. They coordinate with **electrical-chemical signals** from cell to cell and with **plant hormones**.\n" +
        "- **Immediate response, not growth:** the leaves of the **touch-me-not** (Mimosa pudica, chhui-mui) fold and droop when touched. The message passes from cell to cell electrically and chemically, and the cells change shape by changing the amount of water in them.\n" +
        "- **Movement due to growth (tropism):** slow growth towards or away from a stimulus. Growth towards it is positive, away from it negative.",
      table: {
        columns: ["Tropism", "Stimulus", "Example"],
        rows: [
          { cells: ["Phototropism", "Light", "Shoot bends towards light; root away from it"] },
          { cells: ["Geotropism", "Gravity", "Root grows down; shoot grows up"] },
          { cells: ["Hydrotropism", "Water", "Roots grow towards water"] },
          { cells: ["Chemotropism", "Chemicals", "Pollen tube grows towards the ovule"] },
          { cells: ["Thigmotropism", "Touch", "Pea tendrils coil round a support"] },
        ],
      },
      practiceSet: [
        { prompt: "How do the leaves of the touch-me-not fold without growing?", answer: "Their cells change shape by changing the amount of water in them" },
        { prompt: "Name the movement of a pollen tube towards the ovule.", answer: "Chemotropism" },
        { prompt: "Is the bending of a shoot towards light fast or slow, and why?", answer: "Slow: it is due to growth" },
      ],
      pyqExampleId: "be607a47-4a88-4f88-b46f-3a8802b04395",
      traps: [
        {
          title: "Touch-me-not as a tropism",
          body: "The folding of touch-me-not leaves is NOT growth and has no direction; it is an immediate response. Tropisms are slow and directional.",
        },
        {
          title: "Only one kind of movement",
          body: "\"Describe coordination in plants\" wants both kinds, with an example of each, and the plant hormones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsco-geotropism",
      name: "Geotropism",
      intuition:
        "Lay a potted seedling on its side and wait a few days. The shoot turns to grow up and the root turns to grow down. Each part knows which way is down, because it feels gravity.",
      definition:
        "- **Geotropism:** growth of a plant part in response to gravity.\n" +
        "- **Roots are positively geotropic:** they grow downwards, towards gravity. **Shoots are negatively geotropic:** they grow upwards, away from it.\n" +
        "- The bending is caused by unequal growth on the two sides, controlled by auxin.\n" +
        "- **Importance:** roots go deep to fix the plant and reach water and minerals; shoots rise towards light and air.",
      table: {
        columns: ["Part", "Grows", "Geotropism"],
        rows: [
          { cells: ["Root", "Downwards, towards gravity", "Positive"] },
          { cells: ["Shoot", "Upwards, away from gravity", "Negative"] },
        ],
      },
      practiceSet: [
        { prompt: "Are shoots positively or negatively geotropic?", answer: "Negatively: they grow away from gravity" },
        { prompt: "What happens to the root of a seedling laid on its side?", answer: "It bends and grows downwards" },
        { prompt: "Why is positive geotropism useful to roots?", answer: "It takes them deep to anchor the plant and reach water and minerals" },
      ],
      pyqExampleId: "600ba07d-a38e-4ea0-a331-0a33526d972a",
      traps: [
        {
          title: "Shoots as positively geotropic",
          body: "Shoots grow AWAY from gravity: negatively geotropic. They are positively PHOTOtropic.",
        },
        {
          title: "Geotropism confused with phototropism",
          body: "Geo means earth (gravity); photo means light. A seedling in the dark still shows geotropism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsco-plant-hormones",
      name: "Plant hormones",
      intuition:
        "Plant hormones are the plant's chemical messages: some say grow longer, some say divide, and one says stop growing. Where a hormone gathers decides which way a shoot bends.",
      definition:
        "- **Auxin** is made at the shoot tip and makes cells grow longer. When light falls from one side, auxin moves to the **shaded side**; cells there grow longer, so the shoot bends towards the light.\n" +
        "- Other uses of auxin: rooting stem cuttings, fruit growth, stopping early fall of leaves and fruits; synthetic auxin (2,4-D) is a weed killer.\n" +
        "- Insulin, thyroxine, oestrogen and adrenaline are ANIMAL hormones, not plant hormones.",
      table: {
        columns: ["Hormone", "Effect"],
        rows: [
          { cells: ["Auxin", "Cell elongation; bending towards light"] },
          { cells: ["Gibberellin", "Growth of the stem"] },
          { cells: ["Cytokinin", "Cell division; plenty in fruits and seeds"] },
          { cells: ["Abscisic acid", "Inhibits growth; wilting of leaves"] },
        ],
      },
      practiceSet: [
        { prompt: "Where is auxin made?", answer: "At the tip of the shoot" },
        { prompt: "Which plant hormone promotes cell division?", answer: "Cytokinin" },
        { prompt: "Which plant hormone inhibits growth?", answer: "Abscisic acid" },
      ],
      pyqExampleId: "c1f0d90a-40b5-4387-ba9d-feeb9ef2bfc1",
      traps: [
        {
          title: "Animal hormones in the plant list",
          body: "Thyroxine and insulin are animal hormones. The \"not a plant hormone\" MCQs hide one among auxin, gibberellin and cytokinin.",
        },
        {
          title: "Auxin on the lit side",
          body: "Auxin moves AWAY from light, to the shaded side. That side grows longer, so the shoot bends towards the light.",
        },
      ],
    },
  ],
};
