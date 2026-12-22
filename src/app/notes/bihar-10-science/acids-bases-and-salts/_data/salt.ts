import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_AB_SALT_NOTE: SubtopicNote = {
  subtopicName: "Common Salt and Chemicals from It",
  title: "Lime, Chalk, Iodised Salt, Bleaching Powder and Salt Solutions",
  oneLineDefinition:
    "The common names and formulas of lime, chalk and iodised salt, how bleaching powder is made and gives off chlorine, and why some salt solutions are basic.",
  whyItMatters:
    "6 questions. Four are MCQs on names and formulas: chalk and iodised salt (2024) and slaked lime (2025, and again in 2026). The written answers asked for two reactions that set chlorine free from bleaching powder (2024) and why sodium carbonate solution is alkaline (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsab-common-names",
      name: "Common names and formulas: lime, chalk and iodised salt",
      intuition:
        "The board likes to give a common name and ask for the formula or the chemical name. A short table of names, learnt as pairs, settles most of these MCQs.",
      definition:
        "- **Quick lime** is calcium oxide, CaO. Water added to it gives **slaked lime**, calcium hydroxide, Ca(OH)₂, with a lot of heat.\n" +
        "- A clear solution of slaked lime in water is **lime water**.\n" +
        "- **Chalk, limestone and marble** are all calcium carbonate, CaCO₃.\n" +
        "- **Iodised salt** is common salt (NaCl) mixed with a small amount of an iodine compound: potassium iodate (KIO₃) or potassium iodide (KI).\n" +
        "- **Bleaching powder** is calcium oxychloride, CaOCl₂.",
      table: {
        columns: ["Common name", "Chemical name", "Formula"],
        rows: [
          { cells: ["Quick lime", "Calcium oxide", "CaO"] },
          { cells: ["Slaked lime", "Calcium hydroxide", "Ca(OH)₂"], pyqExampleId: "082494cb-236f-42fb-b984-4810788f10eb", noteAmber: "Board 2025 asked the chemical name of slaked lime." },
          { cells: ["Chalk, limestone, marble", "Calcium carbonate", "CaCO₃"], pyqExampleId: "ed1aef07-77f4-4e43-b329-a714f19deb30", noteAmber: "Board 2024 asked the formula of chalk." },
          { cells: ["Bleaching powder", "Calcium oxychloride", "CaOCl₂"] },
          { cells: ["Iodised salt", "Sodium chloride with potassium iodate or iodide", "NaCl + KIO₃, or NaCl + KI"], pyqExampleId: "3a03a08c-b4cb-4c9a-a6f6-4c9870b430ac", noteAmber: "Board 2024 gave both mixtures as options: the answer was both." },
        ],
      },
      practiceSet: [
        { prompt: "What is the chemical name of quick lime?", answer: "Calcium oxide, CaO" },
        { prompt: "Write the formula of limestone.", answer: "CaCO₃, calcium carbonate" },
        { prompt: "Which compound of potassium may be added to common salt to make iodised salt?", answer: "Potassium iodate, KIO₃ (or potassium iodide, KI)" },
      ],
      pyqExampleId: "6c9c4bf8-1c64-4131-80e5-d36a32cec85e",
      traps: [
        {
          title: "Quick lime and slaked lime swapped",
          body: "Quick lime is CaO. Slaked lime is Ca(OH)₂, made by adding water to quick lime. Slaking means adding water, so the slaked one is the hydroxide.",
        },
        {
          title: "Calcium oxychloride as slaked lime",
          body: "Calcium oxychloride is bleaching powder. It is a wrong option the board puts next to calcium hydroxide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsab-bleach-making",
      name: "Bleaching powder: how it is made and how it gives chlorine",
      intuition:
        "Common salt gives chlorine when its solution is split by electricity. That chlorine is passed over dry slaked lime to make bleaching powder. Bleaching powder in turn gives chlorine back when it meets an acid, and the chlorine does the bleaching and the killing of germs.",
      definition:
        "- **Chlor-alkali process:** electricity passed through brine (NaCl solution) gives sodium hydroxide, chlorine gas and hydrogen gas.\n" +
        "- **Making bleaching powder:** chlorine acts on **dry slaked lime**, Ca(OH)₂.\n" +
        "- It is written as CaOCl₂, though its real make-up is quite complex.\n" +
        "- **Uses:** bleaching cotton and linen in the textile industry, wood pulp in paper factories and washed clothes in laundry; as an oxidising agent in chemical industries; to make drinking water free of germs.\n" +
        "- With a **dilute acid** it sets chlorine free. Two such acids are dilute sulphuric acid and dilute hydrochloric acid.",
      formula: {
        label: "Making bleaching powder",
        latex: "\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Name the raw material and the gas used to make bleaching powder. Write the equation and check that it balances.",
        steps: [
          "Raw material: dry slaked lime, Ca(OH)₂. Gas: chlorine, Cl₂.",
          "\\(\\text{Ca(OH)}_2 + \\text{Cl}_2 \\rightarrow \\text{CaOCl}_2 + \\text{H}_2\\text{O}\\).",
          "Count: Ca 1 and 1; O 2 and 1 + 1 = 2; H 2 and 2; Cl 2 and 2. The equation is balanced.",
        ],
        answer: "Dry slaked lime and chlorine; Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O",
      },
      selfCheckExample: {
        prompt: "State one use of bleaching powder in each place: a paper mill, a laundry and a village water tank.",
        steps: [
          "Paper mill: it bleaches wood pulp.",
          "Laundry: it bleaches washed clothes.",
          "Water tank: it makes drinking water free of germs.",
        ],
        answer: "Bleaches wood pulp; bleaches washed clothes; disinfects drinking water",
      },
      practiceSet: [
        { prompt: "Which three products form when electricity is passed through brine?", answer: "Sodium hydroxide, chlorine and hydrogen" },
        { prompt: "Name the process in which brine is split by electricity.", answer: "The chlor-alkali process" },
        { prompt: "Give the common name of CaOCl₂.", answer: "Bleaching powder" },
      ],
      pyqExampleId: "291a87f7-9b95-4d00-a3bd-7db57b2bf9a7",
      traps: [
        {
          title: "Writing chlorine with lime water",
          body: "Bleaching powder is made from DRY slaked lime, not lime water. Write the word \"dry\".",
        },
        {
          title: "Equations left unbalanced",
          body: "An equation that sets chlorine free must balance. Count every atom, Cl most of all, on both sides before you move on: an unbalanced equation loses its mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsab-salt-solution-nature",
      name: "Why some salt solutions are acidic or basic",
      intuition:
        "A salt remembers its parents. If the acid that made it was strong and the base was weak, the solution leans acidic. If the base was strong and the acid weak, it leans basic. Strong with strong gives a neutral solution.",
      definition:
        "- **Strong acid + strong base** → neutral salt, pH 7. Examples: NaCl, KNO₃, Na₂SO₄.\n" +
        "- **Strong acid + weak base** → acidic salt, pH below 7. Examples: NH₄Cl, CuSO₄.\n" +
        "- **Weak acid + strong base** → basic salt, pH above 7. Examples: Na₂CO₃ (from NaOH and carbonic acid), NaHCO₃, CH₃COONa.\n" +
        "- In water, sodium carbonate forms some sodium hydroxide, a strong base, so its solution has more OH⁻ ions and is alkaline.\n" +
        "- **Washing soda** is Na₂CO₃·10H₂O, made by recrystallising sodium carbonate. It is used in glass, soap and paper industries and to remove permanent hardness of water.",
      formula: {
        label: "Sodium carbonate in water (simple form)",
        latex: "\\text{Na}_2\\text{CO}_3 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2\\text{CO}_3",
      },
      authoredExample: {
        prompt: "Say whether a potassium carbonate solution is acidic, basic or neutral, and give the reason.",
        steps: [
          "Find the parents: potassium carbonate comes from potassium hydroxide (KOH) and carbonic acid (H₂CO₃).",
          "KOH is a strong base; carbonic acid is a weak acid.",
          "A salt of a strong base and a weak acid gives a basic solution, pH above 7.",
        ],
        answer: "Basic, because it is the salt of a strong base (KOH) and a weak acid (H₂CO₃)",
      },
      selfCheckExample: {
        prompt: "Is a solution of zinc sulphate acidic, basic or neutral? Give the reason.",
        steps: [
          "Parents: sulphuric acid (H₂SO₄) and zinc hydroxide (Zn(OH)₂).",
          "Sulphuric acid is strong; zinc hydroxide is a weak base.",
          "Strong acid with weak base gives an acidic solution.",
        ],
        answer: "Acidic, pH below 7: a salt of a strong acid and a weak base",
      },
      practiceSet: [
        { prompt: "What is the pH of a sodium chloride solution?", answer: "7; it is neutral, a salt of a strong acid and a strong base" },
        { prompt: "Is a sodium acetate solution acidic or basic?", answer: "Basic: acetic acid is weak and sodium hydroxide is strong" },
        { prompt: "Give the formula of washing soda.", answer: "Na₂CO₃·10H₂O" },
      ],
      pyqExampleId: "eeea5752-df44-46dd-b2ba-d85c17ef6409",
      traps: [
        {
          title: "Calling sodium carbonate an acid salt",
          body: "Sodium carbonate has no H⁺ to give. Its solution is alkaline, because it comes from a strong base and a weak acid.",
        },
        {
          title: "A reason that names only one parent",
          body: "\"Because NaOH is a strong base\" is half an answer. Name both parents: strong base NaOH AND weak acid H₂CO₃.",
        },
      ],
    },
  ],
};
