import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_HA_POLYHALOGEN_NOTE: SubtopicNote = {
  subtopicName: "Polyhalogen Compounds",
  title: "Polyhalogen Compounds: Uses and Harm",
  oneLineDefinition:
    "Dichloromethane, chloroform, iodoform, carbon tetrachloride, freons and DDT: what each is used for, how it harms people or the environment, and the one or two equations the paper expects.",
  whyItMatters:
    "15 questions, all from UP Board papers: one in 2024, three in 2025 and eleven in 2026. These are \"write a short note\" and \"write the uses\" questions: freons and their effect on the ozone layer (2024, and four times in 2026), DDT (2024 and twice in 2026), carbon tetrachloride, chloroform and dichloromethane (2025 and 2026), and a 2026 MCQ on what chloroform forms in sunlight. A 2025 question asked why the hydrogen of chloroform is acidic.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcha-chloroform",
      name: "Dichloromethane, chloroform, iodoform and carbon tetrachloride",
      intuition:
        "These four are the halomethanes: methane with two, three or four hydrogens swapped for halogens. They dissolve oils and fats, so they are solvents; but the same property lets them get into the body, where they act on the nerves and the liver. For a short note, give the formula, two uses and two harmful effects.",
      definition:
        "- **Dichloromethane (methylene chloride), CH₂Cl₂:** solvent, paint remover, aerosol propellant, process solvent for drugs, metal cleaning. It harms the central nervous system: impaired hearing and vision at low levels, dizziness, nausea and numb fingers at higher levels; it burns the skin and the cornea.\n" +
        "- **Chloroform (trichloromethane), CHCl₃:** solvent for fats, alkaloids and iodine; its main use today is making the refrigerant **freon R-22**; once a general anaesthetic, now replaced by safer ones such as ether. In air and light it is slowly oxidised to **phosgene (COCl₂)**, an extremely poisonous gas, so it is kept in **closed dark coloured bottles filled to the brim**.\n" +
        "- **Iodoform (triiodomethane), CHI₃:** once an antiseptic; the action comes from the **free iodine** it releases. Its smell led to its replacement.\n" +
        "- **Carbon tetrachloride (tetrachloromethane), CCl₄:** used to make refrigerants and aerosol propellants and as feedstock for chlorofluorocarbons; a general solvent; until the mid 1960s a spot remover and fire extinguisher. It may cause liver cancer, dizziness and nausea, and in the upper atmosphere it **depletes the ozone layer**.\n" +
        "- **Acidic H of chloroform** (asked in 2025, not in the present NCERT chapter): three Cl atoms pull electrons away from the C-H bond by their -I effect, so a strong base can remove the H as a proton.",
      table: {
        columns: ["Compound", "Main uses", "Harm"],
        rows: [
          {
            cells: ["CH₂Cl₂, dichloromethane", "Paint remover, aerosol propellant, solvent for drug making and metal cleaning", "Acts on the nervous system; burns skin and cornea"],
            pyqExampleId: "a393478d-8bd7-440e-b952-209ea8da3eff",
            noteAmber: "Board 2026 asked a short note on the uses of dichloromethane.",
          },
          {
            cells: ["CHCl₃, chloroform", "Solvent for fats, alkaloids, iodine; making freon R-22", "Depresses the nervous system; damages liver and kidneys; forms phosgene in air and light"],
            pyqExampleId: "e510fbef-5a43-4301-a613-27bf99b424cd",
            noteAmber: "Board 2026 MCQ: chloroform is oxidised in sunlight to COCl₂.",
          },
          { cells: ["CHI₃, iodoform", "Antiseptic in the past (free iodine)", "Objectionable smell"] },
          {
            cells: ["CCl₄, carbon tetrachloride", "Refrigerants, aerosol propellants, CFC feedstock, solvent; once spot remover and fire extinguisher", "Liver damage, dizziness and nausea; depletes the ozone layer"],
            pyqExampleId: "4525388a-5af1-49df-86b5-b1eea956eaaa",
            noteAmber: "Board 2026 asked short notes on carbon tetrachloride in two different papers.",
          },
        ],
        caption: "Sections 6.8.1 to 6.8.4 of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Why is chloroform stored in closed, dark coloured bottles filled to the brim? Write the equation.",
        steps: [
          "In light, chloroform is slowly oxidised by the oxygen of air to phosgene, a very poisonous gas.",
          "\\(2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{light}} 2\\text{COCl}_2 + 2\\text{HCl}\\)",
          "A dark bottle keeps out light; filling it to the brim and closing it keeps out air.",
        ],
        answer: "To keep out light and air, which turn it into phosgene, COCl₂",
      },
      practiceSet: [
        { prompt: "Iodoform was once used as an antiseptic. What actually kills the germs?", answer: "The free iodine it releases, not iodoform itself" },
        { prompt: "Which polyhalogen compound was used in fire extinguishers until the mid 1960s?", answer: "Carbon tetrachloride, CCl₄" },
        { prompt: "Give two harmful effects of dichloromethane on people.", answer: "It harms the nervous system (dizziness, nausea, impaired hearing and vision) and burns the skin and eyes on contact" },
      ],
      pyqExampleId: "abe3e19a-b382-46b0-b3e0-76dfbc4160e3",
      traps: [
        {
          title: "Naming the wrong product of chloroform in light",
          body: "Chloroform in air and light gives phosgene, carbonyl chloride, COCl₂. It does not become CCl₄ or CH₂Cl₂.",
        },
        {
          title: "Uses with no harm, or harm with no uses",
          body: "A \"short note\" on CCl₄ or CH₂Cl₂ carries marks for both: two uses and two harmful effects. Write the formula and the IUPAC name too.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcha-freon-ddt",
      name: "Freons and DDT",
      intuition:
        "Freons were chosen because they are so stable: they do not burn, poison or corrode. That same stability is the problem. They do not break down near the ground, so they drift up to the stratosphere, where sunlight finally breaks them and the chlorine destroys ozone. DDT is the same story in living things: it does not break down, so it piles up in fat.",
      definition:
        "- **Freons** are the chlorofluorocarbon compounds of methane and ethane. **Freon-12 is CCl₂F₂**, made from CCl₄ by the **Swarts reaction**: \\(3\\text{CCl}_4 + 2\\text{SbF}_3 \\rightarrow 3\\text{CCl}_2\\text{F}_2 + 2\\text{SbCl}_3\\).\n" +
        "- Freons are extremely stable, unreactive, non-toxic, non-corrosive and easily liquefied gases. **Uses:** refrigeration, air conditioning, aerosol propellants.\n" +
        "- **Harm:** freon diffuses unchanged into the stratosphere and starts radical chain reactions that upset the ozone balance. Ultraviolet light gives chlorine atoms: \\(\\text{CF}_2\\text{Cl}_2 \\xrightarrow{h\\nu} {}^{\\bullet}\\text{CF}_2\\text{Cl} + \\text{Cl}^{\\bullet}\\); then \\(\\text{Cl}^{\\bullet} + \\text{O}_3 \\rightarrow \\text{ClO}^{\\bullet} + \\text{O}_2\\) and \\(\\text{ClO}^{\\bullet} + \\text{O} \\rightarrow \\text{Cl}^{\\bullet} + \\text{O}_2\\), so one chlorine atom destroys many ozone molecules. More ultraviolet light then reaches the earth.\n" +
        "- **DDT** is p,p'-dichlorodiphenyltrichloroethane, the first chlorinated organic insecticide. Made in 1873; its insecticide power was found in **1939 by Paul Muller**, who received the **1948 Nobel Prize** in Medicine and Physiology. Used against the mosquito that spreads malaria and lice that carry typhus.\n" +
        "- **Harm of DDT:** many insects became resistant; it is highly toxic to fish; it is chemically stable and fat soluble, is not metabolised quickly, and is **stored in fatty tissues**, building up over time. It was banned in the USA in 1973 but is still used in some places.",
      table: {
        columns: ["Point", "Freons (e.g. Freon-12, CCl₂F₂)", "DDT"],
        rows: [
          {
            cells: ["What it is", "Chlorofluorocarbons of methane and ethane", "p,p'-Dichlorodiphenyltrichloroethane, an insecticide"],
            pyqExampleId: "08e4aa8a-64b2-47bf-98f6-4c309eb0ffb8",
            noteAmber: "Board 2026 asked short notes on DDT in two different papers.",
          },
          {
            cells: ["Uses", "Refrigerators, air conditioners, aerosol propellants", "Killing mosquitoes (malaria) and lice (typhus)"],
            pyqExampleId: "bf49cbf6-7013-4e68-aff8-0b734e61f3b2",
            noteAmber: "Board 2026 asked notes on freons in three papers, and a Q4 in a fourth paper on their uses and their effect on the environment.",
          },
          { cells: ["Why it is a problem", "So stable it reaches the stratosphere unchanged", "So stable it is not broken down by animals"] },
          {
            cells: ["Harm", "Chlorine radicals destroy the ozone layer", "Builds up in fatty tissue; toxic to fish; insects become resistant"],
            pyqExampleId: "5dd2e58e-e0b9-4d25-9bd3-3e9c869241fd",
            noteAmber: "Board 2024 asked the uses and environmental effect of freons and DDT together.",
          },
        ],
        caption: "Sections 6.8.5 and 6.8.6 of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Write the equation for making Freon-12 from carbon tetrachloride and name the reaction.",
        steps: [
          "A metallic fluoride replaces two Cl atoms of CCl₄ by F: this is the Swarts reaction.",
          "\\(3\\text{CCl}_4 + 2\\text{SbF}_3 \\rightarrow 3\\text{CCl}_2\\text{F}_2 + 2\\text{SbCl}_3\\)",
        ],
        answer: "Swarts reaction; CCl₂F₂ (Freon-12)",
      },
      practiceSet: [
        { prompt: "Who discovered that DDT kills insects, and in which year?", answer: "Paul Muller, in 1939 (Nobel Prize 1948)" },
        { prompt: "Why does DDT build up inside animals over time?", answer: "It is fat soluble and not metabolised quickly, so it is stored in fatty tissue" },
        { prompt: "Write the full name of DDT.", answer: "p,p'-Dichlorodiphenyltrichloroethane" },
      ],
      pyqExampleId: "ec3eb45a-ae9d-4bc7-932d-beab3cc02c56",
      traps: [
        {
          title: "Calling freons poisonous gases",
          body: "Freons are non-toxic, non-corrosive and unreactive where we use them. Their harm is in the stratosphere, where ultraviolet light breaks them into chlorine atoms that destroy ozone.",
        },
        {
          title: "Getting the DDT dates wrong",
          body: "Made in 1873, found to be an insecticide in 1939, Nobel Prize in 1948, banned in the USA in 1973. Do not give 1873 as the year of the discovery of its use.",
        },
      ],
    },
  ],
};
