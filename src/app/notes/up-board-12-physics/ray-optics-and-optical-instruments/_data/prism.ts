import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_RO_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction Through a Prism",
  title: "Refraction Through a Prism",
  oneLineDefinition:
    "A prism turns light towards its base; the turning is least when the ray passes symmetrically, giving n = sin((A + δₘ)/2) / sin(A/2), and a thin prism deviates light by (n − 1)A.",
  whyItMatters:
    "19 questions, from every year from 2023 to 2026, nine of them in 2023. The formula n = sin((A + δₘ)/2)/sin(A/2) was derived in 2023 and used in sums in 2023 (three times) and 2024, and the special case A = δₘ was asked in 2023, twice in 2024 and in 2025. The i–δ curve with δₘ marked came in 2025 and 2026. Thin prisms gave four 2023 questions (which colour deviates least, δ for a 10° prism of n = 2, three 15° prisms, n when A = δ) and a 2024 proof that the deviation in water is a quarter of that in air. Total reflection inside a prism: a ray leaving a right-angled prism grazing (2024), the proof that A must exceed sin⁻¹(1/n) (2025), and a prism with one face silvered (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppro-min-deviation",
      name: "Minimum deviation and the refractive index",
      intuition:
        "Turn a prism slowly in a beam and the spot on the wall moves, stops, and moves back. At that turning point the deviation is least, and the ray passes through symmetrically, parallel to the base. That symmetry turns two unknown angles into one, and gives the refractive index from two angles you can measure.",
      definition:
        "- For any ray: \\(r_1 + r_2 = A\\) and \\(i + e = A + \\delta\\).\n" +
        "- **Minimum deviation:** i = e and \\(r_1 = r_2 = \\dfrac{A}{2}\\); the ray inside is parallel to the base. Then \\(i = \\dfrac{A + \\delta_m}{2}\\).\n" +
        "- **Refractive index:** \\(n = \\dfrac{\\sin\\frac{A + \\delta_m}{2}}{\\sin\\frac{A}{2}}\\).\n" +
        "- **When δₘ = A:** \\(n = \\dfrac{\\sin A}{\\sin(A/2)} = 2\\cos\\dfrac{A}{2}\\), i = A and r = A/2.\n" +
        "- **i–δ curve:** δ falls as i rises, reaches a minimum δₘ, then rises again; one δ (except δₘ) occurs at two values of i.",
      formula: {
        label: "Prism at minimum deviation",
        latex: "r_1 + r_2 = A, \\qquad n = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}, \\qquad i = \\frac{A + \\delta_m}{2}",
      },
      authoredExample: {
        prompt: "A prism of angle 60° gives a minimum deviation of 38°. Find its refractive index and the angle of incidence.",
        steps: [
          "\\(n = \\dfrac{\\sin 49^\\circ}{\\sin 30^\\circ} = \\dfrac{0.755}{0.5} = 1.51\\).",
          "\\(i = \\dfrac{60^\\circ + 38^\\circ}{2} = 49^\\circ\\).",
        ],
        answer: "n ≈ 1.51; i = 49°",
      },
      selfCheckExample: {
        prompt: "At minimum deviation, how does the ray travel inside the prism?",
        steps: ["r₁ = r₂ = A/2, so the ray makes equal angles with both faces."],
        answer: "Parallel to the base",
      },
      practiceSet: [
        { prompt: "A prism's angle equals its minimum deviation, A. Write its refractive index.", answer: "2 cos(A/2)" },
        { prompt: "An equilateral prism has n = √3. Find its minimum deviation.", answer: "60°" },
      ],
      pyqExampleId: "7d6faf3b-f674-4522-9990-094106c68e56",
      traps: [
        {
          title: "sin of the whole angle",
          body: "The formula uses HALF-angles: sin((A + δₘ)/2) over sin(A/2).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-thin-prism",
      name: "Deviation by a thin prism and dispersion",
      intuition:
        "For a prism of small angle, the sines of small angles are the angles themselves, and the messy formula collapses: the deviation is just (n − 1) times the prism angle. Since n is a little bigger for violet than for red, violet is turned more and white light spreads into colours.",
      definition:
        "- **Thin prism** (A up to about 10°): \\(\\delta = (n - 1)A\\), whatever the angle of incidence (near normal).\n" +
        "- **Dispersion:** n is largest for violet and smallest for red, so violet deviates most and red least.\n" +
        "- Prisms of the same angle: higher n gives larger deviation.\n" +
        "- **In a liquid:** replace n by \\(\\dfrac{n_g}{n_l}\\). For glass (3/2) in water (4/3): \\(\\dfrac{9}{8} - 1 = \\dfrac{1}{8}\\), a quarter of the 1/2 in air.\n" +
        "- If δ = A for a thin prism, then n − 1 = 1, so n = 2.",
      formula: {
        label: "Thin prism",
        latex: "\\delta = (n - 1)A, \\qquad \\delta_{\\text{liquid}} = \\left(\\frac{n_g}{n_l} - 1\\right)A",
      },
      authoredExample: {
        prompt: "A thin prism of angle 5° is made of glass of refractive index 1.6. Find its deviation.",
        steps: ["\\(\\delta = (1.6 - 1) \\times 5^\\circ = 3^\\circ\\)."],
        answer: "3°",
      },
      selfCheckExample: {
        prompt: "White light passes through a prism. Which colour is deviated least?",
        steps: ["Red has the smallest refractive index."],
        answer: "Red",
      },
      practiceSet: [
        { prompt: "Three 15° prisms have n = 1.6, 1.5 and 1.4. Order their deviations.", answer: "δ₁ > δ₂ > δ₃" },
      ],
      pyqExampleId: "eedb0cea-c5e9-4017-97c1-1909daf7c117",
      traps: [
        {
          title: "Using δ = (n − 1)A for a 60° prism",
          body: "The thin-prism formula is only for SMALL angles. A 60° prism needs the minimum-deviation formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-prism-tir",
      name: "Grazing emergence and total reflection in a prism",
      intuition:
        "The ray inside meets the second face at angle r₂. If r₂ is exactly the critical angle the ray creeps out along the face; if it is larger, the ray cannot get out at all. Since r₂ can never exceed the prism angle, a thin prism can never trap light this way.",
      definition:
        "- **Grazing emergence:** e = 90° when \\(r_2 = C\\), with \\(\\sin C = \\dfrac{1}{n}\\). Then \\(r_1 = A - C\\) and \\(\\sin i = n\\sin(A - C)\\).\n" +
        "- **Total reflection at the second face** needs \\(r_2 > C\\). Since \\(r_2 \\le A\\), this is possible only if \\(A > C = \\sin^{-1}\\dfrac{1}{n}\\).\n" +
        "- **Silvered face:** a ray retraces its path only if it meets the silvered face normally, so r₁ = A.\n" +
        "- **Totally reflecting prism** (45°-90°-45°, glass of C ≈ 42°): a ray entering a short face normally strikes the long face at 45° and is turned through 90°.",
      formula: {
        label: "Prism and the critical angle",
        latex: "r_1 + r_2 = A, \\qquad r_2 = C \\Rightarrow e = 90^\\circ, \\qquad \\text{TIR possible only if } A > \\sin^{-1}\\frac{1}{n}",
      },
      authoredExample: {
        prompt: "A ray enters one short face of a right-angled isosceles glass prism (n = 1.5) normally. What happens at the long face?",
        steps: [
          "\\(C = \\sin^{-1}\\dfrac{1}{1.5} = 41.8^\\circ\\).",
          "The ray meets the long face at 45°, which is more than C, so it is totally reflected and leaves the other short face turned through 90°.",
        ],
        answer: "Totally reflected; turned through 90°",
      },
      selfCheckExample: {
        prompt: "Can total internal reflection occur at the second face of a 30° prism of n = 1.5?",
        steps: ["C ≈ 41.8° and r₂ can be at most 30°, which is less than C."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Write the condition on the prism angle for total internal reflection at the second face.", answer: "A > sin⁻¹(1/n)" },
      ],
      pyqExampleId: "b34b2fea-cdb6-4cff-9f4e-87aa8a2dab22",
      traps: [
        {
          title: "Grazing means i = 90°",
          body: "Grazing EMERGENCE means e = 90°, so the angle inside at the second face equals C.",
        },
      ],
    },
  ],
};
