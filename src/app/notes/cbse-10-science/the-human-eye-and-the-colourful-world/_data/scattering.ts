import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EY_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Scattering of Light",
  title: "Scattering of Light: Tyndall Effect and the Blue Sky",
  oneLineDefinition:
    "Small particles in the air send part of the light falling on them off in all directions; very fine particles scatter blue light the most, which makes the sky blue and a beam in a smoky room visible.",
  whyItMatters:
    "17 questions, sixteen of them from the board papers; scattering was asked every year from 2023 to 2026. The board asks for the Tyndall effect with an example, which colour fine dust scatters, and reasons: why the sky is blue, why it looks dark to astronauts, and why danger signals are red.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsey-tyndall",
      name: "Scattering and the Tyndall effect",
      intuition:
        "A beam of sunlight through a gap in the curtains is invisible in clean air, but shows up clearly once you shake a dusty blanket. The dust sends some of the beam sideways into your eyes.",
      definition:
        "- **Scattering**: the spreading of light **in all directions** when it meets small particles in its path (air molecules, dust, smoke, water droplets). Reflection, by contrast, sends light back from a surface in **one fixed direction**.\n" +
        "- **Tyndall effect**: the scattering of light by **colloidal particles**, which makes the **path of a beam visible**. Examples: a beam of sunlight entering a **smoke-filled room** through a small hole; sunlight passing through the **canopy of a dense forest**, where mist scatters it.\n" +
        "- The colour scattered depends on the **particle size**. **Very fine particles** scatter mainly **blue** light (short wavelength). **Larger particles** scatter longer wavelengths too.\n" +
        "- **Very large particles** scatter all colours about equally, so the scattered light appears **white**: clouds and fog look white.\n" +
        "- Red light has a wavelength about **1.8 times** that of blue, so air scatters red the least.",
      formula: {
        label: "What gets scattered",
        latex: "\\text{very fine particles} \\rightarrow \\text{blue}, \\qquad \\text{very large particles} \\rightarrow \\text{white}",
      },
      authoredExample: {
        prompt: "A beam of sunlight enters a smoke-filled room through a small hole. Why is its path visible? Name the phenomenon.",
        steps: [
          "The smoke particles are colloidal in size.",
          "They scatter part of the light sideways, into the observer's eyes.",
          "So the beam's path can be seen.",
        ],
        answer: "Scattering of light by the smoke particles: the Tyndall effect",
      },
      selfCheckExample: {
        prompt: "White light passes through a region with very fine dust particles. Which colour is mainly scattered?",
        steps: [
          "Very fine particles scatter the shortest wavelengths most.",
        ],
        answer: "Blue",
      },
      practiceSet: [
        { prompt: "What is the Tyndall effect?", answer: "Scattering of light by colloidal particles, making the path of a beam visible" },
        { prompt: "What happens when sunlight is scattered by very large particles?", answer: "All colours are scattered about equally, so the light appears white" },
        { prompt: "How is scattering different from reflection?", answer: "Scattering sends light in all directions from particles; reflection sends it back from a surface in one direction" },
        { prompt: "Give one natural example of the Tyndall effect.", answer: "Sunlight through the canopy of a dense forest (or mist)" },
      ],
      pyqExampleId: "b4bcca9a-e992-4b98-be92-11f4472f6baa",
      traps: [
        {
          title: "Red scattered most by fine particles",
          body: "Fine particles scatter blue the most; red is scattered the least (board 2024 and 2025).",
        },
        {
          title: "Calling the Tyndall effect dispersion",
          body: "The visible beam in a smoky room is scattering of light, not dispersion or reflection (board 2025).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsey-sky-colour",
      name: "Blue sky, dark space and red signals",
      intuition:
        "The air above you is a sea of molecules smaller than a light wave. They throw blue light around the whole sky but let red go nearly straight through, which is why the sky is blue and a red lamp is seen from far away.",
      definition:
        "- **Clear sky is blue:** air molecules and fine particles are **smaller than the wavelength** of visible light, so they scatter **blue** (short wavelength) much more strongly than red. The scattered blue light reaches our eyes from every direction.\n" +
        "- **Sky looks dark at great heights** (to astronauts or high-flying passengers): there is almost **no air to scatter** light up there. With **no atmosphere** at all, the sky would look **dark (black)** from the earth too.\n" +
        "- **Danger signals are red:** red is the **least scattered** by fog or smoke, so it travels farthest and is seen from a distance. Red has the **longest** wavelength of visible light.\n" +
        "- **Sun reddish at sunrise and sunset:** the light then crosses a **thicker layer of air**, so most of the blue is scattered away and the light reaching us is mostly red.",
      table: {
        columns: ["Observation", "Reason"],
        rows: [
          {
            cells: ["Clear sky looks blue", "Air molecules scatter blue (short wavelength) the most"],
            noteAmber: "Board 2024: blue has the shorter wavelength, not the longer, so the reason given in the assertion-reason item is false.",
          },
          { cells: ["Sky dark to astronauts", "Almost no air to scatter light"] },
          { cells: ["Sky dark with no atmosphere", "Nothing to scatter sunlight"] },
          {
            cells: ["Danger signals are red", "Red is scattered least, so it is seen from far"],
            noteAmber: "Board 2024: red signals are right, but red is scattered the least, not the most.",
          },
          { cells: ["Sun red at sunrise and sunset", "Light crosses more air; blue is scattered away"] },
          { cells: ["Clouds look white", "Large droplets scatter all colours equally"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does the clear sky appear blue?", answer: "Air molecules scatter blue light, of short wavelength, much more than red" },
        { prompt: "What would be the colour of the sky if the earth had no atmosphere?", answer: "Dark (black); nothing would scatter sunlight" },
        { prompt: "Why are danger signal lights red?", answer: "Red is scattered least by fog and smoke, so it is seen from far" },
        { prompt: "Why does the sky appear dark to an astronaut?", answer: "At that height there is hardly any air to scatter light" },
      ],
      pyqExampleId: "43783188-78cb-41ca-b8df-2a08435138b3",
      traps: [
        {
          title: "Red signals because red scatters most",
          body: "Red is chosen because it is scattered the least (board 2024).",
        },
      ],
    },
  ],
};
