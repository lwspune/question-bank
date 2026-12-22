import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EY_DISPERSION_NOTE: SubtopicNote = {
  subtopicName: "Dispersion of White Light",
  title: "Dispersion: Splitting White Light into Seven Colours",
  oneLineDefinition:
    "A glass prism splits white light into a band of seven colours, the spectrum, because each colour bends through a different angle: red the least and violet the most.",
  whyItMatters:
    "4 questions. Two blanks (2023 and 2025) want the word dispersion or the colour bent most, a 2026 true or false calls the splitting of light by the wrong name, and a 2023 written answer asks for dispersion explained with a diagram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsey-spectrum",
      name: "Dispersion and the spectrum",
      intuition:
        "Shine a torch through a glass prism onto a wall and you get a little strip of rainbow. Sunlight looks white, but it is a mixture of colours. The prism does not add colour; it only sends each colour along its own path, so they come apart.",
      definition:
        "- **Dispersion:** the splitting of white light into its component colours when it passes through a glass prism.\n" +
        "- **Why it happens:** different colours bend through **different angles** with respect to the incident ray as they pass through the prism.\n" +
        "- The coloured band on the screen is called the **spectrum**. Its colours, in order, are **VIBGYOR**: violet, indigo, blue, green, yellow, orange, red.\n" +
        "- **Diagram, in words:** draw a triangular prism, a ray of white light falling on one face, and on the far side a band of colours on a screen, with **red at the top** (bent least) and **violet at the bottom** (bent most). Label the prism, the white light, the screen and at least red and violet.\n" +
        "- **Newton's test:** a second identical prism placed **upside down** behind the first joins the colours back, and **white light** comes out.\n" +
        "- A **rainbow** is a natural spectrum: tiny raindrops split sunlight by dispersion and reflect it inside each drop.",
      formula: {
        label: "Colours of the spectrum, from the bottom of the band to the top",
        latex: "\\text{V} \\;\\; \\text{I} \\;\\; \\text{B} \\;\\; \\text{G} \\;\\; \\text{Y} \\;\\; \\text{O} \\;\\; \\text{R}",
      },
      authoredExample: {
        prompt: "Sunlight passes through a prism and falls on a white wall. A student says the prism has coloured the light. Is he right? Explain.",
        steps: [
          "Sunlight is already a mixture of seven colours.",
          "In the prism each colour bends through a different angle, so the colours leave along different paths.",
          "A second prism placed upside down joins them back into white light, which shows the colours were in the light from the start.",
        ],
        answer: "No. The prism only separates the colours already in white light; this is dispersion",
      },
      selfCheckExample: {
        prompt: "Write the colours of the spectrum in order, starting with the one that bends the least.",
        steps: [
          "The colour that bends least is red.",
          "Then come the others in the order they bend more and more.",
        ],
        answer: "Red, orange, yellow, green, blue, indigo, violet",
      },
      practiceSet: [
        { prompt: "What is the band of coloured light seen on the screen after a prism called?", answer: "The spectrum" },
        { prompt: "What comes out of two identical prisms when the second is placed upside down behind the first?", answer: "White light" },
        { prompt: "Name the natural spectrum seen in the sky after rain.", answer: "A rainbow" },
      ],
      pyqExampleId: "29d51f2f-6e29-4edc-8bad-7d086cfb63b7",
      traps: [
        {
          title: "A wrong name for the splitting",
          body: "The splitting of white light into colours is dispersion. Photosynthesis, reflection or scattering in a true or false statement makes it false.",
        },
        {
          title: "Diagram with violet on top",
          body: "Violet bends the most, so it lands lowest on the screen. Red bends the least and stays at the top. A swapped diagram loses its mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsey-violet-red",
      name: "Which colour bends least and which bends most",
      intuition:
        "Picture seven runners leaving a track at the same corner. Violet turns the sharpest and red turns the gentlest, and the rest fan out between them in the VIBGYOR order.",
      definition:
        "- **Red** is bent (deviated) the **least** by a prism.\n" +
        "- **Violet** is bent the **most**.\n" +
        "- The other colours lie in between, in the order of the spectrum: the closer a colour is to violet, the more it bends.\n" +
        "- So to compare any two colours, find their places in VIBGYOR.",
      formula: {
        label: "Deviation by a prism, from least to most",
        latex: "\\text{red} < \\text{orange} < \\text{yellow} < \\text{green} < \\text{blue} < \\text{indigo} < \\text{violet}",
      },
      authoredExample: {
        prompt: "Of yellow, indigo and orange, which is bent the least by a prism?",
        steps: [
          "Order from least to most bending: red, orange, yellow, green, blue, indigo, violet.",
          "Of the three colours given, orange comes first in this order.",
        ],
        answer: "Orange",
      },
      selfCheckExample: {
        prompt: "Green and blue light fall on the same prism. Which one comes out bent through the bigger angle?",
        steps: [
          "Green comes before blue in the order from red to violet.",
          "A colour nearer violet bends more.",
        ],
        answer: "Blue",
      },
      practiceSet: [
        { prompt: "Which colour is deviated the least by a glass prism?", answer: "Red" },
        { prompt: "Which colour lies between green and orange in the spectrum?", answer: "Yellow" },
        { prompt: "Does indigo bend more or less than blue?", answer: "More" },
      ],
      pyqExampleId: "3330be8d-1f14-4683-ad68-41378fd8ee40",
      traps: [
        {
          title: "Red bends the most",
          body: "Red is the least bent colour. Students who remember only that red is at one end of the band often put it at the wrong end.",
        },
        {
          title: "When red is not an option",
          body: "Then pick the colour that sits closest to red in VIBGYOR; that one bends least. In the same way, the one closest to violet bends most.",
        },
      ],
    },
  ],
};
