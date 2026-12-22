import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EY_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Scattering of Light",
  title: "Scattering of Light: Blue Sky, Dark Space and Red Signals",
  oneLineDefinition:
    "Tiny particles in the air throw light off in all directions, and the finest of them scatter blue light far more than red, so the sky is blue, space looks dark and danger lights are red.",
  whyItMatters:
    "6 questions, the biggest page in the chapter. Why the clear sky is blue came up in 2023, 2024 and 2026, why danger signals are red in 2023 and 2024, and why the sky looks dark to an astronaut in 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsey-sky-colour",
      name: "Scattering, the blue sky and the dark sky above the air",
      intuition:
        "A torch beam in a clean room is invisible from the side, but blow some chalk dust into it and the beam lights up. The dust throws bits of light sideways into your eyes. The air above us does the same to sunlight, and its tiniest particles throw blue light around far more than red.",
      definition:
        "- **Scattering of light:** when light falls on very small particles (molecules of air, dust, smoke, tiny water drops), it is sent off in many directions.\n" +
        "- **Tyndall effect:** scattering by such particles makes the **path of a light beam visible**, as when a thin beam of sunlight enters a smoke-filled room through a small hole.\n" +
        "- The **colour** of scattered light depends on the **size** of the particles: very fine particles scatter mainly **blue**; larger ones scatter longer wavelengths too; large enough ones make the scattered light look **white**.\n" +
        "- **Blue sky:** air molecules and fine particles are **smaller than the wavelength of visible light**. They scatter shorter wavelengths (the **blue** end) much more strongly than longer ones (the red end). Red light has a wavelength about **1.8 times** that of blue.\n" +
        "- This scattered blue light reaches our eyes from all over the sky, so the clear sky looks blue.\n" +
        "- **No air, no scattering:** if the Earth had no atmosphere, the sky would look **dark**. It looks dark to an astronaut, and to passengers flying very high, because there is almost no air at that height to scatter sunlight.",
      formula: {
        label: "Fine particles and wavelength",
        latex: "\\text{shorter wavelength (blue)} \\rightarrow \\text{scattered strongly} \\qquad \\text{longer wavelength (red)} \\rightarrow \\text{scattered weakly}",
      },
      authoredExample: {
        prompt: "A thin beam of sunlight comes into a dark, smoky kitchen through a hole in the roof. Why can you see the path of the beam?",
        steps: [
          "The smoke fills the air with tiny particles.",
          "These particles scatter part of the light sideways, in all directions.",
          "Some of this scattered light reaches your eyes from every point along the beam, so its path shows up. This is the Tyndall effect.",
        ],
        answer: "The smoke particles scatter the light into your eyes (Tyndall effect)",
      },
      selfCheckExample: {
        prompt: "Light is scattered first by very fine particles and then by much larger ones. In which case does the scattered light look blue, and in which white?",
        steps: [
          "Very fine particles scatter mainly the short blue wavelengths.",
          "Large enough particles scatter all colours, which together look white.",
        ],
        answer: "Blue with the very fine particles; white with the large ones",
      },
      practiceSet: [
        { prompt: "Give one example of the Tyndall effect seen in nature.", answer: "Sunlight passing through the canopy of a dense forest, where tiny water drops in the mist scatter it" },
        { prompt: "About how many times longer is the wavelength of red light than that of blue light?", answer: "About 1.8 times" },
        { prompt: "What colour would the daytime sky be if the Earth had no atmosphere?", answer: "Dark (black), since nothing would scatter the light" },
      ],
      pyqExampleId: "8a4de191-c182-4a95-a4ba-eb9b64f73d5e",
      traps: [
        {
          title: "Blue sky put down to dispersion",
          body: "The blue sky comes from scattering, not dispersion. Dispersion is the splitting of white light by a prism or by raindrops.",
        },
        {
          title: "The sky reflecting the sea",
          body: "That is a common wrong reason. Write that the fine particles of air scatter blue light much more than red, and that this scattered light enters our eyes.",
        },
        {
          title: "Dark sky without the reason",
          body: "For the astronaut, say why: at that height there is almost no atmosphere, so there is nothing to scatter sunlight into the eye.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsey-danger-red",
      name: "Why danger signal lights are red",
      intuition:
        "Fog and smoke are full of tiny particles that steal light out of a beam by scattering it aside. They steal blue the most and red the least. So of all colours, red keeps the most of its light over a long distance.",
      definition:
        "- Red light has the **longest wavelength** of visible light.\n" +
        "- So red is **scattered the least** by fog or smoke.\n" +
        "- A red light therefore travels farther through fog and smoke and can be **seen in the same colour from a distance**.\n" +
        "- That is why danger signal lights are red.",
      formula: {
        label: "Scattering by fog or smoke",
        latex: "\\text{red: least scattered} \\rightarrow \\text{seen from far away}",
      },
      authoredExample: {
        prompt: "A red lamp and a blue lamp of the same brightness shine through thick fog. A driver is far away. Which lamp can she see more clearly, and why?",
        steps: [
          "Fog particles scatter the shorter blue wavelengths much more than red.",
          "Most of the blue lamp's light is scattered aside before it reaches her.",
          "Red, scattered the least, comes through, so the red lamp is seen clearly.",
        ],
        answer: "The red lamp, because red light is scattered the least by fog",
      },
      selfCheckExample: {
        prompt: "Of red, green and violet light, which is scattered most by smoke, and which least?",
        steps: [
          "Shorter wavelengths are scattered more; violet has the shortest of the three.",
          "Red has the longest wavelength, so it is scattered least.",
        ],
        answer: "Violet most; red least",
      },
      practiceSet: [
        { prompt: "Which colour of visible light has the longest wavelength?", answer: "Red" },
        { prompt: "As the wavelength of light gets longer, does its scattering by fine particles grow or shrink?", answer: "It shrinks: longer wavelengths are scattered less" },
      ],
      pyqExampleId: "d81b68f7-8798-43e6-8ce6-a076904c842b",
      traps: [
        {
          title: "Red because it is scattered most",
          body: "Red is used because it is scattered the LEAST. A colour that is scattered strongly would fade out in fog.",
        },
        {
          title: "Red because it is bright",
          body: "Brightness is not the reason the board wants. Name the physics: longest wavelength, least scattered, seen from far away.",
        },
      ],
    },
  ],
};
