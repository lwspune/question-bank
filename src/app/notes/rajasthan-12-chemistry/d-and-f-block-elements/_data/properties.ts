import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_DF_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "General Properties of the Transition Elements (d-Block)",
  title: "Transition Metal Properties: Magnetic Moment, Colour, Group 12 and Interstitial Compounds",
  oneLineDefinition:
    "Unpaired d electrons decide the magnetic moment and the colour of a transition metal ion and add strength to its metallic bonds; a full d¹⁰ set, as in zinc, removes all three, and the gaps in the metal lattice let small atoms form interstitial compounds.",
  whyItMatters:
    "7 questions: one from 2020, one from 2023, two from 2025 and three from 2026. The written answers ask the spin-only magnetic moment of Cu²⁺ with why Zn, Cd, Hg and Cn are not transition elements and the parts of brass (2023), the moment of Fe²⁺ (2025), and why transition metals form interstitial compounds (2020, with a part on lanthanide radii). The objective parts ask the colourless ion (2025), the ion with the most unpaired electrons, the spin-only formula and a blank on the least enthalpy of atomisation (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcdf-moment-calc",
      name: "Spin-only magnetic moment from unpaired electrons",
      intuition:
        "Each unpaired electron spins like a small magnet. Paired electrons cancel each other out, so only the lone ones count. Find how many d electrons stand alone and one square root gives the moment.",
      definition:
        "- **Paramagnetic:** pulled into a magnetic field, because the substance has unpaired electrons. **Diamagnetic:** every electron paired, so it is pushed out of the field weakly.\n" +
        "- For the first series, the orbital part of the moment is quenched, so only the spin of the unpaired electrons matters.\n" +
        "- **Steps for an ion:** write the atom's configuration from its atomic number, remove the 4s electrons first and then 3d electrons, fill the five d orbitals singly before pairing, count the single electrons as n, and put n into the formula with the unit BM.\n" +
        "- The moment grows as n grows: one unpaired electron gives about 1.7 BM, five give about 5.9 BM.",
      formula: {
        label: "Spin-only magnetic moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of unpaired electrons in the ion" },
          { symbol: "\\(\\mu\\)", meaning: "magnetic moment in Bohr magnetons (BM)" },
        ],
      },
      authoredExample: {
        prompt: "Calculate the spin-only magnetic moment of the Cr³⁺ ion (Z of chromium = 24).",
        steps: [
          "Given: chromium, Z = 24, atom \\([\\text{Ar}]\\,3d^5 4s^1\\).",
          "Cr³⁺ loses the one 4s electron and two 3d electrons: \\([\\text{Ar}]\\,3d^3\\).",
          "Three d electrons sit in three separate d orbitals, so n = 3.",
          "Formula: \\(\\mu = \\sqrt{n(n+2)}\\).",
          "Substitution: \\(\\mu = \\sqrt{3 \\times 5} = \\sqrt{15}\\).",
          "Answer: \\(\\mu \\approx 3.87\\) BM.",
        ],
        answer: "About 3.87 BM",
      },
      selfCheckExample: {
        prompt: "The spin-only magnetic moment measured for a first-series ion is 5.92 BM. Find the number of its unpaired electrons.",
        steps: [
          "\\(n(n+2) = 5.92^2 \\approx 35\\).",
          "\\(5 \\times 7 = 35\\), so n = 5.",
        ],
        answer: "5 unpaired electrons (a d⁵ ion such as Mn²⁺)",
      },
      practiceSet: [
        { prompt: "How many unpaired electrons does Co²⁺ (Z of cobalt = 27) have?", answer: "Three: Co²⁺ is 3d⁷, with two orbitals paired and three single" },
        { prompt: "Is Zn²⁺ paramagnetic or diamagnetic?", answer: "Diamagnetic: Zn²⁺ is 3d¹⁰ with every electron paired" },
        { prompt: "Arrange Sc³⁺, V²⁺ and Mn²⁺ in increasing order of unpaired electrons.", answer: "Sc³⁺ (0) < V²⁺ (3) < Mn²⁺ (5)" },
      ],
      pyqExampleId: "6aa71278-7e69-4b0f-a699-3ae5a824762d",
      traps: [
        {
          title: "Putting every d electron into the formula",
          body: "n is the number of UNPAIRED electrons. Ni²⁺ is \\(3d^8\\) but has only two single electrons, so \\(\\mu = \\sqrt{8} \\approx 2.83\\) BM, not \\(\\sqrt{80}\\).",
        },
        {
          title: "Taking electrons out of 3d first",
          body: "An ion loses its 4s electrons before any 3d electron. Mn²⁺ is \\(3d^5\\), not \\(3d^3 4s^2\\).",
        },
        {
          title: "Dropping the formula or the unit",
          body: "A very short answer on this topic can be the formula alone. Write \\(\\mu = \\sqrt{n(n+2)}\\) BM and say what n stands for; a numerical answer without BM loses its mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcdf-ion-colour",
      name: "Coloured and colourless ions",
      intuition:
        "Water molecules around the ion split its d orbitals into two levels a little apart. A single d electron can hop up by soaking up one colour of visible light, and the solution shows the colours that are left over. With no d electron, or with a full d set, nothing can hop and the solution stays colourless.",
      definition:
        "- **d-d transition:** an electron moves from a lower to a higher d orbital by absorbing light of a frequency in the visible region.\n" +
        "- The colour you see is the **complementary** colour of the light absorbed.\n" +
        "- The ligand decides which frequency is absorbed; for ions in water the ligand is water.\n" +
        "- **Colourless ions:** \\(d^0\\) (Sc³⁺, Ti⁴⁺) and \\(d^{10}\\) (Zn²⁺), because no d-d transition is possible.\n" +
        "- A full \"why coloured\" answer names three things: a partly filled d subshell, the d-d transition by absorbing visible light, and the complementary colour.",
      table: {
        columns: ["Ion", "d count", "Colour in water"],
        rows: [
          { cells: ["Sc³⁺", "3d⁰", "Colourless"] },
          { cells: ["Ti³⁺", "3d¹", "Purple"] },
          { cells: ["V³⁺", "3d²", "Green"] },
          { cells: ["Cr³⁺", "3d³", "Violet"] },
          { cells: ["Fe²⁺", "3d⁶", "Green"] },
          { cells: ["Co²⁺", "3d⁷", "Pink"] },
          { cells: ["Ni²⁺", "3d⁸", "Green"] },
          {
            cells: ["Zn²⁺", "3d¹⁰", "Colourless"],
            noteAmber: "Board 2025 asked which of four ions is colourless in water.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Ti⁴⁺ salts are white but Ti³⁺ salts are coloured. Why?", answer: "Ti⁴⁺ is 3d⁰, so no d electron can make a d-d jump; Ti³⁺ is 3d¹ and absorbs visible light in a d-d transition" },
        { prompt: "What colour is Co²⁺ in water?", answer: "Pink" },
        { prompt: "Which of Sc³⁺ and Cr³⁺ gives a coloured solution?", answer: "Cr³⁺ (3d³, violet); Sc³⁺ is 3d⁰ and colourless" },
      ],
      pyqExampleId: "b122b833-2f62-4f37-841f-63039699e780",
      traps: [
        {
          title: "Thinking only d¹⁰ ions are colourless",
          body: "A \\(d^0\\) ion such as Sc³⁺ or Ti⁴⁺ is colourless too. Both ends, no d electron and a full d set, rule out a d-d transition.",
        },
        {
          title: "Naming the absorbed colour",
          body: "The solution shows the complementary colour of the light it absorbs. Write \"complementary\" in a reason answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcdf-group12-bonding",
      name: "Group 12 metals: full d¹⁰ and the weakest metallic bonding",
      intuition:
        "In most transition metals the lone d electrons join the sea of electrons that glues the atoms together. Zinc and its group partners have no lone d electron to lend, so their metal is held together only by the outer s pair. They are softer, melt lower and come apart into atoms most easily.",
      definition:
        "- **Not transition elements:** Zn, Cd, Hg and Cn are \\((n-1)d^{10}ns^2\\) in the atom and \\(d^{10}\\) in their common +2 ion, so neither has an incomplete d subshell.\n" +
        "- **Enthalpy of atomisation:** the heat needed to turn the metal into free gaseous atoms. Transition metals have high values because their unpaired d electrons add to the metallic bonding.\n" +
        "- The values peak near the middle of the series, where the most d electrons are unpaired. **Zinc has the lowest value in the 3d series, 126 kJ mol⁻¹**, because no d electron takes part in bonding.\n" +
        "- **Alloys:** transition metals have similar radii, so they mix readily into hard alloys. With non-transition metals they form brass (copper and zinc) and bronze (copper and tin).",
      table: {
        columns: ["Question asked", "What to write"],
        rows: [
          {
            cells: ["Why are Zn, Cd, Hg and Cn not transition elements?", "Full (n−1)d¹⁰ in the atom and in the common +2 ion"],
            noteAmber: "Board 2023 asked this reason with the moment of Cu²⁺ and the components of brass.",
          },
          {
            cells: ["Least enthalpy of atomisation in the 3d series", "Zinc: no unpaired d electron for metallic bonding"],
            noteAmber: "Board 2026 asked this as a fill in the blank.",
          },
          { cells: ["Why are transition metals hard with high enthalpies of atomisation?", "Unpaired d electrons strengthen the metallic bonds"] },
          { cells: ["Components of brass", "Copper and zinc"] },
          { cells: ["Components of bronze", "Copper and tin"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is mercury not regarded as a transition element?", answer: "Hg is 5d¹⁰6s² and Hg²⁺ is 5d¹⁰: the d subshell is full in the atom and in the common ion" },
        { prompt: "Why do most transition metals have high enthalpies of atomisation?", answer: "Their unpaired d electrons join the s electrons in metallic bonding, so the atoms are held more strongly" },
        { prompt: "Name the two metals in bronze.", answer: "Copper and tin" },
      ],
      pyqExampleId: "edf61f23-9f8f-4ecf-9f45-c91a1b555ff0",
      traps: [
        {
          title: "Saying zinc has the highest value",
          body: "Zinc has the LOWEST enthalpy of atomisation in the 3d series. The highest values come near the middle, where many d electrons are unpaired.",
        },
        {
          title: "Leaving copper out of the transition elements",
          body: "Copper is \\(3d^{10}4s^1\\) as an atom, but its common ion Cu²⁺ is \\(3d^9\\). One common ion with an incomplete d subshell is enough.",
        },
        {
          title: "Mixing up brass and bronze",
          body: "Both contain copper. Brass adds zinc; bronze adds tin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcdf-interstitial",
      name: "Interstitial compounds",
      intuition:
        "Pack oranges in a crate and small gaps are left between them. A metal lattice has such gaps too, and atoms as small as hydrogen, carbon or nitrogen can slip in and stay. The metal keeps its structure but becomes harder and melts higher.",
      definition:
        "- **Why they form:** the crystal lattice of a transition metal has empty spaces (interstitial sites), and small atoms such as H, C or N get trapped in them.\n" +
        "- **Examples:** TiC, Mn₄N, Fe₃H, VH₀.₅₆ and TiH₁.₇.\n" +
        "- They are usually **non-stoichiometric**, and the formulas do not match any normal oxidation state of the metal.\n" +
        "- They are neither typically ionic nor covalent.\n" +
        "- **Four properties:** melting points higher than the pure metal, very hard (some borides come close to diamond), they keep metallic conductivity, and they are chemically inert.",
      table: {
        columns: ["Property", "Interstitial compound"],
        rows: [
          { cells: ["Melting point", "Higher than that of the pure metal"] },
          { cells: ["Hardness", "Very hard"] },
          { cells: ["Electrical conductivity", "Still metallic"] },
          {
            cells: ["Chemical reactivity", "Chemically inert"],
            noteAmber: "Board 2020 asked why transition elements form interstitial compounds.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name two small atoms that are trapped in metal lattices to form interstitial compounds.", answer: "Any two of hydrogen, carbon and nitrogen" },
        { prompt: "Why does a formula such as VH₀.₅₆ not show an oxidation state of vanadium?", answer: "The compound is non-stoichiometric: hydrogen atoms fill only some of the gaps in the lattice, so the ratio is not a whole number" },
        { prompt: "Give two physical properties of interstitial compounds.", answer: "Any two: higher melting point than the metal, very hard, metallic conductivity" },
      ],
      pyqExampleId: "1ca12148-cc12-4d3c-a9cc-0d3417f7817c",
      traps: [
        {
          title: "Calling interstitial compounds ionic",
          body: "The small atoms sit in the gaps of the lattice; no ions are formed in the usual way. They are neither typically ionic nor covalent.",
        },
        {
          title: "Saying they melt lower than the metal",
          body: "Filling the gaps makes the solid harder and raises the melting point above that of the pure metal.",
        },
      ],
    },
  ],
};
