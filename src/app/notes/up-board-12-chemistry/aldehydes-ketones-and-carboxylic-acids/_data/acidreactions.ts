import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AK_ACIDREACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Carboxylic Acids",
  title: "Chemical Reactions of Carboxylic Acids",
  oneLineDefinition:
    "How strong carboxylic acids are as acids, and their reactions: esterification, anhydrides, acyl chlorides and amides, reduction, decarboxylation, Kolbe electrolysis, HVZ halogenation and ring substitution.",
  whyItMatters:
    "33 questions from UP Board papers of 2023 to 2026. Esterification of acetic acid was asked in 2023, 2024 and 2026, and its mechanism in 2024 and 2025. The Hell-Volhard-Zelinsky reaction came in 2025 and twice in 2026, Kolbe electrolysis in 2023 and 2026, benzamide from benzoic acid three times in 2026 and phthalimide from phthalic acid in 2024 and 2026. Acid strength was a one-mark MCQ in 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcak-acidity",
      name: "Acidity of carboxylic acids",
      intuition:
        "An acid is strong when the ion left behind after losing H⁺ is comfortable. The carboxylate ion spreads its negative charge equally over two oxygen atoms, which is why a carboxylic acid beats phenol and ethanol. Anything that pulls electrons away from that ion spreads the charge further and makes the acid stronger.",
      definition:
        "- Carboxylic acids are **weaker than mineral acids** but **stronger than alcohols and most simple phenols**.\n" +
        "- Acid strength is given by **pKa**: the **smaller the pKa, the stronger the acid**.\n" +
        "- **Electron withdrawing groups** (-NO₂, -CN, halogens, -CF₃) stabilise the carboxylate ion and **increase** acidity; **electron donating groups** (-CH₃, -OCH₃) **decrease** it.\n" +
        "- Effect of groups, in increasing acidity: **Ph < I < Br < Cl < F < CN < NO₂ < CF₃**.\n" +
        "- A phenyl or vinyl group joined directly to -COOH **increases** acidity: benzoic acid is stronger than acetic acid.\n" +
        "- **NaHCO₃ test:** carboxylic acids react with sodium hydrogencarbonate and give CO₂ with effervescence; phenols do not.",
      formula: {
        label: "pKa of an acid",
        latex: "\\text{p}K_a = -\\log K_a",
        symbols: [
          { symbol: "\\(K_a\\)", meaning: "acid dissociation constant of the acid" },
          { symbol: "\\(\\text{p}K_a\\)", meaning: "the smaller this number, the stronger the acid" },
        ],
      },
      authoredExample: {
        prompt: "The pKa of acetic acid is 4.76 and that of benzoic acid is 4.19. Find the Ka of each and say which acid is stronger.",
        steps: [
          "\\(K_a = 10^{-\\text{p}K_a}\\).",
          "Acetic acid: \\(K_a = 10^{-4.76} = 1.74 \\times 10^{-5}\\).",
          "Benzoic acid: \\(K_a = 10^{-4.19} = 6.46 \\times 10^{-5}\\).",
          "The larger Ka (smaller pKa) belongs to benzoic acid: the phenyl group joined directly to -COOH increases acidity.",
        ],
        answer: "Ka(acetic) = 1.74 × 10⁻⁵, Ka(benzoic) = 6.46 × 10⁻⁵; benzoic acid is stronger",
      },
      selfCheckExample: {
        prompt: "Arrange in increasing order of acid strength: ClCH₂COOH, CH₃COOH, FCH₂COOH.",
        steps: [
          "A halogen pulls electrons away from the carboxylate ion and strengthens the acid; acetic acid has no such group.",
          "F withdraws electrons more strongly than Cl.",
        ],
        answer: "CH₃COOH < ClCH₂COOH < FCH₂COOH",
      },
      practiceSet: [
        { prompt: "Why does benzoic acid give effervescence with aqueous NaHCO₃ while phenol does not?", answer: "Benzoic acid is a stronger acid than carbonic acid and releases CO₂; phenol is too weak" },
        { prompt: "Which is the stronger acid: 4-nitrobenzoic acid or 4-methoxybenzoic acid?", answer: "4-Nitrobenzoic acid; -NO₂ withdraws electrons, -OCH₃ releases them" },
        { prompt: "Trifluoroacetic acid has pKa 0.23. Is it stronger or weaker than acetic acid?", answer: "Much stronger; its pKa is far smaller" },
      ],
      pyqExampleId: "49dc5258-cbdf-430a-819c-dab80e385f4c",
      traps: [
        {
          title: "Reading pKa the wrong way round",
          body: "A larger pKa means a weaker acid. Ethanol (pKa about 16) is weaker than phenol (10), which is weaker than acetic acid (4.76).",
        },
        {
          title: "Treating phenyl like an alkyl group",
          body: "An alkyl group weakens a carboxylic acid, but a phenyl group joined directly to -COOH strengthens it. Benzoic acid is stronger than acetic acid.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcak-ester",
      name: "Esterification and its mechanism",
      intuition:
        "Esterification joins an acid and an alcohol and throws out water. The acid catalyst first makes the carbonyl carbon hungrier for electrons, the alcohol adds to it, and a water molecule leaves. Every step can run backwards, so the reaction reaches an equilibrium.",
      definition:
        "- Carboxylic acids are **esterified** with alcohols or phenols in the presence of a mineral acid such as **conc. H₂SO₄ or HCl gas** as catalyst.\n" +
        "- It is a **nucleophilic acyl substitution**; every step is reversible.\n" +
        "- **Mechanism, step 1:** protonation of the **carbonyl oxygen** activates the carbonyl carbon.\n" +
        "- **Step 2:** the alcohol adds as a nucleophile to give a **tetrahedral intermediate**.\n" +
        "- **Step 3:** proton transfer turns an -OH into **-OH₂⁺**, a good leaving group.\n" +
        "- **Step 4:** a **water molecule** leaves, giving the protonated ester.\n" +
        "- **Step 5:** the protonated ester **loses H⁺** to give the ester and set the catalyst free.",
      formula: {
        label: "Esterification",
        latex: "\\text{RCOOH} + \\text{R}'\\text{OH} \\overset{\\text{H}^+}{\\rightleftharpoons} \\text{RCOOR}' + \\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "the group of the acid" },
          { symbol: "\\(\\text{R}'\\)", meaning: "the group of the alcohol, which becomes the first word of the ester's name" },
        ],
      },
      authoredExample: {
        prompt: "Write the equation for the reaction of propanoic acid with methanol in the presence of a little conc. H₂SO₄ and name the product.",
        steps: [
          "The acid gives the acyl part, CH₃CH₂CO-, and the alcohol gives the alkoxy part, -OCH₃.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{COOH} + \\text{CH}_3\\text{OH} \\overset{\\text{H}^+}{\\rightleftharpoons} \\text{CH}_3\\text{CH}_2\\text{COOCH}_3 + \\text{H}_2\\text{O}\\)",
          "Name the alcohol part first, then the acid part with -ate.",
        ],
        answer: "Methyl propanoate, CH₃CH₂COOCH₃",
      },
      selfCheckExample: {
        prompt: "Benzoic acid is heated with ethanol and a little conc. H₂SO₄. Write the equation and name the ester.",
        steps: [
          "\\(\\text{C}_6\\text{H}_5\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\overset{\\text{H}^+}{\\rightleftharpoons} \\text{C}_6\\text{H}_5\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}\\)",
        ],
        answer: "Ethyl benzoate",
      },
      practiceSet: [
        { prompt: "An ester C₆H₁₂O₂ is hydrolysed to an acid A and an alcohol B. B is oxidised to A. Name the ester.", answer: "Propyl propanoate (three carbons on each side)" },
        { prompt: "In the esterification mechanism, which atom is protonated first?", answer: "The carbonyl oxygen of the acid" },
        { prompt: "Which group leaves as water in the mechanism?", answer: "The -OH of the acid, after it is protonated to -OH₂⁺" },
      ],
      pyqExampleId: "a0d210c1-3553-4d5e-9be4-52e4f2e33037",
      traps: [
        {
          title: "Missing the equilibrium arrow",
          body: "Esterification is reversible. Write ⇌ with H⁺ over it, not a one-way arrow with no catalyst.",
        },
        {
          title: "Naming the ester back to front",
          body: "CH₃COOC₂H₅ is ethyl ethanoate (ethyl acetate): the alcohol part comes first and the acid part ends in -ate. Calling it ethanoyl ethane or ethyl ethanol loses the mark.",
        },
        {
          title: "Protonating the wrong oxygen",
          body: "The first step protonates the carbonyl oxygen, C=O, not the -OH oxygen. Only later does a proton transfer make the leaving group -OH₂⁺.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcak-acylderiv",
      name: "Anhydrides, acyl chlorides and amides from acids",
      intuition:
        "These three reactions all replace the -OH of the acid. Losing water between two acid molecules gives an anhydride, a chlorinating agent swaps -OH for -Cl, and ammonia first makes a salt which, on heating, loses water to give the amide.",
      definition:
        "- **Anhydride:** acids heated with **conc. H₂SO₄ or P₂O₅** lose water between two molecules.\n" +
        "- **Acyl chloride:** the -OH is replaced by Cl with **PCl₅, PCl₃ or SOCl₂**. **SOCl₂ is preferred** because the other two products (SO₂ and HCl) are gases and escape, so the acyl chloride is easy to purify.\n" +
        "- **Amide:** the acid and ammonia give an **ammonium salt**, which on **heating** at high temperature loses water to give the amide.\n" +
        "- Phthalic acid with ammonia gives **phthalamide**, which on **strong heating** loses ammonia to give **phthalimide**.",
      table: {
        columns: ["Product", "Equation", "Point to remember"],
        rows: [
          {
            cells: ["Ethanoic anhydride", "\\(2\\,\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{P}_2\\text{O}_5\\ \\text{or conc. H}_2\\text{SO}_4,\\ \\Delta} (\\text{CH}_3\\text{CO})_2\\text{O} + \\text{H}_2\\text{O}\\)", "Two acid molecules, one water lost"],
            pyqExampleId: "629fb9a8-d064-48e3-9d5a-99b2a020e2c3",
            noteAmber: "UP Board asked ethanoic anhydride from ethanoic acid in 2023 and 2026.",
          },
          { cells: ["Acyl chloride with PCl₅", "\\(\\text{RCOOH} + \\text{PCl}_5 \\rightarrow \\text{RCOCl} + \\text{POCl}_3 + \\text{HCl}\\)", "POCl₃ is a liquid to separate"] },
          { cells: ["Acyl chloride with PCl₃", "\\(3\\,\\text{RCOOH} + \\text{PCl}_3 \\rightarrow 3\\,\\text{RCOCl} + \\text{H}_3\\text{PO}_3\\)", "Three acid molecules per PCl₃"] },
          {
            cells: ["Acyl chloride with SOCl₂", "\\(\\text{CH}_3\\text{COOH} + \\text{SOCl}_2 \\rightarrow \\text{CH}_3\\text{COCl} + \\text{SO}_2 + \\text{HCl}\\)", "Preferred: both side products are gases"],
            pyqExampleId: "6e81a697-9ed5-4732-a32e-e437f9dd4827",
            noteAmber: "UP Board 2024 asked acetyl chloride from acetic acid; 2024 also gave phthalic acid with SOCl₂, which turns both -COOH groups into -COCl.",
          },
          {
            cells: ["Amide", "\\(\\text{CH}_3\\text{COOH} + \\text{NH}_3 \\rightarrow \\text{CH}_3\\text{COONH}_4 \\xrightarrow{\\Delta} \\text{CH}_3\\text{CONH}_2 + \\text{H}_2\\text{O}\\)", "Salt first, amide only on heating"],
            pyqExampleId: "a0f3a2df-e540-4c00-9f12-497ac8067be6",
            noteAmber: "UP Board 2024 asked acetamide from acetic acid.",
          },
          {
            cells: ["Phthalimide", "Phthalic acid \\(\\xrightarrow{\\text{NH}_3}\\) ammonium phthalate \\(\\xrightarrow{\\Delta,\\ -2\\text{H}_2\\text{O}}\\) phthalamide \\(\\xrightarrow{\\text{strong heat},\\ -\\text{NH}_3}\\) phthalimide", "Two heating steps: the diamide, then the ring"],
            pyqExampleId: "00190dff-d482-4bfa-9418-b53211c9252f",
            noteAmber: "UP Board asked phthalimide from phthalic acid in 2024 and 2026; 2026 also asked the products A and B, ammonium phthalate and phthalamide.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Benzoic acid is warmed with thionyl chloride. Write the equation and say why SOCl₂ is preferred to PCl₅.",
        steps: [
          "\\(\\text{C}_6\\text{H}_5\\text{COOH} + \\text{SOCl}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{COCl} + \\text{SO}_2 + \\text{HCl}\\)",
          "SO₂ and HCl are gases and leave the mixture, so only benzoyl chloride remains to be purified.",
        ],
        answer: "Benzoyl chloride; SOCl₂ is preferred because its side products are gases",
      },
      practiceSet: [
        { prompt: "Name the anhydride formed when propanoic acid is heated with P₂O₅.", answer: "Propanoic anhydride, (CH₃CH₂CO)₂O" },
        { prompt: "Name the three products of acetic acid with PCl₅.", answer: "Acetyl chloride, POCl₃ and HCl" },
        { prompt: "What does phthalamide give on strong heating?", answer: "Phthalimide, with loss of ammonia" },
      ],
      pyqExampleId: "7188b920-1a96-4b33-9f45-97b2905b3235",
      traps: [
        {
          title: "Stopping at the ammonium salt",
          body: "Acid plus ammonia gives the ammonium salt first. The amide forms only on heating, with loss of water: write both steps.",
        },
        {
          title: "Using one SOCl₂ for phthalic acid",
          body: "Phthalic acid has two -COOH groups, so it needs 2 SOCl₂ and gives phthaloyl chloride, C₆H₄(COCl)₂, with 2 SO₂ and 2 HCl.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcak-cooh",
      name: "Reduction, decarboxylation, Kolbe electrolysis, HVZ and ring substitution",
      intuition:
        "Some reactions act on the -COOH group itself: it can be reduced to -CH₂OH or thrown out as CO₂. Others leave it in place and change the rest of the molecule: the carbon next to it picks up a halogen, or the benzene ring is substituted at the meta position.",
      definition:
        "- **Reduction:** **LiAlH₄**, or better **diborane**, reduces acids to primary alcohols. Diborane leaves ester, nitro and halo groups alone. **NaBH₄ does not reduce -COOH.**\n" +
        "- **Decarboxylation:** the sodium salt heated with **soda lime** (NaOH and CaO, 3 : 1) loses CO₂ and gives a hydrocarbon with **one carbon fewer**.\n" +
        "- **Kolbe electrolysis:** electrolysis of an aqueous solution of the sodium or potassium salt gives a hydrocarbon with **twice the carbons of the alkyl group**.\n" +
        "- **Hell-Volhard-Zelinsky (HVZ):** an acid with an **α-hydrogen**, treated with Cl₂ or Br₂ and a **small amount of red phosphorus**, is halogenated at the α-carbon.\n" +
        "- **Ring substitution:** -COOH is **deactivating and meta-directing**. Aromatic acids **do not undergo Friedel-Crafts** reactions, because the AlCl₃ catalyst bonds to the -COOH group.\n" +
        "- **Not in the present NCERT book:** the Hunsdiecker reaction (2023) and formic acid reducing Fehling's solution (2024). Learn the one equation for each.",
      table: {
        columns: ["Reaction", "Equation", "Point to remember"],
        rows: [
          {
            cells: ["Reduction", "\\(\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{(i) LiAlH}_4,\\ \\text{(ii) H}_2\\text{O}} \\text{CH}_3\\text{CH}_2\\text{OH}\\)", "Gives a primary alcohol; NaBH₄ does not work"],
            pyqExampleId: "f1a8469f-5669-43af-8e31-809cd037f76a",
            noteAmber: "UP Board 2023 gave acetic acid with LiAlH₄ and asked for F: ethanol.",
          },
          {
            cells: ["Decarboxylation", "\\(\\text{RCOONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\ \\Delta} \\text{R-H} + \\text{Na}_2\\text{CO}_3\\)", "One carbon fewer; sodium benzoate gives benzene"],
            pyqExampleId: "867f20ae-70b9-41d9-b68c-4d26997bae9b",
            noteAmber: "UP Board 2023 asked a short note on decarboxylation, and 2024 asked benzene from benzoic acid.",
          },
          {
            cells: ["Kolbe electrolysis", "\\(2\\,\\text{CH}_3\\text{COONa} + 2\\,\\text{H}_2\\text{O} \\xrightarrow{\\text{electrolysis}} \\text{CH}_3\\text{CH}_3 + 2\\,\\text{CO}_2 + \\text{H}_2 + 2\\,\\text{NaOH}\\)", "Alkane and CO₂ at the anode, H₂ at the cathode"],
            pyqExampleId: "3c694298-7479-43d1-b8b9-279418ec5cdd",
            noteAmber: "UP Board asked a short note on Kolbe electrolysis in 2023 and 2026.",
          },
          { cells: ["HVZ reaction", "\\(\\text{R-CH}_2\\text{-COOH} \\xrightarrow{\\text{(i) X}_2/\\text{red P},\\ \\text{(ii) H}_2\\text{O}} \\text{R-CHX-COOH}\\)", "Needs an α-hydrogen; X = Cl or Br"] },
          {
            cells: ["Ring substitution", "\\(\\text{C}_6\\text{H}_5\\text{COOH} + \\text{Br}_2 \\xrightarrow{\\text{FeBr}_3} m\\text{-BrC}_6\\text{H}_4\\text{COOH} + \\text{HBr}\\)", "Meta product; conc. HNO₃ and conc. H₂SO₄ give m-nitrobenzoic acid"],
            pyqExampleId: "9c236e3b-6ae4-4417-a273-3588a5620a65",
            noteAmber: "UP Board 2026 asked m-bromobenzoic acid from benzoic acid.",
          },
          {
            cells: ["Hunsdiecker reaction", "\\(\\text{RCOOAg} + \\text{Br}_2 \\xrightarrow{\\text{CCl}_4} \\text{RBr} + \\text{CO}_2 + \\text{AgBr}\\)", "Not in the present NCERT book; one carbon fewer"],
            pyqExampleId: "5573ce93-a190-4bbe-a66c-55f66be48062",
            noteAmber: "UP Board 2023 asked the name of this reaction as an MCQ.",
          },
          {
            cells: ["Formic acid and Fehling's solution", "\\(\\text{HCOOH} + 2\\,\\text{Cu}^{2+} + 4\\,\\text{OH}^- \\rightarrow \\text{CO}_2 + \\text{Cu}_2\\text{O} + 3\\,\\text{H}_2\\text{O}\\)", "Not in the present NCERT book; HCOOH has an H-C=O group, so it reduces like an aldehyde"],
            pyqExampleId: "e58cdf3c-0bc6-48ff-ba5a-c4cab41ffc63",
            noteAmber: "UP Board 2024 asked what happens when formic acid is heated with Fehling's solution.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Propanoic acid is treated with Br₂ and a little red phosphorus, then water. Write the equation and name the product.",
        steps: [
          "Propanoic acid, CH₃CH₂COOH, has two α-hydrogens on the CH₂ next to -COOH.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{COOH} \\xrightarrow{\\text{(i) Br}_2/\\text{red P},\\ \\text{(ii) H}_2\\text{O}} \\text{CH}_3\\text{CHBrCOOH}\\)",
        ],
        answer: "2-Bromopropanoic acid, CH₃CHBrCOOH",
      },
      practiceSet: [
        { prompt: "Sodium butanoate is heated with soda lime. Name the hydrocarbon.", answer: "Propane" },
        { prompt: "Which hydrocarbon forms at the anode when aqueous sodium propanoate is electrolysed?", answer: "Butane, CH₃CH₂CH₂CH₃" },
        { prompt: "Why does 2,2-dimethylpropanoic acid not undergo the HVZ reaction?", answer: "It has no α-hydrogen" },
      ],
      pyqExampleId: "ffae341a-a301-4b1f-8222-dc370d0a6fa8",
      traps: [
        {
          title: "Reducing -COOH with NaBH₄",
          body: "NaBH₄ reduces aldehydes and ketones but not the carboxyl group. Use LiAlH₄ followed by water, or diborane.",
        },
        {
          title: "Counting carbons in decarboxylation and Kolbe",
          body: "Soda lime removes one carbon (sodium ethanoate gives methane). Kolbe electrolysis joins two alkyl groups (sodium ethanoate gives ethane).",
        },
        {
          title: "Leaving out red phosphorus in HVZ",
          body: "The HVZ equation needs X₂ with a small amount of red phosphorus over the arrow, then water. Halogenation goes to the α-carbon, not the end carbon.",
        },
        {
          title: "Friedel-Crafts on benzoic acid",
          body: "Benzoic acid does not undergo Friedel-Crafts alkylation or acylation: AlCl₃ bonds to the -COOH group, which is deactivating anyway.",
        },
      ],
    },
  ],
};
