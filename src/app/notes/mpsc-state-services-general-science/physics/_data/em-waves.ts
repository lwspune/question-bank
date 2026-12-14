import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_EM_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Waves",
  title: "Electromagnetic Waves",
  oneLineDefinition:
    "Which rays belong to the electromagnetic family, their common speed, what glass stops, X-rays and crystals, the peak of thermal radiation, the Raman effect and worldwide TV.",
  whyItMatters:
    "Eight questions in the bank, six of them on which waves belong to the spectrum and what each one does. Learn the table of uses.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphem-spectrum",
      name: "The electromagnetic spectrum",
      intuition:
        "Radio, infrared, visible light, ultraviolet, X-rays and gamma rays are one family of waves that differ only in wavelength.",
      definition:
        "- All electromagnetic waves travel at the **speed of light**, \\(3 \\times 10^8\\) m/s, in a vacuum.\n" +
        "- TV waves, ultraviolet rays, X-rays and sunlight are **all** electromagnetic.\n" +
        "- Ordinary **glass** stops ultraviolet; quartz, fluorite and rock salt let it through.\n" +
        "- **X-rays** reveal crystal structure, because their wavelength is close to the spacing of atoms.\n" +
        "- **Wien's law**: \\(\\lambda_m = \\frac{2.9 \\times 10^{-3}}{T}\\). At room temperature the peak is in the **infrared**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Velocity of radio waves", "Same as that of light"], pyqExampleId: "af432a98-c25d-47fc-8d0d-0971351a592a" },
          { cells: ["TV waves, UV, X-rays, sunlight: which are electromagnetic?", "All four"], pyqExampleId: "7215e64e-8da6-49d3-b653-bce0730f53f9" },
          { cells: ["UV cannot pass through", "Glass"], pyqExampleId: "de2ec9c0-f90a-497d-94d8-ba4cd60ab27f" },
          { cells: ["Statements on UV for tumours and IR for compounds", "Neither a nor b"], pyqExampleId: "bf382984-3b41-49a8-be9b-3c62f22a01e1" },
          { cells: ["Wavelength used to study crystal structure", "X-rays"], pyqExampleId: "5292ed23-9562-4dbd-bb0a-88cf72b77c2e" },
          { cells: ["Peak thermal radiation at 300 K", "About 9550 nm"], pyqExampleId: "485767d4-c38e-48f2-af79-2bb39d151990" },
        ],
      },
      pyqExampleId: "7215e64e-8da6-49d3-b653-bce0730f53f9",
      selfCheckExample: {
        prompt: "Are microwaves electromagnetic waves?",
        steps: ["They need no medium and travel at the speed of light.", "They lie between radio waves and infrared in the spectrum."],
        answer: "Yes.",
      },
      practiceSet: [
        { prompt: "Which material stops ultraviolet rays: glass or quartz?", answer: "Glass" },
        { prompt: "Which rays are used to study crystals?", answer: "X-rays" },
      ],
      traps: [
        {
          title: "Radio waves are not faster than light",
          body: "Every electromagnetic wave has the **same speed** in a vacuum. Radio waves are not faster, slower or double.",
        },
        {
          title: "Glass, not quartz",
          body: "Ordinary **glass** absorbs ultraviolet. Quartz is used for UV lamps precisely because it lets UV pass.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphem-uses",
      name: "The Raman effect and TV signals",
      intuition:
        "Raman found light that came back from molecules with a changed colour; TV reaches the world by bouncing off satellites.",
      definition:
        "- **Raman effect**: **inelastic** scattering of light by **molecules**; the scattered photon gains or loses energy.\n" +
        "- TV signals go in straight lines and do not bend round the Earth, so they reach the whole world through **geostationary satellites**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Raman effect is due to", "Inelastic collision of a photon with a molecule"], pyqExampleId: "0712577c-6a2c-4554-bce1-1931ce4f7a7d" },
          { cells: ["TV sent all over the world with", "Geostationary satellites only"], pyqExampleId: "d15541c4-85b8-4900-9da7-1cff36bb929d" },
        ],
      },
      pyqExampleId: "0712577c-6a2c-4554-bce1-1931ce4f7a7d",
      selfCheckExample: {
        prompt: "In ordinary Rayleigh scattering, does the scattered light change its wavelength?",
        steps: ["Rayleigh scattering is elastic: the photon keeps its energy.", "Only Raman scattering shifts the wavelength."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Is the Raman effect elastic or inelastic scattering?", answer: "Inelastic" }],
      traps: [
        {
          title: "Molecules, not electrons",
          body: "The options pair photons with **electrons** or **molecules**. Raman scattering is by **molecules**, and it is **inelastic**.",
        },
        {
          title: "Ground waves do not go far",
          body: "Ground and space wave propagation reach only nearby places. For the whole world only **satellites** work.",
        },
      ],
    },
  ],
};
