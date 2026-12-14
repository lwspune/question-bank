import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_WO_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Wavefronts, Interference, Diffraction and Polarisation",
  title: "Wavefronts, Interference, Diffraction and Polarisation",
  oneLineDefinition:
    "Light as a wave: what changes when it enters a medium, Young's double slit interference, single-slit diffraction, and polarisation through polaroids.",
  whyItMatters:
    "This page has all 10 of the chapter's questions. Six are on Young's double slit: three fringe widths, the ratio of intensities from unequal slits, closing one slit, and matching changes to their effects. Two pass light through polaroids. One finds a wavelength from the width of a diffraction maximum, and one a refractive index from the wavelength in a liquid.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpwo-wavefront",
      name: "Wavefronts and light in a medium",
      intuition:
        "Huygens pictured each point of a wavefront as a source of new wavelets; their envelope is the next wavefront. When light enters a denser medium the wavelets travel more slowly, so the wavefront turns, which is refraction. The source still sets the rhythm, so the frequency never changes, only the speed and wavelength.",
      definition:
        "- **Wavefront**: a surface of points vibrating in the same phase; rays are perpendicular to it.\n" +
        "- Entering a medium of index n: frequency unchanged; speed \\(v = \\dfrac{c}{n}\\); wavelength \\(\\lambda = \\dfrac{\\lambda_0}{n}\\).\n" +
        "- So \\(n = \\dfrac{\\lambda_0}{\\lambda}\\), with \\(\\lambda_0 = \\dfrac{c}{f}\\).\n" +
        "- Huygens' construction gives both the law of reflection and Snell's law.",
      formula: {
        label: "In a medium",
        latex: "v = \\frac{c}{n}, \\qquad \\lambda = \\frac{\\lambda_0}{n}, \\qquad f \\ \\text{unchanged}",
      },
      authoredExample: {
        prompt: "Light of frequency \\(6 \\times 10^{14}\\) Hz enters glass of n = 1.5. Find its wavelength in the glass.",
        steps: [
          "\\(\\lambda_0 = \\dfrac{3 \\times 10^{8}}{6 \\times 10^{14}} = 500\\) nm.",
          "\\(\\lambda = \\dfrac{500}{1.5} \\approx 333\\) nm.",
        ],
        answer: "About 333 nm",
      },
      selfCheckExample: {
        prompt: "Which of speed, wavelength and frequency stays the same as light goes from air into water?",
        steps: ["The frequency is fixed by the source."],
        answer: "Frequency",
      },
      practiceSet: [
        { prompt: "What is the shape of the wavefront from a distant star?", answer: "A plane" },
        { prompt: "Light's wavelength drops from 600 nm to 400 nm as it enters a medium. Find n.", answer: "1.5" },
      ],
      pyqExampleId: "aec5acbb-e547-425d-93d9-7be6b25b335e",
      traps: [
        {
          title: "Frequency never changes on refraction",
          body: "Find \\(\\lambda_0\\) from the frequency first, then \\(n = \\lambda_0/\\lambda\\). Dividing by the wavelength in the medium alone, without \\(\\lambda_0\\), gives nonsense.",
        },
        {
          title: "Wavelength shrinks in a denser medium",
          body: "\\(\\lambda = \\lambda_0/n\\), smaller than in vacuum. Multiplying by n gets it backwards.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpwo-fringe",
      name: "Young's double slit and fringe width",
      intuition:
        "Two slits lit by one source act as two coherent sources. Where their waves arrive in step the screen is bright, where they arrive half a wavelength apart it is dark, giving equally spaced fringes. Wider spacing comes from longer light, a farther screen, or slits closer together.",
      definition:
        "- Path difference \\(d\\sin\\theta\\): bright for \\(n\\lambda\\), dark for \\((n + \\tfrac12)\\lambda\\).\n" +
        "- **Fringe width** \\(\\beta = \\dfrac{\\lambda D}{d}\\) (D slit-to-screen distance, d slit separation); bright and dark fringes are equally wide.\n" +
        "- Longer wavelength (lower frequency) gives wider fringes; in a medium of index n, \\(\\beta\\) falls to \\(\\dfrac{\\beta}{n}\\).\n" +
        "- Closing one slit: no second coherent source, so the interference pattern disappears.\n" +
        "- Widening the SOURCE slit spoils coherence, so the fringes become less sharp; widening one of the two slits raises the maximum intensity (and the minimum).\n" +
        "- White light: a white central fringe with coloured fringes on either side.",
      formula: {
        label: "Fringe width",
        latex: "\\beta = \\frac{\\lambda D}{d}",
      },
      authoredExample: {
        prompt: "Slits 0.5 mm apart are lit by 600 nm light, with the screen 1.5 m away. Find the fringe width.",
        steps: ["\\(\\beta = \\dfrac{600 \\times 10^{-9} \\times 1.5}{0.5 \\times 10^{-3}} = 1.8 \\times 10^{-3}\\ \\text{m} = 1.8\\ \\text{mm}\\)."],
        answer: "1.8 mm",
      },
      selfCheckExample: {
        prompt: "The whole apparatus is put under water (n = 4/3). What happens to the fringe width?",
        steps: ["The wavelength falls to \\(\\lambda/n\\), so \\(\\beta\\) becomes \\(\\tfrac34\\) of its value in air."],
        answer: "It becomes 3/4 as wide",
      },
      practiceSet: [
        { prompt: "The slit separation is halved. What happens to the fringe width?", answer: "It doubles" },
        { prompt: "Red light is replaced by blue. Do the fringes get wider or narrower?", answer: "Narrower" },
        { prompt: "What happens to the pattern if one slit is covered?", answer: "The interference fringes disappear" },
        { prompt: "What colour is the central fringe with white light?", answer: "White" },
      ],
      pyqExampleId: "41fcd6d5-e7ef-4138-a905-3fdbbec84e6d",
      traps: [
        {
          title: "Convert mm and nm to metres",
          body: "With d in mm and λ in nm, put both in metres before dividing, then convert β back. Most wrong options are the right digits off by a power of ten.",
        },
        {
          title: "d is in the denominator",
          body: "Moving the slits CLOSER together widens the fringes. Increasing D or λ widens them too.",
        },
        {
          title: "Source slit and one slit do different things",
          body: "A wider source slit blurs the fringes; a wider single slit of the pair only changes intensities. Closing a slit removes the pattern.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpwo-intensity",
      name: "Intensity at maxima and minima",
      intuition:
        "Waves add by amplitude, not by intensity. Two equal waves in step give twice the amplitude and so four times the intensity of one; out of step they cancel completely. Unequal slits leave the dark fringes not quite dark.",
      definition:
        "- Intensity is proportional to amplitude squared, and to slit width: \\(\\dfrac{a_1}{a_2} = \\sqrt{\\dfrac{I_1}{I_2}} = \\sqrt{\\dfrac{w_1}{w_2}}\\).\n" +
        "- \\(I_{\\max} = (a_1 + a_2)^{2}\\), \\(I_{\\min} = (a_1 - a_2)^{2}\\); so \\(\\dfrac{I_{\\max}}{I_{\\min}} = \\left(\\dfrac{a_1 + a_2}{a_1 - a_2}\\right)^{2}\\).\n" +
        "- Equal slits each of intensity \\(I_0\\): \\(I_{\\max} = 4I_0\\), \\(I_{\\min} = 0\\).\n" +
        "- At a phase difference φ: \\(I = 4I_0\\cos^{2}\\dfrac{\\varphi}{2}\\).",
      formula: {
        label: "Interference intensity",
        latex: "\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^{2}, \\qquad I = 4I_0\\cos^{2}\\frac{\\varphi}{2}",
      },
      authoredExample: {
        prompt: "The two slits pass light of intensities in the ratio 9 : 1. Find the ratio of maximum to minimum intensity.",
        steps: [
          "Amplitudes \\(\\sqrt9 : \\sqrt1 = 3 : 1\\).",
          "\\(\\dfrac{I_{\\max}}{I_{\\min}} = \\left(\\dfrac{3 + 1}{3 - 1}\\right)^{2} = 4\\).",
        ],
        answer: "4 : 1",
      },
      selfCheckExample: {
        prompt: "What is the intensity at a dark fringe when the two slits are identical?",
        steps: ["Equal amplitudes cancel exactly: \\((a - a)^{2} = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Each slit alone gives I₀ at a point where the waves arrive in phase. What is the intensity with both open?", answer: "4I₀" },
        { prompt: "What is the intensity at a point with phase difference 120°, if each slit gives I₀?", answer: "I₀" },
      ],
      pyqExampleId: "0606c745-03c2-45c0-9e48-3029dfcbbd3b",
      traps: [
        {
          title: "Take square roots before adding",
          body: "An intensity ratio of 9 : 1 is an amplitude ratio of 3 : 1, giving 4 : 1. Putting 9 and 1 straight into the formula gives (10/8)², a wrong answer.",
        },
        {
          title: "Two slits give four times, not twice",
          body: "Amplitudes add, so the central intensity with both slits open is 4I₀. Closing one leaves a quarter of it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpwo-diffraction",
      name: "Single-slit diffraction",
      intuition:
        "Light through one narrow slit spreads out. Different parts of the slit send waves that cancel at certain angles, leaving a broad bright centre with fainter bands either side. The narrower the slit, the more it spreads.",
      definition:
        "- Minima at \\(a\\sin\\theta = n\\lambda\\) (a the slit width).\n" +
        "- Central maximum: angular width \\(\\dfrac{2\\lambda}{a}\\); linear width on a screen at D, \\(\\dfrac{2\\lambda D}{a}\\).\n" +
        "- The central maximum is twice as wide as the others; a narrower slit or longer wavelength widens it.\n" +
        "- Diffraction sets the limit of resolution of telescopes and microscopes.",
      formula: {
        label: "Central maximum",
        latex: "\\text{width} = \\frac{2\\lambda D}{a}, \\qquad a\\sin\\theta = n\\lambda \\ \\text{(minima)}",
      },
      authoredExample: {
        prompt: "Light of 600 nm passes a slit 0.2 mm wide onto a screen 1 m away. Find the width of the central maximum.",
        steps: ["\\(\\dfrac{2\\lambda D}{a} = \\dfrac{2 \\times 600 \\times 10^{-9} \\times 1}{0.2 \\times 10^{-3}} = 6 \\times 10^{-3}\\ \\text{m} = 6\\ \\text{mm}\\)."],
        answer: "6 mm",
      },
      selfCheckExample: {
        prompt: "The slit is made narrower. What happens to the central maximum?",
        steps: ["Its width is \\(2\\lambda D/a\\), so a smaller a widens it."],
        answer: "It widens",
      },
      practiceSet: [
        { prompt: "How does the central maximum compare in width with the other bright bands?", answer: "Twice as wide" },
        { prompt: "Where is the first minimum for a slit of width a?", answer: "At sin θ = λ/a" },
      ],
      pyqExampleId: "6efe7b7b-3e76-4bf4-b0d7-2d4a39573d1a",
      traps: [
        {
          title: "Central width has a factor 2",
          body: "The central maximum runs from the first minimum on one side to the first on the other: \\(2\\lambda D/a\\). Leaving out the 2 halves λ.",
        },
        {
          title: "Slit width, not slit separation",
          body: "In diffraction a is the width of ONE slit. Do not confuse it with d, the gap between two slits in Young's experiment.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpwo-polarisation",
      name: "Polarisation and Malus's law",
      intuition:
        "Ordinary light vibrates in every direction across its path. A polaroid lets through only the part along its pass axis, so the light coming out vibrates in one direction: it is polarised. A second polaroid passes a share that depends on the angle between them.",
      definition:
        "- Unpolarised light through one polaroid: intensity halves, \\(\\dfrac{I_0}{2}\\), whatever the orientation.\n" +
        "- **Malus's law**: polarised light of intensity I through a polaroid at angle θ to its plane: \\(I\\cos^{2}\\theta\\).\n" +
        "- Crossed polaroids (90°) pass nothing; a third sheet between them at θ passes \\(\\dfrac{I}{4}\\sin^{2}2\\theta\\) of the light from the first, greatest at 45°.\n" +
        "- Use the angle between NEIGHBOURING sheets at each step.\n" +
        "- **Brewster's law**: reflected light is fully polarised when \\(\\tan\\theta_B = n\\); then reflected and refracted rays are at 90°. Only transverse waves can be polarised.",
      formula: {
        label: "Malus's law",
        latex: "I = I_1\\cos^{2}\\theta, \\qquad \\tan\\theta_B = n",
      },
      authoredExample: {
        prompt: "Unpolarised light of intensity I₀ passes two polaroids whose axes are at 45°. Find the intensity that emerges.",
        steps: [
          "After the first: \\(\\dfrac{I_0}{2}\\).",
          "After the second: \\(\\dfrac{I_0}{2}\\cos^{2}45° = \\dfrac{I_0}{4}\\).",
        ],
        answer: "I₀/4",
      },
      selfCheckExample: {
        prompt: "Find Brewster's angle for glass of n = √3.",
        steps: ["\\(\\tan\\theta_B = \\sqrt3\\), so \\(\\theta_B = 60°\\)."],
        answer: "60°",
      },
      practiceSet: [
        { prompt: "What fraction of unpolarised light passes one ideal polaroid?", answer: "Half" },
        { prompt: "What passes two crossed polaroids?", answer: "Nothing" },
        { prompt: "Can sound waves in air be polarised?", answer: "No; they are longitudinal" },
      ],
      pyqExampleId: "54a1c4c4-34d1-491b-b44e-138932a5e0a8",
      traps: [
        {
          title: "The first polaroid halves; Malus applies after",
          body: "Unpolarised light loses half at the first sheet regardless of angle. cos²θ applies only from the second sheet on.",
        },
        {
          title: "Angles between neighbouring sheets",
          body: "If sheets are at 30° and 90° to the first, the third is at 60° to the second. Use 60° at that step, not 90°.",
        },
        {
          title: "Maximum through a middle sheet is at 45°",
          body: "Between crossed polaroids the transmitted share is \\(\\tfrac14\\sin^{2}2\\theta\\), largest at θ = 45° (π/4), not at 90°, where it is zero.",
        },
      ],
    },
  ],
};
