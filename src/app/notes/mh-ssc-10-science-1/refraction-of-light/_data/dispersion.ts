import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_RL_DISPERSION_NOTE: SubtopicNote = {
  subtopicName: "Dispersion of Light",
  title: "Dispersion of Light and the Spectrum",
  oneLineDefinition:
    "White light splits into seven colours when it passes through a prism, because the refractive index of a medium is different for different colours; red bends the least and violet the most.",
  whyItMatters:
    "5 questions, all from board papers: how a spectrum is formed (2016), the wavelength of red light (2020, 2023) and of violet light (2026), and the colour deviated the least by a prism (2022).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-rl-spectrum",
      name: "Dispersion and the order of colours",
      intuition:
        "Each colour in sunlight slows down by a slightly different amount in glass, so each bends by a slightly different angle. The colours that were travelling together fan out into a band.",
      definition:
        "- **Dispersion of light:** the separation of light into its **component colours** while passing through a medium.\n" +
        "- In vacuum, light of all frequencies has the same velocity. In a medium the velocity **depends on the frequency**, so different colours travel with different velocities and the **refractive index is different for different colours**.\n" +
        "- So white light entering glass refracts through a **different angle for each colour**, and emerges as a **spectrum of seven colours**: violet, indigo, blue, green, yellow, orange, red.\n" +
        "- **Red bends the least, violet bends the most.**\n" +
        "- **Sir Isaac Newton** was the first to use a glass prism to obtain the Sun's spectrum.\n" +
        "- Looking through a plastic scale while turning it, or a chandelier's glass prisms, also shows the colours.",
      table: {
        columns: ["Colour", "Bending in a prism"],
        rows: [
          {
            cells: ["Red", "Least"],
            pyqExampleId: "3b65b251-7777-4988-8b9d-164aa55cb5ff",
            noteAmber: "Board 2022 MCQ: red is deviated the least, not violet.",
          },
          { cells: ["Violet", "Most"] },
          {
            cells: ["Order from the prism", "Violet, indigo, blue, green, yellow, orange, red"],
            pyqExampleId: "cdfa295f-b949-4f79-9a6e-1e63b09f8fbb",
            noteAmber: "Board 2016 asked to explain how a spectrum is formed.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why does white light split into colours on entering glass, when it does not split in vacuum?",
        steps: [
          "In vacuum all colours travel with the same velocity.",
          "In glass the velocity depends on the frequency, so the refractive index differs for each colour.",
          "Different refractive indices give different angles of refraction, so the colours separate.",
        ],
        answer: "In glass each colour has its own velocity and refractive index, so each bends through a different angle",
      },
      practiceSet: [
        { prompt: "Who first used a glass prism to obtain the Sun's spectrum?", answer: "Sir Isaac Newton" },
        { prompt: "Write the seven colours of the spectrum in the order a prism gives them.", answer: "Violet, indigo, blue, green, yellow, orange, red" },
      ],
      pyqExampleId: "3b65b251-7777-4988-8b9d-164aa55cb5ff",
      traps: [
        {
          title: "Violet bends the least",
          body: "Red bends the least and violet the most. Red has the longest wavelength, violet the shortest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-rl-wavelength",
      name: "Wavelengths of visible light",
      intuition:
        "Our eyes see only a narrow band of radiation, from about 400 nm to 700 nm. Where a wave sits in that band decides the colour we see.",
      definition:
        "- Light is **electromagnetic radiation**, and **wavelength** is an important property of radiation.\n" +
        "- Our eyes are sensitive to wavelengths **between 400 nm and 700 nm**; within this range different wavelengths look like different colours.\n" +
        "- **Red** has the **maximum** wavelength, close to **700 nm**. **Violet** has the **smallest**, close to **400 nm**.\n" +
        "- \\(1\\ \\text{nm} = 10^{-9}\\ \\text{m}\\).",
      table: {
        columns: ["Light", "Wavelength"],
        rows: [
          {
            cells: ["Red", "Close to 700 nm (the longest)"],
            pyqExampleId: "e5d4555c-de4c-40b8-bccb-7d1363d0571c",
            noteAmber: "Board 2020 (match) and 2023 (true or false) asked this.",
          },
          {
            cells: ["Violet", "Close to 400 nm (the shortest)"],
            pyqExampleId: "d632738b-8601-4d3c-ace7-3bcf7eeb5e30",
            noteAmber: "Board 2026 asked the wavelength of violet light.",
          },
          { cells: ["Range seen by the eye", "400 nm to 700 nm"] },
        ],
      },
      practiceSet: [
        { prompt: "Express 500 nm in metre.", answer: "\\(500 \\times 10^{-9}\\ \\text{m} = 5 \\times 10^{-7}\\ \\text{m}\\)" },
        { prompt: "Between which wavelengths are our eyes sensitive?", answer: "400 nm and 700 nm" },
      ],
      pyqExampleId: "d632738b-8601-4d3c-ace7-3bcf7eeb5e30",
      traps: [
        {
          title: "Red at 400 nm",
          body: "Red is near 700 nm and violet near 400 nm. The colour that bends the least has the longest wavelength.",
        },
      ],
    },
  ],
};
