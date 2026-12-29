import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_HA_PREPARE_NOTE: SubtopicNote = {
  subtopicName: "Preparation and Polyhalogen Compounds",
  title: "Preparation and Polyhalogen Compounds",
  oneLineDefinition:
    "Halogen exchange, halides from alcohols, Wurtz coupling, and uses of compounds with several halogens.",
  whyItMatters:
    "16 questions: 7 from KEAM Pharmacy and 9 from KEAM Engineering (all EASY). Learn the reagent and the name together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecha-exchange",
      name: "Finkelstein and Swarts reactions",
      intuition:
        "One halogen can be replaced by another if one of the products leaves the solution.",
      definition:
        "- **Finkelstein**: \\(\\mathrm{RCl}+\\mathrm{NaI}\\rightarrow \\mathrm{RI}+\\mathrm{NaCl}\\) in dry acetone. \\(\\mathrm{NaCl}\\) does not dissolve there, so the reaction goes forward.\n" +
        "- **Swarts**: \\(\\mathrm{RBr}+\\mathrm{AgF}\\rightarrow \\mathrm{RF}+\\mathrm{AgBr}\\). Other fluorides: \\(\\mathrm{Hg_2F_2}\\), \\(\\mathrm{CoF_2}\\), \\(\\mathrm{SbF_3}\\).\n" +
        "- **Sandmeyer**: \\(\\mathrm{ArN_2^+Cl^-}\\) with \\(\\mathrm{Cu_2Cl_2}\\) gives \\(\\mathrm{ArCl}\\).\n" +
        "- **Williamson** makes ethers, **Kolbe** acids or alkanes.",
      formula: {
        label: "Finkelstein",
        latex: "R{-}Cl+NaI\\xrightarrow{\\text{dry acetone}}R{-}I+NaCl",
      },
      authoredExample: {
        prompt: "Which reagent changes 1-bromobutane into 1-fluorobutane?",
        steps: [
          "A fluoride of a heavy metal is needed.",
        ],
        answer: "AgF, the Swarts reaction",
      },
      selfCheckExample: {
        prompt: "Why is dry acetone chosen for the Finkelstein reaction?",
        steps: [
          "Compare the solubility of the two sodium salts.",
        ],
        answer: "NaI dissolves in it, NaCl and NaBr do not",
      },
      practiceSet: [
        { prompt: "Reaction that makes alkyl iodides?", answer: "Finkelstein" },
        { prompt: "Reaction that makes alkyl fluorides?", answer: "Swarts" },
        { prompt: "Reaction that makes aryl chlorides from diazonium salts?", answer: "Sandmeyer" },
        { prompt: "Salt that precipitates in acetone from RBr and NaI?", answer: "NaBr" },
      ],
      pyqExampleId: "16e0393e-727f-4bde-8597-1a03719c445e",
      traps: [
        {
          title: "Iodine or fluorine",
          body: "Both reactions exchange a halogen. F goes with Swarts, I with Finkelstein.",
        },
        {
          title: "Water as solvent",
          body: "In water the sodium chloride would stay dissolved and nothing would pull the reaction forward.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-make",
      name: "From alcohols and by coupling",
      intuition:
        "The OH of an alcohol is replaced by a halogen. The by-product tells which reagent was used.",
      definition:
        "- \\(\\mathrm{3ROH}+\\mathrm{PCl_3}\\rightarrow \\mathrm{3RCl}+\\mathrm{H_3PO_3}\\).\n" +
        "- \\(\\mathrm{ROH}+\\mathrm{PCl_5}\\rightarrow \\mathrm{RCl}+\\mathrm{POCl_3}+\\mathrm{HCl}\\).\n" +
        "- \\(\\mathrm{ROH}+\\mathrm{SOCl_2}\\rightarrow \\mathrm{RCl}+\\mathrm{SO_2}+\\mathrm{HCl}\\): best, because both by-products are gases.\n" +
        "- **Wurtz**: \\(\\mathrm{2RX}+\\mathrm{2Na}\\rightarrow \\mathrm{R-R}+\\mathrm{2NaX}\\). **Fittig**: two aryl halides. **Wurtz-Fittig**: one of each.\n" +
        "- HX adds to an alkene by Markovnikov's rule. With peroxide, HBr adds the other way.\n" +
        "- Grignard reagent: \\(\\mathrm{RX+Mg\\rightarrow RMgX}\\) in dry ether.",
      formula: {
        label: "With phosphorus trichloride",
        latex: "3ROH+PCl_3\\rightarrow3RCl+H_3PO_3",
      },
      authoredExample: {
        prompt: "What forms when bromobenzene and bromomethane react with sodium in dry ether?",
        steps: [
          "One aryl and one alkyl group join.",
        ],
        answer: "Toluene, the Wurtz-Fittig reaction",
      },
      selfCheckExample: {
        prompt: "Why is thionyl chloride preferred for making alkyl chlorides?",
        steps: [
          "Look at the by-products.",
        ],
        answer: "They are gases and escape",
      },
      practiceSet: [
        { prompt: "Phosphorus product from \\(\\mathrm{PCl_5}\\)?", answer: "\\(\\mathrm{POCl_3}\\)" },
        { prompt: "Fittig reaction of chlorobenzene gives?", answer: "biphenyl" },
        { prompt: "Propene with HBr, no peroxide?", answer: "2-bromopropane" },
        { prompt: "Wurtz product of methyl iodide?", answer: "ethane" },
      ],
      pyqExampleId: "9c0336fd-ccd0-4d5c-b200-bb319d40fbb2",
      traps: [
        {
          title: "Two acids of phosphorus",
          body: "\\(\\mathrm{PCl_3}\\) gives phosphorous acid, \\(\\mathrm{H_3PO_3}\\). \\(\\mathrm{H_3PO_4}\\) has phosphorus in the \\(+5\\) state.",
        },
        {
          title: "Carbons doubled",
          body: "The Wurtz product has twice the carbons of the halide. An odd number is a sign of a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-poly",
      name: "Polyhalogen compounds",
      intuition:
        "Compounds with several halogen atoms are heavy liquids that dissolve many things, but most of them harm the body or the ozone layer.",
      definition:
        "- \\(\\mathrm{CH_2Cl_2}\\): metal cleaning, paint remover.\n" +
        "- \\(\\mathrm{CHCl_3}\\): solvent for iodine and fats, now used to make **R-22** (\\(\\mathrm{CHClF_2}\\)). Air and light turn it into poisonous **phosgene** \\(\\mathrm{COCl_2}\\).\n" +
        "- \\(\\mathrm{CHI_3}\\): antiseptic.\n" +
        "- \\(\\mathrm{CCl_4}\\): refrigerants and propellants, makes **Freon-12** (\\(\\mathrm{CCl_2F_2}\\)).\n" +
        "- DDT: insecticide, stays in nature.",
      formula: {
        label: "Chloroform in air",
        latex: "2CHCl_3+O_2\\rightarrow2COCl_2+2HCl",
      },
      authoredExample: {
        prompt: "Why is chloroform kept in dark bottles filled to the top?",
        steps: [
          "Light and air oxidise it.",
        ],
        answer: "To stop the formation of phosgene",
      },
      selfCheckExample: {
        prompt: "Which compound frees iodine and so acts as an antiseptic?",
        steps: [
          "Yellow solid with a strong smell.",
        ],
        answer: "Iodoform",
      },
      practiceSet: [
        { prompt: "Formula of phosgene?", answer: "\\(\\mathrm{COCl_2}\\)" },
        { prompt: "Formula of Freon-12?", answer: "\\(\\mathrm{CCl_2F_2}\\)" },
        { prompt: "Use of methylene chloride?", answer: "metal cleaning and paint remover" },
        { prompt: "Why are freons harmful?", answer: "they destroy ozone" },
      ],
      pyqExampleId: "ddefeb2c-751d-4692-8e78-7b5106d6ec50",
      traps: [
        {
          title: "Freon-12 or R-22",
          body: "\\(\\mathrm{CCl_2F_2}\\) has no hydrogen, so it comes from \\(\\mathrm{CCl_4}\\). \\(\\mathrm{CHClF_2}\\) has one, so it comes from \\(\\mathrm{CHCl_3}\\).",
        },
        {
          title: "Count the carbons and hydrogens",
          body: "Only F replaces Cl in the Swarts reaction. The hydrogen atoms of the starting compound stay.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-direct",
      name: "Halogens on a chain, on a ring and from diazonium salts",
      intuition:
        "Light or heat puts a halogen on the chain. Iron in the dark puts it on the ring. For iodine and fluorine another way is needed.",
      definition:
        "- Alkane with \\(\\mathrm{Cl_2}\\) or \\(\\mathrm{Br_2}\\) in light: free radicals, a mixture of products.\n" +
        "- Iodination is reversible because HI forms. An oxidising agent such as \\(\\mathrm{HIO_3}\\) or \\(\\mathrm{HNO_3}\\) removes it.\n" +
        "- Toluene with \\(\\mathrm{Cl_2}\\) and Fe in the dark: o- and p-chlorotoluene. In light: \\(\\mathrm{C_6H_5CH_2Cl}\\).\n" +
        "- \\(\\mathrm{ArN_2^+Cl^-}\\) with KI: iodobenzene, without a copper salt. With \\(\\mathrm{Cu_2Cl_2}\\) or \\(\\mathrm{Cu_2Br_2}\\): the chloride or bromide.",
      formula: {
        label: "Iodine from the diazonium salt",
        latex: "\\mathrm{ArN_2^+Cl^-+KI\\rightarrow ArI+KCl+N_2}",
      },
      authoredExample: {
        prompt: "What forms from ethylbenzene and bromine in light?",
        steps: [
          "Free radicals take the hydrogen next to the ring.",
        ],
        answer: "1-Bromo-1-phenylethane",
      },
      selfCheckExample: {
        prompt: "Which reagent turns benzenediazonium chloride into bromobenzene?",
        steps: [
          "The Sandmeyer reaction.",
        ],
        answer: "\\(\\mathrm{Cu_2Br_2}\\) with HBr",
      },
      practiceSet: [
        { prompt: "Toluene with chlorine and iron in the dark gives?", answer: "o- and p-chlorotoluene" },
        { prompt: "Use of iodic acid in iodination?", answer: "it removes HI" },
        { prompt: "Benzenediazonium chloride with KI gives?", answer: "iodobenzene" },
        { prompt: "Type of reaction of methane with chlorine in light?", answer: "free radical substitution" },
      ],
      pyqExampleId: "7913f846-590a-4bf6-9025-7ae403b86f3b",
      traps: [
        {
          title: "Light or dark",
          body: "The same two compounds give a ring product in the dark with iron and a side chain product in light.",
        },
        {
          title: "Copper is not needed for iodine",
          body: "Options with cuprous iodide are printed beside KI. For iodobenzene, KI alone is used.",
        },
      ],
    },
  ],
};
