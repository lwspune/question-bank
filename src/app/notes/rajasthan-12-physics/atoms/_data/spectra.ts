import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AT_SPECTRA_NOTE: SubtopicNote = {
  subtopicName: "Atomic Spectra",
  title: "Emission Line Spectra and Photon Energy",
  oneLineDefinition:
    "A gas of atoms excited at low pressure gives out light of only certain wavelengths, seen as bright lines on a dark background; each element has its own set, and each line is made of photons of one fixed energy, E = hc/λ.",
  whyItMatters:
    "1 question, from the 2026 paper: write the definition of the emission line spectrum, a very short answer in Section A. A one-line definition wins the mark only with its key words: excited gas, certain wavelengths only, bright lines on a dark background.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpat-emission-lines",
      name: "Emission line spectrum and absorption spectrum",
      intuition:
        "A neon sign glows a single sharp red, and a sodium street lamp a single yellow. A hot iron rod, in contrast, glows with every colour blended together. The difference is that the gas in the tube is made of atoms far apart from each other, and each atom can send out light of only a few exact colours. Pass that light through a prism and you see a few thin bright lines, not a rainbow.",
      definition:
        "- **Emission line spectrum:** when an atomic gas or vapour at low pressure is excited, usually by passing an electric current through it, the light it gives out has only certain definite wavelengths. Seen in a spectrometer it is a set of bright lines on a dark background.\n" +
        "- Each element gives its own set of lines, so the spectrum works like a **fingerprint** that identifies the gas.\n" +
        "- **Absorption spectrum:** when white light passes through the same gas, the transmitted light shows dark lines on a bright, continuous background. The dark lines sit at exactly the wavelengths of the gas's bright emission lines.\n" +
        "- **Continuous spectrum:** a hot solid or a dense gas gives light of all wavelengths together, with no gaps.\n" +
        "- The lines appear because a gas at low pressure has its atoms far apart, so each atom gives out light on its own, without being disturbed by its neighbours.",
      table: {
        columns: ["Spectrum", "How it is produced", "What it looks like"],
        rows: [
          {
            cells: ["Emission line spectrum", "An atomic gas at low pressure is excited by heating or an electric discharge", "Bright lines of certain wavelengths on a dark background"],
            pyqExampleId: "f5c72db4-f41e-4ee1-950d-803c03152840",
            noteAmber: "Board 2026 asked for this definition.",
          },
          { cells: ["Absorption spectrum", "White light passes through the gas", "Dark lines on a bright continuous band, at the gas's emission wavelengths"] },
          { cells: ["Continuous spectrum", "A hot solid, a liquid or a dense gas glows", "All colours blend into one another with no gaps"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the emission line spectrum of a gas called its fingerprint?", answer: "Every element gives its own set of lines, so the lines identify the gas" },
        { prompt: "White light passes through hydrogen gas. Where do the dark lines appear in the spectrum?", answer: "At exactly the wavelengths of the bright lines in hydrogen's emission spectrum" },
        { prompt: "Which kind of spectrum does the glowing filament of a bulb give?", answer: "A continuous spectrum" },
      ],
      pyqExampleId: "f5c72db4-f41e-4ee1-950d-803c03152840",
      traps: [
        {
          title: "Defining it as a coloured band",
          body: "A band of all colours is a continuous spectrum. An emission line spectrum is separate bright lines at certain wavelengths only, on a dark background.",
        },
        {
          title: "Swapping emission and absorption",
          body: "Emission lines are bright on dark; absorption lines are dark on bright. Both sit at the same wavelengths for one gas.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpat-line-photon",
      name: "Energy of the photons in one spectral line",
      intuition:
        "Each line in a spectrum is light of one wavelength, and light comes in packets called photons. A shorter wavelength means a bigger packet of energy. So knowing where a line sits in the spectrum tells you exactly how much energy each of its photons carries.",
      definition:
        "- A spectral line of wavelength \\(\\lambda\\) is made of photons, each of energy \\(E = h\\nu = \\dfrac{hc}{\\lambda}\\).\n" +
        "- Take \\(h = 6.63 \\times 10^{-34}\\) J s and \\(c = 3 \\times 10^8\\) m/s, so \\(hc = 1.989 \\times 10^{-25}\\) J m.\n" +
        "- Divide the energy in joules by \\(1.6 \\times 10^{-19}\\) to get it in electron volts.\n" +
        "- The shorter the wavelength, the larger the photon energy: a violet line carries more energy per photon than a red one.",
      formula: {
        label: "Photon energy of a line",
        latex: "E = h\\nu = \\frac{hc}{\\lambda}",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "wavelength of the spectral line" },
          { symbol: "\\(h\\)", meaning: "Planck's constant" },
          { symbol: "\\(c\\)", meaning: "speed of light" },
        ],
      },
      authoredExample: {
        prompt: "The red line in the hydrogen spectrum has a wavelength of 656 nm. Find the energy of one of its photons in joules and in electron volts.",
        steps: [
          "Given: \\(\\lambda = 656\\) nm \\(= 6.56 \\times 10^{-7}\\) m, \\(h = 6.63 \\times 10^{-34}\\) J s, \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(E = \\dfrac{hc}{\\lambda}\\).",
          "Substitution: \\(E = \\dfrac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{6.56 \\times 10^{-7}} = \\dfrac{1.989 \\times 10^{-25}}{6.56 \\times 10^{-7}}\\).",
          "\\(E = 3.03 \\times 10^{-19}\\) J; in eV, \\(\\dfrac{3.03 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 1.89\\) eV.",
          "Answer: about \\(3.03 \\times 10^{-19}\\) J, or 1.89 eV.",
        ],
        answer: "About 3.03 × 10⁻¹⁹ J, or 1.89 eV",
      },
      selfCheckExample: {
        prompt: "A violet line of hydrogen has a wavelength of 434 nm. Find the energy of one of its photons in electron volts (h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s).",
        steps: [
          "\\(E = \\dfrac{1.989 \\times 10^{-25}}{4.34 \\times 10^{-7}} = 4.58 \\times 10^{-19}\\) J.",
          "In eV: \\(\\dfrac{4.58 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 2.86\\) eV.",
        ],
        answer: "About 2.86 eV",
      },
      practiceSet: [
        { prompt: "Which carries more energy per photon, a line at 410 nm or a line at 486 nm?", answer: "The line at 410 nm, because a shorter wavelength means a larger photon energy" },
        { prompt: "Write the energy of a photon in terms of its wavelength.", answer: "\\(E = \\dfrac{hc}{\\lambda}\\)" },
      ],
      traps: [
        {
          title: "Leaving the wavelength in nanometres",
          body: "Change nm to metres (multiply by \\(10^{-9}\\)) before you divide. Using 656 instead of \\(6.56 \\times 10^{-7}\\) gives an answer wrong by a factor of a billion.",
        },
        {
          title: "Longer wavelength, more energy",
          body: "It is the other way round. Energy goes as \\(\\dfrac{1}{\\lambda}\\), so red lines carry the least energy of the visible ones.",
        },
      ],
    },
  ],
};
