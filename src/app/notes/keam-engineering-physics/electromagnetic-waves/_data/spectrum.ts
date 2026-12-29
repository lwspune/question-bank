import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_EW_SPECTRUM_NOTE: SubtopicNote = {
  subtopicName: "Spectrum, Energy and Pressure",
  title: "Spectrum, Energy and Pressure",
  oneLineDefinition:
    "Order and uses of the radiations, intensity, momentum and pressure.",
  whyItMatters:
    "13 questions: 4 from KEAM Pharmacy and 9 from KEAM Engineering (4 from 2024). Learn the order and one use of each radiation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepew-bands",
      name: "Electromagnetic spectrum and uses",
      intuition:
        "All these waves are the same thing with different wavelengths. The wavelength decides how they are made and what they can do.",
      definition:
        "- Longest to shortest: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.\n" +
        "- \\(\\lambda=\\dfrac cf\\). Visible light: about 400 to 700 nm.\n" +
        "- Radio: broadcasting and cell phones. Microwave (short radio waves): radar, ovens. Infrared: remote controls, from hot bodies.\n" +
        "- Ultraviolet: LASIK eye surgery, killing germs. X-rays: medical images. Gamma rays: cancer treatment.\n" +
        "- Infrared comes from the vibration of atoms and molecules.\n" +
        "- FM radio waves are shorter than AM radio waves.",
      visualizationSlug: "imat-em-spectrum",
      formula: {
        label: "Wavelength",
        latex: "\\lambda=\\dfrac cf",
      },
      authoredExample: {
        prompt: "A receiver works from 5 MHz to 20 MHz. Find the band of wavelengths.",
        steps: [
          "\\(\\dfrac{3\\times10^8}{5\\times10^6}\\) and \\(\\dfrac{3\\times10^8}{20\\times10^6}\\).",
        ],
        answer: "60 m to 15 m",
      },
      selfCheckExample: {
        prompt: "In which region is a wave of frequency \\(10^{15}\\) Hz?",
        steps: [
          "\\(\\lambda=3\\times10^{-7}\\) m \\(=300\\) nm.",
        ],
        answer: "Ultraviolet",
      },
      practiceSet: [
        { prompt: "Highest frequency in the spectrum?", answer: "gamma rays" },
        { prompt: "Which has the longer wavelength: red or violet?", answer: "red" },
        { prompt: "Radiation of remote controls?", answer: "infrared" },
        { prompt: "Wavelength for 100 MHz?", answer: "3 m" },
      ],
      pyqExampleId: "555ed918-1dc2-45b4-a004-78dbdf756687",
      traps: [
        {
          title: "Higher frequency, shorter wave",
          body: "The low end of a frequency band gives the long end of the wavelength band. Keep the same order.",
        },
        {
          title: "Alpha and beta rays",
          body: "They are particles, so they are not in the spectrum at all.",
        },
        {
          title: "Television band",
          body: "54 to 890 MHz is the band of television, not of microwaves, which begin near 1 GHz.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepew-energy",
      name: "Intensity, momentum and radiation pressure",
      intuition:
        "Light brings energy to a surface, and with it a little momentum. The push is tiny, because the speed of light is so large.",
      definition:
        "- Intensity \\(I=\\dfrac PA\\). For a small lamp: \\(I=\\dfrac{P}{4\\pi r^2}\\).\n" +
        "- Full absorption: \\(p=\\dfrac Uc\\) and pressure \\(=\\dfrac Ic\\).\n" +
        "- Full reflection: twice these values.\n" +
        "- So \\(U=pc\\) for an absorbing surface.",
      formula: {
        label: "Absorbing surface",
        latex: "p=\\dfrac Uc,\\qquad \\text{pressure}=\\dfrac Ic",
      },
      authoredExample: {
        prompt: "Light of intensity \\(600\\ W\\,m^{-2}\\) is fully absorbed. Find the pressure.",
        steps: [
          "\\(\\dfrac{600}{3\\times10^8}\\).",
        ],
        answer: "\\(2\\times10^{-6}\\ N\\,m^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "A surface absorbs light with a total momentum of \\(2\\times10^{-4}\\ kg\\,m\\,s^{-1}\\). Find the energy.",
        steps: [
          "\\(U=pc\\).",
        ],
        answer: "\\(6\\times10^4\\) J",
      },
      practiceSet: [
        { prompt: "500 W over 100 m²: intensity?", answer: "\\(5\\ W\\,m^{-2}\\)" },
        { prompt: "Distance from a lamp doubled: intensity?", answer: "\\(\\dfrac14\\)" },
        { prompt: "Mirror in place of a black surface: pressure?", answer: "doubled" },
        { prompt: "Unit of intensity?", answer: "\\(W\\,m^{-2}\\)" },
      ],
      pyqExampleId: "0edb924d-e8a3-41e2-b04f-0ceb633ca1db",
      traps: [
        {
          title: "Sign of the power of ten",
          body: "A pressure from light is very small. Options with \\(10^7\\) or \\(10^8\\) come from multiplying by \\(c\\).",
        },
        {
          title: "Divide or multiply",
          body: "From energy to momentum divide by \\(c\\). From momentum to energy multiply by \\(c\\).",
        },
        {
          title: "Kilowatt",
          body: "1 kW is 1000 W. Change it before you divide by the area.",
        },
      ],
    },
  ],
};
