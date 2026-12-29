import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_PB_G1415_NOTE: SubtopicNote = {
  subtopicName: "Groups 14 and 15",
  title: "Groups 14 and 15",
  oneLineDefinition:
    "Carbon and its family, then nitrogen and phosphorus.",
  whyItMatters:
    "10 questions, 10 of them EASY. Reducing acids of phosphorus came twice.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccpb-carbon",
      name: "Carbon dioxide, tetrahalides and oxides",
      intuition:
        "Carbon is small and has only s and p orbitals in its outer shell. This one fact explains why it differs from silicon and the rest.",
      definition:
        "- \\(\\mathrm{CCl_4}\\) is **not** hydrolysed: carbon has no d orbital to take a lone pair from water. \\(\\mathrm{SiCl_4}\\), \\(\\mathrm{GeCl_4}\\) and \\(\\mathrm{SnCl_4}\\) are.\n" +
        "- Oxides: \\(\\mathrm{CO_2}\\), \\(\\mathrm{SiO_2}\\) acidic. \\(\\mathrm{GeO_2}\\) mainly acidic. **\\(\\mathrm{SnO_2}\\) and \\(\\mathrm{PbO_2}\\) amphoteric**. CO neutral.\n" +
        "- Other amphoteric oxides: \\(\\mathrm{BeO}\\), \\(\\mathrm{Al_2O_3}\\), \\(\\mathrm{ZnO}\\).\n" +
        "- \\(\\mathrm{CO_2}\\) is only **slightly soluble** in water. This makes it important in living things and in rocks.\n" +
        "- \\(\\mathrm{CO_2}\\) is linear and is a gas; \\(\\mathrm{SiO_2}\\) is a network solid.",
      formula: {
        label: "Hydrolysis of silicon tetrachloride",
        latex: "\\mathrm{SiCl_4+4H_2O\\to Si(OH)_4+4HCl}",
      },
      authoredExample: {
        prompt: "Which can form a complex with six fluoride ions, C or Si?",
        steps: [
          "Silicon has empty 3d orbitals, carbon has none in its outer shell.",
        ],
        answer: "Si, as \\(\\mathrm{[SiF_6]^{2-}}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{ZnO}\\) dissolves in both HCl and NaOH. What is it called?",
        steps: [
          "It acts as a base and as an acid.",
        ],
        answer: "Amphoteric",
      },
      practiceSet: [
        { prompt: "Nature of carbon monoxide?", answer: "neutral" },
        { prompt: "Nature of \\(\\mathrm{Al_2O_3}\\)?", answer: "amphoteric" },
        { prompt: "Is \\(\\mathrm{SnCl_4}\\) hydrolysed?", answer: "yes" },
        { prompt: "Largest number of bonds that carbon can form?", answer: "4" },
      ],
      pyqExampleId: "023563d8-6cd3-4030-b899-a642c8ce6be2",
      traps: [
        {
          title: "Weak C-Cl bond?",
          body: "\\(\\mathrm{CCl_4}\\) resists water not because its bonds are strong, but because water has no empty orbital to attack.",
        },
        {
          title: "Two amphoteric oxides",
          body: "\\(\\mathrm{SnO_2}\\) and \\(\\mathrm{BeO}\\) were both options in 2022, and KEA accepted both. The question belongs to group 14, so \\(\\mathrm{SnO_2}\\) is the marked answer.",
        },
        {
          title: "Acidic nature of carbon dioxide",
          body: "It is a true property and a tempting option. KEA's answer is the low solubility, which is the line in the NCERT book.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpb-nitrogen",
      name: "Dinitrogen, hydrides and oxides of nitrogen",
      intuition:
        "The nitrogen molecule has a triple bond, so many nitrogen compounds break down to reach it when heated.",
      definition:
        "- **Give \\(\\mathrm{N_2}\\) on heating**: \\(\\mathrm{(NH_4)_2Cr_2O_7}\\), \\(\\mathrm{NH_4NO_2}\\), \\(\\mathrm{Ba(N_3)_2}\\) and \\(\\mathrm{NaN_3}\\).\n" +
        "- **Gives \\(\\mathrm{N_2O}\\)**: \\(\\mathrm{NH_4NO_3}\\). **Gives \\(\\mathrm{NH_3}\\)**: \\(\\mathrm{Mg_3N_2}\\) with water.\n" +
        "- Basic strength: \\(\\mathrm{NH_3}\\) > \\(\\mathrm{PH_3}\\) > \\(\\mathrm{AsH_3}\\) > \\(\\mathrm{SbH_3}\\) > \\(\\mathrm{BiH_3}\\).\n" +
        "- Bond angle and thermal stability fall in the same order. Reducing power rises.\n" +
        "- Oxides: \\(\\mathrm{N_2O}\\) and NO **neutral**, colourless. \\(\\mathrm{NO_2}\\) **brown, acidic**. \\(\\mathrm{N_2O_5}\\) solid, acidic.",
      formula: {
        label: "From ammonium dichromate",
        latex: "\\mathrm{(NH_4)_2Cr_2O_7\\ \\xrightarrow{\\Delta}\\ N_2+4H_2O+Cr_2O_3}",
      },
      authoredExample: {
        prompt: "Which hydride of group 15 is the strongest reducing agent among \\(\\mathrm{NH_3}\\), \\(\\mathrm{PH_3}\\) and \\(\\mathrm{SbH_3}\\)?",
        steps: [
          "The bond to hydrogen gets longer and weaker down the group.",
        ],
        answer: "\\(\\mathrm{SbH_3}\\)",
      },
      selfCheckExample: {
        prompt: "Name the gas from \\(\\mathrm{NH_4NO_2}\\) and the gas from \\(\\mathrm{NH_4NO_3}\\).",
        steps: [
          "Nitrite gives nitrogen, nitrate gives nitrous oxide.",
        ],
        answer: "\\(\\mathrm{N_2}\\) and \\(\\mathrm{N_2O}\\)",
      },
      practiceSet: [
        { prompt: "Colour of NO₂?", answer: "brown" },
        { prompt: "Nature of NO?", answer: "neutral" },
        { prompt: "Gas from magnesium nitride and water?", answer: "ammonia" },
        { prompt: "Oxide left when ammonium dichromate is heated: colour?", answer: "green" },
      ],
      pyqExampleId: "33961fea-bf55-454b-9bbd-6724b8eb8ee0",
      traps: [
        {
          title: "Nitrite and nitrate",
          body: "\\(\\mathrm{NH_4NO_2}\\) and \\(\\mathrm{NH_4NO_3}\\) look alike. The first gives \\(\\mathrm{N_2}\\) and the second \\(\\mathrm{N_2O}\\). This pair decided both questions.",
        },
        {
          title: "Order the other way",
          body: "The order of **basicity** falls down the group. An order that starts with \\(\\mathrm{SbH_3}\\) is the one for reducing power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpb-phosphorus",
      name: "Oxoacids and halides of phosphorus",
      intuition:
        "Hydrogen on oxygen is acidic. Hydrogen on phosphorus is not acidic, but it reduces other substances.",
      definition:
        "- **P-H bonds make a reducing agent**; **P-OH groups give the basicity**.\n" +
        "- \\(\\mathrm{H_3PO_2}\\): 2 P-H, 1 OH. Monobasic, **strong** reducing agent: \\(\\mathrm{Ag^+}\\) to Ag.\n" +
        "- \\(\\mathrm{H_3PO_3}\\): 1 P-H, 2 OH. Dibasic, reducing.\n" +
        "- \\(\\mathrm{H_3PO_4}\\): 0 P-H, 3 OH. Tribasic, not reducing.\n" +
        "- \\(\\mathrm{H_4P_2O_7}\\) and \\(\\mathrm{H_4P_2O_6}\\): no P-H bond.\n" +
        "- Solid \\(\\mathrm{PCl_5}\\) is ionic: tetrahedral \\(\\mathrm{[PCl_4]^+}\\) and octahedral \\(\\mathrm{[PCl_6]^-}\\). As a gas it is trigonal bipyramidal.",
      visualizationSlug: "jee-p-oxoacid-basicity",
      formula: {
        label: "Reducing silver nitrate",
        latex: "\\mathrm{4AgNO_3+2H_2O+H_3PO_2\\to4Ag+4HNO_3+H_3PO_4}",
      },
      authoredExample: {
        prompt: "How many moles of NaOH neutralise 1 mol of \\(\\mathrm{H_3PO_3}\\) fully?",
        steps: [
          "Only the two OH hydrogens are acidic.",
        ],
        answer: "2 mol",
      },
      selfCheckExample: {
        prompt: "Find the hybridisation of P in the two ions of solid \\(\\mathrm{PCl_5}\\).",
        steps: [
          "4 bonds and 6 bonds.",
        ],
        answer: "\\(sp^3\\) and \\(sp^3d^2\\)",
      },
      practiceSet: [
        { prompt: "Basicity of \\(\\mathrm{H_3PO_2}\\)?", answer: "1" },
        { prompt: "P-H bonds in \\(\\mathrm{H_3PO_4}\\)?", answer: "0" },
        { prompt: "Oxidation number of P in \\(\\mathrm{H_3PO_2}\\)?", answer: "+1" },
        { prompt: "Shape of \\(\\mathrm{[PCl_6]^-}\\)?", answer: "octahedral" },
      ],
      pyqExampleId: "e2f614f9-c4e3-411f-b4db-e6bfc62b5078",
      traps: [
        {
          title: "Charges swapped",
          body: "One option gives \\(+\\) to \\(\\mathrm{PCl_6}\\). The part with the extra chloride ion must be negative.",
        },
        {
          title: "Three hydrogens, three basic",
          body: "All three acids \\(\\mathrm{H_3PO_2}\\), \\(\\mathrm{H_3PO_3}\\) and \\(\\mathrm{H_3PO_4}\\) have 3 H, but only the OH ones count for basicity.",
        },
        {
          title: "Highest oxidation state",
          body: "Phosphorus in \\(\\mathrm{H_3PO_2}\\) is at \\(+1\\), a low state. An atom in its highest state could not reduce anything.",
        },
      ],
    },
  ],
};
