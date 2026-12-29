import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_RO_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Mirrors and Refraction",
  title: "Mirrors and Refraction",
  oneLineDefinition:
    "Image and magnification in curved mirrors, refractive index, and apparent depth.",
  whyItMatters:
    "10 questions: 2 from KEAM Pharmacy and 8 from KEAM Engineering (3 from 2025). Put the signs in before you calculate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepro-mirror",
      name: "Spherical mirrors",
      intuition:
        "A curved mirror brings parallel rays to a focus, or makes them seem to come from one. One formula covers both kinds if the signs are right.",
      definition:
        "- \\(\\dfrac1v+\\dfrac1u=\\dfrac1f\\), with \\(f=\\dfrac R2\\) in size.\n" +
        "- Real object: \\(u\\) negative. Concave: \\(f\\) negative. Convex: \\(f\\) positive.\n" +
        "- \\(m=-\\dfrac vu\\): negative for a real, inverted image and positive for a virtual, erect one.\n" +
        "- Convex mirror: the image is always virtual, erect and smaller, between the pole and the focus.\n" +
        "- A mirror works by reflection only: no dispersion and no interference.",
      visualizationSlug: "opt-convex-mirror-rays",
      formula: {
        label: "Mirror formula",
        latex: "\\dfrac1v+\\dfrac1u=\\dfrac1f,\\qquad m=-\\dfrac vu",
      },
      authoredExample: {
        prompt: "An object is at \\(2f\\) in front of a convex mirror of focal length \\(f\\). Find the image distance.",
        steps: [
          "\\(\\dfrac1v=\\dfrac1f+\\dfrac{1}{2f}=\\dfrac{3}{2f}\\).",
        ],
        answer: "\\(\\dfrac{2f}{3}\\) behind the mirror",
      },
      selfCheckExample: {
        prompt: "An object is 15 cm in front of a concave mirror with \\(f=10\\) cm. Find the image distance and the magnification.",
        steps: [
          "\\(\\dfrac1v=-\\dfrac{1}{10}+\\dfrac{1}{15}=-\\dfrac{1}{30}\\).",
          "\\(m=-\\dfrac{-30}{-15}\\).",
        ],
        answer: "30 cm in front, \\(m=-2\\)",
      },
      practiceSet: [
        { prompt: "R = 30 cm: focal length?", answer: "15 cm" },
        { prompt: "Object at the centre of curvature of a concave mirror: magnification?", answer: "−1" },
        { prompt: "Image in a convex mirror: real or virtual?", answer: "virtual" },
        { prompt: "Object inside the focus of a concave mirror: image?", answer: "virtual, erect, enlarged" },
      ],
      pyqExampleId: "336c2e0b-6c2c-48b0-b68e-d4b918226a56",
      traps: [
        {
          title: "Radius is not the focal length",
          body: "Halve \\(R\\) first. Using \\(R\\) in the formula doubles all distances.",
        },
        {
          title: "Two positions for one size",
          body: "A concave mirror gives a 3 times larger image at two places, one real and one virtual. If only the number is given, KEAM's key took the virtual, erect image.",
        },
        {
          title: "Sign of f",
          body: "With the wrong sign for a convex mirror an object at \\(f\\) seems to have no image. The right answer lies between the pole and the focus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepro-refraction",
      name: "Refraction and refractive index",
      intuition:
        "Light is slower in glass or water than in air. The source fixes the frequency, so the wavelength must become shorter.",
      definition:
        "- \\(n=\\dfrac cv\\), speed in vacuum over speed in the medium.\n" +
        "- Snell's law: \\(n_1\\sin i=n_2\\sin r\\).\n" +
        "- Frequency never changes on refraction. Speed and wavelength change: \\(\\lambda'=\\dfrac\\lambda n\\).\n" +
        "- Seen from above: apparent depth \\(=\\dfrac{\\text{real depth}}n\\).\n" +
        "- Critical angle: \\(\\sin C=\\dfrac1n\\), for light going from denser to rarer.",
      visualizationSlug: "jee-apparent-depth",
      formula: {
        label: "Refractive index",
        latex: "n=\\dfrac cv=\\dfrac{c}{f\\lambda}",
      },
      authoredExample: {
        prompt: "Light of frequency \\(5\\times10^{14}\\) Hz has a wavelength of 400 nm in a medium. Find the refractive index.",
        steps: [
          "\\(v=5\\times10^{14}\\times4\\times10^{-7}=2\\times10^8\\) m/s.",
        ],
        answer: "1.5",
      },
      selfCheckExample: {
        prompt: "A tank holds water (\\(n=\\dfrac43\\)) to a depth of 2 m. How deep does it look from above?",
        steps: [
          "\\(\\dfrac{2}{4/3}\\).",
        ],
        answer: "1.5 m",
      },
      practiceSet: [
        { prompt: "Light goes from glass to air: wavelength?", answer: "increases" },
        { prompt: "Speed of light in a medium with n = 1.5?", answer: "\\(2\\times10^8\\) m/s" },
        { prompt: "Critical angle for n = 2?", answer: "\\(30^\\circ\\)" },
        { prompt: "Light goes into water: frequency?", answer: "unchanged" },
      ],
      pyqExampleId: "2ace8319-7249-4334-8061-d0c56e5e114d",
      traps: [
        {
          title: "Frequency stays",
          body: "Several options say that frequency rises or falls. Only the source can change it.",
        },
        {
          title: "Real from apparent",
          body: "The real depth is larger, so multiply the apparent depth by \\(n\\). The pressure at the bottom needs the real depth.",
        },
        {
          title: "Vacuum wavelength",
          body: "\\(f\\lambda\\) with the wavelength in the medium gives the speed in the medium, not \\(c\\).",
        },
      ],
    },
  ],
};
