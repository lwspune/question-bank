import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding, Magnetism and Colour",
  title: "Bonding, Magnetism and Colour",
  oneLineDefinition:
    "How valence bond theory gives a complex's hybridisation and shape, how to count unpaired electrons and the spin-only magnetic moment, and how crystal field theory and the spectrochemical series explain colour.",
  whyItMatters:
    "This page has 7 of the chapter's 16 questions, every one MODERATE, and at least one every year. Three ask for hybridisation, unpaired electrons or a match of complexes to hybridisations, two are on magnetic behaviour, and two on the strength of ligands and the wavelength of light a complex absorbs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetccc-hybridisation",
      name: "Hybridisation and shape (valence bond theory)",
      intuition:
        "The metal ion offers empty orbitals for the ligands' electron pairs. A strong-field ligand can push the metal's d electrons to pair up, freeing inner 3d orbitals (inner-orbital complex); a weak one cannot, so the outer 4d orbitals are used instead (outer-orbital complex).",
      definition:
        "- Count the metal's d electrons from its oxidation state.\n" +
        "- Strong-field ligands (CN⁻, CO, en, NH₃ with Co³⁺) pair the d electrons; weak-field ligands (F⁻, Cl⁻, H₂O usually) do not.\n" +
        "- Six ligands: d²sp³ (inner orbital, low spin) if two 3d orbitals can be emptied, otherwise sp³d² (outer orbital, high spin). Both are octahedral.\n" +
        "- Four ligands: dsp² (square planar) if a 3d orbital can be emptied, as for Ni²⁺ with CN⁻; otherwise sp³ (tetrahedral), as for Ni²⁺ with Cl⁻.\n" +
        "- d¹⁰ ions (Zn²⁺, Cd²⁺) can only use outer orbitals: sp³ for four ligands.",
      table: {
        columns: ["Complex", "d electrons", "Hybridisation", "Shape", "Unpaired"],
        rows: [
          { cells: ["[Fe(CN)₆]⁴⁻", "6", "d²sp³", "Octahedral", "0"] },
          { cells: ["[CoF₆]³⁻", "6", "sp³d²", "Octahedral", "4"] },
          { cells: ["[Ni(CO)₄]", "10", "sp³", "Tetrahedral", "0"] },
          { cells: ["[Ni(CN)₄]²⁻", "8", "dsp²", "Square planar", "0"] },
          { cells: ["[CoCl₄]²⁻", "7", "sp³", "Tetrahedral", "3"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the hybridisation and unpaired electrons of [Co(NH₃)₆]³⁺.",
        steps: ["Co³⁺ is 3d⁶. Ammonia pairs all six into three 3d orbitals, leaving two free: d²sp³, no unpaired electrons."],
        answer: "d²sp³, 0 unpaired",
      },
      practiceSet: [
        { prompt: "What shape goes with dsp² hybridisation?", answer: "Square planar" },
        { prompt: "Is [CoF₆]³⁻ an inner- or outer-orbital complex?", answer: "Outer orbital (sp³d²)" },
        { prompt: "What is the hybridisation of [NiCl₄]²⁻?", answer: "sp³ (tetrahedral)" },
        { prompt: "What is the hybridisation of [Zn(NH₃)₄]²⁺?", answer: "sp³" },
      ],
      pyqExampleId: "1379a2e3-64ac-4af3-ae44-6bb9d26895d6",
      traps: [
        {
          title: "Same metal, different ligand, different hybridisation",
          body: "Ni²⁺ is dsp² with cyanide but sp³ with chloride. Decide by the ligand's strength, not by the metal alone.",
        },
        {
          title: "Inner orbital means LOW spin",
          body: "d²sp³ needs paired d electrons, so it goes with fewer unpaired electrons; sp³d² goes with the high-spin, many-unpaired case.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetccc-magnetic",
      name: "Unpaired electrons and magnetic moment",
      intuition:
        "Each unpaired electron is a tiny magnet. A complex with unpaired electrons is pulled into a magnetic field (paramagnetic); one with all electrons paired is pushed out of it (diamagnetic). The spin-only moment grows with the number of unpaired electrons.",
      definition:
        "- Spin-only magnetic moment \\(\\mu = \\sqrt{n(n+2)}\\) BM, n = number of unpaired electrons.\n" +
        "- n = 1, 2, 3, 4, 5 give about 1.73, 2.83, 3.87, 4.90, 5.92 BM.\n" +
        "- Strong-field ligands pair electrons in an octahedral complex: d⁴ goes from 4 unpaired (weak field) to 2 (strong field); d⁶ from 4 to 0.\n" +
        "- n = 0: diamagnetic, repelled by a magnetic field. n > 0: paramagnetic, attracted.",
      formula: {
        label: "Spin-only moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
      },
      authoredExample: {
        prompt: "Find the spin-only magnetic moment of [Ni(NH₃)₆]²⁺.",
        steps: [
          "Ni²⁺ is 3d⁸: in an octahedral field two electrons stay unpaired.",
          "\\(\\mu = \\sqrt{2 \\times 4} = \\sqrt{8} \\approx 2.83\\ \\text{BM}\\).",
        ],
        answer: "2.83 BM",
      },
      selfCheckExample: {
        prompt: "Is [Ni(CN)₄]²⁻ attracted or repelled by a magnetic field?",
        steps: ["Ni²⁺ (3d⁸) with strong cyanide pairs all eight in four orbitals: no unpaired electron, so it is diamagnetic."],
        answer: "Repelled (diamagnetic)",
      },
      practiceSet: [
        { prompt: "How many unpaired electrons give a moment of about 3.87 BM?", answer: "3" },
        { prompt: "How many unpaired electrons does Zn²⁺ have?", answer: "0" },
        { prompt: "How many unpaired electrons does a low-spin d⁶ octahedral complex have?", answer: "0" },
      ],
      pyqExampleId: "b95f1a7a-7b46-4800-af27-c65a8e487661",
      traps: [
        {
          title: "Ligand first, then count",
          body: "The same Co³⁺ has 4 unpaired electrons with fluoride and none with ammonia. Decide high or low spin before counting.",
        },
        {
          title: "Diamagnetic is REPELLED",
          body: "A field pushes away a substance with no unpaired electrons and pulls in one with unpaired electrons. 'Repelled' asks for n = 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetccc-field",
      name: "Crystal field splitting and the spectrochemical series",
      intuition:
        "Ligands approaching the metal raise the energy of some d orbitals more than others, splitting them by an amount Δ. A strong-field ligand splits them widely. The complex absorbs light whose energy matches Δ, so a wide split means high-energy, short-wavelength light is absorbed.",
      definition:
        "- In an octahedral field the five d orbitals split into a lower \\(t_{2g}\\) set (three) and an upper \\(e_g\\) set (two), separated by \\(\\Delta_o\\).\n" +
        "- **Spectrochemical series** (increasing field strength): \\(\\text{I}^- < \\text{Br}^- < \\text{S}^{2-} < \\text{SCN}^- < \\text{Cl}^- < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}\\).\n" +
        "- Energy absorbed \\(\\Delta = \\dfrac{hc}{\\lambda}\\): larger Δ, shorter wavelength absorbed.\n" +
        "- The colour SEEN is the complementary colour of the light absorbed.\n" +
        "- If \\(\\Delta_o\\) is larger than the pairing energy, electrons pair in \\(t_{2g}\\) (low spin).",
      formula: {
        label: "Splitting and wavelength",
        latex: "\\Delta = \\frac{hc}{\\lambda}",
      },
      authoredExample: {
        prompt: "Which absorbs light of longer wavelength, [Cr(H₂O)₆]³⁺ or [Cr(NH₃)₆]³⁺?",
        steps: [
          "Water is a weaker field ligand than ammonia, so the aqua complex has the smaller Δ.",
          "Smaller Δ means lower energy, so longer wavelength.",
        ],
        answer: "[Cr(H₂O)₆]³⁺",
      },
      selfCheckExample: {
        prompt: "Which is the stronger field ligand, water or oxalate?",
        steps: ["In the series, oxalate comes just before water."],
        answer: "Water",
      },
      practiceSet: [
        { prompt: "Which ligand is at the strong end of the spectrochemical series?", answer: "CO" },
        { prompt: "Which d orbital set is lower in an octahedral field?", answer: "t₂g" },
        { prompt: "Does a larger Δ mean a shorter or a longer wavelength absorbed?", answer: "Shorter" },
        { prompt: "Which is stronger: F⁻ or Cl⁻?", answer: "F⁻" },
      ],
      pyqExampleId: "54063f86-99b8-440f-a3f2-213fd6777816",
      traps: [
        {
          title: "Strong field, SHORT wavelength",
          body: "Energy and wavelength are inversely related. The strongest ligand absorbs the shortest wavelength, so an increasing-wavelength order runs from strong to weak.",
        },
        {
          title: "Colour seen is the complement",
          body: "A complex that absorbs red light looks blue-green. Do not equate the colour absorbed with the colour seen.",
        },
      ],
    },
  ],
};
