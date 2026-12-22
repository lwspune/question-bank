import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_DN_EQUATION_NOTE: SubtopicNote = {
  subtopicName: "Einstein's Photoelectric Equation and the Photon",
  title: "Einstein's Equation, Threshold Numericals and the Photon",
  oneLineDefinition:
    "Light is absorbed in packets called photons, each of energy hν; one photon gives all of it to one electron, which spends the work function φ₀ to leave the metal, so K_max = hν − φ₀ and the threshold frequency is ν₀ = φ₀/h.",
  whyItMatters:
    "5 questions, the biggest page of this chapter: one from 2024, one from 2025 and three from 2026. The 2024 paper set a 5-mark answer: write Einstein's equation and use it to explain the observations. Two 3-mark numericals followed: the threshold frequency from a photon energy and a maximum kinetic energy (2025), and the maximum kinetic energy for caesium of work function 2.14 eV (2026 Exam 2). Both 2026 sittings had a fill in the blank whose answer was photon.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapdn-energy-balance",
      name: "Einstein's equation and how it explains the observations",
      intuition:
        "Think of the photon as a coin of fixed value hν paid to one electron. The electron must pay an exit fee φ₀ to leave the metal and keeps the change as kinetic energy. Electrons from deeper inside pay a little more on the way out, so hν − φ₀ is the MOST change any electron can keep.",
      definition:
        "- **Einstein's photoelectric equation (1905):** \\(K_{max} = h\\nu - \\phi_0\\), where \\(\\phi_0 = h\\nu_0\\) is the work function.\n" +
        "- With the stopping potential: \\(eV_0 = h\\nu - \\phi_0\\), so \\(V_0 = \\dfrac{h}{e}\\nu - \\dfrac{\\phi_0}{e}\\). A graph of \\(V_0\\) against ν is a straight line of slope \\(h/e\\).\n" +
        "- **Explaining the observations (the 5-mark answer, one step a line):**\n" +
        "- Threshold: \\(K_{max}\\) cannot be negative, so emission needs \\(h\\nu \\ge \\phi_0\\), that is \\(\\nu \\ge \\nu_0 = \\phi_0/h\\). Below ν₀ there is no emission, however intense the light.\n" +
        "- Frequency: \\(K_{max}\\) (and \\(V_0\\)) increases linearly with ν, because hν rises with ν and φ₀ is fixed for the metal.\n" +
        "- Intensity: \\(K_{max}\\) does not depend on intensity, because one photon acts on one electron. Intensity is the number of photons per unit area per second, so brighter light frees more electrons and gives a larger current.\n" +
        "- Time: a photon gives its energy to an electron at once, so emission is instantaneous.",
      formula: {
        label: "Einstein's photoelectric equation",
        latex: "K_{max} = \\frac{1}{2}m v_{max}^2 = h\\nu - \\phi_0 = h(\\nu - \\nu_0)",
        symbols: [
          { symbol: "\\(h\\nu\\)", meaning: "energy of one incident photon" },
          { symbol: "\\(\\phi_0\\)", meaning: "work function: least energy needed to free an electron from the metal" },
          { symbol: "\\(\\nu_0\\)", meaning: "threshold frequency of the metal" },
          { symbol: "\\(K_{max}\\)", meaning: "maximum kinetic energy of the photoelectrons, equal to eV₀" },
        ],
      },
      authoredExample: {
        prompt:
          "Light of frequency \\(9.0 \\times 10^{14}\\) Hz falls on a metal whose work function is 2.6 eV. Find the maximum kinetic energy of the photoelectrons and the stopping potential. (\\(h = 6.63 \\times 10^{-34}\\) J s, \\(e = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "Given: \\(\\nu = 9.0 \\times 10^{14}\\) Hz, \\(\\phi_0 = 2.6\\) eV.",
          "Photon energy: \\(h\\nu = 6.63 \\times 10^{-34} \\times 9.0 \\times 10^{14} = 5.97 \\times 10^{-19}\\) J \\(= \\dfrac{5.97 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 3.73\\) eV.",
          "Formula: \\(K_{max} = h\\nu - \\phi_0\\).",
          "Substitution: \\(K_{max} = 3.73 - 2.6 = 1.13\\) eV.",
          "Stopping potential: \\(eV_0 = K_{max}\\), so \\(V_0 = 1.13\\) V.",
        ],
        answer: "K_max ≈ 1.13 eV; V₀ ≈ 1.13 V",
      },
      selfCheckExample: {
        prompt:
          "A metal has a threshold frequency of \\(5.2 \\times 10^{14}\\) Hz. Light of frequency \\(8.4 \\times 10^{14}\\) Hz falls on it. Find the maximum kinetic energy of the photoelectrons in joule and in eV. (\\(h = 6.63 \\times 10^{-34}\\) J s)",
        steps: [
          "\\(K_{max} = h(\\nu - \\nu_0) = 6.63 \\times 10^{-34} \\times 3.2 \\times 10^{14} = 2.12 \\times 10^{-19}\\) J.",
          "In eV: \\(\\dfrac{2.12 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 1.33\\) eV.",
        ],
        answer: "About 2.12 × 10⁻¹⁹ J, that is about 1.33 eV",
      },
      practiceSet: [
        {
          prompt: "Photons of energy 2.2 eV fall on a metal whose work function is 2.9 eV. Are photoelectrons emitted?",
          answer: "No. The photon energy is less than the work function.",
        },
        { prompt: "What is the slope of the graph of stopping potential against frequency?", answer: "h/e, the same for every metal" },
        {
          prompt: "Why does the maximum kinetic energy of photoelectrons not change when the light is made brighter?",
          answer: "Each electron absorbs one photon, and the photon energy hν depends only on the frequency.",
        },
      ],
      pyqExampleId: "9c490bf4-c687-4007-bca6-95132a6fe562",
      traps: [
        {
          title: "Adding the work function",
          body: "The work function is energy SPENT to get out, so it is subtracted: K_max = hν − φ₀. Writing hν + φ₀ loses the whole numerical.",
        },
        {
          title: "Equation with no symbols named",
          body: "In a 5-mark answer, say what hν, φ₀ and K_max stand for before you use the equation. Then explain each observation from it in a separate line.",
        },
        {
          title: "Intensity read as photon energy",
          body: "In the photon picture, intensity is the NUMBER of photons per unit area per second. The energy of each photon depends on frequency only.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapdn-threshold-sums",
      name: "Numericals on work function and threshold frequency",
      intuition:
        "Every numerical here is the same balance sheet, photon energy = work function + maximum kinetic energy, with one entry missing. The only real work is keeping every entry in the same unit, eV or joule, before you add or subtract.",
      definition:
        "- **Energy balance:** \\(h\\nu = \\phi_0 + K_{max}\\).\n" +
        "- **Threshold frequency:** \\(\\nu_0 = \\dfrac{\\phi_0}{h}\\), with φ₀ in joule. **Threshold wavelength:** \\(\\lambda_0 = \\dfrac{c}{\\nu_0} = \\dfrac{hc}{\\phi_0}\\).\n" +
        "- **Unit change:** \\(1\\ \\text{eV} = 1.6 \\times 10^{-19}\\) J. Multiply eV by \\(1.6 \\times 10^{-19}\\) to get joule; divide joule by it to get eV.\n" +
        "- **Order of work:** write the given values, change to one unit, use the formula, give the answer with its unit.",
      formula: {
        label: "Threshold frequency and threshold wavelength",
        latex: "\\nu_0 = \\frac{\\phi_0}{h}, \\qquad \\lambda_0 = \\frac{hc}{\\phi_0}",
        symbols: [
          { symbol: "\\(\\phi_0\\)", meaning: "work function, in joule for this formula" },
          { symbol: "\\(h\\)", meaning: "Planck's constant, 6.63 × 10⁻³⁴ J s" },
          { symbol: "\\(c\\)", meaning: "speed of light, 3 × 10⁸ m/s" },
          { symbol: "\\(\\lambda_0\\)", meaning: "threshold wavelength: the longest wavelength that can free electrons" },
        ],
      },
      authoredExample: {
        prompt:
          "Photons of energy 4.2 eV fall on a metal and the fastest photoelectrons have a kinetic energy of 1.9 eV. Find the work function, the threshold frequency and the threshold wavelength of the metal. (\\(h = 6.63 \\times 10^{-34}\\) J s, \\(e = 1.6 \\times 10^{-19}\\) C, \\(c = 3 \\times 10^8\\) m/s)",
        steps: [
          "Given: \\(h\\nu = 4.2\\) eV, \\(K_{max} = 1.9\\) eV.",
          "Work function: \\(\\phi_0 = h\\nu - K_{max} = 4.2 - 1.9 = 2.3\\) eV \\(= 2.3 \\times 1.6 \\times 10^{-19} = 3.68 \\times 10^{-19}\\) J.",
          "Threshold frequency: \\(\\nu_0 = \\dfrac{\\phi_0}{h} = \\dfrac{3.68 \\times 10^{-19}}{6.63 \\times 10^{-34}} \\approx 5.55 \\times 10^{14}\\) Hz.",
          "Threshold wavelength: \\(\\lambda_0 = \\dfrac{c}{\\nu_0} = \\dfrac{3 \\times 10^{8}}{5.55 \\times 10^{14}} \\approx 5.4 \\times 10^{-7}\\) m (540 nm).",
        ],
        answer: "φ₀ = 2.3 eV; ν₀ ≈ 5.55 × 10¹⁴ Hz; λ₀ ≈ 540 nm",
      },
      selfCheckExample: {
        prompt: "The work function of a metal is 3.6 eV. Find its threshold frequency. (\\(h = 6.63 \\times 10^{-34}\\) J s, \\(e = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "\\(\\phi_0 = 3.6 \\times 1.6 \\times 10^{-19} = 5.76 \\times 10^{-19}\\) J.",
          "\\(\\nu_0 = \\dfrac{5.76 \\times 10^{-19}}{6.63 \\times 10^{-34}} \\approx 8.69 \\times 10^{14}\\) Hz.",
        ],
        answer: "About 8.69 × 10¹⁴ Hz",
      },
      practiceSet: [
        { prompt: "Change \\(4.8 \\times 10^{-19}\\) J into electronvolt.", answer: "\\(4.8 \\times 10^{-19} / 1.6 \\times 10^{-19} = 3.0\\) eV" },
        { prompt: "Change 2.2 eV into joule.", answer: "\\(2.2 \\times 1.6 \\times 10^{-19} = 3.52 \\times 10^{-19}\\) J" },
        {
          prompt: "Metal X has a larger work function than metal Y. Which has the higher threshold frequency?",
          answer: "Metal X, since ν₀ = φ₀/h",
        },
      ],
      pyqExampleId: "21e4601b-32ed-4b82-a376-e655139f81b7",
      traps: [
        {
          title: "Mixing eV and joule",
          body: "Subtract only like units: eV from eV, or joule from joule. Change hν to eV first (divide by 1.6 × 10⁻¹⁹) or change φ₀ to joule, never subtract one from the other as it stands.",
        },
        {
          title: "Work function left in eV inside ν₀ = φ₀/h",
          body: "h is in J s, so φ₀ must be in joule. Dividing the bare number 2.3 (from 2.3 eV) by 6.63 × 10⁻³⁴ gives an answer about 6 × 10¹⁸ times too large.",
        },
        {
          title: "Answer without a unit",
          body: "A threshold frequency ends in Hz and a kinetic energy in eV or J. A bare number loses the last mark of a 3-mark numerical.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapdn-light-packets",
      name: "The photon: light as packets of energy",
      intuition:
        "When light hands energy to matter, it does so in whole packets, never in a trickle. Each packet has a definite energy and a definite momentum, which is why it is treated as a particle and given a name: the photon.",
      definition:
        "- In its interaction with matter, light behaves as if it is made of packets (quanta) of energy called **photons**.\n" +
        "- All photons of one frequency carry the same energy hν, however bright the light. A brighter beam only has more photons crossing an area each second.\n" +
        "- The particle nature of light was confirmed in 1924 by A.H. Compton's experiment on the scattering of X-rays by electrons.",
      table: {
        columns: ["Property", "Photon"],
        rows: [
          {
            cells: ["Name", "A tiny packet (quantum) of light energy"],
            pyqExampleId: "659afcfb-bbc2-4907-8d98-6a0716438673",
            noteAmber: "Board 2026 (Exam 2) asked this as a blank: the tiny packet of energy of light is called a photon.",
          },
          { cells: ["Energy", "\\(E = h\\nu = hc/\\lambda\\)"] },
          { cells: ["Momentum", "\\(p = h\\nu/c = h/\\lambda\\)"] },
          { cells: ["Speed", "c, the speed of light in vacuum"] },
          { cells: ["Charge", "None, so electric and magnetic fields do not deflect it"] },
          { cells: ["Effect of brighter light", "More photons per second, each with the same energy"] },
          { cells: ["In a collision with an electron", "Energy and momentum are conserved; the number of photons may change"] },
        ],
        caption: "Planck's constant h = 6.63 × 10⁻³⁴ J s links a photon's energy to its frequency.",
      },
      selfCheckExample: {
        prompt: "A lamp gives out \\(2.0 \\times 10^{-3}\\) W of light, and each photon carries \\(3.2 \\times 10^{-19}\\) J. How many photons does it emit each second?",
        steps: ["Number per second \\(N = \\dfrac{P}{E} = \\dfrac{2.0 \\times 10^{-3}}{3.2 \\times 10^{-19}} = 6.25 \\times 10^{15}\\)."],
        answer: "6.25 × 10¹⁵ photons per second",
      },
      practiceSet: [
        { prompt: "Is a photon deflected by an electric field?", answer: "No. A photon carries no charge." },
        { prompt: "The frequency of a photon is doubled. What happens to its energy?", answer: "It doubles, since E = hν" },
        { prompt: "Whose X-ray scattering experiment of 1924 confirmed the particle nature of light?", answer: "A.H. Compton's" },
      ],
      pyqExampleId: "73fba59d-893b-4f57-92ff-80159a015356",
      traps: [
        {
          title: "Writing \"photon\" where \"photons\" is wanted",
          body: "Read the blank: \"packets of energy called ____\" wants the plural, photons. Choose the word from the bracket exactly as it is printed there.",
        },
        {
          title: "Brighter light, bigger photons",
          body: "Intensity changes how many photons arrive, never the energy of each one. Only the frequency (colour) sets the energy of a photon.",
        },
      ],
    },
  ],
};
