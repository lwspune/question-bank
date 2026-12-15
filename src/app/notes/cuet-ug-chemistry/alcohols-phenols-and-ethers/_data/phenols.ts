import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AP_PHENOLS_NOTE: SubtopicNote = {
  subtopicName: "Phenols: Names, Acidity and Ring Reactions",
  title: "Phenols: Names, Acidity and Ring Reactions",
  oneLineDefinition:
    "The common names of the phenols, why a phenol is acidic and how nitro groups make it more so, and how the OH group steers substitution on the ring.",
  whyItMatters:
    "This page has 5 of the chapter's 19 questions, three of them in 2026. One asks a common name, two are on acidity (picric acid, and ranking nitrophenols), and two are ring reactions: nitration with dilute nitric acid and the Reimer-Tiemann reaction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcap-phenol-names",
      name: "Common names of phenols",
      intuition:
        "Phenol is both the common and the IUPAC name of hydroxybenzene. Its relatives with a second OH group, or a methyl group, have short common names that CUET expects you to know, and the position of the second group (1,2, 1,3 or 1,4) is what separates them.",
      definition:
        "- **Benzenediols** (two OH groups): 1,2 is **catechol**, 1,3 is **resorcinol**, 1,4 is **hydroquinone** (also called quinol).\n" +
        "- **Cresols** (one OH, one CH₃): o-cresol (2-methylphenol), m-cresol (3-methylphenol), p-cresol (4-methylphenol).\n" +
        "- **Benzenetriol**, 1,2,3: pyrogallol.\n" +
        "- In common names, ortho means 1,2, meta 1,3 and para 1,4.",
      table: {
        columns: ["Structure", "Common name"],
        rows: [
          { cells: ["Benzene-1,2-diol", "Catechol"] },
          { cells: ["Benzene-1,3-diol", "Resorcinol"] },
          { cells: ["Benzene-1,4-diol", "Hydroquinone (quinol)"] },
          { cells: ["2-Methylphenol", "o-Cresol"] },
          { cells: ["Benzene-1,2,3-triol", "Pyrogallol"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the common name of benzene-1,3-diol?",
        steps: ["1,3 is the meta position; the meta benzenediol is resorcinol."],
        answer: "Resorcinol",
      },
      practiceSet: [
        { prompt: "What is the IUPAC name of p-cresol?", answer: "4-Methylphenol" },
        { prompt: "What is the common name of benzene-1,2-diol?", answer: "Catechol" },
        { prompt: "Does a cresol have one OH group or two?", answer: "One" },
      ],
      pyqExampleId: "14164f23-ca73-45a7-8049-1a4990f43bbb",
      traps: [
        {
          title: "A cresol is a methylphenol, not a diol",
          body: "Cresols carry one OH and one CH₃ group. An option offering a cresol for a ring with two OH groups is wrong whatever its position.",
        },
        {
          title: "Match the name to the position",
          body: "Catechol, resorcinol and hydroquinone differ only in where the second OH sits. Write 1,2, 1,3 or 1,4 beside each name when you learn them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcap-phenol-acidity",
      name: "Acidity of phenols",
      intuition:
        "A phenol gives up H⁺ far more easily than an alcohol because the phenoxide ion it leaves behind spreads its negative charge into the ring. Anything that pulls electrons out of the ring spreads the charge further and makes the acid stronger. A nitro group at ortho or para pulls hardest, because it takes the charge by resonance; at meta it pulls only through the sigma bonds.",
      definition:
        "- Phenol (pKa about 10) is more acidic than ethanol (about 16) but weaker than a carboxylic acid. It turns blue litmus red only weakly and does not react with NaHCO₃.\n" +
        "- **Electron-withdrawing groups** (–NO₂, –CN, halogens) increase acidity; the effect is largest at ortho and para.\n" +
        "- **Electron-releasing groups** (–CH₃, –OCH₃) decrease acidity: cresols are weaker acids than phenol.\n" +
        "- More nitro groups mean a stronger acid. Picric acid (2,4,6-trinitrophenol) is strong enough to rival a carboxylic acid.\n" +
        "- Phenols react with NaOH to form a phenoxide; alcohols do not.",
      table: {
        columns: ["Compound", "Approximate pKa"],
        rows: [
          { cells: ["Ethanol", "15.9"] },
          { cells: ["4-Methylphenol (p-cresol)", "10.2"] },
          { cells: ["Phenol", "10.0"] },
          { cells: ["3-Nitrophenol", "8.4"] },
          { cells: ["4-Nitrophenol", "7.1"] },
          { cells: ["2,4,6-Trinitrophenol (picric acid)", "0.7"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange phenol, 4-nitrophenol and 4-methylphenol in increasing order of acidity.",
        steps: [
          "A methyl group releases electrons and destabilises the phenoxide: weakest.",
          "A para nitro group withdraws electrons by resonance and stabilises it: strongest.",
        ],
        answer: "4-Methylphenol < phenol < 4-nitrophenol",
      },
      practiceSet: [
        { prompt: "Which is the stronger acid: 4-nitrophenol or 3-nitrophenol?", answer: "4-Nitrophenol" },
        { prompt: "Does phenol react with sodium hydrogencarbonate?", answer: "No" },
        { prompt: "Is ethanol or phenol the stronger acid?", answer: "Phenol" },
      ],
      pyqExampleId: "6066af6b-616f-4459-881f-4eaf5be985d4",
      traps: [
        {
          title: "Methyl lowers acidity",
          body: "An alkyl group pushes electrons into the ring and makes the phenoxide less stable, so the cresols are weaker acids than phenol itself.",
        },
        {
          title: "Meta nitro helps less",
          body: "A nitro group at meta withdraws only through the sigma bonds, so 3-nitrophenol is more acidic than phenol but less acidic than 2- or 4-nitrophenol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcap-phenol-ring",
      name: "Electrophilic substitution in phenol",
      intuition:
        "The OH group pushes its lone pair into the ring, so phenol reacts with electrophiles much faster than benzene, and at the ortho and para positions. It is so reactive that mild reagents are enough, and strong ones put a group on every free ortho and para position at once.",
      definition:
        "- **Nitration**: dilute HNO₃ at low temperature gives a mixture of o- and p-nitrophenol (separated by steam distillation: only the ortho isomer, with its internal hydrogen bond, is steam volatile). Concentrated HNO₃ gives 2,4,6-trinitrophenol.\n" +
        "- **Bromination**: Br₂ in CS₂ at low temperature gives mainly p-bromophenol; bromine water gives a white precipitate of 2,4,6-tribromophenol.\n" +
        "- **Kolbe's reaction**: sodium phenoxide with CO₂, then acid, gives salicylic acid (2-hydroxybenzoic acid).\n" +
        "- **Reimer-Tiemann reaction**: phenol with chloroform and aqueous NaOH, then acid, puts a –CHO group at the ortho position: salicylaldehyde.\n" +
        "- Phenol with zinc dust gives benzene; with chromic acid it is oxidised to benzoquinone.",
      table: {
        columns: ["Reagent on phenol", "Main product"],
        rows: [
          { cells: ["Dilute HNO₃, low temperature", "o- and p-Nitrophenol"] },
          { cells: ["Concentrated HNO₃", "2,4,6-Trinitrophenol (picric acid)"] },
          { cells: ["Br₂ in CS₂, cold", "p-Bromophenol (major)"] },
          { cells: ["Bromine water", "2,4,6-Tribromophenol, white precipitate"] },
          { cells: ["NaOH, CO₂, then H⁺ (Kolbe)", "Salicylic acid"] },
          { cells: ["CHCl₃ and NaOH, then H⁺ (Reimer-Tiemann)", "Salicylaldehyde"] },
        ],
      },
      selfCheckExample: {
        prompt: "Phenol is shaken with bromine water. What forms?",
        steps: ["In water, phenol is ionised enough to react at all three free ortho and para positions."],
        answer: "2,4,6-Tribromophenol, a white precipitate",
      },
      practiceSet: [
        { prompt: "Which nitrophenol is steam volatile?", answer: "o-Nitrophenol" },
        { prompt: "What does Kolbe's reaction give?", answer: "Salicylic acid" },
        { prompt: "What does phenol give when heated with zinc dust?", answer: "Benzene" },
      ],
      pyqExampleId: "df43d03f-03b5-4796-a722-dfecc31efa38",
      traps: [
        {
          title: "Phenol never nitrates at meta",
          body: "The OH group directs only to ortho and para. A product list with m-nitrophenol is wrong for any phenol nitration.",
        },
        {
          title: "Solvent decides how far bromination goes",
          body: "In CS₂ at low temperature phenol takes one bromine; in water it takes three. Read the conditions before choosing the product.",
        },
      ],
    },
  ],
};
