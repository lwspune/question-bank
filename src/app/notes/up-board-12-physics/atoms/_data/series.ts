import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AT_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Line Spectra of the Hydrogen Atom",
  title: "The Hydrogen Spectrum and its Series",
  oneLineDefinition:
    "Jumps ending on n = 1, 2, 3, 4 and 5 give the Lyman, Balmer, Paschen, Brackett and Pfund series, with 1/λ = R(1/n₁² − 1/n₂²) and R = 1.097 × 10⁷ m⁻¹.",
  whyItMatters:
    "9 questions, from every year from 2023 to 2026. The energy level diagram with the series marked was asked in 2023 (all five series and their regions), 2025 (Balmer and Paschen) and 2025 again with the ratio of two wavelengths. Wavelength sums came in 2023 (Hα, Hβ and the Balmer limit; the levels behind a 1025 Å line) and 2026 (the second Balmer line from the first), and the region of the Lyman series was an MCQ in 2026. Counting the lines between n = 1 and n = 4 (2024) and finding two levels joined by a 2.55 eV photon (2026) complete it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppat-series",
      name: "The series and the Rydberg formula",
      intuition:
        "Every line of hydrogen is a fall from a higher level to a lower one. Group the falls by where they land and you get the series. Landing on n = 1 is the biggest drop, so the Lyman lines are ultraviolet; landing on n = 2 gives the visible Balmer lines; landing higher gives infrared.",
      definition:
        "- **Rydberg formula:** \\(\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\), R = 1.097 × 10⁷ m⁻¹, n₂ > n₁.\n" +
        "- **Lyman** (n₁ = 1): ultraviolet. **Balmer** (n₁ = 2): visible. **Paschen** (3), **Brackett** (4), **Pfund** (5): infrared.\n" +
        "- **First line** of a series: n₂ = n₁ + 1 (longest wavelength). **Series limit:** n₂ = ∞ (shortest wavelength), \\(\\lambda = \\dfrac{n_1^2}{R}\\).\n" +
        "- Equivalent in energy: \\(\\Delta E = 13.6\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\) eV, then \\(\\lambda = \\dfrac{12400}{\\Delta E}\\) Å.\n" +
        "- **Energy level diagram:** horizontal lines at −13.6, −3.4, −1.51, −0.85, −0.54 … 0 eV, closer together going up, with downward arrows for each series.",
      formula: {
        label: "Rydberg formula",
        latex: "\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\qquad R = 1.097 \\times 10^{7}\\ \\text{m}^{-1}",
      },
      authoredExample: {
        prompt: "Find the wavelengths of the first line and the series limit of the Lyman series.",
        steps: [
          "First line (2 → 1): \\(\\dfrac{1}{\\lambda} = R\\left(1 - \\dfrac{1}{4}\\right) = \\dfrac{3R}{4}\\), so \\(\\lambda = \\dfrac{4}{3 \\times 1.097 \\times 10^7} \\approx 1215\\) Å.",
          "Limit (∞ → 1): \\(\\lambda = \\dfrac{1}{R} \\approx 912\\) Å.",
        ],
        answer: "About 1215 Å and 912 Å",
      },
      selfCheckExample: {
        prompt: "In which region of the spectrum does the Paschen series lie?",
        steps: ["It ends on n = 3, a small energy drop."],
        answer: "Infrared",
      },
      practiceSet: [
        { prompt: "Find the ratio of the wavelengths of the first Lyman line to the first Balmer line.", answer: "5 : 27" },
        { prompt: "Which series of hydrogen lies in the visible region?", answer: "Balmer" },
      ],
      pyqExampleId: "9dec90a8-5cec-4bab-a7b5-2b977149011a",
      traps: [
        {
          title: "First line is the shortest",
          body: "The first line of a series has the LONGEST wavelength (smallest jump); the series limit is the shortest.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppat-line-count",
      name: "Counting lines and finding the levels",
      intuition:
        "An atom raised to level n can fall back by any route, one rung or several at a time, so every pair of levels gives a line. Absorption from the ground state is simpler: it only goes up from n = 1, one line for each higher level.",
      definition:
        "- **Emission** lines from level n down to n = 1: \\(\\dfrac{n(n - 1)}{2}\\).\n" +
        "- **Absorption** lines from the ground state up to level n: n − 1.\n" +
        "- **Finding two levels** from an absorbed photon: try pairs of levels whose energy gap equals the photon energy; −13.6/n² gives −3.4, −1.51, −0.85, −0.54 eV.",
      formula: {
        label: "Number of lines",
        latex: "N_{\\text{emission}} = \\frac{n(n - 1)}{2}, \\qquad N_{\\text{absorption}} = n - 1",
      },
      authoredExample: {
        prompt: "Hydrogen atoms are raised from n = 1 to n = 5. How many lines appear in the emission spectrum and in the absorption spectrum?",
        steps: [
          "Emission: \\(\\dfrac{5 \\times 4}{2} = 10\\).",
          "Absorption from n = 1: 5 − 1 = 4.",
        ],
        answer: "10 and 4",
      },
      selfCheckExample: {
        prompt: "Excited hydrogen atoms absorb 0.66 eV photons. Between which levels do they move?",
        steps: ["−1.51 eV (n = 3) to −0.85 eV (n = 4) is a gap of 0.66 eV."],
        answer: "From n = 3 to n = 4",
      },
      practiceSet: [
        { prompt: "How many emission lines can hydrogen atoms in n = 3 give?", answer: "3" },
      ],
      pyqExampleId: "de8af146-88c1-4545-b6d5-e3fdc3b4b9dc",
      traps: [
        {
          title: "Absorption lines equal emission lines",
          body: "Atoms absorb from the ground state, so absorption shows only n − 1 lines, fewer than the n(n − 1)/2 in emission.",
        },
      ],
    },
  ],
};
