import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_ACIDREACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Carboxylic Acids",
  title: "Reactions of Carboxylic Acids: Acid Strength and Derivatives",
  oneLineDefinition:
    "Electron-withdrawing groups make a carboxylic acid stronger and electron-donating groups weaker; the OH of COOH is replaced to make anhydrides, esters, acid chlorides and amides, and LiAlH₄ reduces the acid to a primary alcohol.",
  whyItMatters:
    "3 questions: two from 2023 and one from 2024. A 2023 MCQ asks which of four acids, from trifluoroacetic to acetic acid, is the most acidic, and the 2023 written answer (Q19) asks five products of acetic acid with equations: the anhydride, ethyl acetate, acetyl chloride, acetamide and ethanol. The 2024 blank asks the reagent that turns benzoic acid into benzamide.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcak-acid-strength",
      name: "What makes a carboxylic acid stronger",
      intuition:
        "An acid is strong when the ion left after it loses H⁺ is stable. Groups that pull electrons spread the negative charge of RCOO⁻ and steady it; groups that push electrons pile more charge onto it.",
      definition:
        "- **Electron-withdrawing groups** (F, Cl, Br, NO₂, CN, CF₃) stabilise the carboxylate ion and **increase** acidity; **electron-donating groups** (CH₃, OCH₃) decrease it.\n" +
        "- More withdrawing atoms and a more electronegative atom mean a stronger acid. The group effect rises in the order Ph < I < Br < Cl < F < CN < NO₂ < CF₃.\n" +
        "- **pKₐ:** the smaller the pKₐ, the stronger the acid. Trifluoroacetic acid, the strongest carboxylic acid, has pKₐ 0.23; benzoic acid 4.19; acetic acid 4.76.\n" +
        "- Carboxylic acids are weaker than mineral acids but stronger than alcohols (ethanol pKₐ about 16) and simple phenols (about 10).",
      table: {
        columns: ["Acid", "pKₐ", "Reason"],
        rows: [
          { cells: ["Trifluoroacetic acid", "0.23", "Three F atoms pull electrons strongly"] },
          { cells: ["4-Nitrobenzoic acid", "3.41", "NO₂ on the ring withdraws electrons"] },
          { cells: ["Benzoic acid", "4.19", "The ring carbon joined to COOH is sp²"] },
          { cells: ["4-Methoxybenzoic acid", "4.46", "OCH₃ on the ring donates electrons"] },
          { cells: ["Acetic acid", "4.76", "CH₃ pushes electrons towards COO⁻"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is the stronger acid, fluoroacetic acid (FCH₂COOH) or bromoacetic acid (BrCH₂COOH)? Give the reason.",
        steps: [
          "Both carry one halogen on the carbon next to COOH.",
          "Fluorine is more electronegative than bromine, so it pulls electrons harder.",
          "The fluoroacetate ion is the more stable one.",
        ],
        answer: "Fluoroacetic acid is the stronger acid",
      },
      practiceSet: [
        { prompt: "Arrange benzoic acid, 4-nitrobenzoic acid and 4-methoxybenzoic acid in increasing order of acid strength.", answer: "4-Methoxybenzoic acid < benzoic acid < 4-nitrobenzoic acid" },
        { prompt: "Which is the stronger acid, methanoic acid or ethanoic acid?", answer: "Methanoic acid: ethanoic acid's CH₃ pushes electrons and weakens it" },
        { prompt: "Which has the larger pKₐ, acetic acid or chloroacetic acid?", answer: "Acetic acid, because it is the weaker acid" },
      ],
      pyqExampleId: "34ee724b-d634-4393-8a9f-e6dd2ee22201",
      traps: [
        {
          title: "Thinking more halogens weaken the acid",
          body: "Each extra halogen pulls more electron density away from COO⁻, so the acid gets STRONGER with every one added.",
        },
        {
          title: "Picking the biggest halogen",
          body: "Fluorine is the smallest halogen but the most electronegative, so a fluoro acid is stronger than the chloro, bromo or iodo acid.",
        },
        {
          title: "Reading a larger pKₐ as a stronger acid",
          body: "pKₐ falls as acid strength rises. The acid with the SMALLER pKₐ is the stronger one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcak-replace-oh",
      name: "Replacing the OH: anhydride, ester, acid chloride, amide, and reduction",
      intuition:
        "The OH of COOH can be swapped for another group: OCOR makes an anhydride, OR′ an ester, Cl an acid chloride, NH₂ an amide. The C=O stays in every one of them. Only LiAlH₄ attacks the C=O itself, reducing the acid right down to an alcohol.",
      definition:
        "- **Anhydride:** heat the acid with a mineral acid such as H₂SO₄ or with **P₂O₅**; two molecules lose one water: \\(2\\text{RCOOH} \\xrightarrow{\\text{P}_2\\text{O}_5,\\ \\Delta} (\\text{RCO})_2\\text{O} + \\text{H}_2\\text{O}\\).\n" +
        "- **Ester:** alcohol with **conc. H₂SO₄** or HCl gas as catalyst; the reaction is reversible.\n" +
        "- **Acid chloride:** **PCl₅, PCl₃ or SOCl₂**. SOCl₂ is preferred because its other products, SO₂ and HCl, are gases that escape, so the product is easy to purify.\n" +
        "- **Amide:** ammonia gives the **ammonium salt**, which on strong heating loses water to the amide.\n" +
        "- **Reduction:** **LiAlH₄** (or better, diborane) gives a primary alcohol. NaBH₄ does not reduce COOH.\n" +
        "- **Decarboxylation:** the sodium salt heated with **soda lime** (NaOH and CaO, 3 : 1) loses CO₂ and gives a hydrocarbon with one carbon less.",
      table: {
        columns: ["Reagent", "What propanoic acid gives"],
        rows: [
          { cells: ["P₂O₅, heat", "Propanoic anhydride, (CH₃CH₂CO)₂O"] },
          { cells: ["CH₃OH and conc. H₂SO₄", "Methyl propanoate, CH₃CH₂COOCH₃"] },
          { cells: ["SOCl₂", "Propanoyl chloride, CH₃CH₂COCl, with SO₂ and HCl"] },
          {
            cells: ["NH₃, then strong heat", "Ammonium propanoate, then propanamide, CH₃CH₂CONH₂"],
            pyqExampleId: "fed3533c-f9e0-4287-ad84-84ce3ecf147e",
            noteAmber: "Board 2024 asked, as a blank, the reagent that turns benzoic acid into benzamide: NH₃.",
          },
          { cells: ["LiAlH₄, then H₃O⁺", "Propan-1-ol, CH₃CH₂CH₂OH"] },
          { cells: ["Sodium salt with soda lime, heat", "Ethane, C₂H₆"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the equation for the esterification of benzoic acid with methanol and name the ester.",
        steps: [
          "Acid and alcohol give an ester and water, with conc. H₂SO₄ as catalyst; the reaction is reversible.",
          "\\(\\text{C}_6\\text{H}_5\\text{COOH} + \\text{CH}_3\\text{OH} \\xrightleftharpoons{\\text{conc. H}_2\\text{SO}_4} \\text{C}_6\\text{H}_5\\text{COOCH}_3 + \\text{H}_2\\text{O}\\)",
        ],
        answer: "Methyl benzoate, C₆H₅COOCH₃",
      },
      practiceSet: [
        { prompt: "Why is SOCl₂ preferred to PCl₅ for making an acid chloride?", answer: "Its other products, SO₂ and HCl, are gases that escape, so the acid chloride is easy to purify" },
        { prompt: "Which reduces a carboxylic acid to a primary alcohol, NaBH₄ or LiAlH₄?", answer: "LiAlH₄; NaBH₄ does not reduce the carboxyl group" },
        { prompt: "What does sodium butanoate give when heated with soda lime?", answer: "Propane, C₃H₈, with sodium carbonate" },
      ],
      pyqExampleId: "a3ffc43b-2d39-4c22-9b43-e73d7d804511",
      traps: [
        {
          title: "Writing the amide in one step",
          body: "Ammonia first gives the ammonium salt. The amide forms only when that salt is heated strongly, so show both steps.",
        },
        {
          title: "Using NaBH₄ on an acid",
          body: "NaBH₄ reduces aldehydes and ketones but NOT the carboxyl group. Name LiAlH₄ (or diborane) to make the alcohol.",
        },
        {
          title: "Forgetting the water in the anhydride equation",
          body: "TWO acid molecules join and lose ONE water. Write the 2 in front of the acid and H₂O on the right.",
        },
        {
          title: "Friedel-Crafts on benzoic acid",
          body: "Aromatic carboxylic acids do not undergo Friedel-Crafts reactions: COOH deactivates the ring and the AlCl₃ catalyst gets bonded to it.",
        },
      ],
    },
  ],
};
