import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_EW_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature and Equation of EM Waves",
  title: "Nature and Equation of EM Waves",
  oneLineDefinition:
    "What an electromagnetic wave is, how fast it moves, and how its fields are related.",
  whyItMatters:
    "12 questions: 3 from KEAM Pharmacy and 9 from KEAM Engineering (4 from 2025). Read the wave number from the term with the coordinate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepew-speed",
      name: "Speed and origin of EM waves",
      intuition:
        "A changing magnetic field makes an electric field, and a changing electric field makes a magnetic field. The two keep each other going, even in empty space.",
      definition:
        "- Vacuum: \\(c=\\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}=3\\times10^8\\) m/s, the same for all wavelengths.\n" +
        "- Medium: \\(v=\\dfrac{1}{\\sqrt{\\mu\\varepsilon}}=\\dfrac{c}{\\sqrt{\\mu_r\\varepsilon_r}}\\).\n" +
        "- Faraday's law: changing magnetic flux makes an electric field. Ampere-Maxwell law: changing electric flux makes a magnetic field.\n" +
        "- Displacement current \\(i_d=\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).\n" +
        "- They are transverse and need no medium.\n" +
        "- The wave has the frequency of the accelerated charge that makes it: \\(T=\\dfrac1f\\).",
      formula: {
        label: "Speed in a medium",
        latex: "v=\\dfrac{c}{\\sqrt{\\mu_r\\varepsilon_r}}",
      },
      authoredExample: {
        prompt: "Find the speed of light in a medium with \\(\\varepsilon_r=8\\) and \\(\\mu_r=2\\).",
        steps: [
          "\\(\\sqrt{16}=4\\).",
        ],
        answer: "\\(\\dfrac c4=7.5\\times10^7\\) m/s",
      },
      selfCheckExample: {
        prompt: "A medium has \\(\\mu_r=1\\) and refractive index 1.5. Find \\(\\varepsilon_r\\).",
        steps: [
          "\\(n=\\sqrt{\\mu_r\\varepsilon_r}\\).",
        ],
        answer: "2.25",
      },
      practiceSet: [
        { prompt: "Speed of radio waves and X-rays in vacuum?", answer: "equal" },
        { prompt: "Do EM waves need a medium?", answer: "no" },
        { prompt: "Refractive index in terms of μ and ε?", answer: "\\(\\sqrt{\\mu_r\\varepsilon_r}\\)" },
        { prompt: "Source of EM waves?", answer: "accelerated charges" },
      ],
      pyqExampleId: "700510ac-cf28-48c9-be1e-6bc381503e4c",
      traps: [
        {
          title: "Units in a true-looking statement",
          body: "\\(3\\times10^8\\) is in metres per second. The same number with cm per second is false.",
        },
        {
          title: "Ampere or Ampere-Maxwell",
          body: "Only the law with Maxwell's added term is the partner of Faraday's law. The older circuital law is also an option.",
        },
        {
          title: "Shorter is not faster",
          body: "Gamma rays have more energy than light, but in vacuum the speed is the same.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepew-equation",
      name: "Fields and wave equation",
      intuition:
        "The two fields rise and fall together, at right angles to each other and to the direction of travel. Their sizes keep a fixed ratio.",
      definition:
        "- \\(\\dfrac{E_0}{B_0}=c\\).\n" +
        "- Direction of travel: \\(\\vec E\\times\\vec B\\).\n" +
        "- In \\(\\sin(kx-\\omega t)\\): \\(k=\\dfrac{2\\pi}{\\lambda}\\), \\(\\omega=2\\pi f\\), \\(\\dfrac\\omega k=c\\).\n" +
        "- Average energies of the two fields are equal.",
      visualizationSlug: "neet-em-wave-fields",
      formula: {
        label: "Amplitudes",
        latex: "B_0=\\dfrac{E_0}{c}",
      },
      authoredExample: {
        prompt: "\\(E=60\\sin(2\\pi x-6\\pi\\times10^8t)\\) in SI units. Find \\(\\lambda\\) and \\(B_0\\).",
        steps: [
          "\\(k=2\\pi\\), so \\(\\lambda=1\\) m.",
          "\\(B_0=\\dfrac{60}{3\\times10^8}\\).",
        ],
        answer: "1 m and \\(2\\times10^{-7}\\) T",
      },
      selfCheckExample: {
        prompt: "A wave travels along \\(+z\\) and \\(\\vec E\\) is along \\(+x\\) at some moment. Find the direction of \\(\\vec B\\).",
        steps: [
          "\\(\\hat i\\times\\hat j=\\hat k\\).",
        ],
        answer: "\\(+y\\)",
      },
      practiceSet: [
        { prompt: "B₀ = 10⁻⁸ T: E₀?", answer: "3 V/m" },
        { prompt: "Phase difference of E and B?", answer: "zero" },
        { prompt: "\\(k=4\\pi\\) per metre: wavelength?", answer: "0.5 m" },
        { prompt: "Angle between E and B?", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "55646e8d-c93d-4e20-a7ec-f247e0f6e81e",
      traps: [
        {
          title: "Which number is k",
          body: "\\(k\\) stands beside the coordinate, \\(\\omega\\) beside the time. KEAM has printed some values of \\(\\omega\\) that do not fit \\(c\\), so use \\(k\\) for the wavelength.",
        },
        {
          title: "Order in the cross product",
          body: "\\(\\vec E\\times\\vec B\\) gives the direction of travel. Changing the order gives the opposite sign, which is offered too.",
        },
        {
          title: "Metre and centimetre",
          body: "\\(k\\) in \\(m^{-1}\\) gives metres. Change to cm only at the end.",
        },
      ],
    },
  ],
};
