import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_DIAZOTISATION_NOTE: SubtopicNote = {
  subtopicName: "Method of Preparation of Diazonium Salts",
  title: "Preparing Diazonium Salts: Diazotisation",
  oneLineDefinition:
    "How aniline is turned into benzenediazonium chloride with sodium nitrite and hydrochloric acid at 273 to 278 K, why it must be cold, and why arenediazonium salts outlast alkyl ones.",
  whyItMatters:
    "10 questions: three in 2024, three in 2025 and four in 2026. Six of them are \"write the equation\" or \"how will you convert aniline into benzenediazonium chloride\" parts, and a short note on diazotisation was set in 2024 (twice) and 2025. In 2024 a whole 5-mark question asked for the preparation of a diazonium salt and four of its reactions. One equation, written with its temperature, answers all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-diazotisation",
      name: "Diazotisation of aniline",
      intuition:
        "Nitrous acid turns the -NH₂ of a primary aromatic amine into the -N₂⁺ group. Nitrous acid itself is unstable, so it is made in the flask from sodium nitrite and hydrochloric acid. Everything is kept ice-cold, because the diazonium salt starts to react with the water as soon as the solution warms.",
      definition:
        "- **Diazotisation:** the conversion of a **primary aromatic amine** into a **diazonium salt** with **nitrous acid at 273 to 278 K** (0 to 5 °C).\n" +
        "- Nitrous acid is produced in the mixture: **NaNO₂ + HCl → HNO₂ + NaCl**.\n" +
        "- One mole of aniline uses **one NaNO₂ and two HCl**; the products are benzenediazonium chloride, NaCl and two water molecules.\n" +
        "- Because it is unstable, the diazonium salt is **not stored**: it is used immediately after it is made.\n" +
        "- Diazonium salts have the general formula **R-N₂⁺X⁻**, with R an aryl group and X⁻ such as Cl⁻, Br⁻, HSO₄⁻ or BF₄⁻. They are named by adding \"diazonium\" to the parent hydrocarbon, then the anion: **benzenediazonium chloride**, **benzenediazonium hydrogensulphate**.",
      formula: {
        label: "Diazotisation of aniline",
        latex: "\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{\\text{273-278 K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-\\)", meaning: "benzenediazonium chloride" },
          { symbol: "\\(\\text{273-278 K}\\)", meaning: "the temperature range, 0 to 5 °C" },
        ],
      },
      authoredExample: {
        prompt: "Aniline is diazotised with sodium nitrite and sulphuric acid instead of hydrochloric acid at 273 to 278 K. Write the equation and name the salt.",
        steps: [
          "The acid supplies the anion of the salt, so with H₂SO₄ the anion is HSO₄⁻.",
          "\\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{H}_2\\text{SO}_4 \\xrightarrow{\\text{273-278 K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{HSO}_4^- + \\text{NaHSO}_4 + 2\\text{H}_2\\text{O}\\)",
          "Check the atoms: N 2 = 2, S 2 = 2, O 10 = 10, H 11 = 11.",
        ],
        answer: "C₆H₅N₂⁺HSO₄⁻, benzenediazonium hydrogensulphate",
      },
      selfCheckExample: {
        prompt: "Nitrous acid is never taken from a bottle for diazotisation. How is it supplied? Write the equation.",
        steps: [
          "Nitrous acid is unstable, so it is made in the reaction mixture itself.",
          "\\(\\text{NaNO}_2 + \\text{HCl} \\rightarrow \\text{HNO}_2 + \\text{NaCl}\\)",
        ],
        answer: "From sodium nitrite and hydrochloric acid in the mixture: NaNO₂ + HCl → HNO₂ + NaCl",
      },
      practiceSet: [
        { prompt: "Which class of amine gives a diazonium salt that lasts for a while at 273 to 278 K?", answer: "Primary aromatic amines (arylamines such as aniline)" },
        { prompt: "Name the salt C₆H₅N₂⁺BF₄⁻.", answer: "Benzenediazonium fluoroborate (tetrafluoroborate)" },
        { prompt: "Why is a diazonium salt used as soon as it is made?", answer: "It is unstable and is not stored; on warming it reacts with water" },
      ],
      pyqExampleId: "8ce830a0-26b9-4d61-b588-768652f73951",
      traps: [
        {
          title: "Leaving the temperature off the arrow",
          body: "Write 273 to 278 K (or 0 to 5 °C) over the arrow. Without it, the same reagents on warm aniline solution lead on to phenol, and the examiner cannot give the mark for diazotisation.",
        },
        {
          title: "One HCl instead of two",
          body: "One HCl makes the nitrous acid and the second supplies the Cl⁻ of the salt. With 1 HCl the equation does not balance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcam-diazo-note",
      name: "Diazotisation as a short note",
      intuition:
        "A short note on diazotisation is a definition, one equation and a few facts about the salt. The facts all come from one idea: the arenediazonium ion is stabilised by resonance with the ring, but only just, so it survives in cold solution and nowhere else.",
      definition:
        "- **Primary aliphatic amines** form **highly unstable alkyldiazonium salts**, which break up at once with loss of N₂.\n" +
        "- **Primary aromatic amines** form **arenediazonium salts**, stable for a short time **in solution at 273 to 278 K**. This stability is explained by **resonance** with the benzene ring.\n" +
        "- **Benzenediazonium chloride** is a **colourless crystalline solid**, readily **soluble in water**, **stable in the cold** but reacting with water when warmed, and it **decomposes easily when dry**.\n" +
        "- **Benzenediazonium fluoroborate** is **insoluble in water and stable at room temperature**.",
      table: {
        columns: ["Point for the note", "What to write"],
        rows: [
          {
            cells: ["Definition", "Conversion of a primary aromatic amine into its diazonium salt by nitrous acid at 273 to 278 K"],
            pyqExampleId: "1f842a33-2976-41b1-a709-8aa64f5895a5",
            noteAmber: "Board 2024 set a short note on the diazotisation reaction.",
          },
          {
            cells: ["Reagents", "Sodium nitrite and hydrochloric acid, which make nitrous acid in the mixture"],
          },
          {
            cells: ["Equation", "C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O, at 273 to 278 K"],
            pyqExampleId: "949fbfe8-67c3-45d3-b86d-6cad0b58ad39",
            noteAmber: "A second 2024 paper set the same short note.",
          },
          {
            cells: ["Why it is kept cold", "If the solution warms to about 283 K, the salt is hydrolysed to phenol"],
          },
          {
            cells: ["Why aromatic, not aliphatic", "The arenediazonium ion is stabilised by resonance; the alkyl one is not and loses N₂ at once"],
          },
          {
            cells: ["Use", "Made and used at once, as an intermediate for aryl halides, cyanides, phenols, arenes and azo dyes"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Ethanamine and aniline are each treated with NaNO₂ and HCl at 273 K. Which product can be kept long enough to use, and why?",
        steps: [
          "Aniline gives benzenediazonium chloride; its positive charge is spread over the ring by resonance.",
          "Ethanamine gives an ethyldiazonium salt with no ring, which breaks up at once into nitrogen and other products.",
        ],
        answer: "Benzenediazonium chloride, because resonance with the ring stabilises the arenediazonium ion",
      },
      practiceSet: [
        { prompt: "What is the colour and state of benzenediazonium chloride?", answer: "A colourless crystalline solid" },
        { prompt: "Which diazonium salt is stable at room temperature and insoluble in water?", answer: "Benzenediazonium fluoroborate" },
        { prompt: "What happens to benzenediazonium chloride in the dry state?", answer: "It decomposes easily" },
      ],
      pyqExampleId: "42aef961-8916-49d8-95bb-4b8c10de1bf5",
      traps: [
        {
          title: "Diazotising an aliphatic amine",
          body: "Diazotisation in a short note means a primary AROMATIC amine. A primary aliphatic amine with nitrous acid gives an alcohol and nitrogen gas, not a salt you can use.",
        },
      ],
    },
  ],
};
