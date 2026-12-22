import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AK_ACIDREACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Carboxylic Acids",
  title: "Reactions of Carboxylic Acids: Acid Strength, Soda Lime and HVZ",
  oneLineDefinition:
    "An acid is stronger (smaller pKa) when its carboxylate ion is more stable, so electron-withdrawing groups strengthen it; sodium salts lose CO₂ with soda lime, the α-hydrogen is replaced by halogen in the Hell-Volhard-Zelinsky reaction, and the ring of benzoic acid is substituted at the meta position.",
  whyItMatters:
    "3 questions: a 2024 MCQ on the mixture that removes CO₂, a 2026 Exam 1 long answer (the Hell-Volhard-Zelinsky reaction, toluene to benzaldehyde by the Etard reaction, and the gas used to make acetals), and a 2026 Exam 2 identify-the-compound puzzle that starts from benzoic ethanoic anhydride and ends by asking which acid has the higher pKa.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacak-acid-strength",
      name: "Acid strength, pKa and the benzene ring of benzoic acid",
      intuition:
        "An acid gives up H⁺ readily when the ion left behind, the carboxylate, can hold its negative charge comfortably. A group that pulls electrons away spreads that charge and steadies the ion; a group that pushes electrons in crowds the charge and weakens the acid.",
      definition:
        "- **pKa:** the smaller the pKa, the **stronger** the acid. Trifluoroacetic acid 0.23, benzoic acid 4.19, acetic acid 4.76.\n" +
        "- **Electron-withdrawing groups** (halogen, NO₂, CN, phenyl) stabilise the carboxylate and **strengthen** the acid; **electron-donating** groups (alkyl) weaken it.\n" +
        "- More halogens, a more electronegative halogen, and a halogen nearer the COOH all make the acid stronger: FCH₂COOH > ClCH₂COOH > BrCH₂COOH > HCOOH > ClCH₂CH₂COOH.\n" +
        "- **Benzoic acid is stronger than acetic acid** because its COOH sits on an sp² ring carbon, which is more electronegative. An electron-withdrawing group on the ring raises the acidity further.\n" +
        "- **Ring reactions:** COOH is a **deactivating, meta-directing** group, so nitration gives m-nitrobenzoic acid. Benzoic acid gives **no Friedel-Crafts reaction**: the ring is deactivated and AlCl₃ gets bonded to the carboxyl group.\n" +
        "- **Anhydride hydrolysis:** water splits an anhydride into its acids; a mixed anhydride gives two different acids.",
      table: {
        columns: ["Acid", "pKa", "Why it sits there"],
        rows: [
          { cells: ["Trifluoroacetic acid, CF₃COOH", "0.23", "Three fluorines pull electrons strongly"] },
          { cells: ["Benzoic acid, C₆H₅COOH", "4.19", "COOH on an sp² ring carbon"] },
          { cells: ["Acetic acid, CH₃COOH", "4.76", "The CH₃ group pushes electrons towards the carboxylate"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is the stronger acid, 4-nitrobenzoic acid or benzoic acid? Give the reason.",
        steps: [
          "NO₂ is an electron-withdrawing group.",
          "On the ring it pulls electron density away from the carboxylate ion and stabilises it.",
          "A more stable carboxylate means a stronger acid (smaller pKa).",
        ],
        answer: "4-Nitrobenzoic acid, because the electron-withdrawing NO₂ group stabilises its carboxylate ion",
      },
      practiceSet: [
        { prompt: "Arrange CH₃COOH, ClCH₂COOH and Cl₂CHCOOH in increasing order of acid strength.", answer: "CH₃COOH < ClCH₂COOH < Cl₂CHCOOH" },
        { prompt: "Which has the lower pKa, FCH₂COOH or BrCH₂COOH?", answer: "FCH₂COOH: fluorine is more electronegative, so it is the stronger acid" },
        { prompt: "Why does benzoic acid not undergo the Friedel-Crafts reaction?", answer: "COOH deactivates the ring, and the catalyst AlCl₃ gets bonded to the carboxyl group" },
      ],
      pyqExampleId: "5b04285c-9df2-40de-8d48-f21a3bb7ff0d",
      traps: [
        {
          title: "Reading a higher pKa as a stronger acid",
          body: "pKa runs the other way: the HIGHER the pKa, the WEAKER the acid. Say which acid is weaker first, then which has the higher pKa.",
        },
        {
          title: "Nitrating benzoic acid at ortho or para",
          body: "COOH is meta-directing. Nitration of benzoic acid gives 3-nitrobenzoic acid (m-nitrobenzoic acid).",
        },
        {
          title: "Getting one acid from a mixed anhydride",
          body: "An anhydride made from two different acids gives BOTH acids back on hydrolysis. Write the two products and name each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacak-decarb-hvz",
      name: "Soda lime, Kolbe electrolysis, HVZ and acid chlorides",
      intuition:
        "Two reactions work on the hydrocarbon part of the acid. Soda lime pulls the whole COOH off as carbonate, so the chain loses a carbon. In the Hell-Volhard-Zelinsky reaction the chain keeps all its carbons, but a hydrogen on the α-carbon is swapped for a halogen.",
      definition:
        "- **Decarboxylation:** the sodium salt of an acid, heated with **soda lime (NaOH and CaO in the ratio 3 : 1)**, loses CO₂ and gives a hydrocarbon with **one carbon fewer**: \\(\\text{R-COONa} \\xrightarrow{\\text{NaOH + CaO},\\ \\Delta} \\text{R-H} + \\text{Na}_2\\text{CO}_3\\).\n" +
        "- **Kolbe electrolysis:** electrolysing an aqueous solution of an alkali metal salt gives a hydrocarbon with **twice the carbons** of the alkyl group.\n" +
        "- **Hell-Volhard-Zelinsky (HVZ) reaction:** an acid with an **α-hydrogen**, treated with Cl₂ or Br₂ and a small amount of **red phosphorus**, then water, gives an **α-halocarboxylic acid**: \\(\\text{R-CH}_2\\text{-COOH} \\xrightarrow{(i)\\ \\text{X}_2/\\text{red P}\\quad (ii)\\ \\text{H}_2\\text{O}} \\text{R-CH(X)-COOH}\\).\n" +
        "- **OH replaced by Cl:** PCl₅, PCl₃ or SOCl₂ give the acid chloride: \\(3\\text{R-COOH} + \\text{PCl}_3 \\rightarrow 3\\text{R-COCl} + \\text{H}_3\\text{PO}_3\\). SOCl₂ is preferred because its other two products, SO₂ and HCl, are gases that escape.",
      table: {
        columns: ["Reaction", "Reagent", "Example", "Product"],
        rows: [
          {
            cells: ["Decarboxylation", "Soda lime (NaOH + CaO, 3 : 1), heat", "Sodium propanoate", "Ethane"],
            pyqExampleId: "9f83d912-da55-4c7e-a0c7-ee1c71045122",
            noteAmber: "Board 2024 asked the decarboxylating mixture as an MCQ.",
          },
          { cells: ["Kolbe electrolysis", "Electrolysis of the aqueous salt", "Sodium ethanoate", "Ethane"] },
          { cells: ["HVZ reaction", "Br₂ and red phosphorus, then water", "Propanoic acid", "2-Bromopropanoic acid"] },
          { cells: ["Acid chloride", "SOCl₂ (or PCl₅, PCl₃)", "Ethanoic acid", "Ethanoyl chloride"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which hydrocarbon forms when sodium butanoate is heated with soda lime? Write the equation.",
        steps: [
          "Soda lime removes the COO part as sodium carbonate, so the chain loses one carbon.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\ \\Delta} \\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\text{Na}_2\\text{CO}_3\\)",
        ],
        answer: "Propane, CH₃CH₂CH₃",
      },
      practiceSet: [
        { prompt: "Why does 2,2-dimethylpropanoic acid, (CH₃)₃CCOOH, not give the HVZ reaction?", answer: "Its α-carbon carries no hydrogen" },
        { prompt: "Which two gases escape when a carboxylic acid reacts with thionyl chloride?", answer: "Sulphur dioxide and hydrogen chloride" },
        { prompt: "Which hydrocarbon forms on Kolbe electrolysis of sodium propanoate?", answer: "Butane: two ethyl groups join" },
      ],
      pyqExampleId: "4bc2e405-64a1-44f8-a7b8-e2ad3e94f722",
      traps: [
        {
          title: "Adding a carbon in decarboxylation",
          body: "Soda lime REMOVES CO₂, so the hydrocarbon has one carbon fewer than the acid. Kolbe electrolysis is the one that doubles the alkyl group.",
        },
        {
          title: "Halogenating the wrong carbon in HVZ",
          body: "The halogen replaces a hydrogen on the α-carbon, the one next to COOH. The COOH group itself and any carbon farther down stay as they were.",
        },
        {
          title: "Forgetting the red phosphorus",
          body: "Halogen alone is not the HVZ condition. Write X₂ with a small amount of red phosphorus over the arrow, then water.",
        },
        {
          title: "Calling CrO₃ in acetic anhydride the Etard reaction",
          body: "The Etard reaction uses chromyl chloride, CrO₂Cl₂, on toluene. Chromic oxide in acetic anhydride is a different route through benzylidene diacetate.",
        },
      ],
    },
  ],
};
