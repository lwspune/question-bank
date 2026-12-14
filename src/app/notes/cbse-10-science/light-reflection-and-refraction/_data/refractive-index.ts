import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LR_REFRACTIVE_INDEX_NOTE: SubtopicNote = {
  subtopicName: "Refractive Index",
  title: "Refractive Index and Optical Density",
  oneLineDefinition:
    "The absolute refractive index of a medium is the speed of light in vacuum divided by its speed in the medium; a medium with a higher refractive index is optically denser, and light is slower in it.",
  whyItMatters:
    "24 questions, twenty of them from the board papers. A refractive-index question was set every year from 2023 to 2026: find a speed or a refractive index from n = c/v, find the refractive index of one medium with respect to another, use Snell's law on a ray diagram, or arrange media by optical density or by the speed of light in them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslr-refractive-index",
      name: "Refractive index: absolute and relative",
      intuition:
        "Refractive index is a slowness score. A refractive index of 1.5 for glass means light goes one and a half times as fast in vacuum as in glass.",
      definition:
        "- **Absolute refractive index** of a medium: \\(n_m = \\dfrac{c}{v}\\), the speed of light in **vacuum** (\\(c = 3 \\times 10^8\\) m/s) divided by the speed of light in the medium. It has **no unit**, and for a material medium it is more than 1.\n" +
        "- \"The refractive index of diamond is 2.42\" means light travels **2.42 times faster in vacuum** than in diamond.\n" +
        "- **Refractive index of medium 2 with respect to medium 1:** \\(n_{21} = \\dfrac{v_1}{v_2} = \\dfrac{n_2}{n_1}\\). Read it as \"2 with respect to 1\": the medium **named first goes on top** when you use absolute indices.\n" +
        "- And \\(n_{12} = \\dfrac{1}{n_{21}}\\).\n" +
        "- **Snell's law** links it to angles: \\(n_{21} = \\dfrac{\\sin i}{\\sin r}\\), with i in medium 1 and r in medium 2. Measure both angles from the normal.\n" +
        "- To find a speed in one medium from a speed in another, use \\(n_1 v_1 = n_2 v_2\\).",
      formula: {
        label: "Refractive index",
        latex: "n_m = \\dfrac{c}{v}, \\qquad n_{21} = \\dfrac{v_1}{v_2} = \\dfrac{n_2}{n_1} = \\dfrac{\\sin i}{\\sin r}",
      },
      authoredExample: {
        prompt: "The absolute refractive indices of glass and water are 3/2 and 4/3. If the speed of light in glass is 2 × 10⁸ m/s, find the speed of light in water.",
        steps: [
          "\\(n_{\\text{g}} v_{\\text{g}} = n_{\\text{w}} v_{\\text{w}}\\).",
          "\\(v_{\\text{w}} = \\dfrac{n_{\\text{g}} v_{\\text{g}}}{n_{\\text{w}}} = \\dfrac{\\tfrac{3}{2} \\times 2 \\times 10^8}{\\tfrac{4}{3}}\\).",
          "\\(= 3 \\times 10^8 \\times \\dfrac{3}{4} = \\dfrac{9}{4} \\times 10^8\\) m/s.",
        ],
        answer: "9/4 × 10⁸ m/s, that is 2.25 × 10⁸ m/s",
      },
      selfCheckExample: {
        prompt: "The absolute refractive indices of media X and Y are 6/5 and 4/3. Find the refractive index of Y with respect to X.",
        steps: [
          "\\(n_{YX} = \\dfrac{n_Y}{n_X}\\).",
          "\\(= \\dfrac{4/3}{6/5} = \\dfrac{4 \\times 5}{3 \\times 6} = \\dfrac{10}{9}\\).",
        ],
        answer: "10/9",
      },
      practiceSet: [
        { prompt: "Light travels at 2.25 × 10⁸ m/s in a medium. Find its absolute refractive index.", answer: "4/3" },
        { prompt: "Light enters glass of refractive index 1.50 from air. Find its speed in the glass.", answer: "2 × 10⁸ m/s" },
        { prompt: "Diamond and water have absolute refractive indices 2.42 and 1.33. Find the refractive index of water with respect to diamond.", answer: "1.33 / 2.42 ≈ 0.55" },
        { prompt: "A ray at i = 60° enters medium 2 with n₂₁ = √3. Find the angle of refraction.", answer: "30°" },
      ],
      pyqExampleId: "f28186ef-4dd1-4bc6-819b-1c86d5d94fd4",
      traps: [
        {
          title: "Turning the ratio upside down",
          body: "The refractive index of Y with respect to X is n_Y / n_X. With 6/5 for X and 4/3 for Y it is 10/9, not 9/10 (board 2025).",
        },
        {
          title: "Using c in the speed-to-speed step",
          body: "From glass to water, v_water = n_glass × v_glass / n_water; the speed in vacuum does not appear (board 2024).",
        },
        {
          title: "Taking the angle from the boundary",
          body: "A ray drawn at 30° to the boundary has i = 60°. Snell's law needs the angles from the normal (board 2026).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslr-optical-density",
      name: "Optical density and the speed of light",
      intuition:
        "Optically denser is a statement about light, not about weight. Kerosene floats on water yet slows light more than water does.",
      definition:
        "- Of two media, the one with the **larger refractive index** is **optically denser**; the other is **optically rarer**.\n" +
        "- Light is **slower** in the optically denser medium, so the **higher the refractive index, the lower the speed**: \\(v = \\dfrac{c}{n}\\).\n" +
        "- A ray going from rarer to denser bends **towards** the normal; the denser the second medium, the **smaller the angle of refraction** for the same angle of incidence.\n" +
        "- If a ray from Y into X bends **away** from the normal, X is **rarer** than Y and light is **faster** in X.\n" +
        "- **Optical density is not mass density.** Kerosene (n = 1.44) is optically denser than water (n = 1.33), but its mass density is lower.\n" +
        "- In NCERT's Table 9.3, **diamond** (2.42) has the highest optical density and **air** (1.0003) the lowest; of kerosene, turpentine and water, light is fastest in **water**.",
      table: {
        columns: ["Medium", "Refractive index", "Compared with water"],
        rows: [
          { cells: ["Air", "1.0003", "Rarer, light much faster"] },
          { cells: ["Water", "1.33", "Same"] },
          {
            cells: ["Kerosene", "1.44", "Optically denser, but lighter in mass"],
            noteAmber: "Board 2025: kerosene is optically denser than water yet has the lower mass density.",
            pyqExampleId: "b28bf6b6-cde9-4640-ad34-3d8c351ecaa2",
          },
          { cells: ["Turpentine oil", "1.47", "Optically denser"] },
          { cells: ["Crown glass", "1.52", "Optically denser"] },
          { cells: ["Carbon disulphide", "1.63", "Optically denser"] },
          { cells: ["Diamond", "2.42", "Densest in the table"] },
        ],
      },
      practiceSet: [
        { prompt: "Kerosene, turpentine and water: in which does light travel fastest?", answer: "Water (lowest refractive index)" },
        { prompt: "Speeds: A 2.25, B 2.00, C 2.08 (× 10⁸ m/s). Arrange in ascending order of optical density.", answer: "A < C < B" },
        { prompt: "Refractive indices: glass 1.5, water 1.33, carbon disulphide 1.62. Same angle of incidence: increasing order of angle of refraction?", answer: "Carbon disulphide < glass < water" },
        { prompt: "A ray from air into medium X bends towards the normal. Compare the speed of light in X with air.", answer: "Slower in X; X is optically denser" },
      ],
      pyqExampleId: "e531a75f-f5c3-4623-94ee-bcec33a6cfbb",
      traps: [
        {
          title: "Optically denser means heavier",
          body: "Optical density follows the refractive index, not mass density: kerosene is optically denser than water but lighter (board 2025).",
        },
        {
          title: "Highest refractive index, largest angle of refraction",
          body: "It is the other way: the medium with the highest refractive index bends the ray most, so its angle of refraction is smallest (board 2023).",
        },
      ],
    },
  ],
};
