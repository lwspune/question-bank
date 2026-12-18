import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LR_REFRACTIVE_INDEX_NOTE: SubtopicNote = {
  subtopicName: "Refractive Index",
  title: "Refractive Index and Optical Density",
  oneLineDefinition:
    "The refractive index of a medium is the speed of light in vacuum divided by its speed in the medium; the larger it is, the slower light travels and the optically denser the medium.",
  whyItMatters:
    "5 questions. Two are numericals on the speed of light in glass or diamond, and one finds a relative refractive index from a figure. The rest ask what optical density means and in which medium light is slowest.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utslr-refractive-index",
      name: "Refractive index: absolute and relative",
      intuition:
        "The refractive index is a slowness score. Vacuum scores 1. Glass scores 1.5, meaning light crawls along at two thirds of its vacuum speed. The bigger the score, the more the light slows and bends.",
      definition:
        "- **Absolute refractive index (n):** speed of light in vacuum (c) divided by speed of light in the medium (v). It has **no unit** and is never less than 1.\n" +
        "- **Relative refractive index of medium 2 with respect to medium 1:** \\(n_{21} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}\\). It equals \\(\\frac{\\sin i}{\\sin r}\\) for light going from medium 1 into medium 2.\n" +
        "- A relative index **below 1** means the second medium is rarer: the ray bends away from the normal.\n" +
        "- Speed of light in vacuum, \\(c = 3 \\times 10^8\\) m/s; in air it is almost the same.\n" +
        "- Angles of incidence and refraction are measured from the **normal**, not from the surface.",
      formula: {
        label: "Refractive index",
        latex: "n = \\frac{c}{v} \\qquad n_{21} = \\frac{v_1}{v_2} = \\frac{\\sin i}{\\sin r}",
      },
      authoredExample: {
        prompt: "The refractive index of water is 1.33. Find the speed of light in water. (Speed of light in vacuum = \\(3 \\times 10^8\\) m/s.)",
        steps: [
          "\\(n = \\frac{c}{v}\\), so \\(v = \\frac{c}{n}\\).",
          "\\(v = \\frac{3 \\times 10^8}{1.33}\\).",
          "\\(v \\approx 2.26 \\times 10^8\\) m/s.",
        ],
        answer: "About \\(2.26 \\times 10^8\\) m/s",
      },
      practiceSet: [
        { prompt: "Light travels at \\(1.5 \\times 10^8\\) m/s in a medium. What is its refractive index?", answer: "2" },
        { prompt: "What is the unit of refractive index?", answer: "It has no unit" },
        { prompt: "A ray makes 60° with a surface. What is its angle of incidence?", answer: "30°, measured from the normal" },
      ],
      pyqExampleId: "4cc136a9-846b-42e1-bef3-dadf2b7175d1",
      traps: [
        {
          title: "Angles from the surface",
          body: "If a figure gives the angle between the ray and the boundary, subtract it from 90° first. Snell's law uses angles from the normal.",
        },
        {
          title: "Multiplying instead of dividing",
          body: "Light is slower in a medium, so v = c/n. An answer bigger than \\(3 \\times 10^8\\) m/s is a sure sign you multiplied.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslr-optical-density",
      name: "Optical density and the speed of light",
      intuition:
        "Optically dense does not mean heavy. It only means light goes slowly there. Kerosene floats on water, so it is lighter, yet light is slower in kerosene, so it is the optically denser of the two.",
      definition:
        "- **Optical density:** the ability of a medium to refract light, measured by its refractive index.\n" +
        "- Of two media, the one with the **larger refractive index** is **optically denser**; light is **slower** in it.\n" +
        "- So light is slowest in the medium with the largest refractive index, here **diamond**.\n" +
        "- Optical density is **not** mass density: kerosene and turpentine oil are optically denser than water but lighter than it.",
      table: {
        columns: ["Medium", "Refractive index"],
        rows: [
          { cells: ["Air", "1.0003"] },
          { cells: ["Ice", "1.31"] },
          { cells: ["Water", "1.33"] },
          { cells: ["Kerosene", "1.44"] },
          { cells: ["Turpentine oil", "1.47"] },
          { cells: ["Crown glass", "1.52"] },
          { cells: ["Rock salt", "1.54"] },
          { cells: ["Diamond", "2.42"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is optically denser, kerosene or water?", answer: "Kerosene (1.44 against 1.33)" },
        { prompt: "In which medium of the table does light travel fastest?", answer: "Air" },
        { prompt: "Is an optically denser medium always heavier?", answer: "No; optical density is about the speed of light, not mass" },
      ],
      pyqExampleId: "ca2d2779-12c6-4b2b-8204-51a7925622f4",
      traps: [
        {
          title: "Optically denser means heavier",
          body: "Optical density is about the speed of light, not mass. Kerosene is lighter than water but optically denser.",
        },
      ],
    },
  ],
};
