import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_DN_PHOTOELECTRIC_NOTE: SubtopicNote = {
  subtopicName: "Photoelectric Effect",
  title: "Photoelectric Effect",
  oneLineDefinition:
    "What intensity and frequency do, how the graphs look, and the energy of the electrons.",
  whyItMatters:
    "8 questions, 2 from 2022 and 2 from 2024. Intensity counts electrons, frequency gives energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpdn-graphs",
      name: "Current, intensity and frequency",
      intuition:
        "Light comes in small packets. One packet can free one electron. More packets free more electrons, but not faster ones. Bigger packets give each electron more energy.",
      definition:
        "- Intensity: number of photons, so the saturation current.\n" +
        "- Frequency: energy of each photon, so the stopping potential.\n" +
        "- Below \\(\\nu_0\\) no electrons, however bright the light.\n" +
        "- \\(V_0\\) against \\(\\nu\\): straight line, slope \\(\\dfrac he\\), cuts the \\(V_0\\) axis at \\(-\\dfrac{h\\nu_0}e\\).\n" +
        "- Current against potential: zero at \\(-V_0\\), rises, then flat.\n" +
        "- The effect starts at once.",
      visualizationSlug: "cet-photoelectric-graphs",
      formula: {
        label: "Stopping potential",
        latex: "V_0=\\dfrac he\\,\\nu-\\dfrac{h\\nu_0}{e}",
      },
      authoredExample: {
        prompt: "On a graph of \\(V_0\\) against \\(\\nu\\) the line meets the \\(\\nu\\) axis at \\(5\\times10^{14}\\) Hz. Find the work function in eV. (\\(\\dfrac he=4.14\\times10^{-15}\\) V s)",
        steps: [
          "\\(\\phi=h\\nu_0\\): \\(4.14\\times10^{-15}\\times5\\times10^{14}\\).",
        ],
        answer: "2.07 eV",
      },
      selfCheckExample: {
        prompt: "Two metals are tested, and \\(V_0\\) is drawn against \\(\\nu\\) for both. How do the lines differ?",
        steps: [
          "The slope \\(\\dfrac he\\) is the same.",
        ],
        answer: "They are parallel",
      },
      practiceSet: [
        { prompt: "Intensity 3 times, same frequency: V₀?", answer: "The same" },
        { prompt: "Intensity 3 times: saturation current?", answer: "3 times" },
        { prompt: "Lamp moved to double the distance: current?", answer: "1/4" },
        { prompt: "Slope of K_max against ν?", answer: "h" },
      ],
      pyqExampleId: "0ffa49a6-3d55-4c7e-aa94-c556802aba86",
      traps: [
        {
          title: "Two changes, one effect",
          body: "Intensity and frequency are both doubled, but only the intensity changes the saturation current: doubled. \"Four times\" was printed.",
        },
        {
          title: "Slope with or without e",
          body: "\\(V_0\\) on the axis gives \\(\\dfrac he\\). If the axis shows the kinetic energy, the slope is \\(h\\).",
        },
        {
          title: "Flat after the threshold",
          body: "Current against frequency is zero up to \\(\\nu_0\\) and then constant, for the same number of photons. It does not climb.",
        },
        {
          title: "Stopping potential is negative",
          body: "The curve starts at \\(-V_0\\), to the left of zero. At anode potential zero there is already a current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpdn-einstein",
      name: "Einstein's equation",
      intuition:
        "An electron must pay an exit fee to leave the metal. What remains of the photon's energy is its speed. Electrons from deeper inside pay more, so they come out slower.",
      definition:
        "- \\(K_{max}=h\\nu-\\phi\\), \\(\\phi=h\\nu_0=\\dfrac{hc}{\\lambda_0}\\).\n" +
        "- \\(\\phi\\) is the smallest energy to leave the surface.\n" +
        "- Energies of the electrons: from 0 to \\(K_{max}\\).\n" +
        "- \\(E(\\text{eV})=\\dfrac{1240}{\\lambda(\\text{nm})}\\).\n" +
        "- Emission only if \\(\\lambda\\le\\lambda_0\\).\n" +
        "- \\(eV_0=K_{max}\\).",
      visualizationSlug: "cet-photoelectric-threshold",
      formula: {
        label: "Einstein's equation",
        latex: "K_{max}=\\dfrac{hc}{\\lambda}-\\phi",
      },
      authoredExample: {
        prompt: "Light of 310 nm falls on a metal with \\(\\phi=2.5\\) eV. Find the stopping potential and the threshold wavelength.",
        steps: [
          "\\(\\dfrac{1240}{310}=4\\) eV.",
          "\\(\\lambda_0=\\dfrac{1240}{2.5}\\).",
        ],
        answer: "1.5 V and 496 nm",
      },
      selfCheckExample: {
        prompt: "A photon has 2 times the energy of the work function \\(\\phi\\). Find \\(K_{max}\\).",
        steps: [
          "\\(2\\phi-\\phi\\).",
        ],
        answer: "\\(\\phi\\)",
      },
      practiceSet: [
        { prompt: "Photon of 620 nm in eV?", answer: "2 eV" },
        { prompt: "φ = 3.1 eV: threshold wavelength?", answer: "400 nm" },
        { prompt: "K at the threshold frequency?", answer: "Zero" },
        { prompt: "Is φ the same for all metals?", answer: "No" },
      ],
      pyqExampleId: "33794762-df68-4e37-825d-9ed97289e211",
      traps: [
        {
          title: "A range, not one value",
          body: "\\(\\dfrac{2E}3\\) is only the greatest kinetic energy. The question says \"energies\", so the answer is \\(0\\le K\\le\\dfrac{2E}3\\).",
        },
        {
          title: "Longer is weaker",
          body: "Emission fails for the longest wavelength, 700 nm. \\(\\dfrac0{2.4}\\approx517\\) nm is the limit.",
        },
        {
          title: "More energy, shorter wave",
          body: "\\(K\\) rises by 0.52 eV, so the photon needs \\(2.48+0.52=3.0\\) eV. That is about 413 nm. All larger wavelengths can be crossed out at once.",
        },
      ],
    },
  ],
};
