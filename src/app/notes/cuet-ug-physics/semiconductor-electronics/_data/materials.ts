import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_SE_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Energy Bands, Intrinsic and Extrinsic Semiconductors",
  title: "Energy Bands, Intrinsic and Extrinsic Semiconductors",
  oneLineDefinition:
    "Conductors, semiconductors and insulators by band gap, pure (intrinsic) semiconductors, doping to make n-type and p-type, and carrier concentrations.",
  whyItMatters:
    "This page has 5 questions, three of them in 2026. One finds the longest wavelength that can free an electron in germanium. Three are on doping: n-type dopants for silicon, the carriers of a p-type semiconductor, and where the donor level lies. One, the chapter's HARD question, finds electron and hole concentrations after doping.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpse-bands",
      name: "Energy bands and the band gap",
      intuition:
        "In a solid, electrons sit in bands of allowed energy. In a metal the conduction band is partly filled, so electrons move freely. In an insulator a wide gap separates the full valence band from the empty conduction band. A semiconductor's gap is small enough that heat or light can lift some electrons across.",
      definition:
        "- Metals: bands overlap, no gap. Semiconductors: gap below about 3 eV (Si 1.1 eV, Ge 0.7 eV). Insulators: gap above 3 eV (diamond about 5.4 eV).\n" +
        "- Lifting an electron across the gap leaves a **hole** in the valence band: an electron-hole pair.\n" +
        "- A photon can make a pair only if \\(\\dfrac{hc}{\\lambda} \\ge E_g\\), so \\(\\lambda_{\\max} = \\dfrac{hc}{E_g} \\approx \\dfrac{1240}{E_g\\ (\\text{eV})}\\) nm.\n" +
        "- A semiconductor's resistance FALLS as it warms (more carriers), unlike a metal's.",
      formula: {
        label: "Longest wavelength",
        latex: "\\lambda_{\\max} = \\frac{hc}{E_g} \\approx \\frac{1240}{E_g}\\ \\text{nm}",
      },
      authoredExample: {
        prompt: "Silicon's band gap is 1.1 eV. What is the longest wavelength that can make an electron-hole pair in it?",
        steps: ["\\(\\lambda_{\\max} \\approx \\dfrac{1240}{1.1} \\approx 1130\\) nm, in the infrared."],
        answer: "About 1130 nm",
      },
      selfCheckExample: {
        prompt: "A material has a band gap of 6 eV. Is it a conductor, a semiconductor or an insulator?",
        steps: ["Gaps above about 3 eV mean an insulator."],
        answer: "An insulator",
      },
      practiceSet: [
        { prompt: "Does a semiconductor's resistance rise or fall with temperature?", answer: "It falls" },
        { prompt: "Which has the smaller band gap, silicon or germanium?", answer: "Germanium" },
        { prompt: "Is a band gap of more than 3 eV typical of a semiconductor?", answer: "No, of an insulator" },
      ],
      pyqExampleId: "cfabebd6-6b49-4784-9718-96faef6c0381",
      traps: [
        {
          title: "Longest wavelength means smallest energy",
          body: "The photon need only just reach \\(E_g\\), so the largest λ goes with the band gap itself: \\(hc/E_g\\).",
        },
        {
          title: "Semiconductor gaps are below 3 eV",
          body: "A statement giving semiconductors a gap above 3 eV describes an insulator.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetpse-doping",
      name: "Intrinsic and extrinsic semiconductors",
      intuition:
        "Pure silicon has equal numbers of free electrons and holes. Adding a few atoms with one electron too many (group 15) supplies extra electrons: n-type. Atoms with one electron too few (group 13) supply holes: p-type. Either way the crystal stays electrically neutral.",
      definition:
        "- **Intrinsic**: pure; electron and hole numbers equal.\n" +
        "- **n-type**: doped with PENTAVALENT donors (P, As, Sb); electrons are the majority carriers, holes the minority. The donor level lies just BELOW the conduction band.\n" +
        "- **p-type**: doped with TRIVALENT acceptors (B, Al, Ga, In); holes are the majority carriers, electrons the minority. The acceptor level lies just ABOVE the valence band.\n" +
        "- A doped semiconductor is still electrically neutral overall.",
      table: {
        columns: ["Type", "Dopant", "Majority carrier", "Extra level"],
        rows: [
          { cells: ["n-type", "Pentavalent: P, As, Sb", "Electrons", "Donor level just below the conduction band"] },
          { cells: ["p-type", "Trivalent: B, Al, Ga, In", "Holes", "Acceptor level just above the valence band"] },
        ],
      },
      selfCheckExample: {
        prompt: "Silicon is doped with gallium. What type does it become, and what are its majority carriers?",
        steps: ["Gallium has three valence electrons, so it is an acceptor."],
        answer: "p-type, with holes as majority carriers",
      },
      practiceSet: [
        { prompt: "Name two dopants that make silicon n-type.", answer: "Phosphorus and arsenic (or antimony)" },
        { prompt: "What are the minority carriers in an n-type semiconductor?", answer: "Holes" },
        { prompt: "Is an n-type semiconductor negatively charged?", answer: "No, it is neutral" },
        { prompt: "Where does the acceptor level lie?", answer: "Just above the valence band" },
      ],
      pyqExampleId: "0c693ce7-850a-47bf-a8d8-38af35128c89",
      traps: [
        {
          title: "Pentavalent for n, trivalent for p",
          body: "Five valence electrons give an extra electron (n-type); three give a hole (p-type). Boron and indium never make n-type.",
        },
        {
          title: "n-type is not negatively charged",
          body: "The donor atoms are left as positive ions, balancing the free electrons. The material is neutral.",
        },
        {
          title: "Donor below conduction, acceptor above valence",
          body: "Each extra level sits close to the band it feeds. The donor level is NOT in the middle of the gap.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpse-concentration",
      name: "Carrier concentrations after doping",
      intuition:
        "Each donor atom gives one free electron, and donors far outnumber the semiconductor's own carriers. With so many electrons around, holes recombine faster, so their number falls well below the intrinsic value. The product of the two stays fixed.",
      definition:
        "- Mass-action law: \\(n_e n_h = n_i^{2}\\) at a given temperature.\n" +
        "- n-type with donor concentration \\(N_D\\): \\(n_e \\approx N_D\\), \\(n_h = \\dfrac{n_i^{2}}{N_D}\\).\n" +
        "- Doping at x ppm in a crystal of N atoms per m³: \\(N_D = N \\times x \\times 10^{-6}\\).\n" +
        "- More doping means more majority carriers and FEWER minority carriers.",
      formula: {
        label: "Mass-action law",
        latex: "n_e n_h = n_i^{2}, \\qquad n_h = \\frac{n_i^{2}}{N_D}",
      },
      authoredExample: {
        prompt: "Silicon with \\(n_i = 1.5 \\times 10^{16}\\ \\text{m}^{-3}\\) is doped with \\(10^{22}\\) donors per m³. Find \\(n_e\\) and \\(n_h\\).",
        steps: [
          "\\(n_e \\approx 10^{22}\\ \\text{m}^{-3}\\).",
          "\\(n_h = \\dfrac{(1.5 \\times 10^{16})^{2}}{10^{22}} = 2.25 \\times 10^{10}\\ \\text{m}^{-3}\\).",
        ],
        answer: "\\(n_e = 10^{22}\\), \\(n_h = 2.25 \\times 10^{10}\\) per m³",
      },
      selfCheckExample: {
        prompt: "The donor concentration is doubled. What happens to the hole concentration?",
        steps: ["\\(n_h = n_i^{2}/N_D\\) halves."],
        answer: "It halves",
      },
      practiceSet: [
        { prompt: "In a pure semiconductor, how do n_e and n_h compare?", answer: "They are equal, each n_i" },
        { prompt: "A crystal has 10²⁸ atoms per m³ doped at 1 ppm. What is the donor concentration?", answer: "10²² per m³" },
      ],
      pyqExampleId: "a2388c08-fc31-4a6c-a0b3-603b8091507e",
      traps: [
        {
          title: "The product is fixed, not the sum",
          body: "\\(n_e n_h = n_i^{2}\\). Adding donors raises \\(n_e\\) and lowers \\(n_h\\) in proportion.",
        },
        {
          title: "ppm means a factor of 10⁻⁶",
          body: "Multiply the atom density by the ppm figure and by \\(10^{-6}\\) to get the donor concentration.",
        },
      ],
    },
  ],
};
