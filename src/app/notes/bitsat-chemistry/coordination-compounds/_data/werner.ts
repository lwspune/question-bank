import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_CC_WERNER_NOTE: SubtopicNote = {
  subtopicName: "Werner's Theory, Names and Isomers",
  title: "Werner's Theory, Names and Isomers",
  oneLineDefinition:
    "Find the oxidation state of the metal and see which ions are free in solution.",
  whyItMatters:
    "2 questions. Both rest on knowing what is inside the square bracket and what is outside.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitccc-oxstate",
      name: "Oxidation state of the central metal",
      intuition:
        "Charges inside a complex add up to the charge on the whole ion. Find the unknown one by simple arithmetic.",
      definition:
        "- **Neutral** ligands: \\(\\mathrm{H_2O}\\), \\(\\mathrm{NH_3}\\), \\(\\mathrm{CO}\\), \\(\\mathrm{PPh_3}\\), en.\n" +
        "- **Anionic** ligands: \\(\\mathrm{Cl^-}\\), \\(\\mathrm{CN^-}\\), \\(\\mathrm{SO_4^{2-}}\\), oxalate (2\\(-\\)).\n" +
        "- In the **brown ring** complex, NO counts as \\(NO^+\\).\n" +
        "- Metal carbonyls often have the metal at zero or a **negative** state.\n" +
        "- In a two metal complex, divide the total between the metals.",
      formula: {
        label: "Charge balance",
        latex: "x_{metal}+\\sum q_{ligand}=q_{complex}",
      },
      authoredExample: {
        prompt: "Find the oxidation state of iron in \\(\\mathrm{K_4[Fe(CN)_6]}\\).",
        steps: [
          "The complex ion is \\(\\mathrm{[Fe(CN)_6]^{4-}}\\).",
          "\\(x-6=-4\\).",
        ],
        answer: "\\(+2\\)",
      },
      selfCheckExample: {
        prompt: "Find the oxidation state of Mn in \\(\\mathrm{[Mn(CO)_5]^-}\\).",
        steps: [
          "CO is neutral, so \\(x=-1\\).",
        ],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "Oxidation state of Co in \\(\\mathrm{[Co(NH_3)_6]Cl_3}\\)?", answer: "\\(+3\\)" },
        { prompt: "State of Cr in \\(\\mathrm{Cr(CO)_6}\\)?", answer: "0" },
        { prompt: "State of Pt in \\(\\mathrm{[PtCl_4]^{2-}}\\)?", answer: "\\(+2\\)" },
        { prompt: "Charge on the ligand oxalate?", answer: "\\(-2\\)" },
      ],
      pyqExampleId: "4d175e53-ee43-4d59-9729-1084707a606c",
      traps: [
        {
          title: "NO taken as neutral",
          body: "In the brown ring complex the nitrosyl counts as positive. Taking it as neutral gives the wrong state for iron.",
        },
        {
          title: "Total for two metals",
          body: "In a dinuclear ion the charge is shared. Do not give the whole charge to each metal.",
        },
        {
          title: "Negative oxidation state",
          body: "Carbonyl anions do carry a metal in a negative state. Do not reject an option only for that.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitccc-ionisation",
      name: "Counter ions and ionisation isomers",
      intuition:
        "Only ions outside the bracket come free in water. Ligands inside stay attached and do not react with a precipitating agent.",
      definition:
        "- Ions **outside** the bracket are free and give their usual tests.\n" +
        "- **Ionisation isomers** swap a ligand with a counter ion.\n" +
        "- \\(\\mathrm{Ag^+}\\) gives white AgCl, pale yellow AgBr, yellow AgI.\n" +
        "- \\(\\mathrm{Ba^{2+}}\\) gives white \\(\\mathrm{BaSO_4}\\).\n" +
        "- Ions inside the bracket give **no** precipitate.",
      visualizationSlug: "jee-complex-isomers",
      formula: {
        label: "Ionisation of a complex",
        latex: "[Co(NH_3)_5Cl]SO_4\\to[Co(NH_3)_5Cl]^{2+}+SO_4^{2-}",
      },
      authoredExample: {
        prompt: "How many moles of AgCl form when excess \\(\\mathrm{AgNO_3}\\) is added to 1 mol of \\(\\mathrm{[Cr(H_2O)_5Cl]Cl_2}\\)?",
        steps: [
          "Only the two outer chloride ions are free.",
        ],
        answer: "2 mol",
      },
      selfCheckExample: {
        prompt: "Write the ionisation isomer of \\(\\mathrm{[Pt(NH_3)_4Cl_2]Br_2}\\).",
        steps: [
          "Exchange a ligand chloride with an outer bromide.",
        ],
        answer: "\\(\\mathrm{[Pt(NH_3)_4Br_2]Cl_2}\\)",
      },
      practiceSet: [
        { prompt: "Free ions from 1 formula unit of \\(\\mathrm{K_3[Fe(CN)_6]}\\)?", answer: "4" },
        { prompt: "Does \\(\\mathrm{[Co(NH_3)_6]Cl_3}\\) give AgCl?", answer: "yes, 3 mol" },
        { prompt: "Precipitate of free \\(\\mathrm{SO_4^{2-}}\\) with \\(\\mathrm{BaCl_2}\\)?", answer: "white \\(\\mathrm{BaSO_4}\\)" },
        { prompt: "Do isomers have the same formula?", answer: "yes" },
      ],
      pyqExampleId: "63a33e33-f2f0-4f96-b61f-9fef09309ccb",
      traps: [
        {
          title: "Reading only one statement",
          body: "Test every statement in turn before choosing the option that says all are correct.",
        },
        {
          title: "Ligand counted as free",
          body: "A group inside the bracket does not react, even if it is the same as the counter ion.",
        },
        {
          title: "Which precipitate",
          body: "The colour of the precipitate names the ion that was outside. An isomer gives a different precipitate from the same reagent.",
        },
      ],
    },
  ],
};
