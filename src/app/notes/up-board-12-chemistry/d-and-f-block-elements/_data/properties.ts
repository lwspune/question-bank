import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_DF_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "General Properties of the Transition Elements (d-Block)",
  title: "Properties of the Transition Elements, With the Reasons",
  oneLineDefinition:
    "Hardness, melting points, size and ionisation enthalpy; variable oxidation states and which ions oxidise or reduce; paramagnetism and the spin-only formula; coloured ions; and catalysis, complexes, interstitial compounds and alloys, each with the reason the paper wants.",
  whyItMatters:
    "50 questions, half the chapter, set in every UP paper from 2023 to 2026. Thirteen are one-mark MCQs: what makes an ion coloured and which ion is colourless (2023, 2025, 2026), magnetic moment and paramagnetic ions (2025, 2026), and the common oxidation states of manganese (2025). The written parts are mostly \"give reasons\": why the compounds are coloured (2023, 2025, 2026), why they are paramagnetic (2023 to 2026), why the oxidation states vary (2023, 2026), why the metals are good catalysts (2024, 2026), why Cr²⁺ reduces and Mn³⁺ oxidises (2025), and in 2025 the colours of Zn²⁺, Cu²⁺, Cu⁺ and Fe²⁺ in water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcdf-physical",
      name: "Hardness, melting point, size and ionisation enthalpy",
      intuition:
        "In most metals only the outer s electrons hold the atoms together. In a transition metal the unpaired inner d electrons join in, so the metallic bond is much stronger. That one idea explains why these metals are hard, hard to melt and hard to turn into vapour, and why zinc, with no unpaired d electron, is the soft one.",
      definition:
        "- **Hard, high melting, low volatility:** electrons from \\((n-1)d\\) as well as \\(ns\\) take part in metallic bonding. The more unpaired d electrons, the stronger the bonding and the higher the enthalpy of atomisation. Zn, Cd and Hg (\\(d^{10}\\)) are the exceptions: soft and comparatively volatile.\n" +
        "- **Enthalpy of atomisation** (first series, kJ mol⁻¹): V 515 near the top, Mn 281 low, Zn 126 the lowest.\n" +
        "- **Atomic radius across a series:** falls at first, then changes very little. Each new electron goes into the inner \\((n-1)d\\) subshell and shields the outer electrons poorly, so the rising nuclear charge pulls them in; as d electrons build up, their shielding balances the extra charge.\n" +
        "- **Ions** of the same charge get smaller across a series.\n" +
        "- **Down a group:** 4d atoms are larger than 3d, but 5d atoms are almost the same size as 4d (Zr 160 pm, Hf 159 pm) because of the lanthanoid contraction.\n" +
        "- **Ionisation enthalpy** rises only slowly and irregularly across a series, because the added electron goes into an inner subshell. The second for Cr and Cu is high (Cr⁺ is \\(d^5\\), Cu⁺ is \\(d^{10}\\)); the third for Mn is high (Mn²⁺ is \\(d^5\\)).",
      table: {
        columns: ["Paper asks", "Reason to write"],
        rows: [
          {
            cells: ["Transition metals are hard and less volatile", "Unpaired (n−1)d electrons join the ns electrons in metallic bonding, so the bonds are strong and the enthalpy of atomisation high"],
            noteAmber: "Board 2026 asked this as a 2-mark \"explain\", with the exceptions.",
            pyqExampleId: "f8d41342-908c-49f5-b85a-30d83414539b",
          },
          { cells: ["Zn, Cd and Hg are soft with low melting points", "d¹⁰: no unpaired d electron takes part in metallic bonding"] },
          {
            cells: ["Atomic radii change little across a series", "The added electron enters an inner d subshell; its poor shielding and the rising nuclear charge nearly balance"],
            pyqExampleId: "7543cc65-38ed-43d0-acd1-d463152079e6",
          },
          { cells: ["Zr and Hf have almost the same radius", "Lanthanoid contraction: the 4f electrons filled before hafnium shield poorly and cancel the expected increase in size"] },
          { cells: ["Ionisation enthalpy rises only slowly across a series", "The added electron enters the inner (n−1)d subshell, which shields the outer ns electrons and offsets the rise in nuclear charge"] },
        ],
        caption: "Board 2024 set a short note on the change of atomic size, ionic size and ionisation enthalpy across a series: write all three rows, each with its reason.",
      },
      selfCheckExample: {
        prompt: "Which has the higher enthalpy of atomisation, vanadium (3d³4s²) or zinc (3d¹⁰4s²)? Give the reason.",
        steps: [
          "Vanadium has three unpaired 3d electrons that join the metallic bonding.",
          "Zinc has a full 3d subshell, so only its two 4s electrons bond.",
        ],
        answer: "Vanadium (515 against 126 kJ mol⁻¹), because more electrons take part in its metallic bonding",
      },
      practiceSet: [
        { prompt: "Which metal of the first transition series has the lowest enthalpy of atomisation?", answer: "Zinc" },
        { prompt: "Why is the third ionisation enthalpy of manganese very high?", answer: "Mn²⁺ is 3d⁵; removing a third electron breaks a stable half-filled set" },
        { prompt: "How does the radius of ions of the same charge change across the first series?", answer: "It decreases slowly as the atomic number increases" },
      ],
      pyqExampleId: "f8d41342-908c-49f5-b85a-30d83414539b",
      traps: [
        {
          title: "Forgetting the d electrons in the bonding",
          body: "\"Strong metallic bonding\" alone is thin. Say that the unpaired (n−1)d electrons take part in it as well as the ns electrons: that is the mark.",
        },
        {
          title: "Saying the radius keeps falling across the series",
          body: "It falls at first and then stays nearly constant. A short note that says \"decreases steadily\" misses the second half of the trend and its reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcdf-oxstates",
      name: "Variable oxidation states",
      intuition:
        "The (n−1)d and ns electrons of a transition metal are so close in energy that the metal can use one, two, three or more of them in bonding. So it shows several oxidation states, usually one unit apart. The most states appear in the middle of the series, where there are the most electrons to give.",
      definition:
        "- **Reason:** the \\((n-1)d\\) and \\(ns\\) orbitals have nearly the same energy, so electrons from both can be lost or shared. Different numbers of them give oxidation states differing by one (Fe +2, +3; Cu +1, +2).\n" +
        "- **Manganese** shows every state from +2 to +7: +2 (Mn²⁺, \\(d^5\\)), +4 (MnO₂), +6 (manganate) and +7 (permanganate).\n" +
        "- Up to manganese the highest state equals the number of 4s plus 3d electrons: Ti +4, V +5, Cr +6, Mn +7.\n" +
        "- **Ends of the series:** scandium shows only +3 and zinc only +2.\n" +
        "- **Highest states in oxides and fluorides:** oxygen and fluorine are small and very electronegative. Fluorine stabilises high states by high lattice energy or high bond enthalpy (VF₅, CrF₆). Oxygen does it better because it forms multiple bonds to the metal: the highest manganese fluoride is MnF₄, but Mn reaches +7 in Mn₂O₇.",
      table: {
        columns: ["Paper asks", "Answer and reason"],
        rows: [
          {
            cells: ["Transition metals show variable valency", "(n−1)d and ns electrons are close in energy; different numbers of them take part in bonding"],
            noteAmber: "Board 2023 and 2026 asked this as a reason question.",
            pyqExampleId: "ac956b0e-daa3-4f71-802b-6aae2ac0e8fe",
          },
          {
            cells: ["The 3d element with no variable oxidation state", "Scandium: only +3, which leaves it with the argon core"],
            pyqExampleId: "db88b3a0-231d-48fd-8d0b-4376e5889dc0",
          },
          { cells: ["Configuration giving the highest oxidation state", "3d⁵4s² (manganese): all seven electrons can be used, so +7"] },
          { cells: ["Most common oxidation states of manganese", "+2 and +7 (as in MnSO₄ and KMnO₄); +4 in MnO₂ is also common"] },
          {
            cells: ["Highest oxidation states occur in oxides and fluorides", "O and F are small and highly electronegative; oxygen also forms multiple bonds to the metal"],
            pyqExampleId: "7c93a29e-9f09-4b12-85e1-c1a7aaab9dae",
          },
        ],
        caption: "After manganese the higher states become less stable, so the typical states are Fe +2 and +3, Co +2 and +3, Ni +2, Cu +1 and +2, and Zn +2.",
      },
      selfCheckExample: {
        prompt: "What is the highest oxidation state of vanadium (Z = 23, [Ar]3d³4s²)? Give the reason.",
        steps: [
          "Vanadium has three 3d and two 4s electrons, all close in energy.",
          "Using all five in bonding gives +5, as in V₂O₅.",
        ],
        answer: "+5, from its three 3d and two 4s electrons",
      },
      practiceSet: [
        { prompt: "Which oxidation states of iron are common in its compounds?", answer: "+2 and +3" },
        { prompt: "Which is the only oxidation state of zinc?", answer: "+2" },
        { prompt: "In which compound does manganese show +7 with oxygen, though its highest fluoride is MnF₄?", answer: "Mn₂O₇ (also KMnO₄)" },
      ],
      pyqExampleId: "ac956b0e-daa3-4f71-802b-6aae2ac0e8fe",
      traps: [
        {
          title: "Leaving out the energy of the orbitals",
          body: "\"They have many electrons\" is not the reason. Write that (n−1)d and ns electrons have nearly the same energy, so both take part in bonding.",
        },
        {
          title: "Giving fluorine as the better stabiliser",
          body: "Oxygen stabilises the highest states better, because it forms multiple bonds with the metal. Manganese is +7 in Mn₂O₇ but only +4 in MnF₄.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcdf-redox",
      name: "Which ions oxidise and which reduce",
      intuition:
        "An ion that is one electron away from a half-filled d⁵ set, or from the stable d³ set of chromium(III) in water, will move towards it. If getting there means giving away an electron, the ion is a reducing agent. If it means taking one, the ion is an oxidising agent.",
      definition:
        "- **Cr²⁺ (\\(d^4\\)) is reducing:** it gives an electron to become Cr³⁺ (\\(d^3\\)), which has a half-filled \\(t_{2g}\\) level in water. \\(E^\\circ(\\text{Cr}^{3+}/\\text{Cr}^{2+}) = -0.41\\) V.\n" +
        "- **Mn³⁺ (\\(d^4\\)) is oxidising:** it takes an electron to become Mn²⁺ (\\(d^5\\)), half-filled and extra stable. \\(E^\\circ(\\text{Mn}^{3+}/\\text{Mn}^{2+}) = +1.57\\) V.\n" +
        "- **Mn²⁺ is more stable than Mn³⁺** for the same reason: \\(d^5\\) against \\(d^4\\).\n" +
        "- **Fe²⁺ (\\(d^6\\)) is reducing:** losing one electron gives Fe³⁺, the stable \\(d^5\\). \\(E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\) V.\n" +
        "- Co³⁺ (\\(E^\\circ = +1.97\\) V) and Mn³⁺ are the strongest oxidising agents among the 3d M³⁺ ions.\n" +
        "- The more negative \\(E^\\circ(\\text{M}^{3+}/\\text{M}^{2+})\\), the stronger M²⁺ is as a reducing agent; the more positive, the stronger M³⁺ is as an oxidising agent.",
      table: {
        columns: ["Ion", "d configuration", "Changes to", "Behaviour"],
        rows: [
          {
            cells: ["Cr²⁺", "d⁴", "Cr³⁺ (d³, half-filled t₂g)", "Reducing agent"],
            noteAmber: "Board 2025 asked why Cr²⁺ reduces while Mn³⁺ oxidises although both are d⁴.",
            pyqExampleId: "db4ebad9-5a13-49e8-9d13-5f6a71cfe885",
          },
          { cells: ["Mn³⁺", "d⁴", "Mn²⁺ (d⁵, half-filled)", "Oxidising agent"] },
          { cells: ["Fe²⁺", "d⁶", "Fe³⁺ (d⁵, half-filled)", "Reducing agent"] },
          {
            cells: ["Mn²⁺", "d⁵", "Does not change readily", "Stable"],
            pyqExampleId: "fd3ad786-cd74-4c8c-a16a-7aec6251c8ad",
          },
        ],
        caption: "In every row the reason names the configuration the ion reaches. Write it in the answer.",
      },
      selfCheckExample: {
        prompt: "Which is the stronger reducing agent, Cr²⁺ or Fe²⁺? Use E°(M³⁺/M²⁺): Cr −0.41 V, Fe +0.77 V.",
        steps: [
          "The more negative E°(M³⁺/M²⁺), the more readily M²⁺ is oxidised to M³⁺.",
          "−0.41 V is more negative than +0.77 V.",
        ],
        answer: "Cr²⁺",
      },
      practiceSet: [
        { prompt: "Why is Fe³⁺ more stable than Fe²⁺?", answer: "Fe³⁺ is 3d⁵, a half-filled set; Fe²⁺ is 3d⁶" },
        { prompt: "Co³⁺ in water is a strong oxidising agent. Into which ion does it change?", answer: "Co²⁺" },
        { prompt: "Which d⁴ ion is an oxidising agent, Cr²⁺ or Mn³⁺?", answer: "Mn³⁺" },
      ],
      pyqExampleId: "db4ebad9-5a13-49e8-9d13-5f6a71cfe885",
      traps: [
        {
          title: "Swapping the two d⁴ ions",
          body: "Cr²⁺ GIVES an electron (reducing) and Mn³⁺ TAKES one (oxidising). Write the configuration each reaches, d³ for chromium(III) and d⁵ for manganese(II), or the reason is incomplete.",
        },
        {
          title: "Calling Mn²⁺ an oxidising agent",
          body: "Mn²⁺ is d⁵ and stable; it is Mn³⁺ that oxidises. If a printed question says Mn²⁺ oxidises, answer for Mn³⁺ and say why.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcdf-magnetic",
      name: "Paramagnetism and the spin-only formula",
      intuition:
        "Each unpaired electron spins like a tiny magnet, so an ion with unpaired electrons is pulled into a magnetic field. Paired electrons cancel each other. The more unpaired electrons an ion has, the larger its magnetic moment.",
      definition:
        "- **Paramagnetic** substances are attracted by a magnetic field; **diamagnetic** ones are repelled. Paramagnetism comes from unpaired electrons, each with a magnetic moment from its spin and orbital motion.\n" +
        "- Most transition metal ions have partly filled d orbitals with unpaired electrons, so they and most of their compounds are paramagnetic.\n" +
        "- For the first series the orbital part is quenched, so the moment depends only on \\(n\\), the number of unpaired electrons: the spin-only formula below. One unpaired electron gives 1.73 BM.\n" +
        "- Ions with \\(d^0\\) (Sc³⁺, Ti⁴⁺) or \\(d^{10}\\) (Zn²⁺, Cu⁺) have no unpaired electron and are diamagnetic.\n" +
        "- **Values to know:** \\(n = 1\\): 1.73 BM; 2: 2.83; 3: 3.87; 4: 4.90; 5: 5.92.\n" +
        "- **MCQ method:** write each ion's d count, convert to unpaired electrons, and pick the largest. Two different ions can tie: d⁴ and d⁶ both have 4.",
      formula: {
        label: "Spin-only magnetic moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
        symbols: [
          { symbol: "\\(\\mu\\)", meaning: "magnetic moment in Bohr magnetons (BM)" },
          { symbol: "\\(n\\)", meaning: "number of unpaired electrons" },
        ],
      },
      authoredExample: {
        prompt: "Which is more paramagnetic, Ti³⁺ (Z = 22) or V²⁺ (Z = 23)? Calculate the spin-only moment of each.",
        steps: [
          "Given: \\(\\text{Ti}^{3+}\\): \\(22 - 18 - 3 = 1\\), so \\(3d^1\\), \\(n = 1\\). \\(\\text{V}^{2+}\\): \\(23 - 18 - 2 = 3\\), so \\(3d^3\\), \\(n = 3\\).",
          "Formula: \\(\\mu = \\sqrt{n(n+2)}\\) BM.",
          "Ti³⁺: \\(\\mu = \\sqrt{1 \\times 3} = \\sqrt{3} = 1.73\\) BM.",
          "V²⁺: \\(\\mu = \\sqrt{3 \\times 5} = \\sqrt{15} = 3.87\\) BM.",
          "More unpaired electrons give the larger moment.",
        ],
        answer: "V²⁺ (3.87 BM against 1.73 BM for Ti³⁺)",
      },
      selfCheckExample: {
        prompt: "An ion of the first transition series has a spin-only moment of 2.83 BM. How many unpaired electrons does it have?",
        steps: [
          "\\(\\sqrt{n(n+2)} = 2.83\\), so \\(n(n+2) = 8\\) (since \\(2.83^2 \\approx 8\\)).",
          "\\(n = 2\\) gives \\(2 \\times 4 = 8\\).",
        ],
        answer: "Two unpaired electrons",
      },
      practiceSet: [
        { prompt: "Is Sc³⁺ (Z = 21) paramagnetic or diamagnetic?", answer: "Diamagnetic: it is 3d⁰" },
        { prompt: "Calculate the spin-only magnetic moment of Fe³⁺ (Z = 26).", answer: "3d⁵, n = 5: \\(\\mu = \\sqrt{35} = 5.92\\) BM" },
        { prompt: "Why is Cu⁺ diamagnetic?", answer: "It is 3d¹⁰ with no unpaired electron" },
      ],
      pyqExampleId: "e5626eed-918c-4634-a732-d384089db93e",
      traps: [
        {
          title: "Putting every d electron into n",
          body: "n is the number of UNPAIRED electrons. A d⁶ ion has six d electrons but four unpaired, so \\(\\mu = \\sqrt{4 \\times 6}\\), not \\(\\sqrt{6 \\times 8}\\).",
        },
        {
          title: "Missing a tie in an MCQ",
          body: "d⁴ and d⁶ ions both have four unpaired electrons and the same moment, 4.90 BM. The 2025 and 2026 papers printed MCQs in which two choices were equally right; work out every option before you mark one.",
        },
        {
          title: "Writing the answer without the unit",
          body: "A magnetic moment is in Bohr magnetons. Write BM after the number.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcdf-colour",
      name: "Coloured ions and the d-d transition",
      intuition:
        "Surrounding ligands split the five d orbitals into a lower and a higher set. A d electron can jump from the lower to the higher set by absorbing light of one colour from the visible region; we see the colour that is left. With no d electron, or with all ten in place, no jump is possible and the ion is colourless.",
      definition:
        "- **Reason for colour:** an electron in a partly filled d subshell is excited from a lower energy d orbital to a higher one (a **d-d transition**) by absorbing light of a particular frequency in the visible region.\n" +
        "- The colour seen is the **complementary colour** of the light absorbed. The nature of the ligand decides which frequency is absorbed; in water the ligands are water molecules.\n" +
        "- **Colourless ions:** \\(d^0\\) (Sc³⁺, Ti⁴⁺) and \\(d^{10}\\) (Zn²⁺, Cu⁺) have no possible d-d transition.\n" +
        "- **MCQ method:** find the d count of each ion; the one with \\(d^0\\) or \\(d^{10}\\) is colourless, any other is coloured.\n" +
        "- A full reason answer has three parts: partly filled d orbitals, the d-d transition by absorbing visible light, and the complementary colour seen, with one example.",
      table: {
        columns: ["Ion", "Configuration", "Colour in water"],
        rows: [
          { cells: ["Sc³⁺, Ti⁴⁺", "3d⁰", "Colourless"] },
          { cells: ["Ti³⁺", "3d¹", "Purple"] },
          { cells: ["V³⁺", "3d²", "Green"] },
          { cells: ["Cr³⁺", "3d³", "Violet"] },
          { cells: ["Mn²⁺", "3d⁵", "Pink"] },
          {
            cells: ["Fe³⁺", "3d⁵", "Yellow"],
            noteAmber: "Board 2026 asked which of Ti⁴⁺, Fe³⁺, Zn²⁺ and Cu⁺ gives a coloured solution.",
            pyqExampleId: "e1c365b8-3d10-4a3e-841c-a8cff7487a39",
          },
          {
            cells: ["Fe²⁺", "3d⁶", "Green"],
            pyqExampleId: "b0e3ca0c-b5bd-4af5-a044-6f409b7bdb63",
          },
          { cells: ["Co²⁺", "3d⁷", "Pink"] },
          { cells: ["Ni²⁺", "3d⁸", "Green"] },
          {
            cells: ["Cu²⁺", "3d⁹", "Blue"],
            noteAmber: "Board 2025 asked the colours of Zn²⁺, Cu²⁺, Cu⁺ and Fe²⁺ in water, one mark each.",
          },
          { cells: ["Cu⁺", "3d¹⁰", "Colourless"] },
          { cells: ["Zn²⁺", "3d¹⁰", "Colourless"] },
        ],
        caption: "Cu⁺ does not last in water: it changes to Cu²⁺ and copper metal (2Cu⁺ → Cu²⁺ + Cu).",
      },
      selfCheckExample: {
        prompt: "Scandium is a transition element, yet Sc³⁺ salts are colourless. Why?",
        steps: [
          "Sc³⁺ is 3d⁰: there is no d electron.",
          "With no d electron, no d-d transition can take place, so no visible light is absorbed.",
        ],
        answer: "Sc³⁺ has no d electron (3d⁰), so no d-d transition is possible",
      },
      practiceSet: [
        { prompt: "Which is coloured in water, Ti⁴⁺ or V³⁺?", answer: "V³⁺ (3d², green); Ti⁴⁺ is 3d⁰ and colourless" },
        { prompt: "What colour is Ni²⁺ in water?", answer: "Green" },
        { prompt: "Why are copper(I) compounds such as CuCl white?", answer: "Cu⁺ is 3d¹⁰, so no d-d transition is possible" },
      ],
      pyqExampleId: "e1c365b8-3d10-4a3e-841c-a8cff7487a39",
      traps: [
        {
          title: "Naming the absorbed colour as the colour seen",
          body: "The ion absorbs one colour and we see its complementary colour. Hydrated Cu²⁺ absorbs in the red-orange region and looks blue.",
        },
        {
          title: "Calling every copper ion coloured",
          body: "Only Cu²⁺ (3d⁹) is coloured. Cu⁺ is 3d¹⁰ and colourless. The MCQs of 2025 and 2026 turned on exactly this pair.",
        },
        {
          title: "Saying \"unpaired electrons\" without the transition",
          body: "In a written answer, unpaired electrons alone is half a reason. Add that a d electron jumps between d levels by absorbing visible light.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcdf-traits",
      name: "Characteristics of transition elements, catalysis and complexes",
      intuition:
        "A \"write four characteristics\" question is a list of the family traits, each with its cause and an example. Almost every trait comes from the same source: partly filled d orbitals that are close in energy to the outer s orbital.",
      definition:
        "- **Why \"transition\":** they lie in the d-block between the s-block and the p-block, and their properties are transitional between the two.\n" +
        "- **Catalytic activity:** (1) they show variable oxidation states, so they form unstable intermediates with the reactants and give a path of lower activation energy; (2) a solid catalyst surface forms bonds with reactant molecules using its 3d and 4s electrons, which raises the concentration of reactants at the surface and weakens their bonds.\n" +
        "- **Catalysis by a change of oxidation state** (iron(III) with iodide and persulphate): \\(2\\text{Fe}^{3+} + 2\\text{I}^- \\longrightarrow 2\\text{Fe}^{2+} + \\text{I}_2\\), then \\(2\\text{Fe}^{2+} + \\text{S}_2\\text{O}_8^{2-} \\longrightarrow 2\\text{Fe}^{3+} + 2\\text{SO}_4^{2-}\\). The Fe³⁺ is given back.\n" +
        "- **Complex formation:** small size and high charge of the metal ions, and d orbitals available for bonding. Examples: [Fe(CN)₆]³⁻, [Fe(CN)₆]⁴⁻, [Cu(NH₃)₄]²⁺, [PtCl₄]²⁻.\n" +
        "- **Interstitial compounds:** small atoms (H, C, N) trapped in the crystal lattice of the metal, such as TiC, Mn₄N, Fe₃H. They are hard, conduct, have high melting points and are chemically inert.\n" +
        "- **Alloys:** the atomic radii are so close that one metal can take the place of another in the lattice.",
      table: {
        columns: ["Characteristic", "Cause", "Example"],
        rows: [
          { cells: ["Variable oxidation states", "(n−1)d and ns electrons close in energy", "Fe +2, +3; Mn +2 to +7"] },
          { cells: ["Coloured ions", "d-d transitions in partly filled d orbitals", "Cu²⁺ blue, Ni²⁺ green"] },
          { cells: ["Paramagnetism", "Unpaired d electrons", "Mn²⁺, 5.92 BM"] },
          {
            cells: ["Catalytic activity", "Variable oxidation states; bonding of reactants at the surface", "V₂O₅ in the Contact process, finely divided iron in the Haber process, nickel in catalytic hydrogenation"],
            noteAmber: "Board 2024 and 2026 asked why transition metals and their compounds are good catalysts.",
            pyqExampleId: "a6e5ea78-c686-4789-a3a5-0c332f23ec3a",
          },
          { cells: ["Complex formation", "Small, highly charged ions with d orbitals available", "[Cu(NH₃)₄]²⁺"] },
          { cells: ["Interstitial compounds and alloys", "Small atoms fit in the lattice; metal radii are close", "TiC, Fe₃H; brass, steel"] },
          { cells: ["Hard, high melting points", "d electrons take part in metallic bonding", "Iron, chromium"] },
        ],
        caption: "For \"write four characteristics\", give any four rows, each as name, cause and example.",
      },
      selfCheckExample: {
        prompt: "Give the reason why transition metal ions form a large number of complex compounds.",
        steps: [
          "The ions are comparatively small and carry a high charge, so they attract ligands strongly.",
          "They have d orbitals available to accept lone pairs from the ligands.",
        ],
        answer: "Small size, high ionic charge and d orbitals available for bonding",
      },
      practiceSet: [
        { prompt: "Name the catalyst used in the Contact process.", answer: "Vanadium(V) oxide, V₂O₅" },
        { prompt: "What is an interstitial compound? Give one example.", answer: "A compound formed when small atoms such as H, C or N are trapped in the lattice of a metal, for example TiC" },
        { prompt: "Why are the d-block elements called transition elements?", answer: "They lie between the s- and p-blocks and their properties are transitional between the two" },
      ],
      pyqExampleId: "a6e5ea78-c686-4789-a3a5-0c332f23ec3a",
      traps: [
        {
          title: "Listing traits with no reasons",
          body: "In a 3- or 5-mark \"characteristics\" answer, a bare list scores little. Give each trait its cause and one example, as in the table.",
        },
        {
          title: "Giving only one reason for catalysis",
          body: "There are two: variable oxidation states (intermediate compounds) and the surface that holds the reactants. Name both, with one industrial example.",
        },
      ],
    },
  ],
};
