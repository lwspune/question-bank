import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EY_DISPERSION_NOTE: SubtopicNote = {
  subtopicName: "Dispersion of White Light",
  title: "Dispersion by a Prism and the Rainbow",
  oneLineDefinition:
    "Glass and water bend each colour of white light by a different amount, so a prism splits white light into a band of seven colours with red bent least and violet most, and raindrops do the same to make a rainbow.",
  whyItMatters:
    "3 questions, all MCQs. In 2024 one asked why a rainbow is colourful and another what happens when white light first enters a glass slab at an angle. In 2026 an MCQ asked which colour a prism deviates least.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsey-prism",
      name: "Dispersion of white light by a glass prism",
      intuition:
        "White light is a crowd of colours walking together. At the face of a prism each colour turns by its own amount, violet turning most and red least, so the crowd spreads out into a band you can see.",
      definition:
        "- **Dispersion** is the splitting of white light into its component colours.\n" +
        "- It happens because the different colours **bend through different angles** on refraction.\n" +
        "- A glass prism splits white light into a band of colours called a **spectrum**. In order the colours are **Violet, Indigo, Blue, Green, Yellow, Orange, Red**: remember **VIBGYOR**.\n" +
        "- **Red bends the least** and **violet bends the most**. With the prism standing on its base, red is at the top of the band on the screen and violet at the bottom.\n" +
        "- Newton used a second, **inverted** prism to recombine the spectrum into white light. This showed that sunlight is made of seven colours.\n" +
        "- In a **glass slab** the colours do spread on entering, but the second face bends each colour back by the same amount, so they come out **parallel** and no spectrum is seen. A prism's two faces are not parallel, so the colours stay apart.",
      table: {
        columns: ["Colour", "Bending in a prism", "Place in the spectrum"],
        rows: [
          {
            cells: ["Red", "Least", "Top of the band"],
            noteAmber: "Board 2026 MCQ: red is deviated the least by a glass prism.",
            pyqExampleId: "508244a0-c355-4a89-90d2-9a062b349f5c",
          },
          { cells: ["Yellow and green", "In between", "Middle of the band"] },
          { cells: ["Violet", "Most", "Bottom of the band"] },
        ],
      },
      practiceSet: [
        { prompt: "Which colour is bent the most when white light passes through a prism?", answer: "Violet" },
        { prompt: "What is the band of coloured light formed by a prism called?", answer: "A spectrum" },
        { prompt: "Why is no spectrum seen after white light passes through a glass slab?", answer: "The two faces are parallel, so the colours bend back by the same amount and come out parallel, recombining" },
      ],
      pyqExampleId: "508244a0-c355-4a89-90d2-9a062b349f5c",
      traps: [
        {
          title: "Red and violet swapped",
          body: "Red bends LEAST and violet MOST. Write the spectrum from the top as VIBGYOR read backwards: red at the top, violet at the bottom.",
        },
        {
          title: "Dispersion explained as reflection",
          body: "Dispersion comes from REFRACTION, with each colour bent through its own angle. Reflection does not split white light.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsey-rainbow",
      name: "The rainbow",
      intuition:
        "After a shower, the air is full of tiny drops of water. Each drop is a little prism that bends, splits and turns sunlight back towards you, so the sky in front of you fills with colour.",
      definition:
        "- A **rainbow** is a natural spectrum seen in the sky after a rain shower.\n" +
        "- It is caused by the **dispersion of sunlight by tiny water droplets** in the air. Each droplet acts like a small prism.\n" +
        "- In each droplet sunlight is **refracted and dispersed** on entering, then **reflected internally**, and finally **refracted again** as it comes out towards the eye.\n" +
        "- A rainbow is always seen in the direction **opposite to the Sun**: the Sun must be behind you.\n" +
        "- You can also see one on a sunny day through a fine spray from a waterfall or a fountain, with the Sun behind you.",
      table: {
        columns: ["Step in a raindrop", "What happens to the light"],
        rows: [
          { cells: ["Entering the drop", "Refraction and dispersion into colours"] },
          { cells: ["At the back of the drop", "Internal reflection"] },
          { cells: ["Leaving the drop", "Refraction again, towards the eye"] },
        ],
      },
      practiceSet: [
        { prompt: "In which direction must you look to see a rainbow?", answer: "Away from the Sun, with the Sun behind you" },
        { prompt: "Inside a raindrop, what turns the coloured light back towards the observer?", answer: "Internal reflection at the back of the drop" },
        { prompt: "What acts as the prism when a rainbow forms?", answer: "Tiny water droplets in the air" },
      ],
      pyqExampleId: "6eded2d5-4674-4d5f-b749-f5cbd645df6e",
      traps: [
        {
          title: "Air given the credit",
          body: "The rainbow is made by WATER droplets, not by air. Air molecules scatter light (the blue sky); they do not make a rainbow.",
        },
        {
          title: "Rainbow looked for towards the Sun",
          body: "A rainbow forms opposite the Sun. Facing the Sun you will not see it.",
        },
      ],
    },
  ],
};
