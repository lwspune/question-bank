import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_WO_DIFFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Diffraction",
  title: "Diffraction: Bending of Light into the Shadow",
  oneLineDefinition:
    "Diffraction is the bending of light round sharp edges and corners into the region of geometrical shadow; a single slit of width a spreads light through an angle of about λ/a and gives a bright central maximum with weaker side maxima, unlike the equal fringes of interference.",
  whyItMatters:
    "3 questions, all 1-mark fill in the blanks. The 2024 paper asked which pattern has fringes of unequal intensities (diffraction), and both 2026 papers (Exam 1 and Exam 2) gave the definition, light bending round edges into the geometrical shadow, and asked for its name.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapwo-bending",
      name: "Diffraction and how much light spreads",
      intuition:
        "Water waves at a harbour mouth fan out behind the gap and reach boats that sit in the shelter of the wall. Light does this too, but its waves are under a millionth of a metre long, so it only spreads noticeably at a very narrow slit or a very sharp edge. Look closely at the edge of a shadow and you see faint bright and dark bands: that is diffraction.",
      definition:
        "- **Diffraction:** the bending of light round the sharp edges or corners of an obstacle or opening, so that it enters the region of **geometrical shadow**.\n" +
        "- It is shown by **all waves**: sound, light, water and matter waves.\n" +
        "- It is noticeable only when the opening or obstacle is not much larger than the wavelength. The wavelength of light is much smaller than most obstacles, so we rarely notice it in daily life; sound waves are far longer, so sound bends round doors easily.\n" +
        "- The colours seen on a CD are a diffraction effect.\n" +
        "- **Single slit** of width a: a bright central maximum at \\(\\theta = 0\\); minima at \\(\\theta \\approx \\dfrac{n\\lambda}{a}\\), \\(n = \\pm 1, \\pm 2, \\dots\\); weaker secondary maxima at \\(\\theta \\approx (n + \\tfrac{1}{2})\\dfrac{\\lambda}{a}\\).\n" +
        "- The central maximum spreads from \\(-\\lambda/a\\) to \\(+\\lambda/a\\), so a narrower slit or a longer wavelength gives a wider pattern.",
      formula: {
        label: "Angle of the first minimum of a single slit",
        latex: "\\theta_1 \\approx \\frac{\\lambda}{a}, \\qquad \\text{width of central maximum on screen} = \\frac{2\\lambda D}{a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "width of the slit" },
          { symbol: "\\(D\\)", meaning: "distance from the slit to the screen" },
        ],
      },
      authoredExample: {
        prompt:
          "Light of wavelength 480 nm falls normally on a slit 0.12 mm wide, and the screen is 2.5 m away. Find the angle of the first minimum and the width of the central maximum on the screen.",
        steps: [
          "Given: \\(\\lambda = 480 \\times 10^{-9}\\) m, \\(a = 0.12 \\times 10^{-3}\\) m, \\(D = 2.5\\) m.",
          "First minimum: \\(\\theta_1 = \\dfrac{\\lambda}{a} = \\dfrac{480 \\times 10^{-9}}{0.12 \\times 10^{-3}} = 4 \\times 10^{-3}\\) rad.",
          "Width of the central maximum: \\(2D\\theta_1 = 2 \\times 2.5 \\times 4 \\times 10^{-3} = 2 \\times 10^{-2}\\) m \\(= 20\\) mm.",
        ],
        answer: "4 × 10⁻³ rad; 20 mm",
      },
      selfCheckExample: {
        prompt:
          "Sound of wavelength 0.4 m and light of wavelength 400 nm both pass through a doorway 0.8 m wide. Compare λ/a for the two and say which bends noticeably.",
        steps: [
          "Sound: \\(\\dfrac{\\lambda}{a} = \\dfrac{0.4}{0.8} = 0.5\\), a large spread.",
          "Light: \\(\\dfrac{400 \\times 10^{-9}}{0.8} = 5 \\times 10^{-7}\\), far too small to see.",
        ],
        answer: "Sound bends noticeably; light hardly at all",
      },
      practiceSet: [
        {
          prompt: "A single slit is made half as wide. What happens to the angular width of the central maximum?",
          answer: "It doubles, since it is 2λ/a",
        },
        {
          prompt: "A slit is 4000 wavelengths wide. At what angle is the first minimum?",
          answer: "1/4000 = 2.5 × 10⁻⁴ rad",
        },
        { prompt: "Give one everyday sign that light is diffracted.", answer: "The colours seen on a CD" },
      ],
      pyqExampleId: "4b9e0c89-2e17-49b0-a779-dc6138f0637d",
      traps: [
        {
          title: "Refraction or polarisation in the blank",
          body: "Bending into the geometrical shadow is DIFFRACTION. Refraction is bending at the boundary of two media, and polarisation is about the direction of vibration. Read the bracket of words and pick diffraction.",
        },
        {
          title: "Wider slit, wider pattern",
          body: "The central maximum's angular width is 2λ/a, so a WIDER slit gives a NARROWER pattern.",
        },
        {
          title: "Minima at half orders",
          body: "For a single slit the MINIMA are at nλ/a. The half orders, (n + ½)λ/a, are the weak secondary maxima. This is the reverse of the bright and dark rule for two slits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapwo-compare",
      name: "Interference and diffraction patterns compared",
      intuition:
        "Both patterns come from adding waves, so both have bright and dark bands. The difference is where the waves come from: two separate slits for interference, many points of one slit for diffraction. That one difference decides how bright and how wide the bands are.",
      definition:
        "Use this table for a \"distinguish between\" answer or a 1-mark blank. Set each point side by side, one for interference and one for diffraction; one side alone earns nothing.",
      table: {
        columns: ["Point", "Interference (two slits)", "Diffraction (single slit)"],
        rows: [
          {
            cells: [
              "Waves that add",
              "Waves from two coherent sources",
              "Secondary wavelets from different parts of one wavefront",
            ],
          },
          {
            cells: [
              "Intensity of bright fringes",
              "All bright fringes equally bright",
              "Central maximum brightest; secondary maxima fainter and fainter",
            ],
            pyqExampleId: "4c52bbf3-2682-4e67-9026-7f63308e2ef8",
            noteAmber: "Board 2024 asked which pattern has fringes of unequal intensities: diffraction.",
          },
          {
            cells: [
              "Width of fringes",
              "All fringes of equal width λD/d",
              "Central maximum twice as wide as each secondary maximum",
            ],
          },
          {
            cells: [
              "Condition for a dark point",
              "Path difference (n + ½)λ between the two waves",
              "Angle θ ≈ nλ/a from the centre",
            ],
          },
        ],
      },
      practiceSet: [
        {
          prompt: "In which pattern are all the bright fringes equally wide?",
          answer: "The interference pattern of two slits",
        },
        {
          prompt: "In the single-slit pattern, how does the width of the central maximum compare with that of a secondary maximum?",
          answer: "It is twice as wide",
        },
      ],
      traps: [
        {
          title: "Interference for unequal fringes",
          body: "Equal intensity belongs to interference; fringes that grow fainter away from a bright centre belong to diffraction.",
        },
        {
          title: "One-sided differences",
          body: "\"Diffraction fringes are unequal\" is half a point. Say what interference does on the same point as well.",
        },
      ],
    },
  ],
};
