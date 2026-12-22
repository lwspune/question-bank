import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_WO_INTERFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Interference and Young's Experiment",
  title: "Interference of Light and Young's Experiment",
  oneLineDefinition:
    "Two coherent sources keep a constant phase difference, so their waves add to I = 4I₀ cos²(φ/2): bright where the path difference is nλ, dark where it is (n + ½)λ, with equally spaced fringes of width λD/d in Young's experiment, and the energy only moves from dark to bright places.",
  whyItMatters:
    "1 question, a 2025 fill in the blank: which phenomenon of light shows redistribution of energy (interference). The idea behind it, superposition of coherent waves, is also the base of every Young's experiment question, so learn the bright and dark conditions with it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppwo-coherence",
      name: "Coherent sources, superposition and fringes",
      intuition:
        "Two friends pushing a swing in step make it go higher; pushing out of step, they cancel. Light from two slits lit by one source stays in step, so some places on the screen get double pushes and look bright, others get none and look dark. No light is destroyed: it is only moved from the dark bands to the bright ones.",
      definition:
        "- **Coherent sources:** the phase difference between them stays **constant** in time. Two independent sodium lamps are NOT coherent: an ordinary source changes phase abruptly in about \\(10^{-10}\\) s, so their intensities simply add and no fringes appear.\n" +
        "- **Young's trick:** both slits are lit by light from the SAME source, so any phase change reaches both together and they stay locked in phase.\n" +
        "- **Resultant intensity** of two equal waves with phase difference \\(\\phi\\): \\(I = 4I_0\\cos^2(\\phi/2)\\).\n" +
        "- **Bright (constructive):** path difference \\(= n\\lambda\\), \\(I = 4I_0\\). **Dark (destructive):** path difference \\(= (n + \\tfrac{1}{2})\\lambda\\), \\(I = 0\\).\n" +
        "- **Fringes on the screen:** bright at \\(x_n = \\dfrac{n\\lambda D}{d}\\), dark at \\(x_n = (n + \\tfrac{1}{2})\\dfrac{\\lambda D}{d}\\). They are **equally spaced**, a fringe width \\(\\beta = \\dfrac{\\lambda D}{d}\\) apart.\n" +
        "- **Energy:** interference **redistributes** light energy. It falls to zero at a dark fringe and rises to \\(4I_0\\) at a bright one; there is no gain or loss, as conservation of energy demands.",
      formula: {
        label: "Fringe width in Young's experiment",
        latex: "\\beta = \\frac{\\lambda D}{d}",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "wavelength of the light" },
          { symbol: "\\(D\\)", meaning: "distance from the slits to the screen" },
          { symbol: "\\(d\\)", meaning: "distance between the two slits" },
        ],
      },
      authoredExample: {
        prompt:
          "In Young's experiment the slits are 0.45 mm apart, the screen is 1.2 m away and the light has wavelength 630 nm. Find the fringe width and the distance of the third bright fringe from the central fringe.",
        steps: [
          "Given: \\(d = 0.45 \\times 10^{-3}\\) m, \\(D = 1.2\\) m, \\(\\lambda = 630 \\times 10^{-9}\\) m.",
          "Formula: \\(\\beta = \\dfrac{\\lambda D}{d}\\).",
          "Substitution: \\(\\beta = \\dfrac{630 \\times 10^{-9} \\times 1.2}{0.45 \\times 10^{-3}} = 1.68 \\times 10^{-3}\\) m \\(= 1.68\\) mm.",
          "Third bright fringe: \\(x_3 = 3\\beta = 5.04\\) mm.",
        ],
        answer: "β = 1.68 mm; third bright fringe 5.04 mm from the centre",
      },
      selfCheckExample: {
        prompt:
          "Two coherent waves, each of intensity I₀, meet with a phase difference of π/2. Find the intensity at that point.",
        steps: ["\\(I = 4I_0\\cos^2\\dfrac{\\pi}{4} = 4I_0 \\times \\dfrac{1}{2} = 2I_0\\)."],
        answer: "2I₀",
      },
      practiceSet: [
        {
          prompt: "Two separate electric bulbs light the same wall. How do their intensities combine?",
          answer: "They simply add, giving no fringes, because the bulbs are not coherent",
        },
        { prompt: "What path difference gives the first dark fringe beside the central bright fringe?", answer: "λ/2" },
        {
          prompt: "The slits in Young's experiment are moved closer together. What happens to the fringe width?",
          answer: "It increases, since β = λD/d",
        },
      ],
      pyqExampleId: "f1342c5c-dd55-43b6-b8af-9053f8b553b5",
      traps: [
        {
          title: "Energy is destroyed at a dark fringe",
          body: "No energy is lost. The light missing from the dark fringes appears in the bright ones, so the total stays the same. That is what \"redistribution of energy\" means.",
        },
        {
          title: "nλ for a dark fringe",
          body: "A path difference of a whole number of wavelengths gives a BRIGHT fringe. Dark needs an odd number of half wavelengths.",
        },
        {
          title: "Same colour means coherent",
          body: "Two lamps of the same colour are still incoherent because their phases jump at random. Coherence needs a constant phase difference, which Young got by lighting both slits from one source.",
        },
      ],
    },
  ],
};
