import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LR_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction of Light",
  title: "Refraction of Light: Its Two Laws and the Bending Rule",
  oneLineDefinition:
    "Refraction is the bending of light as it crosses at a slant from one transparent medium into another; the cause is that light does not move at the same speed in every medium.",
  whyItMatters:
    "3 questions. The 4-mark Q23 (OR) of 2025 asked for the definition of refraction with its two laws (and one use of a concave mirror). The others asked what happens to a ray going from a denser to a rarer medium (2023) and, as a true or false, whether light is faster in a rarer medium (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslr-refraction-laws",
      name: "Refraction and its two laws",
      intuition:
        "Push a trolley slantwise from a smooth floor onto a carpet. The wheel that touches the carpet first slows down first, so the trolley turns. Light turns in the same way at the edge of water or glass, because its speed changes there.",
      definition:
        "- **Refraction:** the bending of light as it goes **obliquely** (at a slant) from one transparent medium into another.\n" +
        "- The cause: the **speed** of light is not the same in every medium.\n" +
        "- **First law:** the incident ray, the normal drawn where it meets the surface, and the refracted ray all lie in **one plane**.\n" +
        "- **Second law (Snell's law):** for a given colour of light and a given pair of media, the ratio of the sine of the angle of incidence to the sine of the angle of refraction is a **constant**.\n" +
        "- That constant is the **refractive index of the second medium with respect to the first**.\n" +
        "- Both angles are measured from the **normal**.",
      formula: {
        label: "Snell's law",
        latex: "\\frac{\\sin i}{\\sin r} = \\text{constant}",
      },
      authoredExample: {
        prompt: "For light going from air into a glass block, a student finds that sin i divided by sin r is 1.5 when the angle of incidence is 30°. What will the ratio be when the angle of incidence is 50°?",
        steps: [
          "By Snell's law, the ratio is constant for a given pair of media and a given colour of light.",
          "The media (air and glass) and the light are the same; only the angle has changed.",
          "So the ratio stays the same.",
        ],
        answer: "Still 1.5",
      },
      selfCheckExample: {
        prompt: "A ray of light inside a glass block meets the glass to air surface along the normal. What happens to its direction?",
        steps: [
          "Along the normal, the angle of incidence is 0°.",
          "Then the angle of refraction is also 0°.",
          "The ray goes straight on; only its speed changes.",
        ],
        answer: "It passes straight through without bending",
      },
      practiceSet: [
        { prompt: "What name is given to the constant in Snell's law?", answer: "Refractive index of the second medium relative to the first" },
        { prompt: "State the first law of refraction.", answer: "The incident ray, the refracted ray and the normal where the ray meets the surface lie in one plane" },
        { prompt: "Why does light bend when it goes from air into water?", answer: "Its speed changes when it enters water" },
      ],
      pyqExampleId: "c645206d-8cd0-41b4-939b-91a8a38f41b6",
      traps: [
        {
          title: "Defining refraction without \"obliquely\"",
          body: "Light that falls along the normal does not bend. The definition must say the light passes obliquely from one medium into another.",
        },
        {
          title: "Snell's law with the conditions left out",
          body: "The ratio is constant only for a given pair of media and a given colour of light. A 4-mark answer that drops these words loses marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtslr-bending-speed",
      name: "Towards or away from the normal: speed decides",
      intuition:
        "Light slows down in a denser medium and speeds up in a rarer one. Slowing down turns the ray towards the normal; speeding up turns it away. Remember one and the other follows.",
      definition:
        "- Here **denser** and **rarer** mean **optically** denser and optically rarer.\n" +
        "- Light is **faster in a rarer medium** and **slower in a denser medium**.\n" +
        "- **Rarer to denser** (air into glass): the ray slows down and bends **towards the normal**, so the angle of refraction comes out **less** than the angle of incidence.\n" +
        "- **Denser to rarer** (glass into air): the ray speeds up and bends **away from the normal**, so the angle of refraction comes out **more** than the angle of incidence.\n" +
        "- Through a **rectangular glass slab**, light bends once on entering and once on leaving, and the ray that comes out is **parallel** to the ray that went in, only shifted sideways.",
      authoredExample: {
        prompt: "A ray of light passes obliquely from water into glass. Glass is optically denser than water. Does the ray bend towards or away from the normal, and does it speed up or slow down?",
        steps: [
          "The ray goes from a rarer medium (water) into a denser one (glass).",
          "Light is slower in the denser medium, so it slows down.",
          "Slowing down bends the ray towards the normal.",
        ],
        answer: "It slows down and bends towards the normal",
      },
      selfCheckExample: {
        prompt: "A ray enters a rectangular glass slab from air at an angle of incidence of 40°. At what angle does it leave the far face into air?",
        steps: [
          "At the first face it bends towards the normal; at the second face it bends away by the same amount.",
          "So the emergent ray is parallel to the incident ray.",
        ],
        answer: "At 40° to the normal, parallel to the incident ray",
      },
      practiceSet: [
        { prompt: "In which medium is light faster, an optically rarer one or a denser one?", answer: "The rarer medium" },
        { prompt: "A ray goes from glass into air. Is the angle of refraction more or less than the angle of incidence?", answer: "More, because it bends away from the normal" },
        { prompt: "Fill in the blank: a ray going from air into water bends ________ the normal.", answer: "towards" },
      ],
      pyqExampleId: "78b3c280-1dc1-4b6e-b839-9c319aab7c93",
      traps: [
        {
          title: "Towards and away swapped",
          body: "Denser to rarer is away from the normal; rarer to denser is towards it. Tie it to speed: slower means towards the normal.",
        },
        {
          title: "Saying only \"it bends\"",
          body: "A 2-mark \"what happens\" answer needs the direction (away from the normal) and the reason or the result (it speeds up, the angle of refraction is larger).",
        },
      ],
    },
  ],
};
