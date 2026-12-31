import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_HY_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Hydrogen, Water and Hydrides",
  title: "Hydrogen, Water and Hydrides",
  oneLineDefinition:
    "Hydrides, water treatment, hydrogen peroxide and the forms of hydrogen.",
  whyItMatters:
    "5 questions, 4 of them EASY. Each one is a single fact or a short comparison.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitchy-hydride",
      name: "Types of hydrides",
      intuition:
        "The kind of element bonded to hydrogen decides the kind of hydride.",
      definition:
        "- **Ionic (saline)**: s block metals, such as \\(\\mathrm{NaH}\\) and \\(\\mathrm{CaH_2}\\).\n" +
        "- **Covalent (molecular)**: p block non metals, such as \\(\\mathrm{CH_4}\\), \\(\\mathrm{NH_3}\\), \\(\\mathrm{H_2O}\\).\n" +
        "- **Metallic (interstitial)**: d and f block metals; H atoms sit in gaps of the lattice.\n" +
        "- Interstitial hydrides are often non stoichiometric.\n" +
        "- Metals of groups 7, 8 and 9 form no hydride.",
      formula: {
        label: "A saline hydride with water",
        latex: "CaH_2+2H_2O\\to Ca(OH)_2+2H_2",
      },
      authoredExample: {
        prompt: "Sort \\(\\mathrm{LiH}\\), \\(\\mathrm{PH_3}\\) and \\(\\mathrm{TiH_{1.7}}\\) by type.",
        steps: [
          "Li is s block, P is a non metal, Ti is a d block metal.",
        ],
        answer: "ionic, covalent, interstitial",
      },
      selfCheckExample: {
        prompt: "Why is \\(\\mathrm{PdH_x}\\) called non stoichiometric?",
        steps: [
          "The number of H atoms held in the lattice varies.",
        ],
        answer: "Its composition is not a fixed whole number ratio",
      },
      practiceSet: [
        { prompt: "Type of \\(\\mathrm{KH}\\)?", answer: "ionic" },
        { prompt: "Type of \\(\\mathrm{HCl}\\)?", answer: "covalent" },
        { prompt: "Which block gives interstitial hydrides?", answer: "d and f" },
        { prompt: "Gas from \\(\\mathrm{NaH}\\) and water?", answer: "\\(\\mathrm{H_2}\\)" },
      ],
      pyqExampleId: "b23b039b-6249-4bc0-a19e-2fb91cc80fa2",
      traps: [
        {
          title: "Non metal hydride",
          body: "A hydride of a non metal is molecular, never interstitial.",
        },
        {
          title: "Block of the metal",
          body: "Look at the block of the element, not at whether the compound is a gas or a solid.",
        },
        {
          title: "Zinc group",
          body: "Zinc lies at the end of the d block. Judge it by its block unless the options say otherwise.",
        },
        {
          title: "Metals without hydrides",
          body: "Not every d block metal forms a hydride. The metals of groups 7 to 9 do not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitchy-water",
      name: "Hard water and hydrogen peroxide",
      intuition:
        "Hardness comes from dissolved calcium and magnesium salts. Removing those ions softens water.",
      definition:
        "- **Temporary hardness**: hydrogencarbonates of Ca and Mg. Removed by boiling or Clark's method (\\(\\mathrm{Ca(OH)_2}\\)).\n" +
        "- **Permanent hardness**: chlorides and sulphates. Removed by washing soda, ion exchange or calgon.\n" +
        "- Chlorine and bleaching powder **disinfect** but do not soften.\n" +
        "- \\(\\mathrm{H_2O_2}\\): **non planar**, open book shape, each O has 2 lone pairs.",
      visualizationSlug: "hyd-water-hydrogen-bonding",
      formula: {
        label: "Softening with washing soda",
        latex: "CaCl_2+Na_2CO_3\\to CaCO_3\\downarrow+2NaCl",
      },
      authoredExample: {
        prompt: "Which salt causes temporary hardness: \\(\\mathrm{MgSO_4}\\) or \\(\\mathrm{Mg(HCO_3)_2}\\)?",
        steps: [
          "Only hydrogencarbonates are removed by boiling.",
        ],
        answer: "\\(\\mathrm{Mg(HCO_3)_2}\\)",
      },
      selfCheckExample: {
        prompt: "What is the hybridisation of O in \\(\\mathrm{H_2O_2}\\)?",
        steps: [
          "Two bonds and two lone pairs.",
        ],
        answer: "\\(sp^3\\)",
      },
      practiceSet: [
        { prompt: "Name of \\(\\mathrm{Na_6P_6O_{18}}\\) used for softening?", answer: "calgon" },
        { prompt: "Does boiling remove permanent hardness?", answer: "no" },
        { prompt: "Reagent in Clark's method?", answer: "lime" },
        { prompt: "Are the atoms of \\(\\mathrm{H_2O_2}\\) in one plane?", answer: "no" },
      ],
      pyqExampleId: "d17f8437-91d9-452b-ab01-0431b08a9fbf",
      traps: [
        {
          title: "Disinfectant as softener",
          body: "A substance that kills germs does not remove calcium ions.",
        },
        {
          title: "Zig zag but flat",
          body: "A bent molecule can still be non planar. In \\(\\mathrm{H_2O_2}\\) the two O-H bonds are in different planes.",
        },
        {
          title: "Temporary against permanent",
          body: "Boiling removes only the hydrogencarbonates. Sulphates and chlorides need a chemical.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitchy-isotopes",
      name: "Spin isomers and isotopes of hydrogen",
      intuition:
        "Isotopes have the same electrons but different masses. Spin isomers differ only in the direction of nuclear spins.",
      definition:
        "- **Protium** (H), **deuterium** (D), **tritium** (T); masses 1, 2, 3. Tritium is radioactive.\n" +
        "- Heavier molecule: **higher boiling point** and **stronger bond** (lower zero point energy).\n" +
        "- Bond **length** is practically the same.\n" +
        "- Stronger bond means **slower** reaction.\n" +
        "- **Ortho** hydrogen: parallel nuclear spins. **Para**: antiparallel.\n" +
        "- Ortho and para have the same chemistry but different physical properties.",
      formula: {
        label: "Molar masses of the three molecules",
        latex: "M(H_2)=2,\\ M(D_2)=4,\\ M(T_2)=6",
      },
      authoredExample: {
        prompt: "Which has the higher boiling point, \\(\\mathrm{H_2}\\) or \\(\\mathrm{D_2}\\)?",
        steps: [
          "\\(\\mathrm{D_2}\\) is heavier.",
        ],
        answer: "\\(\\mathrm{D_2}\\)",
      },
      selfCheckExample: {
        prompt: "At very low temperature, which form of hydrogen dominates, ortho or para?",
        steps: [
          "Para has the lower energy.",
        ],
        answer: "para",
      },
      practiceSet: [
        { prompt: "Number of neutrons in tritium?", answer: "2" },
        { prompt: "Which isotope is radioactive?", answer: "tritium" },
        { prompt: "Spins in ortho hydrogen?", answer: "parallel" },
        { prompt: "Name of \\(\\mathrm{D_2O}\\)?", answer: "heavy water" },
      ],
      pyqExampleId: "d8d8f052-afc0-48fc-ae2c-19da65a2a811",
      traps: [
        {
          title: "Same electrons, different reactivity rate",
          body: "Isotopes react in the same way but not at the same speed. A heavier one reacts more slowly.",
        },
        {
          title: "Checking only one statement",
          body: "With several statements, test each before choosing an option that says all.",
        },
        {
          title: "Chemical difference of spin forms",
          body: "The electron arrangement of ortho and para is the same, so chemical behaviour does not change.",
        },
        {
          title: "Bond length",
          body: "Isotopes change the mass of the nucleus, not the electron cloud, so the bond length stays almost the same.",
        },
        {
          title: "Heavier is not faster",
          body: "A heavier isotope does not react faster because it weighs more.",
        },
      ],
    },
  ],
};
