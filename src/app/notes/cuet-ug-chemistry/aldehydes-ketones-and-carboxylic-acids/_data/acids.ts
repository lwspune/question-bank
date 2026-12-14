import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AK_ACIDS_NOTE: SubtopicNote = {
  subtopicName: "Carboxylic Acids: Preparation, Acidity and Reactions",
  title: "Carboxylic Acids: Preparation, Acidity and Reactions",
  oneLineDefinition:
    "The routes that build a COOH group, how neighbouring groups make a carboxylic acid stronger or weaker, and the named reactions and uses CUET asks about.",
  whyItMatters:
    "This page has 11 of the chapter's 25 questions, the most of any page in the chapter, with two to four every year. Three are multi-step conversions, three rank acid strength, and five are on reactions and uses: HVZ twice, decarboxylation, sodium benzoate, and an acid that reduces Tollens' reagent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcak-acid-preparation",
      name: "Making carboxylic acids",
      intuition:
        "A COOH group is made either by oxidising a carbon that is already there (a CH₂OH, a CHO, or a side chain on a benzene ring) or by adding a new carbon: CO₂ into a Grignard reagent, or CN that is then hydrolysed. Adding a carbon is how you turn a halide into an acid with one more carbon.",
      definition:
        "- **Oxidation of primary alcohols and aldehydes**: alkaline KMnO₄, or acidified K₂Cr₂O₇ or CrO₃.\n" +
        "- **Oxidation of alkylbenzenes**: hot alkaline KMnO₄ (then acid) or chromic acid turns ANY alkyl side chain with a benzylic H into a single –COOH. Toluene and ethylbenzene both give benzoic acid.\n" +
        "- **Hydrolysis of nitriles and amides**: R-CN with H₃O⁺ (or OH⁻, then acid) gives R-COOH.\n" +
        "- **Grignard reagent + CO₂**: RMgX adds to dry ice; acid then gives R-COOH. The acid has one carbon more than the halide.\n" +
        "- **Hydrolysis of esters**: with acid, or with alkali (saponification) and then acid.\n" +
        "- The –COOH group deactivates the ring and directs incoming electrophiles to META; benzoic acid does not undergo Friedel-Crafts reactions.\n" +
        "- **Esterification**: an acid with an alcohol and a little concentrated H₂SO₄ gives an ester.",
      table: {
        columns: ["Starting material", "Reagents", "Product"],
        rows: [
          { cells: ["Ethylbenzene", "Alkaline KMnO₄, then H₃O⁺", "Benzoic acid"] },
          { cells: ["CH₃CH₂Br", "KCN, then H₃O⁺", "CH₃CH₂COOH"] },
          { cells: ["CH₃CH₂Br", "Mg in dry ether, CO₂, then H₃O⁺", "CH₃CH₂COOH"] },
          { cells: ["Benzoic acid", "Conc. HNO₃ + H₂SO₄", "3-Nitrobenzoic acid"] },
          { cells: ["Benzoic acid", "C₂H₅OH, conc. H₂SO₄", "Ethyl benzoate"] },
        ],
      },
      selfCheckExample: {
        prompt: "How would you turn ethylbenzene into 3-nitrobenzoic acid?",
        steps: [
          "Oxidise the side chain first: alkaline KMnO₄ then acid gives benzoic acid.",
          "Now nitrate: the COOH group sends the nitro group to the meta position.",
        ],
        answer: "Alkaline KMnO₄ then H₃O⁺, then concentrated HNO₃ with H₂SO₄",
      },
      practiceSet: [
        { prompt: "How many carbons does the acid from CH₃MgBr and CO₂ have?", answer: "Two (ethanoic acid)" },
        { prompt: "Does KCN replace the bromine of bromobenzene?", answer: "No, aryl halides resist nucleophilic substitution" },
        { prompt: "Which position does the COOH group direct nitration to?", answer: "Meta" },
      ],
      pyqExampleId: "f1ba5a2f-2705-4f41-8c0b-a7b83da73abd",
      traps: [
        {
          title: "Oxidation keeps only one carbon of the side chain",
          body: "Hot KMnO₄ cuts any alkyl side chain down to a single COOH on the ring. Propylbenzene gives benzoic acid, not phenylpropanoic acid.",
        },
        {
          title: "Order matters in a multi-step route",
          body: "Nitrate toluene first and you get ortho and para products, because methyl directs ortho and para. Oxidise first if you want the meta product.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcak-acidity",
      name: "Strength of carboxylic acids",
      intuition:
        "A carboxylic acid is strong when its carboxylate ion is stable, and the ion is stable when its negative charge is spread out. Groups that pull electrons (halogens, nitro, cyano, phenyl) spread it and strengthen the acid; groups that push electrons (alkyl, and groups that release electrons by resonance) concentrate it and weaken the acid.",
      definition:
        "- **Electron-withdrawing groups increase acidity**, roughly in the order –NO₂ > –CN > –F > –Cl > –Br > –I.\n" +
        "- **More** of them increases acidity further: Cl₃CCOOH > Cl₂CHCOOH > ClCH₂COOH.\n" +
        "- **Closer** is stronger: the effect fades with each carbon between the group and the COOH.\n" +
        "- **Electron-releasing groups decrease acidity**: CH₃COOH is weaker than HCOOH.\n" +
        "- A phenyl or vinyl group directly on the COOH withdraws electrons: benzoic acid is stronger than ethanoic acid.\n" +
        "- On a benzoic acid ring, withdrawing substituents strengthen it and releasing ones weaken it; carboxylic acids are stronger than phenols and alcohols.",
      table: {
        columns: ["Acid", "pKa"],
        rows: [
          { cells: ["CF₃COOH", "0.23"] },
          { cells: ["Cl₂CHCOOH", "1.26"] },
          { cells: ["ClCH₂COOH", "2.86"] },
          { cells: ["HCOOH", "3.75"] },
          { cells: ["C₆H₅COOH", "4.19"] },
          { cells: ["CH₃COOH", "4.76"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange benzoic acid, 4-methylbenzoic acid and 3-nitrobenzoic acid in increasing order of acidity.",
        steps: [
          "A methyl group releases electrons: it weakens the acid.",
          "A nitro group withdraws electrons: it strengthens the acid.",
        ],
        answer: "4-Methylbenzoic acid < benzoic acid < 3-nitrobenzoic acid",
      },
      practiceSet: [
        { prompt: "Which is stronger: 2-chlorobutanoic acid or 4-chlorobutanoic acid?", answer: "2-Chlorobutanoic acid" },
        { prompt: "Which is stronger: ethanoic acid or methanoic acid?", answer: "Methanoic acid" },
        { prompt: "Which is stronger: benzoic acid or ethanoic acid?", answer: "Benzoic acid" },
      ],
      pyqExampleId: "b3e0fbf2-3421-4f37-bbed-960ada378804",
      traps: [
        {
          title: "A lower pKa means a STRONGER acid",
          body: "pKa is the negative log of Ka. When an order is given in pKa values, the smallest number is the strongest acid.",
        },
        {
          title: "Benzoic acid beats ethanoic acid",
          body: "A phenyl group on the COOH carbon withdraws electrons, so benzoic acid (4.19) is stronger than ethanoic acid (4.76), though weaker than methanoic acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcak-acid-reactions",
      name: "Reactions and uses of carboxylic acids",
      intuition:
        "A carboxylic acid can react at three places: the O-H (as an acid, giving salts), the C-OH (swapping OH for Cl, OR or NH₂), and the alpha carbon or the whole COOH group (halogenation at the alpha carbon, or losing CO₂). Each named reaction belongs to one of those places.",
      definition:
        "- **As acids**: they give salts with metals, NaOH and even NaHCO₃ (with CO₂ fizzing); phenols do not react with NaHCO₃.\n" +
        "- **Replacing OH**: PCl₅, PCl₃ or SOCl₂ gives an acyl chloride; an alcohol with H₂SO₄ an ester; NH₃ then heat an amide.\n" +
        "- **Reduction**: LiAlH₄, or diborane, gives a primary alcohol.\n" +
        "- **Hell-Volhard-Zelinsky (HVZ)**: an acid with an α-hydrogen, treated with Cl₂ or Br₂ and red phosphorus, gives the α-halo acid.\n" +
        "- **Decarboxylation**: the sodium salt heated with soda-lime (NaOH and CaO) loses CO₂, giving a hydrocarbon with one carbon fewer. **Kolbe electrolysis** of the salt gives an alkane with twice the alkyl group.\n" +
        "- **Methanoic acid**, HCOOH, is the odd one: its carbonyl carbon carries a hydrogen, as an aldehyde's does.",
      table: {
        columns: ["Compound", "Use"],
        rows: [
          { cells: ["Methanoic acid", "Rubber, textile, dyeing and tanning"] },
          { cells: ["Ethanoic acid", "Vinegar, solvent"] },
          { cells: ["Hexanedioic acid", "Making nylon 6,6"] },
          { cells: ["Sodium benzoate", "Food preservative"] },
          { cells: ["Esters of benzoic acid", "Perfumery"] },
          { cells: ["Higher fatty acids (sodium salts)", "Soaps"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does sodium propanoate give when heated with soda-lime?",
        steps: ["Decarboxylation removes the COONa carbon as Na₂CO₃ and puts H in its place."],
        answer: "Ethane",
      },
      practiceSet: [
        { prompt: "Which reagents carry out the HVZ reaction?", answer: "Cl₂ or Br₂ with red phosphorus" },
        { prompt: "Does 2,2-dimethylpropanoic acid undergo HVZ?", answer: "No, it has no α-hydrogen" },
        { prompt: "What does LiAlH₄ reduce ethanoic acid to?", answer: "Ethanol" },
      ],
      pyqExampleId: "9aba32a1-c8a9-4621-890e-ef392eae7f1f",
      traps: [
        {
          title: "HVZ needs an α-hydrogen",
          body: "The halogen goes onto the α-carbon, so an acid whose α-carbon carries no hydrogen does not react.",
        },
        {
          title: "Soda-lime removes a carbon",
          body: "Decarboxylation gives a hydrocarbon with ONE CARBON FEWER than the acid. Kolbe electrolysis is the one that joins two alkyl groups.",
        },
      ],
    },
  ],
};
