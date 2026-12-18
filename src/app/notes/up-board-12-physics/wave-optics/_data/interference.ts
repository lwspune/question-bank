import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_WO_INTERFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Interference and Young's Experiment",
  title: "Interference and Young's Double Slit",
  oneLineDefinition:
    "Two coherent waves add to I = I₁ + I₂ + 2√(I₁I₂) cos φ; in Young's double slit this gives equally spaced bright and dark fringes of width β = λD/d.",
  whyItMatters:
    "22 questions, from every year from 2023 to 2026, seven each in 2023 and 2025. Fringe positions and β = λD/d, derived or used in sums, came in 2023 (four times, once with two wavelengths whose bright fringes meet), 2025 (twice) and 2026. Resultant intensity was asked in 2023 (coherent and incoherent waves of 9I and 4I, the intensity formula derived, slit widths from a 9 : 1 ratio), 2024 and twice in 2025 (intensity at a path difference of λ/3 or λ/4). Coherent sources and the conditions for interference came in 2024 (three times), 2025 (twice) and 2026, and how the fringe width changes in 2025 and twice in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppwo-coherent",
      name: "Coherent sources and conditions for interference",
      intuition:
        "Two bulbs never make fringes: each flickers its phase millions of times a second at random, so bright and dark spots move too fast to see. Young took one source and split it into two slits, so whatever the source did, both slits did together. That locked phase is coherence.",
      definition:
        "**Interference** is the redistribution of light energy when two coherent waves overlap: bright where they meet in phase, dark where they meet out of phase. **Coherent sources** emit waves of the same frequency with a constant phase difference; in practice both come from one source. The conditions for sustained, clearly visible fringes are listed below.",
      table: {
        columns: ["Kind", "Condition"],
        rows: [
          { cells: ["Constructive (bright)", "Path difference = nλ, phase difference = 2nπ"], pyqExampleId: "c67e53c9-75fe-44fe-a79e-2405e5476c2a" },
          { cells: ["Destructive (dark)", "Path difference = (2n − 1)λ/2, phase difference = (2n − 1)π"] },
          { cells: ["Sustained interference", "Sources coherent: same frequency, constant phase difference"], pyqExampleId: "f7b00db1-0fb2-4d6c-a88f-78a4fa9493ab" },
          { cells: ["Good contrast", "Equal or nearly equal amplitudes, so dark fringes are really dark"] },
          { cells: ["Fringes wide enough to see", "Slits narrow and close together, screen far away"] },
          { cells: ["Monochromatic light", "One wavelength, or the fringes of different colours overlap"] },
          { cells: ["Coherent source", "Two sources derived from one, as the two slits lit by one slit"], pyqExampleId: "bce61277-9b72-473e-9198-3931ccb55fdd" },
        ],
      },
      practiceSet: [
        { prompt: "Why can two separate sodium lamps not show interference?", answer: "Their phase difference changes randomly, so they are not coherent" },
        { prompt: "Write the path difference for the third dark fringe.", answer: "5λ/2" },
      ],
      pyqExampleId: "f7b00db1-0fb2-4d6c-a88f-78a4fa9493ab",
      traps: [
        {
          title: "Same frequency is enough",
          body: "Equal frequency alone does not make sources coherent; the phase difference must also stay constant in time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppwo-intensity",
      name: "Resultant intensity",
      intuition:
        "Intensity goes with the square of amplitude, so it is the amplitudes that add, not the intensities. In phase, amplitudes add and the light is brighter than the sum; out of phase they subtract. With incoherent sources the cos φ term averages to zero and you are back to plain addition.",
      definition:
        "- For waves \\(a_1\\sin\\omega t\\) and \\(a_2\\sin(\\omega t + \\phi)\\): \\(A^2 = a_1^2 + a_2^2 + 2a_1a_2\\cos\\phi\\), so \\(I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi\\).\n" +
        "- \\(I_{max} = (\\sqrt{I_1} + \\sqrt{I_2})^2\\), \\(I_{min} = (\\sqrt{I_1} - \\sqrt{I_2})^2\\), and \\(\\dfrac{I_{max}}{I_{min}} = \\left(\\dfrac{a_1 + a_2}{a_1 - a_2}\\right)^2\\).\n" +
        "- **Incoherent sources:** \\(I = I_1 + I_2\\).\n" +
        "- **Equal slits** (I₀ each): \\(I = 4I_0\\cos^2\\dfrac{\\phi}{2}\\), with \\(\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x\\).\n" +
        "- Intensity from a slit is proportional to its width, so slit widths are in the ratio of the intensities, \\(a_1^2 : a_2^2\\).",
      formula: {
        label: "Interference of two waves",
        latex: "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi, \\qquad I = 4I_0\\cos^2\\frac{\\phi}{2}, \\qquad \\phi = \\frac{2\\pi}{\\lambda}\\Delta x",
      },
      authoredExample: {
        prompt: "Two waves of intensities 16I and I meet. Find the maximum and minimum intensity if they are coherent, and the intensity if they are not.",
        steps: [
          "\\(I_{max} = (4 + 1)^2 I = 25I\\); \\(I_{min} = (4 - 1)^2 I = 9I\\).",
          "Incoherent: \\(16I + I = 17I\\).",
        ],
        answer: "25I and 9I; 17I",
      },
      selfCheckExample: {
        prompt: "Two equal coherent waves meet with a path difference of λ/2. What is the intensity there?",
        steps: ["φ = π, so cos²(π/2) = 0."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "The amplitudes from two slits are in the ratio 3 : 1. Find Iₘₐₓ : Iₘᵢₙ.", answer: "4 : 1" },
        { prompt: "The central bright fringe has intensity K. Find the intensity where the path difference is λ/6.", answer: "3K/4" },
      ],
      pyqExampleId: "0a1d524b-f7d7-4230-b076-08e5a76ae922",
      traps: [
        {
          title: "Adding intensities for coherent waves",
          body: "Coherent intensities do not simply add: 9I and 4I give anything from I to 25I. Only incoherent ones give 13I.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppwo-fringe-width",
      name: "Fringe positions and fringe width",
      intuition:
        "Move up the screen and the path difference from the two slits grows steadily, in step with the distance. Every time it grows by one more wavelength a new bright fringe appears, so the fringes are evenly spaced. Close slits or a far screen spread them out.",
      definition:
        "- Path difference at a point y on the screen: \\(\\Delta x = \\dfrac{y d}{D}\\).\n" +
        "- **n-th bright fringe:** \\(y_n = \\dfrac{n\\lambda D}{d}\\), n = 0, 1, 2, …\n" +
        "- **n-th dark fringe:** \\(y'_n = \\dfrac{(2n - 1)\\lambda D}{2d}\\), n = 1, 2, 3, …\n" +
        "- **Fringe width:** \\(\\beta = \\dfrac{\\lambda D}{d}\\), the same for bright and dark fringes.\n" +
        "- **Two wavelengths:** bright fringes coincide where \\(n_1\\lambda_1 = n_2\\lambda_2\\); take the smallest whole numbers.\n" +
        "- The central fringe is bright for every colour, because the path difference there is zero.",
      formula: {
        label: "Young's double slit",
        latex: "\\beta = \\frac{\\lambda D}{d}, \\qquad y_n = n\\beta, \\qquad y'_n = \\frac{(2n - 1)}{2}\\beta",
      },
      authoredExample: {
        prompt: "In a double slit experiment, λ = 500 nm, d = 0.5 mm and D = 1 m. Find the fringe width and the distances of the fourth bright and second dark fringes from the centre.",
        steps: [
          "\\(\\beta = \\dfrac{5 \\times 10^{-7} \\times 1}{5 \\times 10^{-4}} = 10^{-3}\\) m = 1 mm.",
          "Fourth bright: \\(4\\beta = 4\\) mm.",
          "Second dark: \\(\\dfrac{3}{2}\\beta = 1.5\\) mm.",
        ],
        answer: "1 mm; 4 mm; 1.5 mm",
      },
      selfCheckExample: {
        prompt: "Why is the central fringe always bright?",
        steps: ["At the centre the two paths are equal."],
        answer: "Path difference zero, so the waves always meet in phase",
      },
      practiceSet: [
        { prompt: "Light of 600 nm and 450 nm falls on the same slits. Which bright fringes coincide first?", answer: "The 3rd of 600 nm and the 4th of 450 nm" },
        { prompt: "Find the distance between the 2nd bright and the 4th dark fringe, in fringe widths.", answer: "1.5β" },
      ],
      pyqExampleId: "de5863b1-d407-4f83-a364-25886f10efb1",
      traps: [
        {
          title: "Dark fringes at nβ",
          body: "Dark fringes lie halfway between bright ones: the third dark fringe is at 2.5β, not 3β.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppwo-fringe-changes",
      name: "What changes the fringe width",
      intuition:
        "β = λD/d says everything: the fringes widen with longer waves and a farther screen and narrow with wider slit spacing. Anything that changes none of these three can move the pattern, but not stretch it.",
      definition:
        "Read each change against \\(\\beta = \\lambda D/d\\). Changes that only shift the path from one slit move the whole pattern sideways without changing its width.",
      table: {
        columns: ["Change", "Effect on the fringes"],
        rows: [
          { cells: ["Slit separation d increased", "β decreases (β ∝ 1/d)"], pyqExampleId: "a987114f-d89e-445c-a21b-27f6cc2069fd" },
          { cells: ["Screen distance D increased", "β increases in the same ratio"] },
          { cells: ["Longer wavelength (red for blue)", "β increases"] },
          { cells: ["Apparatus put in water (n = 4/3)", "λ becomes λ/n, so β becomes 3β/4"], pyqExampleId: "b6a515d4-4c46-4b66-98fe-8ab61e93a3ca" },
          { cells: ["Thin transparent sheet over one slit", "Pattern shifts towards that slit; β unchanged"], pyqExampleId: "d7a92ad0-1de8-41db-9d56-d797cd82b904" },
          { cells: ["White light used", "Central fringe white, the others coloured, then a blur"] },
          { cells: ["One slit covered", "No interference; a single slit diffraction pattern remains"] },
        ],
      },
      practiceSet: [
        { prompt: "d is halved and D is tripled. By what factor does β change?", answer: "6 times larger" },
      ],
      pyqExampleId: "d7a92ad0-1de8-41db-9d56-d797cd82b904",
      traps: [
        {
          title: "A sheet narrows the fringes",
          body: "A sheet over one slit adds the path (n − 1)t to one wave only. It shifts the pattern; λ, D and d are unchanged, so β is too.",
        },
      ],
    },
  ],
};
