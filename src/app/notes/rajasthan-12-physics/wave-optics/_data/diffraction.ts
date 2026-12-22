import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_WO_DIFFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Diffraction",
  title: "Diffraction at a Single Slit",
  oneLineDefinition:
    "Diffraction is light bending round the edges of an obstacle or aperture into its geometrical shadow; a single slit of width a gives a wide bright centre with minima at θ = nλ/a and fainter side maxima, and the Fresnel distance a²/λ tells how far ray optics can be trusted.",
  whyItMatters:
    "4 questions, one from every paper in the bank. The 2026 paper asked for the definition of diffraction, 2025 the intensity graph of a single slit, 2023 the formula for the Fresnel distance, and 2020 two differences between interference and diffraction. All four are short, so the marks go to exact wording and a correctly shaped graph.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpwo-singleslit",
      name: "Diffraction and the single slit pattern",
      intuition:
        "Sea waves passing through a narrow gap in a harbour wall spread out in a fan behind it instead of carrying on as a straight strip. Light does the same through a slit, but because its wavelength is so tiny, the slit has to be very narrow before the spreading shows.",
      definition:
        "- **Diffraction:** the bending of light round the edges of an obstacle or aperture, so that light reaches the region of **geometrical shadow**. It is clearly seen when the size of the obstacle or aperture is comparable with the wavelength.\n" +
        "- All waves diffract: sound, light, water and matter waves. Everyday objects are huge compared with the wavelength of light, so we rarely notice it; the colours of a CD are one place we do.\n" +
        "- **Single slit** of width a, lit by a parallel beam: each part of the wavefront in the slit sends out wavelets, and they add on the screen.\n" +
        "- **Minima** (zero intensity) at \\(\\theta = \\dfrac{n\\lambda}{a}\\), n = ±1, ±2, ±3, ...\n" +
        "- **Secondary maxima** near \\(\\theta = (n + \\tfrac{1}{2})\\dfrac{\\lambda}{a}\\), each much fainter than the one before.\n" +
        "- **Central maximum** from \\(-\\lambda/a\\) to \\(+\\lambda/a\\): angular width \\(\\dfrac{2\\lambda}{a}\\), twice that of any other maximum, and by far the brightest.\n" +
        "- **The graph** (asked as a diagram): intensity on the y-axis, θ on the x-axis; a tall broad peak at θ = 0, zeros at \\(\\pm\\lambda/a\\), \\(\\pm 2\\lambda/a\\), and small humps between them that shrink away from the centre.",
      formula: {
        label: "Minima of a single slit",
        latex: "a\\sin\\theta = n\\lambda \\;\\Rightarrow\\; \\theta \\approx \\frac{n\\lambda}{a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "width of the slit" },
          { symbol: "\\(\\theta\\)", meaning: "angle from the central direction, in radians" },
          { symbol: "\\(n\\)", meaning: "order of the minimum, 1, 2, 3 and so on" },
        ],
      },
      authoredExample: {
        prompt:
          "A parallel beam of wavelength 600 nm falls on a slit 0.25 mm wide, and the pattern is seen on a screen 1.5 m away. Find the angle of the first minimum and the width of the central maximum on the screen.",
        steps: [
          "Given: \\(\\lambda = 600 \\times 10^{-9}\\) m, \\(a = 0.25 \\times 10^{-3}\\) m, \\(D = 1.5\\) m.",
          "Formula: \\(\\theta_1 = \\dfrac{\\lambda}{a}\\).",
          "Substitution: \\(\\theta_1 = \\dfrac{600 \\times 10^{-9}}{0.25 \\times 10^{-3}} = 2.4 \\times 10^{-3}\\) rad.",
          "Central maximum on the screen: \\(2D\\theta_1 = 2 \\times 1.5 \\times 2.4 \\times 10^{-3} = 7.2 \\times 10^{-3}\\) m \\(= 7.2\\) mm.",
        ],
        answer: "2.4 × 10⁻³ rad; 7.2 mm",
      },
      selfCheckExample: {
        prompt: "Light of wavelength 500 nm passes through a slit 0.1 mm wide. At about what angle is the first secondary maximum?",
        steps: [
          "First secondary maximum: \\(\\theta \\approx \\dfrac{3\\lambda}{2a}\\).",
          "\\(\\theta \\approx \\dfrac{1.5 \\times 500 \\times 10^{-9}}{0.1 \\times 10^{-3}} = 7.5 \\times 10^{-3}\\) rad.",
        ],
        answer: "About 7.5 × 10⁻³ rad",
      },
      practiceSet: [
        {
          prompt: "On the intensity graph of a single slit, at what angle is the intensity greatest?",
          answer: "At θ = 0, the centre of the central maximum",
        },
        {
          prompt: "How does the angular width of the central maximum compare with that of a secondary maximum?",
          answer: "It is twice as wide",
        },
        {
          prompt: "A slit is made half as wide. What happens to the angular width of the central maximum?",
          answer: "It doubles, since it is \\(2\\lambda/a\\)",
        },
      ],
      pyqExampleId: "18fdeea9-40fd-43c2-9f6b-e8165a41c436",
      traps: [
        {
          title: "Leaving out the geometrical shadow",
          body: "\"Light bends\" is not a full definition. Say it bends round the edges of an obstacle or aperture into the region of geometrical shadow, and add that it is noticeable when the size is comparable with λ.",
        },
        {
          title: "A graph with equal peaks",
          body: "Equal peaks belong to Young's fringes. The single slit graph has one tall central peak, twice as wide as the others, with side humps that fall off quickly. Label both axes and mark the zeros at \\(\\pm\\lambda/a\\).",
        },
        {
          title: "Secondary maxima at nλ/a",
          body: "\\(n\\lambda/a\\) gives the MINIMA of a single slit. The side maxima lie roughly halfway between, near \\((n + \\tfrac{1}{2})\\lambda/a\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpwo-fresnel",
      name: "Fresnel distance and the limit of ray optics",
      intuition:
        "Close to a small hole, a beam of light looks like a neat straight shaft. Far away, diffraction has spread it so much that the shaft has blurred into a wide patch. The Fresnel distance marks roughly where that change happens.",
      definition:
        "- This topic was on the 2023 paper; the present NCERT book no longer has the section, so give it a short answer and little time.\n" +
        "- A beam through an aperture of size a spreads by diffraction through an angle of about λ/a, so after travelling a distance z its width grows by about \\(\\dfrac{z\\lambda}{a}\\).\n" +
        "- The **Fresnel distance** \\(z_F\\) is the distance at which this spreading becomes equal to the size of the aperture: \\(\\dfrac{z_F\\lambda}{a} = a\\), so \\(z_F = \\dfrac{a^2}{\\lambda}\\).\n" +
        "- For distances much smaller than \\(z_F\\), spreading is small and **ray optics** holds; beyond \\(z_F\\), diffraction takes over.",
      formula: {
        label: "Fresnel distance",
        latex: "z_F = \\frac{a^2}{\\lambda}",
        symbols: [
          { symbol: "\\(z_F\\)", meaning: "Fresnel distance" },
          { symbol: "\\(a\\)", meaning: "size of the aperture" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength of the light" },
        ],
      },
      authoredExample: {
        prompt: "Find the Fresnel distance for an aperture of 2 mm lit by light of wavelength 500 nm.",
        steps: [
          "Given: \\(a = 2 \\times 10^{-3}\\) m, \\(\\lambda = 500 \\times 10^{-9}\\) m.",
          "Formula: \\(z_F = \\dfrac{a^2}{\\lambda}\\).",
          "Substitution: \\(z_F = \\dfrac{(2 \\times 10^{-3})^2}{5 \\times 10^{-7}} = \\dfrac{4 \\times 10^{-6}}{5 \\times 10^{-7}} = 8\\) m.",
        ],
        answer: "8 m",
      },
      selfCheckExample: {
        prompt: "Light of wavelength 400 nm passes through a hole 1 mm across. Up to roughly what distance can ray optics be used?",
        steps: [
          "\\(z_F = \\dfrac{(1 \\times 10^{-3})^2}{4 \\times 10^{-7}} = \\dfrac{10^{-6}}{4 \\times 10^{-7}} = 2.5\\) m.",
          "Ray optics holds for distances much less than this.",
        ],
        answer: "Well under 2.5 m",
      },
      practiceSet: [
        {
          prompt: "The size of an aperture is doubled, with the same light. By what factor does the Fresnel distance change?",
          answer: "It becomes 4 times, since \\(z_F \\propto a^2\\)",
        },
        {
          prompt: "Find the Fresnel distance for an aperture of 3 mm and light of wavelength 600 nm.",
          answer: "\\(z_F = \\dfrac{9 \\times 10^{-6}}{6 \\times 10^{-7}} = 15\\) m",
        },
      ],
      pyqExampleId: "0c9a95d0-de2f-4e4f-ac32-ac7266c4812f",
      traps: [
        {
          title: "λ/a² or a/λ",
          body: "The aperture size is SQUARED and on top: \\(z_F = a^2/\\lambda\\). A quick check: a bigger hole keeps the beam straight for longer, so \\(z_F\\) must grow with a.",
        },
        {
          title: "Squaring millimetres",
          body: "Change a to metres before squaring: 2 mm is \\(2 \\times 10^{-3}\\) m, and its square is \\(4 \\times 10^{-6}\\) m², not \\(4 \\times 10^{-3}\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpwo-compare",
      name: "Interference and diffraction side by side",
      intuition:
        "Both patterns are made by adding waves, and the book itself says there is no deep physical difference between them. When only a few sources add, usually two, we call it interference; when a very large number of wavelets from one wavefront add, we call it diffraction.",
      definition:
        "- In both, light energy is **redistributed**: what is missing from the dark places appears in the bright ones.\n" +
        "- A \"differences\" answer is marked point by point. Write each point as a pair, one line for interference and one for diffraction, so the examiner sees both sides.",
      table: {
        columns: ["Point", "Interference", "Diffraction"],
        rows: [
          {
            cells: [
              "Waves that add",
              "Waves from two coherent sources",
              "Secondary wavelets from different parts of one wavefront",
            ],
            noteAmber: "Board 2020 asked two differences between diffraction and interference.",
          },
          {
            cells: ["Width of fringes", "All fringes of equal width, β = λD/d", "Central maximum twice as wide as the others"],
          },
          {
            cells: [
              "Brightness of bright fringes",
              "All bright fringes equally bright",
              "Central maximum brightest; side maxima fade quickly",
            ],
          },
          { cells: ["Number of fringes seen", "A large number", "Only a few, as the side maxima fade"] },
          { cells: ["Number of sources", "Few, usually two", "Very many wavelets"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A screen shows a broad bright band in the middle with a few narrower, much fainter bands on each side. Is this interference or diffraction?",
        steps: ["A central band twice as wide and much brighter than the side bands is the mark of single slit diffraction."],
        answer: "Diffraction",
      },
      practiceSet: [
        {
          prompt: "In which pattern are all the bright bands equally wide and equally bright?",
          answer: "The interference pattern of Young's double slit",
        },
        {
          prompt: "What happens to light energy in both interference and diffraction?",
          answer: "It is redistributed, with no gain or loss",
        },
      ],
      pyqExampleId: "128d3fad-de02-465f-904e-5636f3fbe471",
      traps: [
        {
          title: "One-sided differences",
          body: "\"Diffraction fringes are unequal\" alone earns little. Pair it: interference fringes are of equal width, diffraction fringes are not, the central one being twice as wide.",
        },
        {
          title: "Energy lost at dark bands",
          body: "Neither pattern destroys light. The energy only moves from the dark regions to the bright ones.",
        },
      ],
    },
  ],
};
