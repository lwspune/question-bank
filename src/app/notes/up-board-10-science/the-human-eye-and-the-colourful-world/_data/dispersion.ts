import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EY_DISPERSION_NOTE: SubtopicNote = {
  subtopicName: "Dispersion of White Light",
  title: "Dispersion of White Light and the Rainbow",
  oneLineDefinition:
    "A prism splits white light into seven colours because each colour bends by a different amount, red the least and violet the most; raindrops do the same to make a rainbow.",
  whyItMatters:
    "9 questions, nearly all MCQs, and most of them ask one thing: which colour is deviated most or least. The rest are two prisms placed opposite ways, the cause of a rainbow, and dispersion explained with a diagram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsey-dispersion",
      name: "Dispersion by a prism and the spectrum",
      intuition:
        "White light is a team of seven colours running together. In glass they run at slightly different speeds, so at the prism they part ways. Violet, the slowest in glass, turns the sharpest; red, the fastest, turns the least.",
      definition:
        "- **Dispersion:** the splitting of white light into its component colours when it passes through a prism.\n" +
        "- It happens because each colour travels at a **different speed in glass**, so each bends through a different angle.\n" +
        "- **Red** bends the **least** (longest wavelength); **violet** bends the **most** (shortest wavelength).\n" +
        "- The band of colours on a screen is the **spectrum**: **VIBGYOR**, with violet at the bottom and red at the top.\n" +
        "- **Newton's two prisms:** a second identical prism placed **upside down** bends each colour back by the same amount, and **white light** comes out.",
      formula: {
        label: "Order of deviation",
        latex: "\\text{Red} < \\text{Orange} < \\text{Yellow} < \\text{Green} < \\text{Blue} < \\text{Indigo} < \\text{Violet}",
      },
      authoredExample: {
        prompt: "Among orange, blue and green, which colour is deviated most by a prism, and which least?",
        steps: [
          "Deviation grows from red towards violet: R, O, Y, G, B, I, V.",
          "Of the three, blue comes last in this order, so it bends most.",
          "Orange comes first, so it bends least.",
        ],
        answer: "Most: blue. Least: orange",
      },
      practiceSet: [
        { prompt: "Which colour has the longest wavelength in visible light?", answer: "Red" },
        { prompt: "What comes out when white light passes through two identical prisms placed opposite ways?", answer: "White light" },
        { prompt: "What is the band of seven colours called?", answer: "The spectrum" },
      ],
      pyqExampleId: "ae823f5b-da26-4026-93ca-60caf328fc85",
      traps: [
        {
          title: "Red bends most",
          body: "Red has the longest wavelength and bends the least. Violet bends the most. Pick from the options by their place in VIBGYOR.",
        },
        {
          title: "Least among the options given",
          body: "If red is not an option, the least deviated is whichever given colour sits nearest red in the order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsey-rainbow",
      name: "The rainbow",
      intuition:
        "After rain, the air is full of tiny water drops, and each drop is a small prism with a mirror at its back. Sunlight goes in, splits into colours, bounces off the back of the drop and comes out towards you.",
      definition:
        "- A **rainbow** is a natural spectrum seen in the sky after a shower, always **opposite the Sun**.\n" +
        "- Each raindrop **refracts and disperses** sunlight as it enters, **reflects it internally** at the back, and **refracts** it again as it leaves.\n" +
        "- So a rainbow needs **dispersion and internal reflection** together, with refraction at each surface.",
      formula: {
        label: "Inside a raindrop",
        latex: "\\text{refraction + dispersion} \\rightarrow \\text{internal reflection} \\rightarrow \\text{refraction}",
      },
      authoredExample: {
        prompt: "You see a rainbow in the morning. In which part of the sky should you look for it?",
        steps: [
          "A rainbow forms opposite the Sun.",
          "In the morning the Sun is in the east.",
          "So the rainbow is in the west.",
        ],
        answer: "The western sky",
      },
      practiceSet: [
        { prompt: "What acts like a prism in the formation of a rainbow?", answer: "Tiny water droplets in the air" },
        { prompt: "Where must the Sun be for you to see a rainbow?", answer: "Behind you (the rainbow is opposite the Sun)" },
      ],
      pyqExampleId: "ea84af78-b2bc-47a9-8e30-86a06ed8e75f",
      traps: [
        {
          title: "Dispersion alone",
          body: "Dispersion explains the colours but not why they come back towards you. The reflection inside each drop is part of the answer.",
        },
      ],
    },
  ],
};
