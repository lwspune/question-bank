import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_WO_DIFFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Diffraction",
  title: "Diffraction at a Single Slit",
  oneLineDefinition:
    "Light bends round the edges of a narrow slit and spreads into a broad central maximum with weaker side bands; the minima lie at a sin θ = nλ, so the central maximum spans 2λ/a.",
  whyItMatters:
    "10 questions, from every year from 2023 to 2026. The angular or linear width of the central maximum, with a drawing of the intensity pattern, was asked in 2023, 2024 (twice), 2025 (twice) and 2026; the position of the minima in 2026 (twice); a second minimum at 60° giving the slit width in 2025; and a first minimum of 660 nm meeting a first maximum of another wavelength in 2023. Interference and diffraction were compared in 2024, a comparison also asked with Young's experiment on the previous page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppwo-single-slit",
      name: "Minima, maxima and the central maximum",
      intuition:
        "Split the slit into two halves. If light from the top edge and the bottom edge differs in path by one whole wavelength, every point in the top half has a partner in the bottom half half a wavelength behind, and they cancel in pairs. That gives darkness at a sin θ = λ, and the bright region between the two first minima is the central maximum.",
      definition:
        "- **Minima:** \\(a\\sin\\theta = n\\lambda\\), n = 1, 2, 3, …\n" +
        "- **Secondary maxima** (approximately): \\(a\\sin\\theta = \\left(n + \\dfrac{1}{2}\\right)\\lambda\\), much fainter than the central one.\n" +
        "- **Central maximum:** angular width \\(2\\theta = \\dfrac{2\\lambda}{a}\\), linear width on a screen at distance D: \\(\\dfrac{2\\lambda D}{a}\\). It is twice as wide as each secondary maximum.\n" +
        "- **Width grows** with λ and D, and shrinks as the slit a widens.\n" +
        "- **Largest angle:** sin θ cannot exceed 1, so θ can be at most 90°; a slit narrower than λ shows no minimum at all.",
      formula: {
        label: "Single slit diffraction",
        latex: "a\\sin\\theta_n = n\\lambda, \\qquad 2\\theta_0 = \\frac{2\\lambda}{a}, \\qquad W = \\frac{2\\lambda D}{a}",
      },
      authoredExample: {
        prompt: "Light of 500 nm falls normally on a slit 0.2 mm wide, with a screen 1.5 m away. Find the angular and linear width of the central maximum.",
        steps: [
          "\\(2\\theta = \\dfrac{2 \\times 5 \\times 10^{-7}}{2 \\times 10^{-4}} = 5 \\times 10^{-3}\\) rad.",
          "\\(W = 5 \\times 10^{-3} \\times 1.5 = 7.5 \\times 10^{-3}\\) m = 7.5 mm.",
        ],
        answer: "5 × 10⁻³ rad; 7.5 mm",
      },
      selfCheckExample: {
        prompt: "The slit is made narrower. What happens to the central maximum?",
        steps: ["Its width is 2λ/a, so a smaller a gives a larger width."],
        answer: "It becomes wider",
      },
      practiceSet: [
        { prompt: "The first minimum is at 30°. Find the slit width in terms of λ.", answer: "2λ" },
        { prompt: "Find the angular width of the central maximum for 600 nm and a 0.1 mm slit.", answer: "0.012 rad" },
      ],
      pyqExampleId: "f6b8a6eb-e378-4482-86cd-4a48f9424ac8",
      traps: [
        {
          title: "Minima at (n + ½)λ",
          body: "This is the reverse of Young's fringes: in a single slit, a sin θ = nλ gives DARK bands, and the half-integers give the faint bright ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppwo-compare",
      name: "Interference and diffraction compared",
      intuition:
        "Both are waves adding up, so the difference is only in what adds. Interference adds two separate coherent sources; diffraction adds many wavelets from the same wavefront, and that is why its bands are uneven and its dark parts not quite dark.",
      definition:
        "Boards ask for four or five points of difference. Learn them as a table, and say first that both come from superposition of waves.",
      table: {
        columns: ["Point", "Interference", "Diffraction"],
        rows: [
          { cells: ["Cause", "Superposition of waves from two coherent sources", "Superposition of wavelets from different points of one wavefront"], pyqExampleId: "4d8e363f-dd3e-4909-b281-b925bdeeda2f" },
          { cells: ["Fringe width", "All fringes equal", "Central maximum twice as wide as the others"], pyqExampleId: "23ca6e76-37ed-4328-92c0-92fdfcd5d0ee" },
          { cells: ["Intensity of bright bands", "All equal", "Falls off quickly away from the centre"] },
          { cells: ["Dark bands", "Perfectly dark", "Not perfectly dark"] },
          { cells: ["Number of fringes", "Many, clearly seen", "Few, the outer ones very faint"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two differences between interference and diffraction fringes.", answer: "Interference fringes are of equal width and equal brightness; diffraction bands are unequal in both" },
      ],
      pyqExampleId: "4d8e363f-dd3e-4909-b281-b925bdeeda2f",
      traps: [
        {
          title: "Diffraction needs two sources",
          body: "Diffraction happens with ONE slit; the wavelets come from different parts of the same wavefront.",
        },
      ],
    },
  ],
};
