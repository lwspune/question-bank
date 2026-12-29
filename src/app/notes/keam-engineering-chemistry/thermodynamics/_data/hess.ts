import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CT_HESS_NOTE: SubtopicNote = {
  subtopicName: "Enthalpy of Reaction and Hess's Law",
  title: "Enthalpy of Reaction and Hess's Law",
  oneLineDefinition:
    "Enthalpies of formation and combustion, adding reactions, and enthalpies of bonds and phase changes.",
  whyItMatters:
    "16 questions: 4 from KEAM Pharmacy and 12 from KEAM Engineering (the largest page). Write products minus reactants every time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecct-formation",
      name: "Enthalpy of formation and of reaction",
      intuition:
        "Every compound is compared with its elements. So the enthalpy of any reaction comes from a table of formation values.",
      definition:
        "- \\(\\Delta_rH=\\sum\\Delta_fH(\\text{products})-\\sum\\Delta_fH(\\text{reactants})\\), each multiplied by its coefficient.\n" +
        "- \\(\\Delta_fH=0\\) for an element in its standard state: graphite, \\(\\mathrm{Br_2(l)}\\), \\(\\mathrm{H_2(g)}\\), rhombic sulphur.\n" +
        "- Not zero: diamond, \\(\\mathrm{Br_2(g)}\\), \\(\\mathrm{O_3}\\).\n" +
        "- Exothermic: combustion, neutralisation, formation of ammonia. The reverse reactions are endothermic.\n" +
        "- \\(\\mathrm{CaO+CO_2\\rightarrow CaCO_3}\\) is exothermic, the reverse of the decomposition of limestone.",
      formula: {
        label: "Reaction enthalpy",
        latex: "\\Delta_rH=\\sum\\Delta_fH_{prod}-\\sum\\Delta_fH_{react}",
      },
      authoredExample: {
        prompt: "Find \\(\\Delta_rH\\) for \\(\\mathrm{CO(g)}+\\mathrm{\\dfrac12O_2(g)}\\rightarrow \\mathrm{CO_2(g)}\\). \\(\\Delta_fH\\): \\(\\mathrm{CO}\\) \\(-110\\), \\(\\mathrm{CO_2}\\) \\(-393\\) kJ/mol.",
        steps: [
          "\\(\\mathrm{O_2}\\) is an element: 0.",
          "\\(-393-(-110)\\).",
        ],
        answer: "−283 kJ/mol",
      },
      selfCheckExample: {
        prompt: "Is \\(\\mathrm{H_2O(l)}\\rightarrow \\mathrm{H_2(g)}+\\mathrm{\\dfrac12O_2(g)}\\) exothermic or endothermic?",
        steps: [
          "It is the reverse of the burning of hydrogen.",
        ],
        answer: "Endothermic",
      },
      practiceSet: [
        { prompt: "\\(\\Delta_fH\\) of \\(\\mathrm{O_2(g)}\\)?", answer: "0" },
        { prompt: "Standard state of bromine?", answer: "liquid" },
        { prompt: "\\(\\Delta_fH\\) of water \\(-286\\): for decomposition of 2 mol?", answer: "+572 kJ" },
        { prompt: "Sign for any combustion?", answer: "negative" },
      ],
      pyqExampleId: "d57a85e6-4567-4d16-bd5e-882099ca379e",
      traps: [
        {
          title: "Coefficient forgotten",
          body: "Multiply each value by its number in the equation. Benzene gives six \\(\\mathrm{CO_2}\\) and three \\(\\mathrm{H_2O}\\).",
        },
        {
          title: "Bromine gas",
          body: "Bromine is a liquid in its standard state, so its vapour has a formation enthalpy above zero.",
        },
        {
          title: "Reactants subtracted wrongly",
          body: "Subtracting a negative value adds. Write the bracket before you put in the numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecct-law",
      name: "Combustion data and Hess's law",
      intuition:
        "The enthalpy change depends only on the start and the end, not on the path. So reactions can be added like equations.",
      definition:
        "- Reverse a reaction: change the sign. Multiply it: multiply \\(\\Delta H\\).\n" +
        "- From combustion values the order is turned round: \\(\\Delta_rH=\\sum\\Delta_cH(\\text{reactants})-\\sum\\Delta_cH(\\text{products})\\).\n" +
        "- Heat for a given mass: moles \\(\\times\\Delta H\\).",
      visualizationSlug: "cet-hess-cycle",
      formula: {
        label: "From combustion enthalpies",
        latex: "\\Delta_rH=\\sum\\Delta_cH_{react}-\\sum\\Delta_cH_{prod}",
      },
      authoredExample: {
        prompt: "Find \\(\\Delta_fH\\) of methane from \\(\\Delta_cH\\): C \\(-394\\), \\(\\mathrm{H_2}\\) \\(-286\\), \\(\\mathrm{CH_4}\\) \\(-890\\) kJ/mol.",
        steps: [
          "\\(\\mathrm{C}+\\mathrm{2H_2}\\rightarrow \\mathrm{CH_4}\\).",
          "\\(-394+2(-286)-(-890)=-966+890\\).",
        ],
        answer: "−76 kJ/mol",
      },
      selfCheckExample: {
        prompt: "\\(\\Delta_cH\\) of hydrogen is \\(-286\\) kJ/mol. How much heat is set free when 1 g burns?",
        steps: [
          "1 g is 0.5 mol.",
        ],
        answer: "143 kJ",
      },
      practiceSet: [
        { prompt: "\\(\\mathrm{A}\\rightarrow \\mathrm{B}\\) is \\(+20\\), \\(\\mathrm{B}\\rightarrow \\mathrm{C}\\) is \\(-50\\): \\(\\mathrm{A}\\rightarrow \\mathrm{C}\\)?", answer: "−30 kJ" },
        { prompt: "Reverse of a reaction with \\(\\Delta H=-75\\)?", answer: "+75 kJ" },
        { prompt: "Moles of \\(\\mathrm{CO_2}\\) in 22 g?", answer: "0.5" },
        { prompt: "Is enthalpy a state function?", answer: "yes" },
      ],
      pyqExampleId: "cc0d452f-6860-49d2-85d6-73a8313238da",
      traps: [
        {
          title: "Products minus reactants",
          body: "This rule is for formation values. With combustion values it gives the right number with the wrong sign, and both signs are printed.",
        },
        {
          title: "Sign of the released heat",
          body: "\"Enthalpy change\" is negative when heat is released. \"Heat set free\" is given as a positive number.",
        },
        {
          title: "Per gram or per mole",
          body: "Change the given mass into moles of the substance named in the data.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecct-phase",
      name: "Phase changes and bond enthalpies",
      intuition:
        "Melting and boiling need heat without any rise in temperature. Breaking a bond needs heat as well.",
      definition:
        "- Cooling water and freezing it: add both steps, each with a minus sign.\n" +
        "- \\(\\Delta_{fus}H\\) in kJ/mol: \\(\\mathrm{CCl_4}\\) 2.5, acetone 5.72, water 6.0, benzene about 10.\n" +
        "- \\(\\Delta_rH=\\sum\\text{(bonds broken)}-\\sum\\text{(bonds formed)}\\) for gases.\n" +
        "- Single bonds in kJ/mol: F-H 569, O-H 464, C-H 414, Si-H 293.\n" +
        "- Multiple bonds: C=C 611, C=N 615, \\(\\mathrm{C\\equiv N}\\) 891, \\(\\mathrm{N\\equiv N}\\) 946, \\(\\mathrm{C\\equiv O}\\) 1070.\n" +
        "- An ionic solid needs much more: NaCl 28.8 kJ/mol to melt.\n" +
        "- Weakest of the common single bonds: I-I 151 kJ/mol, below F-F 155.",
      formula: {
        label: "From bond enthalpies",
        latex: "\\Delta_rH=\\sum BE_{broken}-\\sum BE_{formed}",
      },
      authoredExample: {
        prompt: "Find \\(\\Delta H\\) when 1 mol of ice at 0°C becomes water at 50°C. \\(\\Delta_{fus}H=6.0\\) kJ/mol, \\(C_m=75\\) J/(K mol).",
        steps: [
          "Melting: 6.0 kJ. Heating: \\(75\\times50=3750\\) J \\(=3.75\\) kJ.",
        ],
        answer: "+9.75 kJ",
      },
      selfCheckExample: {
        prompt: "Bond enthalpies: H-H 436, Cl-Cl 242, H-Cl 431 kJ/mol. Find \\(\\Delta H\\) for \\(\\mathrm{H_2}+\\mathrm{Cl_2}\\rightarrow \\mathrm{2HCl}\\).",
        steps: [
          "\\(678-862\\).",
        ],
        answer: "−184 kJ",
      },
      practiceSet: [
        { prompt: "Stronger: O-H or C-H?", answer: "O-H" },
        { prompt: "Freezing: sign of enthalpy change?", answer: "negative" },
        { prompt: "Molar heat capacity of water, 4.2 J per gram per kelvin?", answer: "75.6 J/(K mol)" },
        { prompt: "Stronger: F-H or Si-H?", answer: "F-H" },
      ],
      pyqExampleId: "76aaef65-2a2b-42b0-8ffb-a292c4edb1cc",
      traps: [
        {
          title: "Only one of the two steps",
          body: "Freezing alone and cooling alone are both printed as options. The change needs both.",
        },
        {
          title: "Heat capacity per gram",
          body: "When it is given per gram, multiply by 18 for one mole of water.",
        },
        {
          title: "Formed minus broken",
          body: "For bonds the order is broken minus formed, the opposite of the formation rule.",
        },
      ],
    },
  ],
};
