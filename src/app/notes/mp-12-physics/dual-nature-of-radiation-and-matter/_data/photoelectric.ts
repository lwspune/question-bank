import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_DN_PHOTOELECTRIC_NOTE: SubtopicNote = {
  subtopicName: "Photoelectric Effect and its Experimental Study",
  title: "Photoelectric Effect: the Observations and Why Waves Fail",
  oneLineDefinition:
    "Below a threshold frequency ν₀ no electron is emitted however bright the light; above it emission is instant, the photocurrent grows with intensity, and the maximum kinetic energy (eV₀) grows with frequency alone, which the wave picture of light cannot explain.",
  whyItMatters:
    "4 questions: one from 2023, one from 2024 and two from 2025. 2024 set a 3-mark written answer: three experimental observations of the photoelectric effect. The objective parts asked the meaning of threshold frequency in one sentence (2023), as an MCQ, which phenomenon does not show the wave nature of light (2025), and who discovered the effect (2025: Hertz, in 1887).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppdn-observations",
      name: "Threshold frequency and the experimental observations",
      intuition:
        "Think of each electron as a prisoner behind a wall of height φ₀. Brighter light sends more knocks, so more prisoners get out each second. A higher frequency makes each knock harder, so the ones who get out run faster. Below a certain frequency no knock is hard enough, and no amount of brightness helps.",
      definition:
        "- **Discovered** by Heinrich Hertz in 1887 and **explained** by Einstein in 1905.\n" +
        "- **Threshold frequency ν₀:** the minimum frequency of the incident light below which no photoelectric emission takes place, however intense the light. It is different for different metals.\n" +
        "- **Stopping potential V₀:** the negative potential on the collector that just stops the fastest photoelectrons, so the photocurrent becomes zero: \\(eV_0 = K_{max}\\).\n" +
        "- **The observations** (learn them in this order):\n" +
        "- (1) For a given metal and frequency (above ν₀), the photocurrent is directly proportional to the intensity of the light.\n" +
        "- (2) The saturation current grows with intensity, but the stopping potential does not depend on intensity.\n" +
        "- (3) Below ν₀ there is no emission. Above ν₀ the stopping potential, and so the maximum kinetic energy, increases linearly with frequency and does not depend on intensity.\n" +
        "- (4) Emission is instantaneous, with no apparent time lag (about \\(10^{-9}\\) s or less), even in very dim light.\n" +
        "- Metals such as zinc, cadmium and magnesium respond only to ultraviolet light; alkali metals such as sodium, potassium and caesium respond even to visible light.",
      formula: {
        label: "Stopping potential and maximum kinetic energy",
        latex: "eV_0 = K_{max} = \\frac{1}{2}mv_{max}^2",
        symbols: [
          { symbol: "\\(V_0\\)", meaning: "stopping potential, in volt" },
          { symbol: "\\(K_{max}\\)", meaning: "maximum kinetic energy of the photoelectrons" },
          { symbol: "\\(e\\)", meaning: "charge of an electron" },
        ],
      },
      authoredExample: {
        prompt: "The photocurrent from a metal becomes zero when the collector is at \\(-0.8\\) V. Find the maximum kinetic energy of the photoelectrons in eV and in joule.",
        steps: [
          "Given: stopping potential \\(V_0 = 0.8\\) V, \\(e = 1.6 \\times 10^{-19}\\) C.",
          "Formula: \\(K_{max} = eV_0\\).",
          "Substitution: \\(K_{max} = 0.8\\) eV \\(= 0.8 \\times 1.6 \\times 10^{-19}\\) J.",
          "Answer: \\(K_{max} = 0.8\\) eV \\(= 1.28 \\times 10^{-19}\\) J.",
        ],
        answer: "0.8 eV = 1.28 × 10⁻¹⁹ J",
      },
      selfCheckExample: {
        prompt: "Two beams of the same frequency (above the threshold) fall on the same metal. The second beam is three times as intense. Compare the saturation currents and the stopping potentials.",
        steps: [
          "Saturation current is proportional to intensity, so the second is 3 times the first.",
          "Stopping potential does not depend on intensity, so both are equal.",
        ],
        answer: "Saturation current 3 times; stopping potential the same",
      },
      practiceSet: [
        { prompt: "Light of frequency below the threshold frequency of a metal is made very intense. Are photoelectrons emitted?", answer: "No. Below ν₀ there is no emission, however intense the light." },
        { prompt: "On what does the stopping potential depend?", answer: "On the frequency of the light and the nature of the metal, not on intensity" },
        { prompt: "Is there a time lag between light falling on a metal and the emission of photoelectrons?", answer: "No. Emission is instantaneous (10⁻⁹ s or less)." },
      ],
      pyqExampleId: "8d6797ea-eb43-4dbc-971e-d8172d22a01d",
      traps: [
        {
          title: "Brighter light gives faster electrons",
          body: "Intensity changes how MANY electrons come out each second (the current). The maximum kinetic energy depends only on the frequency.",
        },
        {
          title: "Threshold frequency defined without its condition",
          body: "Write \"below which no emission takes place, however intense the light\". The words about intensity are what make the definition complete.",
        },
        {
          title: "Three observations that are really one",
          body: "\"Current rises with intensity\" and \"saturation current rises with intensity\" count as one point. Give three different facts: intensity and current, frequency and threshold with K_max, and no time lag.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppdn-wave-picture",
      name: "What the wave picture explains, and where it fails",
      intuition:
        "Waves explain interference, diffraction and polarisation beautifully. But a wave spreads its energy smoothly over the whole wavefront, so every electron would sip energy slowly. That picture breaks down at each observation of the photoelectric effect.",
      definition:
        "- In the wave picture, light is an electromagnetic wave with its energy spread continuously in space.\n" +
        "- Greater intensity means larger field amplitudes, so the wave picture expects more energy per electron and faster electrons.\n" +
        "- So the photoelectric effect is the one phenomenon here that does **not** reveal the wave nature of light. It needs the particle (photon) picture.",
      table: {
        columns: ["Point", "What the wave picture expects", "What is actually seen"],
        rows: [
          {
            cells: ["Interference, diffraction, polarisation", "Explained naturally by waves", "Agrees: these show the wave nature of light"],
          },
          {
            cells: ["Maximum kinetic energy", "Should rise with intensity", "Depends on frequency only, not on intensity"],
          },
          {
            cells: ["Threshold frequency", "Any frequency should work if the light is intense enough", "No emission below ν₀, however intense"],
          },
          {
            cells: ["Time lag", "Hours or more for one electron to gather enough energy", "Emission is instantaneous"],
          },
        ],
        caption: "Every failure comes from one idea: energy absorbed continuously over the whole wavefront.",
      },
      selfCheckExample: {
        prompt: "According to the wave picture, what should happen to the maximum kinetic energy of photoelectrons when the light is made brighter? What is actually observed?",
        steps: [
          "Wave picture: brighter light means larger field amplitudes, so the maximum kinetic energy should increase.",
          "Observed: the maximum kinetic energy does not change with intensity.",
        ],
        answer: "Wave picture: it should rise. Observed: it stays the same.",
      },
      practiceSet: [
        { prompt: "Name three phenomena explained by the wave nature of light.", answer: "Interference, diffraction and polarisation" },
        { prompt: "How long does the wave picture expect an electron to take to gather enough energy to escape?", answer: "Hours or more" },
      ],
      pyqExampleId: "4deb01c1-7ba8-4819-b227-824b1845eb44",
      traps: [
        {
          title: "Polarisation as proof of particles",
          body: "Interference, diffraction and polarisation all show the WAVE nature. The photoelectric effect shows the particle nature.",
        },
      ],
    },
  ],
};
