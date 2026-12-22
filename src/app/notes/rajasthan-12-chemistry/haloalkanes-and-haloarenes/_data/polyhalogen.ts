import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_HA_POLYHALOGEN_NOTE: SubtopicNote = {
  subtopicName: "Polyhalogen Compounds",
  title: "Chloroform and Freons: Uses, Hazards and Names",
  oneLineDefinition:
    "Chloroform (CHCl₃) is a solvent that air and light slowly oxidise to poisonous phosgene, and freons are chlorofluorocarbons of methane and ethane, such as Freon 12 (CCl₂F₂), used in refrigeration and aerosols, which harm the ozone layer.",
  whyItMatters:
    "2 questions, both MCQs: the 2023 paper asked the freon name of CF₂Cl₂ (Freon 12), and the 2026 paper asked the product when chloroform meets oxygen in light (phosgene).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcha-chcl3-air",
      name: "Chloroform: uses, effects and oxidation to phosgene",
      intuition:
        "Chloroform looks harmless in a bottle, but air and light work on it slowly and turn it into phosgene, a deadly gas. So the way it is stored is part of the chemistry: keep out light with a dark bottle and keep out air by filling the bottle to the top.",
      definition:
        "- **Uses:** a solvent for fats, alkaloids and iodine; its major use today is making the freon refrigerant R-22. It was once a general anaesthetic but has been replaced by safer ones such as ether.\n" +
        "- **Effects:** breathing its vapour depresses the central nervous system; about 900 ppm in air for a short time causes dizziness, fatigue and headache. Long exposure can damage the liver, where chloroform is metabolised to phosgene, and the kidneys.\n" +
        "- **Oxidation in light:** \\(2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{light}} 2\\text{COCl}_2 + 2\\text{HCl}\\). COCl₂ is carbonyl chloride, called phosgene, an extremely poisonous gas.\n" +
        "- **Storage:** in closed, dark coloured bottles filled completely, so that light and air are kept out.",
      table: {
        columns: ["Compound", "Formula", "Point to remember"],
        rows: [
          { cells: ["Chloroform (trichloromethane)", "CHCl₃", "Oxidised by air in light to phosgene"] },
          { cells: ["Phosgene (carbonyl chloride)", "COCl₂", "Extremely poisonous gas"] },
          { cells: ["Iodoform (triiodomethane)", "CHI₃", "Once an antiseptic; the action came from the free iodine it releases"] },
          { cells: ["Carbon tetrachloride (tetrachloromethane)", "CCl₄", "Starting material for freons by the Swarts reaction"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is chloroform kept in dark coloured bottles filled up to the brim? Support your answer with an equation.",
        steps: [
          "Light and oxygen together oxidise chloroform: \\(2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{light}} 2\\text{COCl}_2 + 2\\text{HCl}\\).",
          "The dark glass keeps out light and a full bottle leaves no air.",
        ],
        answer: "To stop its oxidation by air in light to poisonous phosgene, COCl₂",
      },
      practiceSet: [
        { prompt: "Give the chemical name of phosgene.", answer: "Carbonyl chloride, COCl₂" },
        { prompt: "State the major use of chloroform today.", answer: "Making the freon refrigerant R-22" },
        { prompt: "Why was iodoform once used as an antiseptic?", answer: "It releases free iodine, which is the real antiseptic" },
      ],
      pyqExampleId: "99144e51-c415-4b38-b70a-f8c0626db0e7",
      traps: [
        {
          title: "Phosgene confused with phosphine",
          body: "Phosgene is COCl₂, carbonyl chloride, made from chloroform. Phosphine is PH₃ and has nothing to do with this reaction. Read the name letter by letter in an MCQ.",
        },
        {
          title: "Storage answer with one condition only",
          body: "Give both: a DARK bottle against light and a COMPLETELY FILLED bottle against air. The oxidation needs both light and oxygen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcha-cfc-number",
      name: "Freons: what they are, their uses and their numbers",
      intuition:
        "Freons are so stable and unreactive that nothing in the lower air breaks them down. That is what made them good refrigerants and also what made them harmful: they drift up unchanged to the stratosphere and start radical chain reactions that destroy ozone.",
      definition:
        "- **Freons:** a family name for the chlorofluorocarbons (CFCs) of methane and ethane. These gases liquefy easily and are very stable, unreactive, non-toxic and non-corrosive.\n" +
        "- **Freon 12, CCl₂F₂:** one of the freons industry uses most; tetrachloromethane is turned into it by the Swarts reaction.\n" +
        "- **Uses:** aerosol propellants, refrigeration and air conditioning.\n" +
        "- **Harm:** freon reaches the stratosphere unchanged and starts radical chain reactions that upset the natural ozone balance.\n" +
        "- **Reading the number:** the units digit is the number of F atoms, the tens digit is (H atoms + 1) and the hundreds digit is (C atoms minus 1), dropped when it is zero. CCl₂F₂ has 1 C, 0 H and 2 F, so its digits are 0, 1, 2 and it is Freon 12.",
      table: {
        columns: ["Freon", "Formula", "C, H and F atoms"],
        rows: [
          { cells: ["Freon 11", "CCl₃F", "1, 0, 1"] },
          { cells: ["Freon 12", "CCl₂F₂", "1, 0, 2"] },
          { cells: ["Freon 22 (R-22)", "CHClF₂", "1, 1, 2"] },
        ],
      },
      selfCheckExample: {
        prompt: "Work out the freon number of CClF₃.",
        steps: [
          "CClF₃ has 1 carbon, 0 hydrogen and 3 fluorine atoms.",
          "Hundreds digit: \\(1 - 1 = 0\\) (dropped). Tens digit: \\(0 + 1 = 1\\). Units digit: 3.",
        ],
        answer: "Freon 13",
      },
      practiceSet: [
        { prompt: "Name the reaction by which Freon 12 is made from tetrachloromethane.", answer: "The Swarts reaction" },
        { prompt: "Give two uses of freons.", answer: "Any two of: aerosol propellants, refrigeration, air conditioning" },
        { prompt: "Which layer of the atmosphere do freons damage?", answer: "The ozone layer in the stratosphere" },
      ],
      pyqExampleId: "9745b39e-9611-4918-ba0a-d80286d5c07a",
      traps: [
        {
          title: "Freon number read from the chlorine atoms",
          body: "The digits come from C, H and F only; chlorine fills the remaining places. CCl₂F₂ is Freon 12, not Freon 22 or 112.",
        },
        {
          title: "Freons called toxic",
          body: "An MCQ may offer 'poisonous' as the problem with freons. It is wrong: freons are non-toxic. The damage they do is upstairs, where they break down the stratosphere's ozone.",
        },
      ],
    },
  ],
};
