import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_DN_EINSTEIN_NOTE: SubtopicNote = {
  subtopicName: "Einstein's Photoelectric Equation and the Photon",
  title: "Einstein's Photoelectric Equation and the Photon",
  oneLineDefinition:
    "Light comes in quanta (photons) of energy E = hν, with h = 6.63 × 10⁻³⁴ J s; one photon gives all its energy to one electron, so K_max = hν − φ₀, and a photon has momentum h/λ, zero rest mass and no charge.",
  whyItMatters:
    "7 questions, the biggest page of this chapter: two from 2023, one from 2024, one from 2025 and three from 2026. Written answers asked for the photoelectric effect with Einstein's equation (2023, 2 marks), the equation alone (2026, 2 marks) and three characteristics of the photon (2024, 3 marks). The objective parts asked E = hν in one sentence (2023), a six-pair match on intensity, work function and threshold frequency (2025), and Planck's constant and the rest mass of a photon as blanks (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppdn-equation",
      name: "Einstein's photoelectric equation",
      intuition:
        "One photon meets one electron and hands over its whole energy hν. The electron spends φ₀ to get out of the metal and keeps the rest as kinetic energy. Electrons deeper inside spend more on the way out, so hν − φ₀ is the MOST any electron can keep.",
      definition:
        "- **Photoelectric effect:** the emission of electrons from a metal surface when light of suitable (high enough) frequency falls on it.\n" +
        "- **Einstein's equation (1905):** \\(K_{max} = \\dfrac{1}{2}mv_{max}^2 = h\\nu - \\phi_0\\), where \\(\\phi_0 = h\\nu_0\\) is the work function.\n" +
        "- With the stopping potential: \\(eV_0 = h\\nu - \\phi_0\\), so \\(V_0 = \\dfrac{h}{e}\\nu - \\dfrac{\\phi_0}{e}\\). The graph of \\(V_0\\) against ν is a straight line of slope \\(h/e\\).\n" +
        "- **How it explains the observations:**\n" +
        "- \\(K_{max}\\) is linear in ν and independent of intensity, because one quantum acts on one electron.\n" +
        "- Since \\(K_{max}\\) cannot be negative, emission needs \\(\\nu > \\nu_0 = \\phi_0/h\\): the threshold frequency. A larger φ₀ means a higher ν₀.\n" +
        "- Intensity is the number of photons falling per unit area per second, so brighter light frees more electrons and gives more current.\n" +
        "- A photon is absorbed at once, so there is no time lag.",
      formula: {
        label: "Einstein's photoelectric equation",
        latex: "K_{max} = \\frac{1}{2}mv_{max}^2 = h\\nu - \\phi_0 = h(\\nu - \\nu_0)",
        symbols: [
          { symbol: "\\(h\\nu\\)", meaning: "energy of the incident photon" },
          { symbol: "\\(\\phi_0\\)", meaning: "work function of the metal" },
          { symbol: "\\(\\nu_0\\)", meaning: "threshold frequency of the metal" },
          { symbol: "\\(K_{max}\\)", meaning: "maximum kinetic energy of the photoelectrons" },
        ],
      },
      authoredExample: {
        prompt: "Light of frequency \\(8.0 \\times 10^{14}\\) Hz falls on a metal of work function 2.0 eV. Find the maximum kinetic energy of the photoelectrons and the stopping potential. (\\(h = 6.63 \\times 10^{-34}\\) J s)",
        steps: [
          "Given: \\(\\nu = 8.0 \\times 10^{14}\\) Hz, \\(\\phi_0 = 2.0\\) eV.",
          "Photon energy: \\(h\\nu = 6.63 \\times 10^{-34} \\times 8.0 \\times 10^{14} = 5.30 \\times 10^{-19}\\) J \\(= \\dfrac{5.30 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 3.3\\) eV.",
          "Formula: \\(K_{max} = h\\nu - \\phi_0 = 3.3 - 2.0 = 1.3\\) eV.",
          "Stopping potential: \\(eV_0 = K_{max}\\), so \\(V_0 = 1.3\\) V.",
        ],
        answer: "K_max ≈ 1.3 eV; V₀ ≈ 1.3 V",
      },
      selfCheckExample: {
        prompt: "A metal has threshold frequency \\(4.5 \\times 10^{14}\\) Hz. Light of frequency \\(7.5 \\times 10^{14}\\) Hz falls on it. Find the maximum kinetic energy of the photoelectrons in joule. (\\(h = 6.63 \\times 10^{-34}\\) J s)",
        steps: [
          "\\(K_{max} = h(\\nu - \\nu_0) = 6.63 \\times 10^{-34} \\times (7.5 - 4.5) \\times 10^{14}\\).",
          "\\(K_{max} = 6.63 \\times 10^{-34} \\times 3.0 \\times 10^{14} \\approx 1.99 \\times 10^{-19}\\) J.",
        ],
        answer: "About 1.99 × 10⁻¹⁹ J (about 1.24 eV)",
      },
      practiceSet: [
        { prompt: "Photons of energy 3.0 eV fall on a metal of work function 3.4 eV. Are photoelectrons emitted?", answer: "No. The photon energy is less than the work function." },
        { prompt: "Write the relation between work function and threshold frequency.", answer: "φ₀ = hν₀" },
        { prompt: "What does the intensity of light measure in the photon picture?", answer: "The number of photons falling per unit area per second" },
        { prompt: "What is the slope of the graph of stopping potential against frequency?", answer: "h/e" },
      ],
      pyqExampleId: "1f2cdb0a-dc43-4897-88fd-6ccc290619b5",
      traps: [
        {
          title: "Adding the work function",
          body: "The work function is the energy SPENT to get out, so it is subtracted: K_max = hν − φ₀, never hν + φ₀.",
        },
        {
          title: "Symbols left unexplained",
          body: "A 2-mark \"write the equation\" answer wants each symbol named: hν the photon energy, φ₀ the work function, K_max the maximum kinetic energy. The equation alone may lose a mark.",
        },
        {
          title: "Intensity matched to frequency",
          body: "In a match-the-column item, intensity pairs with the NUMBER of photons, and frequency with the photon's energy (its frequency). Work function is a minimum energy; threshold frequency is a minimum frequency.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppdn-quantum",
      name: "Energy of a photon and Planck's constant",
      intuition:
        "Light carries energy in packets, and the size of each packet is fixed by the colour alone. Violet light has a higher frequency than red, so each violet packet carries more energy, however dim or bright the beam.",
      definition:
        "- **Energy of a photon:** \\(E = h\\nu = \\dfrac{hc}{\\lambda}\\).\n" +
        "- **Planck's constant:** \\(h = 6.63 \\times 10^{-34}\\) J s (unit joule second).\n" +
        "- Higher frequency (shorter wavelength) means more energy per photon.\n" +
        "- A beam of power P that sends out N photons per second, each of energy E, has \\(P = NE\\), so \\(N = \\dfrac{P}{E}\\).",
      formula: {
        label: "Energy of a photon",
        latex: "E = h\\nu = \\frac{hc}{\\lambda}, \\qquad h = 6.63 \\times 10^{-34}\\ \\text{J s}",
        symbols: [
          { symbol: "\\(\\nu\\)", meaning: "frequency of the light" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength of the light, in metre" },
          { symbol: "\\(c\\)", meaning: "speed of light, 3 × 10⁸ m/s" },
        ],
      },
      authoredExample: {
        prompt: "Find the energy of a photon of green light of wavelength 500 nm, in joule and in eV.",
        steps: [
          "Given: \\(\\lambda = 500\\) nm \\(= 5.0 \\times 10^{-7}\\) m, \\(h = 6.63 \\times 10^{-34}\\) J s, \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(E = \\dfrac{hc}{\\lambda}\\).",
          "Substitution: \\(E = \\dfrac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{5.0 \\times 10^{-7}} = 3.98 \\times 10^{-19}\\) J.",
          "In eV: \\(\\dfrac{3.98 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 2.49\\) eV.",
        ],
        answer: "3.98 × 10⁻¹⁹ J ≈ 2.49 eV",
      },
      selfCheckExample: {
        prompt: "A lamp gives out \\(3.0 \\times 10^{-3}\\) W of light, and each photon carries \\(3.3 \\times 10^{-19}\\) J. How many photons does it send out each second?",
        steps: [
          "\\(N = \\dfrac{P}{E} = \\dfrac{3.0 \\times 10^{-3}}{3.3 \\times 10^{-19}}\\).",
          "\\(N \\approx 9.1 \\times 10^{15}\\) photons per second.",
        ],
        answer: "About 9.1 × 10¹⁵ photons per second",
      },
      practiceSet: [
        { prompt: "Write the unit of Planck's constant.", answer: "J s (joule second)" },
        { prompt: "Which carries more energy per photon, red light or violet light?", answer: "Violet light (higher frequency)" },
        { prompt: "The wavelength of a photon is halved. What happens to its energy?", answer: "It doubles, since E = hc/λ" },
      ],
      pyqExampleId: "dc03fc75-531f-4f09-8083-37dd8bde1d33",
      traps: [
        {
          title: "Planck's constant without its unit or power",
          body: "Write \\(6.63 \\times 10^{-34}\\) J s. A missing unit, or a power like \\(10^{-19}\\) (that is the electron's charge), loses the blank.",
        },
        {
          title: "Wavelength left in nanometre",
          body: "In \\(E = hc/\\lambda\\) put λ in metre: 1 nm = \\(10^{-9}\\) m. Otherwise the answer is off by a factor of a thousand million.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppdn-photon-facts",
      name: "Characteristics of the photon",
      intuition:
        "A definite energy and a definite momentum are the marks of a particle, so the light quantum came to be called a particle: the photon. Its properties are a list you can learn in one go.",
      definition:
        "- In interaction with matter, radiation behaves as if it is made of particles called **photons**.\n" +
        "- A 3-mark \"three characteristics\" answer wants three DIFFERENT properties from the table, each in one line, with its formula where it has one.\n" +
        "- The particle nature of light was confirmed in 1924 by Compton's experiment on the scattering of X-rays by electrons.",
      table: {
        columns: ["Property", "The photon"],
        rows: [
          { cells: ["Energy", "\\(E = h\\nu\\)"] },
          { cells: ["Momentum", "\\(p = \\dfrac{h\\nu}{c} = \\dfrac{h}{\\lambda}\\)"] },
          { cells: ["Speed in vacuum", "c, the speed of light, for every photon"] },
          {
            cells: ["Rest mass", "Zero: a photon is never at rest"],
            pyqExampleId: "b33481fb-657c-4a88-af2b-62148ffe7166",
            noteAmber: "Board 2026 asked the rest mass of a photon as a blank.",
          },
          { cells: ["Charge", "None: electrically neutral, so not deflected by electric or magnetic fields"] },
          { cells: ["Effect of intensity", "Brighter light of one frequency has more photons per second, each with the same energy"] },
          { cells: ["In a collision", "Total energy and momentum are conserved; the number of photons is not (a photon may be absorbed or created)"] },
        ],
        caption: "Photon energy depends on frequency only, never on the intensity of the light.",
      },
      selfCheckExample: {
        prompt: "Light of one colour is made twice as bright. What happens to the energy of each photon and to the number of photons per second?",
        steps: ["Energy per photon depends only on frequency, so it is unchanged. The number of photons per second doubles."],
        answer: "Energy per photon unchanged; number of photons doubles",
      },
      practiceSet: [
        { prompt: "Is a photon deflected by a magnetic field?", answer: "No. It has no charge." },
        { prompt: "Which experiment of 1924 confirmed the particle nature of light?", answer: "Compton's scattering of X-rays by electrons" },
        { prompt: "Is the number of photons conserved in a photon-electron collision?", answer: "No. A photon may be absorbed or a new one created." },
      ],
      pyqExampleId: "b5b55668-781c-4b1a-95c6-cafb9952e357",
      traps: [
        {
          title: "Giving the rest mass a value",
          body: "The REST mass of a photon is zero. Do not write hν/c for it: that is the photon's momentum, not a mass.",
        },
        {
          title: "Photons conserved like electrons",
          body: "Energy and momentum are conserved in a collision, but the number of photons is not: a photon can be absorbed or created.",
        },
      ],
    },
  ],
};
