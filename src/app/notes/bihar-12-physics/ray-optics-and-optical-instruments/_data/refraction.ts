import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_RO_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Total Internal Reflection",
  title: "Refraction and Total Internal Reflection",
  oneLineDefinition:
    "The refractive index μ = c/v = sin i/sin r compares the speed of light in vacuum and in a medium; light going from a denser to a rarer medium at more than the critical angle C, where sin C = 1/μ, is totally reflected, which is how optical fibres work.",
  whyItMatters:
    "11 questions: six from 2022, one from 2024, three from 2025 and one from 2026. Three are short answers: what refractive index means (2022), the critical angle with the conditions for total internal reflection (2024), and those conditions alone (2025). The MCQs ask relative refractive index (2022, twice), optical path (2022), the critical angles of glass and diamond (2022), the speed of light in water (2026) and in a medium of critical angle 30° (2025), and the waves an optical fibre carries (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpro-refractive-index",
      name: "Refractive index, relative index and optical path",
      intuition:
        "Light slows down in glass or water. How much it slows is the refractive index, and that slowing is what bends a ray as it crosses from one medium into another.",
      definition:
        "- **Absolute refractive index:** \\(\\mu = \\dfrac{c}{v}\\). No unit. Water 1.33, glass about 1.5, diamond 2.42.\n" +
        "- **Snell's law:** \\(\\mu_1\\sin i = \\mu_2\\sin r\\); from air, \\(\\mu = \\dfrac{\\sin i}{\\sin r}\\).\n" +
        "- **Relative refractive index** of medium 2 with respect to 1: \\({}_{1}\\mu_{2} = \\dfrac{\\mu_2}{\\mu_1} = \\dfrac{v_1}{v_2}\\).\n" +
        "- **Optical path:** a length l in a medium of index μ is equivalent to \\(\\mu l\\) in vacuum (same travel time).\n" +
        "- A larger μ means an optically **denser** medium; light bends towards the normal on entering it.",
      formula: { label: "Refractive index and relative index", latex: "\\mu = \\frac{c}{v}, \\qquad {}_{1}\\mu_{2} = \\frac{\\mu_2}{\\mu_1}" },
      authoredExample: {
        prompt: "Light travels at \\(2 \\times 10^8\\) m/s in a liquid. Find the refractive index of the liquid, and the refractive index of glass (μ = 1.6) with respect to it.",
        steps: [
          "\\(\\mu_l = \\dfrac{3 \\times 10^8}{2 \\times 10^8} = 1.5\\).",
          "\\({}_{l}\\mu_{g} = \\dfrac{1.6}{1.5} \\approx 1.07\\).",
        ],
        answer: "1.5; about 1.07",
      },
      selfCheckExample: {
        prompt: "Light covers 2 cm of glass of refractive index 1.5. What is the optical path?",
        steps: ["Optical path \\(= \\mu l = 1.5 \\times 2 = 3\\) cm."],
        answer: "3 cm",
      },
      practiceSet: [
        { prompt: "Does refractive index have a unit?", answer: "No" },
        { prompt: "Write the refractive index of medium 2 with respect to medium 1.", answer: "₁μ₂ = μ₂/μ₁" },
      ],
      pyqExampleId: "64060ed2-7dab-487a-895c-3864692e7182",
      traps: [
        {
          title: "Relative index upside down",
          body: "₁μ₂ is medium 2 WITH RESPECT TO medium 1: μ₂ on top, μ₁ below.",
        },
        {
          title: "Optical path divided by μ",
          body: "Optical path = μ × l. Light is slower in the medium, so the equivalent vacuum distance is LONGER, not shorter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpro-tir",
      name: "Critical angle and total internal reflection",
      intuition:
        "Light leaving glass for air bends away from the normal. Tilt it more and more and the refracted ray creeps down to skim the surface. Tilt it any further and no light gets out at all: every bit is reflected back inside.",
      definition:
        "- **Critical angle C:** the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°.\n" +
        "- \\(\\sin C = \\dfrac{1}{\\mu}\\) (μ of the denser medium with respect to the rarer). Glass about 42°, water about 48°, diamond about 24°.\n" +
        "- **Conditions for total internal reflection:** (1) light goes from a denser to a rarer medium; (2) the angle of incidence is greater than C.\n" +
        "- **Uses:** optical fibres (light, an electromagnetic wave, guided by repeated total internal reflection), totally reflecting prisms, the sparkle of diamond, mirages.",
      formula: { label: "Critical angle", latex: "\\sin C = \\frac{1}{\\mu}" },
      authoredExample: {
        prompt: "The critical angle for a medium is 45°. Find its refractive index and the speed of light in it.",
        steps: [
          "\\(\\mu = \\dfrac{1}{\\sin 45^\\circ} = \\sqrt{2} \\approx 1.41\\).",
          "\\(v = \\dfrac{c}{\\mu} = \\dfrac{3 \\times 10^8}{1.41} \\approx 2.12 \\times 10^8\\) m/s.",
        ],
        answer: "√2; about 2.12 × 10⁸ m/s",
      },
      selfCheckExample: {
        prompt: "A medium has μ = 1.25. Find its critical angle.",
        steps: ["\\(\\sin C = \\dfrac{1}{1.25} = 0.8\\), so \\(C \\approx 53^\\circ\\)."],
        answer: "About 53°",
      },
      practiceSet: [
        { prompt: "Why does a diamond sparkle?", answer: "Its critical angle is very small (about 24°), so light is totally reflected many times inside" },
        { prompt: "On what principle does an optical fibre work?", answer: "Total internal reflection" },
      ],
      pyqExampleId: "161c9742-92cc-4956-b115-35de34aed59b",
      traps: [
        {
          title: "Rarer to denser",
          body: "Total internal reflection happens only when light goes from the DENSER to the RARER medium.",
        },
        {
          title: "48° for glass",
          body: "Glass (μ = 1.5) has C ≈ 42°. 48° is the critical angle of water (μ = 1.33).",
        },
        {
          title: "A larger μ, a larger C",
          body: "sin C = 1/μ: the denser the medium, the SMALLER the critical angle. Diamond's is the smallest of the common ones.",
        },
      ],
    },
  ],
};
