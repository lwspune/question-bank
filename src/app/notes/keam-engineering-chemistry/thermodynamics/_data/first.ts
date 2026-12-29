import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CT_FIRST_NOTE: SubtopicNote = {
  subtopicName: "First Law of Thermodynamics",
  title: "First Law of Thermodynamics",
  oneLineDefinition:
    "Types of system, heat, work, internal energy, and the link between enthalpy and internal energy.",
  whyItMatters:
    "18 questions: 10 from KEAM Pharmacy and 8 from KEAM Engineering (4 from 2025). The difference between ΔH and ΔU depends only on gas moles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecct-law",
      name: "Systems, processes and the first law",
      intuition:
        "Energy is never lost. What a system gains as heat and work must appear as internal energy.",
      definition:
        "- **Open** system: exchanges matter and energy. **Closed**: energy only. **Isolated**: neither.\n" +
        "- **Isothermal** \\(\\Delta T=0\\), **isobaric** \\(\\Delta p=0\\), **isochoric** \\(\\Delta V=0\\), **adiabatic** \\(q=0\\).\n" +
        "- \\(\\Delta U=q+w\\). Work done by the system is negative.\n" +
        "- Expansion against constant pressure: \\(w=-p\\,\\Delta V\\).\n" +
        "- Heat: \\(q=nC_m\\Delta T\\).\n" +
        "- Ideal gas: \\(\\Delta U=nC_v\\Delta T\\) and \\(\\Delta(pV)=nR\\Delta T\\).",
      visualizationSlug: "neet-chem-pv-work",
      formula: {
        label: "First law",
        latex: "\\Delta U=q+w",
      },
      authoredExample: {
        prompt: "A gas gives out 150 J of heat while 400 J of work is done on it. Find \\(\\Delta U\\).",
        steps: [
          "\\(q=-150\\) and \\(w=+400\\).",
        ],
        answer: "+250 J",
      },
      selfCheckExample: {
        prompt: "2 mol of an ideal gas with \\(C_v=20\\) J/(K mol) is heated by 50 K. Find \\(\\Delta U\\).",
        steps: [
          "\\(2\\times20\\times50\\).",
        ],
        answer: "2 kJ",
      },
      practiceSet: [
        { prompt: "Tea in a closed thermos flask: type of system?", answer: "isolated" },
        { prompt: "Adiabatic: which quantity is zero?", answer: "\\(q\\)" },
        { prompt: "3 mol, molar heat capacity 25, rise 10 K: heat?", answer: "750 J" },
        { prompt: "Free expansion into vacuum: work?", answer: "0" },
      ],
      pyqExampleId: "64317d02-d6df-499a-b06a-116fffe57d0f",
      traps: [
        {
          title: "Sign of work",
          body: "Work done by the system leaves it, so it is subtracted. Adding the two numbers gives a printed option.",
        },
        {
          title: "Adiabatic is not isothermal",
          body: "In an adiabatic process the temperature usually changes. Only the heat is zero.",
        },
        {
          title: "Mass or moles",
          body: "A molar heat capacity needs moles. Divide the mass by the molar mass first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecct-enthalpy",
      name: "Enthalpy and internal energy",
      intuition:
        "At constant pressure a reaction that makes gas must push the air away. That work is the difference between \\(\\Delta H\\) and \\(\\Delta U\\).",
      definition:
        "- \\(\\Delta H=\\Delta U+\\Delta n_gRT\\).\n" +
        "- \\(\\Delta n_g\\) = moles of gaseous products \\(-\\) moles of gaseous reactants. Liquids and solids do not count.\n" +
        "- A **bomb calorimeter** works at constant volume, so \\(q_v=\\Delta U=-C\\Delta T\\) for the amount burnt.\n" +
        "- If \\(\\Delta n_g=0\\), as for \\(\\mathrm{C}+\\mathrm{O_2}\\rightarrow \\mathrm{CO_2}\\), then \\(\\Delta H=\\Delta U\\).\n" +
        "- For one mole of an ideal gas \\(C_p-C_v=R\\).",
      formula: {
        label: "Enthalpy and internal energy",
        latex: "\\Delta H=\\Delta U+\\Delta n_g RT",
      },
      authoredExample: {
        prompt: "For \\(\\mathrm{N_2(g)}+\\mathrm{3H_2(g)}\\rightarrow \\mathrm{2NH_3(g)}\\), \\(\\Delta H=-92\\) kJ at 300 K. Find \\(\\Delta U\\). Take \\(R=8.3\\).",
        steps: [
          "\\(\\Delta n_g=2-4=-2\\), so \\(\\Delta n_gRT=-4980\\) J \\(=-4.98\\) kJ.",
          "\\(\\Delta U=-92+4.98\\).",
        ],
        answer: "about −87 kJ",
      },
      selfCheckExample: {
        prompt: "A bomb calorimeter of heat capacity 10 kJ/K warms by 4 K when 0.1 mol of a fuel burns. Find \\(\\Delta U\\) per mole.",
        steps: [
          "40 kJ for 0.1 mol.",
        ],
        answer: "−400 kJ/mol",
      },
      practiceSet: [
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{H_2}+\\mathrm{I_2}\\rightarrow \\mathrm{2HI}\\), all gases?", answer: "0" },
        { prompt: "\\(\\Delta n_g\\) for boiling 1 mol of water?", answer: "1" },
        { prompt: "\\(RT\\) at 300 K with \\(R=8.3\\)?", answer: "about 2.5 kJ/mol" },
        { prompt: "Bomb calorimeter measures which change?", answer: "\\(\\Delta U\\)" },
      ],
      pyqExampleId: "9704b0df-3dc2-4843-8822-ece865513505",
      traps: [
        {
          title: "Water is liquid",
          body: "In combustion at 298 K the water is a liquid and is left out of \\(\\Delta n_g\\).",
        },
        {
          title: "Wrong direction",
          body: "\\(\\Delta U=\\Delta H-\\Delta n_gRT\\). With a negative \\(\\Delta n_g\\), \\(\\Delta U\\) is less negative than \\(\\Delta H\\). The other sign is printed.",
        },
        {
          title: "Joule added to kilojoule",
          body: "\\(RT\\) comes in joules. Divide by 1000 before you combine it.",
        },
      ],
    },
  ],
};
