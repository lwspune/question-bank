import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AM_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Reactions of Amines and Diazonium Salts",
  title: "Reactions of Amines and Diazonium Salts",
  oneLineDefinition:
    "What amines do at the nitrogen (acylation, the tests that sort 1°, 2° and 3°), why aniline's ring is hard to control and how to tame it, and how a diazonium salt is made and turned into almost anything.",
  whyItMatters:
    "This page has 8 of the chapter's 14 questions, three of them in 2026 and the chapter's one HARD question. One is a hydrolysis at nitrogen, three are on substitution in aniline's ring (nitration, Friedel-Crafts, bromination), and four are on diazonium salts: coupling twice, a Sandmeyer route and a three-step synthesis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcam-nitrogen",
      name: "Reactions at the nitrogen",
      intuition:
        "The nitrogen lone pair lets an amine attack an acid chloride, an anhydride or a sulphonyl chloride, provided the nitrogen still has a hydrogen to lose. That one condition is why several reactions sort amines by class: primary amines have two N-H hydrogens, secondary one, tertiary none.",
      definition:
        "- **Acylation**: a 1° or 2° amine with an acid chloride or anhydride gives an amide (aniline with ethanoic anhydride gives acetanilide). Tertiary amines have no N-H and do not react.\n" +
        "- **Amides and hydrolysis**: an amide is hydrolysed by water, with acid or alkali, back to the acid (or its salt) and ammonia or the amine.\n" +
        "- **Carbylamine test**: CHCl₃ and alcoholic KOH with a PRIMARY amine (aliphatic or aryl) give a foul-smelling isocyanide. Secondary and tertiary amines do not respond.\n" +
        "- **Hinsberg's reagent** (benzenesulphonyl chloride): a 1° amine gives a sulphonamide soluble in alkali; a 2° amine one that is insoluble; a 3° amine does not react.\n" +
        "- **Nitrous acid**: a 1° aliphatic amine gives an alcohol and N₂ gas; a 1° aryl amine, kept ice-cold, gives a diazonium salt.",
      table: {
        columns: ["Test", "1° amine", "2° amine", "3° amine"],
        rows: [
          { cells: ["Carbylamine (CHCl₃, KOH)", "Isocyanide smell", "No", "No"] },
          { cells: ["Hinsberg", "Product dissolves in alkali", "Product insoluble", "No reaction"] },
          { cells: ["Acylation", "Yes", "Yes", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of ethanamine, N-methylethanamine and N,N-dimethylethanamine gives the carbylamine test?",
        steps: ["Only a primary amine has the two N-H hydrogens the test needs."],
        answer: "Ethanamine",
      },
      practiceSet: [
        { prompt: "What does aniline give with ethanoic anhydride?", answer: "Acetanilide" },
        { prompt: "Does a tertiary amine react with Hinsberg's reagent?", answer: "No" },
        { prompt: "What gas does a primary aliphatic amine give with nitrous acid?", answer: "Nitrogen" },
      ],
      pyqExampleId: "0d1b8cbb-ca19-4c15-9a81-25d8f2c908b3",
      traps: [
        {
          title: "The carbylamine test is for primary amines only",
          body: "It works for aliphatic and aromatic primary amines alike, and fails for every secondary and tertiary amine.",
        },
        {
          title: "Hinsberg: soluble means primary",
          body: "The primary sulphonamide still has an acidic N-H and dissolves in alkali; the secondary one has none and stays insoluble.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcam-ring",
      name: "Substitution in the ring of aniline",
      intuition:
        "The NH₂ group pours its lone pair into the ring, so aniline is extremely reactive at ortho and para. That causes two problems: it reacts too far (three bromines at once), and in strong acid or with a Lewis acid its nitrogen grabs a proton or AlCl₃ and turns into a positive group that does the opposite. The fix is to acetylate the nitrogen first, which tames it, and remove the acetyl group at the end.",
      definition:
        "- **Bromine water** gives 2,4,6-tribromoaniline, a white precipitate, at once.\n" +
        "- **Acetylation first**: acetanilide's –NHCOCH₃ group still directs ortho and para but activates far less, because the lone pair is shared with the C=O. Then a single substitution is possible, and hydrolysis restores –NH₂.\n" +
        "- **Direct nitration** (concentrated HNO₃ and H₂SO₄) oxidises some aniline to tarry matter, and in the strong acid much aniline is protonated to the anilinium ion, C₆H₅NH₃⁺, which directs META. So a large amount of meta product forms beside the para.\n" +
        "- **Friedel-Crafts** fails: aniline is a base and forms a salt with AlCl₃; the nitrogen becomes positive and strongly deactivates the ring.\n" +
        "- **Sulphonation**: concentrated H₂SO₄ and heating give sulphanilic acid (4-aminobenzenesulphonic acid), which exists as a zwitterion.",
      table: {
        columns: ["To make", "Route from aniline"],
        rows: [
          { cells: ["2,4,6-Tribromoaniline", "Bromine water"] },
          { cells: ["4-Nitroaniline", "Acetylate, nitrate, hydrolyse"] },
          { cells: ["Sulphanilic acid", "Conc. H₂SO₄, heat"] },
          { cells: ["Acetanilide", "Ethanoic anhydride (or CH₃COCl)"] },
        ],
      },
      selfCheckExample: {
        prompt: "How would you make 4-nitroaniline from aniline without much meta product?",
        steps: [
          "Acetylate the NH₂ group so it is not protonated and activates less.",
          "Nitrate: the acetamido group sends NO₂ mainly to para.",
          "Hydrolyse the amide back to NH₂.",
        ],
        answer: "Acetylation, nitration, then hydrolysis",
      },
      practiceSet: [
        { prompt: "What forms when aniline is shaken with bromine water?", answer: "2,4,6-Tribromoaniline" },
        { prompt: "Which ion directs meta when aniline is nitrated directly?", answer: "The anilinium ion" },
        { prompt: "What is the product of sulphonating aniline?", answer: "Sulphanilic acid" },
      ],
      pyqExampleId: "38122d75-9a78-4de0-9dca-fbbd90725d34",
      traps: [
        {
          title: "NH₂ directs ortho and para, NH₃⁺ directs meta",
          body: "The same nitrogen gives opposite directions depending on whether it carries a lone pair or a positive charge. Strong acid turns one into the other.",
        },
        {
          title: "Acetylation tames but does not change direction",
          body: "Acetanilide still substitutes at ortho and para (mostly para). Acetylation only slows the ring down and keeps the nitrogen from being protonated.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcam-diazonium",
      name: "Diazonium salts and what they become",
      intuition:
        "A primary aryl amine with nitrous acid in the cold turns its NH₂ into –N₂⁺. That group is a superb leaving group: it leaves as nitrogen gas, so almost any other group can take its place on the ring. Or, kept intact, the diazonium ion can attack an electron-rich ring and join the two rings with an N=N bridge, which makes coloured azo dyes.",
      definition:
        "- **Diazotisation**: aniline with NaNO₂ and dilute HCl, kept ice-cold, gives benzenediazonium chloride, C₆H₅N₂⁺Cl⁻. Nitrous acid is made in place from NaNO₂ and the mineral acid. Arenediazonium salts are stable in the cold because the ring shares the charge; aliphatic ones decompose at once.\n" +
        "- **Sandmeyer**: CuCl/HCl gives C₆H₅Cl, CuBr/HBr gives C₆H₅Br, CuCN/KCN gives C₆H₅CN.\n" +
        "- **Gattermann**: copper powder with HCl or HBr does the same halogen swaps.\n" +
        "- **No copper needed**: KI gives iodobenzene; HBF₄ then heat gives fluorobenzene; warm water gives phenol; hypophosphorous acid (H₃PO₂) or ethanol replaces the group with H.\n" +
        "- **Coupling** (the N₂ group is kept): with phenol in mild alkali, p-hydroxyazobenzene (orange); with aniline in mild acid, p-aminoazobenzene (yellow). The diazonium ion is a weak electrophile, so it couples only with activated rings.",
      table: {
        columns: ["Reagent on C₆H₅N₂⁺Cl⁻", "Product"],
        rows: [
          { cells: ["CuCl/HCl or Cu/HCl", "Chlorobenzene"] },
          { cells: ["CuCN/KCN", "Benzonitrile"] },
          { cells: ["KI", "Iodobenzene"] },
          { cells: ["HBF₄, then heat", "Fluorobenzene"] },
          { cells: ["H₂O, warm", "Phenol"] },
          { cells: ["H₃PO₂ or CH₃CH₂OH", "Benzene"] },
          { cells: ["Phenol, OH⁻", "p-Hydroxyazobenzene (orange dye)"] },
        ],
      },
      selfCheckExample: {
        prompt: "How would you turn 4-methylaniline into toluene?",
        steps: [
          "Diazotise the NH₂ group with NaNO₂ and HCl in the cold.",
          "Replace the diazonium group by hydrogen with hypophosphorous acid.",
        ],
        answer: "NaNO₂/HCl in the cold, then H₃PO₂",
      },
      practiceSet: [
        { prompt: "Which reagent turns benzenediazonium chloride into iodobenzene?", answer: "Potassium iodide" },
        { prompt: "What colour is p-hydroxyazobenzene?", answer: "Orange" },
        { prompt: "What does benzenediazonium chloride give with warm water?", answer: "Phenol" },
      ],
      pyqExampleId: "4d89263a-a5b5-417d-9d2a-e5b21e615526",
      traps: [
        {
          title: "Coupling needs an activated ring",
          body: "Phenols, anilines, anisole and toluidines couple; a ring carrying a nitro group, or plain benzene, does not.",
        },
        {
          title: "Iodine and fluorine skip the copper",
          body: "Chlorine, bromine and cyanide come in through copper salts (Sandmeyer or Gattermann). Iodide needs only KI, and fluorine goes through the fluoroborate.",
        },
        {
          title: "Only aryl diazonium salts survive",
          body: "An aliphatic primary amine with nitrous acid gives an alcohol and nitrogen gas straight away; there is no stable diazonium salt to use.",
        },
      ],
    },
  ],
};
