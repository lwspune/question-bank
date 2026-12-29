import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_EW_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Spectrum and Properties of Waves",
  title: "Spectrum and Properties of Waves",
  oneLineDefinition:
    "The seven kinds of waves in order, and what Maxwell's equations say about them.",
  whyItMatters:
    "6 questions, all EASY. Learn the order once and use it every time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpew-spectrum",
      name: "Electromagnetic spectrum",
      intuition:
        "All these waves are the same thing, only with different wavelengths. A radio wave can be as long as a train, and an X-ray wave is smaller than an atom. They all travel at the same speed in vacuum.",
      definition:
        "- Long to short: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.\n" +
        "- Microwave: 0.1 m to 1 mm. Infrared: 1 mm to 700 nm.\n" +
        "- Visible: 700 nm (red) to 400 nm (violet).\n" +
        "- Ultraviolet: 400 nm to 1 nm. X-rays: 1 nm to \\(10^{-3}\\) nm.\n" +
        "- Shorter wavelength: higher frequency, and more energy in each photon.",
      visualizationSlug: "imat-em-spectrum",
      formula: {
        label: "Speed, frequency, wavelength",
        latex: "c=\\nu\\lambda",
      },
      authoredExample: {
        prompt: "A wave has a frequency of \\(10^{10}\\) Hz. Find its wavelength and say what kind it is.",
        steps: [
          "\\(\\lambda=\\dfrac{3\\times10^8}{10^{10}}=0.03\\) m.",
          "Between 0.1 m and 1 mm.",
        ],
        answer: "3 cm, a microwave",
      },
      selfCheckExample: {
        prompt: "Which has the higher frequency: red light or blue light?",
        steps: [
          "Blue has the shorter wavelength.",
        ],
        answer: "Blue",
      },
      practiceSet: [
        { prompt: "Waves used in radar?", answer: "Microwaves" },
        { prompt: "Waves of a TV remote control?", answer: "Infrared" },
        { prompt: "Waves stopped by the ozone layer?", answer: "Ultraviolet" },
        { prompt: "Shortest wavelength of all?", answer: "Gamma rays" },
      ],
      pyqExampleId: "6e02cb3b-7bba-4e50-9213-72402ce2cce6",
      traps: [
        {
          title: "Do not trust the word range",
          body: "Books give slightly different borders, such as 390 nm or 750 nm. Choose the option that is nearest to 400 nm and 700 nm.",
        },
        {
          title: "All have the same speed",
          body: "In vacuum gamma rays are not faster than radio waves. Only wavelength and frequency differ.",
        },
        {
          title: "Wavelength or frequency",
          body: "\"Highest wavelength\" means the lowest frequency. If you think of energy, you choose X-rays, the exact opposite.",
        },
        {
          title: "Start with the one you know",
          body: "Visible light is 400 nm to 700 nm. In the matching question this gives ii-a at once, and only one option has it.",
        },
        {
          title: "Neighbours share a border",
          body: "Infrared ends at 700 nm and ultraviolet begins at 400 nm. The options 1 mm to 700 nm and 400 nm to 1 nm are these two neighbours.",
        },
        {
          title: "Infrared is not the longest",
          body: "Infrared is longer than light, but microwaves are longer still.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpew-maxwell",
      name: "Maxwell's equations and the fields",
      intuition:
        "A changing magnetic field makes an electric field, and a changing electric field makes a magnetic one. So the two can keep each other going and travel through empty space.",
      definition:
        "- Gauss: \\(\\oint\\vec E\\cdot d\\vec A=\\dfrac Q{\\varepsilon_0}\\). For magnetism: \\(\\oint\\vec B\\cdot d\\vec A=0\\).\n" +
        "- Faraday: \\(\\oint\\vec E\\cdot d\\vec l=-\\dfrac{d\\phi_B}{dt}\\).\n" +
        "- Ampere-Maxwell: \\(\\oint\\vec B\\cdot d\\vec l=\\mu_0\\left(i_c+\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\right)\\).\n" +
        "- \\(\\dfrac{E_0}{B_0}=c=\\dfrac1{\\sqrt{\\mu_0\\varepsilon_0}}\\).\n" +
        "- \\(\\vec E\\perp\\vec B\\), both \\(\\perp\\) to the direction of travel.\n" +
        "- Force of light on area \\(A\\): \\(\\dfrac{IA}c\\) if absorbed, \\(\\dfrac{2IA}c\\) if reflected.",
      visualizationSlug: "neet-em-wave-fields",
      formula: {
        label: "Ratio of the fields",
        latex: "\\dfrac{E_0}{B_0}=c",
      },
      authoredExample: {
        prompt: "The magnetic field of a wave has an amplitude of \\(2\\times10^{-7}\\) T. Find the amplitude of the electric field.",
        steps: [
          "\\(3\\times10^8\\times2\\times10^{-7}\\).",
        ],
        answer: "60 V/m",
      },
      selfCheckExample: {
        prompt: "Light of \\(900\\ W\\,m^{-2}\\) falls on a black sheet of \\(2\\ m^2\\). Find the force on it.",
        steps: [
          "\\(\\dfrac{900\\times2}{3\\times10^8}\\).",
        ],
        answer: "\\(6\\times10^{-6}\\) N",
      },
      practiceSet: [
        { prompt: "Phase difference between E and B?", answer: "Zero" },
        { prompt: "Wave along x, E along y: B along?", answer: "z" },
        { prompt: "Which equation says that there are no single magnetic poles?", answer: "Gauss's law for magnetism" },
        { prompt: "Direction of travel is given by?", answer: "\\(\\vec E\\times\\vec B\\)" },
      ],
      pyqExampleId: "c1356d4d-8633-42b9-b0d8-8746b7d63b6d",
      traps: [
        {
          title: "Units decide",
          body: "All the options were in m/s. The only speed that belongs to these waves is \\(3\\times10^8\\) m/s.",
        },
        {
          title: "Gauss once with charge",
          body: "Only the first equation has a charge \\(Q\\). Find it first, and one pair in the matching question is done.",
        },
        {
          title: "Which way up",
          body: "\\(\\dfrac EB\\) is \\(10^8\\), and \\(\\dfrac BE\\) is \\(10^{-8}\\). Both were printed. \\(E\\) in V/m is always the much larger number.",
        },
        {
          title: "Closed surface or closed loop",
          body: "\\(d\\vec A\\) belongs to the two Gauss laws and \\(d\\vec l\\) to the two circulation laws. This alone sorts the list into pairs.",
        },
        {
          title: "Zero is for magnetism",
          body: "Magnetic field lines have no beginning and no end, so their total through a closed surface is zero.",
        },
        {
          title: "Reflected light pushes twice",
          body: "KEA left the 2024 question on the force of light out of the marks, as outside the syllabus. Learn \\(\\dfrac{2IA}c\\) last.",
        },
      ],
    },
  ],
};
