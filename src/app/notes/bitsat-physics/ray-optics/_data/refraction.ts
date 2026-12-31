import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_RY_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Reflection and Refraction",
  title: "Reflection and Refraction",
  oneLineDefinition:
    "Speed of light in a medium, apparent depth and refraction at a curved surface.",
  whyItMatters:
    "3 questions, 2 of them EASY. Each needs one relation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpry-index",
      name: "Refractive index and the speed of light",
      intuition:
        "Light slows down in a material. The frequency stays the same, so the wavelength shrinks by the same factor.",
      definition:
        "- \\(\\mu=\\dfrac cv\\), \\(v=f\\lambda\\).\n" +
        "- \\(\\lambda_{medium}=\\dfrac{\\lambda_{air}}{\\mu}\\).\n" +
        "- Frequency does not change on entering a medium.\n" +
        "- \\(1\\,\\text{\\AA}=10^{-10}\\) m.",
      formula: {
        label: "Refractive index",
        latex: "\\mu=\\dfrac{c}{f\\,\\lambda_{\\text{medium}}}",
      },
      authoredExample: {
        prompt: "Light of frequency \\(5\\times10^{14}\\) Hz has wavelength 375 nm inside a glass. Find \\(\\mu\\).",
        steps: [
          "\\(v=5\\times10^{14}\\times375\\times10^{-9}=1.875\\times10^8\\).",
        ],
        answer: "\\(1.6\\)",
      },
      selfCheckExample: {
        prompt: "Light of 600 nm in air enters water (\\(\\mu=\\dfrac43\\)). Wavelength inside?",
        steps: [
          "\\(\\dfrac{600}{4/3}\\).",
        ],
        answer: "\\(450\\) nm",
      },
      practiceSet: [
        { prompt: "Does frequency change in glass?", answer: "No" },
        { prompt: "\\(v=2.4\\times10^8\\) m/s. \\(\\mu\\)?", answer: "\\(1.25\\)" },
        { prompt: "\\(\\mu=1.2\\). Speed?", answer: "\\(2.5\\times10^8\\) m/s" },
        { prompt: "\\(1\\) nm in Å?", answer: "\\(10\\)" },
      ],
      pyqExampleId: "55485fa1-5f66-4009-af6e-3d86f67152a5",
      traps: [
        {
          title: "Unit of wavelength",
          body: "Change Å or nm into metres before multiplying by the frequency.",
        },
        {
          title: "Changing the frequency",
          body: "The wavelength and speed change in a medium. The frequency does not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpry-depth",
      name: "Apparent depth and curved surfaces",
      intuition:
        "Looking down into a liquid, each layer appears thinner by its index. A curved surface needs its own formula, with signs.",
      definition:
        "- Apparent depth of one layer \\(=\\dfrac{t}{\\mu}\\); for layers add \\(\\dfrac{t_i}{\\mu_i}\\).\n" +
        "- Spherical surface: \\(\\dfrac{\\mu_2}{v}-\\dfrac{\\mu_1}{u}=\\dfrac{\\mu_2-\\mu_1}{R}\\).\n" +
        "- Measure \\(u,v,R\\) from the surface, positive along the incident light.\n" +
        "- A negative \\(v\\) means a virtual image on the object's side.",
      formula: {
        label: "Single spherical surface",
        latex: "\\dfrac{\\mu_2}{v}-\\dfrac{\\mu_1}{u}=\\dfrac{\\mu_2-\\mu_1}{R}",
      },
      authoredExample: {
        prompt: "A vessel has 10 cm of liquid with \\(\\mu=1.25\\) under 24 cm with \\(\\mu=1.6\\). Find the apparent depth.",
        steps: [
          "\\(\\dfrac{10}{1.25}+\\dfrac{24}{1.6}=8+15\\).",
        ],
        answer: "\\(23\\) cm",
      },
      selfCheckExample: {
        prompt: "An object is 30 cm in air from the convex face (\\(R=10\\) cm) of a long rod of \\(\\mu=1.6\\). Find the image.",
        steps: [
          "\\(\\dfrac{1.6}{v}+\\dfrac1{30}=\\dfrac{0.6}{10}\\).",
        ],
        answer: "\\(60\\) cm inside the rod",
      },
      practiceSet: [
        { prompt: "Apparent depth of 12 cm liquid, \\(\\mu=1.2\\)?", answer: "\\(10\\) cm" },
        { prompt: "Apparent depth is less or more than real?", answer: "Less, seen from air" },
        { prompt: "Plane surface: \\(R=\\)?", answer: "Infinity" },
        { prompt: "Real image in a surface: sign of \\(v\\)?", answer: "Positive" },
      ],
      pyqExampleId: "d9e44483-2f42-4c18-9dd1-94fa7ae7d8f5",
      traps: [
        {
          title: "Averaging the indices",
          body: "Each layer must be divided by its own index. Averaging the indices gives the wrong value.",
        },
        {
          title: "Sign of the radius",
          body: "If the surface bulges towards the object, the centre lies beyond it and \\(R\\) is positive.",
        },
        {
          title: "Wrong numerator",
          body: "The right side is \\(\\mu_2-\\mu_1\\), the change on crossing, in the order of travel.",
        },
      ],
    },
  ],
};
