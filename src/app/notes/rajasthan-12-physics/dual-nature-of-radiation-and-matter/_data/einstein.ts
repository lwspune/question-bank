import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_DN_EINSTEIN_NOTE: SubtopicNote = {
  subtopicName: "Einstein's Photoelectric Equation and the Photon",
  title: "Einstein's Photoelectric Equation and Photon Energy",
  oneLineDefinition:
    "One photon of energy hν gives all of it to one electron, so K_max = hν − φ₀ and eV₀ = hν − φ₀; the graph of V₀ against ν is a straight line of slope h/e for every metal, and a photon's energy is E = hν = hc/λ.",
  whyItMatters:
    "5 questions: one from 2023, two from 2025 and two from 2026. 2025 set the long answer: write Einstein's equation, derive the relation between stopping potential and frequency, and draw the graph for two metals. The numericals were the threshold frequency of caesium from its work function (2023), a stopping potential from a photon energy and a work function (2025, an MCQ) and a photon energy from a work function and a kinetic energy (2026). A 2026 blank asked what happens to a photon's frequency when its wavelength is halved.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpdn-einstein-derivation",
      name: "Einstein's equation and the stopping potential against frequency graph",
      intuition:
        "Think of the photon's energy as money paid to an electron. The electron must pay an exit fee, the work function, to leave the metal, and keeps the change as kinetic energy. The stopping potential measures that change in volt, so it grows in step with the frequency.",
      definition:
        "- **Einstein's photoelectric equation (1905):** \\(K_{max} = h\\nu - \\phi_0\\), where \\(h\\nu\\) is the energy of the photon, \\(\\phi_0\\) the work function and \\(K_{max}\\) the maximum kinetic energy of the photoelectrons.\n" +
        "- **Deriving the stopping potential relation (one step a line):**\n" +
        "- A photon of energy \\(h\\nu\\) is absorbed by one electron.\n" +
        "- The electron spends \\(\\phi_0\\) to leave the metal, so the most kinetic energy it can keep is \\(K_{max} = h\\nu - \\phi_0\\).\n" +
        "- The stopping potential just stops the fastest electron: \\(eV_0 = K_{max}\\).\n" +
        "- So \\(eV_0 = h\\nu - \\phi_0\\), which gives \\(V_0 = \\dfrac{h}{e}\\nu - \\dfrac{\\phi_0}{e}\\).\n" +
        "- With \\(\\phi_0 = h\\nu_0\\): \\(V_0 = \\dfrac{h}{e}(\\nu - \\nu_0)\\).\n" +
        "- **The graph:** \\(V_0\\) on the y-axis against \\(\\nu\\) on the x-axis is a straight line of slope \\(h/e\\). It cuts the frequency axis at \\(\\nu_0\\); extended back, it cuts the \\(V_0\\) axis at \\(-\\phi_0/e\\).\n" +
        "- **Two metals:** the slope \\(h/e\\) does not depend on the metal, so the two lines are PARALLEL. The metal with the larger work function has the larger \\(\\nu_0\\), so its line lies to the right.\n" +
        "- Millikan (1906 to 1916) measured this slope for sodium; with the known value of e it gave a value of h close to Planck's, and so proved the equation in 1916.",
      formula: {
        label: "Einstein's equation with the stopping potential",
        latex: "eV_0 = h\\nu - \\phi_0, \\qquad V_0 = \\frac{h}{e}(\\nu - \\nu_0)",
        symbols: [
          { symbol: "\\(V_0\\)", meaning: "stopping potential, in volt" },
          { symbol: "\\(h\\nu\\)", meaning: "energy of one incident photon" },
          { symbol: "\\(\\phi_0\\)", meaning: "work function of the metal" },
          { symbol: "\\(\\nu_0\\)", meaning: "threshold frequency of the metal" },
          { symbol: "\\(h/e\\)", meaning: "slope of the line, the same for every metal" },
        ],
      },
      authoredExample: {
        prompt: "Ultraviolet light of wavelength 310 nm falls on a metal of work function 2.35 eV. Find the maximum kinetic energy of the photoelectrons and the stopping potential. (\\(h = 6.63 \\times 10^{-34}\\) J s, \\(c = 3 \\times 10^{8}\\) m/s, 1 eV = \\(1.6 \\times 10^{-19}\\) J)",
        steps: [
          "Given: \\(\\lambda = 310\\) nm \\(= 3.10 \\times 10^{-7}\\) m, \\(\\phi_0 = 2.35\\) eV.",
          "Photon energy: \\(h\\nu = \\dfrac{hc}{\\lambda} = \\dfrac{6.63 \\times 10^{-34} \\times 3 \\times 10^{8}}{3.10 \\times 10^{-7}} = 6.42 \\times 10^{-19}\\) J \\(\\approx 4.01\\) eV.",
          "Formula: \\(K_{max} = h\\nu - \\phi_0 = 4.01 - 2.35 = 1.66\\) eV.",
          "Stopping potential: \\(eV_0 = K_{max}\\), so \\(V_0 \\approx 1.66\\) V.",
        ],
        answer: "K_max ≈ 1.66 eV; V₀ ≈ 1.66 V",
      },
      selfCheckExample: {
        prompt: "On a graph of stopping potential against frequency, the line for metal A cuts the frequency axis at \\(4.4 \\times 10^{14}\\) Hz and the line for metal B at \\(6.0 \\times 10^{14}\\) Hz. Which metal has the larger work function? Find the slope of each line and the work function of B in eV.",
        steps: [
          "\\(\\phi_0 = h\\nu_0\\), so B, with the larger threshold frequency, has the larger work function.",
          "Slope \\(= \\dfrac{h}{e} = \\dfrac{6.63 \\times 10^{-34}}{1.6 \\times 10^{-19}} \\approx 4.14 \\times 10^{-15}\\) V s, the same for both lines.",
          "\\(\\phi_0(B) = \\dfrac{h\\nu_0}{e} = 4.14 \\times 10^{-15} \\times 6.0 \\times 10^{14} \\approx 2.49\\) eV.",
        ],
        answer: "B; slope ≈ 4.14 × 10⁻¹⁵ V s for both; φ₀(B) ≈ 2.49 eV",
      },
      practiceSet: [
        { prompt: "Photons of energy 5.0 eV fall on a metal and the stopping potential is 2.2 V. Find the work function of the metal.", answer: "φ₀ = 5.0 − 2.2 = 2.8 eV" },
        { prompt: "Photons of energy 2.0 eV fall on a metal of work function 2.6 eV. What is the stopping potential?", answer: "No photoelectrons are emitted, since the photon energy is less than the work function." },
        { prompt: "The frequency of light on a metal is raised while the intensity is kept the same. What happens to the stopping potential?", answer: "It increases linearly with the frequency." },
        { prompt: "Where does the line of stopping potential against frequency, extended back, cut the stopping potential axis?", answer: "At −φ₀/e" },
      ],
      pyqExampleId: "5e14aa94-94e3-419f-957b-a4255b8b4272",
      traps: [
        {
          title: "Work function added instead of subtracted",
          body: "The work function is spent to get out of the metal: \\(K_{max} = h\\nu - \\phi_0\\). Only when the photon energy is asked do you add, \\(h\\nu = \\phi_0 + K_{max}\\).",
        },
        {
          title: "Lines for two metals drawn with different slopes",
          body: "The slope is \\(h/e\\) for every metal. Draw two PARALLEL lines, the one with the larger work function cutting the frequency axis further to the right.",
        },
        {
          title: "Electron volt and volt mixed up",
          body: "\\(K_{max}\\) in eV and \\(V_0\\) in volt have the same number, but the units differ: a kinetic energy of 0.9 eV gives a stopping potential of 0.9 V, not 0.9 eV.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpdn-photon-numbers",
      name: "Photon energy, frequency and wavelength in numbers",
      intuition:
        "Every photon of one colour carries the same packet of energy. Shorter waves mean more waves pass each second, so a higher frequency and a bigger packet. Most board numericals here are one line of this arithmetic, with care taken over eV and joule.",
      definition:
        "- **Energy of a photon:** \\(E = h\\nu = \\dfrac{hc}{\\lambda}\\), with \\(h = 6.63 \\times 10^{-34}\\) J s and \\(c = 3 \\times 10^{8}\\) m/s.\n" +
        "- **Frequency and wavelength:** \\(\\nu = \\dfrac{c}{\\lambda}\\). Halving the wavelength doubles the frequency and so doubles the photon energy.\n" +
        "- **eV and joule:** multiply eV by \\(1.6 \\times 10^{-19}\\) to get joule; divide joule by the same number to get eV.\n" +
        "- **Threshold frequency:** \\(\\nu_0 = \\dfrac{\\phi_0}{h}\\). Turn \\(\\phi_0\\) into joule FIRST, because \\(h\\) is in J s.\n" +
        "- **Photon facts:** a photon has momentum \\(p = \\dfrac{h}{\\lambda}\\), travels at speed c in vacuum, has zero rest mass and no charge. Brighter light of one colour has more photons per second, each with the same energy.",
      formula: {
        label: "Photon energy and threshold frequency",
        latex: "E = h\\nu = \\frac{hc}{\\lambda}, \\qquad \\nu_0 = \\frac{\\phi_0}{h}",
        symbols: [
          { symbol: "\\(E\\)", meaning: "energy of one photon, in joule" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength, in metre" },
          { symbol: "\\(c\\)", meaning: "speed of light, 3 × 10⁸ m/s" },
          { symbol: "\\(\\phi_0\\)", meaning: "work function, in joule" },
        ],
      },
      authoredExample: {
        prompt: "A metal has work function 3.25 eV. Find its threshold frequency and its threshold wavelength. (\\(h = 6.63 \\times 10^{-34}\\) J s, \\(c = 3 \\times 10^{8}\\) m/s)",
        steps: [
          "Given: \\(\\phi_0 = 3.25\\) eV \\(= 3.25 \\times 1.6 \\times 10^{-19} = 5.2 \\times 10^{-19}\\) J.",
          "Formula: \\(\\nu_0 = \\dfrac{\\phi_0}{h}\\) and \\(\\lambda_0 = \\dfrac{c}{\\nu_0}\\).",
          "Substitution: \\(\\nu_0 = \\dfrac{5.2 \\times 10^{-19}}{6.63 \\times 10^{-34}} \\approx 7.84 \\times 10^{14}\\) Hz.",
          "\\(\\lambda_0 = \\dfrac{3 \\times 10^{8}}{7.84 \\times 10^{14}} \\approx 3.83 \\times 10^{-7}\\) m = 383 nm.",
          "Answer: \\(\\nu_0 \\approx 7.84 \\times 10^{14}\\) Hz, \\(\\lambda_0 \\approx 383\\) nm.",
        ],
        answer: "ν₀ ≈ 7.84 × 10¹⁴ Hz; λ₀ ≈ 383 nm",
      },
      selfCheckExample: {
        prompt: "A photon has frequency \\(7.5 \\times 10^{14}\\) Hz. Find its wavelength in nm and its energy in eV.",
        steps: [
          "\\(\\lambda = \\dfrac{c}{\\nu} = \\dfrac{3 \\times 10^{8}}{7.5 \\times 10^{14}} = 4.0 \\times 10^{-7}\\) m = 400 nm.",
          "\\(E = h\\nu = 6.63 \\times 10^{-34} \\times 7.5 \\times 10^{14} \\approx 4.97 \\times 10^{-19}\\) J \\(\\approx 3.11\\) eV.",
        ],
        answer: "400 nm; about 3.11 eV",
      },
      practiceSet: [
        { prompt: "Find the frequency of light of wavelength 600 nm.", answer: "ν = 3 × 10⁸ / (6.0 × 10⁻⁷) = 5.0 × 10¹⁴ Hz" },
        { prompt: "The frequency of a photon is made three times as large. What happens to its wavelength in vacuum?", answer: "It becomes one third." },
        { prompt: "Convert a photon energy of 3.2 × 10⁻¹⁹ J into eV.", answer: "2.0 eV" },
        { prompt: "Write the momentum of a photon of wavelength λ.", answer: "p = h/λ" },
      ],
      pyqExampleId: "42dfbdee-cb48-45fc-8e59-88a7fbee7117",
      traps: [
        {
          title: "Work function left in eV",
          body: "Dividing an eV value by \\(h\\) in J s gives a number about \\(10^{19}\\) times too large. Multiply by \\(1.6 \\times 10^{-19}\\) first, then divide by \\(h\\).",
        },
        {
          title: "Halving the wavelength halves the frequency",
          body: "\\(\\nu = c/\\lambda\\): frequency and wavelength go the OPPOSITE way. Half the wavelength means double the frequency, and double the energy.",
        },
        {
          title: "Wavelength used in nanometre",
          body: "Put λ in metre in \\(E = hc/\\lambda\\): 1 nm = \\(10^{-9}\\) m.",
        },
      ],
    },
  ],
};
