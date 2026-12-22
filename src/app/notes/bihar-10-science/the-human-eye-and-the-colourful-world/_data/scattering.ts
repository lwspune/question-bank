import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EY_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Scattering of Light",
  title: "Scattering of Light: Blue Sky, Black Space and Red Signals",
  oneLineDefinition:
    "Tiny particles in the air send light off in all directions, and very fine ones scatter blue light far more than red, so the sky is blue, the Moon's sky is black, and red, the least scattered colour, is used for danger signals.",
  whyItMatters:
    "4 questions. A 2024 written answer asked to explain scattering of light. In 2025 an MCQ asked the colour of the sky seen by an astronaut on the Moon. In 2026 a written answer asked why railway signals are red, and an MCQ which colour is scattered least.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsey-scattering",
      name: "Scattering of light and the colour of the sky",
      intuition:
        "Shine a torch in a dusty room and you see its beam, because dust throws some of the light sideways into your eyes. The air above us does the same with sunlight, and it throws the blue part around far more than the red.",
      definition:
        "- **Scattering of light:** when light falls on very small particles (molecules of air, fine dust, smoke, tiny water drops), they send it off in **all directions**.\n" +
        "- The colour scattered depends on the **size of the particles**. **Very fine particles** scatter mainly **blue** light (short wavelength). Larger particles scatter longer wavelengths too, and very large ones scatter all colours, so they look **white**.\n" +
        "- **Blue sky:** air molecules are smaller than the wavelength of visible light. They scatter blue light far more than red, and this scattered blue reaches our eyes from every part of the sky.\n" +
        "- **Black sky in space:** where there is no atmosphere (on the Moon, or very high above the Earth) nothing scatters the light, so the sky looks **dark**.\n" +
        "- **Red Sun at sunrise and sunset:** the light then passes through a much **thicker layer of air**. Most of the blue is scattered away on the way, and the light that reaches us is mostly red.\n" +
        "- **Tyndall effect:** a beam of light becomes visible when it passes through a medium of fine particles, such as smoke or dust in a room. It is also due to scattering.",
      table: {
        columns: ["What we see", "Explained by scattering"],
        rows: [
          { cells: ["Blue sky", "Air molecules scatter blue light most"] },
          {
            cells: ["Black sky for an astronaut", "No atmosphere, so nothing scatters the light"],
            noteAmber: "Board 2025 MCQ: from the Moon the sky looks black.",
            pyqExampleId: "09b59a64-2253-4f6d-95af-ce5d93720a46",
          },
          { cells: ["Reddish Sun at sunrise and sunset", "Blue scattered away over a long path through air"] },
          { cells: ["White clouds", "Large drops scatter all colours alike"] },
          { cells: ["Visible beam in a dusty room", "Tyndall effect: fine particles scatter the light"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does the Sun look reddish at sunrise?", answer: "Its light crosses a thick layer of air; most of the blue is scattered away and mostly red reaches us" },
        { prompt: "Why do clouds look white?", answer: "Their water drops are large and scatter all colours almost equally" },
        { prompt: "What name is given to the scattering that makes a beam of light visible through smoke?", answer: "The Tyndall effect" },
      ],
      pyqExampleId: "4865c8e1-1f84-40b5-a7ce-8c1e787bea81",
      traps: [
        {
          title: "Blue sky put down to the sea",
          body: "The sky is not blue because it reflects the sea. Air molecules scatter blue sunlight much more than red.",
        },
        {
          title: "Red Sun because red is scattered more",
          body: "It is the other way round. Blue is scattered AWAY on the long path through air, and the red that is scattered least is what reaches us.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsey-red-signal",
      name: "Red is scattered least: danger signals",
      intuition:
        "A signal must be seen from far away, even through fog and smoke. The colour that gets through the air with the least loss is the one with the longest wavelength: red.",
      definition:
        "- Of all the colours of visible light, **red has the longest wavelength**: about 1.8 times that of blue.\n" +
        "- The shorter the wavelength, the more fine particles scatter it. So **red is scattered the least** and blue and violet the most.\n" +
        "- Red light is therefore least weakened by fog, smoke and dust. It travels farthest and is seen clearly from a long distance.\n" +
        "- That is why **danger signals**, railway signals and the stop lights of traffic signals are **red**.\n" +
        "- A full written answer links three points: red has the longest wavelength, so it is scattered least, so it is seen from far away even in fog or smoke.",
      table: {
        columns: ["Colour", "Wavelength", "Scattering by fine particles"],
        rows: [
          {
            cells: ["Red", "Longest", "Least"],
            noteAmber: "Board 2026 MCQ: red is the colour scattered least.",
            pyqExampleId: "9266df15-20d3-459a-8c8b-3d07aa57ccd4",
          },
          { cells: ["Yellow and green", "In between", "In between"] },
          { cells: ["Blue and violet", "Shortest", "Most"] },
        ],
      },
      practiceSet: [
        { prompt: "Which colour of visible light has the longest wavelength?", answer: "Red" },
        { prompt: "Arrange red, green and violet light in order of increasing scattering by fine particles.", answer: "Red, green, violet" },
        { prompt: "Which colours are scattered the most by fine particles in the air?", answer: "Blue and violet (the short wavelengths)" },
      ],
      pyqExampleId: "87b95cdf-797f-478c-9e11-3ebb27ff0541",
      traps: [
        {
          title: "Red chosen because it is bright",
          body: "The reason the board wants is scattering: red has the longest wavelength and is scattered least, so it is seen from farthest away.",
        },
        {
          title: "Longest wavelength scattered most",
          body: "Scattering by fine particles is strongest for SHORT wavelengths. Red, with the longest wavelength, is scattered LEAST.",
        },
      ],
    },
  ],
};
