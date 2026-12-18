import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_RO_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Total Internal Reflection",
  title: "Refraction and Total Internal Reflection",
  oneLineDefinition:
    "Light bends at a boundary by Snell's law, n₁ sin i = n₂ sin r; going from a denser to a rarer medium beyond the critical angle, given by sin C = 1/n, it is totally reflected, which is how an optical fibre works.",
  whyItMatters:
    "11 questions, from every year from 2023 to 2026. Total internal reflection is explained or drawn in 2024, twice in 2025 and in 2026, with the working of an optical fibre in 2023, 2024 and 2026 and two of its uses in 2025. The condition for it came as an MCQ in 2026. The sums: the least refractive index of a slab for total reflection at its side face (2023), a slab in a liquid (2026), the angle of refraction for 60° incidence on a medium of index √3 (2024), and the apparent depth formula with n = c/v (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppro-snell",
      name: "Snell's law, refractive index and apparent depth",
      intuition:
        "Light slows down in glass or water, and a beam meeting the surface at a slant has one edge slowed first, so it swings round. A pool looks shallower than it is for the same reason: the light from the bottom bends away from the normal as it leaves, and the eye traces it back to a point higher up.",
      definition:
        "- **Refractive index:** \\(n = \\dfrac{c}{v}\\), speed in vacuum (or air) over speed in the medium. Relative index \\({}_1n_2 = \\dfrac{n_2}{n_1} = \\dfrac{v_1}{v_2}\\).\n" +
        "- **Snell's law:** \\(n_1\\sin i = n_2\\sin r\\). Entering a denser medium the ray bends towards the normal.\n" +
        "- **Apparent depth** (viewed nearly along the normal): \\(n = \\dfrac{\\text{real depth}}{\\text{apparent depth}}\\). Derived with small angles, where sin ≈ tan.\n" +
        "- The object seems raised by \\(h\\left(1 - \\dfrac{1}{n}\\right)\\).",
      formula: {
        label: "Snell's law and apparent depth",
        latex: "n = \\frac{c}{v}, \\qquad n_1\\sin i = n_2\\sin r, \\qquad n = \\frac{\\text{real depth}}{\\text{apparent depth}}",
      },
      authoredExample: {
        prompt: "A coin lies at the bottom of a tank of water 12 cm deep (n = 4/3). How deep does it appear, and by how much is it raised?",
        steps: [
          "Apparent depth \\(= \\dfrac{12}{4/3} = 9\\) cm.",
          "Raised by 12 − 9 = 3 cm.",
        ],
        answer: "9 cm; raised by 3 cm",
      },
      selfCheckExample: {
        prompt: "Light goes from air into glass (n = 1.5) at 30° to the normal. Find the angle of refraction.",
        steps: ["\\(\\sin r = \\dfrac{\\sin 30^\\circ}{1.5} = 0.333\\), so \\(r \\approx 19.5^\\circ\\)."],
        answer: "About 19.5°",
      },
      practiceSet: [
        { prompt: "Light travels at 2 × 10⁸ m/s in a liquid. Find its refractive index.", answer: "1.5" },
        { prompt: "A ray enters a medium of index √3 at 60°. Find the angle of refraction.", answer: "30°" },
      ],
      pyqExampleId: "3390b38c-e3b1-4eac-ac01-7a84a8d3f7a0",
      traps: [
        {
          title: "Dividing the wrong way",
          body: "Apparent depth is SMALLER than the real depth when you look from the rarer medium: divide the real depth by n.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-critical-angle",
      name: "Critical angle and total internal reflection",
      intuition:
        "Leaving glass for air, a ray bends away from the normal. Tilt it more and the refracted ray creeps down to skim the surface. Tilt it further still and it has nowhere to go: every bit of the light reflects back inside, brighter than any mirror.",
      definition:
        "- **Critical angle C:** the angle of incidence in the denser medium for which the angle of refraction is 90°. \\(\\sin C = \\dfrac{n_2}{n_1}\\); into air, \\(\\sin C = \\dfrac{1}{n}\\).\n" +
        "- **Total internal reflection:** when light goes from a denser to a rarer medium at an angle of incidence greater than C, no light is refracted and all of it reflects back.\n" +
        "- **Conditions:** (i) denser to rarer; (ii) angle of incidence greater than the critical angle.\n" +
        "- **Slab problems:** find the angle inside from Snell's law at the first face, then the angle at the next face from the geometry (for a perpendicular face it is 90° − r), and require it to exceed C.",
      formula: {
        label: "Critical angle",
        latex: "\\sin C = \\frac{n_2}{n_1} = \\frac{1}{n}\\ (\\text{into air}), \\qquad \\text{TIR when } i > C",
      },
      authoredExample: {
        prompt: "Find the critical angle for glass of refractive index 1.5 against air, and against water (n = 1.33).",
        steps: [
          "Air: \\(\\sin C = \\dfrac{1}{1.5} = 0.667\\), \\(C \\approx 41.8^\\circ\\).",
          "Water: \\(\\sin C = \\dfrac{1.33}{1.5} = 0.887\\), \\(C \\approx 62.5^\\circ\\).",
        ],
        answer: "About 41.8° and 62.5°",
      },
      selfCheckExample: {
        prompt: "The critical angle in a medium is α. What must the angle of incidence β be for total internal reflection?",
        steps: ["The ray must strike beyond the critical angle."],
        answer: "β > α",
      },
      practiceSet: [
        { prompt: "What is total internal reflection? Give the two conditions for it.", answer: "All light reflected back at a boundary; light must go from denser to rarer and the angle of incidence must exceed the critical angle" },
        { prompt: "Does the critical angle of glass rise or fall when the glass is put in water?", answer: "It rises" },
      ],
      pyqExampleId: "55838c09-4a9e-4fe5-9f49-e58f73c9cfc4",
      traps: [
        {
          title: "Rarer to denser",
          body: "Total internal reflection can happen only when light goes from the DENSER medium towards the rarer one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppro-tir-uses",
      name: "Optical fibre and other uses of total internal reflection",
      intuition:
        "Trap light inside glass by making it hit the walls more steeply than the critical angle, and it bounces along a hair-thin fibre for kilometres without escaping. The same effect makes diamonds sparkle and roads seem wet on a hot day.",
      definition:
        "**Optical fibre:** a very thin glass or quartz fibre with a **core** of higher refractive index inside a **cladding** of lower refractive index. Light entering one end meets the core-cladding boundary at more than the critical angle and is totally reflected again and again, so it travels along the fibre, even round bends, with very little loss.",
      table: {
        columns: ["Use", "How total internal reflection works there"],
        rows: [
          { cells: ["Optical fibres", "Carry telephone and internet signals and let doctors see inside the body (endoscopy)"], pyqExampleId: "1e149d2a-9137-415e-a07b-e5edf984d8fa" },
          { cells: ["Sparkle of a diamond", "Its critical angle is small (about 24°), so light reflects many times inside before leaving"] },
          { cells: ["Mirage", "Air near hot ground is rarer; light from the sky bends until it is totally reflected upward"] },
          { cells: ["Totally reflecting prisms", "Right-angled glass prisms turn light through 90° or 180° in binoculars and periscopes"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two applications of total internal reflection.", answer: "Optical fibres and the sparkle of a diamond (also mirages, reflecting prisms)" },
        { prompt: "Which has the higher refractive index in an optical fibre, the core or the cladding?", answer: "The core" },
      ],
      pyqExampleId: "1e149d2a-9137-415e-a07b-e5edf984d8fa",
      traps: [
        {
          title: "Cladding denser than the core",
          body: "The core must be DENSER than the cladding, otherwise light would not be totally reflected at their boundary.",
        },
      ],
    },
  ],
};
