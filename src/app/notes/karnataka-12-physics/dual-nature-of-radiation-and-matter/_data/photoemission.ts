import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_DN_PHOTOEMISSION_NOTE: SubtopicNote = {
  subtopicName: "Photoelectric Effect and its Experimental Study",
  title: "Photoelectric Effect: What the Experiment Shows",
  oneLineDefinition:
    "When light above a threshold frequency falls on a metal, electrons come out at once; the photocurrent follows the intensity, while the stopping potential (and so the maximum kinetic energy) follows the frequency alone, and the wave theory of light cannot explain these facts.",
  whyItMatters:
    "2 questions, one from 2025 and one from 2026. The 2026 Exam 1 paper set a 3-mark written answer: write the experimental observations of the photoelectric effect. The 2025 paper asked in Part A, as a fill in the blank, what kind of effect it is: instantaneous.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapdn-four-observations",
      name: "The four observations and the stopping potential",
      intuition:
        "Picture a crowd of electrons held inside the metal. The number of light hits each second decides how many escape, so it sets the current. How hard each hit is decides how fast the escapers run, so it sets the stopping potential. A hit that is too soft frees nobody, and no number of soft hits adds up to one hard one.",
      definition:
        "- **Photoelectric effect:** the emission of electrons from a metal surface when light of high enough frequency falls on it. Hertz found it in 1887; Hallwachs and Lenard studied it in detail.\n" +
        "- **Stopping potential V₀:** the smallest negative potential on the collector plate that makes the photocurrent zero. It stops even the fastest electrons, so \\(eV_0 = K_{max}\\).\n" +
        "- **Threshold frequency ν₀:** the minimum frequency of the incident light below which no electrons are emitted, however intense the light. Each metal has its own ν₀.\n" +
        "- **The observations, one fact each:**\n" +
        "- (i) For a given metal and frequency above ν₀, the photocurrent is directly proportional to the intensity of the light.\n" +
        "- (ii) The saturation current is proportional to the intensity, but the stopping potential does not depend on the intensity.\n" +
        "- (iii) Below ν₀ there is no emission at all. Above ν₀ the stopping potential, and so the maximum kinetic energy, increases linearly with frequency and does not depend on intensity.\n" +
        "- (iv) Emission is instantaneous: no apparent time lag (about \\(10^{-9}\\) s or less), even in very dim light.\n" +
        "- Zinc, cadmium and magnesium respond only to ultraviolet light; alkali metals such as lithium, sodium, potassium, caesium and rubidium respond even to visible light.",
      formula: {
        label: "Stopping potential and maximum kinetic energy",
        latex: "eV_0 = K_{max} = \\frac{1}{2}m v_{max}^2",
        symbols: [
          { symbol: "\\(V_0\\)", meaning: "stopping potential, in volt" },
          { symbol: "\\(e\\)", meaning: "charge of an electron, 1.6 × 10⁻¹⁹ C" },
          { symbol: "\\(m\\)", meaning: "mass of an electron, 9.11 × 10⁻³¹ kg" },
          { symbol: "\\(v_{max}\\)", meaning: "speed of the fastest photoelectrons" },
        ],
      },
      authoredExample: {
        prompt:
          "In a photoelectric experiment the current falls to zero when the collector is at \\(-1.15\\) V. Find the maximum kinetic energy of the photoelectrons in joule and the speed of the fastest of them. (\\(e = 1.6 \\times 10^{-19}\\) C, \\(m = 9.11 \\times 10^{-31}\\) kg)",
        steps: [
          "Given: \\(V_0 = 1.15\\) V, \\(e = 1.6 \\times 10^{-19}\\) C, \\(m = 9.11 \\times 10^{-31}\\) kg.",
          "Formula: \\(K_{max} = eV_0\\) and \\(K_{max} = \\frac{1}{2}m v_{max}^2\\).",
          "Substitution: \\(K_{max} = 1.6 \\times 10^{-19} \\times 1.15 = 1.84 \\times 10^{-19}\\) J.",
          "\\(v_{max} = \\sqrt{\\dfrac{2K_{max}}{m}} = \\sqrt{\\dfrac{2 \\times 1.84 \\times 10^{-19}}{9.11 \\times 10^{-31}}} \\approx 6.4 \\times 10^{5}\\) m/s.",
          "Answer: \\(K_{max} = 1.84 \\times 10^{-19}\\) J (1.15 eV), \\(v_{max} \\approx 6.4 \\times 10^{5}\\) m/s.",
        ],
        answer: "K_max = 1.84 × 10⁻¹⁹ J (1.15 eV); v_max ≈ 6.4 × 10⁵ m/s",
      },
      selfCheckExample: {
        prompt:
          "Light of one frequency above the threshold gives a stopping potential of 0.9 V on a metal. The light is made four times dimmer and the frequency is not changed. What is the new stopping potential, and what happens to the saturation current?",
        steps: [
          "The stopping potential depends on frequency, not intensity, so it stays 0.9 V.",
          "The saturation current is proportional to intensity, so it becomes one fourth.",
        ],
        answer: "Stopping potential still 0.9 V; saturation current one fourth",
      },
      practiceSet: [
        {
          prompt: "Very bright light of frequency just below the threshold frequency falls on a metal. Is any photocurrent produced?",
          answer: "No. Below ν₀ no electron is emitted, however intense the light.",
        },
        {
          prompt: "Name two metals that give photoelectrons with visible light, and one that needs ultraviolet light.",
          answer: "Visible: any two of lithium, sodium, potassium, caesium, rubidium. Ultraviolet: zinc, cadmium or magnesium.",
        },
        {
          prompt: "The frequency of the incident light on a metal is raised (it stays above the threshold). What happens to the stopping potential?",
          answer: "It increases, linearly with the frequency.",
        },
      ],
      pyqExampleId: "a63152df-7cb6-45f6-be16-38947e8cba14",
      traps: [
        {
          title: "Brighter light, faster electrons",
          body: "Making the light brighter only sends out MORE electrons each second (more current). The speed of the fastest electron is set by the frequency.",
        },
        {
          title: "Threshold frequency without its condition",
          body: "Write the whole definition: the minimum frequency below which no emission takes place, however intense the light is. Leaving out the part about intensity loses the mark.",
        },
        {
          title: "One fact written twice",
          body: "\"Current grows with intensity\" and \"saturation current grows with intensity\" are one point. In a 3-mark answer give three different facts: intensity and current, threshold and frequency with K_max, and no time lag.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapdn-wave-theory-fails",
      name: "Where the wave theory of light fails",
      intuition:
        "A wave spreads its energy evenly over the whole wavefront, like rain on a field. Each electron catches only a few drops, so it should take a long time to collect enough energy. The experiment shows the opposite: one electron leaves at once.",
      definition:
        "- In the wave picture, light is an electromagnetic wave and its energy is spread continuously over the wavefront.\n" +
        "- So the wave picture expects a brighter beam to give faster electrons, expects any frequency to work if the light is bright enough, and expects a delay while an electron collects energy.\n" +
        "- All three expectations are wrong. Light passes on its energy in packets, so the wave picture cannot explain the photoelectric effect.",
      table: {
        columns: ["Point", "Wave theory expects", "Experiment shows"],
        rows: [
          {
            cells: ["Maximum kinetic energy", "Rises with intensity", "Depends only on frequency"],
          },
          {
            cells: ["Threshold frequency", "None: bright light of any frequency should free electrons", "No emission below ν₀, however intense the light"],
          },
          {
            cells: ["Time of emission", "A delay of hours for one electron to collect enough energy", "Instantaneous, about 10⁻⁹ s or less"],
            pyqExampleId: "20ba6e8c-e934-4587-9479-9e150cb6dc1a",
            noteAmber: "Board 2025 asked this as a blank: the photoelectric effect is an instantaneous effect.",
          },
        ],
        caption: "Interference, diffraction and polarisation still show the wave nature of light; the photoelectric effect needs the particle picture.",
      },
      selfCheckExample: {
        prompt: "A very dim beam of ultraviolet light falls on a zinc plate. Does the wave theory expect emission to start at once? What is actually seen?",
        steps: [
          "Wave theory: the energy is spread thin, so electrons should start coming out only after a long delay.",
          "Experiment: emission begins at once, with no apparent time lag.",
        ],
        answer: "Wave theory expects a delay; emission is actually instantaneous.",
      },
      practiceSet: [
        { prompt: "Fill in the blank: the photoelectric emission has a time lag of about ______ or less.", answer: "10⁻⁹ s" },
        { prompt: "Which nature of light does the photoelectric effect show?", answer: "The particle (photon) nature" },
      ],
      pyqExampleId: "20ba6e8c-e934-4587-9479-9e150cb6dc1a",
      traps: [
        {
          title: "Picking \"transverse\" for the blank",
          body: "Transverse describes light waves (polarisation shows it). The photoelectric effect is described as INSTANTANEOUS: no time lag.",
        },
        {
          title: "Dim light means late electrons",
          body: "Dim light above ν₀ gives fewer electrons, but they still come out at once. Dimness never causes a delay.",
        },
      ],
    },
  ],
};
