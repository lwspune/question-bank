import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_DN_PHOTOELECTRIC_NOTE: SubtopicNote = {
  subtopicName: "Photons and the Photoelectric Effect",
  title: "Photons and the Photoelectric Effect",
  oneLineDefinition:
    "Light as a stream of photons, each with energy hν and momentum h/λ, and the photoelectric effect explained by Einstein's equation.",
  whyItMatters:
    "This page has 8 questions, three of them in 2023. Three are on the photon itself: which effect proved it, c as E/p, and photons per second from a lamp's power. Three use Einstein's equation: a threshold wavelength from work functions, the most energy an electron can have, and metals ordered by threshold wavelength. Two are on photocurrent and intensity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpdn-photon",
      name: "The photon: energy and momentum",
      intuition:
        "Light of frequency ν comes in packets, photons, each carrying a fixed energy hν. A bright lamp sends more photons, not bigger ones. Interference and diffraction show light's wave side; the photoelectric effect shows its particle side.",
      definition:
        "- Photon energy \\(E = h\\nu = \\dfrac{hc}{\\lambda}\\); momentum \\(p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}\\); rest mass zero; speed c.\n" +
        "- In electron volts: \\(E\\ (\\text{eV}) \\approx \\dfrac{1240}{\\lambda\\ (\\text{nm})}\\).\n" +
        "- Photons per second from a source of power P: \\(N = \\dfrac{P}{E} = \\dfrac{P\\lambda}{hc}\\).\n" +
        "- Wave nature: interference, diffraction, polarisation. Particle nature: the photoelectric effect (and the Compton effect).",
      formula: {
        label: "Photon",
        latex: "E = h\\nu = \\frac{hc}{\\lambda}, \\qquad p = \\frac{h}{\\lambda} = \\frac{E}{c}, \\qquad N = \\frac{P}{E}",
      },
      authoredExample: {
        prompt: "Find the energy of a 400 nm photon in eV.",
        steps: ["\\(E \\approx \\dfrac{1240}{400} = 3.1\\ \\text{eV}\\)."],
        answer: "3.1 eV",
      },
      selfCheckExample: {
        prompt: "A photon has energy \\(3.3 \\times 10^{-19}\\) J. Find its momentum.",
        steps: ["\\(p = \\dfrac{E}{c} = \\dfrac{3.3 \\times 10^{-19}}{3 \\times 10^{8}} = 1.1 \\times 10^{-27}\\ \\text{kg m/s}\\)."],
        answer: "\\(1.1 \\times 10^{-27}\\) kg m/s",
      },
      practiceSet: [
        { prompt: "Which effect shows the particle nature of light: interference or the photoelectric effect?", answer: "The photoelectric effect" },
        { prompt: "A lamp's power is doubled at the same wavelength. What happens to the energy of each photon?", answer: "It stays the same; there are twice as many" },
        { prompt: "What is the rest mass of a photon?", answer: "Zero" },
      ],
      pyqExampleId: "e0dfa6e8-4ab1-4934-a311-bf9ccaaf49d0",
      traps: [
        {
          title: "Power sets the number, wavelength sets each energy",
          body: "Photons per second = P/E. A brighter source sends more photons of the same energy.",
        },
        {
          title: "nm to m before hc/λ",
          body: "\\(\\lambda\\) in hc/λ must be in metres. With nm left in, the energy is off by \\(10^{9}\\).",
        },
        {
          title: "Interference proves waves, not particles",
          body: "Interference, diffraction and polarisation are wave effects. Only the photoelectric effect (of the usual options) needs photons.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpdn-einstein",
      name: "Einstein's photoelectric equation",
      intuition:
        "One photon gives all its energy to one electron. Part of it pays the work function, the price of leaving the metal; the rest is kinetic energy. If a photon cannot pay the price, no electron comes out, however bright the light.",
      definition:
        "- \\(K_{\\max} = h\\nu - \\phi = h(\\nu - \\nu_0)\\); \\(\\phi = h\\nu_0 = \\dfrac{hc}{\\lambda_0}\\).\n" +
        "- Below the **threshold frequency** \\(\\nu_0\\) (above the threshold wavelength \\(\\lambda_0\\)) no electrons are emitted.\n" +
        "- \\(\\lambda_0 \\propto \\dfrac{1}{\\phi}\\): a smaller work function means a longer threshold wavelength.\n" +
        "- **Stopping potential**: \\(eV_0 = K_{\\max}\\).\n" +
        "- \\(K_{\\max}\\) is the MOST any electron has; electrons that lose energy inside the metal come out slower.\n" +
        "- Emission is instantaneous, with no time lag.",
      formula: {
        label: "Einstein's equation",
        latex: "K_{\\max} = h\\nu - \\phi, \\qquad \\phi = h\\nu_0 = \\frac{hc}{\\lambda_0}, \\qquad eV_0 = K_{\\max}",
      },
      authoredExample: {
        prompt: "Photons of 4 eV fall on a metal of work function 2 eV. Find the maximum kinetic energy and the stopping potential.",
        steps: ["\\(K_{\\max} = 4 - 2 = 2\\) eV, so \\(V_0 = 2\\) V."],
        answer: "2 eV, 2 V",
      },
      selfCheckExample: {
        prompt: "A metal has a work function of 2.48 eV. Find its threshold wavelength.",
        steps: ["\\(\\lambda_0 \\approx \\dfrac{1240}{2.48} = 500\\) nm."],
        answer: "500 nm",
      },
      practiceSet: [
        { prompt: "Light of frequency 3ν₀ falls on a metal of threshold ν₀. What is K_max?", answer: "2hν₀" },
        { prompt: "Which metal has the longer threshold wavelength, one with φ = 2 eV or one with φ = 4 eV?", answer: "The 2 eV metal (twice as long)" },
        { prompt: "Is there a time lag between light arriving and electrons leaving?", answer: "No" },
      ],
      pyqExampleId: "7e1ba0f7-2860-46ed-a5dd-faf0cea4c924",
      traps: [
        {
          title: "Maximum, not every electron",
          body: "\\(h\\nu - \\phi\\) is the largest kinetic energy. A statement that ALL emitted electrons have it is false.",
        },
        {
          title: "Threshold wavelength goes inversely with φ",
          body: "\\(\\lambda_0 = hc/\\phi\\). The metal with the smaller work function has the LONGER threshold wavelength.",
        },
        {
          title: "Below threshold, intensity does not help",
          body: "If \\(h\\nu < \\phi\\), no electron is emitted, however bright the light.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpdn-photocurrent",
      name: "Photocurrent, intensity and frequency",
      intuition:
        "Each photon frees at most one electron, so more photons per second means more electrons per second and more current. The frequency decides how fast each electron leaves, not how many leave. This is the clean split the wave picture could not explain.",
      definition:
        "- Above threshold, the number of electrons emitted per second, and so the saturation current, is proportional to the INTENSITY.\n" +
        "- \\(K_{\\max}\\) and the stopping potential depend on FREQUENCY, not on intensity.\n" +
        "- A point source at distance d gives intensity \\(\\propto \\dfrac{1}{d^{2}}\\), so the photocurrent \\(\\propto \\dfrac{1}{d^{2}}\\).\n" +
        "- Graph of \\(V_0\\) against ν: a straight line of slope \\(\\dfrac{h}{e}\\), meeting the ν axis at \\(\\nu_0\\).",
      formula: {
        label: "Photocurrent",
        latex: "i \\propto \\text{intensity} \\propto \\frac{1}{d^{2}}, \\qquad V_0 = \\frac{h}{e}\\nu - \\frac{\\phi}{e}",
      },
      authoredExample: {
        prompt: "A point source 0.5 m from a photocell is moved to 1 m. What happens to the photocurrent?",
        steps: ["The intensity goes as \\(1/d^{2}\\): doubling d quarters it, so the current falls to a quarter."],
        answer: "It falls to one quarter",
      },
      selfCheckExample: {
        prompt: "The frequency of the light is raised at the same intensity. What happens to the stopping potential?",
        steps: ["\\(eV_0 = h\\nu - \\phi\\) grows with ν."],
        answer: "It increases",
      },
      practiceSet: [
        { prompt: "The intensity is doubled at the same frequency. What happens to K_max?", answer: "It stays the same" },
        { prompt: "What does the slope of the V₀ against ν graph give?", answer: "h/e" },
      ],
      pyqExampleId: "2db90f15-a908-4e79-9d4e-d19b568f4c43",
      traps: [
        {
          title: "Intensity sets current, frequency sets energy",
          body: "Brighter light, more electrons, same K_max. Higher frequency, faster electrons, same number at the same photon flux.",
        },
        {
          title: "Inverse square for a point source",
          body: "Moving a point source away cuts the current as \\(1/d^{2}\\), a falling curve, not a straight line.",
        },
      ],
    },
  ],
};
