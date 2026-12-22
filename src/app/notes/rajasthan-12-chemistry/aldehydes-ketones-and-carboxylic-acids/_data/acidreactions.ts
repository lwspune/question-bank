import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AK_ACIDREACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Carboxylic Acids",
  title: "Reactions of Carboxylic Acids: Acid Strength, HVZ, Reduction and Decarboxylation",
  oneLineDefinition:
    "Carboxylic acids are stronger than phenols because the carboxylate ion has two equal resonance forms; electron-withdrawing groups make them stronger still; red phosphorus with Cl₂ or Br₂ halogenates the α-carbon (HVZ), LiAlH₄ reduces the acid to an alcohol and soda lime removes CO₂.",
  whyItMatters:
    "5 questions: two from 2020, two from 2025 and one from 2026. Acid strength was asked in every one of those years: haloacids to arrange in 2020 (with the reason carboxylic acids beat phenol), the strongest of four acids as a 2025 MCQ and the weakest of four as a 2026 MCQ. The 2025 OR asked the Hell-Volhard-Zelinsky reaction with an example, after the acid used as vinegar and the IUPAC name of adipic acid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcak-acid-vs-phenol",
      name: "Why carboxylic acids are stronger than phenols",
      intuition:
        "An acid is strong when the ion left behind after losing H⁺ is stable. In a carboxylate ion the negative charge is shared equally by two oxygen atoms. In a phenoxide ion it is pushed partly onto ring carbons, which hold it poorly.",
      definition:
        "- **Carboxylate ion:** two **equivalent** resonance structures, with the negative charge on the **more electronegative oxygen** atoms.\n" +
        "- **Phenoxide ion:** resonance structures that are **not equivalent**, some with the charge on **less electronegative carbon** atoms of the ring, so it is less stable.\n" +
        "- So a carboxylic acid gives up its proton more easily than a phenol.\n" +
        "- **pKₐ** = −log Kₐ: the **smaller** the pKₐ, the **stronger** the acid. Ethanol is about 16, phenol 10, acetic acid 4.76, benzoic acid 4.19.\n" +
        "- Carboxylic acids are still **weaker than mineral acids** such as HCl.",
      table: {
        columns: ["Compound", "Anion formed", "Charge sits on", "Acid strength"],
        rows: [
          { cells: ["Ethanol", "Ethoxide", "One oxygen, no resonance", "Weakest (pKₐ about 16)"] },
          { cells: ["Phenol", "Phenoxide", "Oxygen and ring carbons, unequal forms", "Weak (pKₐ 10)"] },
          { cells: ["Acetic acid", "Acetate", "Two oxygens, equal forms", "Stronger (pKₐ 4.76)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange ethanol, benzoic acid and phenol in increasing order of acid strength and give the reason for the strongest one.",
        steps: [
          "Ethanol's ethoxide ion has no resonance at all, so it is the weakest acid.",
          "Phenoxide is stabilised by resonance, but some forms put the charge on ring carbons.",
          "The benzoate ion shares its charge equally over two oxygen atoms, so it is the most stable.",
        ],
        answer: "Ethanol < phenol < benzoic acid",
      },
      practiceSet: [
        { prompt: "Which is the stronger acid, acetic acid or hydrochloric acid?", answer: "Hydrochloric acid: carboxylic acids are weaker than mineral acids" },
        { prompt: "How many equivalent resonance structures does the carboxylate ion have?", answer: "Two" },
        { prompt: "Phenol has pKₐ 10 and benzoic acid 4.19. Which is the stronger acid?", answer: "Benzoic acid, because its pKₐ is smaller" },
      ],
      pyqExampleId: "162c58f9-2715-45ca-b6c4-c1affdf8f8ea",
      traps: [
        {
          title: "Saying phenoxide has no resonance",
          body: "Phenoxide IS stabilised by resonance. The point is that its forms are not equal and some put the charge on carbon, while the carboxylate's two forms are equal and both use oxygen.",
        },
        {
          title: "Reading a bigger pKₐ as a stronger acid",
          body: "pKₐ falls as acid strength rises. The acid with the SMALLER pKₐ is the stronger one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcak-substituent-strength",
      name: "Effect of substituents on acid strength",
      intuition:
        "A group that pulls electrons spreads the negative charge of R-COO⁻ and steadies it, so the acid lets go of H⁺ more readily. A group that pushes electrons does the opposite. The effect is strongest when the group is on the carbon next to COOH and falls off with distance.",
      definition:
        "- **Electron-withdrawing groups** (halogens, NO₂, CN, CF₃) **increase** acidity; **electron-donating groups** such as alkyl groups **decrease** it.\n" +
        "- **Which halogen:** the effect follows electronegativity, **F > Cl > Br > I**, so FCH₂COOH > ClCH₂COOH > BrCH₂COOH.\n" +
        "- **How many:** each extra halogen adds its pull, so CCl₃COOH > CHCl₂COOH > ClCH₂COOH.\n" +
        "- **How far:** a halogen farther from COOH helps less: ClCH₂COOH is stronger than ClCH₂CH₂COOH.\n" +
        "- **HCOOH > CH₃COOH > CH₃CH₂COOH:** each added alkyl group pushes electrons in and weakens the acid. A phenyl group joined directly to COOH makes benzoic acid stronger than acetic acid.\n" +
        "- The group order is Ph < I < Br < Cl < F < CN < NO₂ < CF₃.",
      table: {
        columns: ["Acid", "Group near COOH", "Where it stands"],
        rows: [
          { cells: ["CF₃COOH", "Three F atoms", "Strongest carboxylic acid"] },
          { cells: ["CCl₃COOH", "Three Cl atoms", "Stronger than CHCl₂COOH"] },
          {
            cells: ["FCH₂COOH", "One F atom", "Strongest of the monohaloacetic acids"],
            pyqExampleId: "6c503bcb-c007-4ab3-bb2f-dd60e523710f",
            noteAmber: "Board 2025 asked the strongest of FCH₂COOH, ClCH₂COOH, BrCH₂COOH and CH₃COOH as an MCQ.",
          },
          {
            cells: ["BrCH₂COOH", "One Br atom", "Weaker than ClCH₂COOH, stronger than HCOOH"],
            pyqExampleId: "bace4041-8fe8-4445-bee2-8923384f8ed6",
            noteAmber: "Board 2020 asked the three monohaloacetic acids in increasing order of acidity.",
          },
          { cells: ["HCOOH", "Only H", "Stronger than acetic acid"] },
          { cells: ["CH₃COOH", "CH₃, which pushes electrons", "Weaker than HCOOH and all the haloacids above"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange propanoic acid, cyanoacetic acid (NC-CH₂COOH) and methanoic acid in increasing order of acid strength.",
        steps: [
          "Propanoic acid has an ethyl group, which pushes electrons in: weakest.",
          "Methanoic acid has no alkyl group at all.",
          "The CN group pulls electrons strongly and stabilises the anion: strongest.",
        ],
        answer: "CH₃CH₂COOH < HCOOH < NC-CH₂COOH",
      },
      practiceSet: [
        { prompt: "Which is the stronger acid, ClCH₂COOH or ClCH₂CH₂COOH?", answer: "ClCH₂COOH: its Cl is nearer the COOH group" },
        { prompt: "Which is the strongest of CF₃COOH, CCl₃COOH and CHCl₂COOH?", answer: "CF₃COOH" },
        { prompt: "Which is the stronger acid, benzoic acid or phenylacetic acid?", answer: "Benzoic acid: its phenyl group is joined directly to COOH" },
      ],
      pyqExampleId: "6d802e5f-7a4e-4b98-aa24-f94d199d68bf",
      traps: [
        {
          title: "Thinking a bigger halogen pulls harder",
          body: "Fluorine is the smallest halogen but the most electronegative, so the fluoro acid is the strongest and the bromo acid the weakest of the three.",
        },
        {
          title: "Putting methanoic acid below acetic acid",
          body: "Acetic acid has a CH₃ that pushes electrons in and weakens it. Methanoic acid has no alkyl group, so it is the STRONGER of the two.",
        },
        {
          title: "Writing 'decreasing' when 'increasing' is asked",
          body: "Read the order the question wants. 'Increasing order of acidity' starts with the WEAKEST acid on the left.",
        },
        {
          title: "No reason with the order",
          body: "An arrangement worth more than a mark needs one line of reason: name the -I effect of the halogen or the +I effect of the alkyl group.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcak-hvz-and-more",
      name: "HVZ reaction, reduction, decarboxylation and uses",
      intuition:
        "Some reactions change the COOH group itself (reduction, loss of CO₂); others leave it alone and change the carbon next to it. The HVZ reaction is the second kind: an α-hydrogen is swapped for a halogen.",
      definition:
        "- **Hell-Volhard-Zelinsky (HVZ) reaction:** an acid with an **α-hydrogen**, treated with **Cl₂ or Br₂** and a **small amount of red phosphorus**, then water, gives an **α-halo acid**: \\(\\text{R-CH}_2\\text{-COOH} \\xrightarrow[\\text{(ii) H}_2\\text{O}]{\\text{(i) X}_2/\\text{red P}} \\text{R-CHX-COOH}\\).\n" +
        "- **Reduction:** **LiAlH₄** (or better, diborane) reduces an acid to a **primary alcohol**. NaBH₄ does not reduce COOH.\n" +
        "- **Decarboxylation:** the **sodium salt** heated with **soda lime** (NaOH and CaO, 3 : 1) loses CO₂ and gives an alkane with **one carbon less**.\n" +
        "- **Kolbe electrolysis:** electrolysis of the sodium or potassium salt gives an alkane with **twice** the carbons of the alkyl group.\n" +
        "- **Uses:** ethanoic acid is a solvent and is **vinegar** in the food industry; hexanedioic (adipic) acid makes **nylon-6,6**; sodium benzoate preserves food; methanoic acid serves the rubber, textile, leather and electroplating industries.",
      table: {
        columns: ["Reaction", "Reagent", "Example and product"],
        rows: [
          { cells: ["HVZ reaction", "Cl₂ or Br₂ with red P, then H₂O", "Butanoic acid gives 2-chlorobutanoic acid"] },
          { cells: ["Reduction", "LiAlH₄, then H₃O⁺", "Benzoic acid gives benzyl alcohol (phenylmethanol)"] },
          { cells: ["Decarboxylation", "Sodium salt with soda lime, heat", "Sodium 2-methylpropanoate gives propane"] },
          { cells: ["Kolbe electrolysis", "Electrolysis of the sodium salt", "Sodium propanoate gives butane"] },
          { cells: ["Use as vinegar", "Ethanoic acid in water", "Food industry"] },
        ],
      },
      selfCheckExample: {
        prompt: "Butanoic acid is treated with bromine and a little red phosphorus, then with water. Write the equation and name the product.",
        steps: [
          "Butanoic acid, CH₃CH₂CH₂COOH, has α-hydrogens on the CH₂ next to COOH.",
          "Only one α-hydrogen is replaced by Br in the HVZ reaction.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH} \\xrightarrow[\\text{(ii) H}_2\\text{O}]{\\text{(i) Br}_2/\\text{red P}} \\text{CH}_3\\text{CH}_2\\text{CHBrCOOH}\\)",
        ],
        answer: "2-Bromobutanoic acid, CH₃CH₂CHBrCOOH",
      },
      practiceSet: [
        { prompt: "Which hydrocarbon forms when sodium pentanoate is heated with soda lime?", answer: "Butane, C₄H₁₀, with sodium carbonate" },
        { prompt: "Which reducing agent turns propanoic acid into propan-1-ol: NaBH₄ or LiAlH₄?", answer: "LiAlH₄; NaBH₄ does not reduce the carboxyl group" },
        { prompt: "Which acid is used to make nylon-6,6?", answer: "Hexanedioic acid (adipic acid)" },
      ],
      pyqExampleId: "15bd094e-ffb0-4b20-b756-32990fa58a1e",
      traps: [
        {
          title: "HVZ on the wrong carbon",
          body: "The halogen goes to the α-carbon, the one next to COOH, and the acid must have a hydrogen there. Without an α-hydrogen there is no HVZ reaction.",
        },
        {
          title: "Forgetting the red phosphorus",
          body: "Halogen alone is not enough. Write X₂ with a small amount of red P over the arrow, then water.",
        },
        {
          title: "Decarboxylation keeping all the carbons",
          body: "Soda lime removes the COOH carbon as CO₂, so the alkane has ONE CARBON LESS than the acid. Kolbe electrolysis is the one that doubles the alkyl group.",
        },
      ],
    },
  ],
};
