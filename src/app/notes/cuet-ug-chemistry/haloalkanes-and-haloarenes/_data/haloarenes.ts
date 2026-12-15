import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_HA_HALOARENES_NOTE: SubtopicNote = {
  subtopicName: "Haloarenes and Polyhalogen Compounds",
  title: "Haloarenes and Polyhalogen Compounds",
  oneLineDefinition:
    "Why a halogen on benzene deactivates the ring yet directs ortho and para, why haloarenes resist nucleophilic substitution until nitro groups help, and the uses and dangers of the common polyhalogen compounds.",
  whyItMatters:
    "This page has 6 of the chapter's 15 questions, three of them in 2026. Three are on electrophilic substitution of a haloarene (why chlorine directs ortho and para, the nitrating species, the minor product of an acylation), one ranks haloarenes for nucleophilic substitution, and two are on polyhalogen compounds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcha-electrophilic",
      name: "Electrophilic substitution in haloarenes",
      intuition:
        "A halogen on benzene pulls electrons out of the ring along the sigma bond, which makes the ring less reactive. But its lone pairs push electrons into the ring by resonance, and they push them to the ortho and para positions. So the ring reacts slowly, but where it reacts, it is ortho and para.",
      definition:
        "- **Inductive effect (−I)**: the halogen withdraws electrons; the ring is deactivated and the intermediate carbocation is destabilised.\n" +
        "- **Resonance effect (+R)**: the halogen's lone pair releases electrons to the ortho and para carbons, so those intermediates are the most stable: ortho, para directing.\n" +
        "- Reactions: halogenation (Cl₂ with FeCl₃), nitration (concentrated HNO₃ with H₂SO₄), sulphonation, Friedel-Crafts alkylation and acylation (with anhydrous AlCl₃).\n" +
        "- Para is usually the MAJOR product and ortho the minor, because the ortho position is crowded next to the halogen.",
      table: {
        columns: ["Effect of the halogen", "Result"],
        rows: [
          { cells: ["−I (withdraws through the sigma bond)", "Ring deactivated: slower than benzene"] },
          { cells: ["+R (lone pair into the ring)", "Ortho and para directing"] },
          { cells: ["Crowding at ortho", "Para product is the major one"] },
        ],
      },
      selfCheckExample: {
        prompt: "Chlorobenzene is chlorinated with Cl₂ and FeCl₃. Which dichlorobenzene is the major product?",
        steps: ["Chlorine directs ortho and para; the para position is less crowded."],
        answer: "1,4-Dichlorobenzene",
      },
      practiceSet: [
        { prompt: "Is chlorobenzene more or less reactive than benzene towards electrophiles?", answer: "Less" },
        { prompt: "Which effect of chlorine makes it ortho, para directing?", answer: "Resonance (+R)" },
        { prompt: "What catalyst is used in Friedel-Crafts acylation?", answer: "Anhydrous AlCl₃" },
      ],
      pyqExampleId: "4915fcbc-f4ff-4739-9dbd-ae54ca11fcc8",
      traps: [
        {
          title: "Deactivating, yet ortho-para directing",
          body: "Halogens are the one group that does both: −I slows the reaction, +R picks the positions. A statement that it is meta directing because it withdraws electrons is false.",
        },
        {
          title: "Ortho is the MINOR product",
          body: "Although there are two ortho positions, crowding beside the halogen makes para the major product, especially for a bulky group.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcha-aryl-nucleophilic",
      name: "Nucleophilic substitution in haloarenes",
      intuition:
        "A haloarene holds its halogen far more tightly than a haloalkane: the halogen's lone pair is shared with the ring, giving the C-X bond some double-bond character. Electron-pulling nitro groups at ortho or para positions make room for an incoming nucleophile and steady the negative intermediate, so each one makes the swap easier.",
      definition:
        "- Haloarenes resist nucleophilic substitution: partial double-bond character of C-X (resonance), sp² carbon, and an unstable phenyl cation.\n" +
        "- Chlorobenzene gives phenol only under harsh conditions: NaOH at 623 K and 300 atm.\n" +
        "- A nitro group at ORTHO or PARA activates: it stabilises the negative carbanion formed when the nucleophile adds. Each extra o/p nitro group lowers the temperature needed.\n" +
        "- A nitro group at META has no such effect.",
      table: {
        columns: ["Compound", "Conditions to give the phenol"],
        rows: [
          { cells: ["Chlorobenzene", "NaOH, 623 K, 300 atm"] },
          { cells: ["4-Nitrochlorobenzene", "NaOH, 443 K"] },
          { cells: ["2,4-Dinitrochlorobenzene", "Warm, 368 K"] },
          { cells: ["2,4,6-Trinitrochlorobenzene", "Warm water, 323 K"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reacts faster with hydroxide: 3-nitrochlorobenzene or 4-nitrochlorobenzene?",
        steps: ["Only a nitro group at ortho or para can take the negative charge of the intermediate."],
        answer: "4-Nitrochlorobenzene",
      },
      practiceSet: [
        { prompt: "Why does the C-Cl bond in chlorobenzene have double-bond character?", answer: "Resonance of chlorine's lone pair with the ring" },
        { prompt: "At which positions must nitro groups be to activate the halogen?", answer: "Ortho and para" },
        { prompt: "What does chlorobenzene give with NaOH at 623 K and 300 atm?", answer: "Phenol (after acidifying)" },
      ],
      pyqExampleId: "e758e2be-b61d-4431-a304-9dd9059fab9c",
      traps: [
        {
          title: "Meta nitro does not help",
          body: "Only ortho and para nitro groups can share the negative charge of the intermediate. A meta nitro group leaves the halogen almost as unreactive.",
        },
        {
          title: "Haloarene, not haloalkane",
          body: "The SN1 and SN2 rules of haloalkanes do not apply here. A haloarene needs activating groups or harsh conditions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcha-polyhalogen",
      name: "Polyhalogen compounds and their uses",
      intuition:
        "Carbon compounds with several halogen atoms make good solvents and once had many uses, but several are toxic or damage the ozone layer. A short list of names, uses and hazards covers the questions.",
      definition:
        "- **Dichloromethane** (methylene chloride): solvent, paint remover, aerosol propellant; harms the nervous system.\n" +
        "- **Chloroform**: solvent for fats and alkaloids; once an anaesthetic. Stored in closed dark bottles filled to the brim, because air and light slowly change it into a very poisonous gas.\n" +
        "- **Iodoform**: once an antiseptic (the iodine it releases); its smell made it unpopular.\n" +
        "- **Carbon tetrachloride**: once in fire extinguishers and dry cleaning; it damages the ozone layer.\n" +
        "- **Freons** (chlorofluorocarbons): refrigerants and aerosol propellants; they break down ozone in the upper atmosphere.\n" +
        "- **DDT**: the first chlorinated insecticide; it persists in fat and builds up along food chains.",
      table: {
        columns: ["Compound", "Use or fact"],
        rows: [
          { cells: ["CH₂Cl₂ (dichloromethane)", "Paint remover, solvent, propellant"] },
          { cells: ["CHCl₃ (chloroform)", "Solvent; kept dark and full"] },
          { cells: ["CHI₃ (iodoform)", "Antiseptic in the past"] },
          { cells: ["CCl₄ (carbon tetrachloride)", "Fire extinguishers, solvent; harms ozone"] },
          { cells: ["Freons (CFCs)", "Refrigerants; deplete ozone"] },
          { cells: ["DDT", "Insecticide; persists in food chains"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which polyhalogen compound was once used as an antiseptic?",
        steps: ["Iodoform releases free iodine, which kills germs."],
        answer: "Iodoform",
      },
      practiceSet: [
        { prompt: "Which compounds are used as refrigerants and harm the ozone layer?", answer: "Freons (CFCs)" },
        { prompt: "Which insecticide builds up in fat along food chains?", answer: "DDT" },
        { prompt: "Which compound was used in fire extinguishers?", answer: "Carbon tetrachloride" },
      ],
      pyqExampleId: "a94aae84-7d10-44b4-8017-fceb255d4b3f",
      traps: [
        {
          title: "Methylene chloride is CH₂Cl₂",
          body: "Methylene is CH₂, so methylene chloride is dichloromethane, not chloroform (CHCl₃).",
        },
        {
          title: "Iodoform is CHI₃, not an iodide salt",
          body: "Iodoform is the iodine twin of chloroform, a yellow solid; it is not potassium iodide or any other salt.",
        },
      ],
    },
  ],
};
