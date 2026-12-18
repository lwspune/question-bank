import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_DN_EINSTEIN_NOTE: SubtopicNote = {
  subtopicName: "Einstein's Photoelectric Equation and the Photon",
  title: "Photons and Einstein's Photoelectric Equation",
  oneLineDefinition:
    "Light comes in photons of energy hν and momentum h/λ; one photon gives its whole energy to one electron, so Kₘₐₓ = hν − φ₀ = eV₀.",
  whyItMatters:
    "32 questions, from every year from 2023 to 2026, ten of them in 2025. Fourteen are numericals with Kₘₐₓ = hν − φ₀: stopping potential, maximum kinetic energy or maximum speed, six in 2023, one in 2024, four in 2025 and three in 2026. The equation itself, with the laws it explains, was stated or derived three times in 2025; its other uses are energy conservation (2024), two photon energies on one metal (2024), frequency made n times (2025) and frequency doubled (2026). Photon facts (momentum, dynamic mass, E = pc, the dimensions of h, energy from wavelength) fill seven more, from every year, and threshold sums three (2024, 2025, 2026). A stopping potential–frequency graph was read for h/e and the work function in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppdn-photon",
      name: "The photon: energy, momentum and mass",
      intuition:
        "Einstein's picture is that light travels in packets. Each packet carries a fixed energy set by its frequency, moves at c, and has momentum even though it has no rest mass. A bright beam is simply more packets, not bigger ones.",
      definition:
        "- **Energy:** \\(E = h\\nu = \\dfrac{hc}{\\lambda}\\). Handy form: \\(E(\\text{eV}) = \\dfrac{12400}{\\lambda(\\text{Å})}\\).\n" +
        "- **Momentum:** \\(p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}\\), so \\(E = pc\\), true for a photon but not for an electron (for which \\(E = p^2/2m\\)).\n" +
        "- **Dynamic mass:** \\(m = \\dfrac{E}{c^2} = \\dfrac{h}{c\\lambda}\\); its rest mass is zero.\n" +
        "- Speed c in vacuum; no charge; not deflected by electric or magnetic fields.\n" +
        "- **Planck's constant** h = 6.63 × 10⁻³⁴ J s, with the dimensions of energy × time, that is force × distance × time.",
      formula: {
        label: "Photon",
        latex: "E = h\\nu = \\frac{hc}{\\lambda}, \\qquad p = \\frac{h}{\\lambda} = \\frac{E}{c}, \\qquad m = \\frac{E}{c^2}",
      },
      authoredExample: {
        prompt: "Find the energy (in eV) and the momentum of a photon of wavelength 620 nm.",
        steps: [
          "\\(E = \\dfrac{12400}{6200} = 2\\) eV.",
          "\\(p = \\dfrac{h}{\\lambda} = \\dfrac{6.63 \\times 10^{-34}}{6.2 \\times 10^{-7}} \\approx 1.07 \\times 10^{-27}\\) kg m/s.",
        ],
        answer: "2 eV; about 1.07 × 10⁻²⁷ kg m/s",
      },
      selfCheckExample: {
        prompt: "Is E = pc true for an electron?",
        steps: ["For a slow particle E = p²/2m, not pc."],
        answer: "No, only for a photon",
      },
      practiceSet: [
        { prompt: "Write the dynamic mass of a photon in terms of h, c and λ.", answer: "h/(cλ)" },
        { prompt: "A photon has energy 5 eV. Find its frequency.", answer: "About 1.2 × 10¹⁵ Hz" },
      ],
      pyqExampleId: "40311d7d-b6ab-4be6-923f-e92e58bf64a8",
      traps: [
        {
          title: "Rest mass of a photon",
          body: "A photon's mass E/c² is its DYNAMIC mass while moving; its rest mass is zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppdn-einstein-eq",
      name: "Einstein's equation and the laws it explains",
      intuition:
        "A photon hands all its energy to one electron. Part pays the work function to get out; whatever is left is kinetic energy. Write that as an energy balance and every law of the photoelectric effect follows from it.",
      definition:
        "- **Einstein's equation:** \\(h\\nu = \\phi_0 + K_{max}\\), or \\(K_{max} = \\tfrac{1}{2}mv_{max}^2 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = eV_0\\). It is the law of **conservation of energy**.\n" +
        "- **Laws explained:** no emission below ν₀ (hν < φ₀); Kₘₐₓ rises linearly with ν and does not depend on intensity; current ∝ intensity (more photons); emission is instantaneous (one photon, one electron).\n" +
        "- **Frequency made n times:** \\(K' = nh\\nu - \\phi_0 = nK + (n - 1)\\phi_0\\), more than n times. Doubling ν gives somewhat more than double the kinetic energy.\n" +
        "- Photoelectric effect shows the **particle nature** of light.",
      formula: {
        label: "Einstein's photoelectric equation",
        latex: "K_{max} = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = eV_0",
      },
      authoredExample: {
        prompt: "Photons of 3 eV and 5 eV fall on a metal of work function 2 eV. Find the ratio of the maximum speeds of the photoelectrons.",
        steps: [
          "\\(K_1 = 3 - 2 = 1\\) eV, \\(K_2 = 5 - 2 = 3\\) eV.",
          "\\(v \\propto \\sqrt{K}\\): \\(\\dfrac{v_1}{v_2} = \\sqrt{\\dfrac{1}{3}} \\approx 0.58\\).",
        ],
        answer: "1 : √3",
      },
      selfCheckExample: {
        prompt: "Which conservation law does Einstein's photoelectric equation express?",
        steps: ["Photon energy = energy to escape + kinetic energy."],
        answer: "Conservation of energy",
      },
      practiceSet: [
        { prompt: "The frequency of light is tripled. Does Kₘₐₓ become three times?", answer: "No, more than three times: 3K + 2φ₀" },
      ],
      pyqExampleId: "6e233f86-0691-4e34-ab77-afb6331a3e35",
      traps: [
        {
          title: "K doubles with ν",
          body: "K = hν − φ₀ is linear in ν but not proportional to it. Doubling ν gives 2K + φ₀, which is more than double.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppdn-pe-numericals",
      name: "Stopping potential, kinetic energy and speed",
      intuition:
        "Almost every sum is the same three lines: find the photon's energy in eV, subtract the work function, and read the answer as kinetic energy in eV, as stopping potential in volts, or convert it to a speed.",
      definition:
        "- **Photon energy:** \\(E = \\dfrac{12400}{\\lambda(\\text{Å})}\\) eV, or \\(h\\nu\\) in joules.\n" +
        "- **Kₘₐₓ in eV** = E − φ₀ (both in eV); **stopping potential** V₀ is the same number in volts.\n" +
        "- **Kₘₐₓ in joules** = (E − φ₀) × 1.6 × 10⁻¹⁹.\n" +
        "- **Maximum speed:** \\(v_{max} = \\sqrt{\\dfrac{2K_{max}}{m}}\\), m = 9.1 × 10⁻³¹ kg; momentum \\(p = mv_{max} = \\sqrt{2mK_{max}}\\).\n" +
        "- **Two wavelengths on one metal:** subtract the two equations; φ₀ cancels.",
      formula: {
        label: "The three-line sum",
        latex: "E = \\frac{hc}{\\lambda}, \\qquad eV_0 = K_{max} = E - \\phi_0, \\qquad v_{max} = \\sqrt{\\frac{2K_{max}}{m}}",
      },
      authoredExample: {
        prompt: "Light of wavelength 3100 Å falls on a metal of work function 2.5 eV. Find the stopping potential and the maximum speed of the photoelectrons.",
        steps: [
          "\\(E = \\dfrac{12400}{3100} = 4\\) eV, so \\(K_{max} = 4 - 2.5 = 1.5\\) eV and \\(V_0 = 1.5\\) V.",
          "\\(K = 1.5 \\times 1.6 \\times 10^{-19} = 2.4 \\times 10^{-19}\\) J.",
          "\\(v = \\sqrt{\\dfrac{2 \\times 2.4 \\times 10^{-19}}{9.1 \\times 10^{-31}}} \\approx 7.3 \\times 10^5\\) m/s.",
        ],
        answer: "1.5 V; about 7.3 × 10⁵ m/s",
      },
      selfCheckExample: {
        prompt: "Photons of 6 eV fall on a metal of work function 4.5 eV. What is the stopping potential?",
        steps: ["6 − 4.5 = 1.5 eV."],
        answer: "1.5 V",
      },
      practiceSet: [
        { prompt: "Find the maximum kinetic energy, in joules, when 5 eV photons fall on a metal of work function 3 eV.", answer: "3.2 × 10⁻¹⁹ J" },
        { prompt: "For a metal of work function 3 eV, which wavelength gives a stopping potential of 1 V?", answer: "3100 Å" },
      ],
      pyqExampleId: "af5602a3-6287-48ca-bf7d-587240441f94",
      traps: [
        {
          title: "Mixing eV and joules",
          body: "Subtract φ₀ only when both energies are in the same unit. Convert eV to joules (× 1.6 × 10⁻¹⁹) before using ½mv².",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppdn-threshold",
      name: "Threshold frequency and wavelength",
      intuition:
        "At the threshold the photon has just enough energy to free an electron and nothing left over. So the work function fixes a frequency floor and a wavelength ceiling, and a metal that holds its electrons twice as tightly needs light of twice the frequency.",
      definition:
        "- \\(\\nu_0 = \\dfrac{\\phi_0}{h}\\), \\(\\lambda_0 = \\dfrac{hc}{\\phi_0}\\), so \\(\\lambda_0 \\propto \\dfrac{1}{\\phi_0}\\).\n" +
        "- If the work function becomes n times, the threshold wavelength becomes λ₀/n.\n" +
        "- In wavelengths: \\(K_{max} = hc\\left(\\dfrac{1}{\\lambda} - \\dfrac{1}{\\lambda_0}\\right)\\).",
      formula: {
        label: "Threshold",
        latex: "h\\nu_0 = \\phi_0 = \\frac{hc}{\\lambda_0}, \\qquad K_{max} = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)",
      },
      authoredExample: {
        prompt: "A metal has work function 2.48 eV. Find its threshold wavelength and frequency.",
        steps: [
          "\\(\\lambda_0 = \\dfrac{12400}{2.48} = 5000\\) Å.",
          "\\(\\nu_0 = \\dfrac{c}{\\lambda_0} = \\dfrac{3 \\times 10^8}{5 \\times 10^{-7}} = 6 \\times 10^{14}\\) Hz.",
        ],
        answer: "5000 Å; 6 × 10¹⁴ Hz",
      },
      selfCheckExample: {
        prompt: "Metal B has three times the work function of metal A. Compare their threshold wavelengths.",
        steps: ["λ₀ ∝ 1/φ₀."],
        answer: "B's is one third of A's",
      },
      practiceSet: [
        { prompt: "Find the threshold frequency for a work function of 4.14 eV.", answer: "About 10¹⁵ Hz" },
      ],
      pyqExampleId: "5da5eb4a-521d-438f-9487-ea2e24cd8745",
      traps: [
        {
          title: "λ₀ proportional to φ₀",
          body: "A larger work function gives a SHORTER threshold wavelength: λ₀ = hc/φ₀.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppdn-einstein-graph",
      name: "The stopping potential–frequency graph",
      intuition:
        "Divide Einstein's equation by e and stopping potential is a straight line in frequency. Its slope h/e is the same for every metal, which is how Millikan measured Planck's constant.",
      definition:
        "- \\(V_0 = \\dfrac{h}{e}\\nu - \\dfrac{\\phi_0}{e}\\).\n" +
        "- **Slope = h/e**, the same for all metals; multiply by e to get h.\n" +
        "- Cuts the ν-axis at ν₀; produced back, cuts the V₀-axis at −φ₀/e.\n" +
        "- Work function φ₀ = hν₀ = e × (slope) × ν₀.",
      formula: {
        label: "V₀ against ν",
        latex: "V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}, \\qquad \\text{slope} = \\frac{h}{e}",
      },
      authoredExample: {
        prompt: "A V₀–ν line passes through (6 × 10¹⁴ Hz, 0) and (10 × 10¹⁴ Hz, 1.66 V). Find h/e and the work function in eV.",
        steps: [
          "\\(\\dfrac{h}{e} = \\dfrac{1.66}{4 \\times 10^{14}} = 4.15 \\times 10^{-15}\\) V s.",
          "\\(\\phi_0 = \\dfrac{h}{e}\\nu_0 = 4.15 \\times 10^{-15} \\times 6 \\times 10^{14} \\approx 2.49\\) eV.",
        ],
        answer: "4.15 × 10⁻¹⁵ V s; about 2.5 eV",
      },
      selfCheckExample: {
        prompt: "What does the slope of a V₀–ν graph give?",
        steps: ["V₀ = (h/e)ν − φ₀/e."],
        answer: "h/e",
      },
      practiceSet: [
        { prompt: "Where does the V₀–ν line cut the frequency axis?", answer: "At the threshold frequency ν₀" },
      ],
      pyqExampleId: "6acb130d-4270-4a32-ba08-6b286f64a9c7",
      traps: [
        {
          title: "Slope equal to h",
          body: "On a V₀–ν graph the slope is h/e; it is h only on a Kₘₐₓ–ν graph.",
        },
      ],
    },
  ],
};
