import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_DF_GENERAL_NOTE: SubtopicNote = {
  subtopicName: "General Properties of the Transition Elements (d-Block)",
  title: "Transition Metal Properties: Bonding, Oxidation States, Magnetism, Colour",
  oneLineDefinition:
    "Partly filled (n−1)d orbitals explain most of what transition metals do: strong metallic bonding and high enthalpies of atomisation, many oxidation states, paramagnetism and coloured ions.",
  whyItMatters:
    "8 questions: one from 2023, two from 2024, four from 2025 and one from 2026. Written answers ask why transition metals show variable oxidation states and form coloured ions (2024), and why their enthalpies of atomisation are high, why Cr²⁺ is reducing and Mn³⁺ oxidising, and two characteristics of interstitial compounds (2025). The one-mark parts ask the colour of Ni²⁺ (2023), to pick the transition element from a list (2025) and a true or false on the magnetic moment of the divalent ion of element 25 (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcdf-metal-bond",
      name: "Metallic bonding, atomisation and interstitial compounds",
      intuition:
        "A transition metal atom gives both its ns electrons and its unpaired (n−1)d electrons to the metallic bond. More bonding electrons hold the atoms together more tightly, so more energy is needed to pull the metal apart into free atoms.",
      definition:
        "- **Enthalpy of atomisation:** the enthalpy needed to break the metal into free gaseous atoms. It measures how strong the metallic bonding is.\n" +
        "- **Why it is high:** besides the ns electrons, the unpaired (n−1)d electrons take part in metallic bonding, so the interatomic attraction is strong. The values peak near the middle of each series, where one unpaired electron sits in each d orbital.\n" +
        "- Zinc (\\(3d^{10}4s^2\\)) has no unpaired d electron and has the lowest value in the 3d series, \\(126\\ \\text{kJ mol}^{-1}\\). The 4d and 5d metals have higher values than the 3d metals.\n" +
        "- **Interstitial compounds:** small atoms such as H, C or N trapped in the holes of a metal's crystal lattice (TiC, Mn₄N, Fe₃H). They are usually non-stoichiometric, neither typically ionic nor covalent.\n" +
        "- **Spotting a transition element:** look for a partly filled d subshell. Ti, V, Fe and Ni qualify; Na, K and Cs are s-block metals.",
      table: {
        columns: ["Fact", "Explanation or detail"],
        rows: [
          {
            cells: ["High enthalpy of atomisation", "Unpaired (n−1)d electrons add to the metallic bonding"],
            noteAmber: "Board 2025 asked why the transition elements exhibit higher enthalpies of atomisation.",
          },
          { cells: ["Hard metals with high melting points", "The same strong metallic bonding (Zn, Cd and Hg are the soft exceptions)"] },
          { cells: ["Lowest value at zinc", "Full 3d¹⁰: no unpaired d electron for bonding"] },
          { cells: ["Interstitial compounds", "Melting points above the pure metal, very hard, keep metallic conductivity, chemically inert"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does zinc have the lowest enthalpy of atomisation in the 3d series?", answer: "Its 3d subshell is full (3d¹⁰), so no unpaired d electrons add to the metallic bonding" },
        { prompt: "Give one example of an interstitial compound.", answer: "TiC (or Mn₄N, Fe₃H)" },
        { prompt: "Which of these is a transition element: calcium, chromium or barium?", answer: "Chromium (3d⁵4s¹, a partly filled d subshell)" },
      ],
      pyqExampleId: "bd9e8537-60c1-4ae3-a4af-f9bf9a6c4a38",
      traps: [
        {
          title: "Explaining atomisation by atomic size",
          body: "The mark is for the unpaired d electrons that join the metallic bonding. \"Small atoms\" alone does not answer why.",
        },
        {
          title: "Calling interstitial compounds ionic",
          body: "They are neither typically ionic nor covalent, and usually non-stoichiometric. Their two marks go for the properties: high melting point, hardness, metallic conductivity, chemical inertness.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcdf-ox-redox",
      name: "Variable oxidation states and the d⁴ pair Cr²⁺ and Mn³⁺",
      intuition:
        "The (n−1)d and ns levels are nearly equal in energy, so a metal can give away two electrons, three or more without a big jump in cost. An ion also tends to move to whichever neighbouring state has the more stable d count.",
      definition:
        "- **Why variable:** the (n−1)d and ns electrons have nearly the same energy, so different numbers of them can be lost or shared in bonding.\n" +
        "- The most states come near the middle of the series: Mn shows every state from +2 to +7. The ends show few, because Sc has too few electrons and Zn too many d electrons.\n" +
        "- **Reducing or oxidising?** An ion that reaches a more stable configuration by LOSING an electron is a reducing agent; one that reaches it by GAINING an electron is an oxidising agent.\n" +
        "- **Cr²⁺ (\\(d^4\\)) becomes Cr³⁺ (\\(d^3\\)):** \\(d^3\\) has a half-filled \\(t_{2g}\\) level, very stable in water, so Cr²⁺ is reducing.\n" +
        "- **Mn³⁺ (\\(d^4\\)) becomes Mn²⁺ (\\(d^5\\)):** the half-filled \\(d^5\\) has extra stability, so Mn³⁺ is oxidising.",
      table: {
        columns: ["Ion", "Configuration", "Changes to", "Behaviour"],
        rows: [
          { cells: ["Cr²⁺", "3d⁴", "Cr³⁺, 3d³ (half-filled t₂g level)", "Reducing"] },
          {
            cells: ["Mn³⁺", "3d⁴", "Mn²⁺, 3d⁵ (half-filled d subshell)", "Oxidising"],
            noteAmber: "Board 2025 asked why these two d⁴ ions behave in opposite ways.",
          },
          { cells: ["Fe²⁺", "3d⁶", "Fe³⁺, 3d⁵ (half-filled d subshell)", "Reducing (easily oxidised)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which element of the 3d series shows the largest number of oxidation states?", answer: "Manganese, every state from +2 to +7" },
        { prompt: "Which is the stronger reducing agent, Cr²⁺ or Fe²⁺?", answer: "Cr²⁺: losing one electron gives Cr³⁺, d³ with a stable half-filled t₂g level" },
        { prompt: "Why does scandium show only the +3 state?", answer: "It has only three electrons beyond argon (3d¹4s²) to lose" },
      ],
      pyqExampleId: "880ef1ce-11dd-48aa-90aa-7f8042b24b9d",
      traps: [
        {
          title: "Judging by the starting ion",
          body: "Cr²⁺ and Mn³⁺ have the same \\(d^4\\) count. The answer turns on what each BECOMES: \\(d^3\\) for Cr³⁺ and \\(d^5\\) for Mn²⁺.",
        },
        {
          title: "Sending Mn³⁺ up to Mn⁴⁺",
          body: "An oxidising agent gains electrons. Mn³⁺ goes DOWN to Mn²⁺, which is why it oxidises other substances.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcdf-mu-spin",
      name: "Spin-only magnetic moment",
      intuition:
        "Every unpaired electron acts like a tiny bar magnet. Count the unpaired electrons in the ion, put the count into one formula and you have its magnetic moment.",
      definition:
        "- **Paramagnetic:** attracted by a magnetic field, because of unpaired electrons. **Diamagnetic:** all electrons paired; weakly repelled.\n" +
        "- For ions of the first series the orbital contribution is quenched, so the moment depends only on n, the number of unpaired electrons.\n" +
        "- One unpaired electron gives 1.73 BM, and the moment rises as n rises.\n" +
        "- Order of work: atomic number, then element, then the ion's configuration, then unpaired electrons (one per d orbital up to five), then \\(\\mu\\).",
      formula: {
        label: "Spin-only magnetic moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of unpaired electrons" },
          { symbol: "\\(\\mu\\)", meaning: "magnetic moment in Bohr magnetons (BM)" },
        ],
      },
      authoredExample: {
        prompt: "Calculate the spin-only magnetic moment of the trivalent ion of the element with atomic number 23.",
        steps: [
          "Z = 23 is vanadium, \\([\\text{Ar}]\\,3d^3 4s^2\\).",
          "V³⁺ is \\([\\text{Ar}]\\,3d^2\\): two electrons in two separate d orbitals, so n = 2.",
          "\\(\\mu = \\sqrt{2(2+2)} = \\sqrt{8}\\).",
          "\\(\\mu \\approx 2.83\\) BM.",
        ],
        answer: "About 2.83 BM",
      },
      selfCheckExample: {
        prompt: "A 3d ion has a spin-only magnetic moment of 3.87 BM. How many unpaired electrons does it have?",
        steps: ["\\(n(n+2) = 3.87^2 \\approx 15\\), and \\(3 \\times 5 = 15\\)."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Is Sc³⁺ paramagnetic or diamagnetic?", answer: "Diamagnetic: 3d⁰, no unpaired electron" },
        { prompt: "Find the spin-only magnetic moment of Cu²⁺ (Z = 29).", answer: "3d⁹, one unpaired electron: \\(\\sqrt{3} \\approx 1.73\\) BM" },
        { prompt: "Which has the larger magnetic moment, Fe²⁺ or Fe³⁺?", answer: "Fe³⁺: 3d⁵ with five unpaired electrons, against four in Fe²⁺ (3d⁶)" },
      ],
      pyqExampleId: "34e2ded1-46f2-44ca-945b-d554a72fbd31",
      traps: [
        {
          title: "Putting all the d electrons into the formula",
          body: "n counts UNPAIRED electrons only. Co²⁺ is \\(3d^7\\) but has n = 3, so \\(\\mu = \\sqrt{15} \\approx 3.87\\) BM.",
        },
        {
          title: "Using the atom instead of the ion",
          body: "When the question names an ion, remove its electrons first. The divalent ion of element 26 is Fe²⁺, \\(3d^6\\), with four unpaired electrons.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcdf-dd-colour",
      name: "Why transition metal ions are coloured",
      intuition:
        "White light falls on the solution. The ion's d electrons swallow one band of colour to jump between d orbitals, and your eye sees the colours that are left.",
      definition:
        "- In a compound or a solution, the ligands (water molecules, for ions in water) split the five d orbitals into groups of slightly different energy.\n" +
        "- An electron in a **partly filled** d subshell absorbs visible light and jumps to a higher d orbital: a **d-d transition**.\n" +
        "- The colour seen is the **complementary** colour of the light absorbed.\n" +
        "- \\(d^0\\) ions (Sc³⁺, Ti⁴⁺) and \\(d^{10}\\) ions (Zn²⁺) have no d-d transition, so they are colourless.\n" +
        "- A full \"why coloured\" answer has three steps: partly filled d orbitals, a d-d transition by absorbing visible light, the complementary colour seen.",
      table: {
        columns: ["Ion", "Configuration", "Colour in water"],
        rows: [
          { cells: ["Ti³⁺", "3d¹", "Purple"] },
          { cells: ["V³⁺", "3d²", "Green"] },
          { cells: ["Mn²⁺", "3d⁵", "Pink"] },
          { cells: ["Fe³⁺", "3d⁵", "Yellow"] },
          { cells: ["Co²⁺", "3d⁷", "Pink"] },
          { cells: ["Ni²⁺", "3d⁸", "Green"], noteAmber: "Board 2023 asked the colour of Ni²⁺ as a blank." },
          { cells: ["Cu²⁺", "3d⁹", "Blue"] },
          { cells: ["Zn²⁺", "3d¹⁰", "Colourless"], noteAmber: "Board 2024 asked why transition metals form coloured ions." },
        ],
      },
      practiceSet: [
        { prompt: "Why is Ti⁴⁺ colourless while Ti³⁺ is purple?", answer: "Ti⁴⁺ is 3d⁰ with no d electron to jump; Ti³⁺ is 3d¹ and absorbs visible light in a d-d transition" },
        { prompt: "What is the colour of Fe³⁺ ions in water?", answer: "Yellow" },
      ],
      pyqExampleId: "bd63a15b-9346-4055-9695-9379930ef222",
      traps: [
        {
          title: "Naming the colour absorbed",
          body: "The colour you see is the COMPLEMENTARY colour of the light the ion absorbs, not the absorbed colour itself.",
        },
        {
          title: "Ni²⁺ as blue",
          body: "Ni²⁺ in water is green; Cu²⁺ is the blue one. One-word blanks test the colours of the common ions, so learn the table.",
        },
      ],
    },
  ],
};
