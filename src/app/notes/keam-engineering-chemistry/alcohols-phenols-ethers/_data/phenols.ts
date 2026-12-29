import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AL_PHENOLS_NOTE: SubtopicNote = {
  subtopicName: "Phenols",
  title: "Phenols",
  oneLineDefinition:
    "Making phenol, its acidity, name reactions, and substitution on the ring.",
  whyItMatters:
    "21 questions: 8 from KEAM Pharmacy and 13 from KEAM Engineering (the largest page, 5 from 2025 and 6 from 2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecal-acid",
      name: "Preparation and acidity",
      intuition:
        "When phenol loses its proton the charge spreads over the ring. This makes phenol a much stronger acid than an alcohol.",
      definition:
        "- **Dow's process**: chlorobenzene with NaOH at 623 K and 300 atm, then acid.\n" +
        "- Also from cumene (with acetone), from diazonium salts with warm water, and from benzenesulphonic acid.\n" +
        "- Acidity: carboxylic acid \\(>\\) phenol \\(>\\) water \\(>\\) ethanol.\n" +
        "- \\(\\mathrm{-NO_2}\\) in ortho or para: stronger acid. \\(\\mathrm{-CH_3}\\): weaker.\n" +
        "- \\(\\mathrm{pK_a}\\): p-nitrophenol 7.1, phenol 10.0, m-cresol 10.1, p-cresol and o-cresol 10.2, ethanol 15.9.",
      visualizationSlug: "jee-phenoxide-resonance",
      formula: {
        label: "Acidity",
        latex: "\\text{nitrophenol}>\\text{phenol}>\\text{cresol}>\\text{ethanol}",
      },
      authoredExample: {
        prompt: "Arrange phenol, p-nitrophenol and 2,4,6-trinitrophenol in increasing acidity.",
        steps: [
          "Each nitro group in ortho or para helps to carry the charge.",
        ],
        answer: "Phenol < p-nitrophenol < 2,4,6-trinitrophenol",
      },
      selfCheckExample: {
        prompt: "Which by-product is made with phenol from cumene?",
        steps: [
          "The side chain of three carbons becomes a ketone.",
        ],
        answer: "Propanone (acetone)",
      },
      practiceSet: [
        { prompt: "Does phenol react with NaOH?", answer: "yes" },
        { prompt: "Does phenol give carbon dioxide with sodium bicarbonate?", answer: "no" },
        { prompt: "Stronger acid: p-cresol or phenol?", answer: "phenol" },
        { prompt: "Diazonium salt with warm water gives?", answer: "phenol" },
      ],
      pyqExampleId: "2555141d-3538-44e5-9dbd-caf4d411d3ef",
      traps: [
        {
          title: "Meta and para cresol",
          body: "The methyl group pushes electrons best from ortho and para. So m-cresol is a little stronger than p-cresol.",
        },
        {
          title: "Conditions of Dow's process",
          body: "Options change one of the values: reagent, temperature or pressure. Only NaOH with 623 K and 300 atm is right.",
        },
        {
          title: "Ethanol comes last",
          body: "An option puts ethanol above p-cresol. Every phenol is a stronger acid than ethanol.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-named",
      name: "Kolbe and Reimer-Tiemann reactions",
      intuition:
        "Phenoxide has an electron-rich ring. It can hold even a weak electrophile such as carbon dioxide.",
      definition:
        "- **Kolbe**: phenoxide with \\(\\mathrm{CO_2}\\), then acid: **salicylic acid** (\\(\\mathrm{-COOH}\\) in ortho).\n" +
        "- **Reimer-Tiemann**: phenol with \\(\\mathrm{CHCl_3}\\) and NaOH: **salicylaldehyde** (\\(\\mathrm{-CHO}\\) in ortho). Intermediate: a substituted benzal chloride. Attacking species: dichlorocarbene \\(\\mathrm{:CCl_2}\\).\n" +
        "- With \\(\\mathrm{CCl_4}\\) in place of \\(\\mathrm{CHCl_3}\\): salicylic acid.\n" +
        "- Salicylic acid with acetic anhydride: **aspirin**.\n" +
        "- Phenoxide with \\(\\mathrm{CH_3I}\\): anisole.",
      formula: {
        label: "Kolbe's reaction",
        latex: "C_6H_5ONa\\xrightarrow[2)\\,H^+]{1)\\,CO_2}o\\text{-}HOC_6H_4COOH",
      },
      authoredExample: {
        prompt: "Name the steps from phenol to aspirin.",
        steps: [
          "NaOH, then \\(\\mathrm{CO_2}\\) and acid, give salicylic acid.",
          "Acetic anhydride puts an acetyl group on the OH.",
        ],
        answer: "Kolbe's reaction, then acetylation",
      },
      selfCheckExample: {
        prompt: "Phenol is treated with NaOH and then with \\(\\mathrm{CH_3I}\\). Name the product.",
        steps: [
          "Phenoxide attacks the methyl group.",
        ],
        answer: "Methoxybenzene (anisole)",
      },
      practiceSet: [
        { prompt: "Electrophile in the Reimer-Tiemann reaction?", answer: "dichlorocarbene" },
        { prompt: "Gas used in Kolbe's reaction?", answer: "carbon dioxide" },
        { prompt: "Group introduced with chloroform and NaOH?", answer: "\\(\\mathrm{-CHO}\\)" },
        { prompt: "Reagent that turns salicylic acid into aspirin?", answer: "acetic anhydride" },
      ],
      pyqExampleId: "64cd8751-9199-414d-84d1-30d72b899e78",
      traps: [
        {
          title: "Acid or aldehyde",
          body: "\\(\\mathrm{CO_2}\\) gives \\(\\mathrm{-COOH}\\), chloroform gives \\(\\mathrm{-CHO}\\). The names salicylic acid and salicylaldehyde are easy to exchange.",
        },
        {
          title: "Two reactions of Kolbe",
          body: "Kolbe's reaction with phenol is not Kolbe's electrolysis, which makes alkanes.",
        },
        {
          title: "Phenyl acetate is not aspirin",
          body: "Aspirin is the acetyl compound of salicylic acid. Phenyl acetate has no \\(\\mathrm{-COOH}\\) group.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-ring",
      name: "Substitution on the ring",
      intuition:
        "The OH group feeds electrons into ortho and para. The solvent decides whether one or three positions react.",
      definition:
        "- Bromine water: white **2,4,6-tribromophenol**.\n" +
        "- \\(\\mathrm{Br_2}\\) in \\(\\mathrm{CS_2}\\) at 273 K: one bromine, mainly **para**.\n" +
        "- Dilute \\(\\mathrm{HNO_3}\\): o- and p-nitrophenol. Conc.: picric acid, better after sulphonation with conc. \\(\\mathrm{H_2SO_4}\\).\n" +
        "- o-Nitrophenol is steam volatile (hydrogen bond inside the molecule), p-nitrophenol is not.\n" +
        "- Zinc dust: phenol to **benzene**.\n" +
        "- In p-cresol the bromine goes next to the OH.\n" +
        "- Activity: phenol \\(>\\) benzene \\(>\\) chlorobenzene \\(>\\) benzaldehyde \\(>\\) nitrobenzene.",
      visualizationSlug: "cet-nitrophenol-h-bonds",
      formula: {
        label: "With bromine water",
        latex: "C_6H_5OH+3Br_2\\rightarrow C_6H_2Br_3OH+3HBr",
      },
      authoredExample: {
        prompt: "How many moles of \\(\\mathrm{Br_2}\\) react with one mole of phenol in water?",
        steps: [
          "Two ortho places and one para place.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Phenol is heated with zinc dust and the product is nitrated. Name the final product.",
        steps: [
          "Zinc removes the oxygen and leaves benzene.",
        ],
        answer: "Nitrobenzene",
      },
      practiceSet: [
        { prompt: "Colour of tribromophenol?", answer: "white" },
        { prompt: "Steam volatile nitrophenol?", answer: "ortho" },
        { prompt: "Position most used by one bromine in carbon disulphide?", answer: "para" },
        { prompt: "Other name of 2,4,6-trinitrophenol?", answer: "picric acid" },
      ],
      pyqExampleId: "1b248735-b3d9-4ae5-926d-b891c67b9b78",
      traps: [
        {
          title: "Water or carbon disulphide",
          body: "The same bromine gives three substitutions in water and one in \\(\\mathrm{CS_2}\\).",
        },
        {
          title: "Sulphonation first",
          body: "Conc. nitric acid alone oxidises phenol. With two sulphonic groups on the ring the yield of picric acid is good.",
        },
        {
          title: "Numbers of the tribromo product",
          body: "The bromines are in 2, 4 and 6, counted from OH as 1. The set 1,3,5 would leave no carbon for the name phenol.",
        },
        {
          title: "Side chain stays",
          body: "With \\(\\mathrm{FeBr_3}\\) the ring is attacked, not the methyl group of p-cresol.",
        },
      ],
    },
  ],
};
