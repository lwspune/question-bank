import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_WO_INTERFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Interference and Young's Experiment",
  title: "Coherence, Path Difference and Young's Fringes",
  oneLineDefinition:
    "Light from two coherent sources (same frequency, constant phase difference) gives bright fringes where the path difference is nλ and dark fringes where it is (n + ½)λ; in Young's experiment the fringes are equally spaced, β = λD/d apart.",
  whyItMatters:
    "4 questions, the most of any page. Two are 1-mark MCQs: the 2025 paper asked which statement about interference is wrong (two independent sources cannot be coherent) and the 2026 Exam 2 paper asked what makes two sources coherent. The 2024 paper set a long answer (Q42) on what interference is, the path difference conditions for bright and dark fringes and two uses of polaroids, and the 2026 Exam 1 paper set a numerical (Q45) on two wavelengths in Young's experiment.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapwo-coherent",
      name: "Coherent sources and the bright and dark conditions",
      intuition:
        "Two people clapping together make a louder clap; if one claps exactly between the other's claps, the beats fill the gaps instead of adding. Light waves do the same, but only if their timing stays locked. Two separate lamps change their timing at random, far too fast for any eye to follow, so the pattern washes out. Split one source into two slits and the timing stays locked, and the fringes stay still.",
      definition:
        "- **Interference:** when two coherent light waves overlap, the intensity is redistributed: bright fringes where they reinforce, dark fringes where they cancel. Energy is not lost, only shifted from dark places to bright ones.\n" +
        "- **Coherent sources:** they give waves of the **same frequency (wavelength)** with a **constant phase difference**. Only then does a steady pattern form.\n" +
        "- **Two independent sources are never coherent**, even of the same colour: the phase of an ordinary source changes randomly and fast, so their intensities just add. Young lit both slits from ONE source to lock their phases.\n" +
        "- **Bright (constructive):** path difference \\(= n\\lambda\\), phase difference \\(= 2n\\pi\\), with \\(n = 0, 1, 2, \\dots\\). Intensity \\(4I_0\\) for two equal waves.\n" +
        "- **Dark (destructive):** path difference \\(= (n + \\tfrac{1}{2})\\lambda\\), phase difference \\(= (2n + 1)\\pi\\). Intensity zero.\n" +
        "- In general, two equal waves of intensity \\(I_0\\) with phase difference \\(\\phi\\) give \\(I = 4I_0\\cos^2(\\phi/2)\\).",
      formula: {
        label: "Phase difference from path difference",
        latex: "\\phi = \\frac{2\\pi}{\\lambda}\\,\\Delta x",
        symbols: [
          { symbol: "\\(\\phi\\)", meaning: "phase difference between the two waves" },
          { symbol: "\\(\\Delta x\\)", meaning: "path difference between the two waves at the point" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength of the light" },
        ],
      },
      authoredExample: {
        prompt:
          "Two coherent sources give light of wavelength 480 nm. At point P the path difference is 1.44 μm and at point Q it is 1.68 μm. Is each point bright or dark?",
        steps: [
          "Given: \\(\\lambda = 480 \\times 10^{-9}\\) m.",
          "At P: \\(\\dfrac{\\Delta x}{\\lambda} = \\dfrac{1.44 \\times 10^{-6}}{480 \\times 10^{-9}} = 3\\), a whole number, so the path difference is \\(3\\lambda\\): bright.",
          "At Q: \\(\\dfrac{1.68 \\times 10^{-6}}{480 \\times 10^{-9}} = 3.5\\), so the path difference is \\((3 + \\tfrac{1}{2})\\lambda\\): dark.",
        ],
        answer: "P is bright; Q is dark",
      },
      selfCheckExample: {
        prompt:
          "Two coherent waves, each of intensity I₀, reach a point with a path difference of λ/3. Find the phase difference and the intensity there.",
        steps: [
          "\\(\\phi = \\dfrac{2\\pi}{\\lambda} \\times \\dfrac{\\lambda}{3} = \\dfrac{2\\pi}{3}\\).",
          "\\(I = 4I_0\\cos^2\\dfrac{\\pi}{3} = 4I_0 \\times \\dfrac{1}{4} = I_0\\).",
        ],
        answer: "2π/3; I₀",
      },
      practiceSet: [
        {
          prompt: "Two coherent waves meet with a phase difference of 5π. Is the point bright or dark?",
          answer: "Dark, because 5π is an odd multiple of π",
        },
        {
          prompt: "Why do the two headlights of a car never give interference fringes on a wall?",
          answer: "They are independent sources whose phases change at random, so they are not coherent",
        },
        {
          prompt: "For light of wavelength 640 nm, what path difference gives the second dark fringe?",
          answer: "1.5λ = 960 nm",
        },
      ],
      pyqExampleId: "bdf42bc9-8f72-4f47-8ff6-4dd54c290971",
      traps: [
        {
          title: "Same wavelength is enough",
          body: "Two independent lamps of the same wavelength are still NOT coherent. Coherence needs a constant phase difference as well, and that is the statement an MCQ calls wrong.",
        },
        {
          title: "Writing nλ for dark",
          body: "A whole number of wavelengths gives a BRIGHT fringe. Dark needs an odd number of half wavelengths, \\((n + \\tfrac{1}{2})\\lambda\\).",
        },
        {
          title: "Path and phase mixed up",
          body: "\\((2n + 1)\\pi\\) is the PHASE difference for dark; the PATH difference is \\((2n + 1)\\lambda/2\\). Writing \\((2n + 1)\\lambda\\) for the path gives a bright fringe, not a dark one.",
        },
        {
          title: "Light destroyed at a dark fringe",
          body: "Interference only moves energy. What is missing at the dark fringes appears in the bright ones, so total energy is conserved.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapwo-fringes",
      name: "Fringe positions, fringe width and coinciding fringes",
      intuition:
        "On the screen the path difference grows steadily as you move away from the centre, so each new fringe appears after the same extra distance. That is why the fringes look like evenly spaced stripes, and why a longer wavelength or a farther screen spreads them out.",
      definition:
        "- **Set-up:** two slits a distance d apart, a screen at distance D (D much larger than d), light of wavelength λ.\n" +
        "- **nth bright fringe** from the central bright fringe: \\(x_n = \\dfrac{n\\lambda D}{d}\\), \\(n = 0, 1, 2, \\dots\\)\n" +
        "- **nth dark fringe:** \\(x_n = (2n - 1)\\dfrac{\\lambda D}{2d}\\), \\(n = 1, 2, 3, \\dots\\) The first dark fringe is half a fringe width from the centre.\n" +
        "- **Fringe width** \\(\\beta = \\dfrac{\\lambda D}{d}\\): bright and dark fringes are **equally spaced**. Angular fringe width \\(= \\lambda/d\\).\n" +
        "- **Two wavelengths together:** their bright fringes first coincide where \\(n_1\\lambda_1 = n_2\\lambda_2\\) with the smallest whole numbers \\(n_1, n_2\\).\n" +
        "- Work in SI units: nm to \\(10^{-9}\\) m and mm to \\(10^{-3}\\) m before you substitute.",
      formula: {
        label: "Fringe width in Young's experiment",
        latex: "\\beta = \\frac{\\lambda D}{d}",
        symbols: [
          { symbol: "\\(\\beta\\)", meaning: "distance between two neighbouring bright (or dark) fringes" },
          { symbol: "\\(D\\)", meaning: "distance from the slits to the screen" },
          { symbol: "\\(d\\)", meaning: "distance between the two slits" },
        ],
      },
      authoredExample: {
        prompt:
          "In Young's experiment the slits are 0.25 mm apart and the screen is 1.8 m away. Light of wavelength 550 nm is used. Find the fringe width, and the distance between the second bright fringe and the fifth dark fringe on the same side of the centre.",
        steps: [
          "Given: \\(d = 0.25 \\times 10^{-3}\\) m, \\(D = 1.8\\) m, \\(\\lambda = 550 \\times 10^{-9}\\) m.",
          "Formula: \\(\\beta = \\dfrac{\\lambda D}{d}\\).",
          "Substitution: \\(\\beta = \\dfrac{550 \\times 10^{-9} \\times 1.8}{0.25 \\times 10^{-3}} = 3.96 \\times 10^{-3}\\) m \\(= 3.96\\) mm.",
          "Second bright fringe: \\(x = 2\\beta = 7.92\\) mm. Fifth dark fringe: \\(x = \\dfrac{9}{2}\\beta = 17.82\\) mm.",
          "Distance between them: \\(17.82 - 7.92 = 9.90\\) mm.",
        ],
        answer: "β = 3.96 mm; 9.90 mm",
      },
      selfCheckExample: {
        prompt:
          "With light of wavelength 480 nm the fringe width is 2.4 mm. The light is changed to 640 nm and nothing else is changed. Find the new fringe width.",
        steps: [
          "\\(\\beta \\propto \\lambda\\) when D and d are fixed.",
          "\\(\\beta' = 2.4 \\times \\dfrac{640}{480} = 3.2\\) mm.",
        ],
        answer: "3.2 mm",
      },
      practiceSet: [
        {
          prompt: "The screen distance is doubled and the slit separation is halved. By what factor does the fringe width change?",
          answer: "It becomes 4 times as large",
        },
        {
          prompt: "Find the angular fringe width for light of wavelength 700 nm and slits 0.35 mm apart.",
          answer: "\\(\\lambda/d = 2 \\times 10^{-3}\\) rad",
        },
        {
          prompt: "In Young's experiment, are the dark fringes spaced the same as the bright fringes?",
          answer: "Yes, both are one fringe width β apart",
        },
      ],
      pyqExampleId: "d0f99dc6-90c7-4048-b731-aabaaa5179af",
      traps: [
        {
          title: "Wrong formula for a dark fringe",
          body: "Counting dark fringes from the centre, the nth one is at \\((2n - 1)\\lambda D/2d\\). Putting the order straight into \\(n\\lambda D/d\\) places it on a bright fringe.",
        },
        {
          title: "Mixed units",
          body: "Putting nm and mm straight into λD/d gives an answer off by a power of ten. Convert to metres first, then give the answer in mm.",
        },
        {
          title: "Coinciding fringes by adding wavelengths",
          body: "Bright fringes of two colours coincide where \\(n_1\\lambda_1 = n_2\\lambda_2\\). Find the smallest whole numbers that satisfy it; do not add or average the wavelengths.",
        },
      ],
    },
  ],
};
