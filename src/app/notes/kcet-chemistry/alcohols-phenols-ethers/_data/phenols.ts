import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_AL_PHENOLS_NOTE: SubtopicNote = {
  subtopicName: "Phenols and Ethers",
  title: "Phenols and Ethers",
  oneLineDefinition:
    "Acidity and tests of phenols, two named reactions, and how HI splits an ether.",
  whyItMatters:
    "8 questions: 5 EASY and 3 MODERATE. Splitting an ether by HI came three times.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccal-acidity",
      name: "Acidity and tests of phenols",
      intuition:
        "The phenoxide ion spreads its charge over the ring, so phenol gives up a proton more easily than an alcohol. Nitro groups help further.",
      definition:
        "- **\\(pK_a\\)**: ethanol 16, phenol 10, p-nitrophenol 7.1, picric acid 0.78. **Small \\(pK_a\\), strong acid**.\n" +
        "- \\(\\mathrm{-NO_2}\\) at ortho or para raises acidity; \\(\\mathrm{-CH_3}\\) and \\(\\mathrm{-OCH_3}\\) at para lower it.\n" +
        "- Phenol dissolves in **NaOH** but not in \\(\\mathrm{NaHCO_3}\\). Picric acid reacts with \\(\\mathrm{NaHCO_3}\\).\n" +
        "- **Tests**: neutral \\(\\mathrm{FeCl_3}\\) gives violet; **bromine water** gives a white solid, 2,4,6-tribromophenol.\n" +
        "- OH directs to **ortho and para**. Free ortho and para places give the number of bromine atoms.",
      visualizationSlug: "neet-phenol-acidity",
      formula: {
        label: "Bromine water",
        latex: "\\mathrm{C_6H_5OH+3Br_2\\to C_6H_2Br_3OH\\downarrow+3HBr}",
      },
      authoredExample: {
        prompt: "How many bromine atoms enter p-cresol with excess bromine water?",
        steps: [
          "The para place is taken by the methyl group.",
          "Two ortho places are free.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Arrange phenol, p-cresol and p-nitrophenol by acidity, strongest first.",
        steps: [
          "Nitro pulls electrons, methyl pushes them.",
        ],
        answer: "p-Nitrophenol, phenol, p-cresol",
      },
      practiceSet: [
        { prompt: "Name of 2,4,6-trinitrophenol?", answer: "picric acid" },
        { prompt: "Colour of phenol with ferric chloride?", answer: "violet" },
        { prompt: "Does phenol dissolve in sodium bicarbonate?", answer: "no" },
        { prompt: "Bromine atoms in the product from m-cresol?", answer: "3" },
      ],
      pyqExampleId: "ec8c9425-7400-4e46-b1f4-824e2ba77678",
      traps: [
        {
          title: "Large number, strong acid",
          body: "It is the other way round. 0.78 belongs to picric acid and 16 to ethanol.",
        },
        {
          title: "Sodium does not tell them apart",
          body: "Both phenol and propanol give hydrogen with sodium. Bromine water reacts only with phenol.",
        },
        {
          title: "Benzyl alcohol has the same formula",
          body: "\\(\\mathrm{C_7H_8O}\\) also fits benzyl alcohol, but it does not dissolve in NaOH and gives no colour with \\(\\mathrm{FeCl_3}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccal-named",
      name: "Kolbe's reaction and aspirin",
      intuition:
        "Phenoxide is so rich in electrons that even carbon dioxide, a weak electrophile, can attack its ring.",
      definition:
        "- **Kolbe**: sodium phenoxide + \\(\\mathrm{CO_2}\\), then \\(\\mathrm{H^+}\\): **salicylic acid** (2-hydroxybenzoic acid).\n" +
        "- **Reimer-Tiemann**: phenol + \\(\\mathrm{CHCl_3}\\) + NaOH: **salicylaldehyde**. With \\(\\mathrm{CCl_4}\\): salicylic acid.\n" +
        "- **Aspirin**: salicylic acid + acetic anhydride. The **OH** is acetylated, the COOH stays.\n" +
        "- Salicylic acid + methanol: methyl salicylate, oil of wintergreen.\n" +
        "- Phenol + zinc dust: benzene.",
      formula: {
        label: "Making aspirin",
        latex: "\\mathrm{C_6H_4(OH)COOH+(CH_3CO)_2O\\to C_6H_4(OCOCH_3)COOH+CH_3COOH}",
      },
      authoredExample: {
        prompt: "Starting with phenol, name the products of (i) NaOH, (ii) carbon dioxide and then acid, (iii) acetic anhydride.",
        steps: [
          "Phenoxide forms first.",
          "Kolbe's reaction adds COOH at the ortho place.",
          "The OH group is acetylated.",
        ],
        answer: "Sodium phenoxide, salicylic acid, aspirin",
      },
      selfCheckExample: {
        prompt: "Which reagent turns phenol into salicylaldehyde?",
        steps: [
          "Reimer-Tiemann reaction.",
        ],
        answer: "Chloroform with aqueous NaOH",
      },
      practiceSet: [
        { prompt: "Electrophile in Kolbe's reaction?", answer: "\\(\\mathrm{CO_2}\\)" },
        { prompt: "Electrophile in the Reimer-Tiemann reaction?", answer: "dichlorocarbene" },
        { prompt: "Group that is acetylated in aspirin?", answer: "OH" },
        { prompt: "Phenol with zinc dust gives?", answer: "benzene" },
      ],
      pyqExampleId: "3bec8290-da5b-4981-8ec8-c4a4ea2df6e9",
      traps: [
        {
          title: "Phenol or phenolate",
          body: "Kolbe's reaction needs the sodium salt. Phenol itself is not rich enough in electrons.",
        },
        {
          title: "Chloroform in the options",
          body: "Phenol with \\(\\mathrm{CHCl_3}\\) belongs to Reimer-Tiemann. Both reactions put a group at the ortho place.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccal-ethers",
      name: "Ethers with HI",
      intuition:
        "HI first adds a proton to the oxygen. Then iodide takes one of the two groups, and the path decides which.",
      definition:
        "- **Primary or methyl groups**: SN2, iodide goes to the **smaller** group.\n" +
        "- **One tertiary group**: SN1, iodide goes to the **tertiary** carbon and the other group leaves as alcohol.\n" +
        "- **Aryl ether**: the aryl-oxygen bond never breaks. Always **phenol + RI**.\n" +
        "- Excess hot HI turns the alcohol into RI too, but not the phenol.\n" +
        "- Speed: HI > HBr > HCl.\n" +
        "- **Williamson**: \\(\\mathrm{RONa}+\\mathrm{R'X}\\). R'X should be primary; a tertiary halide gives an alkene.\n" +
        "- Phenol with concentrated \\(\\mathrm{HNO_3}\\): picric acid.",
      formula: {
        label: "Tertiary ether",
        latex: "\\mathrm{(CH_3)_3C-OCH_3+HI\\to(CH_3)_3C-I+CH_3OH}",
      },
      authoredExample: {
        prompt: "Name the products of methoxyethane with one mole of HI.",
        steps: [
          "Both groups are unbranched, so SN2 at the smaller group.",
        ],
        answer: "Iodomethane and ethanol",
      },
      selfCheckExample: {
        prompt: "Which alkoxide and halide make tert-butyl methyl ether by Williamson's method?",
        steps: [
          "The halide must not be tertiary.",
        ],
        answer: "Sodium tert-butoxide and iodomethane",
      },
      practiceSet: [
        { prompt: "Anisole with HI gives?", answer: "phenol and iodomethane" },
        { prompt: "Which hydrogen halide is fastest?", answer: "HI" },
        { prompt: "Phenol with concentrated nitric acid?", answer: "picric acid" },
        { prompt: "Bond that stays in an aryl ether?", answer: "aryl-oxygen" },
      ],
      pyqExampleId: "e63c1f56-247f-4c1a-9f5f-1fbd8e1ac8ae",
      traps: [
        {
          title: "Methyl iodide every time",
          body: "The rule of the smaller group fails for a tertiary group. There the products are methanol and tert-butyl iodide.",
        },
        {
          title: "Iodobenzene",
          body: "Iodine never joins the ring here. The bond from oxygen to the ring has some double bond character.",
        },
        {
          title: "Names in the wrong order",
          body: "One 2023 option had picric acid as A and phenol as B. The order must follow the reaction.",
        },
      ],
    },
  ],
};
