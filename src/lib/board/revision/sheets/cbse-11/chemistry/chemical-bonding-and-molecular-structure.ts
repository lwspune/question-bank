import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 4 Chemical Bonding and Molecular Structure.
 * Checked against the NCERT text (the book's own wording, trimmed). Class 11
 * has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Chemical Bonding and Molecular Structure",
  chapterSlug: "chemical-bonding-and-molecular-structure",
  source: "NCERT Chemistry Part I (CBSE Class 11), Chapter 4",
  keyPoints: [
    {
      term: "Kössel-Lewis approach",
      text: "Atoms combine to reach a **stable octet** (ns² np⁶), by **transfer** of electrons (ionic bond, as in NaCl) or by **sharing** pairs (covalent bond). In a **Lewis dot structure** the valence electrons are shown as dots; one shared pair is a single bond, two a double, three a triple.",
    },
    {
      term: "Limits of the octet rule",
      text: "Three exceptions: **incomplete octet** of the central atom (LiCl, BeH₂, BCl₃), **odd-electron molecules** (NO, NO₂) and the **expanded octet** of period 3 onwards (PF₅, SF₆, H₂SO₄). The rule also fails to explain the shape of molecules, their energy and the compounds of noble gases (XeF₂, KrF₂, XeOF₂).",
    },
    {
      term: "Ionic bond and lattice enthalpy",
      text: "Ionic bonds form easily between elements of **low ionisation enthalpy** and those of **high negative electron gain enthalpy**. Stability comes from the **lattice enthalpy**: energy to separate one mole of a solid ionic compound into gaseous ions (788 kJ mol-1 for NaCl). It more than pays for the ionisation step.",
    },
    {
      term: "Bond parameters",
      text: "**Bond length:** equilibrium distance between the nuclei of two bonded atoms. **Bond angle:** angle between orbitals holding bonding pairs around the central atom. **Bond enthalpy:** energy to break one mole of bonds of a type in the gas phase (H-H 435.8 kJ mol-1). For polyatomic molecules an **average bond enthalpy** is used.",
    },
    {
      term: "Bond order",
      text: "In the Lewis picture, **bond order** = number of bonds between two atoms: H₂ 1, O₂ 2, N₂ 3 (CO also 3). **Isoelectronic** species have the same bond order (F₂ and O₂²⁻: 1; N₂, CO and NO⁺: 3). As bond order rises, **bond enthalpy increases** and **bond length decreases**.",
    },
    {
      term: "Resonance",
      text: "When one Lewis structure cannot describe a molecule (O₃, CO₃²⁻), it is a **resonance hybrid** of canonical structures. The hybrid has **lower energy** than any single canonical form, which stabilises the molecule, and its bond lengths lie between single and double (both O-O bonds in O₃ are equal).",
    },
    {
      term: "Polarity and dipole moment",
      text: "In a heteronuclear bond (HF) the shared pair shifts to the **more electronegative** atom, giving a **polar** bond. Dipole moment μ = charge × distance, in **Debye** (1 D = 3.33564 × 10-30 C m). For a polyatomic molecule μ is the **vector sum** of bond moments: CO₂, BeF₂, BF₃ and CCl₄ have **μ = 0**; H₂O (bent, 104.5°) and NH₃ do not.",
    },
    {
      term: "Fajans rules",
      text: "Ionic bonds have **partial covalent character**. It increases with a **small, highly charged cation** (high polarising power), a **large anion** (high polarisability) and a cation with an (n-1)dⁿnsº configuration rather than a noble gas configuration.",
    },
    {
      term: "VSEPR theory",
      text: "Shape depends on the **number of valence shell electron pairs** (bonded and lone) around the central atom; pairs repel and stay as far apart as possible. Repulsion order: **lp-lp > lp-bp > bp-bp**. With no lone pairs AB₂ to AB₆ are linear, trigonal planar, tetrahedral, trigonal bipyramidal and octahedral. Lone pairs distort: NH₃ **trigonal pyramidal** (107°), H₂O **bent** (104.5°).",
    },
    {
      term: "Valence bond theory",
      text: "Introduced by **Heitler and London** (1927), developed by **Pauling**. A covalent bond forms by **overlap** of half-filled valence orbitals holding electrons of **opposite spin**; energy is released at the minimum of the energy curve. **The extent of overlap decides the strength** of the bond.",
    },
    {
      term: "Sigma and pi bonds",
      text: "**Sigma (σ):** end-to-end (**head-on, axial**) overlap along the internuclear axis (s-s, s-p, p-p). **Pi (π):** **sidewise** overlap of parallel p orbitals, giving two electron clouds above and below the plane. Overlap is larger in σ, so **σ is stronger than π**. A double bond is one σ + one π, a triple one σ + two π.",
    },
    {
      term: "Hybridisation",
      text: "Pauling: orbitals of nearly equal energy **intermix** to give an equal number of **equivalent** hybrid orbitals, which form stronger bonds. **sp** linear, 180° (BeCl₂, C₂H₂); **sp²** trigonal planar, 120° (BCl₃, C₂H₄); **sp³** tetrahedral, 109.5° (CH₄, C₂H₆); **sp³d** trigonal bipyramidal (PCl₅); **sp³d²** octahedral (SF₆); **dsp²** square planar.",
    },
    {
      term: "Molecular orbital theory",
      text: "Atomic orbitals combine by **LCAO** into molecular orbitals spread over the whole molecule: a **bonding MO** (constructive, lower energy) and an **antibonding MO** (destructive, higher energy, a node between the nuclei). Stable if **Nb > Na**. **Diamagnetic** if all MOs are doubly occupied, **paramagnetic** if any is singly occupied. MOT explains why **O₂ is paramagnetic**.",
    },
    {
      term: "Hydrogen bond",
      text: "Forms when H lies between two highly electronegative atoms (**F, O, N**); shown by a dotted line and weaker than a covalent bond. **Intermolecular:** between different molecules (HF, water, alcohol). **Intramolecular:** within one molecule, as in **o-nitrophenol**, where H sits between two oxygen atoms.",
    },
  ],
  formulas: [
    {
      label: "Formal charge",
      latex: "\\text{F.C.} = V - L - \\tfrac{1}{2}S",
      symbols: [
        { symbol: "V", meaning: "valence electrons of the free atom" },
        { symbol: "L", meaning: "non-bonding (lone pair) electrons on the atom" },
        { symbol: "S", meaning: "bonding (shared) electrons around the atom" },
      ],
    },
    {
      label: "Dipole moment",
      latex: "\\mu = Q \\times r",
      symbols: [
        { symbol: "Q", meaning: "magnitude of the separated charge" },
        { symbol: "r", meaning: "distance between the charges" },
      ],
    },
    { label: "Debye unit", latex: "1\\ \\text{D} = 3.33564 \\times 10^{-30}\\ \\text{C m}" },
    {
      label: "Average bond enthalpy of O-H in water",
      latex: "\\frac{502 + 427}{2} = 464.5\\ \\text{kJ mol}^{-1}",
    },
    {
      label: "MO bond order",
      latex: "\\text{B.O.} = \\tfrac{1}{2}(N_b - N_a)",
      symbols: [
        { symbol: "Nb", meaning: "electrons in bonding molecular orbitals" },
        { symbol: "Na", meaning: "electrons in antibonding molecular orbitals" },
      ],
    },
  ],
  derivations: [
    {
      title: "MO configuration and bond order of O₂",
      steps: [
        "O₂ has 16 electrons: \\(\\text{KK}\\,(\\sigma 2s)^2(\\sigma^* 2s)^2(\\sigma 2p_z)^2(\\pi 2p_x^2 = \\pi 2p_y^2)(\\pi^* 2p_x^1 = \\pi^* 2p_y^1)\\).",
        "Leaving out the K shells, bonding electrons \\(N_b = 8\\) and antibonding \\(N_a = 4\\); counting all, 10 and 6.",
        "Bond order \\(= \\tfrac{1}{2}(10 - 6) = 2\\): a double bond.",
        "Two unpaired electrons in \\(\\pi^* 2p_x\\) and \\(\\pi^* 2p_y\\), so O₂ is paramagnetic.",
      ],
    },
    {
      title: "Formal charges on the atoms of O₃",
      steps: [
        "Lewis structure: O1 = O2 - O3, central O2 with one lone pair.",
        "Central O2: \\(6 - 2 - \\tfrac{1}{2}(6) = +1\\).",
        "End O1 (double bond, two lone pairs): \\(6 - 4 - \\tfrac{1}{2}(4) = 0\\).",
        "End O3 (single bond, three lone pairs): \\(6 - 6 - \\tfrac{1}{2}(2) = -1\\). Sum 0, as for a neutral molecule.",
      ],
    },
    {
      title: "Bond order shows He₂ does not exist",
      steps: [
        "He₂ has 4 electrons: \\((\\sigma 1s)^2(\\sigma^* 1s)^2\\).",
        "Bond order \\(= \\tfrac{1}{2}(2 - 2) = 0\\), so He₂ is unstable and does not exist; H₂ \\((\\sigma 1s)^2\\) has bond order 1.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Shapes of molecules by VSEPR",
      labels: ["AB₂ linear", "AB₃ trigonal planar", "AB₄ tetrahedral", "AB₃E trigonal pyramidal (NH₃)", "AB₂E₂ bent (H₂O)"],
    },
    {
      title: "Sigma and pi bonds in ethene",
      labels: ["sp²-sp² σ bond", "C-H σ bonds", "unhybridised 2p orbitals", "π cloud above and below the plane"],
    },
    {
      title: "Bonding and antibonding molecular orbitals",
      labels: ["atomic orbitals A and B", "σ bonding MO (lower energy)", "σ* antibonding MO (higher energy)", "node between nuclei"],
    },
    {
      title: "Hydrogen bonding",
      labels: ["intermolecular H-F···H-F", "intramolecular in o-nitrophenol", "dotted line = H-bond"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Dipole moment of a polar-bond molecule",
      body: "Polar bonds do not mean a polar molecule. CO₂, BeF₂, BF₃ and CCl₄ have μ = 0 because the bond moments cancel by symmetry.",
    },
    {
      title: "Order of lone-pair repulsion",
      body: "lp-lp > lp-bp > bp-bp. That is why the angle falls from 109.5° (CH₄) to 107° (NH₃) to 104.5° (H₂O).",
    },
    {
      title: "Sigma versus pi strength",
      body: "σ is stronger than π because head-on overlap is larger. A π bond never forms alone: it comes with a σ bond (C₂ in MOT is the one exception the book names).",
    },
    {
      title: "Bond order and bond length",
      body: "Higher bond order means a shorter, stronger bond, not a longer one. Bond order 0 (He₂) means no molecule.",
    },
    {
      title: "Paramagnetism of O₂",
      body: "The Lewis structure of O₂ shows all electrons paired, yet O₂ is paramagnetic. Only MO theory explains it: two unpaired π* electrons.",
    },
  ],
};

export default sheet;
