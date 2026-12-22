import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_HA_POLYHALOGEN_NOTE: SubtopicNote = {
  subtopicName: "Polyhalogen Compounds",
  title: "Polyhalogen Compounds: Uses and Harmful Effects",
  oneLineDefinition:
    "Dichloromethane, chloroform, carbon tetrachloride, freons and DDT are useful solvents, refrigerants and insecticides, but each one harms health or the environment; MP asks their uses and their effects as short lists.",
  whyItMatters:
    "5 questions: one from 2023 and two each from 2024 and 2025. MP asked the chemical name of DDT (2023), two uses of DDT or of carbon tetrachloride (2024, a question and its OR), and three effects on humans of dichloromethane or of carbon tetrachloride (2025, again a question and its OR). The oxidation of chloroform to phosgene came in a 2024 question on the reactions page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcha-solvents",
      name: "Dichloromethane and carbon tetrachloride: uses and harm",
      intuition:
        "Both are excellent solvents that industry uses in large amounts, and both harm the people who breathe or touch them. Learn each one as two lists, what it is used for and what it does to the body, because MP asks one list or the other.",
      definition:
        "- **Dichloromethane (methylene chloride), CH₂Cl₂, uses:** solvent and paint remover, propellant in aerosols, process solvent in making drugs, metal cleaning and finishing solvent.\n" +
        "- **Dichloromethane, effects on humans:** it harms the central nervous system; low levels in air slightly impair hearing and vision; higher levels cause dizziness, nausea, and tingling and numbness in the fingers and toes; on the skin it causes intense burning and mild redness; in the eyes it can burn the cornea.\n" +
        "- **Carbon tetrachloride (tetrachloromethane), CCl₄, uses:** making refrigerants and propellants for aerosol cans, feedstock for chlorofluorocarbons and other chemicals, pharmaceutical manufacture and general solvent use. Until the mid 1960s it was a cleaning fluid (a degreasing agent and a home spot remover) and a fire extinguisher.\n" +
        "- **Carbon tetrachloride, effects on humans:** there is some evidence that it causes liver cancer; dizziness, light headedness, nausea and vomiting, which can permanently damage nerve cells; in severe cases stupor, coma, unconsciousness or death; it can make the heart beat irregularly or stop; it may irritate the eyes.\n" +
        "- **In the air,** carbon tetrachloride rises to the upper atmosphere and depletes the ozone layer, so more ultraviolet rays reach us.",
      table: {
        columns: ["Compound", "Two uses", "Effects on humans"],
        rows: [
          { cells: ["CH₂Cl₂", "Paint remover; aerosol propellant", "Nervous system harm; numb fingers and toes"] },
          { cells: ["CHCl₃", "Solvent for fats, alkaloids and iodine; making freon R-22", "Dizziness, fatigue, headache; liver and kidney damage"] },
          { cells: ["CCl₄", "Making refrigerants; feedstock for CFCs", "Liver cancer; nerve cell damage; irregular heartbeat"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write two uses of dichloromethane.",
        steps: [
          "It is a solvent, used as a paint remover and as a process solvent in making drugs.",
          "It is a propellant in aerosols, and a metal cleaning and finishing solvent.",
        ],
        answer: "Any two: paint remover, aerosol propellant, process solvent for drugs, metal cleaning solvent",
      },
      practiceSet: [
        { prompt: "Which layer of the atmosphere does carbon tetrachloride damage when it is released into the air?", answer: "The ozone layer" },
        { prompt: "Name the polyhalogen compound once used in fire extinguishers.", answer: "Carbon tetrachloride, CCl₄" },
        { prompt: "Which polyhalogen compound is widely used as a paint remover?", answer: "Dichloromethane, CH₂Cl₂" },
      ],
      pyqExampleId: "ec47a6ea-1ad5-4700-b211-f0d8f97aa8a6",
      traps: [
        {
          title: "The two lists swapped",
          body: "Impaired hearing and vision, numb fingers and toes and a burnt cornea belong to DICHLOROMETHANE. Liver cancer, coma, an irregular heartbeat and ozone depletion belong to CARBON TETRACHLORIDE.",
        },
        {
          title: "Uses written when effects are asked",
          body: "'Effects for human' asks for harm to the body; uses earn nothing there. Give the number of separate effects asked, one a line.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcha-ddt-chloroform",
      name: "Chloroform, iodoform, freons and DDT",
      intuition:
        "Each of these was once a wonder chemical: chloroform put patients to sleep, iodoform cleaned wounds, freons cooled fridges and DDT killed mosquitoes. Each was later limited because of a hidden harm, so learn the use and the harm together.",
      definition:
        "- **Chloroform, CHCl₃:** solvent for fats, alkaloids and iodine; today mainly used to make the freon refrigerant R-22; once a general anaesthetic. In air and light it is slowly oxidised to the very poisonous gas **phosgene** (carbonyl chloride): \\(2\\,\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{light}} 2\\,\\text{COCl}_2 + 2\\,\\text{HCl}\\). So it is stored in closed, dark coloured bottles filled completely, to keep air out.\n" +
        "- **Iodoform, CHI₃:** once used as an antiseptic; the effect comes from the free iodine it releases. It was replaced because of its objectionable smell.\n" +
        "- **Freons:** the chlorofluorocarbons of methane and ethane; stable, unreactive, non-toxic and easily liquefied. Freon 12 is CCl₂F₂, made from CCl₄ by the Swarts reaction. Used in aerosols, refrigeration and air conditioning. In the stratosphere they start radical chain reactions that upset the ozone balance.\n" +
        "- **DDT, p,p'-dichlorodiphenyltrichloroethane:** the first chlorinated organic insecticide, used against the mosquito that spreads malaria and the lice that carry typhus. Insects became resistant to it, it is highly toxic to fish, and being stable and fat soluble it is stored in fatty tissue and builds up in animals. It was banned in the United States in 1973.",
      table: {
        columns: ["Compound", "Use", "Why its use is limited"],
        rows: [
          { cells: ["Chloroform", "Solvent; making freon R-22", "Forms poisonous phosgene in air and light"] },
          { cells: ["Iodoform", "Antiseptic, earlier", "Objectionable smell"] },
          { cells: ["Freon 12, CCl₂F₂", "Refrigerant; aerosol propellant", "Upsets the ozone balance"] },
          { cells: ["DDT", "Insecticide", "Builds up in fatty tissue; toxic to fish"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is chloroform stored in closed, dark coloured bottles filled to the top? Write the equation.",
        steps: [
          "Air and light oxidise chloroform to phosgene, a poison: \\(2\\,\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{light}} 2\\,\\text{COCl}_2 + 2\\,\\text{HCl}\\)",
          "A dark bottle keeps out light; filling it completely keeps out air.",
        ],
        answer: "To stop its oxidation to poisonous phosgene (carbonyl chloride)",
      },
      practiceSet: [
        { prompt: "Write the formula of Freon 12.", answer: "CCl₂F₂" },
        { prompt: "Why was iodoform replaced as an antiseptic?", answer: "Because of its objectionable smell; its action came from the free iodine it releases" },
        { prompt: "Why does DDT build up in animals over time?", answer: "It is stable and fat soluble, is not broken down quickly, and is stored in fatty tissue" },
      ],
      pyqExampleId: "dc240668-15a4-42bd-8bd8-8f51ce74fd1c",
      traps: [
        {
          title: "DDT's name with the wrong counts",
          body: "It is p,p'-DIchloroDIphenylTRIchloroethane: one chlorine on each of the two benzene rings and three chlorines on one ethane carbon.",
        },
        {
          title: "Iodoform itself is the antiseptic",
          body: "The antiseptic action comes from the FREE IODINE that iodoform releases, not from iodoform itself.",
        },
        {
          title: "Chloroform's oxidation without the condition",
          body: "Write O₂ as a reactant and light over the arrow; the product is phosgene, COCl₂, with HCl.",
        },
      ],
    },
  ],
};
