import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CO_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Coordination in Plants",
  title: "Plant Movements and Plant Hormones",
  oneLineDefinition:
    "Plants have no nerves or muscles; they respond by quick movements without growth or by slow, directional growth called tropism, controlled by hormones such as auxin, gibberellins, cytokinins and abscisic acid.",
  whyItMatters:
    "4 questions. A 2023 answer asked the role of abscisic acid. 2025 asked how auxins make a tendril coil round a support. In 2026 an MCQ on a diagram asked what kind of response a tendril shows, and a written answer asked two hormones that help stem growth and one that stops growth.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsco-tropisms",
      name: "Movements in plants and the kinds of tropism",
      intuition:
        "A plant cannot walk to the light or to water. Instead it grows a little more on one side, so over days the shoot bends to the window and the root goes down to the wet soil.",
      definition:
        "- Plants have **no nervous system and no muscles**, but they still respond to stimuli.\n" +
        "- **Movement without growth:** the leaves of the sensitive plant (touch-me-not) fold at once when touched. Cells pass the information on and change shape by changing the water in them. This is quick and does not depend on direction.\n" +
        "- **Movement due to growth:** the plant grows in a particular direction in response to a stimulus. This **directional** growth movement is a **tropism**. It can be towards the stimulus (positive) or away from it (negative).\n" +
        "- **Tendrils** are sensitive to touch. The part of the tendril touching the support grows **more slowly** than the part away from it, so the tendril circles the support and clings to it. This response to touch is **thigmotropism**.\n" +
        "- **How auxin bends a shoot:** auxin is made at the shoot tip. With light from one side, it moves to the **shady side**, the cells there grow longer, and the shoot bends **towards the light**.",
      table: {
        columns: ["Tropism", "Stimulus", "Example"],
        rows: [
          { cells: ["Phototropism", "Light", "The shoot bends towards light (positive); the root bends away"] },
          { cells: ["Geotropism", "Gravity", "The root grows down (positive); the shoot grows up"] },
          { cells: ["Hydrotropism", "Water", "The root grows towards water"] },
          { cells: ["Chemotropism", "Chemicals", "The pollen tube grows towards the ovule"] },
          {
            cells: ["Thigmotropism", "Touch", "A tendril coils round a support"],
            noteAmber: "Board 2026 asked this response of a tendril; 2025 asked how auxin makes it happen.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the tropism shown when a root grows downwards into the soil.", answer: "Positive geotropism" },
        { prompt: "Is the folding of touch-me-not leaves a tropism? Give a reason.", answer: "No. It is a quick movement without growth and does not depend on direction." },
        { prompt: "On which side of a shoot lit from one side does auxin collect?", answer: "On the shady side, away from the light" },
      ],
      pyqExampleId: "cf80b45e-456c-4d94-875e-2830c2168492",
      traps: [
        {
          title: "The touching side said to grow faster",
          body: "The side of the tendril touching the support grows more slowly. The far side grows faster, and that is why the tendril wraps round.",
        },
        {
          title: "Touch-me-not folding called a tropism",
          body: "A tropism is a directional growth movement. The sensitive plant moves at once, with no growth, so it is not a tropism.",
        },
        {
          title: "Auxin placed on the lit side",
          body: "Auxin moves away from light to the shady side. Those cells grow longer, so the shoot bends towards the light.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsco-plant-hormones",
      name: "Plant hormones that help or stop growth",
      intuition:
        "Plant hormones are chemical messages. Three of them say \"grow\" in different ways, and one, abscisic acid, says \"stop\".",
      definition:
        "- **Plant hormones (phytohormones)** are chemical substances made in plants that coordinate their growth, development and responses to the surroundings.\n" +
        "- **Hormones that promote growth:** auxins, gibberellins and cytokinins.\n" +
        "- **Hormone that inhibits growth:** abscisic acid. Its effects include the wilting of leaves.",
      table: {
        columns: ["Hormone", "What it does"],
        rows: [
          { cells: ["Auxin", "Made at the shoot tip; helps cells grow longer, so the shoot bends towards light"] },
          { cells: ["Gibberellins", "Like auxins, help in the growth of the stem"] },
          { cells: ["Cytokinins", "Promote cell division; found more in fruits and seeds, where cells divide fast"] },
          {
            cells: ["Abscisic acid", "Inhibits growth; causes wilting of leaves"],
            noteAmber: "Board 2023 asked its role; 2026 asked a hormone that stops growth.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the plant hormone that promotes cell division.", answer: "Cytokinin" },
        { prompt: "Which plant hormone causes the wilting of leaves?", answer: "Abscisic acid" },
        { prompt: "Name three plant hormones that promote growth.", answer: "Auxins, gibberellins and cytokinins" },
      ],
      pyqExampleId: "7d76619a-b942-4900-9916-0c1f1da25176",
      traps: [
        {
          title: "Abscisic acid listed as a growth hormone",
          body: "Abscisic acid stops growth. When a question asks for hormones that help growth, give auxins, gibberellins or cytokinins.",
        },
        {
          title: "Cytokinin named for stem growth",
          body: "For the growth of the stem write auxin and gibberellins. Cytokinins are known for cell division.",
        },
      ],
    },
  ],
};
