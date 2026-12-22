import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EY_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Scattering of Light",
  title: "Scattering of Light: Blue Sky and Red Signals",
  oneLineDefinition:
    "Tiny particles in the air throw light off in all directions, and the colour they scatter depends on their size: very fine particles scatter blue most, large ones scatter all colours alike, and red is scattered least.",
  whyItMatters:
    "2 questions: a 2024 MCQ on how the colour of scattered light depends on particle size, and in 2026 the colour of danger signal lights and why that colour is used.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsey-particle-size",
      name: "Particle size and the colour scattered",
      intuition:
        "A sunbeam entering a dusty room through a gap shows up as a bright path, because dust throws light sideways into your eyes. What colour the scattered light has depends only on how big the scattering particles are.",
      definition:
        "- The atmosphere holds smoke, tiny water droplets, dust and molecules of air. Light striking such fine particles is scattered, so the **path of the beam becomes visible**: the **Tyndall effect**.\n" +
        "- **Very fine particles** scatter mainly **blue** light (short wavelength).\n" +
        "- **Larger particles** scatter light of **longer wavelengths**.\n" +
        "- If the particles are **large enough**, all colours are scattered about equally and the scattered light looks **white**.",
      table: {
        columns: ["Size of particles", "Light scattered", "Example"],
        rows: [
          { cells: ["Very fine (smaller than the wavelength of light)", "Mainly blue", "Air molecules: blue sky"] },
          { cells: ["Large enough", "All colours alike, so white", "Water droplets in clouds"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the Tyndall effect?", answer: "The path of a light beam becomes visible because fine particles in its way scatter the light" },
        { prompt: "Which colour do very fine particles scatter most?", answer: "Blue" },
        { prompt: "Name a natural example of the Tyndall effect.", answer: "Sunlight through the canopy of a dense forest, or a beam through a gap into a smoky room" },
      ],
      pyqExampleId: "d4f2d717-ed06-4463-ad9b-bb26f97b9a65",
      traps: [
        {
          title: "Big particles for blue",
          body: "Blue is scattered by VERY FINE particles. The bigger the particles, the longer the wavelength scattered, until large ones scatter every colour and the light looks white.",
        },
        {
          title: "Small particles scattering red",
          body: "Red is the colour scattered LEAST by fine particles. No MCQ option that pairs small particles with red can be right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsey-sky-signal",
      name: "Why the sky is blue and danger lights are red",
      intuition:
        "The same rule explains a blue sky and a red brake light. Air scatters blue away in every direction, so the sky glows blue; red is hardly scattered at all, so red light pushes straight through fog and smoke.",
      definition:
        "- The molecules of air are tinier than one **wavelength** of visible light. Particles that small scatter the **blue end** of the spectrum far more than the **red end**.\n" +
        "- Red light has a wavelength about **1.8 times** that of blue light.\n" +
        "- **Blue sky:** the blue light thrown about by the air comes to our eyes from every part of the sky. With no atmosphere nothing would scatter sunlight and the sky would look **dark**; people flying very high see a dark sky for this reason.\n" +
        "- **Danger signals are red:** red is **scattered least** by fog or smoke, so it can be seen in the same colour from a distance.",
      table: {
        columns: ["What we see", "Reason"],
        rows: [
          { cells: ["Clear sky looks blue", "Fine particles in air scatter blue more than red"] },
          { cells: ["Danger signal lights are red", "Red is scattered least by fog and smoke, so it is seen from far"] },
          { cells: ["Sky looks dark at very high altitude", "Scattering is not prominent there"] },
        ],
      },
      practiceSet: [
        { prompt: "How would the sky look if the earth had no atmosphere?", answer: "Dark, since there would be no scattering" },
        { prompt: "Why does the sky look dark to passengers flying very high?", answer: "Scattering is not prominent at such heights" },
        { prompt: "About how many times longer is the wavelength of red light than that of blue light?", answer: "About 1.8 times" },
      ],
      pyqExampleId: "43e43022-7f28-4139-b9a1-3a0a06615630",
      traps: [
        {
          title: "Red because it is scattered most",
          body: "It is the opposite: red is used for danger because it is scattered the LEAST, so it reaches far through fog and smoke without losing its colour.",
        },
        {
          title: "Blue sky from reflection",
          body: "The sky is blue because air SCATTERS blue light, not because it reflects the sea or anything else.",
        },
      ],
    },
  ],
};
