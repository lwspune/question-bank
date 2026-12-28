import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 8 Organic Chemistry: Some Basic Principles and
 * Techniques. Checked against the NCERT text (the book's own wording,
 * trimmed). Class 11 has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Organic Chemistry: Some Basic Principles and Techniques",
  chapterSlug: "organic-chemistry-some-basic-principles-and-techniques",
  source: "NCERT Chemistry Part II (CBSE Class 11), Chapter 8",
  keyPoints: [
    {
      term: "Origin of organic chemistry",
      text: "Berzelius proposed a **vital force** was needed to make organic compounds. It was rejected in **1828** when **F. Wöhler** made **urea** from ammonium cyanate (inorganic). Then **Kolbe** made acetic acid (1845) and **Berthelot** methane (1856).",
    },
    {
      term: "Hybridisation and s character",
      text: "Carbon is tetravalent and can be **sp³** (alkanes), **sp²** (alkenes) or **sp** (alkynes). More **s character** brings the orbital closer to the nucleus: **shorter, stronger bonds** and **higher electronegativity**. sp carbon (50% s) is more electronegative than sp² or sp³.",
    },
    {
      term: "Structural formulas",
      text: "**Complete** (all bonds drawn), **condensed** (CH₃CH₂OH) and **bond-line**: carbon and hydrogen are not shown and C-C bonds are drawn **zig-zag**, with only heteroatoms written. 3-D: solid wedge towards the viewer, dashed wedge away, normal line in the plane.",
    },
    {
      term: "Classification",
      text: "**Acyclic (open chain)** and **cyclic**. Cyclic: **alicyclic** and **aromatic**; aromatic can be **benzenoid** (benzene, aniline, naphthalene) or **non-benzenoid**. **Heterocyclic** rings contain an atom other than carbon (furan, pyridine).",
    },
    {
      term: "Functional group and homologous series",
      text: "A **functional group** is the atom or group responsible for the characteristic chemical properties (-OH, -CHO, -COOH). A **homologous series** shares a functional group and a general formula; successive members differ by a **-CH₂- unit**.",
    },
    {
      term: "IUPAC naming",
      text: "Pick the **longest chain** containing the principal functional group; number it so the functional group gets the **lowest number**. With several groups, the principal one is chosen by **order of preference** (-COOH > -SO₃H > -COOR > -COCl > -CONH₂ > -CN > -CHO > >C=O > -OH > -NH₂ > C=C > C≡C) and the rest are prefixes.",
    },
    {
      term: "Structural isomerism",
      text: "Same molecular formula, different structure. **Chain:** different carbon skeletons (pentane, isopentane). **Position:** functional group at different positions (propan-1-ol, propan-2-ol). **Functional group:** different groups (C₃H₆O: propanal and propanone). **Metamerism:** different alkyl groups on either side of the group (diethyl ether, methyl propyl ether).",
    },
    {
      term: "Bond fission",
      text: "**Heterolytic:** the shared pair stays with one fragment, giving ions. A **carbocation** has a sextet, is **sp²** and **trigonal planar**; stability **3° > 2° > 1° > CH₃⁺**. A **carbanion** is usually **sp³**, distorted tetrahedral. **Homolytic:** one electron goes to each atom, giving **free radicals** (shown with half-headed fish hook arrows); stability 3° > 2° > 1°.",
    },
    {
      term: "Nucleophiles and electrophiles",
      text: "A **nucleophile** brings an electron pair to the reactive site (HO⁻, NC⁻, carbanions, H₂O, NH₃). An **electrophile** takes an electron pair (carbocations, the carbon of >C=O, alkyl halides). Curved arrows show the electron pair moving from nucleophile to electrophile.",
    },
    {
      term: "Inductive effect",
      text: "A permanent polarisation of a σ bond caused by a neighbouring polar bond. Groups that pull electrons (halogens, -NO₂, -CN, -COOH) are **electron-withdrawing (-I)**; alkyl groups such as -CH₃ and -C₂H₅ are **electron donating (+I)**. Its size **falls off as the number of intervening bonds grows**.",
    },
    {
      term: "Resonance effect",
      text: "Polarity produced by the interaction of **π electrons** in a conjugated system. **+R:** electrons move away from the group into the system (halogen, -OH, -OR, -NH₂). **-R:** electrons move towards the group (-COOH, -CHO, >C=O, -CN, -NO₂), as in nitrobenzene.",
    },
    {
      term: "Electromeric effect and hyperconjugation",
      text: "**Electromeric (E):** a **temporary** shift of π electrons of a multiple bond to one atom, only while an attacking reagent is present (+E towards the atom the reagent joins, -E away). **Hyperconjugation:** delocalisation of σ electrons of C-H bonds next to an unsaturated or cationic carbon, also called **no bond resonance**; it explains why (CH₃)₃C⁺ (nine C-H) is more stable than CH₃CH₂⁺.",
    },
    {
      term: "Purification",
      text: "**Sublimation**, **crystallisation**, **distillation** (simple; **fractional** for close boiling points, as in crude oil; **under reduced pressure** for compounds that decompose; **steam distillation** for steam-volatile, water-immiscible ones like aniline), **differential extraction** (separatory funnel) and **chromatography**. In TLC, **Rf = distance moved by substance / distance moved by solvent**.",
    },
    {
      term: "Qualitative and quantitative analysis",
      text: "C and H: heat with CuO; CO₂ turns lime water milky, water turns anhydrous CuSO₄ blue. **Lassaigne's test** (sodium fusion extract): N gives **Prussian blue**; S gives black PbS or **violet** with sodium nitroprusside; N and S together give **blood red**; halogens give AgX precipitates. Estimation: C, H by **Liebig**; N by **Dumas** or **Kjeldahl**; halogens and S by **Carius**.",
    },
  ],
  formulas: [
    {
      label: "Percentage of carbon",
      latex: "\\%\\,\\text{C} = \\frac{12 \\times m_2 \\times 100}{44 \\times m}",
      symbols: [
        { symbol: "m", meaning: "mass of organic compound" },
        { symbol: "m2", meaning: "mass of CO₂ formed" },
      ],
    },
    {
      label: "Percentage of hydrogen",
      latex: "\\%\\,\\text{H} = \\frac{2 \\times m_1 \\times 100}{18 \\times m}",
      symbols: [{ symbol: "m1", meaning: "mass of water formed" }],
    },
    {
      label: "Nitrogen (Dumas)",
      latex: "\\%\\,\\text{N} = \\frac{28 \\times V \\times 100}{22400 \\times m}",
      symbols: [{ symbol: "V", meaning: "volume of N₂ at STP in mL" }],
    },
    {
      label: "Nitrogen (Kjeldahl)",
      latex: "\\%\\,\\text{N} = \\frac{1.4 \\times M \\times 2\\left(V - \\frac{V_1}{2}\\right)}{m}",
      symbols: [
        { symbol: "M", meaning: "molarity of H₂SO₄ taken" },
        { symbol: "V", meaning: "volume of H₂SO₄ taken (mL)" },
        { symbol: "V1", meaning: "volume of NaOH of molarity M used for the excess acid (mL)" },
      ],
    },
    {
      label: "Halogen (Carius)",
      latex: "\\%\\,\\text{X} = \\frac{\\text{at. mass of X} \\times m_1 \\times 100}{\\text{mol. mass of AgX} \\times m}",
    },
    {
      label: "Sulphur (Carius, as BaSO4)",
      latex: "\\%\\,\\text{S} = \\frac{32 \\times m_1 \\times 100}{233 \\times m}",
    },
    {
      label: "Phosphorus (as Mg2P2O7)",
      latex: "\\%\\,\\text{P} = \\frac{62 \\times m_1 \\times 100}{222 \\times m}",
    },
    {
      label: "Retardation factor",
      latex: "R_f = \\frac{\\text{distance moved by the substance}}{\\text{distance moved by the solvent}}",
    },
  ],
  derivations: [
    {
      title: "Percentage of bromine by Carius method",
      steps: [
        "0.15 g of compound gave 0.12 g of AgBr (molar mass 188, Br = 80).",
        "Mass of Br \\(= \\frac{80 \\times 0.12}{188}\\) g.",
        "\\(\\%\\,\\text{Br} = \\frac{80 \\times 0.12 \\times 100}{188 \\times 0.15} = 34.04\\%\\).",
      ],
    },
    {
      title: "Percentage of nitrogen by Kjeldahl method",
      steps: [
        "Ammonia from 0.5 g of compound neutralised 10 mL of 1 M H₂SO₄.",
        "10 mL of 1 M H₂SO₄ = 20 mL of 1 M NH₃ = 20 mmol NH₃ = 20 × 14 mg of N.",
        "\\(\\%\\,\\text{N} = \\frac{14 \\times 20 \\times 100}{1000 \\times 0.5} = 56.0\\%\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Shapes of methyl carbocation and carbanion",
      labels: ["CH₃⁺: sp², trigonal planar, empty p orbital", "CH₃⁻: sp³, distorted tetrahedral, lone pair"],
    },
    {
      title: "Thin layer chromatography",
      labels: ["base line", "solvent front", "spots", "x and y distances for Rf"],
    },
    {
      title: "Kjeldahl's estimation of nitrogen",
      labels: ["Kjeldahl flask", "heating with conc. H₂SO₄", "ammonia evolved with NaOH", "absorbed in standard acid"],
    },
    {
      title: "Carius method",
      labels: ["Carius tube (hard glass)", "organic compound", "fuming HNO₃", "AgNO₃", "AgX precipitate"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Carbocation versus carbanion shape",
      body: "Carbocation is sp² and planar; carbanion is sp³ and pyramidal. Do not swap them.",
    },
    {
      title: "Inductive effect is permanent",
      body: "Inductive and resonance effects are permanent; the electromeric effect is temporary and acts only while the reagent is present.",
    },
    {
      title: "Kjeldahl limits",
      body: "Kjeldahl's method does not work for nitro and azo compounds or nitrogen in a ring (pyridine): this nitrogen does not change to ammonium sulphate.",
    },
    {
      title: "Lassaigne's test with N and S",
      body: "With both present you get blood red (thiocyanate), not Prussian blue, because there are no free cyanide ions.",
    },
    {
      title: "Boil off before the halogen test",
      body: "If N or S is also present, boil the extract with conc. HNO₃ first, or CN⁻ and S²⁻ interfere with the AgNO₃ test.",
    },
  ],
};

export default sheet;
