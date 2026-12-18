import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AP_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols and Phenols",
  title: "Alcohols and Phenols: Preparation, Properties and Reactions",
  oneLineDefinition:
    "Making alcohols and phenol, hydrogen bonding and boiling points, why phenol is an acid and ethanol hardly one, dehydration and its mechanism, the reactions of the OH group, and the reactions of the phenol ring: Kolbe's and the Reimer-Tiemann reactions, nitration, bromination, zinc dust and oxidation.",
  whyItMatters:
    "113 questions, all from UP Board papers of 2023 to 2026, and most of them are parts of the long questions 6 and 7 that say write chemical equations only. Every year the board asks for the Reimer-Tiemann reaction, picric acid from phenol, phenol from chlorobenzene, benzene, aniline or cumene, propan-2-ol from propene or the mechanism of hydration, and what zinc dust does to a phenol. It asks the alcohol made from a Grignard reagent (2023, 2024, 2025), the mechanism of dehydration of ethanol (2023, 2024, 2025), why phenol is more acidic than ethanol (2023, 2024, 2026), Kolbe's reaction (2023, 2025), phenol with bromine water (2024, 2025, 2026), hydroboration-oxidation (2024, 2026), the reagents that oxidise a primary alcohol (2023, 2026), the Lucas test (2023, 2024) and boiling points and solubility (2024, 2025, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcap-make-alcohol",
      name: "Making alcohols: from alkenes, carbonyl compounds, Grignard reagents and alkyl halides",
      intuition:
        "Each method brings an OH group to a carbon by a different road. Water can be added across a double bond, either with acid (OH goes to the carbon with fewer hydrogens) or through diborane (OH goes to the carbon with more hydrogens). Hydrogen can be added to a C=O group. A Grignard reagent adds a whole new carbon group to a C=O carbon, so it also builds a longer chain. An alkyl halide can swap its halogen for OH.",
      definition:
        "- **Acid catalysed hydration:** an alkene adds water by Markovnikov's rule: \\((\\text{CH}_3)_2\\text{C}{=}\\text{CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} (\\text{CH}_3)_3\\text{C}-\\text{OH}\\).\n" +
        "- **Mechanism (ethene to ethanol), three steps.** The electrophile is \\(\\text{H}_3\\text{O}^+\\): \\(\\text{H}_2\\text{O} + \\text{H}^+ \\rightarrow \\text{H}_3\\text{O}^+\\).\n" +
        "- Step 1, H₃O⁺ protonates the alkene and a carbocation forms: \\(\\text{CH}_2{=}\\text{CH}_2 + \\text{H}_3\\text{O}^+ \\rightleftharpoons \\text{CH}_3-\\overset{+}{\\text{C}}\\text{H}_2 + \\text{H}_2\\text{O}\\).\n" +
        "- Step 2, a water molecule attacks the carbocation as a nucleophile: \\(\\text{CH}_3-\\overset{+}{\\text{C}}\\text{H}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3-\\text{CH}_2-\\overset{+}{\\text{O}}\\text{H}_2\\).\n" +
        "- Step 3, a water molecule takes away a proton and the alcohol is left: \\(\\text{CH}_3-\\text{CH}_2-\\overset{+}{\\text{O}}\\text{H}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{H}_3\\text{O}^+\\).\n" +
        "- **Hydroboration-oxidation:** diborane adds to the alkene with boron on the sp² carbon that has more hydrogens, giving a trialkylborane; H₂O₂ in aqueous NaOH turns it into the alcohol. The result looks like water added against Markovnikov's rule, in excellent yield: \\(6\\,\\text{CH}_3\\text{CH}{=}\\text{CH}_2 + \\text{B}_2\\text{H}_6 \\rightarrow 2\\,(\\text{CH}_3\\text{CH}_2\\text{CH}_2)_3\\text{B} \\xrightarrow{\\text{H}_2\\text{O}_2,\\ \\text{OH}^-} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}\\).\n" +
        "- **Reduction:** H₂ with Pt, Pd or Ni, or NaBH₄, or LiAlH₄ reduces an aldehyde to a primary alcohol and a ketone to a secondary alcohol. LiAlH₄ also reduces a carboxylic acid to a primary alcohol.\n" +
        "- **Grignard reagents:** methanal gives a primary alcohol, every other aldehyde a secondary alcohol, a ketone a tertiary alcohol. One carbon up the series: methanol gives CH₃Br with PBr₃, then CH₃MgBr; methanal (from methanol over copper at 573 K) with CH₃MgBr gives ethanol.\n" +
        "- **From alkyl halides:** heating with aqueous KOH or NaOH replaces the halogen by OH: \\(\\text{CH}_3(\\text{CH}_2)_3\\text{Br} + \\text{KOH(aq)} \\rightarrow \\text{CH}_3(\\text{CH}_2)_3\\text{OH} + \\text{KBr}\\).",
      formula: {
        label: "Grignard reagent with a carbonyl compound",
        latex: "\\text{R}{-}\\text{MgX} + {>}\\text{C}{=}\\text{O} \\xrightarrow{\\text{dry ether}} {>}\\text{C}(\\text{R})\\text{OMgX} \\xrightarrow{\\text{H}_2\\text{O}} {>}\\text{C}(\\text{R})\\text{OH} + \\text{Mg(OH)X}",
        symbols: [
          { symbol: "\\(\\text{R}{-}\\text{MgX}\\)", meaning: "the Grignard reagent; R becomes the new group on the carbinol carbon" },
          { symbol: "\\({>}\\text{C}{=}\\text{O}\\)", meaning: "methanal, another aldehyde or a ketone, which decides the class of the alcohol" },
        ],
      },
      authoredExample: {
        prompt: "How will you obtain pentan-3-ol from ethylmagnesium bromide? Write the equations.",
        steps: [
          "Pentan-3-ol, \\(\\text{CH}_3\\text{CH}_2\\text{CH}(\\text{OH})\\text{CH}_2\\text{CH}_3\\), is a secondary alcohol, so the carbonyl compound must be an aldehyde other than methanal.",
          "Two ethyl groups sit on the carbinol carbon: one comes from the Grignard reagent, so the aldehyde is propanal, CH₃CH₂CHO.",
          "Addition: \\(\\text{CH}_3\\text{CH}_2\\text{CHO} + \\text{C}_2\\text{H}_5\\text{MgBr} \\xrightarrow{\\text{dry ether}} \\text{CH}_3\\text{CH}_2\\text{CH}(\\text{OMgBr})\\text{C}_2\\text{H}_5\\).",
          "Hydrolysis: \\(\\text{CH}_3\\text{CH}_2\\text{CH}(\\text{OMgBr})\\text{C}_2\\text{H}_5 + \\text{H}_2\\text{O} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}(\\text{OH})\\text{C}_2\\text{H}_5 + \\text{Mg(OH)Br}\\).",
        ],
        answer: "Propanal with ethylmagnesium bromide in dry ether, then water, gives pentan-3-ol",
      },
      selfCheckExample: {
        prompt: "Name the alcohol formed from 2-methylpropene (a) by acid catalysed hydration and (b) by hydroboration-oxidation.",
        steps: [
          "(a) Markovnikov: H goes to the CH₂ end and OH to the carbon that holds two CH₃ groups: \\((\\text{CH}_3)_3\\text{C}-\\text{OH}\\).",
          "(b) Boron goes to the CH₂ end, which carries more hydrogens, so OH ends up there: \\((\\text{CH}_3)_2\\text{CH}-\\text{CH}_2\\text{OH}\\).",
        ],
        answer: "(a) 2-Methylpropan-2-ol (b) 2-Methylpropan-1-ol",
      },
      practiceSet: [
        { prompt: "Name the product when cyclohexanone is reduced with NaBH₄.", answer: "Cyclohexanol, a secondary alcohol" },
        { prompt: "Which alkyl halide gives butan-1-ol when heated with aqueous KOH?", answer: "1-Bromobutane (or 1-chlorobutane), a primary alkyl halide" },
        { prompt: "Which ketone, with CH₃MgBr followed by water, gives 3-methylpentan-3-ol?", answer: "Pentan-3-one, CH₃CH₂COCH₂CH₃" },
      ],
      pyqExampleId: "cab5d4df-3859-4960-9507-f5b43540cc16",
      traps: [
        {
          title: "Same alkene, two different alcohols",
          body: "Pent-1-ene with dilute acid gives pentan-2-ol, but with diborane and then alkaline H₂O₂ it gives pentan-1-ol. Read which reagent the question names before you place the OH.",
        },
        {
          title: "A primary alcohol from any aldehyde",
          body: "Of all the aldehydes, only methanal gives a primary alcohol with a Grignard reagent. Ethanal and the others give secondary alcohols.",
        },
        {
          title: "Stopping at the magnesium compound",
          body: "The Grignard addition gives an alkoxymagnesium halide. The alcohol appears only after the second step with water, so write both equations and put dry ether over the first arrow.",
        },
        {
          title: "Starting the hydration mechanism with H⁺ on the alkene",
          body: "Write the formation of H₃O⁺ first and show H₃O⁺ as the electrophile in step 1. Then the attack of water on the carbocation, then the loss of a proton. A mechanism with a step missing loses that step's mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcap-make-phenol",
      name: "Preparing phenol",
      intuition:
        "You cannot hang an OH on benzene directly. Instead a group already on the ring is swapped for oxygen: Cl, SO₃H or the diazonium group N₂⁺. Industry uses a fourth road, from cumene, which also gives acetone, so both products are sold.",
      definition:
        "- **From chlorobenzene:** fused with NaOH at 623 K and 320 atm pressure, then acidified: \\(\\text{C}_6\\text{H}_5\\text{Cl} + 2\\,\\text{NaOH} \\xrightarrow{623\\ \\text{K},\\ 320\\ \\text{atm}} \\text{C}_6\\text{H}_5\\text{ONa} + \\text{NaCl} + \\text{H}_2\\text{O}\\), then \\(\\text{C}_6\\text{H}_5\\text{ONa} + \\text{HCl} \\rightarrow \\text{C}_6\\text{H}_5\\text{OH} + \\text{NaCl}\\).\n" +
        "- **From benzenesulphonic acid:** benzene is sulphonated with oleum; the acid is heated with molten NaOH to give sodium phenoxide; acid gives phenol: \\(\\text{C}_6\\text{H}_6 \\xrightarrow{\\text{oleum}} \\text{C}_6\\text{H}_5\\text{SO}_3\\text{H} \\xrightarrow{\\text{molten NaOH}} \\text{C}_6\\text{H}_5\\text{ONa} \\xrightarrow{\\text{H}^+} \\text{C}_6\\text{H}_5\\text{OH}\\).\n" +
        "- **From a diazonium salt:** aniline with nitrous acid (NaNO₂ + HCl) at 273 to 278 K gives benzenediazonium chloride; warming it with water gives phenol: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\xrightarrow{\\text{warm}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{N}_2 + \\text{HCl}\\).\n" +
        "- **From cumene (isopropylbenzene):** air oxidises it to cumene hydroperoxide; dilute acid splits that into phenol and acetone: \\(\\text{C}_6\\text{H}_5\\text{CH}(\\text{CH}_3)_2 \\xrightarrow{\\text{O}_2\\ (\\text{air})} \\text{C}_6\\text{H}_5\\text{C}(\\text{CH}_3)_2\\text{OOH} \\xrightarrow{\\text{H}^+,\\ \\text{H}_2\\text{O}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COCH}_3\\). Most of the world's phenol is made this way.\n" +
        "- **From salicylic acid** (a 2025 question): heating with soda lime removes the COOH group, the decarboxylation you meet in the chapter on carboxylic acids.",
      table: {
        columns: ["Start from", "Reagents and conditions", "What you get"],
        rows: [
          {
            cells: ["Chlorobenzene", "NaOH at 623 K and 320 atm, then acid", "Sodium phenoxide, then phenol"],
            noteAmber: "Asked every year from 2023 to 2026.",
          },
          {
            cells: ["Benzene", "Oleum, then molten NaOH, then acid", "Benzenesulphonic acid, sodium phenoxide, phenol"],
            pyqExampleId: "3cb76f8b-a702-420e-9636-f52f211795ca",
            noteAmber: "Board 2024 and 2026 asked this.",
          },
          {
            cells: ["Aniline", "NaNO₂ and HCl at 273 to 278 K, then warm water", "Benzenediazonium chloride, then phenol with N₂ and HCl"],
            pyqExampleId: "992117bc-549e-443d-b4a4-372743ae01aa",
            noteAmber: "Board 2024 and 2026 asked this.",
          },
          {
            cells: ["Cumene", "Air, then dilute acid", "Cumene hydroperoxide, then phenol and acetone"],
            pyqExampleId: "5c74778d-304a-4c60-a41e-b23336c2b142",
            noteAmber: "Board 2024, 2025 and 2026 asked this.",
          },
          { cells: ["Salicylic acid", "Heat with soda lime (NaOH and CaO)", "Phenol, with the carboxyl carbon lost as carbonate"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write balanced equations for making phenol from chlorobenzene.",
        steps: [
          "Fusion: \\(\\text{C}_6\\text{H}_5\\text{Cl} + 2\\,\\text{NaOH} \\xrightarrow{623\\ \\text{K},\\ 320\\ \\text{atm}} \\text{C}_6\\text{H}_5\\text{ONa} + \\text{NaCl} + \\text{H}_2\\text{O}\\). One NaOH replaces Cl by OH, the second turns that phenol into its sodium salt.",
          "Acidification: \\(\\text{C}_6\\text{H}_5\\text{ONa} + \\text{HCl} \\rightarrow \\text{C}_6\\text{H}_5\\text{OH} + \\text{NaCl}\\).",
        ],
        answer: "Fuse with NaOH at 623 K and 320 atm, then acidify",
      },
      practiceSet: [
        { prompt: "Name the by-product formed with phenol in the cumene process.", answer: "Acetone (propanone)" },
        { prompt: "Name the compound formed when cumene is oxidised by air.", answer: "Cumene hydroperoxide, C₆H₅C(CH₃)₂OOH" },
        { prompt: "At what temperature is aniline treated with NaNO₂ and HCl when phenol is the target?", answer: "273 to 278 K (ice cold); the diazonium salt is then warmed with water" },
      ],
      pyqExampleId: "5c860303-d181-427c-85b1-34fd74502fe0",
      traps: [
        {
          title: "Ending at sodium phenoxide",
          body: "Fusion with NaOH, from chlorobenzene or from benzenesulphonic acid, gives sodium phenoxide. Add the acid step; without it the answer has not reached phenol.",
        },
        {
          title: "An equation that does not balance",
          body: "Writing C₆H₅Cl + NaOH giving C₆H₅ONa + HCl cannot be right: HCl cannot stand beside NaOH. Two NaOH are used, and the products are C₆H₅ONa, NaCl and H₂O.",
        },
        {
          title: "Leaving out the hydroperoxide",
          body: "The cumene route has two steps: air oxidation to cumene hydroperoxide, then dilute acid. Name the intermediate and write both steps.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcap-hbond",
      name: "Hydrogen bonding: boiling points, solubility and the nitrophenols",
      intuition:
        "The O-H group lets one molecule hold the next by a hydrogen bond. Energy is needed to break these bonds before the liquid boils, so alcohols and phenols boil far above hydrocarbons and ethers of similar mass. The same O-H bonds to water, so small alcohols dissolve. When the O-H bonds to a group inside its own molecule instead, the molecules no longer hold each other and the compound becomes volatile.",
      definition:
        "- **Boiling point rises** with the number of carbon atoms (stronger van der Waals forces) and **falls with branching** (a more compact molecule has less surface area, so weaker van der Waals forces).\n" +
        "- Alcohols and phenols boil much higher than hydrocarbons, ethers and haloalkanes of comparable molecular mass because of **intermolecular hydrogen bonding**, which those compounds lack. Ethanol and propane have similar masses but very different boiling points; methoxymethane lies between them.\n" +
        "- **Solubility in water** comes from hydrogen bonds between the OH group and water molecules. Several lower alcohols mix with water in all proportions; solubility falls as the hydrophobic alkyl or aryl part grows.\n" +
        "- **o-Nitrophenol:** its OH and NO₂ groups are neighbours, so the OH hydrogen bonds to an oxygen of NO₂ in the same molecule (**intramolecular**). Its molecules do not associate, so it is **steam volatile**.\n" +
        "- **p-Nitrophenol:** the groups are far apart, so its OH bonds to the NO₂ of another molecule (**intermolecular**). The molecules associate and it is less volatile.\n" +
        "- The two isomers are therefore separated by **steam distillation**: o-nitrophenol distils over with the steam.",
      table: {
        columns: ["Compare", "Which is higher or more", "Why"],
        rows: [
          {
            cells: ["Boiling point of propanol and butane (similar mass)", "Propanol", "Intermolecular hydrogen bonds in propanol; only weak van der Waals forces in butane"],
            pyqExampleId: "1d8eaef9-63ed-4cc9-9e62-d9756cd1a3a3",
            noteAmber: "Board 2025 asked this.",
          },
          {
            cells: ["Boiling point of a straight and a branched alcohol", "The straight chain", "Branching lowers surface area and van der Waals forces"],
            pyqExampleId: "830bdf1c-98c9-40c8-ab69-05912d028900",
            noteAmber: "Board 2024 asked why branching lowers the boiling point.",
          },
          {
            cells: ["Solubility of an alcohol and a hydrocarbon of similar mass", "The alcohol", "Its OH forms hydrogen bonds with water; the hydrocarbon cannot"],
            pyqExampleId: "e6d261ab-bdbb-4ac2-958e-8caa3fa21b21",
            noteAmber: "Board 2024 and 2025 asked why alcohols and phenols dissolve in water.",
          },
          { cells: ["Boiling point of ethanol and methoxymethane", "Ethanol", "Ether molecules have no O-H, so they cannot hydrogen bond to each other"] },
          { cells: ["Volatility of o- and p-nitrophenol", "o-Nitrophenol (steam volatile)", "Intramolecular hydrogen bond in the ortho isomer; intermolecular in the para isomer"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange pentan-1-ol, pentan-2-ol and 2-methylbutan-2-ol in increasing order of boiling point. Give the reason.",
        steps: [
          "All three are C₅H₁₂O alcohols with hydrogen bonding, so branching decides.",
          "2-Methylbutan-2-ol is the most compact, pentan-1-ol the least: surface area and van der Waals forces rise in that direction.",
        ],
        answer: "2-Methylbutan-2-ol < pentan-2-ol < pentan-1-ol",
      },
      practiceSet: [
        { prompt: "Ethanol and propane have similar molar masses. Which boils higher, and why?", answer: "Ethanol: its molecules are held by intermolecular hydrogen bonds, which propane lacks" },
        { prompt: "Why is hexan-1-ol much less soluble in water than ethanol?", answer: "Its large hydrophobic alkyl part outweighs the one OH group that can hydrogen bond with water" },
        { prompt: "Name the method used to separate o-nitrophenol from p-nitrophenol.", answer: "Steam distillation: o-nitrophenol distils over with the steam" },
      ],
      pyqExampleId: "37679435-285e-49b5-93b8-9fe62cfc4cef",
      traps: [
        {
          title: "Intra and inter swapped",
          body: "Intramolecular means inside one molecule (o-nitrophenol) and lowers the boiling point. Intermolecular means between molecules (ethanol, p-nitrophenol) and raises it. One wrong prefix makes the whole reason wrong.",
        },
        {
          title: "Giving mass as the reason",
          body: "When two compounds have nearly the same molar mass, mass cannot explain a large gap in boiling point. Name the force: hydrogen bonding against van der Waals forces.",
        },
        {
          title: "Saying ethers hydrogen bond to each other",
          body: "An ether has no hydrogen on oxygen. It can accept a hydrogen bond from water, which is why it dissolves a little, but its own molecules cannot hydrogen bond together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcap-acidity",
      name: "Acidity of alcohols and phenols",
      intuition:
        "An acid gives away H⁺, and it does so more readily when the ion left behind is stable. In the phenoxide ion the negative charge spreads round the ring by resonance; in an alkoxide ion it sits on one oxygen, and the alkyl group pushes more electron density onto it. So phenol gives up H⁺ far more easily than ethanol. Groups that pull electrons (NO₂) make a phenol stronger; groups that push electrons (CH₃) make it weaker.",
      definition:
        "- **Evidence:** alcohols and phenols react with active metals (Na, K, Al) to give alkoxides or phenoxides and H₂: \\(2\\,\\text{C}_6\\text{H}_5\\text{OH} + 2\\,\\text{Na} \\rightarrow 2\\,\\text{C}_6\\text{H}_5\\text{ONa} + \\text{H}_2\\). Phenol also reacts with aqueous NaOH: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{NaOH} \\rightarrow \\text{C}_6\\text{H}_5\\text{ONa} + \\text{H}_2\\text{O}\\). Alcohols do not.\n" +
        "- **Alcohols** are acidic because the O-H bond is polar. Alkyl groups release electrons and lower the acidity, so primary > secondary > tertiary. Alcohols are weaker acids than water, so an alkoxide is a stronger base than hydroxide.\n" +
        "- **Why phenol is more acidic than ethanol:** (i) the OH is on an sp² carbon, which is more electronegative, so the O-H bond is more polar; (ii) the negative charge of the phenoxide ion is delocalised over the ring, while in the ethoxide ion it stays on oxygen.\n" +
        "- Phenol itself also has resonance structures, but they separate charge, so phenol is less stabilised than the phenoxide ion.\n" +
        "- **Substituted phenols:** NO₂ at the ortho or para position raises the acidity most, because the charge can spread onto the nitro group. Alkyl groups lower it: cresols are weaker acids than phenol.\n" +
        "- **pKa** (lower pKa, stronger acid): o-nitrophenol 7.2, m-nitrophenol 8.3, p-nitrophenol 7.1, phenol 10.0, cresols 10.1 to 10.2, ethanol 15.9. Phenol is about a million times more acidic than ethanol.",
      formula: {
        label: "Order of acid strength",
        latex: "\\text{R}_3\\text{COH} < \\text{R}_2\\text{CHOH} < \\text{RCH}_2\\text{OH} < \\text{H}_2\\text{O} < \\text{C}_6\\text{H}_5\\text{OH} < \\text{O}_2\\text{N}{-}\\text{C}_6\\text{H}_4{-}\\text{OH}",
      },
      authoredExample: {
        prompt: "Arrange in increasing order of acid strength, with reasons: propan-2-ol, phenol, 2-nitrophenol, water, 2-methylphenol.",
        steps: [
          "Propan-2-ol is the weakest: it is a secondary alcohol, its alkoxide keeps the charge on one oxygen, and alcohols are weaker acids than water.",
          "Every phenol is stronger than water, because the phenoxide charge spreads over the ring.",
          "The CH₃ group of 2-methylphenol pushes electrons into the ring, so it is a little weaker than phenol (pKa 10.2 against 10.0).",
          "The NO₂ group of 2-nitrophenol pulls electrons and spreads the charge further (pKa 7.2).",
        ],
        answer: "Propan-2-ol < water < 2-methylphenol < phenol < 2-nitrophenol",
      },
      selfCheckExample: {
        prompt: "Which is the stronger acid, 2-nitrophenol or 3-nitrophenol? Give the reason.",
        steps: [
          "From the ortho position the NO₂ group takes part in delocalising the charge of the phenoxide ion.",
          "From the meta position it cannot, so it helps less (pKa 8.3 against 7.2).",
        ],
        answer: "2-Nitrophenol",
      },
      practiceSet: [
        { prompt: "Write the equation for ethanol with sodium metal.", answer: "\\(2\\,\\text{C}_2\\text{H}_5\\text{OH} + 2\\,\\text{Na} \\rightarrow 2\\,\\text{C}_2\\text{H}_5\\text{ONa} + \\text{H}_2\\)" },
        { prompt: "Why is 2-methylpropan-2-ol a weaker acid than ethanol?", answer: "Its three alkyl groups release more electron density onto oxygen, which makes the O-H bond less polar" },
        { prompt: "Which is the stronger base, sodium phenoxide or sodium ethoxide?", answer: "Sodium ethoxide: ethanol is the weaker acid, so its anion holds a proton more strongly" },
      ],
      pyqExampleId: "9bb2cad7-b5b5-42ed-aa5c-cd1a7fe8ad78",
      traps: [
        {
          title: "Reading pKa the wrong way round",
          body: "The greater the pKa, the weaker the acid. Ethanol at 15.9 is far weaker than phenol at 10.0, and p-nitrophenol at 7.1 is stronger than both.",
        },
        {
          title: "Resonance in the wrong species",
          body: "The reason is that the phenoxide ion is stabilised by resonance. Saying only that phenol shows resonance is not enough, since phenol's own resonance structures separate charge.",
        },
        {
          title: "Ethanol with NaOH",
          body: "Ethanol reacts with sodium metal but not with aqueous NaOH. An equation of ethanol with NaOH, offered as proof of acidity, loses the mark; use sodium.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcap-dehydration",
      name: "Dehydration of alcohols and its mechanism",
      intuition:
        "Hot strong acid pulls a molecule of water out of an alcohol and leaves a C=C double bond. The acid first puts H⁺ on the oxygen, which turns OH into water, a group that can leave. When water leaves, a carbocation is left behind: this is the slow step. A tertiary carbocation is the most stable and the easiest to form, so tertiary alcohols dehydrate under the mildest conditions.",
      definition:
        "- Alcohols lose water to give alkenes when heated with a protic acid (concentrated H₂SO₄ or H₃PO₄) or with anhydrous ZnCl₂ or alumina.\n" +
        "- **Conditions:** ethanol, concentrated H₂SO₄ at 443 K; propan-2-ol, 85% H₃PO₄ at 440 K; 2-methylpropan-2-ol, 20% H₃PO₄ at 358 K.\n" +
        "- **Ease of dehydration:** tertiary > secondary > primary, the order of stability of the carbocations.\n" +
        "- **Mechanism (ethanol to ethene).** Step 1, the alcohol is protonated (fast): \\(\\text{CH}_3\\text{CH}_2-\\text{OH} + \\text{H}^+ \\rightleftharpoons \\text{CH}_3\\text{CH}_2-\\overset{+}{\\text{O}}\\text{H}_2\\).\n" +
        "- Step 2, water leaves and the carbocation forms: the slowest, rate determining step: \\(\\text{CH}_3\\text{CH}_2-\\overset{+}{\\text{O}}\\text{H}_2 \\rightleftharpoons \\text{CH}_3-\\overset{+}{\\text{C}}\\text{H}_2 + \\text{H}_2\\text{O}\\).\n" +
        "- Step 3, a proton leaves from the carbon next to the positive carbon and ethene forms: \\(\\text{H}-\\text{CH}_2-\\overset{+}{\\text{C}}\\text{H}_2 \\rightleftharpoons \\text{CH}_2{=}\\text{CH}_2 + \\text{H}^+\\).\n" +
        "- The H⁺ used in step 1 comes back in step 3, so the acid is a catalyst. Ethene is removed as it forms to push the equilibrium to the right.\n" +
        "- With the same acid at 413 K, ethanol gives ethoxyethane instead (Ethers page).",
      formula: {
        label: "Dehydration of ethanol",
        latex: "\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\ 443\\ \\text{K}} \\text{CH}_2{=}\\text{CH}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the mechanism of the acid catalysed dehydration of 2-methylpropan-2-ol to 2-methylpropene.",
        steps: [
          "Conditions: 20% H₃PO₄ at 358 K.",
          "Step 1 (fast), protonation: \\((\\text{CH}_3)_3\\text{C}-\\text{OH} + \\text{H}^+ \\rightleftharpoons (\\text{CH}_3)_3\\text{C}-\\overset{+}{\\text{O}}\\text{H}_2\\).",
          "Step 2 (slow), water leaves and a tertiary carbocation forms: \\((\\text{CH}_3)_3\\text{C}-\\overset{+}{\\text{O}}\\text{H}_2 \\rightleftharpoons (\\text{CH}_3)_3\\overset{+}{\\text{C}} + \\text{H}_2\\text{O}\\).",
          "Step 3, H⁺ leaves from one of the CH₃ groups: \\((\\text{CH}_3)_2\\overset{+}{\\text{C}}-\\text{CH}_3 \\rightleftharpoons (\\text{CH}_3)_2\\text{C}{=}\\text{CH}_2 + \\text{H}^+\\).",
        ],
        answer: "Protonation, then slow loss of water to the tertiary carbocation, then loss of H⁺ to give 2-methylpropene",
      },
      selfCheckExample: {
        prompt: "Arrange ethanol, butan-2-ol and 2-methylbutan-2-ol in decreasing ease of dehydration, with the reason.",
        steps: [
          "The slow step forms a carbocation, so the alcohol that gives the most stable carbocation reacts most easily.",
          "2-Methylbutan-2-ol gives a tertiary carbocation, butan-2-ol a secondary one, ethanol a primary one.",
        ],
        answer: "2-Methylbutan-2-ol > butan-2-ol > ethanol",
      },
      practiceSet: [
        { prompt: "Name the alkene formed when propan-2-ol is heated with 85% H₃PO₄ at 440 K.", answer: "Propene, CH₃CH=CH₂" },
        { prompt: "Which step of the dehydration mechanism decides the rate?", answer: "Step 2, the loss of water from the protonated alcohol to form the carbocation" },
        { prompt: "What does ethanol give with concentrated H₂SO₄ at 413 K, and at 443 K?", answer: "Ethoxyethane at 413 K; ethene at 443 K" },
      ],
      pyqExampleId: "b96d7f24-0b7c-4377-8fe4-be5af72e043f",
      traps: [
        {
          title: "Calling the first step slow",
          body: "Protonation is fast. The rate determining step is the second one, where water leaves and the carbocation forms. Mark it slow in your answer.",
        },
        {
          title: "An arrow with no temperature",
          body: "Concentrated H₂SO₄ gives ethene from ethanol at 443 K but ethoxyethane at 413 K. Write the temperature over the arrow, or the examiner cannot tell which product you mean.",
        },
        {
          title: "One equation for three classes",
          body: "When the board asks for the dehydration of primary, secondary and tertiary alcohols, write three equations with three different conditions. One equation with R groups wins only part of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcap-alcohol-rxns",
      name: "Reactions of the OH group: esters, halides, the Lucas test and oxidation",
      intuition:
        "An alcohol reacts in two ways. If the O-H bond breaks, the oxygen acts as a nucleophile and esters or alkoxides form. If the C-O bond breaks, usually after protonation, the OH is replaced by a halogen or lost as water. Oxidation takes away the H on oxygen and an H on the carbinol carbon, so it needs that second hydrogen, and a tertiary alcohol does not have one.",
      definition:
        "- **Esterification:** \\(\\text{R}-\\text{OH} + \\text{R}'\\text{COOH} \\overset{\\text{H}^+}{\\rightleftharpoons} \\text{R}'\\text{COOR} + \\text{H}_2\\text{O}\\). A little concentrated H₂SO₄ is used and water is removed as it forms. With an acid chloride, pyridine is added to remove the HCl formed: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{pyridine}} \\text{C}_6\\text{H}_5\\text{OCOCH}_3 + \\text{HCl}\\). Bringing in CH₃CO is called acetylation; acetylation of salicylic acid gives aspirin.\n" +
        "- **Halides:** \\(\\text{ROH} + \\text{HX} \\rightarrow \\text{RX} + \\text{H}_2\\text{O}\\); PBr₃ gives alkyl bromides; SOCl₂ with pyridine gives the alkyl chloride, and SO₂ and HCl escape as gases.\n" +
        "- **Lucas test:** the reagent is concentrated HCl with anhydrous ZnCl₂. Alcohols dissolve in it; their chlorides do not and make the solution cloudy. A tertiary alcohol turns it cloudy at once; a primary alcohol gives no turbidity at room temperature; a secondary alcohol takes some minutes.\n" +
        "- **Oxidation:** a primary alcohol gives an aldehyde with CrO₃ in an anhydrous medium or with PCC (pyridinium chlorochromate), and a carboxylic acid with a strong oxidant such as acidified KMnO₄. A secondary alcohol gives a ketone with CrO₃. A tertiary alcohol is not oxidised; strong oxidants at high temperature break its C-C bonds.\n" +
        "- **Heated copper at 573 K:** primary alcohol to aldehyde, secondary to ketone (both lose H₂); tertiary alcohol to alkene (loses H₂O).\n" +
        "- **One carbon down the series** (a 2024 question): oxidise ethanol to ethanoic acid, turn it into ethanamide with ammonia, use the Hoffmann bromamide reaction (Br₂ and KOH) to get methanamine, and treat that with nitrous acid to get methanol. The last two steps come from the chapter on amines.",
      table: {
        columns: ["Change wanted", "Reagent", "Product"],
        rows: [
          {
            cells: ["Tell 1°, 2° and 3° alcohols apart", "Lucas reagent: conc. HCl with anhydrous ZnCl₂", "3°: cloudy at once; 2°: after some minutes; 1°: no turbidity at room temperature"],
            pyqExampleId: "b1dada8c-77f6-405f-8f4f-07213d3cda50",
            noteAmber: "Board 2024 asked what Lucas reagent is; 2023 asked a test for primary and secondary alcohols.",
          },
          {
            cells: ["Secondary alcohol to ketone", "CrO₃", "Ketone: propan-2-ol gives propanone"],
            pyqExampleId: "2045ff4c-d007-43d5-b011-161730390b43",
            noteAmber: "Board 2023 asked this.",
          },
          {
            cells: ["Primary alcohol to acid", "Acidified (or alkaline) KMnO₄", "Carboxylic acid: propan-1-ol gives propanoic acid"],
            pyqExampleId: "8ccc262d-5e95-4b25-8a73-3e8d6d46451a",
            noteAmber: "Board 2023 asked this with alkaline KMnO₄.",
          },
          {
            cells: ["Alcohol to ester", "Carboxylic acid with a little conc. H₂SO₄", "Ester and water: ethanol and ethanoic acid give ethyl ethanoate"],
            pyqExampleId: "051a6bc8-0c48-4cd7-95f5-ff5926f90fd1",
            noteAmber: "Board 2025 asked ethyl acetate from ethyl alcohol.",
          },
          {
            cells: ["Acetylation of phenol", "CH₃COCl with pyridine", "Phenyl ethanoate and HCl"],
            pyqExampleId: "430cc575-3efe-4f8a-81cc-d92dae94617f",
            noteAmber: "Board 2025 asked this.",
          },
          {
            cells: ["Alcohol to alkyl chloride", "SOCl₂ with pyridine", "Alkyl chloride; SO₂ and HCl escape"],
            pyqExampleId: "edeb8bc1-fd37-47f0-9a94-50d8558a4ab1",
            noteAmber: "Board 2026 asked this.",
          },
          { cells: ["Alcohol vapour over hot copper", "Cu at 573 K", "1°: aldehyde; 2°: ketone; 3°: alkene"] },
        ],
      },
      selfCheckExample: {
        prompt: "An alcohol of formula C₃H₈O gives a ketone when its vapour is passed over copper at 573 K. Identify it and write the reaction.",
        steps: [
          "Only a secondary alcohol gives a ketone over hot copper.",
          "The secondary alcohol of formula C₃H₈O is propan-2-ol: \\(\\text{CH}_3\\text{CH}(\\text{OH})\\text{CH}_3 \\xrightarrow{\\text{Cu},\\ 573\\ \\text{K}} \\text{CH}_3\\text{COCH}_3 + \\text{H}_2\\).",
        ],
        answer: "Propan-2-ol, which gives propanone",
      },
      practiceSet: [
        { prompt: "Write the equation for methanol with ethanoic acid and a little concentrated H₂SO₄.", answer: "\\(\\text{CH}_3\\text{OH} + \\text{CH}_3\\text{COOH} \\rightleftharpoons \\text{CH}_3\\text{COOCH}_3 + \\text{H}_2\\text{O}\\) (methyl ethanoate)" },
        { prompt: "What does Lucas reagent show with 2-methylpropan-2-ol at room temperature?", answer: "Turbidity at once: it is a tertiary alcohol" },
        { prompt: "Name the product when butan-1-ol reacts with PBr₃.", answer: "1-Bromobutane" },
      ],
      pyqExampleId: "ab3344a7-932d-47dc-a970-ae74b758d98e",
      traps: [
        {
          title: "KMnO₄ when the aldehyde is wanted",
          body: "Acidified KMnO₄ takes a primary alcohol all the way to the acid. To stop at the aldehyde, name PCC or CrO₃ in an anhydrous medium.",
        },
        {
          title: "A ketone from a tertiary alcohol",
          body: "A tertiary alcohol has no hydrogen on its carbinol carbon. It is not oxidised by ordinary reagents, and over hot copper it loses water to give an alkene.",
        },
        {
          title: "A test with no observation",
          body: "For the Lucas test, name the reagent and say what each class shows and when: cloudy at once, after some minutes, or not at room temperature. A test answer without the observation is incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcap-kolbe-rt",
      name: "Kolbe's reaction and the Reimer-Tiemann reaction",
      intuition:
        "Both reactions start by turning phenol into the phenoxide ion with NaOH, because the phenoxide ring is even more reactive than phenol. Then a weak electrophile attacks at the ortho position. In Kolbe's reaction the electrophile is CO₂ and a COOH group is added. In the Reimer-Tiemann reaction it comes from chloroform, and after hydrolysis a CHO group is added. The last step in both is acid, to give back the free OH.",
      definition:
        "- **Kolbe's reaction:** phenol with NaOH gives sodium phenoxide; this reacts with carbon dioxide, a weak electrophile, and acid then gives ortho-hydroxybenzoic acid (salicylic acid) as the main product.\n" +
        "- \\(\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{NaOH}} \\text{C}_6\\text{H}_5\\text{ONa} \\xrightarrow{\\text{(i) CO}_2\\ \\text{(ii) H}^+} \\text{o-HOC}_6\\text{H}_4\\text{COOH}\\)\n" +
        "- **Reimer-Tiemann reaction:** phenol with chloroform in aqueous NaOH gets a CHO group at the ortho position. The intermediate, a substituted benzal chloride (o-NaOC₆H₄CHCl₂), is hydrolysed by the alkali, and acid then gives salicylaldehyde (2-hydroxybenzaldehyde).\n" +
        "- As one balanced equation: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{CHCl}_3 + 4\\,\\text{NaOH} \\rightarrow \\text{o-NaOC}_6\\text{H}_4\\text{CHO} + 3\\,\\text{NaCl} + 3\\,\\text{H}_2\\text{O}\\), then \\(\\text{o-NaOC}_6\\text{H}_4\\text{CHO} + \\text{HCl} \\rightarrow \\text{o-HOC}_6\\text{H}_4\\text{CHO} + \\text{NaCl}\\).\n" +
        "- A short note on either reaction carries the reagents, the intermediate or salt, the acid step, and the name of the product (common and IUPAC).",
      formula: {
        label: "Reimer-Tiemann reaction",
        latex: "\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{CHCl}_3,\\ \\text{aq. NaOH}} \\text{o-NaOC}_6\\text{H}_4\\text{CHCl}_2 \\xrightarrow{\\text{NaOH}} \\text{o-NaOC}_6\\text{H}_4\\text{CHO} \\xrightarrow{\\text{H}^+} \\text{o-HOC}_6\\text{H}_4\\text{CHO}",
      },
      authoredExample: {
        prompt: "Write a short note on Kolbe's reaction.",
        steps: [
          "Phenol is first treated with NaOH: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{NaOH} \\rightarrow \\text{C}_6\\text{H}_5\\text{ONa} + \\text{H}_2\\text{O}\\). The phenoxide ion is more reactive than phenol towards electrophiles.",
          "Carbon dioxide, a weak electrophile, attacks the ring at the ortho position: \\(\\text{C}_6\\text{H}_5\\text{ONa} + \\text{CO}_2 \\rightarrow \\text{o-HOC}_6\\text{H}_4\\text{COONa}\\) (sodium salicylate).",
          "Acid frees the carboxylic acid: \\(\\text{o-HOC}_6\\text{H}_4\\text{COONa} + \\text{HCl} \\rightarrow \\text{o-HOC}_6\\text{H}_4\\text{COOH} + \\text{NaCl}\\).",
        ],
        answer: "Sodium phenoxide with CO₂, then acid, gives salicylic acid (2-hydroxybenzoic acid)",
      },
      selfCheckExample: {
        prompt: "4-Methylphenol undergoes the Reimer-Tiemann reaction. Name the product.",
        steps: [
          "The para position is taken by CH₃, so CHO enters ortho to the OH.",
          "Named as a benzaldehyde, the CHO carbon is C-1, the OH is on C-2 and the CH₃ is on C-5.",
        ],
        answer: "2-Hydroxy-5-methylbenzaldehyde",
      },
      practiceSet: [
        { prompt: "Give the common name and the IUPAC name of the product of Kolbe's reaction.", answer: "Salicylic acid; 2-hydroxybenzoic acid" },
        { prompt: "Why is phenol turned into sodium phenoxide before it reacts with CO₂?", answer: "The phenoxide ion is more reactive towards electrophiles, and CO₂ is only a weak electrophile" },
        { prompt: "Name the intermediate that the alkali hydrolyses in the Reimer-Tiemann reaction.", answer: "A substituted benzal chloride, o-NaOC₆H₄CHCl₂" },
      ],
      pyqExampleId: "f08ef733-49bf-41d8-b9cc-b1d22e083b29",
      traps: [
        {
          title: "Swapping the two products",
          body: "CO₂ gives the acid (salicylic acid, Kolbe). Chloroform with NaOH gives the aldehyde (salicylaldehyde, Reimer-Tiemann). Both put the new group ortho to the OH.",
        },
        {
          title: "Leaving out the NaOH step in Kolbe's reaction",
          body: "Phenol itself does not react with CO₂. Show the phenoxide being made first, then CO₂, then acid.",
        },
        {
          title: "An overall equation that does not balance",
          body: "If you write the Reimer-Tiemann reaction as one equation that ends in the sodium salt, it needs four NaOH and gives three H₂O. With three NaOH it does not balance. The safe answer is the stepwise scheme with the intermediate named.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcap-ring",
      name: "Reactions of the phenol ring: nitration, bromination, zinc dust and oxidation",
      intuition:
        "The OH group pushes electron density into the ring, mostly onto the ortho and para carbons. That makes the ring far more reactive than benzene, and it sends new groups to those three positions. With a mild reagent you get one group; with a strong one, all three ortho and para positions fill up.",
      definition:
        "- The OH group **activates** the ring towards electrophilic substitution and **directs** incoming groups to the ortho and para positions.\n" +
        "- **Nitration:** dilute HNO₃ at low temperature (298 K) gives a mixture of o- and p-nitrophenol, separated by steam distillation. Concentrated HNO₃ gives 2,4,6-trinitrophenol (picric acid), but in poor yield. Today phenol is first treated with concentrated H₂SO₄ to give phenol-2,4-disulphonic acid, which concentrated HNO₃ turns into picric acid.\n" +
        "- **Bromination:** Br₂ in a solvent of low polarity (CHCl₃ or CS₂) at low temperature gives monobromophenols (2- and 4-bromophenol). Bromine water gives 2,4,6-tribromophenol as a white precipitate: \\(\\text{C}_6\\text{H}_5\\text{OH} + 3\\,\\text{Br}_2 \\rightarrow \\text{C}_6\\text{H}_2\\text{Br}_3\\text{OH}\\downarrow + 3\\,\\text{HBr}\\). No FeBr₃ is needed: the OH group activates the ring enough to polarise Br₂.\n" +
        "- **Zinc dust:** heating phenol with zinc dust gives benzene: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{Zn} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_6 + \\text{ZnO}\\).\n" +
        "- **Oxidation:** chromic acid oxidises phenol to benzoquinone, a conjugated diketone. In air, phenols slowly darken as quinones form.\n" +
        "- **Beyond the NCERT book:** UP papers have also asked phenol with PCl₅ (2025), which gives chlorobenzene in poor yield, and the uses of phenol (2024).",
      table: {
        columns: ["Reagent", "Conditions", "Main product"],
        rows: [
          {
            cells: ["Dilute HNO₃", "298 K", "2-Nitrophenol and 4-nitrophenol"],
            pyqExampleId: "e28c1d52-6200-42b2-8f5b-b1fa8e78a1f6",
            noteAmber: "Asked in 2023, 2025 and 2026.",
          },
          {
            cells: ["Concentrated HNO₃", "Best after conc. H₂SO₄ first", "2,4,6-Trinitrophenol (picric acid)"],
            pyqExampleId: "e3d8fd96-8c41-4a67-9357-06c9cdaa347e",
            noteAmber: "Asked every year from 2023 to 2026.",
          },
          {
            cells: ["Bromine water", "Room temperature", "2,4,6-Tribromophenol, a white precipitate"],
            pyqExampleId: "72fee367-56f6-4077-b37b-3462366724a8",
            noteAmber: "Asked in 2024, 2025 and 2026.",
          },
          {
            cells: ["Br₂ in CS₂ or CHCl₃", "Low temperature", "4-Bromophenol (major) and 2-bromophenol"],
            pyqExampleId: "8fa6b18a-f345-4ebb-bc39-5a5da56341db",
            noteAmber: "Board 2025 asked for 4-bromophenol from phenol.",
          },
          {
            cells: ["Zinc dust", "Heat", "Benzene (zinc becomes ZnO)"],
            pyqExampleId: "90a956ca-2518-4a2e-8a26-e2daa9521c60",
            noteAmber: "Asked every year from 2023 to 2026.",
          },
          {
            cells: ["Chromic acid (Na₂Cr₂O₇ with H₂SO₄)", "Oxidation", "Benzoquinone"],
            pyqExampleId: "62e0e99e-43a1-4cf0-948f-467dfd9478d7",
            noteAmber: "Asked in 2023, 2025 and 2026.",
          },
          {
            cells: ["PCl₅", "Heat", "Chlorobenzene (poor yield), POCl₃ and HCl"],
            pyqExampleId: "94965ac4-dbd1-4a13-89d2-82b38f8a7e30",
            noteAmber: "Board 2025 asked this; the NCERT book does not cover it.",
          },
          {
            cells: ["Uses of phenol", "Not a reaction", "Bakelite and other resins, antiseptics, salicylic acid and aspirin, picric acid, dyes"],
            pyqExampleId: "2f219e51-cd00-4d8d-bd6e-522777864029",
            noteAmber: "Board 2024 asked this; the NCERT book does not list the uses, so give it less time.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why does phenol react with bromine without FeBr₃, when benzene needs it?",
        steps: [
          "Benzene needs a Lewis acid to polarise the Br₂ molecule.",
          "In phenol the OH group raises the electron density of the ring so much that Br₂ is polarised without any catalyst.",
        ],
        answer: "The OH group strongly activates the ring",
      },
      practiceSet: [
        { prompt: "What is the first step in the modern preparation of picric acid from phenol?", answer: "Treating phenol with concentrated H₂SO₄ to give phenol-2,4-disulphonic acid" },
        { prompt: "Name the main products of the mononitration of 3-methylphenol.", answer: "3-Methyl-4-nitrophenol and 5-methyl-2-nitrophenol: both groups send NO₂ to the same positions" },
        { prompt: "Why is direct nitration of phenol with concentrated HNO₃ a poor way to make picric acid?", answer: "The yield is poor; sulphonating first and then nitrating gives a better yield" },
      ],
      pyqExampleId: "81e41fc2-4fcc-4544-830a-3890eaad5ea6",
      traps: [
        {
          title: "Not reading the solvent",
          body: "Bromine water gives the tribromo product as a white precipitate; Br₂ in CS₂ at low temperature gives only monobromophenols. The solvent decides the answer.",
        },
        {
          title: "Dilute and concentrated nitric acid mixed up",
          body: "Dilute HNO₃ at 298 K gives two mononitrophenols. Concentrated HNO₃ gives picric acid. Write both products for the dilute acid and say which method separates them.",
        },
        {
          title: "Meta for the OH group",
          body: "The OH group directs to ortho and para, never meta, and it activates the ring. A product with a group at C-3 of phenol from these reactions is wrong.",
        },
        {
          title: "What zinc dust removes",
          body: "Zinc dust removes the oxygen of the OH group and gives benzene, not cyclohexanol or cyclohexane. The ring stays aromatic.",
        },
      ],
    },
  ],
};
