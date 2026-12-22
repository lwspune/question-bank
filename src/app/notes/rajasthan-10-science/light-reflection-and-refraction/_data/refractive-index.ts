import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LR_REFRACTIVE_INDEX_NOTE: SubtopicNote = {
  subtopicName: "Refractive Index",
  title: "Refraction, Snell's Law and Refractive Index",
  oneLineDefinition:
    "Light bends at the boundary of two media because its speed changes; the ratio sin i / sin r is a constant for a given pair of media, called the refractive index, which also equals the speed of light in air divided by its speed in the medium.",
  whyItMatters:
    "2 questions: an MCQ that gives sin i and sin r as letters and asks for the refractive index (2024), and a written answer asking what refractive index is, with its formula (2025). Learn both forms of the ratio and which way up each one goes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtslr-snell",
      name: "The laws of refraction and Snell's law",
      intuition:
        "A pencil dipped slantwise in water looks bent at the surface. Light has changed direction there, and the amount it bends follows a fixed ratio for each pair of media.",
      definition:
        "- **Refraction:** the change in direction of light when it passes from one transparent medium into another.\n" +
        "- **First law:** the incident ray, the refracted ray and the normal at the point of incidence all lie in the **same plane**.\n" +
        "- **Second law (Snell's law):** the ratio of the sine of the angle of incidence to the sine of the angle of refraction is a **constant**, for light of a **given colour** and a **given pair of media**.\n" +
        "- That constant is the **refractive index of the second medium with respect to the first**.\n" +
        "- Going into a denser medium (air to glass), light bends **towards** the normal, so r is smaller than i.",
      formula: {
        label: "Snell's law",
        latex: "\\frac{\\sin i}{\\sin r} = n_{21} \\ (\\text{constant})",
        symbols: [
          { symbol: "\\(i\\)", meaning: "angle of incidence, in the first medium" },
          { symbol: "\\(r\\)", meaning: "angle of refraction, in the second medium" },
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of medium 2 with respect to medium 1" },
        ],
      },
      authoredExample: {
        prompt: "A ray passes from air into a liquid. The sine of the angle of incidence is 0.6 and the sine of the angle of refraction is 0.4. Find the refractive index of the liquid.",
        steps: [
          "Given: \\(\\sin i = 0.6\\), \\(\\sin r = 0.4\\).",
          "Formula: \\(n = \\dfrac{\\sin i}{\\sin r}\\).",
          "Substitution: \\(n = \\dfrac{0.6}{0.4} = 1.5\\).",
        ],
        answer: "1.5 (no unit)",
      },
      selfCheckExample: {
        prompt: "Light enters water, of refractive index \\(\\dfrac{4}{3}\\), from air with \\(\\sin i = 0.8\\). Find \\(\\sin r\\).",
        steps: [
          "\\(\\sin r = \\dfrac{\\sin i}{n} = \\dfrac{0.8}{4/3}\\).",
          "\\(\\sin r = 0.8 \\times \\dfrac{3}{4} = 0.6\\).",
        ],
        answer: "0.6",
      },
      practiceSet: [
        { prompt: "Write the first law of refraction.", answer: "The incident ray, the refracted ray and the normal at the point of incidence all lie in the same plane" },
        { prompt: "For what conditions is the ratio sin i / sin r a constant?", answer: "For light of a given colour and for a given pair of media" },
        { prompt: "Does light bend towards or away from the normal when it goes from air into glass?", answer: "Towards the normal" },
      ],
      pyqExampleId: "396bf09b-1a90-44c5-ba3d-e5d443956128",
      traps: [
        {
          title: "The ratio upside down",
          body: "Refractive index is sin i divided by sin r: the angle in the FIRST medium goes on top. Writing sin r / sin i gives a number below 1 for glass.",
        },
        {
          title: "Snell's law without its conditions",
          body: "The ratio is constant only for light of a GIVEN COLOUR and a GIVEN PAIR OF MEDIA. Leave these out and the statement is incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtslr-speed-ratio",
      name: "Refractive index as a ratio of speeds",
      intuition:
        "Light is fastest in vacuum and almost as fast in air, but slows a lot in water and glass. The refractive index simply counts how many times slower it goes in the medium.",
      definition:
        "- Light travels fastest in **vacuum**, at \\(3 \\times 10^8\\) m/s. In air it is only slightly slower.\n" +
        "- **Absolute refractive index** of a medium: the speed of light in air (or vacuum) divided by the speed of light in the medium.\n" +
        "- For two media, \\(n_{21} = \\dfrac{v_1}{v_2}\\): the speed in medium 1 over the speed in medium 2.\n" +
        "- It is a ratio, so it has **no unit**.\n" +
        "- A medium with a larger refractive index is **optically denser**: light is slower in it. Water is about 1.33, crown glass 1.52, diamond 2.42.",
      formula: {
        label: "Absolute refractive index",
        latex: "n_m = \\frac{c}{v}",
        symbols: [
          { symbol: "\\(c\\)", meaning: "speed of light in air or vacuum" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
        ],
      },
      authoredExample: {
        prompt: "Light travels in a glass at \\(2 \\times 10^8\\) m/s. The speed of light in air is \\(3 \\times 10^8\\) m/s. Find the refractive index of the glass.",
        steps: [
          "Given: \\(c = 3 \\times 10^8\\) m/s, \\(v = 2 \\times 10^8\\) m/s.",
          "Formula: \\(n = \\dfrac{c}{v}\\).",
          "Substitution: \\(n = \\dfrac{3 \\times 10^8}{2 \\times 10^8} = 1.5\\).",
        ],
        answer: "1.5",
      },
      selfCheckExample: {
        prompt: "The refractive index of diamond is 2.42. Find the speed of light in diamond, taking \\(c = 3 \\times 10^8\\) m/s.",
        steps: [
          "\\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^8}{2.42}\\).",
          "\\(v \\approx 1.24 \\times 10^8\\) m/s.",
        ],
        answer: "About 1.24 × 10⁸ m/s",
      },
      practiceSet: [
        { prompt: "What does \"the refractive index of water is 1.33\" mean?", answer: "The speed of light in air is 1.33 times its speed in water" },
        { prompt: "What is the unit of refractive index?", answer: "It has no unit, being a ratio of two speeds" },
        { prompt: "Of water (1.33) and kerosene (1.44), in which does light travel faster?", answer: "In water, which has the smaller refractive index" },
      ],
      pyqExampleId: "75ba41c9-e18d-46fb-8f5f-b2e4252dd62c",
      traps: [
        {
          title: "Speed in the medium on top",
          body: "n = c / v, with the speed in AIR on top. Since light is slower in the medium, the refractive index of glass or water is always more than 1.",
        },
        {
          title: "Denser means heavier",
          body: "Optically denser means light travels SLOWER in it (larger refractive index). Kerosene is optically denser than water though it is lighter.",
        },
      ],
    },
  ],
};
