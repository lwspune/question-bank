import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AP_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols and Phenols",
  title: "Alcohols and Phenols: Acid Mechanisms, Making Phenol and the Salicylic Acid Route",
  oneLineDefinition:
    "Alkenes take up water and alcohols lose it through a carbocation in three acid-catalysed steps; phenol comes from chlorobenzene, benzenesulphonic acid, diazonium salts or cumene; its OH sends Br and NO₂ to the ortho and para positions, and Kolbe's reaction then acetylation turn it into aspirin.",
  whyItMatters:
    "10 questions, the most of any page: two from 2020, two from 2023, four from 2025 and two from 2026. " +
    "The objective parts ask the by-product of the cumene process (2023 MCQ), the equation for salicylic acid from phenol (2023), the boiling point of methanol and the product of phenol with concentrated nitric acid (2025 blanks) and the compound from acetylating salicylic acid (2025). " +
    "The written questions ask for the resonance structures of phenol (2025), the mechanisms of acid-catalysed hydration of propene and of dehydration of propan-2-ol (2026, a main question and its OR) and two 2020 reaction sequences on the old syllabus.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcap-acid-mechanisms",
      name: "Mechanisms of acid-catalysed hydration and dehydration",
      intuition:
        "Hydration and dehydration run through the same middle stage, a carbocation. In hydration a proton attacks the C=C to make it, and water then sits on it. In dehydration the alcohol is protonated, water leaves to make it, and a proton then falls off a neighbouring carbon.",
      definition:
        "- **Hydration of an alkene** uses water with an acid catalyst and follows Markovnikov's rule for an unsymmetrical alkene. It has three steps.\n" +
        "- **Hydration, step 1:** H₃O⁺ protonates the alkene (electrophilic attack), giving the more stable carbocation.\n" +
        "- **Hydration, step 2:** a water molecule attacks the carbocation as a nucleophile, giving a protonated alcohol.\n" +
        "- **Hydration, step 3:** the protonated alcohol gives H⁺ to water (deprotonation), leaving the alcohol and H₃O⁺ again.\n" +
        "- **Dehydration of an alcohol** uses conc. H₂SO₄ or H₃PO₄ on heating. It also has three steps.\n" +
        "- **Dehydration, step 1:** the OH oxygen takes a proton, giving a protonated alcohol, R-OH₂⁺.\n" +
        "- **Dehydration, step 2:** water leaves and a carbocation forms. This is the slowest step, so it decides the rate.\n" +
        "- **Dehydration, step 3:** H⁺ is lost from the carbon next to the positive carbon, giving the C=C.\n" +
        "- **Ease of dehydration:** tertiary > secondary > primary, because a tertiary carbocation is the most stable and the easiest to form. Ethanol needs conc. H₂SO₄ at 443 K; secondary and tertiary alcohols lose water under milder conditions.",
      formula: {
        label: "Overall change in acid-catalysed hydration (Markovnikov)",
        latex:
          "\\text{R-CH=CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{R-CH(OH)-CH}_3",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group" },
          { symbol: "\\(\\text{H}^+\\)", meaning: "the acid catalyst, present as H₃O⁺ in water" },
        ],
      },
      authoredExample: {
        prompt: "Explain the mechanism of acid-catalysed hydration of cyclohexene.",
        steps: [
          "The acid gives the attacking species: \\(\\text{H}_2\\text{O} + \\text{H}^+ \\rightarrow \\text{H}_3\\text{O}^+\\).",
          "Step 1, protonation: \\(\\text{C}_6\\text{H}_{10} + \\text{H}_3\\text{O}^+ \\rightarrow \\text{C}_6\\text{H}_{11}^+ + \\text{H}_2\\text{O}\\). The cyclohexyl carbocation forms.",
          "Step 2, attack by water: \\(\\text{C}_6\\text{H}_{11}^+ + \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{11}\\text{-}\\overset{+}{\\text{O}}\\text{H}_2\\).",
          "Step 3, deprotonation: \\(\\text{C}_6\\text{H}_{11}\\text{-}\\overset{+}{\\text{O}}\\text{H}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{11}\\text{OH} + \\text{H}_3\\text{O}^+\\).",
        ],
        answer: "Cyclohexanol, C₆H₁₁OH, through three steps; the acid is given back at the end",
      },
      selfCheckExample: {
        prompt: "2-Methylpropan-2-ol is warmed with an acid. Which carbocation forms, which step is slowest, and what is the product?",
        steps: [
          "Protonation: \\((\\text{CH}_3)_3\\text{C-OH} + \\text{H}^+ \\rightarrow (\\text{CH}_3)_3\\text{C-}\\overset{+}{\\text{O}}\\text{H}_2\\).",
          "Water leaves, the slow step: \\((\\text{CH}_3)_3\\text{C-}\\overset{+}{\\text{O}}\\text{H}_2 \\rightarrow (\\text{CH}_3)_3\\text{C}^+ + \\text{H}_2\\text{O}\\), a tertiary carbocation.",
          "A proton is lost from a methyl carbon: \\((\\text{CH}_3)_3\\text{C}^+ \\rightarrow (\\text{CH}_3)_2\\text{C=CH}_2 + \\text{H}^+\\).",
        ],
        answer: "The tertiary carbocation (CH₃)₃C⁺; its formation is the slow step; the product is 2-methylpropene",
      },
      practiceSet: [
        { prompt: "Which step decides the rate of dehydration of an alcohol?", answer: "Step 2, the loss of water that forms the carbocation" },
        { prompt: "Arrange primary, secondary and tertiary alcohols by ease of dehydration.", answer: "Tertiary > secondary > primary" },
        { prompt: "Which alcohol does but-1-ene give by acid-catalysed hydration?", answer: "Butan-2-ol, CH₃CH₂CH(OH)CH₃" },
        { prompt: "Which species attacks the double bond in step 1 of acid-catalysed hydration?", answer: "H₃O⁺, which gives the alkene a proton" },
      ],
      pyqExampleId: "fa87b099-3db5-43a6-9296-5475915d1daa",
      traps: [
        {
          title: "Only the overall equation for a mechanism",
          body: "A question that says 'explain the mechanism' wants each step with its own equation and the carbocation shown with its charge. The overall equation alone earns only part of the marks.",
        },
        {
          title: "OH put on the end carbon",
          body: "The proton goes to the CH₂ end so that the more stable carbocation forms on the inner carbon, and water joins there. An end alkene gives a secondary alcohol, never a primary one.",
        },
        {
          title: "The wrong slow step",
          body: "In dehydration, protonating the OH is fast. The slow, rate-determining step is the loss of water to give the carbocation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcap-phenol-sources",
      name: "Four ways to make phenol, and why alcohols boil high",
      intuition:
        "A benzene ring does not let go of a group easily, so each route to phenol needs a strong push: fused NaOH at high pressure for chlorobenzene, molten NaOH for a sulphonic acid, or a diazonium group that leaves as nitrogen gas. Industry uses cumene, because it gives acetone as a saleable second product.",
      definition:
        "- **From chlorobenzene:** fused with NaOH at 623 K and 320 atm to give sodium phenoxide; acid then frees phenol.\n" +
        "- **From benzenesulphonic acid:** benzene is sulphonated with oleum, and the acid is heated with molten NaOH to give sodium phenoxide; acid frees phenol.\n" +
        "- **From a diazonium salt:** aniline with nitrous acid (NaNO₂ + HCl) at 273 to 278 K gives benzenediazonium chloride, which gives phenol when warmed with water: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_5\\text{OH} + \\text{N}_2 + \\text{HCl}\\).\n" +
        "- **From cumene (isopropylbenzene):** air oxidises it to cumene hydroperoxide, which dilute acid splits into phenol and **acetone**. Most of the world's phenol is made this way.\n" +
        "- **Boiling points:** the OH groups of alcohols and phenols hydrogen bond to one another, so they boil far higher than hydrocarbons, ethers and haloalkanes of similar molecular mass. Boiling points rise with more carbon atoms and fall with more branching. Methanol boils at 337 K and ethanol at 351 K.",
      table: {
        columns: ["Start from", "Reagents", "What forms"],
        rows: [
          { cells: ["Chlorobenzene", "NaOH at 623 K, 320 atm, then acid", "Phenol (through sodium phenoxide)"] },
          { cells: ["Benzene", "Oleum, then molten NaOH, then acid", "Phenol (through benzenesulphonic acid)"] },
          {
            cells: ["Benzenediazonium chloride", "Warm or boil with water", "Phenol, nitrogen gas and HCl"],
            noteAmber: "Board 2020 (old syllabus) began a sequence here: the diazonium salt boiled with water, then the phenol with bromine water.",
            pyqExampleId: "2bca5f12-0003-4f45-803d-db83e84778fc",
          },
          { cells: ["Cumene", "Air, then dilute acid", "Phenol, with acetone as by-product"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ethanol and propane have nearly the same molecular mass. Why does ethanol boil so much higher?",
        steps: [
          "Ethanol has an O-H group, so its molecules are held to one another by hydrogen bonds.",
          "Propane has no O-H group; only weak van der Waals forces hold its molecules, so much less energy separates them.",
        ],
        answer: "Intermolecular hydrogen bonding in ethanol, which propane lacks",
      },
      practiceSet: [
        { prompt: "Which gas is given off when benzenediazonium chloride is warmed with water?", answer: "Nitrogen, N₂" },
        { prompt: "What is the boiling point of ethanol in kelvin?", answer: "351 K" },
        { prompt: "Which reagent pair turns aniline into a diazonium salt, and at what temperature?", answer: "NaNO₂ and HCl (nitrous acid) at 273 to 278 K" },
        { prompt: "Which boils higher: butan-1-ol or 2-methylpropan-2-ol?", answer: "Butan-1-ol: branching lowers the boiling point" },
      ],
      pyqExampleId: "2ab7461c-bcd7-4b2c-bb2e-e99549274dad",
      traps: [
        {
          title: "Cumene giving benzoquinone or acetic acid",
          body: "The cumene process gives phenol and ACETONE. Benzoquinone comes from oxidising phenol with chromic acid, a separate reaction.",
        },
        {
          title: "Phenol straight from chlorobenzene and NaOH",
          body: "Fused NaOH gives SODIUM PHENOXIDE. Write the second step: acid turns the phenoxide into phenol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcap-ring-activation",
      name: "Resonance in phenol, and bromine and nitric acid on its ring",
      intuition:
        "A lone pair on the OH oxygen leaks into the ring. That puts extra negative charge on the carbons next to and opposite the OH, so an electrophile such as Br⁺ or NO₂⁺ finds those carbons first, and reacts much faster than it would with benzene.",
      definition:
        "- **Resonance structures of phenol:** two are the Kekulé forms of the ring with -OH. In three more, the oxygen forms a double bond to the ring and carries a positive charge, and a negative charge sits on one ortho carbon, the other ortho carbon or the para carbon. Draw the curved arrows from the oxygen lone pair.\n" +
        "- **Result:** OH activates the ring and is **ortho, para directing**.\n" +
        "- **Bromine water:** a white precipitate of 2,4,6-tribromophenol at once; no FeBr₃ is needed, because phenol polarises the bromine molecule by itself.\n" +
        "- **Bromine in CHCl₃ or CS₂ at low temperature:** monobromophenols, mainly 4-bromophenol with some 2-bromophenol.\n" +
        "- **Dilute HNO₃ at 298 K:** o-nitrophenol and p-nitrophenol, separated by steam distillation; the ortho isomer is steam volatile (intramolecular hydrogen bond).\n" +
        "- **Concentrated HNO₃:** 2,4,6-trinitrophenol, **picric acid**, in poor yield; today phenol is first treated with conc. H₂SO₄ (phenol-2,4-disulphonic acid) and then with conc. HNO₃.\n" +
        "- **Oxidation:** chromic acid oxidises phenol to benzoquinone.\n" +
        "- **Acidity:** phenol is a stronger acid than an alcohol, as its phenoxide ion spreads the negative charge over the ring.",
      table: {
        columns: ["Reagent", "Product", "What to write in the answer"],
        rows: [
          { cells: ["Bromine water", "2,4,6-Tribromophenol", "White precipitate, three Br atoms at once"] },
          { cells: ["Br₂ in CS₂, low temperature", "4-Bromophenol (major) and 2-bromophenol", "Only one Br enters"] },
          { cells: ["Dilute HNO₃, 298 K", "2-Nitrophenol and 4-nitrophenol", "Steam distillation separates them"] },
          {
            cells: ["Concentrated HNO₃", "2,4,6-Trinitrophenol (picric acid)", "Three nitro groups, a strong acid"],
            noteAmber: "Board 2025 asked this product as a fill in the blank.",
            pyqExampleId: "c39a2b13-3eaa-456f-9682-52fa08de208a",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Benzene needs FeBr₃ to react with bromine, but phenol does not. Why?",
        steps: [
          "FeBr₃ polarises a Br₂ molecule so that it can attack a ring.",
          "In phenol the oxygen lone pair raises the electron density of the ring, so the ring itself polarises Br₂ and is attacked at once.",
        ],
        answer: "The OH group activates the ring by resonance, so no Lewis acid is needed",
      },
      practiceSet: [
        { prompt: "Name the colour of the precipitate formed when bromine water is added to phenol.", answer: "White (2,4,6-tribromophenol)" },
        { prompt: "What does phenol give when it is oxidised with chromic acid?", answer: "Benzoquinone, a conjugated diketone" },
        { prompt: "Which nitrophenol distils over with steam, and why?", answer: "o-Nitrophenol: its hydrogen bond is inside one molecule" },
        { prompt: "Is phenol a stronger or weaker acid than ethanol?", answer: "Stronger: the phenoxide ion is stabilised by resonance" },
      ],
      pyqExampleId: "8c1b7071-6d25-4501-91ec-827202542311",
      traps: [
        {
          title: "A negative charge drawn on the meta carbon",
          body: "In the charged resonance structures of phenol the negative charge sits only on the ortho and para carbons. A structure with charge on a meta carbon is wrong, and the drawing carries the marks.",
        },
        {
          title: "Concentrated nitric acid giving one nitro group",
          body: "Dilute HNO₃ gives the two mononitrophenols. Concentrated HNO₃ gives three nitro groups: 2,4,6-trinitrophenol, picric acid.",
        },
        {
          title: "Bromine water giving 2-bromophenol",
          body: "In water all three ortho and para positions are brominated at once. Only a low-polarity solvent such as CS₂ in the cold stops at one bromine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcap-salicylic-route",
      name: "Kolbe's reaction, Reimer-Tiemann and aspirin",
      intuition:
        "Both named reactions put a new carbon group beside the OH. Phenoxide plus carbon dioxide gives a COOH group (Kolbe); phenol plus chloroform in alkali gives a CHO group (Reimer-Tiemann). Acetylating the OH of the Kolbe product then gives aspirin.",
      definition:
        "- **Kolbe's reaction:** NaOH turns phenol into sodium phenoxide, which is even more reactive than phenol, so even weak CO₂ attacks it at the ortho position. Acid then gives **salicylic acid**, 2-hydroxybenzoic acid.\n" +
        "- **Reimer-Tiemann reaction:** phenol with chloroform and aqueous NaOH puts a -CHO group at the ortho position, through a substituted benzal chloride hydrolysed by the alkali. Acid gives **salicylaldehyde**, 2-hydroxybenzaldehyde.\n" +
        "- **Old syllabus (Board 2020):** with carbon tetrachloride in place of chloroform, the same reaction gives salicylic acid. The present NCERT book does not teach this form, so give it little time.\n" +
        "- **Acetylation:** an alcohol or phenol with acetic anhydride (a little conc. H₂SO₄) or acetyl chloride (with pyridine to take up HCl) gives an ester. Acetylating the OH of salicylic acid gives **acetylsalicylic acid, aspirin**, which is analgesic, anti-inflammatory and antipyretic.",
      formula: {
        label: "Kolbe's reaction",
        latex:
          "\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{NaOH}} \\text{C}_6\\text{H}_5\\text{ONa} \\xrightarrow[\\text{(ii) H}^+]{\\text{(i) CO}_2} o\\text{-HOC}_6\\text{H}_4\\text{COOH}",
        symbols: [
          { symbol: "\\(o\\text{-}\\)", meaning: "ortho: the COOH group goes on the carbon next to the OH" },
          { symbol: "\\(\\text{H}^+\\)", meaning: "acid added at the end to free the acid from its sodium salt" },
        ],
      },
      authoredExample: {
        prompt: "Write the equations: (a) the Reimer-Tiemann reaction of phenol; (b) the preparation of aspirin from salicylic acid.",
        steps: [
          "(a) Chloroform and alkali put a CHO group at the ortho position: \\(\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow[\\text{(ii) H}^+]{\\text{(i) CHCl}_3,\\ \\text{aq. NaOH}} o\\text{-HOC}_6\\text{H}_4\\text{CHO}\\).",
          "(a) Name the product: salicylaldehyde (2-hydroxybenzaldehyde).",
          "(b) Acetic anhydride acetylates the OH group, not the COOH: \\(o\\text{-HOC}_6\\text{H}_4\\text{COOH} + (\\text{CH}_3\\text{CO})_2\\text{O} \\xrightarrow{\\text{H}^+} o\\text{-CH}_3\\text{COOC}_6\\text{H}_4\\text{COOH} + \\text{CH}_3\\text{COOH}\\).",
          "(b) Name the product: acetylsalicylic acid (aspirin), with acetic acid as the second product.",
        ],
        answer: "(a) Salicylaldehyde; (b) aspirin (acetylsalicylic acid) and acetic acid",
      },
      selfCheckExample: {
        prompt: "What is formed when phenol is treated with acetic anhydride in the presence of a little acid?",
        steps: [
          "Acetic anhydride gives an acetyl group, CH₃CO-, to the O-H oxygen: acetylation.",
          "\\(\\text{C}_6\\text{H}_5\\text{OH} + (\\text{CH}_3\\text{CO})_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{C}_6\\text{H}_5\\text{OCOCH}_3 + \\text{CH}_3\\text{COOH}\\)",
        ],
        answer: "Phenyl acetate (phenyl ethanoate), an ester, with acetic acid",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of salicylaldehyde.", answer: "2-Hydroxybenzaldehyde" },
        { prompt: "Name three properties of aspirin as a medicine.", answer: "Analgesic (relieves pain), anti-inflammatory and antipyretic (lowers fever)" },
        { prompt: "Why is pyridine added when an alcohol is acetylated with acetyl chloride?", answer: "To neutralise the HCl formed, which shifts the equilibrium to the right" },
        { prompt: "In Kolbe's reaction, which reacts with CO₂: phenol or the phenoxide ion?", answer: "The phenoxide ion, which is more reactive" },
      ],
      pyqExampleId: "ee4f4f68-5141-4250-98a7-33926f4a4c37",
      traps: [
        {
          title: "Reimer-Tiemann and Kolbe swapped",
          body: "Chloroform with NaOH gives an ALDEHYDE, salicylaldehyde. CO₂ with sodium phenoxide gives the ACID, salicylic acid. Name the reaction to match its product.",
        },
        {
          title: "Kolbe's reaction started from phenol and CO₂",
          body: "Phenol itself is too weak a nucleophile. Show NaOH turning it into sodium phenoxide first, then CO₂, then acid.",
        },
        {
          title: "The acetyl group put on the COOH of salicylic acid",
          body: "Acetylation works on the OH group. In aspirin the COOH stays free and the OH has become OCOCH₃.",
        },
      ],
    },
  ],
};
