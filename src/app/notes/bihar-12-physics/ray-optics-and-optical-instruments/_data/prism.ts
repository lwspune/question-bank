import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_RO_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction Through a Prism",
  title: "Prism, Dispersion, Rainbow and Scattering",
  oneLineDefinition:
    "A prism deviates light by δ = i + e − A, least when the ray passes symmetrically, giving μ = sin((A + δm)/2)/sin(A/2); because μ is larger for violet than red it disperses white light, which explains the rainbow, while Rayleigh scattering (I ∝ 1/λ⁴) makes the sky blue.",
  whyItMatters:
    "12 questions, tied for the biggest page: five from 2022, three from 2024, one from 2025 and three from 2026. 2026 set the prism's ray diagram and refractive index formula as a long answer, and short answers on primary and secondary rainbows (2026), dispersion (2022) and how μ depends on wavelength (2025). The MCQs ask the prism formula (2022), dispersive power (2022), the rainbow's cause (2022 and 2024), Rayleigh's law (2022), the blue sky (2024), the shortest wavelength colour (2024) and μ for red against blue (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpro-prism",
      name: "Refraction through a prism and minimum deviation",
      intuition:
        "A prism bends a ray twice, both times towards its thick base. Turn the prism and the total bend first falls and then rises again; at the turning point the ray crosses the prism symmetrically, and that least bend tells you the glass's refractive index.",
      definition:
        "**Board derivation** (prism angle A, incidence i, emergence e, refraction angles \\(r_1\\), \\(r_2\\)):\n" +
        "- From the quadrilateral of the faces and normals, \\(r_1 + r_2 = A\\).\n" +
        "- Deviation \\(\\delta = (i - r_1) + (e - r_2) = i + e - A\\).\n" +
        "- At **minimum deviation** \\(\\delta_m\\): \\(i = e\\), \\(r_1 = r_2 = r\\), so \\(r = \\dfrac{A}{2}\\) and \\(i = \\dfrac{A + \\delta_m}{2}\\).\n" +
        "- Snell's law: \\(\\mu = \\dfrac{\\sin\\left(\\dfrac{A + \\delta_m}{2}\\right)}{\\sin\\dfrac{A}{2}}\\).\n" +
        "- **Thin prism:** \\(\\delta = (\\mu - 1)A\\).",
      formula: { label: "Refractive index of a prism", latex: "\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\frac{A}{2}}" },
      authoredExample: {
        prompt: "A prism of angle 60° gives a minimum deviation of 30°. Find its refractive index.",
        steps: [
          "\\(\\dfrac{A + \\delta_m}{2} = 45^\\circ\\), \\(\\dfrac{A}{2} = 30^\\circ\\).",
          "\\(\\mu = \\dfrac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\dfrac{0.707}{0.5} = \\sqrt{2} \\approx 1.41\\).",
        ],
        answer: "√2 ≈ 1.41",
      },
      selfCheckExample: {
        prompt: "A thin prism of angle 5° is made of glass of μ = 1.6. Find its deviation.",
        steps: ["\\(\\delta = (\\mu - 1)A = 0.6 \\times 5^\\circ = 3^\\circ\\)."],
        answer: "3°",
      },
      practiceSet: [
        { prompt: "At minimum deviation, how does the ray pass through the prism?", answer: "Symmetrically: i = e and r₁ = r₂ = A/2" },
        { prompt: "Write the relation between r₁, r₂ and A.", answer: "r₁ + r₂ = A" },
      ],
      pyqExampleId: "2c5f9631-ef47-48ce-ba32-69cb4d4ff2d5",
      traps: [
        {
          title: "Halves forgotten",
          body: "Both angles are halved: sin((A + δm)/2) over sin(A/2). Options with sin(A + δm) on top are wrong.",
        },
        {
          title: "Bent towards the apex",
          body: "A glass prism in air bends the ray towards its BASE. Show this in the ray diagram.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpro-dispersion",
      name: "Dispersion and dispersive power",
      intuition:
        "Glass slows violet light a little more than red. So each colour of white light bends by a slightly different amount and they fan out into a spectrum.",
      definition:
        "- **Dispersion:** the splitting of white light into its colours (VIBGYOR) by a prism.\n" +
        "- **Cause:** μ depends on wavelength, \\(\\mu = A + \\dfrac{B}{\\lambda^2}\\) (Cauchy): larger for shorter λ. Violet (shortest λ, about 400 nm) has the largest μ and is deviated most; red (about 700 nm) least. Even in air \\(\\mu_{red} < \\mu_{blue}\\).\n" +
        "- **Angular dispersion** \\(= \\delta_v - \\delta_r = (\\mu_v - \\mu_r)A\\).\n" +
        "- **Dispersive power:** \\(\\omega = \\dfrac{\\delta_v - \\delta_r}{\\delta_y} = \\dfrac{\\mu_v - \\mu_r}{\\mu_y - 1}\\), \\(\\mu_y\\) for the mean (yellow) colour.",
      formula: { label: "Dispersive power", latex: "\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}" },
      authoredExample: {
        prompt: "For a glass, \\(\\mu_v = 1.66\\), \\(\\mu_r = 1.62\\), \\(\\mu_y = 1.64\\). Find its dispersive power.",
        steps: ["\\(\\omega = \\dfrac{1.66 - 1.62}{1.64 - 1} = \\dfrac{0.04}{0.64} = 0.0625\\)."],
        answer: "0.0625",
      },
      selfCheckExample: {
        prompt: "Which colour is deviated least by a prism?",
        steps: ["Red has the longest wavelength and the smallest μ, so it is deviated least."],
        answer: "Red",
      },
      practiceSet: [
        { prompt: "Which colour of the visible spectrum has the shortest wavelength?", answer: "Violet" },
        { prompt: "How does refractive index change as wavelength increases?", answer: "It decreases" },
      ],
      pyqExampleId: "9f59bf2e-2a53-440e-ad12-662370490ae6",
      traps: [
        {
          title: "Red deviated most",
          body: "Violet has the larger μ and is deviated MOST; red is deviated least.",
        },
        {
          title: "μ_r − μ_v on top",
          body: "Dispersive power is (μ_v − μ_r)/(μ_y − 1), positive, with violet first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpro-rainbow",
      name: "Rainbows: primary and secondary",
      intuition:
        "Each raindrop acts as a tiny prism and mirror together. Sunlight bends in, splits into colours, reflects off the back of the drop and bends out again towards you.",
      definition:
        "- A rainbow is caused by **dispersion** of sunlight in raindrops, together with refraction and internal reflection. It is seen with the sun behind the observer.\n" +
        "- **Primary:** two refractions and one internal reflection. **Secondary:** two refractions and two internal reflections.",
      table: {
        columns: ["Property", "Primary rainbow", "Secondary rainbow"],
        rows: [
          { cells: ["Internal reflections in the drop", "One", "Two"] },
          { cells: ["Order of colours", "Red outside, violet inside", "Violet outside, red inside"] },
          { cells: ["Brightness", "Brighter", "Fainter (light lost at the extra reflection)"] },
          { cells: ["Angle from the antisolar point", "About 40° to 42°", "About 50° to 53°"], noteAmber: "Board 2026 asked the differences between primary and secondary rainbows." },
        ],
      },
      practiceSet: [
        { prompt: "Which phenomenon causes a rainbow?", answer: "Dispersion of sunlight in raindrops" },
        { prompt: "Which rainbow has violet on the outside?", answer: "The secondary rainbow" },
      ],
      pyqExampleId: "10fbc266-0b4d-4e4e-a451-886130ee8736",
      traps: [
        {
          title: "Scattering makes the rainbow",
          body: "Scattering makes the sky blue. A rainbow is DISPERSION (colours split by refraction) with internal reflection.",
        },
        {
          title: "Same colour order in both bows",
          body: "The extra reflection reverses the order: the secondary bow has violet outside and red inside.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpro-scattering",
      name: "Scattering and the blue sky",
      intuition:
        "Air molecules are far smaller than a wavelength of light, and they throw short waves about much more than long ones. Blue is scattered across the whole sky; at sunset the light has lost its blue on the long path and the sun looks red.",
      definition:
        "- **Rayleigh's law:** for particles much smaller than the wavelength, scattered intensity \\(I \\propto \\dfrac{1}{\\lambda^4}\\).\n" +
        "- **Blue sky:** blue is scattered much more than red.\n" +
        "- **Red sunrise and sunset:** sunlight crosses more air, so the blue is scattered out of the direct beam.\n" +
        "- **White clouds:** large drops scatter all colours about equally.",
      formula: { label: "Rayleigh's law", latex: "I \\propto \\frac{1}{\\lambda^4}" },
      authoredExample: {
        prompt: "Compare the scattering of light of wavelength 400 nm with that of 800 nm.",
        steps: ["\\(\\dfrac{I_{400}}{I_{800}} = \\left(\\dfrac{800}{400}\\right)^4 = 2^4 = 16\\)."],
        answer: "16 times more",
      },
      selfCheckExample: {
        prompt: "Why do clouds look white?",
        steps: ["Cloud drops are much larger than the wavelength, so they scatter all colours about equally."],
        answer: "Large drops scatter all colours equally",
      },
      practiceSet: [
        { prompt: "Why is the sky blue?", answer: "Air molecules scatter blue light much more than red (I ∝ 1/λ⁴)" },
        { prompt: "Why does the sun look red at sunset?", answer: "Its light crosses more air and the blue is scattered out" },
      ],
      pyqExampleId: "ddbb21de-b2ba-4949-b169-6129a7ea32e2",
      traps: [
        {
          title: "I ∝ 1/λ²",
          body: "Rayleigh scattering goes as the FOURTH power: I ∝ 1/λ⁴.",
        },
        {
          title: "Blue sky from dispersion",
          body: "The blue sky is scattering by air molecules, not dispersion or interference.",
        },
      ],
    },
  ],
};
