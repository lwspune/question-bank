import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CC_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Werner's Theory, Names and Isomers",
  title: "Werner's Theory, Names and Isomers",
  oneLineDefinition:
    "What is inside the bracket, what it is called, and how two complexes can share one formula.",
  whyItMatters:
    "9 questions: 6 EASY and 3 MODERATE.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcccc-werner",
      name: "Ions given in solution",
      intuition:
        "The bracket stays together in water. Only what is written outside it comes off as free ions.",
      definition:
        "- **Primary valency** = oxidation state, satisfied by ions. **Secondary valency** = coordination number, fixed in space.\n" +
        "- Ions per formula = 1 (the complex ion) + the ions outside.\n" +
        "- \\(\\mathrm{[Pt(NH_3)_6]Cl_4}\\): 5 ions. \\(\\mathrm{[Co(NH_3)_6]Cl_3}\\): 4. \\(\\mathrm{[Co(NH_3)_6]Cl_2}\\): 3. \\(\\mathrm{K_4[Fe(CN)_6]}\\): 5.\n" +
        "- \\(\\mathrm{AgNO_3}\\) precipitates only the chloride **outside** the bracket.\n" +
        "- Moles of AgCl ÷ moles of complex = free chlorides. AgCl is 143.5 g/mol.",
      formula: {
        label: "Free chloride",
        latex: "\\text{free }Cl^-=\\dfrac{n(AgCl)}{n(\\text{complex})}",
      },
      authoredExample: {
        prompt: "0.02 mol of \\(\\mathrm{CoCl_3\\cdot5NH_3}\\) gives 0.04 mol of AgCl. Write its formula.",
        steps: [
          "Two chlorides are free, one is inside.",
          "Coordination number 6: 5 \\(\\mathrm{NH_3}\\) and 1 Cl.",
        ],
        answer: "\\(\\mathrm{[Co(NH_3)_5Cl]Cl_2}\\)",
      },
      selfCheckExample: {
        prompt: "How many ions does \\(\\mathrm{K_3[Fe(CN)_6]}\\) give?",
        steps: [
          "3 \\(\\mathrm{K^+}\\) and one complex ion.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Ions from \\(\\mathrm{[Cr(H_2O)_6]Cl_3}\\)?", answer: "4" },
        { prompt: "Free chlorides in \\(\\mathrm{[Co(NH_3)_4Cl_2]Cl}\\)?", answer: "1" },
        { prompt: "Moles in 100 mL of 0.1 M solution?", answer: "0.01" },
        { prompt: "AgCl from 1 mol of \\(\\mathrm{[Co(NH_3)_3Cl_3]}\\)?", answer: "0" },
      ],
      pyqExampleId: "a1a968a6-5fe4-4e7e-b0bf-3eee1e84e521",
      traps: [
        {
          title: "Ammonia as an ion",
          body: "\\(\\mathrm{NH_3}\\) is inside the bracket and stays there. \\(6+1\\) and so on are not the number of ions.",
        },
        {
          title: "Counting chlorides only",
          body: "\\(\\mathrm{[Pt(NH_3)_6]Cl_4}\\) gives 4 chlorides and one more ion, the complex itself: 5.",
        },
        {
          title: "Water moves outside",
          body: "In \\(\\mathrm{[Cr(H_2O)_5Cl]Cl_2\\cdot H_2O}\\) one water left the bracket when chloride went in. The number six must be kept.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccc-ligands",
      name: "Ligands and coordination number",
      intuition:
        "Coordination number counts bonds to the metal, not ligands. A ligand with two teeth counts twice.",
      definition:
        "- Coordination number = number of ligands \\(\\times\\) **denticity**.\n" +
        "- **Monodentate**: \\(\\mathrm{Cl^-}\\), \\(\\mathrm{NH_3}\\), \\(\\mathrm{H_2O}\\), \\(\\mathrm{CN^-}\\). **Didentate**: ethane-1,2-diamine (en), oxalate. **Hexadentate**: EDTA.\n" +
        "- **Ambidentate**: two possible donor atoms, one used at a time. \\(\\mathrm{NO_2^-}\\) (N or O), \\(\\mathrm{SCN^-}\\) (S or N).\n" +
        "- **Chelate**: a ring formed by a ligand with two or more donor atoms. It makes the complex more stable.\n" +
        "- **Homoleptic**: one kind of ligand. **Heteroleptic**: more than one.",
      formula: {
        label: "Coordination number",
        latex: "CN=\\sum(\\text{ligands}\\times\\text{denticity})",
      },
      authoredExample: {
        prompt: "Find the coordination number of Co in \\(\\mathrm{[Co(en)_2Cl_2]^+}\\).",
        steps: [
          "\\(2\\times2+2\\times1\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Find the coordination number and oxidation state of Ca in \\(\\mathrm{[Ca(EDTA)]^{2-}}\\).",
        steps: [
          "EDTA has 6 donor atoms and charge −4.",
          "\\(x-4=-2\\).",
        ],
        answer: "6 and +2",
      },
      practiceSet: [
        { prompt: "Denticity of oxalate?", answer: "2" },
        { prompt: "Donor atoms in EDTA?", answer: "6" },
        { prompt: "Is \\(\\mathrm{SCN^-}\\) ambidentate or didentate?", answer: "ambidentate" },
        { prompt: "Coordination number in \\(\\mathrm{[Ni(en)_3]^{2+}}\\)?", answer: "6" },
      ],
      pyqExampleId: "73bb738c-be9a-4cb0-aaac-663f5961fc16",
      traps: [
        {
          title: "Three ligands, three",
          body: "Three oxalates make six bonds. 3 was an option for those who count ligands.",
        },
        {
          title: "Didentate or ambidentate",
          body: "Both have two donor atoms. A didentate ligand uses both together, an ambidentate one uses **either**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccc-names",
      name: "Names of complexes",
      intuition:
        "The name lists the ligands in alphabetical order, then the metal with its oxidation state. The cation always comes first.",
      definition:
        "- Anionic ligands end in **-ido** or **-ato**: chlorido, cyanido, oxalato, carbonato. Neutral: **aqua, ammine, carbonyl, nitrosyl**.\n" +
        "- Order: alphabetical by ligand name, not by prefix. Diammine before dichlorido.\n" +
        "- **bis, tris** for ligands that already hold a number: bis(ethane-1,2-diamine).\n" +
        "- Complex anion: metal ends in **-ate**: ferrate, cuprate, aluminate, platinate.\n" +
        "- Oxidation state in Roman figures.\n" +
        "- \\(\\mathrm{NO_2^-}\\): nitrito-N through N, nitrito-O through O.",
      formula: {
        label: "Pattern",
        latex: "\\text{ligands (a to z)}+\\text{metal}+(\\text{oxidation state})",
      },
      authoredExample: {
        prompt: "Name \\(\\mathrm{[Co(NH_3)_5Cl]SO_4}\\).",
        steps: [
          "\\(x-1=+2\\), so Co is \\(+3\\).",
          "Ammine comes before chlorido.",
        ],
        answer: "pentaamminechloridocobalt(III) sulphate",
      },
      selfCheckExample: {
        prompt: "Name \\(\\mathrm{K_2[Zn(OH)_4]}\\).",
        steps: [
          "\\(2+x-4=0\\), so \\(+2\\). The complex is an anion.",
        ],
        answer: "potassium tetrahydroxidozincate(II)",
      },
      practiceSet: [
        { prompt: "State of Co in \\(\\mathrm{[CoCl_2(en)_2]Cl}\\)?", answer: "+3" },
        { prompt: "Name of water as a ligand?", answer: "aqua" },
        { prompt: "Name of iron in an anion?", answer: "ferrate" },
        { prompt: "State of Pt in \\(\\mathrm{[Pt(NH_3)_2Cl_2]}\\)?", answer: "+2" },
      ],
      pyqExampleId: "36c499a7-8858-4b1c-8087-c75d4f7e88fe",
      traps: [
        {
          title: "The formula is right, the number is not",
          body: "\\(\\mathrm{[CoCl_2(en)_2]Cl}\\) was named with cobalt(II). Work out the oxidation state of each option before you read the ligand names.",
        },
        {
          title: "Carbonyl or carbonato",
          body: "Carbonyl is neutral CO. \\(\\mathrm{CO_3^{2-}}\\) is carbonato. In 2025 this error made the option false.",
        },
        {
          title: "Ammine and amine",
          body: "\\(\\mathrm{NH_3}\\) as a ligand is ammine, with double m. Amine is an organic compound.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccc-isomers",
      name: "Isomers of complexes",
      intuition:
        "If an ion inside changes place with the one outside, the formula adds up to the same, but the solution holds other free ions.",
      definition:
        "- **Ionisation**: ligand and counter ion exchange. \\(\\mathrm{[Co(NH_3)_5SO_4]Br}\\) and \\(\\mathrm{[Co(NH_3)_5Br]SO_4}\\).\n" +
        "- **Linkage**: ambidentate ligand joined through the other atom.\n" +
        "- **Coordination**: both ions are complexes and exchange ligands.\n" +
        "- **Solvate**: water inside or outside.\n" +
        "- **Geometrical**: cis and trans in \\(\\mathrm{MA_2B_2}\\) (square planar) and \\(\\mathrm{MA_4B_2}\\). Fac and mer in \\(\\mathrm{MA_3B_3}\\).\n" +
        "- **Optical**: no plane of symmetry, such as \\(\\mathrm{[Co(en)_3]^{3+}}\\) and cis-\\(\\mathrm{[Co(en)_2Cl_2]^+}\\).",
      visualizationSlug: "jee-complex-isomers",
      formula: {
        label: "Ionisation isomers",
        latex: "\\mathrm{[Co(NH_3)_5SO_4]Br\\quad\\text{and}\\quad[Co(NH_3)_5Br]SO_4}",
      },
      authoredExample: {
        prompt: "One of the two isomers gives a white solid with \\(\\mathrm{BaCl_2}\\). Which one?",
        steps: [
          "Free sulphate is needed, so it must be outside the bracket.",
        ],
        answer: "\\(\\mathrm{[Co(NH_3)_5Br]SO_4}\\)",
      },
      selfCheckExample: {
        prompt: "What kind of isomers are \\(\\mathrm{[Cr(H_2O)_6]Cl_3}\\) and \\(\\mathrm{[Cr(H_2O)_5Cl]Cl_2\\cdot H_2O}\\)?",
        steps: [
          "Water has moved out of the bracket.",
        ],
        answer: "Solvate (hydrate) isomers",
      },
      practiceSet: [
        { prompt: "Geometrical isomers of \\(\\mathrm{[Pt(NH_3)_2Cl_2]}\\)?", answer: "2" },
        { prompt: "Isomerism from \\(\\mathrm{NO_2^-}\\) through N or O?", answer: "linkage" },
        { prompt: "Is \\(\\mathrm{[Co(en)_3]^{3+}}\\) optically active?", answer: "yes" },
        { prompt: "Fac and mer belong to which formula?", answer: "\\(\\mathrm{MA_3B_3}\\)" },
      ],
      pyqExampleId: "3ca3976f-9e28-4b58-b3b2-91bd6e9dbf26",
      traps: [
        {
          title: "Coordination isomers",
          body: "This name sounds general, but it needs a complex cation and a complex anion in one compound. Here bromide and sulphate are simple ions.",
        },
        {
          title: "Same colour, same compound",
          body: "The two give different tests: one with \\(\\mathrm{AgNO_3}\\), the other with \\(\\mathrm{BaCl_2}\\).",
        },
      ],
    },
  ],
};
