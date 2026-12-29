import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolysis and Batteries",
  title: "Electrolysis and Batteries",
  oneLineDefinition:
    "Charge needed to form a substance, and what each battery is made of.",
  whyItMatters:
    "10 questions: 3 from KEAM Pharmacy and 7 from KEAM Engineering (all EASY, 3 from 2026). Write the half reaction first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecec-faraday",
      name: "Faraday's laws",
      intuition:
        "One mole of electrons carries 96500 C. The half reaction tells how many moles of electrons one mole of product needs.",
      definition:
        "- 1 F \\(=96500\\) C \\(=\\) 1 mol of electrons. \\(Q=It\\).\n" +
        "- Moles of product \\(=\\dfrac{Q}{nF}\\).\n" +
        "- \\(n\\) per mole: \\(\\mathrm{Ag}\\) 1, \\(\\mathrm{Cu}\\) 2, \\(\\mathrm{Al}\\) 3, \\(\\mathrm{H_2}\\) 2, \\(\\mathrm{Cl_2}\\) 2, \\(\\mathrm{O_2}\\) 4.\n" +
        "- Mass \\(=\\dfrac{M\\,I\\,t}{nF}\\).\n" +
        "- 1 mol of gas at STP is 22.4 L.\n" +
        "- The same charge deposits equivalent masses in the ratio \\(\\dfrac Mn\\).",
      visualizationSlug: "jee-brine-electrolysis",
      formula: {
        label: "Mass deposited",
        latex: "m=\\dfrac{M\\,I\\,t}{n\\,F}",
      },
      authoredExample: {
        prompt: "What mass of copper (63.5) is deposited by 9.65 A in 1000 s?",
        steps: [
          "\\(Q=9650\\) C \\(=0.1\\) F.",
          "Two electrons per atom: 0.05 mol.",
        ],
        answer: "3.175 g",
      },
      selfCheckExample: {
        prompt: "How many faradays give 5.6 L of \\(\\mathrm{H_2}\\) at STP?",
        steps: [
          "0.25 mol, with 2 electrons each.",
        ],
        answer: "0.5 F",
      },
      practiceSet: [
        { prompt: "Faradays for 1 mol of \\(\\mathrm{Cl_2}\\)?", answer: "2" },
        { prompt: "Moles of silver from 1 F?", answer: "1" },
        { prompt: "Charge of 2 A in 50 s?", answer: "100 C" },
        { prompt: "Faradays for 1 mol of Al from \\(\\mathrm{Al^{3+}}\\)?", answer: "3" },
      ],
      pyqExampleId: "9027d778-8ca1-4cfd-ba1d-442b8b3da21a",
      traps: [
        {
          title: "Oxygen needs four",
          body: "One \\(\\mathrm{O_2}\\) molecule comes from two waters and four electrons. With 2 in place of 4 the volume doubles, and that value is printed.",
        },
        {
          title: "Atoms or molecules",
          body: "Work with moles of the gas molecule, not of atoms.",
        },
        {
          title: "Extra data",
          body: "A cell potential given in the stem is not needed for a charge. Do not multiply by it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecec-battery",
      name: "Batteries and fuel cells",
      intuition:
        "A battery is a galvanic cell made for use. Exam questions ask for its anode, cathode and electrolyte.",
      definition:
        "- **Dry cell**: anode Zn, cathode carbon with \\(\\mathrm{MnO_2}\\), paste of \\(\\mathrm{NH_4Cl}\\) and \\(\\mathrm{ZnCl_2}\\), 1.5 V.\n" +
        "- **Mercury cell**: anode Zn-Hg amalgam, cathode \\(\\mathrm{HgO}\\) and carbon, electrolyte KOH and \\(\\mathrm{ZnO}\\) paste, 1.35 V, constant.\n" +
        "- **Lead storage**: anode Pb, cathode \\(\\mathrm{PbO_2}\\), electrolyte 38% \\(\\mathrm{H_2SO_4}\\). Rechargeable.\n" +
        "- **Nickel-cadmium**: rechargeable, longer life.\n" +
        "- **Fuel cell**: \\(\\mathrm{2H_2}+\\mathrm{O_2}\\rightarrow \\mathrm{2H_2O}\\) with NaOH solution. Finely divided Pt or Pd in the electrodes speeds it up.",
      formula: {
        label: "Lead storage, discharge",
        latex: "Pb+PbO_2+2H_2SO_4\\rightarrow2PbSO_4+2H_2O",
      },
      authoredExample: {
        prompt: "Why does a mercury cell keep a constant voltage during its life?",
        steps: [
          "The overall reaction is \\(\\mathrm{Zn(Hg)}+\\mathrm{HgO}\\rightarrow \\mathrm{ZnO}+\\mathrm{Hg}\\).",
          "No ion in solution changes its concentration.",
        ],
        answer: "No dissolved ion takes part in the overall reaction",
      },
      selfCheckExample: {
        prompt: "What happens to the acid when a lead storage battery discharges?",
        steps: [
          "\\(\\mathrm{H_2SO_4}\\) is used and water is formed.",
        ],
        answer: "It becomes more dilute",
      },
      practiceSet: [
        { prompt: "Cathode of the lead storage battery?", answer: "\\(\\mathrm{PbO_2}\\)" },
        { prompt: "Product of the hydrogen fuel cell?", answer: "water" },
        { prompt: "Is a dry cell rechargeable?", answer: "no" },
        { prompt: "Voltage of a mercury cell?", answer: "about 1.35 V" },
      ],
      pyqExampleId: "b5ed8c26-8fa2-4b81-9635-f7bb9f69d77f",
      traps: [
        {
          title: "Parts of other cells",
          body: "The paste of \\(\\mathrm{NH_4Cl}\\) and the \\(\\mathrm{MnO_2}\\) belong to the dry cell. They are printed as options for the mercury cell.",
        },
        {
          title: "Anode or electrolyte",
          body: "KOH with \\(\\mathrm{ZnO}\\) is the electrolyte of the mercury cell, not its anode.",
        },
        {
          title: "Concentration of the acid",
          body: "38%, not 60% and not 10%, and it is sulphuric acid.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecec-corrosion",
      name: "Corrosion and its prevention",
      intuition:
        "Rusting is a small galvanic cell on the metal surface. Keep air and water away, or give the electrons from another metal, and it stops.",
      definition:
        "- Anode: \\(\\mathrm{2Fe\\rightarrow2Fe^{2+}+4e^-}\\). Cathode: \\(\\mathrm{O_2+4H^++4e^-\\rightarrow2H_2O}\\).\n" +
        "- Rust is hydrated iron(III) oxide, \\(\\mathrm{Fe_2O_3.xH_2O}\\).\n" +
        "- Barrier: paint, or a chemical such as bisphenol.\n" +
        "- Metal cover: Sn or Zn, which is itself inert or protects the iron.\n" +
        "- Sacrificial electrode: Mg or Zn corrodes in place of the iron.",
      formula: {
        label: "Cell of rusting",
        latex: "\\mathrm{2Fe+O_2+4H^+\\rightarrow2Fe^{2+}+2H_2O}",
      },
      authoredExample: {
        prompt: "An iron pipe is joined to a block of magnesium. Which metal corrodes?",
        steps: [
          "Magnesium has the more negative electrode potential.",
        ],
        answer: "Magnesium",
      },
      selfCheckExample: {
        prompt: "Is iron oxidised or reduced when it rusts?",
        steps: [
          "It loses electrons.",
        ],
        answer: "Oxidised",
      },
      practiceSet: [
        { prompt: "Formula of rust?", answer: "hydrated iron(III) oxide" },
        { prompt: "Gas reduced at the cathode?", answer: "oxygen" },
        { prompt: "Organic compound used to cover the surface?", answer: "bisphenol" },
        { prompt: "Metal used in galvanising?", answer: "zinc" },
      ],
      pyqExampleId: "b63acd7e-4abc-485b-aba6-4eb3a2012808",
      traps: [
        {
          title: "Bisphenol or phenol",
          body: "Several phenols are printed together. The covering agent named by NCERT is bisphenol.",
        },
        {
          title: "Any metal does not help",
          body: "A cover of a less active metal protects only while it has no scratch. Zinc goes on protecting after a scratch.",
        },
      ],
    },
  ],
};
