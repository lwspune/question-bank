import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EY_DISPERSION_NOTE: SubtopicNote = {
  subtopicName: "Dispersion of White Light",
  title: "Dispersion of White Light and the Rainbow",
  oneLineDefinition:
    "A glass prism splits white light into a band of seven colours, violet bent the most and red the least, because each colour bends by a different amount; raindrops do the same to sunlight and make a rainbow.",
  whyItMatters:
    "31 questions, every one from the board papers. Dispersion and the rainbow were each asked every year from 2023 to 2026: define dispersion and give its cause, draw the spectrum from a prism, place violet and red correctly, and draw the rainbow in a raindrop marking where light is dispersed, reflected and refracted.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsey-dispersion",
      name: "Dispersion by a prism and the spectrum",
      intuition:
        "All colours travel at the same speed in vacuum, but inside glass violet is slowed the most and red the least. So at each face violet is bent the most, and the colours fan out.",
      definition:
        "- **Dispersion**: the **splitting of white light into its component colours**. The band of colours is the **spectrum**: **VIBGYOR** (violet, indigo, blue, green, yellow, orange, red).\n" +
        "- **Cause:** different colours **bend through different angles** with respect to the incident ray. **Red bends the least, violet the most.** Glass has its **smallest refractive index for red** and its largest for violet.\n" +
        "- On a screen below a prism with its apex up, the order from **top to bottom** is **red to violet**: red, orange, yellow, green, blue, indigo, violet.\n" +
        "- Any colour lower in VIBGYOR order deviates more: green deviates more than orange, blue more than yellow.\n" +
        "- **Newton's recombination:** place a **second identical prism, inverted** with respect to the first. The colours recombine and **white light** emerges, which shows that **sunlight is made of seven colours**.\n" +
        "- The cause is **refraction** of different colours by different amounts, not scattering.",
      formula: {
        label: "Order of the spectrum (least to most deviated)",
        latex: "\\text{Red} < \\text{Orange} < \\text{Yellow} < \\text{Green} < \\text{Blue} < \\text{Indigo} < \\text{Violet}",
      },
      authoredExample: {
        prompt: "White light passes through a prism with its apex at the top. Which colour is at the top of the spectrum on the screen, and why?",
        steps: [
          "A prism bends every colour towards its base, that is downwards here.",
          "Red is bent the least, so it stays highest.",
          "Violet is bent the most, so it is at the bottom.",
        ],
        answer: "Red at the top (bent least), violet at the bottom",
      },
      selfCheckExample: {
        prompt: "For which colour is the refractive index of glass the least?",
        steps: [
          "The colour that bends the least has the smallest refractive index.",
        ],
        answer: "Red",
      },
      practiceSet: [
        { prompt: "Define dispersion of white light.", answer: "The splitting of white light into its component colours" },
        { prompt: "Which colour bends the most in a glass prism?", answer: "Violet" },
        { prompt: "How would you show that sunlight is made of seven colours?", answer: "Place a second identical prism inverted behind the first; the spectrum recombines into white light" },
        { prompt: "Which deviates more: green or orange light?", answer: "Green" },
      ],
      pyqExampleId: "12fb044d-4751-41d0-9529-fb0c5e4a60da",
      traps: [
        {
          title: "Putting violet at the top",
          body: "With the apex up, red is at the top and violet at the bottom: Red, Yellow, Green, Blue, Violet from top to bottom (board 2026).",
        },
        {
          title: "Blaming scattering",
          body: "Red bends least and violet most because of refraction by different amounts, not scattering. The 2026 assertion-reason with 'scattering' in the reason has a false reason.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsey-rainbow",
      name: "The rainbow: a spectrum in the sky",
      intuition:
        "Each raindrop is a tiny prism with a mirror at the back. Sunlight goes in, splits into colours, bounces off the back of the drop and comes out spread into a band.",
      definition:
        "- A **rainbow** is a **natural spectrum** in the sky after a rain shower, caused by **dispersion of sunlight by tiny water droplets** in the atmosphere.\n" +
        "- It is always seen in the direction **opposite to the sun**: the **sun must be behind the observer**, and there must be **water droplets in the air**. That is why it appears after rain.\n" +
        "- In each droplet, sunlight is: (1) **refracted and dispersed** on entering, (2) **internally reflected** at the back, (3) **refracted again** on coming out towards the observer.\n" +
        "- So the phenomena are **refraction, dispersion and internal reflection**. Scattering plays no part.\n" +
        "- A spectrum can also be seen on a sunny day through a **waterfall or a fountain** with the sun behind you.",
      formula: {
        label: "Inside a raindrop",
        latex: "\\text{refraction + dispersion} \\rightarrow \\text{internal reflection} \\rightarrow \\text{refraction}",
      },
      authoredExample: {
        prompt: "On a rainbow diagram, where should you mark (a) dispersion, (b) internal reflection, (c) the final refraction?",
        steps: [
          "(a) Where the sunlight enters the front of the drop: it refracts and splits into colours.",
          "(b) At the back surface of the drop: the colours are reflected inside.",
          "(c) Where the light leaves the drop: it refracts again towards the observer.",
        ],
        answer: "(a) entry point, (b) back of the drop, (c) exit point",
      },
      selfCheckExample: {
        prompt: "Why do we see a rainbow only after rainfall, and only with the sun behind us?",
        steps: [
          "The droplets that act as prisms are in the air just after rain.",
          "The light comes back towards the sun's side after internal reflection.",
        ],
        answer: "Rain leaves water droplets in the air; the reflected, dispersed light returns towards an observer facing away from the sun",
      },
      practiceSet: [
        { prompt: "Name the phenomena involved in the formation of a rainbow.", answer: "Refraction, dispersion and internal reflection" },
        { prompt: "List two conditions needed to see a rainbow.", answer: "Water droplets in the air; the sun behind the observer" },
        { prompt: "What acts as a prism in a rainbow?", answer: "Tiny water droplets" },
        { prompt: "Give one more place where a natural spectrum can be seen.", answer: "A waterfall or fountain in sunlight" },
      ],
      pyqExampleId: "6323f376-e657-49b4-8d81-78e764a5837d",
      traps: [
        {
          title: "Rainbow with the sun overhead",
          body: "A rainbow needs the sun behind the observer, not overhead; the 2024 assertion-reason that says 'sun is overhead' has a false reason.",
        },
        {
          title: "Adding scattering or total internal reflection",
          body: "The three phenomena are refraction, dispersion and internal reflection; options with scattering are wrong (board 2023 and 2024).",
        },
      ],
    },
  ],
};
