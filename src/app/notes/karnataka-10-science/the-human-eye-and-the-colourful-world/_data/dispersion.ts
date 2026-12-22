import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EY_DISPERSION_NOTE: SubtopicNote = {
  subtopicName: "Dispersion of White Light",
  title: "Dispersion, the Spectrum and the Rainbow",
  oneLineDefinition:
    "A prism splits white light into a band of seven colours because each colour bends by a different angle; a second, inverted prism joins them back, and raindrops do the same splitting in the sky to make a rainbow.",
  whyItMatters:
    "3 questions. The 2023 paper asked how a rainbow forms and which colour bends most and least, paired with accommodation of the eye lens. In 2024 it asked what the spectrum of white light is, with two effects of atmospheric refraction, and in 2025 Newton's experiment that recombines the spectrum.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsey-seven-colours",
      name: "The spectrum and Newton's two prisms",
      intuition:
        "Sunlight looks white, but a glass prism shows it is a crowd of colours walking together. Each colour takes a slightly different turn in the glass, so they come out side by side. Turn a second prism upside down and the crowd walks back together into white.",
      definition:
        "- **Dispersion:** the splitting of white light into its component colours.\n" +
        "- **Spectrum:** the band of coloured components of a light beam. For white light the order is **VIBGYOR**: violet, indigo, blue, green, yellow, orange, red.\n" +
        "- Different colours **bend through different angles** in the prism: **red bends the least, violet the most**.\n" +
        "- **Newton's experiment:** a second prism, **identical** to the first but placed **inverted**, received the spectrum. All the colours passed through it and a beam of **white light** came out of the other side.\n" +
        "- This showed that **sunlight is made up of seven colours**. Light that gives a spectrum like sunlight is called white light.",
      table: {
        columns: ["Step of Newton's experiment", "What is seen"],
        rows: [
          { cells: ["White light falls on the first prism", "It splits into a spectrum of seven colours"] },
          { cells: ["The spectrum enters a second identical prism, inverted", "The colours bend back the other way"] },
          { cells: ["Light leaves the second prism", "A beam of white light emerges"] },
          { cells: ["Conclusion", "White light is a mixture of seven colours"] },
        ],
      },
      practiceSet: [
        { prompt: "What did Newton find when he tried to split one colour of the spectrum further with another prism?", answer: "He could not get any more colours" },
        { prompt: "What does the word VIBGYOR help you remember?", answer: "The order of colours in the spectrum: violet, indigo, blue, green, yellow, orange, red" },
        { prompt: "Why does a prism split white light?", answer: "Each colour of light bends through a different angle in the glass" },
      ],
      pyqExampleId: "ef9bbbca-6e58-439c-a790-4d20a3938a61",
      traps: [
        {
          title: "Second prism the same way up",
          body: "Newton's second prism was INVERTED with respect to the first. Two prisms set the same way would only spread the colours further.",
        },
        {
          title: "Spectrum and dispersion mixed",
          body: "Dispersion is the PROCESS of splitting; the spectrum is the BAND of colours it produces. A definition question asks for one of them, so use the right word.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsey-rain-prism",
      name: "How a rainbow forms",
      intuition:
        "After a shower the air is full of tiny water drops, each a little prism. Stand with the sun at your back and the drops in front of you split the sunlight and send the colours back to your eye.",
      definition:
        "- A **rainbow** is a natural spectrum in the sky after a rain shower.\n" +
        "- It is always formed in the direction **opposite to the sun**.\n" +
        "- Tiny **water droplets** act like small **prisms**. Each drop **refracts and disperses** the sunlight as it enters, **reflects it internally**, and **refracts it again** as it comes out.\n" +
        "- Because of dispersion and internal reflection, different colours reach the eye.\n" +
        "- A rainbow can also be seen through a waterfall or a fountain on a sunny day, with the sun behind you.",
      table: {
        columns: ["Inside the raindrop", "What happens to light"],
        rows: [
          { cells: ["Light enters the drop", "Refraction and dispersion into colours"] },
          { cells: ["Light meets the back of the drop", "Internal reflection"] },
          { cells: ["Light leaves the drop", "Refraction again, towards the observer"] },
        ],
      },
      practiceSet: [
        { prompt: "In which direction from the sun is a rainbow seen?", answer: "In the direction opposite to the sun" },
        { prompt: "What acts as a prism when a rainbow forms?", answer: "Tiny water droplets in the air" },
        { prompt: "Name the three things that happen to sunlight inside a raindrop, in order.", answer: "First refraction with splitting into colours, then reflection inside the drop, then a second refraction on the way out" },
      ],
      pyqExampleId: "e5b17ccd-2dad-4afe-9791-a06f3d52db49",
      traps: [
        {
          title: "Leaving out internal reflection",
          body: "A rainbow answer with refraction only is incomplete. The light is refracted in, reflected INSIDE the drop, and refracted out.",
        },
        {
          title: "Facing the sun",
          body: "You see a rainbow with the sun BEHIND you, in the part of the sky opposite the sun.",
        },
      ],
    },
  ],
};
