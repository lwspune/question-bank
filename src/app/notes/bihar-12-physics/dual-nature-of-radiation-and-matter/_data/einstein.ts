import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_DN_EINSTEIN_NOTE: SubtopicNote = {
  subtopicName: "Einstein's Photoelectric Equation and the Photon",
  title: "The Photon and Einstein's Photoelectric Equation",
  oneLineDefinition:
    "Light comes in photons of energy E = hν = hc/λ, momentum p = h/λ and no charge; a photon gives all its energy to one electron, so K_max = hν − φ₀ (Einstein's equation), which explains every law of the photoelectric effect.",
  whyItMatters:
    "7 questions, the biggest page of this chapter: one from 2022, four from 2025 and two from 2026. 2025 set a long answer on the photoelectric effect, its laws and Einstein's explanation. The MCQs ask a photon's energy (2022), its mass (2025), the energy at a given wavelength (2025), which particle has no charge (2025), its momentum (2026), and a work function found from a doubled frequency (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpdn-photon",
      name: "Energy, momentum and mass of a photon",
      intuition:
        "Light delivers energy in packets, not a smooth stream. Each packet's size depends only on the colour: violet packets are bigger than red ones.",
      definition:
        "- **Energy:** \\(E = h\\nu = \\dfrac{hc}{\\lambda}\\), with \\(h = 6.63 \\times 10^{-34}\\) J s. Handy form: \\(E(\\text{eV}) \\approx \\dfrac{1240}{\\lambda(\\text{nm})}\\).\n" +
        "- **Momentum:** \\(p = \\dfrac{E}{c} = \\dfrac{h}{\\lambda}\\).\n" +
        "- **Dynamic (kinetic) mass:** \\(m = \\dfrac{E}{c^2} = \\dfrac{h\\nu}{c^2}\\); rest mass zero.\n" +
        "- A photon has **no charge**, travels at c in vacuum, and is not deflected by fields.",
      formula: { label: "Photon energy and momentum", latex: "E = h\\nu = \\frac{hc}{\\lambda}, \\qquad p = \\frac{h}{\\lambda}" },
      authoredExample: {
        prompt: "Find the energy (in eV) and momentum of a photon of wavelength 620 nm.",
        steps: [
          "\\(E = \\dfrac{1240}{620} = 2\\) eV.",
          "\\(p = \\dfrac{h}{\\lambda} = \\dfrac{6.63 \\times 10^{-34}}{620 \\times 10^{-9}} \\approx 1.07 \\times 10^{-27}\\) kg m/s.",
        ],
        answer: "2 eV; about 1.07 × 10⁻²⁷ kg m/s",
      },
      selfCheckExample: {
        prompt: "The wavelength of a photon is halved. What happens to its energy?",
        steps: ["\\(E \\propto 1/\\lambda\\), so it doubles."],
        answer: "It doubles",
      },
      practiceSet: [
        { prompt: "What is the rest mass of a photon?", answer: "Zero" },
        { prompt: "Write the momentum of a photon in terms of its wavelength.", answer: "p = h/λ" },
        { prompt: "Which is chargeless: alpha particle, proton or photon?", answer: "Photon" },
      ],
      pyqExampleId: "6c877665-c4be-436c-8562-c60d832aa8e1",
      traps: [
        {
          title: "Mass hν/c",
          body: "hν/c is the photon's MOMENTUM. Its dynamic mass is hν/c².",
        },
        {
          title: "Momentum λ/h",
          body: "p = h/λ: a shorter wavelength means MORE momentum.",
        },
        {
          title: "nm left in nanometres",
          body: "In E = hc/λ put λ in metre (1 nm = 10⁻⁹ m), or use the 1240/λ(nm) shortcut for eV.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpdn-einstein-eq",
      name: "Einstein's photoelectric equation",
      intuition:
        "Each photon hands its whole energy to one electron. Part pays the exit fee (the work function); the rest is the electron's kinetic energy. That one sentence explains why intensity changes only the number and frequency changes the speed.",
      definition:
        "- **Equation:** \\(K_{max} = \\dfrac{1}{2}mv_{max}^2 = h\\nu - \\phi_0 = h(\\nu - \\nu_0)\\).\n" +
        "- **Laws it explains** (board long answer): (1) a threshold frequency, since \\(h\\nu \\ge \\phi_0\\) is needed; (2) current \\(\\propto\\) intensity, as more photons free more electrons; (3) \\(K_{max}\\) linear in ν, independent of intensity; (4) no time lag, since one photon acts on one electron at once.\n" +
        "- Graph of \\(V_0\\) against ν: a straight line of slope \\(h/e\\), cutting the ν axis at \\(\\nu_0\\).",
      formula: { label: "Einstein's photoelectric equation", latex: "K_{max} = h\\nu - \\phi_0 = h(\\nu - \\nu_0)" },
      authoredExample: {
        prompt: "Light of photon energy 4 eV falls on a metal of work function 2.5 eV. Find the maximum kinetic energy and the stopping potential.",
        steps: [
          "\\(K_{max} = 4 - 2.5 = 1.5\\) eV.",
          "\\(V_0 = K_{max}/e = 1.5\\) V.",
        ],
        answer: "1.5 eV; 1.5 V",
      },
      selfCheckExample: {
        prompt: "A metal has threshold frequency \\(5 \\times 10^{14}\\) Hz. Find its work function in eV (h = 6.6 × 10⁻³⁴ J s).",
        steps: ["\\(\\phi_0 = h\\nu_0 = 6.6 \\times 10^{-34} \\times 5 \\times 10^{14} = 3.3 \\times 10^{-19}\\) J ≈ 2.06 eV."],
        answer: "About 2.06 eV",
      },
      practiceSet: [
        { prompt: "What is the slope of the graph of stopping potential against frequency?", answer: "h/e" },
        { prompt: "Write the relation between work function and threshold frequency.", answer: "φ₀ = hν₀" },
      ],
      pyqExampleId: "04c4641a-6e20-43f4-94f7-e8f3afd42c01",
      traps: [
        {
          title: "Adding the work function",
          body: "The work function is SPENT getting out: K_max = hν − φ₀.",
        },
        {
          title: "Doubling ν doubles K_max",
          body: "Only the part above φ₀ grows. Doubling ν more than doubles K_max, since φ₀ stays the same.",
        },
      ],
    },
  ],
};
