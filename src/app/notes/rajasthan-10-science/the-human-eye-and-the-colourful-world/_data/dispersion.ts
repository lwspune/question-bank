import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EY_DISPERSION_NOTE: SubtopicNote = {
  subtopicName: "Dispersion of White Light",
  title: "Dispersion of White Light",
  oneLineDefinition:
    "A glass prism splits white light into a band of seven colours, VIBGYOR, because each colour bends through a different angle: red the least and violet the most; a rainbow is the same splitting done by raindrops.",
  whyItMatters:
    "2 questions, both one-mark MCQs: the name of the splitting of white light into its seven colours (2026) and the colour that is deviated least (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsey-split-light",
      name: "Dispersion and the spectrum",
      intuition:
        "White light is not one colour but a mixture of seven. Inside a prism the colours travel at slightly different bends, so they leave the prism along different paths and spread out on a screen. Put a second prism upside down after the first, and the colours join back into white.",
      definition:
        "- **Dispersion:** the splitting of light into its component colours.\n" +
        "- **Spectrum:** the band of coloured components of a light beam. Its colours, in order, are violet, indigo, blue, green, yellow, orange and red (**VIBGYOR**).\n" +
        "- **Isaac Newton** first used a glass prism to get the spectrum of sunlight. A second, identical prism placed inverted recombined the colours into white light, which showed that sunlight is made of seven colours.\n" +
        "- Any light that gives a spectrum like that of sunlight is called white light.",
      formula: {
        label: "Order of colours in the spectrum",
        latex: "\\text{V} \\; \\text{I} \\; \\text{B} \\; \\text{G} \\; \\text{Y} \\; \\text{O} \\; \\text{R}",
      },
      authoredExample: {
        prompt: "A narrow beam of sunlight falls on a prism and a band of colours appears on a white screen. A second identical prism is then placed upside down in the path of the band. What is seen, and what does it prove?",
        steps: [
          "The first prism disperses sunlight into its seven colours.",
          "The inverted second prism bends each colour back the other way, so the colours recombine.",
          "A beam of white light comes out of the second prism.",
        ],
        answer: "White light is seen again; it proves that sunlight is made up of seven colours",
      },
      selfCheckExample: {
        prompt: "Write the colours of the spectrum in order and say what VIBGYOR stands for.",
        steps: [
          "Each letter is the first letter of one colour.",
          "Violet, Indigo, Blue, Green, Yellow, Orange, Red.",
        ],
        answer: "Violet, indigo, blue, green, yellow, orange, red",
      },
      practiceSet: [
        { prompt: "What is a spectrum?", answer: "The band of coloured components of a beam of light" },
        { prompt: "Who first used a glass prism to obtain the spectrum of sunlight?", answer: "Isaac Newton" },
        { prompt: "How many colours does white light give in a spectrum?", answer: "Seven" },
      ],
      pyqExampleId: "ac8589ef-1f81-43d7-8cc8-caaf3415b9ce",
      traps: [
        {
          title: "Calling the splitting refraction",
          body: "Refraction is the bending; dispersion is the splitting into colours that happens because each colour bends differently. The MCQ wants dispersion.",
        },
        {
          title: "Scattering in place of dispersion",
          body: "Scattering is light thrown in all directions by tiny particles, as in the blue sky. A prism splitting light is dispersion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsey-bend-order",
      name: "Which colour bends most, and the rainbow",
      intuition:
        "On the screen the colours always come out in the same order, with red nearest the direction the light came from and violet farthest. That order tells you how much each colour bent: red the least, violet the most. Raindrops sort sunlight the same way, and you get a rainbow.",
      definition:
        "- Different colours bend through different angles with respect to the incident ray. **Red light bends the least; violet bends the most.**\n" +
        "- **Rainbow:** a natural spectrum in the sky after a rain shower, caused by dispersion of sunlight by tiny water droplets.\n" +
        "- Each droplet acts like a small prism: it refracts and disperses the sunlight, reflects it internally, and refracts it again as it comes out.\n" +
        "- A rainbow always forms in the direction **opposite to the Sun**. It can also be seen through a waterfall or a fountain with the Sun behind you.",
      table: {
        columns: ["Colour", "Bending in a prism", "Place in VIBGYOR"],
        rows: [
          { cells: ["Violet", "Bends the most", "First"] },
          { cells: ["Green", "In between", "Fourth"] },
          { cells: ["Red", "Bends the least", "Last"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a rainbow caused by dispersion or by scattering of sunlight?", answer: "By dispersion, in tiny water droplets" },
        { prompt: "In which direction from the Sun is a rainbow seen?", answer: "Opposite to the Sun" },
        { prompt: "Name the three things that happen to sunlight in a raindrop to form a rainbow.", answer: "Refraction with dispersion, internal reflection, and refraction again as it leaves" },
      ],
      pyqExampleId: "6ed0f83a-c18f-43ff-a284-9521a2d1100d",
      traps: [
        {
          title: "Red bends the most",
          body: "It is the reverse: red bends the least and violet the most.",
        },
        {
          title: "Looking for a rainbow towards the Sun",
          body: "A rainbow forms opposite to the Sun, so you see it with the Sun behind you.",
        },
      ],
    },
  ],
};
