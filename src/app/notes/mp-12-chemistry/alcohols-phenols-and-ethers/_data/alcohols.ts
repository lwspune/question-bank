import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AP_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols and Phenols",
  title: "Alcohols and Phenols: Making Them and the Reactions of Phenol",
  oneLineDefinition:
    "Alcohols are made by hydrating alkenes, reducing aldehydes and ketones and from Grignard reagents; phenol is made from chlorobenzene, is acidic enough to react with sodium and NaOH, and takes Br, NO₂ and CHO groups at its ortho and para positions.",
  whyItMatters:
    "9 questions, the most of any page: one from 2023, four from 2024 and two each from 2025 and 2026. " +
    "Four are one-mark parts: what an alcohol gives with sodium (2023), carbolic acid and picric acid as other names (2024), and aspirin from salicylic acid (2026). " +
    "The written questions ask for equations: hydration of propene (2024, 2025, 2026), benzyl chloride to benzyl alcohol and phenol with sodium plus the Reimer-Tiemann reaction (2024), methanol from water gas, phenol with bromine water, with dilute or concentrated nitric acid and with zinc dust (2025, the same two questions also splitting an ether with HI or HBr), and four products named by IUPAC in 2026 (butanal reduced, propene hydrated, propanone with CH₃MgBr, chlorobenzene with NaOH).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcap-making",
      name: "Making alcohols and phenol",
      intuition:
        "Most routes to an alcohol add something across a double bond: water across C=C, or hydrogen or a Grignard group across C=O. Phenol is different: its OH must replace a chlorine on the ring, and the ring holds that chlorine so firmly that only very hot NaOH under high pressure can do it.",
      definition:
        "- **Hydration of an alkene** (water with an acid catalyst): water adds by Markovnikov's rule, H to the carbon with more hydrogens and OH to the other one. An end alkene therefore gives a secondary alcohol.\n" +
        "- **Hydrolysis of a halide:** aqueous NaOH or KOH puts OH in place of the halogen: \\(\\text{RCH}_2\\text{Cl} + \\text{KOH(aq)} \\rightarrow \\text{RCH}_2\\text{OH} + \\text{KCl}\\).\n" +
        "- **Reduction of C=O:** H₂ over finely divided Pt, Pd or Ni, or NaBH₄ / LiAlH₄. An aldehyde gives a primary alcohol, a ketone a secondary alcohol.\n" +
        "- **Grignard reagent, then water:** methanal gives a primary alcohol, other aldehydes a secondary alcohol, ketones a tertiary alcohol.\n" +
        "- **Methanol (wood spirit):** CO and H₂ over a ZnO-Cr₂O₃ catalyst at high pressure and temperature.\n" +
        "- **Phenol from chlorobenzene:** fuse with NaOH at 623 K under high pressure to get sodium phenoxide, then acidify to free phenol.",
      formula: {
        label: "Acid-catalysed hydration of an end alkene (Markovnikov)",
        latex:
          "\\text{R-CH=CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{R-CH(OH)-CH}_3",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group" },
          { symbol: "\\(\\text{H}^+\\)", meaning: "the acid catalyst, such as dilute sulphuric acid" },
        ],
      },
      authoredExample: {
        prompt:
          "Give the structure and IUPAC name of the product: (a) but-1-ene with water and an acid catalyst; (b) methanal with ethyl magnesium bromide, followed by water.",
        steps: [
          "(a) By Markovnikov's rule H goes to the CH₂ end and OH to carbon 2: \\(\\text{CH}_3\\text{CH}_2\\text{CH=CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_3\\).",
          "(a) The product is butan-2-ol, a secondary alcohol.",
          "(b) The ethyl group adds to the C=O carbon and the oxygen takes MgBr: \\(\\text{HCHO} + \\text{C}_2\\text{H}_5\\text{MgBr} \\rightarrow \\text{C}_2\\text{H}_5\\text{CH}_2\\text{OMgBr}\\).",
          "(b) Water replaces MgBr by H: \\(\\text{C}_2\\text{H}_5\\text{CH}_2\\text{OMgBr} \\xrightarrow{\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}\\), a primary alcohol, as methanal always gives.",
        ],
        answer: "(a) Butan-2-ol, CH₃CH₂CH(OH)CH₃; (b) propan-1-ol, CH₃CH₂CH₂OH",
      },
      selfCheckExample: {
        prompt:
          "Which alcohol is formed when pentan-3-one is reduced with H₂ over nickel? Is it primary, secondary or tertiary?",
        steps: [
          "Reduction turns the C=O of a ketone into CH-OH: \\(\\text{CH}_3\\text{CH}_2\\text{COCH}_2\\text{CH}_3 \\xrightarrow{\\text{H}_2/\\text{Ni}} \\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_2\\text{CH}_3\\).",
          "The OH carbon is joined to two other carbons, so the alcohol is secondary.",
        ],
        answer: "Pentan-3-ol, a secondary alcohol",
      },
      practiceSet: [
        { prompt: "What is formed when 2-methylpropene is hydrated with water and an acid catalyst?", answer: "2-Methylpropan-2-ol, (CH₃)₃COH" },
        { prompt: "Name the catalyst used to make methanol from carbon monoxide and hydrogen.", answer: "ZnO-Cr₂O₃" },
        { prompt: "What does benzaldehyde give on catalytic hydrogenation?", answer: "Benzyl alcohol, C₆H₅CH₂OH" },
        { prompt: "Which alcohol is called wood spirit?", answer: "Methanol" },
      ],
      pyqExampleId: "bd87cedc-37f6-4754-bd21-e6d34dbe2c2e",
      traps: [
        {
          title: "Hydrating an end alkene to a primary alcohol",
          body: "Water adds by Markovnikov's rule, so the OH goes to the inner carbon. But-1-ene gives butan-2-ol and propene gives propan-2-ol; neither gives a primary alcohol.",
        },
        {
          title: "Chlorobenzene with dilute NaOH in the cold",
          body: "A chlorine on a benzene ring is held firmly. It is replaced only at about 623 K under high pressure, and the product is sodium phenoxide; acid is still needed to free phenol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcap-acidity",
      name: "Alcohols and phenol as acids; esters and aspirin",
      intuition:
        "The O-H bond of an alcohol or a phenol can give up its hydrogen. An alcohol does it only with a reactive metal such as sodium; phenol is a stronger acid, so it reacts with NaOH as well. Putting an acetyl group in place of that hydrogen gives an ester, which is how aspirin is made.",
      definition:
        "- **With sodium:** both give a salt and hydrogen gas: \\(2\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH} + 2\\text{Na} \\rightarrow 2\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{ONa} + \\text{H}_2\\) (sodium propoxide). Phenol gives sodium phenoxide, C₆H₅ONa.\n" +
        "- **With aqueous NaOH:** only phenol reacts, giving sodium phenoxide and water. Alcohols are weaker acids than water and do not.\n" +
        "- **Why phenol is the stronger acid:** the OH is on an sp² ring carbon, and the negative charge of the phenoxide ion is spread over the ring by resonance.\n" +
        "- **Phenol** is also called **carbolic acid**; it was first isolated from coal tar.\n" +
        "- **Acetylation (esterification):** an alcohol or phenol with a carboxylic acid, acid chloride or acid anhydride gives an ester. Acetylating the phenolic OH of salicylic acid (2-hydroxybenzoic acid) with acetic anhydride gives acetylsalicylic acid, **aspirin**, which relieves pain, inflammation and fever.",
      table: {
        columns: ["Reagent", "Ethanol", "Phenol"],
        rows: [
          { cells: ["Sodium metal", "Sodium ethoxide and H₂", "Sodium phenoxide and H₂"] },
          { cells: ["Aqueous NaOH", "No reaction", "Sodium phenoxide and water"] },
          { cells: ["Acetyl chloride with pyridine", "Ethyl acetate", "Phenyl acetate"] },
          {
            cells: ["Other name", "Ethyl alcohol", "Carbolic acid"],
            noteAmber: "Board 2024 asked this as a true or false item: phenol is called carbolic acid (true).",
            pyqExampleId: "42367df7-ee61-42c7-988e-f166016d8cea",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Methanol and phenol are each shaken with aqueous NaOH. Which one reacts, and what forms?",
        steps: [
          "Only a compound more acidic than water reacts with aqueous NaOH.",
          "Phenol is; methanol, like every alcohol, is a weaker acid than water.",
        ],
        answer: "Phenol reacts, giving sodium phenoxide and water; methanol does not react",
      },
      practiceSet: [
        { prompt: "Which gas is given off when sodium is dropped into propan-1-ol?", answer: "Hydrogen" },
        { prompt: "Is ethanol a stronger or a weaker acid than water?", answer: "Weaker" },
        { prompt: "What does phenol give with acetyl chloride in the presence of pyridine?", answer: "Phenyl acetate (phenyl ethanoate), an ester" },
      ],
      pyqExampleId: "453a3879-9934-4ae0-b113-5a812fbad68a",
      traps: [
        {
          title: "Alcohol and sodium written as giving an ether",
          body: "Sodium takes the place of the H in O-H: the product is a sodium alkoxide, RONa, with H₂ gas. R-O-R is an ether, made from that alkoxide and an alkyl halide in a further step.",
        },
        {
          title: "Alcohols dissolving in NaOH like phenol",
          body: "Alcohols are weaker acids than water, so they do not react with aqueous NaOH. Both alcohols and phenol react with sodium metal; only phenol reacts with NaOH.",
        },
        {
          title: "An equation left unbalanced",
          body: "Sodium and an alcohol give ONE H₂ for every TWO molecules of alcohol: write \\(2\\text{ROH} + 2\\text{Na} \\rightarrow 2\\text{RONa} + \\text{H}_2\\), not a 1 : 1 : 1 equation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcap-ring",
      name: "Bromine and nitric acid on the phenol ring",
      intuition:
        "The OH group pushes electrons into the ring, most of all into the carbons next to it (ortho) and opposite it (para). So phenol reacts with bromine and nitric acid far more easily than benzene does, and the new groups go to those places.",
      definition:
        "- The OH group **activates** the ring and is **ortho, para directing**.\n" +
        "- **Bromine water:** all three ortho and para positions are substituted at once, giving a white precipitate of 2,4,6-tribromophenol. No FeBr₃ catalyst is needed.\n" +
        "- **Bromine in CS₂ or CHCl₃ at low temperature:** only one Br goes in, giving 2-bromophenol and 4-bromophenol.\n" +
        "- **Dilute HNO₃ at 298 K:** a mixture of 2-nitrophenol and 4-nitrophenol. Steam distillation separates them: the ortho isomer is steam volatile (a hydrogen bond inside one molecule), the para isomer is not (hydrogen bonds between molecules).\n" +
        "- **Concentrated HNO₃:** 2,4,6-trinitrophenol, **picric acid**, a strong acid because its three NO₂ groups pull electrons away. The yield is poor, so today phenol is first treated with conc. H₂SO₄ and then with conc. HNO₃.",
      table: {
        columns: ["Reagent and condition", "Product", "What to note"],
        rows: [
          { cells: ["Bromine water", "2,4,6-Tribromophenol", "White precipitate"] },
          { cells: ["Br₂ in CS₂, low temperature", "2-Bromophenol and 4-bromophenol", "Only one Br enters"] },
          { cells: ["Dilute HNO₃, 298 K", "2-Nitrophenol and 4-nitrophenol", "Separated by steam distillation"] },
          {
            cells: ["Concentrated HNO₃", "2,4,6-Trinitrophenol (picric acid)", "A strong acid"],
            noteAmber: "Board 2024 asked the other name of 2,4,6-trinitrophenol as a fill in the blank.",
            pyqExampleId: "961e8aca-76f3-4770-8e52-8a93453f21cf",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A mixture of 2-nitrophenol and 4-nitrophenol is steam distilled. Which isomer comes over with the steam, and why?",
        steps: [
          "In 2-nitrophenol the OH and NO₂ groups sit side by side, so they form a hydrogen bond inside the same molecule.",
          "Its molecules are not held to one another, so it is volatile. Molecules of 4-nitrophenol hydrogen bond to each other and stay behind.",
        ],
        answer: "2-Nitrophenol (o-nitrophenol)",
      },
      practiceSet: [
        { prompt: "Is a catalyst such as FeBr₃ needed to brominate phenol?", answer: "No: the OH group activates the ring enough" },
        { prompt: "Why is picric acid a strong acid?", answer: "Its three electron-withdrawing NO₂ groups help it release H⁺" },
        { prompt: "To which positions of the phenol ring do bromine and nitro groups go?", answer: "Ortho and para" },
      ],
      pyqExampleId: "09bc5c23-13a4-4be7-99b9-f991b4573ec5",
      traps: [
        {
          title: "One bromine from bromine water",
          body: "In water phenol takes three bromines at once and gives a white precipitate of 2,4,6-tribromophenol. One bromine at a time needs a solvent such as CS₂ and a low temperature.",
        },
        {
          title: "Dilute and concentrated nitric acid mixed up",
          body: "Dilute HNO₃ gives two MONONITRO phenols (ortho and para). Concentrated HNO₃ gives the TRINITRO compound, picric acid.",
        },
        {
          title: "The steam-volatile isomer reasoned backwards",
          body: "The ORTHO isomer is steam volatile because its hydrogen bond is inside one molecule. The para isomer is less volatile because its molecules hydrogen bond to one another.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcap-named",
      name: "Reimer-Tiemann, Kolbe, zinc dust and oxidation",
      intuition:
        "Each of these changes one thing. Chloroform and alkali put a CHO group beside phenol's OH; carbon dioxide puts a COOH group there; zinc dust pulls the OH off altogether; an oxidising agent takes hydrogen away from an alcohol's OH carbon.",
      definition:
        "- **Reimer-Tiemann reaction:** phenol with chloroform and aqueous NaOH gets a -CHO group at the ortho position (through a substituted benzal chloride that the alkali hydrolyses); acid then gives **salicylaldehyde**, 2-hydroxybenzaldehyde.\n" +
        "- **Kolbe's reaction:** sodium phenoxide with CO₂, then acid, gives **salicylic acid**, 2-hydroxybenzoic acid.\n" +
        "- **Zinc dust:** heating phenol with zinc dust gives **benzene**: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{Zn} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_6 + \\text{ZnO}\\).\n" +
        "- **Oxidation of phenol** with chromic acid gives benzoquinone.\n" +
        "- **Oxidation of alcohols:** primary alcohol → aldehyde → carboxylic acid with the same number of carbons. Acidified KMnO₄ goes straight to the acid; CrO₃ in an anhydrous medium or PCC stops at the aldehyde. A secondary alcohol gives a ketone; a tertiary alcohol resists.",
      formula: {
        label: "Reimer-Tiemann reaction",
        latex:
          "\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow[\\text{then H}^+]{\\text{CHCl}_3,\\ \\text{aq. NaOH}} o\\text{-HOC}_6\\text{H}_4\\text{CHO}",
        symbols: [
          { symbol: "\\(o\\text{-}\\)", meaning: "ortho: on the carbon next to the OH" },
        ],
      },
      authoredExample: {
        prompt: "Write the equations: (a) Kolbe's reaction of phenol; (b) propan-1-ol with acidified KMnO₄.",
        steps: [
          "(a) NaOH first turns phenol into sodium phenoxide: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{NaOH} \\rightarrow \\text{C}_6\\text{H}_5\\text{ONa} + \\text{H}_2\\text{O}\\).",
          "(a) CO₂ enters at the ortho position and acid frees the product: \\(\\text{C}_6\\text{H}_5\\text{ONa} \\xrightarrow[\\text{then H}^+]{\\text{CO}_2} o\\text{-HOC}_6\\text{H}_4\\text{COOH}\\).",
          "(b) A primary alcohol is oxidised through the aldehyde to the acid with the same number of carbons: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH} \\xrightarrow{\\text{KMnO}_4/\\text{H}^+} \\text{CH}_3\\text{CH}_2\\text{COOH}\\).",
        ],
        answer: "(a) Salicylic acid, 2-hydroxybenzoic acid; (b) propanoic acid",
      },
      selfCheckExample: {
        prompt: "What does butan-2-ol give when it is oxidised with CrO₃?",
        steps: [
          "Butan-2-ol is a secondary alcohol: its OH carbon carries one hydrogen.",
          "That hydrogen and the O-H hydrogen are removed, so CH-OH becomes C=O: \\(\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_3 \\xrightarrow{[\\text{O}]} \\text{CH}_3\\text{COCH}_2\\text{CH}_3\\).",
        ],
        answer: "Butanone, CH₃COCH₂CH₃, a ketone",
      },
      practiceSet: [
        { prompt: "What is formed when phenol is heated with zinc dust?", answer: "Benzene (with zinc oxide)" },
        { prompt: "What does phenol give with chromic acid?", answer: "Benzoquinone" },
        { prompt: "Is 2-methylpropan-2-ol easily oxidised?", answer: "No: it is a tertiary alcohol and its OH carbon has no hydrogen to lose" },
      ],
      pyqExampleId: "44af3800-8236-413d-80a2-cdcdfaa29546",
      traps: [
        {
          title: "Reimer-Tiemann written as giving an acid",
          body: "Chloroform and NaOH put an ALDEHYDE group (CHO) on the ring: salicylaldehyde. A COOH group, salicylic acid, comes from Kolbe's reaction with CO₂.",
        },
        {
          title: "Zinc dust reducing the ring",
          body: "Zinc dust removes only the OH group and the ring stays aromatic: phenol gives benzene, not cyclohexanol or cyclohexane.",
        },
        {
          title: "Acidified KMnO₄ stopping at the aldehyde",
          body: "Acidified KMnO₄ is a strong oxidising agent: a primary alcohol goes on to the carboxylic acid (ethanol to ethanoic acid). Only CrO₃ or PCC stop at the aldehyde.",
        },
      ],
    },
  ],
};
