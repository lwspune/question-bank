import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EY_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Scattering of Light",
  title: "Scattering of Light: Tyndall Effect, Blue Sky and Red Sun",
  oneLineDefinition:
    "Tiny particles throw light off in all directions; very fine air particles scatter blue light far more than red, which makes the sky blue and the rising and setting Sun red.",
  whyItMatters:
    "7 questions. The MCQs are the blue sky, the reddish horizon at sunrise and sunset, and the black sky with no atmosphere. The long answers ask what scattering is, the Tyndall effect, and two effects of scattering.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsey-tyndall",
      name: "Scattering and the Tyndall effect",
      intuition:
        "Sunlight through a gap in the curtains shows a bright beam only when the room is dusty. The dust specks catch the light and throw bits of it sideways into your eye. Without them the beam is invisible.",
      definition:
        "- **Scattering of light:** when light strikes very small particles (air molecules, dust, smoke, water droplets), it is thrown off in different directions.\n" +
        "- The **colour** of the scattered light depends on the **size** of the particles: very fine particles scatter mainly **blue** (short wavelength); larger particles scatter longer wavelengths too; still larger ones scatter all colours, so the light looks **white**.\n" +
        "- **Tyndall effect:** the scattering of a beam of light by the **colloidal particles** of a medium, which makes the **path of the beam visible**.\n" +
        "- **Examples:** a beam of sunlight entering a smoke-filled or dusty room through a small hole; sunbeams passing through the mist in a dense forest.",
      formula: {
        label: "Particle size and scattered colour",
        latex: "\\text{very fine} \\rightarrow \\text{blue} \\qquad \\text{large} \\rightarrow \\text{white}",
      },
      authoredExample: {
        prompt: "Why are clouds white while the clear sky is blue?",
        steps: [
          "Clouds are made of water droplets much larger than air molecules.",
          "Large particles scatter all colours about equally.",
          "All the colours together look white, while fine air molecules scatter mostly blue.",
        ],
        answer: "Cloud droplets are large and scatter all colours equally",
      },
      practiceSet: [
        { prompt: "What makes the path of a light beam visible in a dusty room?", answer: "Scattering by the dust particles (Tyndall effect)" },
        { prompt: "Which colour do very fine particles scatter most?", answer: "Blue" },
        { prompt: "Give one example of the Tyndall effect in nature.", answer: "Sunbeams through the mist of a dense forest" },
      ],
      pyqExampleId: "8711d4c5-4779-4205-a99e-a5b8201e754a",
      traps: [
        {
          title: "Definition without an example",
          body: "Questions on the Tyndall effect ask for an example too. Give a full one: a beam through a small hole into a smoky room, or sunlight through forest mist.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsey-blue-sky",
      name: "Blue sky and the reddish Sun",
      intuition:
        "Air molecules are tiny, so they bounce blue light around the sky and send it at you from every direction. At sunrise the Sun's light crosses so much air that most of the blue is bounced away before it arrives, and the red is what is left.",
      definition:
        "- **Blue sky:** the fine particles of air are smaller than the wavelength of visible light and scatter **blue** (shorter wavelength) much more than red. This blue light reaches us from all parts of the sky.\n" +
        "- **Reddish Sun at sunrise and sunset:** near the horizon sunlight travels a much **longer path** through the air. Most of the blue is scattered away, and mainly **red** (longer wavelength) reaches the eye.\n" +
        "- **No atmosphere:** nothing would scatter the light, so the sky would look **black**, as it does to astronauts in space.\n" +
        "- **Danger lights are red:** red is scattered least, so it travels farthest through fog and smoke.",
      formula: {
        label: "Which colour is scattered",
        latex: "\\text{shorter wavelength (blue)} \\rightarrow \\text{scattered more} \\qquad \\text{longer wavelength (red)} \\rightarrow \\text{scattered less}",
      },
      authoredExample: {
        prompt: "Why is the Sun white at noon but red at sunset?",
        steps: [
          "At noon the Sun is overhead, so its light crosses a short path through the air.",
          "Little blue light is scattered away, so all colours reach us and the Sun looks white.",
          "At sunset the path is long, most of the blue is scattered away, and red reaches us.",
        ],
        answer: "The path through the air is short at noon and long at sunset",
      },
      practiceSet: [
        { prompt: "Why are danger signals red?", answer: "Red light is scattered least, so it can be seen from far away" },
        { prompt: "What colour would the sky be from the Moon, which has no atmosphere?", answer: "Black" },
        { prompt: "Which phenomenon makes the clear sky blue?", answer: "Scattering of light" },
      ],
      pyqExampleId: "b7f2343e-2020-43a8-9a02-3f07619df64c",
      traps: [
        {
          title: "Calling it dispersion or refraction",
          body: "The blue sky and red sunset are scattering. Dispersion is a prism or rainbow splitting colours; refraction explains twinkling and early sunrise.",
        },
        {
          title: "Red because it is scattered more",
          body: "Red reaches us because it is scattered LESS. Blue is scattered more and is lost from the direct beam.",
        },
      ],
    },
  ],
};
