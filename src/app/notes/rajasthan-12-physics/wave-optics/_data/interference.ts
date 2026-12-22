import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_WO_INTERFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Interference and Young's Experiment",
  title: "Interference of Light and Young's Double Slit",
  oneLineDefinition:
    "Waves from two coherent sources add up: where the path difference is a whole number of wavelengths they reinforce, where it is an odd number of half wavelengths they cancel, and in Young's double slit this gives equally spaced bright and dark fringes of width β = λD/d.",
  whyItMatters:
    "3 questions. The 2023 paper asked the Young's double slit diagram and the fringe width derivation (Q18, 3 marks) and an MCQ turning a phase difference of 4π into a path difference; the 2026 paper had a blank on the displacement of water at nodal lines (zero). Expect one objective part and, in some years, the full derivation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpwo-superposition",
      name: "Coherent sources, phase and path difference",
      intuition:
        "Two people clapping in perfect rhythm make some spots in a hall louder and some quieter, and those spots stay put. If they clapped at random, the loud and quiet spots would jump around too fast to notice. Light from two sources makes a steady pattern only when the sources stay in step, that is, when they are coherent.",
      definition:
        "- **Superposition:** where two waves meet, the resultant displacement is the vector sum of the separate displacements.\n" +
        "- **Coherent sources** keep a **constant phase difference**. Two separate lamps are not coherent: their phases change at random many times in a tiny fraction of a second, so only an average is seen and the intensities just add.\n" +
        "- **Phase and path:** a path difference of one wavelength λ equals a phase difference of 2π, so \\(\\phi = \\dfrac{2\\pi}{\\lambda} \\times \\Delta\\).\n" +
        "- **Constructive interference:** \\(\\Delta = n\\lambda\\) (phase 0, 2π, 4π, ...), maximum intensity \\(4I_0\\).\n" +
        "- **Destructive interference:** \\(\\Delta = (n + \\tfrac{1}{2})\\lambda\\) (phase π, 3π, 5π, ...), zero intensity.\n" +
        "- **General point:** for two equal waves, \\(I = 4I_0\\cos^2\\dfrac{\\phi}{2}\\).\n" +
        "- **Water waves** from two needles moving up and down in phase show **nodal lines** (waves meet in opposite phase, **no displacement** of water) and **antinodal lines** (waves meet in phase, maximum displacement).",
      formula: {
        label: "Phase difference from path difference",
        latex: "\\phi = \\frac{2\\pi}{\\lambda}\\,\\Delta",
        symbols: [
          { symbol: "\\(\\phi\\)", meaning: "phase difference, in radians" },
          { symbol: "\\(\\Delta\\)", meaning: "path difference between the two waves" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength" },
        ],
      },
      authoredExample: {
        prompt:
          "Two coherent sources give out light of wavelength 500 nm. At a point P the path difference is 1250 nm. Find the phase difference at P and say whether P is bright or dark.",
        steps: [
          "Given: \\(\\lambda = 500\\) nm, \\(\\Delta = 1250\\) nm.",
          "Formula: \\(\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta\\).",
          "Substitution: \\(\\phi = \\dfrac{2\\pi \\times 1250}{500} = 5\\pi\\).",
          "5π is an odd multiple of π (the path difference is 2.5λ), so the waves cancel.",
        ],
        answer: "Phase difference 5π; P is dark",
      },
      selfCheckExample: {
        prompt:
          "Two coherent waves, each of intensity I₀, meet at a point with a phase difference of 2π/3. Find the intensity there.",
        steps: [
          "\\(I = 4I_0\\cos^2\\dfrac{\\phi}{2} = 4I_0\\cos^2\\dfrac{\\pi}{3}\\).",
          "\\(\\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}\\), so \\(I = 4I_0 \\times \\dfrac{1}{4} = I_0\\).",
        ],
        answer: "I₀",
      },
      practiceSet: [
        {
          prompt: "What path difference corresponds to a phase difference of π/2?",
          answer: "\\(\\lambda/4\\)",
        },
        {
          prompt: "Two coherent waves of intensity I₀ each meet on an antinodal line. What is the intensity there?",
          answer: "\\(4I_0\\)",
        },
        {
          prompt: "Why do two sodium lamps placed side by side not give steady interference fringes?",
          answer: "They are not coherent: their phase difference changes at random, so the intensities simply add",
        },
      ],
      pyqExampleId: "adf2aa26-bc10-46dd-af8b-da432882aaa1",
      traps: [
        {
          title: "Nodal means largest movement",
          body: "On a nodal line the two waves arrive in opposite phase and cancel, so the water does not move: the displacement is zero. Maximum displacement is on the antinodal lines.",
        },
        {
          title: "Multiplying by 2π instead of dividing",
          body: "Path difference \\(= \\dfrac{\\lambda}{2\\pi} \\times \\phi\\). A phase of 2π is one wavelength, not 2π wavelengths, so check your answer against that.",
        },
        {
          title: "Same colour is not coherent",
          body: "Two lamps of one colour still have random phase jumps. Coherence means a constant phase difference, which is why Young lit both slits from one source.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpwo-fringewidth",
      name: "Young's double slit and the fringe width",
      intuition:
        "On the screen, moving sideways from the centre makes one slit a little farther than the other. Each time that extra distance grows by one more wavelength, you pass another bright band. The bands are evenly spaced because the extra distance grows evenly with x.",
      definition:
        "**Set-up (draw and label it):** a monochromatic source S lights a narrow slit; two narrow slits \\(S_1\\) and \\(S_2\\), a distance d apart, act as coherent sources; a screen at distance D (D ≫ d) shows the fringes; P is a point at distance x from the centre O.\n" +
        "**Derivation, one step a line:**\n" +
        "- \\((S_2P)^2 = D^2 + \\left(x + \\dfrac{d}{2}\\right)^2\\) and \\((S_1P)^2 = D^2 + \\left(x - \\dfrac{d}{2}\\right)^2\\).\n" +
        "- Subtract: \\((S_2P)^2 - (S_1P)^2 = 2xd\\), so \\(S_2P - S_1P = \\dfrac{2xd}{S_2P + S_1P}\\).\n" +
        "- For D much larger than x and d, \\(S_2P + S_1P \\approx 2D\\), so the path difference is \\(\\dfrac{xd}{D}\\).\n" +
        "- Bright fringe: \\(\\dfrac{xd}{D} = n\\lambda\\), so \\(x_n = \\dfrac{n\\lambda D}{d}\\), n = 0, ±1, ±2, ...\n" +
        "- Dark fringe: \\(\\dfrac{xd}{D} = (n + \\tfrac{1}{2})\\lambda\\), so \\(x_n = (n + \\tfrac{1}{2})\\dfrac{\\lambda D}{d}\\).\n" +
        "- Fringe width: \\(\\beta = x_{n+1} - x_n = \\dfrac{\\lambda D}{d}\\), the same for bright and dark fringes.\n" +
        "- The centre O (path difference zero) is always a bright fringe.",
      formula: {
        label: "Fringe width",
        latex: "\\beta = \\frac{\\lambda D}{d}",
        symbols: [
          { symbol: "\\(D\\)", meaning: "distance from the slits to the screen" },
          { symbol: "\\(d\\)", meaning: "separation of the two slits" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength of the light used" },
        ],
      },
      authoredExample: {
        prompt:
          "In Young's experiment the two slits are 0.3 mm apart and the screen is 1.5 m from them. Light of wavelength 560 nm is used. Find the fringe width and the distance of the fifth bright fringe from the centre.",
        steps: [
          "Given: \\(d = 0.3 \\times 10^{-3}\\) m, \\(D = 1.5\\) m, \\(\\lambda = 560 \\times 10^{-9}\\) m.",
          "Formula: \\(\\beta = \\dfrac{\\lambda D}{d}\\).",
          "Substitution: \\(\\beta = \\dfrac{560 \\times 10^{-9} \\times 1.5}{0.3 \\times 10^{-3}} = 2.8 \\times 10^{-3}\\) m \\(= 2.8\\) mm.",
          "Fifth bright fringe: \\(x_5 = 5\\beta = 14\\) mm from the centre.",
        ],
        answer: "β = 2.8 mm; fifth bright fringe 14 mm from the centre",
      },
      selfCheckExample: {
        prompt:
          "With light of wavelength 450 nm the fringe width is 1.8 mm. The light is changed to wavelength 600 nm, nothing else changed. Find the new fringe width.",
        steps: [
          "\\(\\beta \\propto \\lambda\\) when D and d are fixed.",
          "\\(\\beta' = 1.8 \\times \\dfrac{600}{450} = 2.4\\) mm.",
        ],
        answer: "2.4 mm",
      },
      practiceSet: [
        {
          prompt: "The screen in Young's experiment is moved to twice its distance from the slits. What happens to the fringe width?",
          answer: "It doubles, since \\(\\beta \\propto D\\)",
        },
        {
          prompt: "The fringe width is 2 mm. How far from the centre is the second dark fringe?",
          answer: "\\(1.5\\beta = 3\\) mm",
        },
        {
          prompt: "The slit separation is made three times larger. What happens to the fringe width?",
          answer: "It becomes one third, since \\(\\beta \\propto 1/d\\)",
        },
      ],
      pyqExampleId: "42153054-7559-48d2-90f1-c036425209f1",
      traps: [
        {
          title: "d and D swapped",
          body: "The slit separation d is in the DENOMINATOR: \\(\\beta = \\lambda D/d\\). Slits closer together give wider fringes.",
        },
        {
          title: "Dropping the approximation",
          body: "Writing \\(S_2P + S_1P \\approx 2D\\) needs D much larger than x and d. State this step; it is where the derivation earns a mark.",
        },
        {
          title: "Millimetres left in the formula",
          body: "Put d in metres (0.3 mm = 0.3 × 10⁻³ m) and λ in metres before dividing, then convert β back to mm at the end.",
        },
        {
          title: "No diagram",
          body: "The 2023 question asked for the diagram first. Show S, \\(S_1\\), \\(S_2\\), the separation d, the screen at distance D, the centre O and the point P at distance x, all labelled.",
        },
      ],
    },
  ],
};
