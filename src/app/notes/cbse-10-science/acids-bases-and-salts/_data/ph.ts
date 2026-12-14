import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_AB_PH_NOTE: SubtopicNote = {
  subtopicName: "pH Scale and its Importance",
  title: "The pH Scale: How Strong an Acid or Base Is",
  oneLineDefinition:
    "The pH scale from 0 to 14 and the universal indicator, strong and weak acids, the pH of salt solutions, and where pH matters in daily life: digestion, teeth, stings, soil and acid rain.",
  whyItMatters:
    "58 questions, the biggest page of this chapter, with forty-two from the board papers. Every year the board asks you to arrange solutions by pH or by hydrogen ion concentration, and about pH in daily life: tooth decay below 5.5, acid rain below 5.6, the body's range of 7.0 to 7.8, antacids for indigestion and baking soda for a bee sting. The textbook adds the five solutions A to E of Exercise 2.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsab-ph-scale",
      name: "The pH scale and the universal indicator",
      intuition:
        "Litmus only says acid or base. The pH scale says how much: a number from 0 to 14, with 7 in the middle for neutral. The more hydrogen ions a solution has, the lower its pH. A universal indicator shows the number as a colour.",
      definition:
        "- The **pH scale** measures the hydrogen ion concentration in a solution, generally from **0 (very acidic) to 14 (very alkaline)**. The p stands for potenz, German for power.\n" +
        "- **Higher the hydronium ion concentration, lower the pH.** A neutral solution has pH 7; below 7 is acidic; from 7 to 14 the OH⁻ concentration, and the strength of the alkali, increases.\n" +
        "- A **universal indicator** is a mixture of several indicators. It shows a different colour at each hydrogen ion concentration; the colour is matched with a colour chart to read the pH.\n" +
        "- **pH paper** is paper soaked in universal indicator. A pH meter also measures pH.\n" +
        "- Universal indicator colours: **red** for a strong acid (pH 0 to 2), **orange to yellow** for a weak acid, **green** at 7, **blue** for a weak base, **dark blue to violet** for a strong base.",
      formula: {
        label: "Reading the pH scale",
        latex: "\\text{pH} < 7 \\text{ acidic}, \\quad \\text{pH} = 7 \\text{ neutral}, \\quad \\text{pH} > 7 \\text{ basic}",
      },
      authoredExample: {
        prompt: "Solutions P, Q, R, S and T have pH 9, 2, 7, 12 and 5. Name the strongly acidic, weakly acidic, neutral, weakly alkaline and strongly alkaline ones, and arrange them in increasing order of H⁺ ion concentration.",
        steps: [
          "Strongly acidic: Q (pH 2). Weakly acidic: T (pH 5). Neutral: R (pH 7).",
          "Weakly alkaline: P (pH 9). Strongly alkaline: S (pH 12).",
          "More H⁺ means a lower pH, so increasing H⁺ is decreasing pH: 12, 9, 7, 5, 2.",
          "Order: S < P < R < T < Q.",
        ],
        answer: "S < P < R < T < Q",
      },
      selfCheckExample: {
        prompt: "Solution A has pH 6 and solution B has pH 8. Which has more hydrogen ions, and which is basic?",
        steps: [
          "The lower pH has the higher hydrogen ion concentration: A.",
          "A (below 7) is acidic and B (above 7) is basic.",
        ],
        answer: "A has more H⁺ ions; B is basic",
      },
      practiceSet: [
        { prompt: "A solution turns red litmus blue. Is its pH likely to be 1, 4, 5 or 10?", answer: "10: it is a base, so its pH is above 7" },
        { prompt: "Two solutions give red and blue with universal indicator. Mixed, they give green. What is the salt?", answer: "Neutral: the acid and the base neutralised each other to pH 7" },
        { prompt: "Why is a universal indicator better than litmus?", answer: "Litmus only shows acid or base; a universal indicator shows how strong, through a range of colours for different pH" },
      ],
      pyqExampleId: "bdcc37ff-d5d2-4d53-8071-7f2d3fc193f1",
      traps: [
        {
          title: "Ordering by pH when asked for H⁺ concentration",
          body: "Increasing H⁺ ion concentration is decreasing pH. Write the highest pH first and the lowest last.",
        },
        {
          title: "A base giving red or green on pH paper",
          body: "Red and orange are acids, green is neutral, blue and violet are bases. Milk of magnesia (pH about 10) gives blue.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-strength",
      name: "Strong and weak acids and bases",
      intuition:
        "Strength is not the same as concentration. A strong acid breaks up almost completely into ions; a weak acid only partly. So at the same concentration, hydrochloric acid has many more H⁺ ions than acetic acid and reacts faster.",
      definition:
        "- **Strong acids** give a large number of H⁺ ions in water: hydrochloric acid, sulphuric acid, nitric acid.\n" +
        "- **Weak acids** give fewer H⁺ ions: acetic acid, formic acid, and the other acids found in food.\n" +
        "- In the same way, a **strong base** gives many OH⁻ ions and a **weak base** few.\n" +
        "- A basic solution still has some H⁺ ions; it is basic because its OH⁻ ions outnumber them.\n" +
        "- Diluting an acid lowers the H₃O⁺ concentration; dissolving more base in an alkali raises the OH⁻ concentration.",
      formula: {
        label: "The fizz is hydrogen",
        latex: "\\text{Mg} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2",
      },
      authoredExample: {
        prompt: "Equal magnesium ribbons are put in hydrochloric acid (test tube A) and in acetic acid (test tube B) of the same amount and concentration. Where is the fizzing more vigorous, and why?",
        steps: [
          "The fizzing is hydrogen gas: \\(\\text{Mg} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\).",
          "Its rate depends on how many H⁺ ions are available.",
          "Hydrochloric acid is a strong acid and gives many more H⁺ ions than acetic acid, a weak acid, at the same concentration.",
        ],
        answer: "Test tube A, because HCl is a strong acid",
      },
      practiceSet: [
        { prompt: "Arrange in increasing acidic strength: hydrochloric acid, sodium chloride, acetic acid.", answer: "Sodium chloride < acetic acid < hydrochloric acid" },
        { prompt: "Pick the weak acids: nitric, hydrochloric, acetic, sulphuric, formic.", answer: "Acetic acid and formic acid" },
        { prompt: "Do basic solutions contain H⁺ ions? Why are they basic?", answer: "Yes; they are basic because the OH⁻ ions outnumber the H⁺ ions" },
      ],
      pyqExampleId: "e9abda09-5030-48b9-b388-71c321ee8cc0",
      traps: [
        {
          title: "Calling a dilute acid weak",
          body: "Dilute means little acid in a lot of water; weak means the acid gives few ions. Dilute hydrochloric acid is still a strong acid.",
        },
        {
          title: "Saying a basic solution has no H⁺ ions",
          body: "Every aqueous solution has some. A basic one has more OH⁻ than H⁺.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-salt-ph",
      name: "Predicting the pH of a salt solution",
      intuition:
        "Find the salt's parents. If both are strong, the pH is 7. If the acid is the strong one, the pH falls below 7; if the base is the strong one, it rises above 7.",
      definition:
        "- Salts of a strong acid and a strong base are **neutral, pH 7**: NaCl, KNO₃, Na₂SO₄, K₂SO₄.\n" +
        "- Salts of a strong acid and a weak base are **acidic, pH less than 7**: NH₄Cl, NH₄NO₃. They turn universal indicator orange or pink.\n" +
        "- Salts of a strong base and a weak acid are **basic, pH more than 7**: Na₂CO₃, K₂CO₃, NaHCO₃. They turn phenolphthalein pink.\n" +
        "- Use distilled water to make the solution; tap water has its own dissolved salts.",
      formula: {
        label: "Salt of a strong acid and a weak base",
        latex: "\\text{HCl} + \\text{NH}_4\\text{OH} \\rightarrow \\text{NH}_4\\text{Cl} + \\text{H}_2\\text{O} \\quad (\\text{pH} < 7)",
      },
      authoredExample: {
        prompt: "Arrange the solutions of potassium sulphate (A), ammonium nitrate (B) and sodium acetate (C) in increasing order of pH.",
        steps: [
          "Ammonium nitrate: strong acid HNO₃ and weak base NH₄OH, so acidic, pH below 7.",
          "Potassium sulphate: strong acid H₂SO₄ and strong base KOH, so neutral, pH 7.",
          "Sodium acetate: weak acid CH₃COOH and strong base NaOH, so basic, pH above 7.",
        ],
        answer: "B < A < C",
      },
      practiceSet: [
        { prompt: "What is the pH of sodium chloride solution in distilled water?", answer: "7: it is the salt of a strong acid and a strong base" },
        { prompt: "Ammonium chloride solution turns universal indicator pink. Why?", answer: "It is the salt of a strong acid (HCl) and a weak base (NH₄OH), so it is acidic" },
        { prompt: "Name the salt formed from potassium hydroxide and sulphuric acid and give its pH.", answer: "Potassium sulphate, K₂SO₄; pH 7" },
      ],
      pyqExampleId: "66a8a5fd-8b09-4316-a9be-713c3511f46a",
      traps: [
        {
          title: "Taking every salt as neutral",
          body: "Only a salt of two strong parents has pH 7. Sodium carbonate is basic and ammonium chloride acidic.",
        },
        {
          title: "Writing ZCO₃ for potassium carbonate",
          body: "Potassium has a valency of 1, so its carbonate is K₂CO₃. Check the formula before you work out its pH.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsab-ph-daily-life",
      name: "pH in everyday life",
      intuition:
        "Our bodies, our teeth, plants and rivers each work only within a narrow band of pH. When the pH drifts out of that band something goes wrong, and the cure is almost always to neutralise the extra acid with a mild base.",
      definition:
        "- Our body works within the pH range of **7.0 to 7.8**.\n" +
        "- Rain with a pH **below 5.6** is **acid rain**. When it flows into rivers it lowers their pH and makes the survival of aquatic life difficult.\n" +
        "- The stomach produces **hydrochloric acid** for digestion. Too much of it causes indigestion, pain and irritation; an **antacid**, a mild base such as **milk of magnesia, Mg(OH)₂**, neutralises the excess.\n" +
        "- **Tooth decay** starts when the pH of the mouth is **below 5.5**. Tooth enamel, **calcium hydroxyapatite** (a crystalline form of calcium phosphate), is the hardest substance in the body; bacteria turn food left in the mouth into acids that corrode it. Basic toothpaste neutralises the acid.\n" +
        "- A bee sting leaves **methanoic acid**; rubbing **baking soda** neutralises it. A nettle sting is soothed by the leaf of the dock plant, which grows beside it.\n" +
        "- When milk sets into curd, lactic acid forms and the **pH falls**.",
      table: {
        columns: ["Where", "The pH fact", "What is done"],
        rows: [
          {
            cells: ["Human body", "Works between pH 7.0 and 7.8", "Kept within this narrow range"],
            pyqExampleId: "b15a7b2f-ea8c-42a2-b308-2ad1172e6274",
          },
          {
            cells: ["Stomach", "Gastric juice (HCl) has pH well below 7", "Excess acid neutralised by an antacid such as Mg(OH)₂"],
            pyqExampleId: "da6c8368-7fc8-4bd5-8451-8e9d9b84ceb1",
          },
          {
            cells: ["Mouth", "Enamel corrodes below pH 5.5", "Clean the mouth after eating; basic toothpaste"],
            noteAmber: "Board 2024 and 2025 asked the pH at which decay begins: pick the only value below 5.5.",
            pyqExampleId: "4b83ee6a-a039-4c67-a721-16ff3b79a4d6",
          },
          {
            cells: ["Rain", "Acid rain is below pH 5.6", "Lowers river pH, harming aquatic life"],
            pyqExampleId: "d86d315c-96f2-497d-979e-6515e97057e6",
          },
          {
            cells: ["Soil", "Plants need a particular pH range", "Acidic soil is treated with quick lime, slaked lime or chalk"],
            pyqExampleId: "4fcb130b-884d-4f1f-b4e1-c6de64c154ee",
          },
          { cells: ["Bee or ant sting", "Injects methanoic acid", "Rub baking soda to neutralise it"] },
          { cells: ["Milk to curd", "Lactic acid forms; pH falls below 6", "Curd tastes sour"] },
        ],
      },
      practiceSet: [
        { prompt: "Fresh milk has pH 6. Will the pH rise or fall as it turns into curd? Why?", answer: "It falls: lactic acid is formed" },
        { prompt: "Give the chemical name of milk of magnesia and say why it is used.", answer: "Magnesium hydroxide, Mg(OH)₂; a mild base that neutralises excess stomach acid" },
        { prompt: "Why does a farmer add slaked lime to a field?", answer: "The soil is too acidic; the base neutralises the excess acid" },
      ],
      pyqExampleId: "454ddafb-2b43-49f0-bb79-b7d8abe93051",
      traps: [
        {
          title: "Mixing up 5.5 and 5.6",
          body: "Tooth decay begins below pH 5.5; rain is acid rain below pH 5.6.",
        },
        {
          title: "Calcium hydroxide as an antacid",
          body: "The antacid the board wants is magnesium hydroxide (milk of magnesia) or baking soda. Slaked lime is not taken as a medicine.",
        },
      ],
    },
  ],
};
