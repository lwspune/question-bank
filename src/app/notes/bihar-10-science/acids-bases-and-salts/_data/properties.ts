import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_AB_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Acids and Bases",
  title: "Indicators, Natural Acids, Ions and Alkalis",
  oneLineDefinition:
    "How an indicator separates an acid from a base, which acid is in which food or sting, why an acid in water carries current, and how an alkali differs from a base.",
  whyItMatters:
    "10 questions, the biggest page of the chapter. Bihar asked the natural acids as MCQs in 2025 and 2026 (tamarind, ant sting, tomato), with an olfactory-indicator MCQ in 2025 and a strong-acid MCQ in 2026. Written answers asked what an indicator is (2025), why an acid solution conducts (2024, and as an MCQ in 2025), what excess base does to OH⁻ ions (2024) and base versus alkali (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsab-colour-smell-test",
      name: "Indicators: colour change and smell change",
      intuition:
        "You cannot tell an acid from a base by looking at it, and you must never taste a laboratory liquid. An indicator does the job for you: it shows one colour, or one smell, in an acid and another in a base.",
      definition:
        "- An **indicator** is a substance that shows, by a change in its colour or its smell, whether a solution is acidic or basic.\n" +
        "- **Litmus** is a natural dye extracted from **lichen**. Its solution is purple when the liquid is neither acidic nor basic.\n" +
        "- Other natural indicators: turmeric, red cabbage leaves, and coloured petals of hydrangea, petunia and geranium.\n" +
        "- **Synthetic indicators:** methyl orange and phenolphthalein.\n" +
        "- **Olfactory indicators** change their **smell**: onion, vanilla essence and clove oil. A base takes away the smell of onion and of vanilla.\n" +
        "- For \"what is an indicator\", write the definition and then name one indicator with its two colours.",
      table: {
        columns: ["Indicator", "In an acid", "In a base", "Type"],
        rows: [
          { cells: ["Litmus solution", "Red", "Blue", "Natural (lichen)"] },
          { cells: ["Methyl orange", "Red", "Yellow", "Synthetic"] },
          { cells: ["Phenolphthalein", "Colourless", "Pink", "Synthetic"] },
          { cells: ["Turmeric", "Stays yellow", "Turns reddish brown", "Natural"] },
          { cells: ["Onion or vanilla", "Smell stays", "Smell goes", "Olfactory"], pyqExampleId: "e0783007-c827-4dfe-a727-33b0ab6c1406", noteAmber: "Board 2025 asked which item is NOT an olfactory indicator: the answer was sweet potato." },
        ],
      },
      practiceSet: [
        { prompt: "Name two olfactory indicators.", answer: "Any two of onion, vanilla essence and clove oil" },
        { prompt: "A drop of methyl orange turns yellow in a liquid. Is the liquid acidic or basic?", answer: "Basic" },
        { prompt: "Name the plant from which litmus is extracted.", answer: "Lichen" },
      ],
      pyqExampleId: "b08570ab-f2c0-4b7c-937e-829d9d20d196",
      traps: [
        {
          title: "Calling every natural item an indicator",
          body: "An olfactory indicator must change its smell in acid or base. Onion, vanilla and clove oil do; sweet potato is not one.",
        },
        {
          title: "Phenolphthalein turning red",
          body: "Phenolphthalein stays colourless in an acid and turns pink in a base. It is methyl orange that turns red in an acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsab-sour-sources",
      name: "Which acid is in which source",
      intuition:
        "Sour foods and painful stings both come from acids made by living things. Bihar sets these as one-mark MCQs almost every year, with the other sources as the wrong options.",
      definition:
        "- Acids from plants and animals are **natural acids** (organic acids). Most are weak.\n" +
        "- **Mineral acids** are made in industry: hydrochloric acid (HCl), sulphuric acid (H₂SO₄) and nitric acid (HNO₃).\n" +
        "- A **strong acid** gives a large number of H⁺ ions in water. HCl, H₂SO₄ and HNO₃ are all strong acids.\n" +
        "- A **weak acid**, such as acetic acid, gives fewer H⁺ ions.\n" +
        "- Learn the sources as a set: in an MCQ the three wrong options are usually the other sources from the same list.",
      table: {
        columns: ["Source", "Acid it contains"],
        rows: [
          { cells: ["Tomato", "Oxalic acid"] },
          { cells: ["Tamarind", "Tartaric acid"], pyqExampleId: "fdbc685e-cae0-4c84-a4c7-e579a21780ac", noteAmber: "Board 2025 asked where tartaric acid is found." },
          { cells: ["Orange, lemon", "Citric acid"] },
          { cells: ["Vinegar", "Acetic acid"] },
          { cells: ["Sour milk (curd)", "Lactic acid"] },
          { cells: ["Ant sting, nettle sting", "Methanoic acid (formic acid)"], pyqExampleId: "2cd17e07-d4e7-4786-94c9-dab43c4d2260", noteAmber: "Board 2025 asked the acid in an ant sting." },
          { cells: ["HCl, H₂SO₄, HNO₃", "All three are strong mineral acids"], pyqExampleId: "097ed186-7e84-4d17-b427-ccdedaec3285", noteAmber: "Board 2026 asked which is a strong acid: the answer was all of these." },
        ],
      },
      practiceSet: [
        { prompt: "Which acid is present in lemon juice?", answer: "Citric acid" },
        { prompt: "Name the acid that makes curd sour.", answer: "Lactic acid" },
        { prompt: "Name one weak acid and one strong acid.", answer: "Weak: acetic acid. Strong: hydrochloric acid (or sulphuric or nitric acid)" },
      ],
      pyqExampleId: "df20e1e1-ff0f-4ab5-8c43-11bb36c1ab50",
      traps: [
        {
          title: "Tomato and tamarind mixed up",
          body: "Tomato has oxalic acid and tamarind has tartaric acid. Both start with T, which is why the board puts them side by side in the options.",
        },
        {
          title: "Picking one strong acid when all three are listed",
          body: "Hydrochloric, sulphuric and nitric acids are all strong. If all three appear with an \"all of these\" option, that option is the answer.",
        },
        {
          title: "Ant sting acid as acetic acid",
          body: "An ant sting has methanoic acid, also called formic acid. Acetic acid belongs to vinegar.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsab-ions-carry-current",
      name: "Acids and bases make ions in water",
      intuition:
        "An acid shows its acid nature only when water is present. In water it splits into ions that can move. Moving charged ions carry an electric current, so the solution conducts. A base does the same, giving hydroxide ions.",
      definition:
        "- In water an acid gives **H⁺ ions**. These cannot stay alone, so they join water molecules to form **H₃O⁺** (hydronium ions).\n" +
        "- In water a base gives **OH⁻ ions** (hydroxide ions).\n" +
        "- These ions are free to move, so an acid or base solution **conducts electricity**. Glucose and alcohol solutions give no ions and do not conduct.\n" +
        "- Without water, an acid gives no H⁺ ions, so dry HCl gas does not change dry blue litmus.\n" +
        "- Dissolving more base in a base solution adds more OH⁻ ions to it, so the OH⁻ ion concentration goes **up**.",
      formula: {
        label: "Hydrochloric acid in water",
        latex: "\\text{HCl} + \\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{O}^+ + \\text{Cl}^-",
      },
      authoredExample: {
        prompt: "Write how nitric acid and potassium hydroxide each give ions in water, and say which ion makes each one acidic or basic.",
        steps: [
          "Nitric acid: \\(\\text{HNO}_3(aq) \\rightarrow \\text{H}^+(aq) + \\text{NO}_3^-(aq)\\). The H⁺ joins water: \\(\\text{H}^+ + \\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{O}^+\\).",
          "Potassium hydroxide: \\(\\text{KOH}(aq) \\rightarrow \\text{K}^+(aq) + \\text{OH}^-(aq)\\).",
          "H₃O⁺ (from H⁺) makes nitric acid acidic; OH⁻ makes potassium hydroxide basic.",
        ],
        answer: "HNO₃ gives H⁺ (as H₃O⁺) and NO₃⁻; KOH gives K⁺ and OH⁻",
      },
      selfCheckExample: {
        prompt: "A bulb in a circuit glows when the wires dip in dilute sulphuric acid but not when they dip in a glucose solution. Explain the difference.",
        steps: [
          "Sulphuric acid in water forms ions: H⁺ (as H₃O⁺) and sulphate ions. These move and carry the current, so the bulb glows.",
          "Glucose dissolves but forms no ions, so no current flows and the bulb stays off.",
        ],
        answer: "The acid forms moving ions that carry current; glucose forms no ions",
      },
      practiceSet: [
        { prompt: "Which ion does every acid give in water?", answer: "The hydrogen ion H⁺, present as H₃O⁺" },
        { prompt: "Why does dry HCl gas not change the colour of dry blue litmus paper?", answer: "Without water HCl gives no H⁺ ions, so it does not act as an acid" },
        { prompt: "More solid KOH is dissolved in a KOH solution. What happens to the OH⁻ ion concentration?", answer: "It increases" },
      ],
      pyqExampleId: "5b579def-95b3-4178-855e-b371701c024a",
      traps: [
        {
          title: "\"The acid dissolves, so it conducts\"",
          body: "Dissolving is not enough: sugar dissolves and does not conduct. The reason is that the acid ionises and the ions carry the current.",
        },
        {
          title: "Saying OH⁻ concentration falls or stays the same",
          body: "Adding a base to a base solution adds more OH⁻ ions, so their concentration rises and the solution becomes more basic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsab-base-or-alkali",
      name: "Base and alkali",
      intuition:
        "Every alkali is a base, but a base becomes an alkali only if it dissolves in water. Think of alkalis as the water-soluble club inside the larger family of bases.",
      definition:
        "- A **base** reacts with an acid to give a salt and water. Metal oxides and metal hydroxides are bases.\n" +
        "- An **alkali** is a base that **dissolves in water**. It gives OH⁻ ions in the solution.\n" +
        "- Alkalis feel soapy, taste bitter and are corrosive: never touch or taste them.\n" +
        "- Write the difference as two points, with one example on each side.",
      table: {
        columns: ["Point", "Base", "Alkali"],
        rows: [
          { cells: ["Meaning", "Reacts with an acid to give salt and water", "A base that dissolves in water"] },
          { cells: ["Solubility", "May or may not dissolve in water", "Always dissolves in water"] },
          { cells: ["Examples", "Copper(II) oxide, zinc oxide, ferric hydroxide", "Sodium hydroxide, potassium hydroxide, calcium hydroxide"] },
          { cells: ["Relation", "Not every base is an alkali", "Every alkali is a base"] },
        ],
      },
      practiceSet: [
        { prompt: "Is zinc oxide an alkali? Give a reason.", answer: "No. It is a base, but it does not dissolve in water" },
        { prompt: "Give the formulas of two alkalis.", answer: "NaOH and KOH (also Ca(OH)₂)" },
      ],
      pyqExampleId: "aa1306e9-5415-4f4d-932f-7f0390507db6",
      traps: [
        {
          title: "Writing \"base and alkali are the same\"",
          body: "They are not. An alkali must dissolve in water; many bases, such as copper oxide, do not.",
        },
        {
          title: "A difference with no examples",
          body: "In a two- or three-mark answer, name one insoluble base and one alkali. The examples show the examiner you know the line between them.",
        },
      ],
    },
  ],
};
