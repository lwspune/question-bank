import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_DF_TRANSITION_NOTE: SubtopicNote = {
  subtopicName: "Transition Elements: Configuration and Properties",
  title: "Transition Elements: Configuration and Properties",
  oneLineDefinition:
    "Where the d-block sits, how to write the configurations of its atoms and ions, its oxidation states, the trends in ionisation enthalpy and melting point, and why its ions are coloured.",
  whyItMatters:
    "This page has 10 of the chapter's 20 questions, four of them MODERATE. Three are on configurations (which element is in the first series, an ion's configuration, ranking ions by 3d electrons), three on oxidation states, two on trends in ionisation enthalpy, melting point and the lanthanoid contraction, and two on the colours of ions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcdf-configuration",
      name: "Electronic configurations of atoms and ions",
      intuition:
        "Across a transition series the extra electron goes into the inner d subshell. When an atom forms an ion, though, the outer 4s electrons leave first, even though they were filled first. Two atoms break the simple pattern because a half-full or full d set is extra stable.",
      definition:
        "- The d-block is groups 3 to 12. First series (3d): Sc to Zn. Second (4d): Y to Cd. Third (5d): La, Hf to Hg.\n" +
        "- General configuration: (n−1)d¹⁻¹⁰ ns¹⁻².\n" +
        "- Exceptions: Cr is 3d⁵ 4s¹ and Cu is 3d¹⁰ 4s¹ (half-full and full d sets).\n" +
        "- To make an ion, remove the 4s electrons FIRST, then 3d: Fe (3d⁶ 4s²) gives Fe²⁺ 3d⁶ and Fe³⁺ 3d⁵.\n" +
        "- Number of 3d electrons in a first-row ion = group number minus the charge (for charges of +2 and above).",
      table: {
        columns: ["Element", "Z", "Configuration beyond argon"],
        rows: [
          { cells: ["Sc", "21", "3d¹ 4s²"] },
          { cells: ["Ti", "22", "3d² 4s²"] },
          { cells: ["V", "23", "3d³ 4s²"] },
          { cells: ["Cr", "24", "3d⁵ 4s¹"] },
          { cells: ["Mn", "25", "3d⁵ 4s²"] },
          { cells: ["Fe", "26", "3d⁶ 4s²"] },
          { cells: ["Co", "27", "3d⁷ 4s²"] },
          { cells: ["Ni", "28", "3d⁸ 4s²"] },
          { cells: ["Cu", "29", "3d¹⁰ 4s¹"] },
          { cells: ["Zn", "30", "3d¹⁰ 4s²"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the configuration of Fe³⁺ beyond argon.",
        steps: ["Fe is 3d⁶ 4s². Remove the two 4s electrons, then one 3d electron."],
        answer: "3d⁵",
      },
      practiceSet: [
        { prompt: "Which first-row element has the configuration 3d⁵ 4s¹?", answer: "Chromium" },
        { prompt: "How many 3d electrons does Ni²⁺ have?", answer: "8" },
        { prompt: "Is palladium in the first, second or third transition series?", answer: "The second (4d)" },
        { prompt: "How many 3d electrons does V³⁺ have?", answer: "2" },
      ],
      pyqExampleId: "94988afc-018c-400c-a5db-79554b9de1ef",
      traps: [
        {
          title: "4s leaves first",
          body: "4s fills before 3d but empties before it too. Taking electrons from 3d first gives configurations such as 3d⁴ 4s² for an ion, which no option should tempt you into.",
        },
        {
          title: "Cr and Cu break the pattern",
          body: "Cr is 3d⁵ 4s¹, not 3d⁴ 4s², and Cu is 3d¹⁰ 4s¹, not 3d⁹ 4s². Count from these when working out their ions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcdf-oxidation-states",
      name: "Oxidation states",
      intuition:
        "Because the 3d and 4s electrons are close in energy, a transition metal can give up a varying number of them, so it shows several oxidation states. The number rises to the middle of the series, where there are most electrons to use, and falls again as the d set fills.",
      definition:
        "- The highest oxidation state of a first-row metal equals its number of 4s plus 3d electrons, up to manganese: Sc +3, Ti +4, V +5, Cr +6, Mn +7.\n" +
        "- Manganese shows the most oxidation states (+2 to +7) and the highest one in the first row.\n" +
        "- After Mn the high states vanish: Fe up to +6 but mostly +2, +3; Zn only +2.\n" +
        "- A state that leaves a noble-gas, half-full or full d configuration is extra stable: Mn²⁺ (3d⁵), Fe³⁺ (3d⁵), Zn²⁺ (3d¹⁰), Sc³⁺ (argon).\n" +
        "- Cu²⁺ oxidises iodide to iodine, so copper(II) iodide does not exist; copper(I) iodide (Cu₂I₂) forms instead, with iodine set free.",
      table: {
        columns: ["Element", "Common oxidation states"],
        rows: [
          { cells: ["Sc", "+3"] },
          { cells: ["Ti", "+2, +3, +4"] },
          { cells: ["V", "+2, +3, +4, +5"] },
          { cells: ["Cr", "+2, +3, +6"] },
          { cells: ["Mn", "+2, +3, +4, +6, +7"] },
          { cells: ["Fe", "+2, +3"] },
          { cells: ["Co", "+2, +3"] },
          { cells: ["Ni", "+2"] },
          { cells: ["Cu", "+1, +2"] },
          { cells: ["Zn", "+2"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is Fe³⁺ more stable than Fe²⁺ in many compounds?",
        steps: ["Fe³⁺ is 3d⁵, a half-full d set; Fe²⁺ (3d⁶) loses an electron to reach it."],
        answer: "Fe³⁺ has a stable half-full 3d⁵ set",
      },
      practiceSet: [
        { prompt: "What is the highest oxidation state of vanadium?", answer: "+5" },
        { prompt: "Which oxidation state does scandium show?", answer: "Only +3" },
        { prompt: "Which first-row metal shows the most oxidation states?", answer: "Manganese" },
        { prompt: "Does zinc show variable oxidation states?", answer: "No, only +2" },
      ],
      pyqExampleId: "953083ce-a38e-479f-87c6-05199cd66d39",
      traps: [
        {
          title: "Highest is not always most stable",
          body: "Vanadium reaches +5 and chromium +6, but each is a strong oxidant there. Most stable is the state with the most stable configuration, which can be lower.",
        },
        {
          title: "No state beyond the outer electrons",
          body: "A first-row metal cannot go higher than its 4s plus 3d count, since the next electron would come from the argon core.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcdf-trends",
      name: "Ionisation enthalpy, melting point and the lanthanoid contraction",
      intuition:
        "Pulling an electron out of a stable set (half-full or full) costs extra, so ionisation enthalpies jump wherever the ion left behind would have broken such a set. Melting points follow the number of unpaired d electrons available for metallic bonding, peaking in the middle of each series.",
      definition:
        "- Ionisation enthalpy rises slowly across a series, with jumps where an electron must leave a stable d⁵ or d¹⁰ set. Copper's second ionisation enthalpy is very high because Cu⁺ is 3d¹⁰; in the same way silver's exceeds palladium's.\n" +
        "- Melting points are high and peak near the middle (V, Cr); Mn and Zn melt lower because their d electrons take less part in metallic bonding.\n" +
        "- **Lanthanoid contraction**: filling the poorly shielding 4f subshell between La and Hf shrinks the atoms, so 5d elements are almost the same size as the 4d ones above them. Zr and Hf have almost identical radii and so almost identical CHEMICAL properties; their nuclear properties (neutron capture) differ.\n" +
        "- **Interstitial compounds**: small atoms (H, C, N) trapped in the metal lattice; non-stoichiometric, neither ionic nor covalent, very hard.",
      table: {
        columns: ["Property", "Trend or reason"],
        rows: [
          { cells: ["Second ionisation enthalpy", "High where the M⁺ ion has a d⁵ or d¹⁰ set"] },
          { cells: ["Melting point", "Highest near the middle of a series; low for Mn and Zn"] },
          { cells: ["Atomic size, 4d against 5d", "Nearly equal (lanthanoid contraction)"] },
          { cells: ["Interstitial compounds", "Hard, high melting, non-stoichiometric"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is copper's second ionisation enthalpy unusually high?",
        steps: ["Cu⁺ is 3d¹⁰. The second electron must come out of a full, stable d set."],
        answer: "Cu⁺ has a full 3d¹⁰ set",
      },
      practiceSet: [
        { prompt: "Which pair of elements have almost the same atomic radius because of the lanthanoid contraction?", answer: "Zr and Hf (also Nb and Ta)" },
        { prompt: "Does manganese melt higher or lower than chromium?", answer: "Lower" },
        { prompt: "Are interstitial compounds stoichiometric?", answer: "No" },
      ],
      pyqExampleId: "88f6d6d0-a21e-404f-a8a3-75bcc4060415",
      traps: [
        {
          title: "Look at the ion left behind",
          body: "For a SECOND ionisation enthalpy, check the M⁺ ion. If it is d⁵ or d¹⁰, its next electron costs extra, even though the atom itself is not special.",
        },
        {
          title: "Chemical, not nuclear",
          body: "The lanthanoid contraction makes Zr and Hf chemically alike. Their nuclei are different, and so are their nuclear properties.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcdf-colour",
      name: "Colours of transition metal ions",
      intuition:
        "A partly filled d set lets an electron jump between d levels by absorbing visible light; the ion shows the colour that is left. An ion with no d electrons, or a full set, has no such jump and is colourless.",
      definition:
        "- Colour comes from d-d transitions, so an ion needs unpaired d electrons, 1 to 9.\n" +
        "- d⁰ ions (Sc³⁺, Ti⁴⁺) and d¹⁰ ions (Cu⁺, Zn²⁺) are colourless.\n" +
        "- The colour depends on the ligands and the oxidation state, so the same metal can show different colours.",
      table: {
        columns: ["Ion (in water)", "d electrons", "Colour"],
        rows: [
          { cells: ["Sc³⁺", "0", "Colourless"] },
          { cells: ["Ti³⁺", "1", "Purple"] },
          { cells: ["V⁴⁺ (VO²⁺)", "1", "Blue"] },
          { cells: ["V³⁺", "2", "Green"] },
          { cells: ["Cr³⁺", "3", "Violet"] },
          { cells: ["Mn²⁺", "5", "Pink"] },
          { cells: ["Fe³⁺", "5", "Yellow"] },
          { cells: ["Fe²⁺", "6", "Green"] },
          { cells: ["Co²⁺", "7", "Pink"] },
          { cells: ["Ni²⁺", "8", "Green"] },
          { cells: ["Cu²⁺", "9", "Blue"] },
          { cells: ["Zn²⁺", "10", "Colourless"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is Zn²⁺ colourless?",
        steps: ["It is 3d¹⁰: the d set is full, so no electron can jump between d levels."],
        answer: "Its d set is full (3d¹⁰)",
      },
      practiceSet: [
        { prompt: "What colour is Ni²⁺ in water?", answer: "Green" },
        { prompt: "Is Ti⁴⁺ coloured?", answer: "No (3d⁰)" },
        { prompt: "Which ion is violet in water: Cr³⁺ or Mn²⁺?", answer: "Cr³⁺" },
      ],
      pyqExampleId: "bc1bc78d-3516-44d4-ae94-53b76acd86f4",
      traps: [
        {
          title: "Same metal, different colour",
          body: "Fe²⁺ is green and Fe³⁺ yellow. Learn colours by ion, not by metal.",
        },
        {
          title: "d⁰ and d¹⁰ are both colourless",
          body: "No d electrons and a full d set both rule out d-d jumps. Sc³⁺, Ti⁴⁺, Cu⁺ and Zn²⁺ are all colourless.",
        },
      ],
    },
  ],
};
