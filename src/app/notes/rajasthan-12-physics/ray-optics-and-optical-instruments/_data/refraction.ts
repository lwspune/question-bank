import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_RO_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Total Internal Reflection",
  title: "Snell's Law, Apparent Depth and Total Internal Reflection",
  oneLineDefinition:
    "Snell's law sin i / sin r = n₂₁ fixes how light bends; its frequency stays the same while its speed falls to c/n; an object under a liquid looks raised to real depth ÷ n; and beyond the critical angle (sin ic = 1/n) light going from denser to rarer is totally reflected.",
  whyItMatters:
    "4 questions: two from 2025 and two from 2026. 2025 asked Snell's law as a one-line answer and a short numerical on the frequency and speed of light entering water. 2026 asked to define total internal reflection and name one thing based on it, and an MCQ on the apparent depth of an object at the bottom of a bucket of water.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpro-snell-speed",
      name: "Snell's law, refractive index and the speed of light",
      intuition:
        "Light slows down when it enters glass or water, and the slowing makes it change direction at the surface. The colour is set by the frequency, which the source fixes, so the frequency stays the same; only the speed and the wavelength shrink together.",
      definition:
        "- **Snell's law:** for a given pair of media and a given colour, \\(\\dfrac{\\sin i}{\\sin r} = n_{21}\\), a constant called the refractive index of medium 2 with respect to medium 1. The incident ray, the refracted ray and the normal at the point of incidence lie in **one plane**.\n" +
        "- If \\(n_{21} > 1\\) the ray bends **towards** the normal (medium 2 is optically denser); if \\(n_{21} < 1\\) it bends away. Also \\(n_{12} = \\dfrac{1}{n_{21}}\\).\n" +
        "- **Speed and refractive index:** \\(n_{21} = \\dfrac{v_1}{v_2}\\); for light from vacuum or air, \\(n = \\dfrac{c}{v}\\).\n" +
        "- On refraction the **frequency does not change**. Since \\(v = \\nu\\lambda\\), the wavelength falls in the same ratio as the speed: \\(\\lambda_{\\text{medium}} = \\dfrac{\\lambda_{\\text{air}}}{n}\\).",
      formula: {
        label: "Snell's law and refractive index",
        latex: "\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{v_1}{v_2}, \\qquad \\nu = \\frac{c}{\\lambda}, \\qquad v = \\frac{c}{n}",
        symbols: [
          { symbol: "\\(i, r\\)", meaning: "angles of incidence and refraction, from the normal" },
          { symbol: "\\(v_1, v_2\\)", meaning: "speeds of light in medium 1 and medium 2" },
          { symbol: "\\(\\nu\\)", meaning: "frequency, the same in every medium" },
        ],
      },
      authoredExample: {
        prompt: "Yellow light (600 nm in air) passes into glass with n = 1.5. Work out the frequency, the speed inside the glass and the wavelength inside the glass. (c = 3 × 10⁸ m/s)",
        steps: [
          "Given: \\(\\lambda = 600\\ \\text{nm} = 6 \\times 10^{-7}\\) m, \\(n = 1.5\\).",
          "Frequency: \\(\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^8}{6 \\times 10^{-7}} = 5 \\times 10^{14}\\) Hz, the same in glass.",
          "Speed in glass: \\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^8}{1.5} = 2 \\times 10^8\\) m/s.",
          "Wavelength in glass: \\(\\lambda_g = \\dfrac{\\lambda}{n} = \\dfrac{600}{1.5} = 400\\) nm.",
        ],
        answer: "5 × 10¹⁴ Hz; 2 × 10⁸ m/s; 400 nm",
      },
      selfCheckExample: {
        prompt: "A ray in air strikes a glass surface at an angle of incidence of 45° and is refracted at 30°. Find the refractive index of the glass.",
        steps: ["\\(n = \\dfrac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\dfrac{1/\\sqrt{2}}{1/2} = \\sqrt{2} \\approx 1.41\\)."],
        answer: "√2, about 1.41",
      },
      practiceSet: [
        { prompt: "Which of these does not change when light passes from air into glass: speed, wavelength or frequency?", answer: "Frequency" },
        { prompt: "Light travels at 1.24 × 10⁸ m/s in diamond. Find the refractive index of diamond. (c = 3 × 10⁸ m/s)", answer: "\\(n = \\dfrac{3 \\times 10^8}{1.24 \\times 10^8} \\approx 2.42\\)" },
      ],
      pyqExampleId: "c314c035-5725-4ee4-8557-9211a4a43104",
      traps: [
        {
          title: "Frequency changes in water",
          body: "The frequency is set by the source and stays the same in every medium. It is the speed and the wavelength that both fall by the factor n.",
        },
        {
          title: "Snell's law without its conditions",
          body: "A full answer says 'for a given pair of media and a given colour' and adds that the incident ray, refracted ray and normal lie in one plane. The ratio alone loses part of the mark.",
        },
        {
          title: "Ångström left in the formula",
          body: "Change Å to metres before dividing (1 Å = 10⁻¹⁰ m). Leaving the wavelength in Å gives a frequency wrong by ten powers of ten.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpro-apparent-depth",
      name: "Real depth and apparent depth",
      intuition:
        "Rays from a coin at the bottom of a glass of water bend away from the normal as they leave the water. Your eye follows them back in straight lines, so they seem to come from a point higher up. The pool looks shallower than it is.",
      definition:
        "- An object under a liquid, seen from above along the normal, appears **raised**: its image is at the apparent depth.\n" +
        "- For near-normal viewing (small angles, \\(\\sin \\approx \\tan\\)): \\(\\text{apparent depth} = \\dfrac{\\text{real depth}}{n}\\), so \\(n = \\dfrac{\\text{real depth}}{\\text{apparent depth}}\\).\n" +
        "- The object seems raised by \\(\\text{real depth}\\left(1 - \\dfrac{1}{n}\\right)\\).",
      formula: {
        label: "Apparent depth",
        latex: "h_{\\text{apparent}} = \\frac{h_{\\text{real}}}{n}, \\qquad \\text{raise} = h_{\\text{real}}\\left(1 - \\frac{1}{n}\\right)",
      },
      authoredExample: {
        prompt: "An ink dot is marked under a glass slab 6 cm thick (n = 1.5). Seen from directly above, how deep does the dot appear, and by how much does it seem raised?",
        steps: [
          "Given: real depth = 6 cm, \\(n = 1.5\\).",
          "Formula: apparent depth \\(= \\dfrac{\\text{real depth}}{n}\\).",
          "Substitution: apparent depth \\(= \\dfrac{6}{1.5} = 4\\) cm.",
          "Raise \\(= 6 - 4 = 2\\) cm.",
        ],
        answer: "It appears 4 cm deep, raised by 2 cm",
      },
      selfCheckExample: {
        prompt: "Seen from above, the floor of a tank of oil appears 25 cm deep. If the refractive index of the oil is 1.6, what is the real depth of the oil?",
        steps: ["Real depth \\(= n \\times \\text{apparent depth} = 1.6 \\times 25 = 40\\) cm."],
        answer: "40 cm",
      },
      practiceSet: [
        { prompt: "A jar is filled to a height of 20 cm with a liquid of refractive index 1.25. How deep does its bottom appear when seen from above?", answer: "\\(\\dfrac{20}{1.25} = 16\\) cm" },
        { prompt: "Does a swimming pool look deeper or shallower than it really is? Why?", answer: "Shallower: light from the floor bends away from the normal on leaving the water, so the floor seems raised" },
      ],
      pyqExampleId: "bc187200-aa8c-413d-84a4-26f837b44799",
      traps: [
        {
          title: "Multiplying by n",
          body: "The apparent depth is the real depth DIVIDED by n. Multiplying gives a depth larger than the real one, which is the opposite of what the eye sees.",
        },
        {
          title: "Raise taken as the apparent depth",
          body: "How far the object seems raised is real depth minus apparent depth. Read the question: 'apparent depth' and 'apparent shift' are different numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpro-tir",
      name: "Critical angle and total internal reflection",
      intuition:
        "Light leaving water for air bends away from the normal. Tilt the ray more and more and the refracted ray creeps down to skim along the surface. Tilt it any further and no light gets out at all: the surface acts as a perfect mirror.",
      definition:
        "- **Critical angle** \\(i_c\\): the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is \\(90^\\circ\\).\n" +
        "- **Total internal reflection:** when light goes from a denser to a rarer medium and the angle of incidence is **greater than** the critical angle, there is no refracted ray and all the light is reflected back into the denser medium.\n" +
        "- **Two conditions:** (1) light travels from the optically denser to the rarer medium; (2) the angle of incidence exceeds the critical angle.\n" +
        "- From Snell's law with \\(r = 90^\\circ\\): \\(n = \\dfrac{1}{\\sin i_c}\\) (denser medium with respect to air).\n" +
        "- **Uses in the book:** **totally reflecting prisms** that bend light through 90° or 180°, or turn an image upside down without changing its size (the glass's critical angle must be below 45°), and **optical fibres**, where light is totally reflected again and again along a fibre whose core has a higher refractive index than its cladding.",
      formula: {
        label: "Critical angle",
        latex: "\\sin i_c = \\frac{1}{n}",
        symbols: [
          { symbol: "\\(i_c\\)", meaning: "critical angle in the denser medium" },
          { symbol: "\\(n\\)", meaning: "refractive index of the denser medium with respect to the rarer one" },
        ],
      },
      authoredExample: {
        prompt: "Find the critical angle for light going from water (n = 4/3) into air.",
        steps: [
          "Given: \\(n = \\dfrac{4}{3}\\).",
          "Formula: \\(\\sin i_c = \\dfrac{1}{n}\\).",
          "Substitution: \\(\\sin i_c = \\dfrac{3}{4} = 0.75\\), so \\(i_c = \\sin^{-1}(0.75) \\approx 48.6^\\circ\\).",
        ],
        answer: "About 48.6°",
      },
      selfCheckExample: {
        prompt: "The critical angle of a transparent medium with respect to air is 30°. Find its refractive index.",
        steps: ["\\(n = \\dfrac{1}{\\sin 30^\\circ} = \\dfrac{1}{0.5} = 2\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Write the two conditions for total internal reflection.", answer: "Light must go from a denser to a rarer medium, and the angle of incidence must be greater than the critical angle" },
        { prompt: "In an optical fibre, which part has the higher refractive index: the core or the cladding?", answer: "The core" },
      ],
      pyqExampleId: "8d58910c-35c9-4417-a9e2-15a95f509692",
      traps: [
        {
          title: "Rarer to denser",
          body: "Total internal reflection happens only when light goes from the DENSER medium towards the rarer one. From air into glass every ray is partly refracted.",
        },
        {
          title: "Only one condition",
          body: "A definition that says 'angle greater than the critical angle' but leaves out 'from denser to rarer' is incomplete. Give both conditions.",
        },
        {
          title: "No phenomenon named",
          body: "When the question asks for one phenomenon based on it, name one clearly: the optical fibre, or a totally reflecting prism that bends light through 90° or 180°.",
        },
      ],
    },
  ],
};
