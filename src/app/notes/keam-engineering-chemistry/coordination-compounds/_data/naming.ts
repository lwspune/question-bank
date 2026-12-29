import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CC_NAMING_NOTE: SubtopicNote = {
  subtopicName: "Ligands, Names and Uses",
  title: "Ligands, Names and Uses",
  oneLineDefinition:
    "Types of ligand, number of ions, IUPAC names, and where complexes are used.",
  whyItMatters:
    "25 questions: 7 from KEAM Pharmacy and 18 from KEAM Engineering (more than half of the chapter, 6 of them from 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keccc-ligand",
      name: "Ligands, coordination number and ions",
      intuition:
        "What is inside the square bracket stays together in solution. What is outside comes off as ions.",
      definition:
        "- **Coordination number** = donor atoms bonded to the metal. A bidentate ligand (en, oxalate) counts twice, EDTA six times.\n" +
        "- **Ambidentate**: two possible donor atoms, \\(\\mathrm{NO_2^-}\\) and \\(\\mathrm{SCN^-}\\).\n" +
        "- **Homoleptic**: one kind of ligand. **Heteroleptic**: more than one.\n" +
        "- Ions per formula: \\(\\mathrm{[Co(NH_3)_6]Cl_3}\\) 4, \\(\\mathrm{[Co(NH_3)_5Cl]Cl_2}\\) 3, \\(\\mathrm{[Co(NH_3)_4Cl_2]Cl}\\) 2, \\(\\mathrm{[Co(NH_3)_3Cl_3]}\\) 0.\n" +
        "- More ions: higher molar conductivity, more \\(\\mathrm{AgCl}\\) with silver nitrate.\n" +
        "- \\(\\mathrm{CoCl_3}\\) with ammonia: \\(\\mathrm{[Co(NH_3)_6]Cl_3}\\) yellow, \\(\\mathrm{[Co(NH_3)_5Cl]Cl_2}\\) purple, \\(\\mathrm{[Co(NH_3)_4Cl_2]Cl}\\) green (trans) or violet (cis).",
      formula: {
        label: "Coordination number",
        latex: "\\text{C.N.}=\\sum(\\text{ligands}\\times\\text{denticity})",
      },
      authoredExample: {
        prompt: "One mole of \\(\\mathrm{CrCl_3.6H_2O}\\) gives 1 mole of \\(\\mathrm{AgCl}\\) with excess \\(\\mathrm{AgNO_3}\\). Write its formula with the bracket.",
        steps: [
          "One chloride is outside, two are inside.",
          "Six places: 2 Cl and 4 water.",
        ],
        answer: "\\(\\mathrm{[Cr(H_2O)_4Cl_2]Cl.2H_2O}\\)",
      },
      selfCheckExample: {
        prompt: "Find the coordination number and oxidation state of cobalt in \\(\\mathrm{[Co(en)_2Cl_2]^+}\\).",
        steps: [
          "\\(2\\times2+2=6\\). \\(x-2=+1\\).",
        ],
        answer: "6 and +3",
      },
      practiceSet: [
        { prompt: "Denticity of EDTA?", answer: "6" },
        { prompt: "Ions from \\(\\mathrm{K_4[Fe(CN)_6]}\\)?", answer: "5" },
        { prompt: "Denticity of oxalate?", answer: "2" },
        { prompt: "Is \\(\\mathrm{[Ni(CO)_4]}\\) homoleptic?", answer: "yes" },
      ],
      pyqExampleId: "e0b92bb3-e95d-42ff-8458-b86b3793c447",
      traps: [
        {
          title: "Counting ligands, not donor atoms",
          body: "Three oxalate ions give coordination number 6, not 3.",
        },
        {
          title: "Neutral complexes",
          body: "A complex with no charge gives no ions, so its conductivity is the lowest. \\(\\mathrm{[Fe(CO)_5]}\\) is one.",
        },
        {
          title: "Two donor atoms, one at a time",
          body: "Oxalate and en bind with both ends together: bidentate. Nitrite uses either N or O: ambidentate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccc-iupac",
      name: "IUPAC names",
      intuition:
        "A name must tell the ligands, the metal and its oxidation state. The rules put them in a fixed order.",
      definition:
        "- Cation first, then anion.\n" +
        "- Ligands in **alphabetical order** of their names, without counting di or tri: ammine, aqua, bromido, chlorido, cyanido, ethane-1,2-diamine.\n" +
        "- Numbers: di, tri, tetra. For names that contain a number or a bracket: bis, tris, tetrakis.\n" +
        "- Metal with oxidation state in Roman numbers. In an **anion** the metal ends in -ate: ferrate, cobaltate, argentate, cuprate, plumbate.\n" +
        "- \\(\\mathrm{CO}\\) is carbonyl, \\(\\mathrm{NH_3}\\) ammine (double m), \\(\\mathrm{H_2O}\\) aqua, \\(\\mathrm{CO_3^{2-}}\\) carbonato, \\(\\mathrm{NCS^-}\\) thiocyanato-N.\n" +
        "- The number of ions outside is not named: chloride, not dichloride.",
      formula: {
        label: "Oxidation state",
        latex: "x+\\sum(\\text{ligand charges})=\\text{charge of the complex}",
      },
      authoredExample: {
        prompt: "Name \\(\\mathrm{K_3[Fe(C_2O_4)_3]}\\).",
        steps: [
          "Iron: \\(x-6=-3\\), so \\(+3\\). The complex is an anion: ferrate.",
        ],
        answer: "Potassium trioxalatoferrate(III)",
      },
      selfCheckExample: {
        prompt: "Write the formula of tetracarbonylnickel(0).",
        steps: [
          "Neutral ligands and a neutral complex.",
        ],
        answer: "\\(\\mathrm{[Ni(CO)_4]}\\)",
      },
      practiceSet: [
        { prompt: "Name of \\(\\mathrm{[Ni(CN)_4]^{2-}}\\)?", answer: "tetracyanidonickelate(II)" },
        { prompt: "Metal name for silver in an anion?", answer: "argentate" },
        { prompt: "Prefix for three en ligands?", answer: "tris" },
        { prompt: "Ligand name of \\(\\mathrm{OH^-}\\)?", answer: "hydroxido" },
      ],
      pyqExampleId: "7500eaae-52da-4488-8434-b1358f5c43b4",
      traps: [
        {
          title: "Order by the prefix",
          body: "The order is by the ligand, not by di or tri. In a complex with three ammonia and three water, ammine comes before aqua.",
        },
        {
          title: "-ate for a cation",
          body: "Only an anion takes -ate. A neutral carbonyl of iron keeps the name iron.",
        },
        {
          title: "Charge shared by two metals",
          body: "When both parts are complexes, find each oxidation state from its own ligands. Here silver is \\(+1\\) in both.",
        },
        {
          title: "Old names",
          body: "\"Ethylenediamine\" and \"cyano\" are older names. Where both forms are offered, KEAM takes ethane-1,2-diamine and cyanido.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccc-uses",
      name: "Uses and metal carbonyls",
      intuition:
        "A ligand that grips a metal ion strongly can carry it out of the body or keep it in place in an enzyme.",
      definition:
        "- **Lead poisoning**: EDTA. **Excess copper**: D-penicillamine. **Excess iron**: desferrioxime B.\n" +
        "- **Cancer**: cis-platin, \\(\\mathrm{[Pt(NH_3)_2Cl_2]}\\).\n" +
        "- Vitamin \\(\\mathrm{B_{12}}\\): cobalt, cyanocobalamine. **Haemoglobin**: iron. **Chlorophyll**: magnesium. Carboxypeptidase A: zinc.\n" +
        "- Wilkinson catalyst \\(\\mathrm{[RhCl(PPh_3)_3]}\\): hydrogenation of alkenes. DMG: test for nickel.\n" +
        "- Carbonyls: \\(\\mathrm{[Mn_2(CO)_{10}]}\\) has a metal-metal bond and no bridging CO. \\(\\mathrm{[Co_2(CO)_8]}\\) has two bridging CO.\n" +
        "- Hardness of water is found by titration with \\(\\mathrm{Na_2EDTA}\\).",
      formula: {
        label: "Hardness of water",
        latex: "Ca^{2+}+EDTA^{4-}\\rightarrow[Ca(EDTA)]^{2-}",
      },
      authoredExample: {
        prompt: "Which metal is at the centre of chlorophyll, and which in haemoglobin?",
        steps: [
          "One works in photosynthesis, the other carries oxygen.",
        ],
        answer: "Magnesium and iron",
      },
      selfCheckExample: {
        prompt: "How many bridging CO groups has \\(\\mathrm{[Co_2(CO)_8]}\\)?",
        steps: [
          "Two CO groups join both cobalt atoms.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Metal in vitamin B12?", answer: "cobalt" },
        { prompt: "Complex used against tumours?", answer: "cis-platin" },
        { prompt: "Reagent for nickel?", answer: "DMG" },
        { prompt: "Ligand for excess iron?", answer: "desferrioxime B" },
      ],
      pyqExampleId: "3ea73801-a445-499e-a6c9-9b9529ed75ca",
      traps: [
        {
          title: "Lead and copper",
          body: "EDTA for lead, D-penicillamine for copper. Each is printed as an option for the other.",
        },
        {
          title: "Cobalt and iron",
          body: "Haemoglobin holds iron. The factor against pernicious anaemia is a cobalt compound.",
        },
      ],
    },
  ],
};
