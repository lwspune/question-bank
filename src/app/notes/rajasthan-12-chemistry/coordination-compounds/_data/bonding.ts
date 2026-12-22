import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Coordination Compounds",
  title: "Valence Bond Theory and Crystal Field Splitting",
  oneLineDefinition:
    "Valence bond theory explains shape and magnetism through the hybrid orbitals the metal uses to accept ligand lone pairs; crystal field theory splits the five d orbitals into two sets of different energy, and the size of that gap decides whether a complex is high spin or low spin.",
  whyItMatters:
    "5 questions: one from 2020, two from 2025 and two from 2026, so this page has the chapter's long answers. Valence bond theory was asked in 2020 (shape and magnetism of a tetrachlorido nickel ion, with an IUPAC name as part (a)) and in 2025 as an OR pair (a fluorido iron complex or a cyanido nickel complex). In 2026 the paper asked for the labelled diagram of d orbital splitting in an octahedral field and one example of a low spin complex.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjccc-vbt-steps",
      name: "Valence bond answer: hybridisation, shape and magnetic nature",
      intuition:
        "Every ligand arrives with a lone pair and needs an empty metal orbital to put it in. Cyanide is forceful enough to push the d electrons together two by two, which frees inner 3d orbitals; fluoride and chloride are too gentle for that, so the metal uses its outer 4d orbitals instead. Then count the electrons still single: one or more means paramagnetic.",
      definition:
        "Write the answer in this order, one step a line:\n" +
        "- **1. Oxidation state** of the metal, from the charges.\n" +
        "- **2. d electron count** of the metal in that state: Fe³⁺ 3d⁵, Fe²⁺ and Co³⁺ 3d⁶, Ni²⁺ 3d⁸.\n" +
        "- **3. Field strength** of the ligand: strong field ligands (CN⁻, CO, en, NH₃ with Co³⁺) pair the d electrons; weak field ligands (F⁻, Cl⁻, H₂O) do not.\n" +
        "- **4. Hybridisation and shape:** sp³ tetrahedral; dsp² square planar; d²sp³ octahedral, an inner orbital (low spin) complex; sp³d² octahedral, an outer orbital (high spin) complex.\n" +
        "- **5. Magnetic nature:** unpaired electrons make it paramagnetic, none make it diamagnetic. Give the spin-only moment if asked.",
      formula: {
        label: "Spin-only magnetic moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
        symbols: [
          { symbol: "\\(\\mu\\)", meaning: "magnetic moment in Bohr magnetons" },
          { symbol: "\\(n\\)", meaning: "number of unpaired electrons" },
        ],
      },
      authoredExample: {
        prompt: "Explain the hybridisation, geometry and magnetic nature of [Ni(NH₃)₆]²⁺ on the basis of valence bond theory.",
        steps: [
          "Oxidation state: NH₃ is neutral, so Ni is +2.",
          "\\(\\text{Ni}^{2+}\\) is \\(3d^8\\): three 3d orbitals are full and two hold one electron each.",
          "Even if pairing happened, only one 3d orbital could be emptied, and six pairs need two d orbitals. So the 4s, three 4p and two 4d orbitals hybridise: \\(sp^3d^2\\).",
          "Six NH₃ lone pairs enter the six hybrid orbitals: octahedral, an outer orbital complex.",
          "Two unpaired electrons remain: paramagnetic, \\(\\mu = \\sqrt{2 \\times 4} = 2.83\\ \\text{BM}\\).",
        ],
        answer: "sp³d², octahedral, outer orbital; paramagnetic with 2 unpaired electrons (2.83 BM)",
      },
      selfCheckExample: {
        prompt: "Why is [Co(NH₃)₆]³⁺ diamagnetic?",
        steps: [
          "\\(\\text{Co}^{3+}\\) is \\(3d^6\\); NH₃ acts as a strong field ligand here and pairs all six electrons into three 3d orbitals, leaving two empty for \\(d^2sp^3\\).",
        ],
        answer: "No unpaired electron remains: an inner orbital, low spin, diamagnetic complex",
      },
      practiceSet: [
        { prompt: "How many unpaired electrons does [Fe(CN)₆]³⁻ have, and what is its spin-only moment?", answer: "One (Fe³⁺ 3d⁵, paired by CN⁻ to leave one unpaired), μ = √3 = 1.73 BM" },
        { prompt: "State the hybridisation and shape of [Ni(CO)₄].", answer: "sp³, tetrahedral; Ni is in the zero state and the complex is diamagnetic" },
        { prompt: "What is the hybridisation of [Zn(NH₃)₄]²⁺, and is it paramagnetic?", answer: "sp³, tetrahedral; Zn²⁺ is 3d¹⁰ with no unpaired electron, so it is diamagnetic" },
      ],
      pyqExampleId: "09bfe38d-21d4-4b97-9018-e7f617db2704",
      traps: [
        {
          title: "Starting from the neutral atom",
          body: "In a complex ion the metal is usually charged. Remove its 4s electrons first: Ni²⁺ is 3d⁸ with an empty 4s, not 3d⁸4s².",
        },
        {
          title: "Shape given, magnetism not explained",
          body: "A 2- or 3-mark answer wants the electron boxes before and after the ligands bind, the hybridisation, the shape AND the count of unpaired electrons. Stopping at the shape loses the magnetism mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjccc-field-split",
      name: "Crystal field splitting in an octahedral field, high and low spin",
      intuition:
        "In an octahedron the six ligands sit on the three axes, two on each. Any d orbital whose lobes lie on those axes feels their negative charge head on and rises; the orbitals whose lobes lie between the axes are spared and fall. When the two levels end far apart, an electron finds it cheaper to pair in the lower level than to jump up, so the complex is low spin.",
      definition:
        "- In an octahedral field the five degenerate d orbitals split into two sets.\n" +
        "- **eg set** (d of x²−y², d of z²): point along the axes at the ligands, raised by 3/5 of Δo.\n" +
        "- **t2g set** (dxy, dyz, dxz): point between the axes, lowered by 2/5 of Δo.\n" +
        "- **Δo** is the crystal field splitting energy, the gap between the two sets.\n" +
        "- **Spectrochemical series** (increasing field): I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO.\n" +
        "- **P** is the pairing energy. If Δo < P (weak field), electrons enter eg before pairing: a **high spin** complex. If Δo > P (strong field), they pair in t2g first: a **low spin** complex.\n" +
        "- **Diagram for a full answer:** one line for the free ion's five d orbitals, the average (barycentre) energy level, eg drawn above it and t2g below it, and the gap labelled Δo.",
      formula: {
        label: "Energies of the two sets relative to the average",
        latex: "E(e_g) = +\\tfrac{3}{5}\\Delta_o, \\qquad E(t_{2g}) = -\\tfrac{2}{5}\\Delta_o",
        symbols: [
          { symbol: "\\(\\Delta_o\\)", meaning: "crystal field splitting energy in an octahedral field" },
        ],
      },
      authoredExample: {
        prompt: "Mn²⁺ is d⁵. Write its t2g and eg filling in [Mn(H₂O)₆]²⁺ and in [Mn(CN)₆]⁴⁻, and give the number of unpaired electrons in each.",
        steps: [
          "H₂O is a weak field ligand, so \\(\\Delta_o < P\\): one electron in each of the five orbitals, \\(t_{2g}^3 e_g^2\\).",
          "Unpaired electrons in the aqua ion: 5, a high spin complex.",
          "CN⁻ is a strong field ligand, so \\(\\Delta_o > P\\): all five electrons go into the lower set, \\(t_{2g}^5 e_g^0\\).",
          "Unpaired electrons in the cyanido ion: 1, a low spin complex.",
        ],
        answer: "Aqua ion t2g³eg², 5 unpaired (high spin); cyanido ion t2g⁵eg⁰, 1 unpaired (low spin)",
      },
      selfCheckExample: {
        prompt: "Co³⁺ is d⁶. Write its filling in [CoF₆]³⁻ and say whether it is high spin or low spin.",
        steps: ["F⁻ is weak field, so \\(\\Delta_o < P\\): \\(t_{2g}^4 e_g^2\\), with 4 unpaired electrons."],
        answer: "t2g⁴eg², high spin, 4 unpaired electrons",
      },
      practiceSet: [
        { prompt: "Write the filling of Fe²⁺ (d⁶) in [Fe(CN)₆]⁴⁻.", answer: "t2g⁶eg⁰: all paired, a low spin, diamagnetic complex" },
        { prompt: "Arrange Cl⁻, CN⁻ and H₂O in order of increasing field strength.", answer: "Cl⁻ < H₂O < CN⁻" },
        { prompt: "What does the symbol P stand for in crystal field theory?", answer: "The pairing energy: the energy needed to put two electrons into one orbital" },
      ],
      pyqExampleId: "c8c895bf-a609-49f8-89e4-a5fc1074e280",
      traps: [
        {
          title: "eg and t2g drawn the wrong way up",
          body: "In an octahedral field the eg pair is the upper level, because those orbitals point at the ligands. The order flips only for a tetrahedral field, where the splitting is also smaller (Δt is 4/9 of Δo).",
        },
        {
          title: "A diagram with no labels",
          body: "Label every part of the splitting diagram: the free ion level, eg with its two orbitals, t2g with its three, and the gap Δo. An unlabelled sketch earns little.",
        },
      ],
    },
  ],
};
