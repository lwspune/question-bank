import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Aldehydes and Ketones",
  title: "Why Aldehydes and Ketones Boil Where They Do",
  oneLineDefinition:
    "Dipole-dipole attraction between polar C=O groups puts aldehydes and ketones above hydrocarbons and ethers of similar mass in boiling point but below alcohols, which hydrogen bond; the lower members mix with water.",
  whyItMatters:
    "1 question, a 2026 written answer (the OR of Q15) asking three reasons: why aldehydes and ketones boil above hydrocarbons and ethers, why they boil below alcohols, and why aldehydes are more reactive than ketones. Each reason must name the force or the effect, not only say stronger or weaker.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcak-bp-order",
      name: "Boiling point, solubility and the reactivity reason",
      intuition:
        "Boiling means pulling molecules apart. Hydrocarbon molecules hold on only by weak van der Waals forces, carbonyl molecules by the attraction between their C=O dipoles, and alcohol molecules by hydrogen bonds, the strongest of the three.",
      definition:
        "- **State:** methanal is a gas at room temperature, ethanal a volatile liquid; the others are liquids or solids.\n" +
        "- **Higher than hydrocarbons and ethers:** the polar C=O groups attract each other (**dipole-dipole interactions**). Carbonyl compounds are more polar than ethers.\n" +
        "- **Lower than alcohols:** an aldehyde or ketone has no H on oxygen, so its molecules cannot form **intermolecular hydrogen bonds** with each other; alcohol molecules are held by them.\n" +
        "- **Solubility:** methanal, ethanal and propanone mix with water in all proportions because their oxygen hydrogen bonds with water. Solubility falls quickly as the carbon chain grows.\n" +
        "- **Aldehydes more reactive than ketones** (in nucleophilic addition): **steric** reason, the two groups of a ketone block the nucleophile; **electronic** reason, two alkyl groups make the carbonyl carbon less electrophilic.",
      table: {
        columns: ["Compound", "Molecular mass", "Boiling point (K)", "Main attraction"],
        rows: [
          { cells: ["n-Butane", "58", "273", "Van der Waals forces only"] },
          { cells: ["Methoxyethane", "60", "281", "Weak dipole-dipole"] },
          { cells: ["Propanal", "58", "322", "Dipole-dipole from C=O"] },
          { cells: ["Acetone", "58", "329", "Dipole-dipole from C=O"] },
          { cells: ["Propan-1-ol", "60", "370", "Hydrogen bonding"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange CH₃CHO, CH₃CH₂OH, CH₃OCH₃ and CH₃CH₂CH₃ in increasing order of boiling point.",
        steps: [
          "The four have molecular masses close to one another (44 to 46), so the forces decide.",
          "Propane has only van der Waals forces: lowest.",
          "The ether is slightly polar; ethanal, with its C=O, is more polar.",
          "Ethanol molecules hydrogen bond: highest.",
        ],
        answer: "CH₃CH₂CH₃ < CH₃OCH₃ < CH₃CHO < CH₃CH₂OH",
      },
      practiceSet: [
        { prompt: "Why is propanone miscible with water in all proportions?", answer: "Its carbonyl oxygen forms hydrogen bonds with water molecules" },
        { prompt: "Arrange ethanal, propanone and butanone in decreasing order of reactivity towards nucleophilic addition.", answer: "Ethanal > propanone > butanone: bulkier groups and more electron push lower the reactivity" },
        { prompt: "Which of methanal and ethanal is a gas at room temperature?", answer: "Methanal" },
      ],
      pyqExampleId: "58245ba9-08f8-4392-8547-dd9bebcc0e82",
      traps: [
        {
          title: "Saying aldehyde molecules hydrogen bond with each other",
          body: "There is no O-H in an aldehyde or ketone. Their molecules attract each other only by dipole-dipole forces; they hydrogen bond only with water.",
        },
        {
          title: "Giving one effect for the reactivity reason",
          body: "Aldehydes beat ketones for TWO reasons: less crowding (steric) and a more positive carbonyl carbon (electronic). Write both.",
        },
        {
          title: "Calling dipole-dipole attraction hydrogen bonding",
          body: "Dipole-dipole attraction is between C=O groups. Hydrogen bonding needs H joined to O, N or F, which a carbonyl compound lacks.",
        },
      ],
    },
  ],
};
