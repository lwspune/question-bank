import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_AB_NEUTRALISATION_NOTE: SubtopicNote = {
  subtopicName: "Neutralisation and Salt Formation",
  title: "Neutralisation: How Salts Form and Which Are Acidic or Basic",
  oneLineDefinition:
    "An acid and a base cancel each other to give a salt and water; a salt's parent acid and base decide whether it is neutral, acidic or basic, and salts that share an ion form a family.",
  whyItMatters:
    "13 questions, eleven of them from the board papers. The board asks which acid and base give a salt such as sodium chloride, whether a salt is acidic, basic or neutral (a four-row table to check in 2023 and in 2026), and which salts form a family. The textbook adds the sum of Exercise 2 on 10 mL of sodium hydroxide neutralised by 8 mL of acid.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsab-neutralisation",
      name: "Neutralisation reaction",
      intuition:
        "An acid brings H⁺ ions and a base brings OH⁻ ions. Put them together and the two ions join into water, so each cancels the other's effect. What is left of the acid and the base is a salt.",
      definition:
        "- A **neutralisation reaction** is the reaction between an acid and a base to give a salt and water. The effect of a base is nullified by an acid and the effect of an acid by a base.\n" +
        "- At the level of ions: \\(\\text{H}^+(aq) + \\text{OH}^-(aq) \\rightarrow \\text{H}_2\\text{O}(l)\\).\n" +
        "- A metal oxide with an acid, and a non-metal oxide with a base, also give a salt and water.\n" +
        "- With phenolphthalein in sodium hydroxide, adding acid drop by drop removes the pink colour; adding a few drops of the base brings it back.\n" +
        "- The same two solutions always react in the same volume ratio: double the base and you need double the acid.",
      formula: {
        label: "Neutralisation",
        latex: "\\text{NaOH}(aq) + \\text{HCl}(aq) \\rightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)",
      },
      authoredExample: {
        prompt: "25 mL of a sodium hydroxide solution is neutralised by 20 mL of a hydrochloric acid solution. How much of the same acid will neutralise 50 mL of the same base?",
        steps: [
          "The two solutions are unchanged, so they react in the same ratio: 25 mL of base to 20 mL of acid.",
          "50 mL is twice 25 mL, so twice as much acid is needed.",
          "\\(2 \\times 20 = 40\\) mL.",
        ],
        answer: "40 mL",
      },
      practiceSet: [
        { prompt: "Name the acid and the base from which common salt is obtained.", answer: "Hydrochloric acid and sodium hydroxide: HCl + NaOH → NaCl + H₂O" },
        { prompt: "What do HCl with NaOH, MgO with HCl, and CO₂ with NaOH have in common?", answer: "Each gives a salt and water" },
        { prompt: "A solution turns red litmus blue. Excess of which of these reverses it: NaOH, HCl, baking soda, slaked lime?", answer: "Hydrochloric acid, the only acid; the rest are bases" },
      ],
      pyqExampleId: "440fb905-3aa0-4967-adaa-d374835d2a34",
      traps: [
        {
          title: "Expecting every product of neutralisation to be neutral",
          body: "Neutralisation always gives a salt and water, but the salt may be acidic or basic. The common feature the board accepts is \"salt and water is formed\", not \"neutral salts are formed\".",
        },
        {
          title: "Halving instead of doubling",
          body: "More base needs more acid in the same ratio. If 10 mL of the base took 8 mL of the acid, 20 mL of it needs 16 mL, not 4 mL.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsab-salt-nature",
      name: "Which salts are neutral, acidic or basic, and families of salts",
      intuition:
        "A salt takes after its stronger parent. A strong acid with a weak base gives an acidic salt, a strong base with a weak acid gives a basic salt, and two strong parents give a neutral salt.",
      definition:
        "- **Strong acids:** HCl, H₂SO₄, HNO₃. **Weak acids:** acetic acid CH₃COOH, carbonic acid H₂CO₃, formic acid.\n" +
        "- **Strong bases:** NaOH, KOH. **Weak base:** ammonium hydroxide NH₄OH.\n" +
        "- Salts having the same positive or negative radical belong to a **family**: NaCl and Na₂SO₄ are sodium salts; NaCl and KCl are chloride salts; K₂SO₄, Na₂SO₄ and CaSO₄ are sulphate salts.\n" +
        "- A salt is made of a cation (from the base) and an anion (from the acid): in CaSO₄ the cation is Ca²⁺ and the anion SO₄²⁻.",
      table: {
        columns: ["Parent acid", "Parent base", "Nature of salt", "pH", "Examples"],
        rows: [
          { cells: ["Strong", "Strong", "Neutral", "7", "NaCl, Na₂SO₄, KNO₃, K₂SO₄"] },
          {
            cells: ["Strong", "Weak", "Acidic", "Less than 7", "NH₄Cl, NH₄NO₃"],
            noteAmber: "Board 2024: a salt that turns blue litmus red comes from HCl and NH₄OH.",
            pyqExampleId: "04494641-8315-4c94-a728-a7db42adbab2",
          },
          {
            cells: ["Weak", "Strong", "Basic", "More than 7", "Na₂CO₃, NaHCO₃, CH₃COONa"],
            noteAmber: "Board 2023 and 2026 tables: sodium acetate is basic, not neutral.",
            pyqExampleId: "c24dc2b4-362c-4852-8115-d282a2bf0c52",
          },
        ],
      },
      practiceSet: [
        { prompt: "State the nature of sodium chloride and give the reason.", answer: "Neutral: it is the salt of a strong acid (HCl) and a strong base (NaOH)" },
        { prompt: "Why do sodium chloride and washing soda belong to the same family?", answer: "Both have the sodium ion, Na⁺, as their cation" },
        { prompt: "Name the cation and the anion in calcium sulphate.", answer: "Ca²⁺ and SO₄²⁻" },
      ],
      pyqExampleId: "0171663e-11a7-4a9a-8374-3ba795316cb7",
      traps: [
        {
          title: "Calling sodium carbonate or sodium acetate neutral",
          body: "Both come from a weak acid and NaOH, so both are basic. Only salts with two strong parents, like NaCl and Na₂SO₄, are neutral.",
        },
        {
          title: "A family by mixed radicals",
          body: "A family shares one radical in every salt. NaCl, Na₂SO₄ and CaSO₄ is not a family: the first two share sodium, the last two share sulphate, but no ion is common to all three.",
        },
      ],
    },
  ],
};
