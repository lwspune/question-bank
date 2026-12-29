import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_PB_G1718_NOTE: SubtopicNote = {
  subtopicName: "Halogens, Noble Gases and Salt Analysis",
  title: "Halogens, Noble Gases and Salt Analysis",
  oneLineDefinition:
    "Trends in groups 17 and 18, and how ions in a salt are found.",
  whyItMatters:
    "6 questions. The two on salt analysis are the latest, from 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccpb-halogens",
      name: "Halogens and hydrogen halides",
      intuition:
        "Fluorine is so small that a new electron is pushed away by the ones already there. That is the exception in this group.",
      definition:
        "- Electronegativity and ionisation enthalpy: F > Cl > Br > I.\n" +
        "- **Electron gain enthalpy** (size of it): **Cl > F > Br > I**.\n" +
        "- Bond energy: \\(\\mathrm{Cl_2}\\) > \\(\\mathrm{Br_2}\\) > \\(\\mathrm{F_2}\\) > \\(\\mathrm{I_2}\\).\n" +
        "- Density, boiling point, size: rise from F to I.\n" +
        "- **Boiling point**: HF > HI > HBr > HCl. **Acid strength**: HI > HBr > HCl > HF.\n" +
        "- Thermal stability: HF > HCl > HBr > HI.",
      visualizationSlug: "ssc-periodic-groups",
      formula: {
        label: "Two orders with an exception",
        latex: "\\mathrm{\\Delta_{eg}H:\\ Cl>F>Br>I}\\qquad \\mathrm{bp:\\ HF>HI>HBr>HCl}",
      },
      authoredExample: {
        prompt: "Which hydrogen halide is the best reducing agent, and why?",
        steps: [
          "The bond in HI is the longest and weakest, so it gives hydrogen easily.",
        ],
        answer: "HI",
      },
      selfCheckExample: {
        prompt: "Which halogen molecule has the weakest bond?",
        steps: [
          "Iodine is the largest, and even \\(\\mathrm{F_2}\\) is a little stronger.",
        ],
        answer: "\\(\\mathrm{I_2}\\)",
      },
      practiceSet: [
        { prompt: "Lowest boiling hydrogen halide?", answer: "HCl" },
        { prompt: "Strongest acid: HF or HI in water?", answer: "HI" },
        { prompt: "Most electronegative element?", answer: "F" },
        { prompt: "State of bromine at room temperature?", answer: "liquid" },
      ],
      pyqExampleId: "24b88cdc-c282-47d0-8105-7de8bcbde53b",
      traps: [
        {
          title: "The smooth order",
          body: "Three of the four orders in the question were smooth and right. Electron gain enthalpy is the one that breaks at fluorine.",
        },
        {
          title: "HF first, then what",
          body: "HF is out of line because of hydrogen bonds. After it the order goes by size, so HI comes second and HCl last.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpb-noble",
      name: "Noble gases",
      intuition:
        "A full outer shell held close to the nucleus does not share electrons. The larger atoms hold them less tightly, so xenon can react.",
      definition:
        "- Order of reactivity: He is the least, Xe forms the most compounds.\n" +
        "- He has the **highest ionisation enthalpy** of all elements and no d orbitals to use.\n" +
        "- Xenon compounds: \\(\\mathrm{XeF_2}\\) linear, \\(\\mathrm{XeF_4}\\) square planar, \\(\\mathrm{XeO_3}\\) pyramidal.\n" +
        "- **Oganesson** (Og, 118) is man-made and radioactive: \\(98+20=118\\). **Radon** (86) is natural and radioactive.\n" +
        "- Uses: He in balloons and divers' tanks, Ne in signs, Ar in bulbs.",
      formula: {
        label: "Making element 118",
        latex: "\\mathrm{^{249}_{98}Cf+{}^{48}_{20}Ca\\to{}^{294}_{118}Og+3n}",
      },
      authoredExample: {
        prompt: "How many lone pairs are on Xe in \\(\\mathrm{XeF_2}\\)?",
        steps: [
          "8 outer electrons, 2 used in bonds.",
          "\\(\\dfrac62\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Which noble gas is most abundant in air?",
        steps: [
          "It is almost 1% of air by volume.",
        ],
        answer: "Argon",
      },
      practiceSet: [
        { prompt: "Atomic number of oganesson?", answer: "118" },
        { prompt: "Shape of \\(\\mathrm{XeF_4}\\)?", answer: "square planar" },
        { prompt: "Noble gas in a diver's tank with oxygen?", answer: "helium" },
        { prompt: "Outer electrons in helium?", answer: "2" },
      ],
      pyqExampleId: "1d4946be-991f-49f0-8e1a-520897c6e0ac",
      traps: [
        {
          title: "Neon or helium",
          body: "Both form no known ordinary compounds. The question asks for the least tendency, and that is helium, with the highest ionisation enthalpy.",
        },
        {
          title: "Radium is not a noble gas",
          body: "Radium is a group 2 metal, printed because it sounds like radon.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpb-salts",
      name: "Salt analysis: group reagents and anion tests",
      intuition:
        "Each reagent brings down one group of ions and leaves the rest in solution. The order of the groups makes the method work.",
      definition:
        "- **Group I**: dilute HCl, \\(\\mathrm{Pb^{2+}}\\). **II**: \\(\\mathrm{H_2S}\\) in HCl, \\(\\mathrm{Cu^{2+}}\\). **III**: \\(\\mathrm{NH_4Cl}\\) + \\(\\mathrm{NH_4OH}\\), \\(\\mathrm{Al^{3+}}\\), \\(\\mathrm{Fe^{3+}}\\).\n" +
        "- **IV**: \\(\\mathrm{H_2S}\\) in ammonia, \\(\\mathrm{Zn^{2+}}\\), \\(\\mathrm{Mn^{2+}}\\), \\(\\mathrm{Ni^{2+}}\\), \\(\\mathrm{Co^{2+}}\\). **V**: \\(\\mathrm{(NH_4)_2CO_3}\\), \\(\\mathrm{Ba^{2+}}\\), \\(\\mathrm{Sr^{2+}}\\), \\(\\mathrm{Ca^{2+}}\\). **VI**: \\(\\mathrm{Mg^{2+}}\\). **Zero**: \\(\\mathrm{NH_4^+}\\).\n" +
        "- **Dilute acid**: \\(\\mathrm{CO_3^{2-}}\\) brisk bubbles, \\(\\mathrm{S^{2-}}\\) rotten egg smell, \\(\\mathrm{NO_2^-}\\) brown gas.\n" +
        "- **Concentrated \\(\\mathrm{H_2SO_4}\\)**: \\(\\mathrm{Cl^-}\\) colourless fumes, \\(\\mathrm{Br^-}\\) reddish brown, \\(\\mathrm{I^-}\\) violet, \\(\\mathrm{NO_3^-}\\) brown.\n" +
        "- **\\(\\mathrm{AgNO_3}\\)**: AgCl white, AgBr pale yellow, AgI yellow.\n" +
        "- \\(\\mathrm{SO_4^{2-}}\\): white \\(\\mathrm{BaSO_4}\\), not soluble in acid.",
      formula: {
        label: "Group III",
        latex: "\\mathrm{Al^{3+}+3NH_3+3H_2O\\to Al(OH)_3\\downarrow+3NH_4^+}",
      },
      authoredExample: {
        prompt: "A salt gives bubbles with dilute HCl, and its solution gives a white solid with ammonium carbonate in group V. Suggest its ions.",
        steps: [
          "Bubbles of carbon dioxide: carbonate.",
          "Group V: barium, strontium or calcium.",
        ],
        answer: "\\(\\mathrm{CO_3^{2-}}\\) with \\(\\mathrm{Ba^{2+}}\\), \\(\\mathrm{Sr^{2+}}\\) or \\(\\mathrm{Ca^{2+}}\\)",
      },
      selfCheckExample: {
        prompt: "A salt gives violet vapour with concentrated \\(\\mathrm{H_2SO_4}\\). Name the anion.",
        steps: [
          "Iodine vapour is violet.",
        ],
        answer: "Iodide",
      },
      practiceSet: [
        { prompt: "Group of \\(\\mathrm{Fe^{3+}}\\)?", answer: "III" },
        { prompt: "Colour of silver bromide?", answer: "pale yellow" },
        { prompt: "Group reagent of group V?", answer: "ammonium carbonate" },
        { prompt: "Group of \\(\\mathrm{Ba^{2+}}\\)?", answer: "V" },
      ],
      pyqExampleId: "a1d9cac6-ba8a-41c7-9bdf-b8a5a8ba2529",
      traps: [
        {
          title: "Brown gas from two ions",
          body: "Nitrate also gives a brown gas, but it gives no precipitate with \\(\\mathrm{AgNO_3}\\). Use both clues.",
        },
        {
          title: "Pale yellow and yellow",
          body: "AgBr is pale yellow and AgI deep yellow. The brown vapour settles it as bromide.",
        },
        {
          title: "Ammonia and calcium",
          body: "\\(\\mathrm{Ca^{2+}}\\) and \\(\\mathrm{Ba^{2+}}\\) stay in solution in group III, since their hydroxides need more \\(\\mathrm{OH^-}\\) than ammonium chloride allows.",
        },
      ],
    },
  ],
};
