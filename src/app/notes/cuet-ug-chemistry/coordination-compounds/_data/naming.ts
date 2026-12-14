import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_CC_NAMING_NOTE: SubtopicNote = {
  subtopicName: "Werner's Theory, Naming and Isomerism",
  title: "Werner's Theory, Naming and Isomerism",
  oneLineDefinition:
    "What a coordination compound is made of (central metal, ligands, coordination number, oxidation state), how it ionises, how it is named, the kinds of isomers it can form, and where such compounds are used.",
  whyItMatters:
    "This page has 9 of the chapter's 16 questions, 7 of them EASY. Four are on the basic terms (ions given in water, coordination number, oxidation number, kinds of ligand), two ask an IUPAC name, two are on isomerism, and one on the uses of coordination compounds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetccc-terms",
      name: "Werner's theory and the basic terms",
      intuition:
        "A complex is a metal ion holding a fixed set of molecules or ions (ligands) around it, written inside square brackets. Whatever is inside the bracket stays together in water; only the ions outside it come free. Each ligand lends the metal one or more electron pairs.",
      definition:
        "- **Werner**: a metal has a primary valence (its oxidation state, satisfied by ions outside the bracket) and a secondary valence (its coordination number, satisfied by ligands inside).\n" +
        "- In water only the ions outside the bracket come free: [Co(NH₃)₅Cl]Cl₂ gives the complex ion and 2 Cl⁻, 3 ions in all.\n" +
        "- **Coordination number**: the number of donor atoms bound to the metal, not the number of ligands. A didentate ligand counts twice.\n" +
        "- Ligands: **unidentate** (NH₃, Cl⁻, H₂O), **didentate** (ethane-1,2-diamine en, oxalate), **polydentate** (EDTA⁴⁻, six donors). A ligand using two or more donors on one metal is a **chelate**; one that can bind through either of two different atoms (NO₂⁻ through N or O, SCN⁻ through S or N) is **ambidentate**.\n" +
        "- **Oxidation number** of the metal: it plus the ligands' charges equals the charge on the complex ion. Neutral ligands: NH₃, H₂O, CO, en.",
      formula: {
        label: "Oxidation number of the metal",
        latex: "x + \\sum(\\text{ligand charges}) = \\text{charge of the complex ion}",
      },
      authoredExample: {
        prompt: "Find the oxidation number of iron in K₄[Fe(CN)₆].",
        steps: [
          "Four K⁺ outside, so the complex ion is [Fe(CN)₆]⁴⁻.",
          "\\(x + 6(-1) = -4\\), so \\(x = +2\\).",
        ],
        answer: "+2",
      },
      selfCheckExample: {
        prompt: "What is the coordination number of the metal in [Ni(CO)₄]?",
        steps: ["Four unidentate CO ligands give four donor atoms."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "How many ions does K₂[PtCl₆] give in water?", answer: "3" },
        { prompt: "What is the coordination number of Pt in [Pt(en)₂]²⁺?", answer: "4" },
        { prompt: "Is EDTA unidentate, didentate or hexadentate?", answer: "Hexadentate" },
        { prompt: "What is the oxidation number of Ni in [Ni(CO)₄]?", answer: "0" },
      ],
      pyqExampleId: "066d5f0a-e597-43d9-b093-2b5e3887b551",
      traps: [
        {
          title: "Count donor atoms, not ligands",
          body: "Three oxalate ions or three en molecules each bind through two atoms, giving a coordination number of 6, not 3.",
        },
        {
          title: "Brackets hold together in water",
          body: "Only the ions outside the square bracket count as separate ions. Chlorides inside the bracket do not come off.",
        },
        {
          title: "Find the complex ion's charge first",
          body: "Work out the charge on the bracket from the ions outside it before solving for the metal: in [Ni(NH₃)₆]Cl₂ two chlorides make the complex ion +2.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetccc-names",
      name: "IUPAC names of coordination compounds",
      intuition:
        "A name lists the ligands in alphabetical order with counting prefixes, then the metal with its oxidation state in Roman numerals. The only extra twist is the ending: a metal in a negative complex ion gets -ate.",
      definition:
        "- Cation named before anion, as in any salt.\n" +
        "- Inside the complex: ligands in alphabetical order (prefixes di, tri are ignored when ordering), then the metal, then its oxidation state in Roman numerals in brackets.\n" +
        "- Anionic ligands end in -o (chlorido, cyanido, oxalato, nitrito-N); neutral ones keep their names, except aqua (H₂O), ammine (NH₃), carbonyl (CO).\n" +
        "- If the complex ion is negative, the metal ends in -ate (ferrate, cuprate, platinate); in a neutral complex or a cation it keeps its name.\n" +
        "- For a ligand whose name already has a number in it (ethane-1,2-diamine), use bis, tris, tetrakis.",
      table: {
        columns: ["Formula", "IUPAC name"],
        rows: [
          { cells: ["[Co(NH₃)₆]Cl₃", "Hexaamminecobalt(III) chloride"] },
          { cells: ["K₄[Fe(CN)₆]", "Potassium hexacyanidoferrate(II)"] },
          { cells: ["[Ni(CO)₄]", "Tetracarbonylnickel(0)"] },
          { cells: ["[Co(en)₃]³⁺", "Tris(ethane-1,2-diamine)cobalt(III) ion"] },
          { cells: ["[CoCl₂(en)₂]Cl", "Dichloridobis(ethane-1,2-diamine)cobalt(III) chloride"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name K₃[Al(C₂O₄)₃].",
        steps: ["Oxalato ligands (−2 each); x + 3(−2) = −3 gives Al(III). The complex is an anion, so -ate."],
        answer: "Potassium trioxalatoaluminate(III)",
      },
      practiceSet: [
        { prompt: "What is NH₃ called as a ligand?", answer: "Ammine" },
        { prompt: "Which comes first in the name, aqua or chlorido?", answer: "Aqua (alphabetical)" },
        { prompt: "When does the metal's name end in -ate?", answer: "When the complex ion is negative" },
        { prompt: "What is the ligand name of NO₂⁻ bound through nitrogen?", answer: "Nitrito-N" },
      ],
      pyqExampleId: "99e34aec-86b9-46f2-976c-dea3bd7c9812",
      traps: [
        {
          title: "-ate only for an anion",
          body: "A neutral complex or a cation keeps the plain metal name. Ferrate, cobaltate and cuprate belong only to negative complex ions.",
        },
        {
          title: "Nitrito is not nitrido",
          body: "Nitrito-N is NO₂⁻ bound through nitrogen; nitrido is the N³⁻ ion. One letter changes the ligand.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetccc-isomerism",
      name: "Isomerism in coordination compounds",
      intuition:
        "Two complexes with the same formula can differ in how the ligands are arranged in space (stereoisomers) or in which groups are bonded to the metal at all (structural isomers). Each kind has a recognisable formula pattern.",
      definition:
        "- **Geometrical (cis-trans)**: two like ligands can sit next to or opposite each other. Found in square planar MA₂B₂ and octahedral MA₄B₂ or M(AA)₂B₂. Never in a tetrahedral complex, where every position is next to every other.\n" +
        "- **Optical**: a complex with no plane of symmetry has a non-superimposable mirror image. The cis form of M(AA)₂B₂ and M(AA)₃ (three chelate rings) are optically active; the trans form is not.\n" +
        "- **Ionisation**: an ion inside the bracket swaps with one outside: [Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄.\n" +
        "- **Linkage**: an ambidentate ligand binds through a different atom (nitrito-N and nitrito-O).\n" +
        "- **Coordination**: ligands swap between a complex cation and a complex anion.\n" +
        "- **Solvate (hydrate)**: water inside the bracket or outside it.",
      table: {
        columns: ["Type", "Formula pattern"],
        rows: [
          { cells: ["Geometrical", "MA₂B₂ (square planar), MA₄B₂, M(AA)₂B₂ (octahedral)"] },
          { cells: ["Optical", "cis-M(AA)₂B₂, M(AA)₃"] },
          { cells: ["Ionisation", "Different ion inside and outside the bracket"] },
          { cells: ["Linkage", "An ambidentate ligand (NO₂⁻, SCN⁻)"] },
          { cells: ["Coordination", "Both cation and anion are complexes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Does [Co(en)₃]³⁺ show optical isomerism?",
        steps: ["Three chelate rings around the metal leave no plane of symmetry, so it has two mirror-image forms."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Which isomerism do [Cr(H₂O)₆]Cl₃ and [Cr(H₂O)₅Cl]Cl₂·H₂O show?", answer: "Solvate (hydrate)" },
        { prompt: "Which isomerism do [Co(NH₃)₅(NO₂)]²⁺ and [Co(NH₃)₅(ONO)]²⁺ show?", answer: "Linkage" },
        { prompt: "Is trans-[CoCl₂(en)₂]⁺ optically active?", answer: "No (it has a plane of symmetry)" },
        { prompt: "Which isomerism does [Pt(NH₃)₂Cl₂] show?", answer: "Geometrical (cis and trans)" },
      ],
      pyqExampleId: "a26f282b-86b1-4480-ab21-87931601217d",
      traps: [
        {
          title: "Cis is optical, trans is not",
          body: "In M(AA)₂B₂ the cis form lacks a mirror plane and is optically active; the trans form has one and is not.",
        },
        {
          title: "Ionisation versus coordination",
          body: "Ionisation swaps an ion between inside and outside one bracket. Coordination swaps ligands between TWO complex ions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetccc-uses",
      name: "Uses of coordination compounds",
      intuition:
        "Coordination compounds are everywhere metals do work: in the pigments of life, in medicines that grab or deliver a metal, and in analysis and industry. A few named examples come up again and again.",
      definition:
        "- In living things: chlorophyll (magnesium) in photosynthesis, haemoglobin (iron) carrying oxygen, vitamin B12, cyanocobalamin (cobalt), against pernicious anaemia.\n" +
        "- In medicine: cisplatin, cis-[Pt(NH₃)₂Cl₂], stops the growth of tumours; chelating agents remove excess metals: EDTA for lead poisoning, desferrioxime B for excess iron, D-penicillamine for copper.\n" +
        "- In analysis: EDTA titrations for the hardness of water (Ca²⁺, Mg²⁺); dimethylglyoxime for nickel.\n" +
        "- In industry: silver and gold extraction with cyanide complexes; Wilkinson's catalyst for hydrogenation.",
      table: {
        columns: ["Compound or agent", "Use"],
        rows: [
          { cells: ["Cisplatin", "Anticancer drug"] },
          { cells: ["EDTA", "Lead poisoning; hardness of water"] },
          { cells: ["Desferrioxime B", "Removes excess iron"] },
          { cells: ["D-penicillamine", "Removes excess copper"] },
          { cells: ["Chlorophyll", "Photosynthesis (Mg)"] },
          { cells: ["Cyanocobalamin (vitamin B12)", "Against pernicious anaemia (Co)"] },
          { cells: ["Wilkinson's catalyst", "Hydrogenation of alkenes (Rh)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which metal is at the centre of haemoglobin?",
        steps: ["Haemoglobin carries oxygen on iron."],
        answer: "Iron",
      },
      practiceSet: [
        { prompt: "Which reagent is used to find the hardness of water?", answer: "EDTA" },
        { prompt: "Which metal is in vitamin B12?", answer: "Cobalt" },
        { prompt: "Which agent removes excess copper from the body?", answer: "D-penicillamine" },
      ],
      pyqExampleId: "be557f1c-b9fe-4ed7-be6b-8d8857f56ca9",
      traps: [
        {
          title: "Cisplatin is the CIS isomer",
          body: "Only cis-[Pt(NH₃)₂Cl₂] fights tumours; the trans isomer does not. The name itself says which.",
        },
        {
          title: "Chlorophyll is magnesium, not iron",
          body: "Haemoglobin holds iron; chlorophyll holds magnesium. The two pigments are often swapped.",
        },
      ],
    },
  ],
};
