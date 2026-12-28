import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 3 Classification of Elements and Periodicity
 * in Properties. Checked against the NCERT text (the book's own wording,
 * trimmed). Class 11 has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Classification of Elements and Periodicity in Properties",
  chapterSlug: "classification-of-elements-and-periodicity-in-properties",
  source: "NCERT Chemistry Part I (CBSE Class 11), Chapter 3",
  keyPoints: [
    {
      term: "Early classifications",
      text: "**Dobereiner's Triads** (1829): the middle element's atomic weight is about half way between the other two (Li, Na, K); worked for only a few elements. **Newlands' Law of Octaves** (1865): every eighth element is similar; true only up to **calcium**. **Lothar Meyer** plotted atomic volume against atomic weight.",
    },
    {
      term: "Mendeleev's Periodic Law",
      text: "The properties of the elements are a **periodic function of their atomic weights**. He grouped by similar properties and formulas, placing **iodine after tellurium** despite its lower atomic weight, and left **gaps** for undiscovered elements, predicting **eka-aluminium (gallium)** and **eka-silicon (germanium)**.",
    },
    {
      term: "Modern Periodic Law",
      text: "**Moseley** (1913) found X-ray spectra track **atomic number**. Modern law: physical and chemical properties are **periodic functions of their atomic numbers**. Long form: **7 periods** (rows) and **18 groups** (columns, IUPAC 1-18); **lanthanoids and actinoids** in separate panels at the bottom.",
    },
    {
      term: "Naming elements above 100",
      text: "Until a name is approved, IUPAC uses roots from the digits: 0 **nil**, 1 **un**, 2 **bi**, 3 **tri**, 4 **quad**, 5 **pent**, 6 **hex**, 7 **sept**, 8 **oct**, 9 **enn**, plus **-ium**. So 101 is unnilunium (Unu) and 120 is unbinilium (Ubn).",
    },
    {
      term: "Electronic configuration and position",
      text: "The **period number = n** of the valence shell; each period ends in a noble gas. Elements in a **group** have similar valence configurations and properties (Group 1: **ns¹**). Period 2 has 8 elements; periods 6 and 7 can hold 32.",
    },
    {
      term: "s- and p-block",
      text: "**s-block:** Groups 1 and 2 (**ns¹**, **ns²**), reactive metals with low ionization enthalpy, mostly ionic compounds (except Li, Be). **Helium** (1s²) sits with group 18 for its filled shell. **p-block:** Groups 13-18 (**ns²np¹ to ns²np⁶**); with the s-block they are **representative elements**. **Noble gases** (ns²np⁶) have very low reactivity; halogens and chalcogens have highly negative electron gain enthalpies.",
    },
    {
      term: "d- and f-block",
      text: "**d-block (transition elements):** Groups 3-12, **(n-1)d¹⁻¹⁰ns⁰⁻²**; coloured ions, variable valence, paramagnetism, catalysts; Zn, Cd, Hg (d¹⁰s²) lack most transition properties. **f-block (inner transition):** **lanthanoids** (4f) and **actinoids** (5f), **(n-2)f¹⁻¹⁴(n-1)d⁰⁻¹ns²**; actinoids are radioactive.",
    },
    {
      term: "Metals, non-metals, metalloids",
      text: "Metals (over 78 per cent of elements) are on the left; non-metals at the top right. **Metallic character increases down a group** and **decreases across a period**. **Metalloids** (Si, Ge, As, Sb, Te) border the zig-zag line and show both characters.",
    },
    {
      term: "Atomic and ionic radius",
      text: "Covalent radius: half the bond distance (Cl2 198 pm, so Cl 99 pm); metallic radius: half the distance between metal atoms. Atomic size **decreases across a period** (effective nuclear charge rises) and **increases down a group** (n rises). A **cation** is smaller and an **anion** larger than its atom. In **isoelectronic** species, more nuclear charge means a smaller radius.",
    },
    {
      term: "Ionization enthalpy",
      text: "Energy to remove an electron from an **isolated gaseous atom** in its ground state; always positive. **Second > first** (harder to remove from a cation). It **increases across a period** and **decreases down a group**. Anomalies: **B < Be** (2p electron is more shielded than 2s; penetration) and **O < N** (paired 2p electron in O repelled; N half-filled).",
    },
    {
      term: "Electron gain enthalpy",
      text: "Enthalpy change when a gaseous atom gains an electron; **negative** when energy is released (halogens most negative). Becomes **more negative across a period**, **less negative down a group**. Noble gases have large positive values. **O and F** are less negative than **S and Cl**: the added electron enters the small **n = 2** shell and suffers more repulsion.",
    },
    {
      term: "Electronegativity",
      text: "A **qualitative measure** of an atom's ability in a compound to attract shared electrons; **not a measurable quantity**. Most used: the **Pauling scale** (F = 4.0). It **increases across a period** and **decreases down a group**, and is **inversely related to metallic** character.",
    },
    {
      term: "Valence and oxides",
      text: "Valence of representative elements = number of outer electrons, or **eight minus** that number. **Left: basic oxides** (Na2O gives NaOH); **right: acidic oxides** (Cl2O7 gives HClO4); centre: **amphoteric** (Al2O3, As2O3) or neutral (CO, NO, N2O). Transition elements show variable valence.",
    },
    {
      term: "Anomalous second period",
      text: "The first member of each s- and p-block group (Li, Be, B to F) differs from the rest: **small size**, high charge/radius ratio, high electronegativity, and only **four valence orbitals** (2s, 2p), so **maximum covalency 4**. Li and Be resemble Mg and Al: the **diagonal relationship**.",
    },
  ],
  formulas: [
    { label: "First ionization enthalpy", latex: "\\text{X(g)} \\rightarrow \\text{X}^+\\text{(g)} + e^- \\qquad \\Delta_i H > 0" },
    { label: "Electron gain enthalpy", latex: "\\text{X(g)} + e^- \\rightarrow \\text{X}^-\\text{(g)} \\qquad \\Delta_{eg} H" },
  ],
  derivations: [
    {
      title: "Give the IUPAC name and symbol for the element with atomic number 120",
      steps: [
        "Split the number into digits: **1, 2, 0**.",
        "Use the roots: 1 = **un**, 2 = **bi**, 0 = **nil**, then add **-ium**: **unbinilium**.",
        "Symbol from the first letters of the roots: **Ubn**.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Variation of atomic radius with atomic number across the second period (Fig. 3.4)",
      labels: ["Li to F", "atomic radius decreases", "effective nuclear charge increases"],
    },
    {
      title: "First ionization enthalpies across period 2 and down group 1 (Fig. 3.6)",
      labels: ["rise from Li to Ne", "dip at B (2p)", "dip at O (paired 2p)", "fall down Li to Cs"],
    },
    {
      title: "Division of elements into s-, p-, d- and f-blocks (Fig. 3.3)",
      labels: ["s-block (Groups 1-2)", "p-block (Groups 13-18)", "d-block (Groups 3-12)", "f-block (lanthanoids, actinoids)"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Ionization enthalpy of B and O",
      body: "B is **lower** than Be, and O is **lower** than N, against the general rise across the period.",
    },
    {
      title: "Most negative electron gain enthalpy",
      body: "**Chlorine**, not fluorine: F's small 2p shell repels the added electron.",
    },
    {
      title: "Electron gain enthalpy and electronegativity confused",
      body: "**Electron gain enthalpy** is a measurable energy for an **isolated** atom; **electronegativity** is a relative tendency of a **bonded** atom.",
    },
    {
      title: "Isoelectronic sizes",
      body: "For O²⁻, F⁻, Na⁺, Mg²⁺ (10 electrons each), size **falls as nuclear charge rises**: O²⁻ > F⁻ > Na⁺ > Mg²⁺.",
    },
    {
      title: "Mendeleev used atomic number",
      body: "**Mendeleev:** atomic **weights**. The **modern** law (after Moseley) uses atomic **numbers**.",
    },
  ],
};

export default sheet;
