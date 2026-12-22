import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EY_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Scattering of Light",
  title: "Scattering of Light",
  oneLineDefinition:
    "Tiny particles in the air throw light out in all directions, and the finest ones scatter blue light much more than red, which is why the clear sky is blue and danger signals are red.",
  whyItMatters:
    "2 questions, both Question 9 of their paper: why the clear sky is blue (2025) and why danger signals are red (2026). The 2023 paper also asked the danger-signal reason as part of its Question 19, filed on the atmospheric refraction page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsey-sky-blue",
      name: "Tyndall effect and the blue sky",
      intuition:
        "A beam of sunlight through a gap in the curtains shows dancing specks of dust, because each speck throws some light towards your eye. The air does the same with sunlight on a huge scale. Its molecules are so small that they throw out blue light far more than red, so blue light reaches us from every part of the sky.",
      definition:
        "- **Tyndall effect:** the scattering of light by colloidal particles, which makes the path of a beam visible. It is seen when a fine beam of sunlight enters a smoke-filled room through a small hole, or when sunlight passes through the canopy of a dense forest with mist.\n" +
        "- The colour of the scattered light depends on the size of the particles: **very fine particles scatter mainly blue light**; larger particles scatter longer wavelengths; large enough particles make the scattered light look white.\n" +
        "- **Blue sky:** air molecules and fine particles are smaller than the wavelength of visible light, so they scatter blue (shorter wavelength) much more strongly than red. The red light has a wavelength about 1.8 times that of blue. The scattered blue light enters our eyes.\n" +
        "- With no atmosphere there would be no scattering and the sky would look dark, as it does to passengers flying at very high altitudes.",
      formula: {
        label: "Scattering by very fine particles",
        latex: "\\text{shorter wavelength (blue)} \\Rightarrow \\text{scattered more}; \\quad \\text{longer wavelength (red)} \\Rightarrow \\text{scattered less}",
      },
      authoredExample: {
        prompt: "Why does the sky look dark to passengers in an aircraft flying at a very great height?",
        steps: [
          "The blue of the sky comes from sunlight scattered by air molecules and fine particles.",
          "At very great heights there is hardly any air, so scattering is not prominent.",
          "Little scattered light reaches the eye, so the sky looks dark.",
        ],
        answer: "At that height there is too little air to scatter sunlight, so the sky appears dark",
      },
      selfCheckExample: {
        prompt: "Name the effect that makes the path of a beam of sunlight visible in a smoke-filled room, and say what causes it.",
        steps: [
          "The smoke particles scatter the light towards our eyes.",
          "Scattering of light by colloidal particles is the Tyndall effect.",
        ],
        answer: "The Tyndall effect, caused by scattering of light by the smoke particles",
      },
      practiceSet: [
        { prompt: "Which colour do very fine particles scatter the most?", answer: "Blue" },
        { prompt: "About how many times greater is the wavelength of red light than that of blue light?", answer: "About 1.8 times" },
        { prompt: "What colour would the sky be if the earth had no atmosphere?", answer: "Dark" },
      ],
      pyqExampleId: "de66a451-5d5b-4e24-b187-a36e4d7af52f",
      traps: [
        {
          title: "Saying the sky reflects the sea",
          body: "The sky is blue because air scatters blue light most strongly. Neither the sea nor any reflection is the reason.",
        },
        {
          title: "Saying blue has the longer wavelength",
          body: "Blue has a SHORTER wavelength than red. Fine particles scatter shorter wavelengths more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsey-red-light",
      name: "Why danger signals are red",
      intuition:
        "A warning light must be seen from far away, even through fog or smoke. The colour that gets lost least on the way is the one scattered least, and that is red, the colour with the longest wavelength.",
      definition:
        "- Red light has the **longest wavelength** of visible light.\n" +
        "- It is **least scattered** by fog, smoke and particles in the air.\n" +
        "- So red light travels far without being scattered away and is seen in the same colour from a distance.\n" +
        "- That is why danger signal lights are red.",
      formula: {
        label: "The chain of reasons",
        latex: "\\text{longest wavelength} \\Rightarrow \\text{least scattered} \\Rightarrow \\text{seen from farthest}",
      },
      authoredExample: {
        prompt: "On a foggy winter morning, a red tail lamp of a truck can be seen from farther away than its white lamp. Explain.",
        steps: [
          "Fog droplets scatter the light passing through them.",
          "Red has the longest wavelength and is scattered least.",
          "So more of the red light reaches the eye through the fog, and it keeps its colour.",
        ],
        answer: "Red light is scattered least by the fog, so it carries farther and is seen from a greater distance",
      },
      selfCheckExample: {
        prompt: "Of red, green and violet light, which would be the poorest choice for a danger signal, and why?",
        steps: [
          "Violet has the shortest wavelength of the three.",
          "It is scattered the most, so it fades over a distance.",
        ],
        answer: "Violet, because it is scattered the most and cannot be seen far",
      },
      practiceSet: [
        { prompt: "Which colour of visible light has the longest wavelength?", answer: "Red" },
        { prompt: "Name two things in the air that scatter the light of a signal.", answer: "Fog and smoke (also dust)" },
        { prompt: "Why is a colour that is scattered less seen from farther away?", answer: "Less of its light is thrown aside on the way, so more of it reaches the eye" },
      ],
      pyqExampleId: "13536a5e-09ef-4b62-b376-78065bf84503",
      traps: [
        {
          title: "'Red is bright' as the reason",
          body: "The marks are for the physics: red has the longest wavelength and is least scattered by fog and smoke.",
        },
        {
          title: "Calling it refraction",
          body: "The reason for red danger signals is scattering, not atmospheric refraction or dispersion.",
        },
      ],
    },
  ],
};
