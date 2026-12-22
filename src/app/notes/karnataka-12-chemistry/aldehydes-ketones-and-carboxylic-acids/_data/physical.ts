import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AK_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Aldehydes and Ketones",
  title: "Boiling Points, Odour and Solubility of Aldehydes and Ketones",
  oneLineDefinition:
    "Dipole-dipole attraction between C=O groups puts aldehydes and ketones above alkanes and ethers of similar mass but below alcohols, which hydrogen bond; the lower aldehydes smell sharp and pungent, and the smallest members mix with water.",
  whyItMatters:
    "2 questions, both one-mark Part A items: a 2025 MCQ asking which compound starts boiling after acetone when both are heated together, and a 2026 Exam 1 fill in the blank on the odour of the lower aldehydes. Each turns on one fact from this short NCERT section.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacak-bp-forces",
      name: "What decides the boiling point",
      intuition:
        "To boil a liquid you must pull its molecules apart. Ask what holds them together: only weak van der Waals forces (alkanes), a weak dipole (ethers), the stronger C=O dipole (aldehydes and ketones), or hydrogen bonds (alcohols and acids). The stronger the hold, the later it boils.",
      definition:
        "- **Above alkanes and ethers of comparable mass:** the polar C=O groups attract one another (**dipole-dipole interactions**), a weak association of molecules.\n" +
        "- **Below alcohols of similar mass:** an aldehyde or ketone has no H on oxygen, so its molecules form **no intermolecular hydrogen bonds**.\n" +
        "- **Carboxylic acids boil higher still**, above aldehydes, ketones and even alcohols of comparable mass, because their molecules associate more extensively through hydrogen bonds.\n" +
        "- NCERT's set of compounds with masses of 58 to 60: n-butane 273 K, methoxyethane 281 K, propanal 322 K, acetone 329 K, propan-1-ol 370 K.",
      table: {
        columns: ["Family", "H-bonds between its own molecules?", "Main pull between molecules", "Boiling point at similar mass"],
        rows: [
          { cells: ["Alkane", "No", "Van der Waals forces only", "Lowest"] },
          { cells: ["Ether", "No", "Weak dipole-dipole", "Low"] },
          { cells: ["Aldehyde or ketone", "No, there is no H on oxygen", "Dipole-dipole from C=O", "Middle"] },
          { cells: ["Alcohol", "Yes", "Hydrogen bonds", "High"] },
          { cells: ["Carboxylic acid", "Yes, more extensively", "Hydrogen bonds", "Highest"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ethanal (molar mass 44) and ethanol (molar mass 46) have nearly the same mass. Which boils higher, and why?",
        steps: [
          "With masses this close, the forces between molecules decide.",
          "Ethanal molecules attract one another only by dipole-dipole forces.",
          "Ethanol has an O-H group, so its molecules hydrogen bond with one another.",
        ],
        answer: "Ethanol, because its molecules are held by intermolecular hydrogen bonds, which ethanal lacks",
      },
      practiceSet: [
        { prompt: "Pentane and butanal both have a molecular mass of 72. Which boils higher?", answer: "Butanal: its polar C=O groups attract one another, while pentane has only van der Waals forces" },
        { prompt: "Arrange propanoic acid, propan-1-ol and propanal in increasing order of boiling point.", answer: "Propanal < propan-1-ol < propanoic acid" },
        { prompt: "Why can propanone molecules not hydrogen bond with one another?", answer: "Propanone has no hydrogen joined to oxygen" },
      ],
      pyqExampleId: "7313a18b-4b2f-4941-b9ea-522ed659a420",
      traps: [
        {
          title: "Reading started boiling after as a lower boiling point",
          body: "When two liquids are heated together, the one that starts boiling later has the HIGHER boiling point. Look for the compound held more strongly than the one named.",
        },
        {
          title: "Choosing an aldehyde to beat a ketone",
          body: "An aldehyde and a ketone of the same mass are held by the same kind of force and boil close together. A compound that clearly boils higher must hydrogen bond with itself: an alcohol or an acid.",
        },
        {
          title: "Saying carbonyl molecules hydrogen bond with each other",
          body: "Hydrogen bonding needs H joined to O, N or F. Aldehydes and ketones have none, so they hydrogen bond only with water, never with one another.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacak-odour-solubility",
      name: "State, odour and solubility",
      intuition:
        "Small aldehydes escape into the air easily, so they reach your nose fast and smell sharp. As the molecule grows, the smell softens and turns fragrant, which is why many larger aldehydes and ketones go into perfumes and flavours.",
      definition:
        "- **State:** methanal is a **gas** at room temperature, ethanal a **volatile liquid**; the other aldehydes and ketones are liquids or solids.\n" +
        "- **Odour:** the lower aldehydes have **sharp pungent** odours. As the molecule grows larger the odour becomes **less pungent and more fragrant**; many natural aldehydes and ketones are used in blending perfumes and flavouring agents.\n" +
        "- **Water:** methanal, ethanal and propanone mix with water in **all proportions**, because they form hydrogen bonds with water. Solubility falls quickly as the carbon chain gets longer.\n" +
        "- **Organic solvents:** all aldehydes and ketones dissolve fairly well in benzene, ether, methanol and chloroform.",
      table: {
        columns: ["Property", "Lower members", "Higher members"],
        rows: [
          { cells: ["State at room temperature", "Methanal a gas, ethanal a volatile liquid", "Liquids or solids"] },
          { cells: ["Odour", "Sharp and pungent", "Less pungent, more fragrant"] },
          { cells: ["Mixing with water", "Methanal, ethanal and propanone in all proportions", "Falls quickly as the chain grows"] },
          { cells: ["Organic solvents", "Fairly soluble", "Fairly soluble"] },
        ],
      },
      selfCheckExample: {
        prompt: "Propanone cannot hydrogen bond with itself, yet it mixes with water in all proportions. Explain.",
        steps: [
          "Water molecules carry O-H hydrogens.",
          "The carbonyl oxygen of propanone has lone pairs that accept a hydrogen bond from water.",
        ],
        answer: "Its C=O oxygen forms hydrogen bonds with water molecules, even though propanone molecules cannot hydrogen bond with each other",
      },
      practiceSet: [
        { prompt: "Fill in the blank: Methanal is a ________ at room temperature.", answer: "gas" },
        { prompt: "Fill in the blank: As the size of an aldehyde molecule grows, its odour becomes less pungent and more ________.", answer: "fragrant" },
        { prompt: "Which is more soluble in water, ethanal or hexanal?", answer: "Ethanal; solubility falls as the carbon chain grows" },
      ],
      pyqExampleId: "53c7d477-160c-4b10-89b5-6719b40adc1a",
      traps: [
        {
          title: "Picking pleasant for the lower aldehydes",
          body: "A pleasant, fragrant smell belongs to the larger aldehydes and ketones. The lower aldehydes are sharp and pungent: choose the word from the list with care.",
        },
        {
          title: "Calling ethanal a gas",
          body: "Only methanal is a gas at room temperature. Ethanal is a volatile liquid.",
        },
      ],
    },
  ],
};
