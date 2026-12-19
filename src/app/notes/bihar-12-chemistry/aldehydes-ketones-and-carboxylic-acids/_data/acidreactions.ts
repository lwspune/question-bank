import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_ACIDREACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Carboxylic Acids",
  title: "Reactions of Carboxylic Acids and Formic Acid",
  oneLineDefinition:
    "Carboxylic acids release CO₂ from NaHCO₃, give acid chlorides with PCl₅, PCl₃ or SOCl₂ and esters with alcohols; formic acid also has an aldehyde-like H, so it reduces Tollens' and Fehling's reagents and breaks to CO with conc. H₂SO₄.",
  whyItMatters:
    "7 questions: two from 2023, three from 2024, one from 2025 and one from 2026. Short answers ask why formic acid behaves as both an aldehyde and an acid (2023) and how methanoic acid differs from ethanoic acid (2025). The MCQs ask what formic acid gives with conc. H₂SO₄, which reagent does not make acetyl chloride, whether acetamide is acidic or basic, how to tell formic acid from formaldehyde, and which compound fizzes with NaHCO₃.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-acid-tests",
      name: "Acidity, NaHCO₃ and acid derivatives",
      intuition:
        "A carboxylic acid is stronger than carbonic acid, so it pushes CO₂ out of a bicarbonate. Phenols and alcohols are weaker than carbonic acid and cannot, which makes NaHCO₃ the test for a COOH group.",
      definition:
        "- **NaHCO₃ test:** \\(\\text{RCOOH} + \\text{NaHCO}_3 \\rightarrow \\text{RCOONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow\\) (brisk effervescence). Alcohols, phenols, alkanes, alkenes do not react.\n" +
        "- **Acid chloride:** the OH is replaced by Cl with PCl₅, PCl₃ or SOCl₂: \\(\\text{CH}_3\\text{COOH} + \\text{SOCl}_2 \\rightarrow \\text{CH}_3\\text{COCl} + \\text{SO}_2 + \\text{HCl}\\). Cl₂ (with red P) instead replaces an α-H (Hell-Volhard-Zelinsky).\n" +
        "- **Esterification:** acid + alcohol with conc. H₂SO₄ gives an ester and water.\n" +
        "- **Acetamide** CH₃CONH₂ is **amphoteric**: a very weak base (salt with HCl) and a very weak acid (salt with HgO).\n" +
        "- Acid strength rises with electron-withdrawing groups: ClCH₂COOH > HCOOH > CH₃COOH.",
      table: {
        columns: ["Reagent", "Acetic acid gives"],
        rows: [
          { cells: ["NaHCO₃", "CH₃COONa + CO₂ (effervescence)"] },
          { cells: ["PCl₅, PCl₃ or SOCl₂", "Acetyl chloride, CH₃COCl"] },
          { cells: ["Cl₂ with red P", "Chloroacetic acid, ClCH₂COOH"] },
          { cells: ["C₂H₅OH + conc. H₂SO₄", "Ethyl acetate"] },
          { cells: ["NH₃, then heat", "Acetamide, CH₃CONH₂"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is the stronger acid, acetic acid or chloroacetic acid?", answer: "Chloroacetic acid: Cl withdraws electrons" },
        { prompt: "Which reagent tells phenol from benzoic acid?", answer: "NaHCO₃: only benzoic acid gives CO₂" },
        { prompt: "What are the by-products when SOCl₂ converts an acid to its chloride?", answer: "SO₂ and HCl, both gases" },
      ],
      pyqExampleId: "a61f23dd-d6c9-454f-b4e3-d1c0fba3b25f",
      traps: [
        {
          title: "Cl₂ making acetyl chloride",
          body: "Chlorine attacks the α-hydrogen and gives chloroacetic acid. Only PCl₅, PCl₃ and SOCl₂ replace the OH.",
        },
        {
          title: "Using an aldehyde test to tell formic acid from formaldehyde",
          body: "Both reduce Tollens', Fehling's and Benedict's reagents. Only the ACID fizzes with NaHCO₃.",
        },
        {
          title: "Acetamide as neutral",
          body: "Acetamide is both a very weak acid and a very weak base, so the answer is amphoteric.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcak-formic",
      name: "Formic acid: an acid with an aldehyde group",
      intuition:
        "Draw HCOOH as H-C(=O)-OH. The left half, H on a C=O, is an aldehyde group; the right half is a carboxyl group. So it shows the reactions of both.",
      definition:
        "- **As an acid:** turns blue litmus red; gives CO₂ with NaHCO₃; forms salts with Na and NaOH; forms esters with alcohols.\n" +
        "- **As an aldehyde (reducing agent):** silver mirror with Tollens' reagent; red Cu₂O with Fehling's solution; decolourises acidified KMnO₄ (it is oxidised to CO₂ and water).\n" +
        "- **With conc. H₂SO₄:** loses water to give carbon monoxide: \\(\\text{HCOOH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4} \\text{CO} + \\text{H}_2\\text{O}\\).\n" +
        "- **Methanoic against ethanoic acid:** methanoic acid is the stronger acid (pKₐ 3.75 against 4.76) because CH₃ releases electrons; acetic acid gives none of the reducing tests.",
      table: {
        columns: ["Test", "Methanoic acid (HCOOH)", "Ethanoic acid (CH₃COOH)"],
        rows: [
          { cells: ["NaHCO₃", "CO₂ given off", "CO₂ given off"] },
          { cells: ["Tollens' reagent", "Silver mirror", "No change"] },
          { cells: ["Acidified KMnO₄", "Decolourised", "No change"] },
          { cells: ["Conc. H₂SO₄, heat", "CO + H₂O", "No such breakdown"] },
          { cells: ["pKₐ", "3.75 (stronger)", "4.76 (weaker)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the HCOOH molecule makes it a reducing agent?", answer: "The H attached directly to the C=O carbon" },
        { prompt: "What is formic acid oxidised to by Tollens' reagent?", answer: "Carbon dioxide and water" },
        { prompt: "Which gas does sodium formate give with conc. H₂SO₄ on warming?", answer: "Carbon monoxide" },
      ],
      pyqExampleId: "75e693d6-256d-48b0-8a45-d3d47256cfee",
      traps: [
        {
          title: "CO₂ from formic acid and conc. H₂SO₄",
          body: "Conc. H₂SO₄ only removes water: HCOOH gives CO, not CO₂. CO₂ comes from its reaction with NaHCO₃ or an oxidising agent.",
        },
        {
          title: "Acetic acid as a reducing agent",
          body: "Only formic acid has the aldehyde-like H. Acetic acid gives no silver mirror and does not decolourise KMnO₄.",
        },
        {
          title: "Acetic acid as the stronger acid",
          body: "CH₃ releases electrons and weakens the acid, so formic acid (pKₐ 3.75) is stronger than acetic acid (pKₐ 4.76).",
        },
      ],
    },
  ],
};
