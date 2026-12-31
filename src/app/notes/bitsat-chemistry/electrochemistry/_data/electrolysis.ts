import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolysis and Faraday's Laws",
  title: "Electrolysis and Faraday's Laws",
  oneLineDefinition:
    "Turn current and time into moles of electrons, then into products.",
  whyItMatters:
    "4 questions. All start with charge equal to current times time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcec-faraday",
      name: "Faraday's laws and time of electrolysis",
      intuition:
        "Each electron delivers a fixed charge. Count moles of electrons and the product follows from the half reaction.",
      definition:
        "- \\(Q=It\\) (coulombs, time in **seconds**).\n" +
        "- Moles of electrons \\(=Q/96500\\).\n" +
        "- Mass deposited \\(=\\dfrac{MIt}{nF}\\).\n" +
        "- A fuel cell \\(\\mathrm{H_2-O_2}\\) makes water: **2 mol electrons** give 1 mol water (18 g, about 18 mL).",
      formula: {
        label: "Faraday's law",
        latex: "m=\\dfrac{M\\,I\\,t}{n\\,F}",
      },
      authoredExample: {
        prompt: "What time is needed to deposit 6.35 g of Cu (\\(M=63.5\\)) from \\(\\mathrm{Cu^{2+}}\\) with 10 A?",
        steps: [
          "Moles of Cu \\(=0.1\\), electrons \\(=0.2\\) mol.",
          "\\(t=0.2\\times96500/10\\).",
        ],
        answer: "1930 s",
      },
      selfCheckExample: {
        prompt: "How much water forms when 4 mol of electrons pass through a hydrogen oxygen fuel cell?",
        steps: [
          "2 mol electrons per mol water.",
        ],
        answer: "36 g",
      },
      practiceSet: [
        { prompt: "Charge of 2 A for 100 s?", answer: "200 C" },
        { prompt: "Faradays to deposit 1 mol of Al from \\(\\mathrm{Al^{3+}}\\)?", answer: "3" },
        { prompt: "Value of \\(F\\)?", answer: "96500 C/mol" },
        { prompt: "Moles of Ag from 0.5 F?", answer: "0.5" },
      ],
      pyqExampleId: "aaad986f-d8d8-47b5-be8c-2135a18863c9",
      traps: [
        {
          title: "Valency left out",
          body: "A doubly charged ion needs two electrons for each atom. Leaving this out halves the time.",
        },
        {
          title: "Hours and seconds",
          body: "Coulombs use seconds. Convert hours first and convert back at the end.",
        },
        {
          title: "Electrons per water",
          body: "Water from a fuel cell needs two electrons each, not one or four.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcec-ph",
      name: "pH after electrolysis of brine",
      intuition:
        "In sodium chloride solution, water is reduced at the cathode. Each electron leaves one hydroxide ion behind.",
      definition:
        "- **Cathode**: \\(2H_2O+2e^-\\to H_2+2OH^-\\).\n" +
        "- **Anode**: chloride gives \\(\\mathrm{Cl_2}\\).\n" +
        "- Moles of \\(\\mathrm{OH^-}\\) = moles of electrons.\n" +
        "- \\([OH^-]=\\dfrac{n_{e^-}}{V}\\), then \\(pH=14-pOH\\).",
      visualizationSlug: "jee-brine-electrolysis",
      formula: {
        label: "pH from the charge passed",
        latex: "pH=14+\\log\\dfrac{It}{F\\,V}",
      },
      authoredExample: {
        prompt: "1 A passes for 965 s through 1 L of \\(\\mathrm{NaCl}\\) solution. Find the pH.",
        steps: [
          "\\(n=965/96500=0.01\\).",
          "\\([OH^-]=0.01\\) M, pOH \\(=2\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Which gas forms at the anode in brine electrolysis?",
        steps: [
          "Chloride is discharged in concentrated solution.",
        ],
        answer: "\\(\\mathrm{Cl_2}\\)",
      },
      practiceSet: [
        { prompt: "pOH for \\([OH^-]=10^{-3}\\)?", answer: "3" },
        { prompt: "Gas at the cathode?", answer: "hydrogen" },
        { prompt: "Is the solution acidic or basic after electrolysis?", answer: "basic" },
        { prompt: "Moles of \\(\\mathrm{OH^-}\\) from 0.2 F?", answer: "0.2" },
      ],
      pyqExampleId: "d7f2cfde-d5fe-4e4d-96a7-10bb39ac2851",
      traps: [
        {
          title: "pOH as pH",
          body: "You get \\([OH^-]\\) first. Subtract pOH from 14.",
        },
        {
          title: "Volume ignored",
          body: "Divide the moles of hydroxide by the volume in litres.",
        },
        {
          title: "Sodium deposits",
          body: "Sodium is not deposited from water solution. Water is reduced instead.",
        },
      ],
    },
  ],
};
