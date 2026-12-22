import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_HA_POLYHALOGEN_NOTE: SubtopicNote = {
  subtopicName: "Polyhalogen Compounds",
  title: "Polyhalogen Compounds: Chloroform, CCl₄, Freons and DDT",
  oneLineDefinition:
    "Compounds with more than one halogen atom: dichloromethane, chloroform, iodoform and carbon tetrachloride are solvents or old medicines, freons are stable chlorofluorocarbons used in refrigeration that harm the ozone layer, and DDT is an insecticide that builds up in animals.",
  whyItMatters:
    "2 questions, both one-mark fill in the blanks: the most common freon in industrial use (2025) and the polyhalogen compound once used as an anaesthetic in surgery (2026 Exam 2). Learn one use and one harm for each compound, since the blank is filled from a list of words.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacha-chcl3-uses",
      name: "Dichloromethane, chloroform, iodoform and carbon tetrachloride",
      intuition:
        "These small chlorinated methanes dissolve fats and greases well, which made them useful solvents, and some acted on the body as medicines. The same action on the body is why they are now used with care: their vapours dull the nervous system, and some damage the liver.",
      definition:
        "- **Dichloromethane (methylene chloride), CH₂Cl₂:** a solvent and paint remover, a propellant in aerosols, a process solvent for drugs, a metal cleaning solvent. It harms the central nervous system.\n" +
        "- **Chloroform, CHCl₃:** a solvent for fats, alkaloids and iodine; today mainly used to make the freon refrigerant R-22. It was once used as a **general anaesthetic** in surgery, now replaced by safer anaesthetics such as ether. Its vapour depresses the central nervous system.\n" +
        "- **Storing chloroform:** air and light slowly oxidise it to **phosgene** (carbonyl chloride), an extremely poisonous gas, so it is kept in closed, dark coloured bottles filled to the top.\n" +
        "- **Iodoform, CHI₃:** used earlier as an antiseptic, but the action came from the free iodine it releases; its objectionable smell led to its replacement.\n" +
        "- **Carbon tetrachloride, CCl₄:** used to make refrigerants and aerosol propellants, as a feedstock for chlorofluorocarbons, and once as a cleaning fluid and fire extinguisher. Exposure may cause liver cancer; dizziness, nausea and vomiting are common effects.",
      table: {
        columns: ["Compound", "One use", "One harm or drawback"],
        rows: [
          { cells: ["Dichloromethane", "Paint remover and aerosol propellant", "Harms the central nervous system"] },
          { cells: ["Chloroform", "Making the refrigerant R-22", "Forms poisonous phosgene in air and light"] },
          { cells: ["Iodoform", "Old antiseptic", "Objectionable smell"] },
          { cells: ["Carbon tetrachloride", "Making refrigerants and propellants", "Linked to liver cancer"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is chloroform stored in closed, dark coloured bottles that are filled completely?",
        steps: [
          "In air and light chloroform is slowly oxidised to carbonyl chloride (phosgene), a very poisonous gas.",
          "Dark glass keeps light out, and a full, closed bottle leaves no air inside.",
        ],
        answer: "To stop its oxidation by air in light to the poisonous gas phosgene",
      },
      practiceSet: [
        { prompt: "What is the major use of chloroform today?", answer: "Making the freon refrigerant R-22" },
        { prompt: "Why did iodoform act as an antiseptic?", answer: "It releases free iodine, which is the real antiseptic" },
        { prompt: "Which polyhalogen compound was once used in homes as a spot remover and in fire extinguishers?", answer: "Carbon tetrachloride, CCl₄" },
        { prompt: "Give one use of dichloromethane.", answer: "Paint remover (also an aerosol propellant or a solvent in making drugs)" },
      ],
      pyqExampleId: "f982805c-931e-468d-ab59-959834571208",
      traps: [
        {
          title: "Ether named as the old anaesthetic",
          body: "Ether is the SAFER anaesthetic that REPLACED chloroform. The compound once used in surgery, and the polyhalogen one, is chloroform.",
        },
        {
          title: "Iodoform's antiseptic action credited to iodoform",
          body: "The antiseptic action comes from the free iodine it releases, not from iodoform itself.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacha-cfc-ddt",
      name: "Freons and DDT",
      intuition:
        "Freons are so stable that nothing breaks them down near the ground, which is why they were safe in a fridge, and also why they drift unchanged up to the stratosphere and attack the ozone there. DDT is just as stable and dissolves in fat, so an animal stores it instead of getting rid of it.",
      definition:
        "- **Freons:** the chlorofluorocarbon compounds of methane and ethane. They are extremely stable, unreactive, non-toxic, non-corrosive and easily liquefied gases.\n" +
        "- **Freon 12, CCl₂F₂,** is one of the most common freons in industrial use. It is made from tetrachloromethane by the Swarts reaction.\n" +
        "- **Uses:** aerosol propellants, refrigeration and air conditioning.\n" +
        "- **Harm:** freon diffuses unchanged into the stratosphere, where it starts radical chain reactions that upset the natural ozone balance. A thinner ozone layer lets more ultraviolet rays reach us.\n" +
        "- **DDT, p,p'-dichlorodiphenyltrichloroethane:** the first chlorinated organic insecticide. Paul Muller found it worked as an insecticide (1939) and received the Nobel Prize in 1948. It was used against the mosquito that spreads malaria and the lice that carry typhus.\n" +
        "- **Problems with DDT:** insects became resistant, it is highly toxic to fish, and because it is stable and fat soluble it is stored in fatty tissue and builds up in animals. The United States banned it in 1973.",
      table: {
        columns: ["Point", "Freons", "DDT"],
        rows: [
          { cells: ["What it is", "Chlorofluorocarbons of methane and ethane", "A chlorinated organic insecticide"] },
          { cells: ["Main use", "Refrigeration, air conditioning, aerosol propellants", "Killing mosquitoes and lice"] },
          { cells: ["Main harm", "Upsets the ozone balance in the stratosphere", "Builds up in animals; toxic to fish"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does DDT build up in the body of an animal over time?",
        steps: [
          "DDT is chemically stable and is not broken down quickly by animals.",
          "It is fat soluble, so it is deposited and stored in the fatty tissues; steady intake keeps adding to the store.",
        ],
        answer: "It is stable and fat soluble, so it is stored in fatty tissue instead of being broken down",
      },
      practiceSet: [
        { prompt: "Write the full name of DDT.", answer: "p,p'-Dichlorodiphenyltrichloroethane" },
        { prompt: "What are freons?", answer: "The chlorofluorocarbon compounds of methane and ethane" },
        { prompt: "By which reaction is freon 12 made from tetrachloromethane?", answer: "The Swarts reaction" },
        { prompt: "In which layer of the atmosphere do freons upset the ozone balance?", answer: "The stratosphere" },
      ],
      pyqExampleId: "66fd9a7f-0e57-4080-a467-e89f678bb6dd",
      traps: [
        {
          title: "Freons called toxic",
          body: "Freons are NON-toxic and unreactive near the ground. Their harm is to the ozone layer high in the stratosphere.",
        },
        {
          title: "DDT called a freon or a solvent",
          body: "DDT is an INSECTICIDE. Freons are refrigerants and propellants; chloroform and dichloromethane are the solvents.",
        },
      ],
    },
  ],
};
