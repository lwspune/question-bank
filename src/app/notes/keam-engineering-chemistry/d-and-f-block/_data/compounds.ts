import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_DF_COMPOUNDS_NOTE: SubtopicNote = {
  subtopicName: "Compounds and Catalysts",
  title: "Compounds and Catalysts",
  oneLineDefinition:
    "Catalysts in industry, interstitial compounds, nature of oxides, dichromate and permanganate.",
  whyItMatters:
    "23 questions: 8 from KEAM Pharmacy and 15 from KEAM Engineering (6 from 2024). A list of names and formulas.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecdf-catalyst",
      name: "Transition metals as catalysts",
      intuition:
        "A metal that can change its oxidation state can take electrons from one reactant and pass them to another.",
      definition:
        "- \\(\\mathrm{V_2O_5}\\): contact process, \\(\\mathrm{SO_2}\\) to \\(\\mathrm{SO_3}\\).\n" +
        "- Fe: **Haber** process. Ni: hydrogenation of fats.\n" +
        "- \\(\\mathrm{PdCl_2}\\): **Wacker** process, ethene to ethanal.\n" +
        "- \\(\\mathrm{TiCl_4}\\) with \\(\\mathrm{Al(CH_3)_3}\\): **Ziegler** catalyst, polythene.\n" +
        "- \\(\\mathrm{MnO_2}\\): decomposition of \\(\\mathrm{KClO_3}\\).\n" +
        "- \\(\\mathrm{Fe^{3+}}\\): iodide with peroxodisulphate.\n" +
        "- \\(\\mathrm{MnO_2}\\) is also used in dry battery cells.",
      formula: {
        label: "Iron(III) at work",
        latex: "2Fe^{3+}+2I^-\\rightarrow2Fe^{2+}+I_2",
      },
      authoredExample: {
        prompt: "How is \\(\\mathrm{Fe^{3+}}\\) formed again in the reaction of iodide with \\(\\mathrm{S_2O_8^{2-}}\\)?",
        steps: [
          "\\(\\mathrm{2Fe^{2+}}+\\mathrm{S_2O_8^{2-}}\\rightarrow \\mathrm{2Fe^{3+}}+\\mathrm{2SO_4^{2-}}\\).",
        ],
        answer: "Peroxodisulphate oxidises \\(\\mathrm{Fe^{2+}}\\) back",
      },
      selfCheckExample: {
        prompt: "Which two properties make transition metals good catalysts?",
        steps: [
          "They change oxidation state and offer a surface.",
        ],
        answer: "Variable oxidation state and adsorption on the surface",
      },
      practiceSet: [
        { prompt: "Catalyst of the contact process?", answer: "\\(\\mathrm{V_2O_5}\\)" },
        { prompt: "Catalyst for ammonia?", answer: "iron" },
        { prompt: "Product of the Wacker process?", answer: "ethanal" },
        { prompt: "Catalyst for vegetable oil to fat?", answer: "nickel" },
      ],
      pyqExampleId: "faa04937-7232-4f61-920b-d1af044384c1",
      traps: [
        {
          title: "Properties that are true but not the reason",
          body: "High melting point and density are true for these metals, but do not explain catalysis.",
        },
        {
          title: "Iron(II) or iron(III)",
          body: "The iodide must first be oxidised, so the ion that starts is \\(\\mathrm{Fe^{3+}}\\). KEAM offers both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecdf-interstitial",
      name: "Interstitial compounds",
      intuition:
        "Small atoms of H, C or N slip into the gaps of a metal crystal. They change its strength but not its metallic nature.",
      definition:
        "- Examples: \\(\\mathrm{TiC}\\), \\(\\mathrm{Mn_4N}\\), \\(\\mathrm{Fe_3H}\\), \\(\\mathrm{VH_{0.56}}\\), \\(\\mathrm{TiH_{1.7}}\\).\n" +
        "- Usually **non-stoichiometric**, neither ionic nor covalent.\n" +
        "- Melting point higher than the pure metal, very hard, conduct like metals, chemically inert.",
      formula: {
        label: "Atoms that fit",
        latex: "H,\\ C,\\ N,\\ B",
      },
      authoredExample: {
        prompt: "Why is steel harder than pure iron?",
        steps: [
          "Carbon atoms sit in the gaps and stop the layers from sliding.",
        ],
        answer: "Carbon in interstitial positions",
      },
      selfCheckExample: {
        prompt: "Do interstitial compounds conduct electricity?",
        steps: [
          "The metal lattice stays.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is an ordinary oxide of a metal interstitial?", answer: "no" },
        { prompt: "Stoichiometric or not?", answer: "usually not" },
        { prompt: "Reactive or inert?", answer: "inert" },
        { prompt: "Melting point compared with the metal?", answer: "higher" },
      ],
      pyqExampleId: "0411d5cf-62f5-4b07-8930-350c54ad6046",
      traps: [
        {
          title: "A fraction in the formula",
          body: "A subscript such as 1.7 is a sign of an interstitial compound, not a misprint.",
        },
        {
          title: "Whole numbers too",
          body: "Some interstitial compounds have whole numbers. Look for H, C or N with a metal; oxygen forms an ordinary oxide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecdf-oxides",
      name: "Nature of oxides",
      intuition:
        "In a low state the metal behaves like a metal and its oxide is basic. In a high state it behaves like a non-metal and the oxide is acidic.",
      definition:
        "- **Basic**: \\(\\mathrm{CrO}\\), \\(\\mathrm{MnO}\\), \\(\\mathrm{V_2O_3}\\), \\(\\mathrm{FeO}\\).\n" +
        "- **Amphoteric**: \\(\\mathrm{Cr_2O_3}\\), \\(\\mathrm{V_2O_5}\\), \\(\\mathrm{MnO_2}\\), \\(\\mathrm{ZnO}\\).\n" +
        "- **Acidic**: \\(\\mathrm{CrO_3}\\), \\(\\mathrm{Mn_2O_7}\\).\n" +
        "- **Mixed**: \\(\\mathrm{Mn_3O_4}\\) \\(=\\) \\(\\mathrm{MnO.Mn_2O_3}\\) and \\(\\mathrm{Fe_3O_4}\\) \\(=\\) \\(\\mathrm{FeO.Fe_2O_3}\\).\n" +
        "- \\(\\mathrm{Mn_2O_7}\\) is a green oil, covalent.",
      formula: {
        label: "Trend",
        latex: "\\text{oxidation state}\\uparrow\\ \\Rightarrow\\ \\text{acidity}\\uparrow",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{MnO}\\), \\(\\mathrm{MnO_2}\\) and \\(\\mathrm{Mn_2O_7}\\) in increasing acidity.",
        steps: [
          "States: \\(+2\\), \\(+4\\), \\(+7\\).",
        ],
        answer: "\\(\\mathrm{MnO}\\) < \\(\\mathrm{MnO_2}\\) < \\(\\mathrm{Mn_2O_7}\\)",
      },
      selfCheckExample: {
        prompt: "Which acid forms when \\(\\mathrm{CrO_3}\\) dissolves in water?",
        steps: [
          "It is the anhydride of chromic acid.",
        ],
        answer: "Chromic acid, \\(\\mathrm{H_2CrO_4}\\)",
      },
      practiceSet: [
        { prompt: "Nature of \\(\\mathrm{Cr_2O_3}\\)?", answer: "amphoteric" },
        { prompt: "State of Cr in \\(\\mathrm{CrO_3}\\)?", answer: "+6" },
        { prompt: "States of iron in \\(\\mathrm{Fe_3O_4}\\)?", answer: "+2 and +3" },
        { prompt: "Acid from \\(\\mathrm{Mn_2O_7}\\)?", answer: "\\(\\mathrm{HMnO_4}\\)" },
      ],
      pyqExampleId: "c2ee28c2-c6ac-4b49-81df-f1662f419a04",
      traps: [
        {
          title: "\\(\\mathrm{V_2O_5}\\) is not the most acidic",
          body: "Vanadium is in its highest state, but the oxide is amphoteric. In a list with \\(\\mathrm{CrO_3}\\) choose \\(\\mathrm{CrO_3}\\).",
        },
        {
          title: "Mixed oxide",
          body: "A mixed oxide has the metal in two states. \\(\\mathrm{Mn_2O_3}\\) has only one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecdf-salts",
      name: "Potassium dichromate and permanganate",
      intuition:
        "Both hold a metal in its highest state, so both take electrons eagerly. In acid they turn into the coloured lower ions.",
      definition:
        "- **Chromite ore** is \\(\\mathrm{FeCr_2O_4}\\). It is fused with \\(\\mathrm{Na_2CO_3}\\) in air.\n" +
        "- \\(\\mathrm{Cr_2O_7^{2-}}+\\mathrm{14H^+}+\\mathrm{6e^-}\\rightarrow \\mathrm{2Cr^{3+}}+\\mathrm{7H_2O}\\), orange to green. \\(E^\\circ=1.33\\) V.\n" +
        "- \\(\\mathrm{MnO_4^-}+\\mathrm{8H^+}+\\mathrm{5e^-}\\rightarrow \\mathrm{Mn^{2+}}+\\mathrm{4H_2O}\\), purple to colourless. \\(E^\\circ=1.52\\) V.\n" +
        "- \\(\\mathrm{KMnO_4}\\): \\(\\mathrm{MnO_2}\\) fused with KOH and an oxidising agent gives green \\(\\mathrm{K_2MnO_4}\\), which is then oxidised.\n" +
        "- \\(\\mathrm{MnO_4^-}\\) is **tetrahedral**, diamagnetic, and like \\(\\mathrm{KClO_4}\\) in structure.\n" +
        "- Both oxidise \\(\\mathrm{I^-}\\), \\(\\mathrm{Fe^{2+}}\\), \\(\\mathrm{Sn^{2+}}\\), \\(\\mathrm{H_2S}\\) and oxalate (to \\(\\mathrm{CO_2}\\)), but not fluoride.\n" +
        "- \\(\\mathrm{2CrO_4^{2-}}+\\mathrm{2H^+}\\rightleftharpoons \\mathrm{Cr_2O_7^{2-}}+\\mathrm{H_2O}\\): yellow in base, orange in acid.\n" +
        "- Dichromate ion: two tetrahedra that share one oxygen, Cr-O-Cr angle 126°.\n" +
        "- Heating at 513 K: \\(\\mathrm{2KMnO_4}\\rightarrow \\mathrm{K_2MnO_4}+\\mathrm{MnO_2}+\\mathrm{O_2}\\).\n" +
        "- In the laboratory \\(\\mathrm{Mn^{2+}}\\) is oxidised to \\(\\mathrm{MnO_4^-}\\) by peroxodisulphate, \\(\\mathrm{K_2S_2O_8}\\).\n" +
        "- \\(\\mathrm{KMnO_4}\\) also shows a weak paramagnetism that depends on temperature.",
      formula: {
        label: "Permanganate in acid",
        latex: "MnO_4^-+8H^++5e^-\\rightarrow Mn^{2+}+4H_2O",
      },
      authoredExample: {
        prompt: "Balance \\(\\mathrm{MnO_4^-}+\\mathrm{xH_2O}+\\mathrm{3e^-}\\rightarrow \\mathrm{MnO_2}+\\mathrm{yOH^-}\\).",
        steps: [
          "Charge: \\(-1-3=-4\\), so \\(y=4\\).",
          "Hydrogen: \\(2x=4\\).",
        ],
        answer: "x = 2 and y = 4",
      },
      selfCheckExample: {
        prompt: "What colour appears when NaOH is added to orange dichromate solution?",
        steps: [
          "Base turns it into chromate.",
        ],
        answer: "Yellow",
      },
      practiceSet: [
        { prompt: "Shape of the chromate ion?", answer: "tetrahedral" },
        { prompt: "State of Mn in potassium manganate?", answer: "+6" },
        { prompt: "Oxalate is oxidised to?", answer: "\\(\\mathrm{CO_2}\\)" },
        { prompt: "Colour of the manganate ion?", answer: "green" },
      ],
      pyqExampleId: "6f9411af-cd9c-4a56-a7f8-657235f08926",
      traps: [
        {
          title: "Order of x, y and z",
          body: "The numbers 14, 6 and 7 appear in all orders. Match H first, then electrons, then water.",
        },
        {
          title: "Paramagnetic or not",
          body: "\\(\\mathrm{MnO_4^-}\\) has no d electron, so it is diamagnetic. The green \\(\\mathrm{MnO_4^{2-}}\\) has one unpaired electron.",
        },
        {
          title: "Ore formula",
          body: "Chromite is \\(\\mathrm{FeO.Cr_2O_3}\\). Adding the oxygen atoms gives four, not three.",
        },
      ],
    },
  ],
};
