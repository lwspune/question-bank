import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_WO_INTERFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Interference and Young's Experiment",
  title: "Interference and Young's Double Slit Experiment",
  oneLineDefinition:
    "Light from coherent sources (constant phase difference) interferes: bright where the path difference is nλ, dark where it is (2n + 1)λ/2, with phase difference = (2π/λ) × path difference; in Young's experiment the fringe width is β = λD/d.",
  whyItMatters:
    "9 questions, the biggest page of this chapter: one from 2022, three from 2024, two from 2025 and three from 2026. Two long answers derive the fringe width (2022, and 2024 with a definition of interference). The MCQs ask what makes sources coherent (2024, 2026), how fringe width depends on wavelength (2024), the phase difference for the largest amplitude (2025), why soap bubbles look coloured (2025), the condition for darkness (2026) and how phase and path difference are related (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpwo-coherence",
      name: "Coherent sources and conditions for interference",
      intuition:
        "Two waves arriving crest on crest build a bigger wave; crest on trough, they cancel. For a pattern that stays put, the two sources must keep in step with each other. Two separate bulbs never do, which is why their light never shows fringes.",
      definition:
        "- **Coherent sources:** same frequency and a **constant phase difference**. Made by splitting light from one source (two slits, a thin film).\n" +
        "- **Phase and path:** \\(\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x\\), i.e. path difference \\(\\Delta x = \\dfrac{\\lambda}{2\\pi}\\phi\\).\n" +
        "- **Constructive (bright):** \\(\\Delta x = n\\lambda\\), \\(\\phi = 2n\\pi\\). **Destructive (dark):** \\(\\Delta x = (2n + 1)\\dfrac{\\lambda}{2}\\), \\(\\phi = (2n + 1)\\pi\\).\n" +
        "- **Resultant amplitude** of two equal waves a: \\(A = 2a\\cos\\dfrac{\\phi}{2}\\), largest (2a) at φ = 0, zero at φ = π. Intensity \\(\\propto A^2\\).\n" +
        "- **Thin films** (soap bubbles, oil on water) look coloured because light reflected from the two surfaces interferes.",
      formula: { label: "Phase difference and path difference", latex: "\\phi = \\frac{2\\pi}{\\lambda}\\,\\Delta x" },
      authoredExample: {
        prompt: "Two coherent waves of wavelength 500 nm reach a point with a path difference of 1250 nm. Find the phase difference. Is the point bright or dark?",
        steps: [
          "\\(\\phi = \\dfrac{2\\pi}{500} \\times 1250 = 5\\pi\\).",
          "5π is an odd multiple of π (Δx = 2.5λ), so the point is dark.",
        ],
        answer: "5π; dark",
      },
      selfCheckExample: {
        prompt: "Two waves of amplitude 3 units meet with a phase difference of 2π/3. Find the resultant amplitude.",
        steps: ["\\(A = 2a\\cos\\dfrac{\\phi}{2} = 2 \\times 3 \\times \\cos 60^\\circ = 3\\) units."],
        answer: "3 units",
      },
      practiceSet: [
        { prompt: "What makes two sources coherent?", answer: "A constant phase difference (and the same frequency)" },
        { prompt: "Why do two separate bulbs not give interference fringes?", answer: "They are not coherent: their phase difference changes randomly" },
        { prompt: "Why does a soap bubble look coloured?", answer: "Interference of light reflected from the two surfaces of the film" },
      ],
      pyqExampleId: "764a3633-bece-4936-973c-e49b5335ead5",
      traps: [
        {
          title: "nλ for a dark fringe",
          body: "A path difference of nλ gives a BRIGHT fringe. Darkness needs an odd number of half wavelengths, (2n + 1)λ/2.",
        },
        {
          title: "2π/λ the wrong way round",
          body: "One wavelength of path is 2π of phase. So path = (λ/2π) × phase, and phase = (2π/λ) × path.",
        },
        {
          title: "Equal intensities make sources coherent",
          body: "Coherence is about a STEADY phase difference. Two equally bright but independent sources are not coherent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpwo-ydse",
      name: "Young's double slit experiment and fringe width",
      intuition:
        "Two slits a tiny distance apart act as two copies of one source. On a far screen, every point is a little nearer one slit than the other, and that difference grows steadily across the screen, giving evenly spaced bright and dark bands.",
      definition:
        "**Board derivation:** slits \\(S_1\\), \\(S_2\\) a distance d apart, screen at D (D ≫ d), point P at height y from the centre O.\n" +
        "- \\((S_2P)^2 - (S_1P)^2 = 2yd\\); with \\(S_2P + S_1P \\approx 2D\\), path difference \\(= \\dfrac{yd}{D}\\).\n" +
        "- **Bright:** \\(\\dfrac{yd}{D} = n\\lambda\\), so \\(y_n = \\dfrac{n\\lambda D}{d}\\). **Dark:** \\(y_n' = \\dfrac{(2n - 1)\\lambda D}{2d}\\).\n" +
        "- **Fringe width:** \\(\\beta = y_{n+1} - y_n = \\dfrac{\\lambda D}{d}\\), the same for bright and dark fringes.\n" +
        "- \\(\\beta \\propto \\lambda\\) (red fringes wider than blue), \\(\\beta \\propto D\\), \\(\\beta \\propto \\dfrac{1}{d}\\). In a liquid of index μ, β becomes β/μ.",
      formula: { label: "Fringe width", latex: "\\beta = \\frac{\\lambda D}{d}" },
      authoredExample: {
        prompt: "In Young's experiment, d = 0.3 mm, D = 1.5 m and λ = 600 nm. Find the fringe width.",
        steps: ["\\(\\beta = \\dfrac{600 \\times 10^{-9} \\times 1.5}{0.3 \\times 10^{-3}} = 3 \\times 10^{-3}\\) m = 3 mm."],
        answer: "3 mm",
      },
      selfCheckExample: {
        prompt: "The slit separation is doubled. What happens to the fringe width?",
        steps: ["\\(\\beta \\propto 1/d\\), so it halves."],
        answer: "It halves",
      },
      practiceSet: [
        { prompt: "How does fringe width depend on wavelength?", answer: "It is directly proportional to it" },
        { prompt: "Are red fringes wider or narrower than blue ones?", answer: "Wider" },
      ],
      pyqExampleId: "35ca1b0a-2548-40fb-8481-136de2397830",
      traps: [
        {
          title: "β ∝ 1/λ",
          body: "β = λD/d: fringe width grows WITH wavelength.",
        },
        {
          title: "d and D swapped",
          body: "The slit separation d is BELOW the line and the screen distance D on top. Moving the screen back widens the fringes.",
        },
      ],
    },
  ],
};
