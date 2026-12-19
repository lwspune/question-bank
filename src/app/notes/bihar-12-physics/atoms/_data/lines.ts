import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AT_LINES_NOTE: SubtopicNote = {
  subtopicName: "Line Spectra of the Hydrogen Atom",
  title: "Line Spectra of the Hydrogen Atom",
  oneLineDefinition:
    "Hydrogen's lines obey 1/λ = R(1/n₁² − 1/n₂²) with the Rydberg constant R = 1.097 × 10⁷ m⁻¹; jumps down to n = 1 give the Lyman series (ultraviolet), to n = 2 the Balmer series (visible), and to n = 3, 4, 5 the Paschen, Brackett and Pfund series (infrared).",
  whyItMatters:
    "2 questions: the Rydberg constant and its unit (2024 short answer) and which series of hydrogen is visible (2025 MCQ, Balmer).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpat-series",
      name: "The Rydberg formula and the spectral series",
      intuition:
        "Every line of hydrogen is one jump between two Bohr levels. Group the jumps by the level they land on and you get the series; landing on the lowest level means the biggest drops, so the Lyman lines carry the most energy and lie in the ultraviolet.",
      definition:
        "- **Rydberg formula:** \\(\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\), \\(n_2 > n_1\\). The quantity \\(1/\\lambda\\) is the wave number.\n" +
        "- **Rydberg constant:** \\(R = 1.097 \\times 10^7\\) m⁻¹; unit **per metre**.\n" +
        "- **Series:** Lyman \\(n_1 = 1\\) (ultraviolet); Balmer \\(n_1 = 2\\) (**visible**); Paschen 3, Brackett 4, Pfund 5 (infrared).\n" +
        "- **Series limit:** \\(n_2 \\to \\infty\\), giving the shortest wavelength of the series.",
      formula: { label: "Rydberg formula", latex: "\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)" },
      authoredExample: {
        prompt: "Find the shortest wavelength (series limit) of the Balmer series.",
        steps: [
          "\\(n_1 = 2\\), \\(n_2 \\to \\infty\\): \\(\\dfrac{1}{\\lambda} = \\dfrac{R}{4}\\).",
          "\\(\\lambda = \\dfrac{4}{1.097 \\times 10^7} \\approx 3.65 \\times 10^{-7}\\) m = 365 nm.",
        ],
        answer: "About 365 nm",
      },
      selfCheckExample: {
        prompt: "Find the longest wavelength of the Lyman series (from n = 2 to n = 1).",
        steps: ["\\(\\dfrac{1}{\\lambda} = R\\left(1 - \\dfrac{1}{4}\\right) = \\dfrac{3R}{4}\\), so \\(\\lambda = \\dfrac{4}{3 \\times 1.097 \\times 10^7} \\approx 122\\) nm."],
        answer: "About 122 nm",
      },
      practiceSet: [
        { prompt: "Which series of hydrogen lies in the ultraviolet?", answer: "Lyman" },
        { prompt: "What is the unit of the Rydberg constant?", answer: "m⁻¹" },
        { prompt: "To which level do the Paschen lines fall?", answer: "n = 3" },
      ],
      pyqExampleId: "65d17320-bcbb-4a51-86bf-8480d2492419",
      traps: [
        {
          title: "Lyman series is visible",
          body: "Lyman (down to n = 1) is ultraviolet. The visible series is Balmer (down to n = 2).",
        },
        {
          title: "R in metres",
          body: "R appears in 1/λ, so its unit is per metre (m⁻¹).",
        },
        {
          title: "Terms the wrong way round",
          body: "1/n₁² − 1/n₂² with n₁ the LOWER level, so the bracket is positive.",
        },
        {
          title: "Shortest line from the smallest jump",
          body: "The SHORTEST wavelength of a series comes from the LARGEST jump (n₂ = ∞); the longest comes from the nearest level (n₂ = n₁ + 1).",
        },
      ],
    },
  ],
};
