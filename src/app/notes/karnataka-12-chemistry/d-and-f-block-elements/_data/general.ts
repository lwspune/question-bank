import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_DF_GENERAL_NOTE: SubtopicNote = {
  subtopicName: "General Properties of the Transition Elements (d-Block)",
  title: "Transition Metal Properties: Oxidation States, Magnetism, Complexes, Catalysts",
  oneLineDefinition:
    "Partly filled d orbitals, with d and s levels close in energy, give transition metals many oxidation states, paramagnetism, complexes, catalytic power, interstitial compounds and alloys.",
  whyItMatters:
    "7 questions: three from 2024, two from 2025 and two from 2026. The written answers ask why the spin-only moment of Sc³⁺ is zero, why alloys form readily and the structure of the manganate ion (2024, 3 marks), two properties of interstitial compounds (2025, 2 marks), and two reasons for catalytic property with the meaning of interstitial compounds (2026 Exam 2, 3 marks). The Part A items are blanks on why complexes form (2024) and where paramagnetism comes from (2025), and MCQs on amphoteric oxides (2024) and the common oxidation state of element 21 (2026 Exam 1).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacdf-states-oxides",
      name: "Oxidation states and the nature of the oxides",
      intuition:
        "The 3d and 4s electrons sit at almost the same energy, so a transition metal can hand over a few of them or many of them. The more electrons the metal gives up, the more its oxide behaves like a non-metal oxide: basic at the bottom, amphoteric in the middle, acidic at the top.",
      definition:
        "- **Why many states:** the \\((n-1)d\\) and \\(ns\\) electrons have nearly equal energies, so different numbers of them can be lost or shared.\n" +
        "- **Most states in the middle:** manganese shows every state from +2 to +7. The ends show few: scandium has only three electrons beyond argon and loses all three, while zinc keeps its full \\(3d^{10}\\) and shows only +2.\n" +
        "- **Highest state in oxides:** from Sc₂O₃ to Mn₂O₇ the highest oxidation number in the oxide equals the group number.\n" +
        "- **Nature of the oxide:** as the oxidation state rises, the oxide becomes more covalent and more acidic. A low state gives a basic oxide, a middle state an amphoteric one, the top state an acidic one.\n" +
        "- **Amphoteric** means the oxide reacts with acids AND with alkalis. V₂O₅ is amphoteric though mainly acidic; Cr₂O₃ is amphoteric.",
      table: {
        columns: ["Oxide", "Oxidation state of the metal", "Nature"],
        rows: [
          { cells: ["CrO", "+2", "Basic"] },
          { cells: ["Cr₂O₃", "+3", "Amphoteric"] },
          { cells: ["CrO₃", "+6", "Acidic (gives H₂CrO₄ and H₂Cr₂O₇)"] },
          { cells: ["V₂O₃", "+3", "Basic"] },
          { cells: ["V₂O₄", "+4", "Less basic (dissolves in acids as VO²⁺ salts)"] },
          {
            cells: ["V₂O₅", "+5", "Amphoteric, mainly acidic"],
            noteAmber: "Board 2024 asked which pair of oxides is amphoteric.",
          },
          { cells: ["Mn₂O₇", "+7", "Acidic and covalent (gives HMnO₄)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which metal of the 3d series shows the largest number of oxidation states?", answer: "Manganese, every state from +2 to +7" },
        { prompt: "Is chromium(VI) oxide, CrO₃, acidic, basic or amphoteric?", answer: "Acidic: it gives the acids H₂CrO₄ and H₂Cr₂O₇" },
        { prompt: "Why does zinc show only the +2 oxidation state?", answer: "Its 3d subshell is full (3d¹⁰), so it loses only its two 4s electrons" },
      ],
      pyqExampleId: "d9d96381-c6cb-464e-b977-f2ff6134456a",
      traps: [
        {
          title: "One nature for all oxides of a metal",
          body: "Chromium gives a basic oxide (CrO), an amphoteric one (Cr₂O₃) and an acidic one (CrO₃). Read the oxidation state before you name the nature.",
        },
        {
          title: "Taking V₂O₄ for amphoteric",
          body: "Along vanadium the change is basic V₂O₃, less basic V₂O₄, amphoteric V₂O₅. Only the +5 oxide is the amphoteric one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacdf-mu-unpaired",
      name: "Paramagnetism and the spin-only magnetic moment",
      intuition:
        "Each unpaired electron spins like a tiny magnet, and a field pulls on it. Paired electrons cancel each other out. So the whole magnetic answer is a count of the unpaired electrons, put into one formula.",
      definition:
        "- **Paramagnetism** arises from unpaired electrons: such a substance is attracted by a magnetic field. **Diamagnetic** substances have all electrons paired and are repelled.\n" +
        "- For the 3d ions the moment is worked out from the spin only, so it depends only on n, the number of unpaired electrons.\n" +
        "- **Steps:** atomic number, then the atom's configuration, then the ion's configuration (take the 4s electrons off first), then put the d electrons one to an orbital (up to five) and count the unpaired ones, then use the formula.\n" +
        "- An ion with no unpaired electron, such as a \\(d^0\\) or a \\(d^{10}\\) ion, has \\(\\mu = 0\\) and is diamagnetic.",
      formula: {
        label: "Spin-only magnetic moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of unpaired electrons" },
          { symbol: "\\(\\mu\\)", meaning: "magnetic moment in Bohr magnetons (BM)" },
        ],
      },
      authoredExample: {
        prompt: "Calculate the spin-only magnetic moment of Fe²⁺ (atomic number of iron = 26).",
        steps: [
          "Fe (Z = 26) is \\([\\text{Ar}]\\,3d^6 4s^2\\).",
          "Fe²⁺ loses the two 4s electrons: \\([\\text{Ar}]\\,3d^6\\).",
          "Six electrons in five d orbitals: one orbital holds a pair, four hold one each, so n = 4.",
          "\\(\\mu = \\sqrt{4(4+2)} = \\sqrt{24}\\).",
          "\\(\\mu \\approx 4.90\\) BM.",
        ],
        answer: "About 4.90 BM",
      },
      selfCheckExample: {
        prompt: "A divalent 3d ion has a spin-only magnetic moment of 5.92 BM. How many unpaired electrons does it have, and which ion of the series could it be?",
        steps: [
          "\\(n(n+2) = 5.92^2 \\approx 35\\), and \\(5 \\times 7 = 35\\), so n = 5.",
          "Five unpaired electrons means \\(3d^5\\): Mn²⁺ (Z = 25).",
        ],
        answer: "5 unpaired electrons, Mn²⁺",
      },
      practiceSet: [
        { prompt: "Is Zn²⁺ paramagnetic or diamagnetic?", answer: "Diamagnetic: 3d¹⁰, every electron paired" },
        { prompt: "Find the spin-only magnetic moment of Ti³⁺ (Z = 22).", answer: "3d¹, one unpaired electron: \\(\\sqrt{3} \\approx 1.73\\) BM" },
        { prompt: "Which has the larger magnetic moment, Co²⁺ (Z = 27) or Ni²⁺ (Z = 28)?", answer: "Co²⁺: 3d⁷ with three unpaired electrons, against two in Ni²⁺ (3d⁸)" },
      ],
      pyqExampleId: "d81a70bc-00e3-47b3-b1ba-f26ffdc441f2",
      traps: [
        {
          title: "Putting every d electron into the formula",
          body: "n is the number of UNPAIRED electrons. Ni²⁺ has eight d electrons but only two are unpaired, so \\(\\mu = \\sqrt{8} \\approx 2.83\\) BM.",
        },
        {
          title: "Removing 3d electrons before 4s",
          body: "An ion loses its 4s electrons first. Fe²⁺ is \\(3d^6\\), not \\(3d^4 4s^2\\).",
        },
        {
          title: "\"Zero because it has no electrons\"",
          body: "Ti⁴⁺ still has 18 electrons. Its moment is zero because none of them is unpaired (\\(3d^0\\)). Write the configuration and say \"no unpaired electron\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacdf-ligands-catalysts",
      name: "Complex formation and catalytic property",
      intuition:
        "A small, highly charged metal ion with empty d orbitals pulls in ligands and holds them tightly: that is a complex. The same metal can change its oxidation state back and forth and can hold reacting molecules on its surface, and both of these make it a good catalyst.",
      definition:
        "- **Complexes:** the metal ion binds a number of anions or neutral molecules, as in [Fe(CN)₆]³⁻, [Cu(NH₃)₄]²⁺ and [PtCl₄]²⁻.\n" +
        "- **Why so many complexes:** the comparatively small size of the metal ions, their high ionic charge and the availability of d orbitals for bond formation.\n" +
        "- **Catalytic reason 1:** they can adopt several oxidation states, so they pass electrons on and form unstable intermediates.\n" +
        "- **Catalytic reason 2:** they form complexes with the reactants.\n" +
        "- **Catalytic reason 3 (surface):** reactant molecules bond to atoms on the metal surface (3d and 4s electrons are used). This raises the concentration of reactants at the surface and weakens their bonds, so the activation energy is lowered.\n" +
        "- **Example of change of state:** iron(III) catalyses the reaction of iodide with persulphate: \\(2\\text{Fe}^{3+} + 2\\text{I}^- \\rightarrow 2\\text{Fe}^{2+} + \\text{I}_2\\), then \\(2\\text{Fe}^{2+} + \\text{S}_2\\text{O}_8^{2-} \\rightarrow 2\\text{Fe}^{3+} + 2\\text{SO}_4^{2-}\\).",
      table: {
        columns: ["Property", "Reason", "Example"],
        rows: [
          {
            cells: ["Many complex compounds", "Small ions, high ionic charge, d orbitals free for bonding", "[Fe(CN)₆]³⁻, [Cu(NH₃)₄]²⁺"],
            noteAmber: "Board 2024 asked, as a blank, that complexes form because of high ionic charge.",
          },
          {
            cells: ["Catalysis by change of oxidation state", "The ion switches between two states and is given back at the end", "Fe³⁺ for iodide and persulphate"],
            noteAmber: "Board 2026 (Exam 2) asked any two reasons for the catalytic property.",
          },
          { cells: ["Catalysis at a surface", "Reactants bond to the surface, their bonds weaken, activation energy falls", "Finely divided iron (Haber process), nickel (hydrogenation)"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the two equations that show how Fe³⁺ catalyses the reaction between iodide and persulphate ions.", answer: "\\(2\\text{Fe}^{3+} + 2\\text{I}^- \\rightarrow 2\\text{Fe}^{2+} + \\text{I}_2\\); \\(2\\text{Fe}^{2+} + \\text{S}_2\\text{O}_8^{2-} \\rightarrow 2\\text{Fe}^{3+} + 2\\text{SO}_4^{2-}\\)" },
        { prompt: "Give two examples of complex ions of transition metals.", answer: "[Fe(CN)₆]³⁻ and [Cu(NH₃)₄]²⁺ (also [Fe(CN)₆]⁴⁻, [PtCl₄]²⁻)" },
        { prompt: "How does a solid catalyst surface lower the activation energy?", answer: "Reactant molecules bond to the surface atoms, which raises their concentration there and weakens their bonds" },
      ],
      pyqExampleId: "646729b6-fb64-49d3-b011-152ef2f800a5",
      traps: [
        {
          title: "\"Large size\" for complex formation",
          body: "It is the SMALL size of the metal ion, with its high charge and free d orbitals, that lets it hold ligands strongly.",
        },
        {
          title: "One reason when two are asked",
          body: "\"Variable oxidation states\" is one reason. Add a second: complex formation with the reactants, or adsorption at the surface that lowers the activation energy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacdf-trapped-atoms",
      name: "Interstitial compounds and alloys",
      intuition:
        "A metal crystal is a stack of atoms with small gaps between them. Tiny atoms like hydrogen, carbon or nitrogen can slip into those gaps. And because neighbouring transition metals have nearly the same size, one metal's atom can take another's place in the stack, which is why they mix so easily into alloys.",
      definition:
        "- **Interstitial compounds:** formed when small atoms such as H, C or N are trapped inside the crystal lattice of a metal: TiC, Mn₄N, Fe₃H, VH₀.₅₆, TiH₁.₇.\n" +
        "- They are usually **non-stoichiometric**, and neither typically ionic nor covalent. Their formulas do not match any normal oxidation state of the metal.\n" +
        "- **Characteristics:** high melting points, higher than those of the pure metals; very hard (some borides approach diamond); they keep metallic conductivity; they are chemically inert.\n" +
        "- **Alloys:** a solid-solution alloy forms when the metallic radii are within about 15 percent of each other. Transition metals have similar radii, so they form alloys readily. The alloys are hard and often have high melting points.\n" +
        "- **Examples:** steels and stainless steel with Cr, V, W, Mo and Mn; brass (copper and zinc) and bronze (copper and tin).",
      table: {
        columns: ["Point", "Interstitial compounds", "Alloys"],
        rows: [
          {
            cells: ["What it is", "Small H, C or N atoms trapped in the metal lattice", "A blend of metals made by mixing them"],
            noteAmber: "Board 2025 asked any two characteristics of interstitial compounds; 2026 (Exam 2) asked what they are.",
          },
          {
            cells: ["Why transition metals form them", "Their lattices have holes that small atoms fit", "Similar atomic radii, within about 15 percent"],
            noteAmber: "Board 2024 asked why alloys are readily formed by transition metals.",
          },
          { cells: ["Hardness and melting point", "Very hard; melting point above the pure metal", "Hard; often high melting points"] },
          { cells: ["Examples", "TiC, Mn₄N, Fe₃H", "Stainless steel, brass, bronze"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two alloys of a transition metal with a non-transition metal.", answer: "Brass (copper and zinc) and bronze (copper and tin)" },
        { prompt: "Are interstitial compounds usually stoichiometric?", answer: "No, they are usually non-stoichiometric (for example VH₀.₅₆)" },
        { prompt: "How close must two metallic radii be for the metals to form a solid-solution alloy?", answer: "Within about 15 percent of each other" },
      ],
      pyqExampleId: "76c5f457-15d8-4dd7-a1f3-23db762171e2",
      traps: [
        {
          title: "Calling interstitial compounds ionic",
          body: "They are neither typically ionic nor covalent. Write the properties the book lists: high melting point, hardness, metallic conductivity, chemical inertness.",
        },
        {
          title: "Saying they are softer than the metal",
          body: "The trapped atoms make the solid HARDER, with a higher melting point than the pure metal.",
        },
      ],
    },
  ],
};
