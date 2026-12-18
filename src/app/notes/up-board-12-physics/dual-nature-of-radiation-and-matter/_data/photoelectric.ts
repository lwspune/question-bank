import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_DN_PHOTOELECTRIC_NOTE: SubtopicNote = {
  subtopicName: "Photoelectric Effect and its Experimental Study",
  title: "The Photoelectric Effect: Experiment and Graphs",
  oneLineDefinition:
    "Light above a threshold frequency ejects electrons from a metal; the current grows with intensity, while the stopping potential grows only with frequency.",
  whyItMatters:
    "9 questions, from every year from 2023 to 2026. The terms are asked as short answers: what the photoelectric effect is (2023), who discovered it (2024), threshold wavelength (2023, 2024 and 2025) and stopping potential (2025). What the saturation current and stopping potential depend on came in 2024 and 2026, and a source moved from r to 3r in 2023. A graph of maximum kinetic energy against frequency, read for threshold frequency, work function and Planck's constant, was asked in 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppdn-pe-terms",
      name: "The photoelectric effect and its terms",
      intuition:
        "Shine light on a clean zinc plate and it loses electrons, but only if the light is of high enough frequency; red light, however bright, does nothing. Each of the terms below names one measurable part of that experiment.",
      definition:
        "The **photoelectric effect** is the emission of electrons from a metal surface when light of suitable frequency falls on it; the electrons are called **photoelectrons**. It was discovered by **Heinrich Hertz** (1887) and studied by Hallwachs and Lenard; Einstein explained it in 1905. The terms are listed below.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Photoelectric effect", "Emission of electrons from a metal by light of suitable frequency"], pyqExampleId: "c0f5ea46-da4a-414f-918f-5b760827a145" },
          { cells: ["Threshold frequency ν₀", "Least frequency that can emit electrons; hν₀ = φ₀"] },
          { cells: ["Threshold wavelength λ₀", "Longest wavelength that can emit electrons; λ₀ = hc/φ₀"], pyqExampleId: "96590dca-f0a2-455f-843b-f9bc49003684" },
          { cells: ["Stopping (cut-off) potential V₀", "Negative anode potential that just stops the fastest electrons; eV₀ = Kₘₐₓ"], pyqExampleId: "f04065e1-fd25-4067-aad0-0ad21b1421b5" },
          { cells: ["Saturation current", "Largest current, when every emitted electron reaches the anode"] },
          { cells: ["Emission time", "Practically instantaneous, about 10⁻⁹ s, however weak the light"] },
        ],
      },
      practiceSet: [
        { prompt: "Who discovered the photoelectric effect?", answer: "Heinrich Hertz" },
        { prompt: "Define stopping potential.", answer: "The negative potential of the anode at which the photoelectric current just becomes zero" },
      ],
      pyqExampleId: "f04065e1-fd25-4067-aad0-0ad21b1421b5",
      traps: [
        {
          title: "Threshold wavelength is the shortest",
          body: "Shorter wavelengths have MORE energy, so λ₀ is the LONGEST wavelength that works. Any wavelength below λ₀ emits electrons.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppdn-pe-factors",
      name: "What the current and the stopping potential depend on",
      intuition:
        "Brighter light means more photons, and each photon frees at most one electron, so brightness controls how many electrons flow. The energy of each electron is set by one photon, so only the colour, the frequency, controls how fast they leave.",
      definition:
        "Two quantities are measured in the experiment: the **photoelectric current** (how many electrons) and the **stopping potential** (how energetic the fastest ones are). They depend on different things, as the table shows. This difference is what the wave theory of light could not explain.",
      table: {
        columns: ["Change", "Saturation current", "Stopping potential"],
        rows: [
          { cells: ["Intensity increased", "Increases (∝ intensity)", "No change"], pyqExampleId: "6656097d-bab5-47b3-b911-087e39215bd0" },
          { cells: ["Frequency increased (above ν₀)", "No change", "Increases linearly"], pyqExampleId: "4e6a430f-a903-48ae-9949-28433942c41c" },
          { cells: ["Source moved farther away", "Falls (intensity ∝ 1/r²)", "No change"], pyqExampleId: "45ff16bf-a009-43d9-8c74-b7f867d6f05c" },
          { cells: ["Metal with larger work function", "No change if still emitting", "Decreases"] },
          { cells: ["Frequency below ν₀", "Zero, however intense", "No emission at all"] },
        ],
      },
      practiceSet: [
        { prompt: "A lamp is moved from 1 m to 2 m from a photocell. What happens to the current and the stopping potential?", answer: "The current falls to about a quarter; the stopping potential is unchanged" },
      ],
      pyqExampleId: "6656097d-bab5-47b3-b911-087e39215bd0",
      traps: [
        {
          title: "Brighter light, faster electrons",
          body: "Intensity changes the NUMBER of electrons, never their maximum speed. Only frequency changes the stopping potential.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppdn-pe-graph",
      name: "The Kₘₐₓ–frequency graph",
      intuition:
        "Einstein's equation Kₘₐₓ = hν − φ₀ has the form y = mx − c. Plotted against frequency it is a straight line whose slope is Planck's constant, the same for every metal; only where it crosses the axis changes from metal to metal.",
      definition:
        "- Graph of Kₘₐₓ against ν: straight line, **slope = h**.\n" +
        "- It meets the ν-axis at the **threshold frequency** ν₀.\n" +
        "- Produced back, it meets the Kₘₐₓ-axis at **−φ₀**.\n" +
        "- Lines for different metals are **parallel** (same slope h), shifted by their different ν₀.\n" +
        "- The same graph for V₀ against ν has slope h/e and intercept −φ₀/e.",
      formula: {
        label: "Reading the graph",
        latex: "K_{max} = h\\nu - \\phi_0, \\qquad \\text{slope} = h, \\qquad \\nu_0 = \\frac{\\phi_0}{h}",
      },
      authoredExample: {
        prompt: "A Kₘₐₓ–ν line cuts the ν-axis at 5 × 10¹⁴ Hz and has slope 6.6 × 10⁻³⁴ J s. Find the work function in eV.",
        steps: [
          "\\(\\phi_0 = h\\nu_0 = 6.6 \\times 10^{-34} \\times 5 \\times 10^{14} = 3.3 \\times 10^{-19}\\) J.",
          "In eV: \\(\\dfrac{3.3 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 2.06\\) eV.",
        ],
        answer: "About 2.06 eV",
      },
      selfCheckExample: {
        prompt: "Kₘₐₓ–ν lines are drawn for two metals. How do their slopes compare?",
        steps: ["The slope of each is h."],
        answer: "Equal: the lines are parallel",
      },
      practiceSet: [
        { prompt: "What does the intercept on the Kₘₐₓ-axis of the graph give?", answer: "Minus the work function, −φ₀" },
      ],
      pyqExampleId: "f4fa5c41-5376-4cb7-868b-4d67e59236d7",
      traps: [
        {
          title: "Line through the origin",
          body: "The line does not pass through the origin; it starts at ν₀. Below ν₀ there is no emission at all.",
        },
      ],
    },
  ],
};
