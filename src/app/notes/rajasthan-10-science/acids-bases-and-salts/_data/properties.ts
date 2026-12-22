import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_AB_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Acids and Bases",
  title: "Ions in Water, Acids from Nature, and Neutralisation",
  oneLineDefinition:
    "An acid gives hydrogen ions in water, which is why its solution carries current; many foods and stings owe their sourness or pain to a natural acid; and an acid and a base cancel each other to give a salt and water.",
  whyItMatters:
    "7 questions, every one a one-mark part of Section A. The anion left when HCl dissolves in water was a blank twice (2024, 2026). The acid in curd was a 2024 MCQ and the acid in a nettle sting a 2026 blank. The 2025 paper asked what a glowing bulb proves about an acid solution, and also asked for a drawing of a beaker. The 2023 paper asked for the definition of neutralisation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsab-ions-current",
      name: "What an acid gives in water, and why its solution conducts",
      intuition:
        "An acid shows its acid nature only after it meets water. The water pulls the acid apart into charged pieces called ions. Those moving ions carry electric current through the liquid, so a bulb in the circuit lights up.",
      definition:
        "- In water an acid splits into **H⁺ ions** and a negative ion (the **anion**). H⁺ cannot stay alone: it joins a water molecule as the **hydronium ion, H₃O⁺**.\n" +
        "- HCl gives H⁺ and the **chloride ion, Cl⁻**. HNO₃ gives H⁺ and the nitrate ion, NO₃⁻. H₂SO₄ gives 2H⁺ and the sulphate ion, SO₄²⁻.\n" +
        "- A base gives **OH⁻ ions** in water. NaOH gives Na⁺ and OH⁻.\n" +
        "- **Book activity:** two nails fixed on a cork stand in a 100 mL beaker, joined to a 6 volt battery through a bulb and a switch. With dilute HCl or dilute H₂SO₄ in the beaker, the bulb glows.\n" +
        "- With glucose or alcohol solution the bulb does not glow. They contain hydrogen but give no H⁺ ions, so they are **not acids**.\n" +
        "- Dry HCl gas gives no ions without water, so it does not change the colour of dry litmus paper.\n" +
        "- A **beaker**, the vessel of this activity, is drawn as an open glass cylinder with a flat bottom, straight sides and a small lip at the top for pouring.",
      formula: {
        label: "Hydrochloric acid in water",
        latex: "\\text{HCl}(aq) \\rightarrow \\text{H}^+(aq) + \\text{Cl}^-(aq)",
      },
      authoredExample: {
        prompt: "Nitric acid is dissolved in water. Write the equation for the ions formed, name the anion, and say whether the solution will light a bulb in a circuit.",
        steps: [
          "An acid in water gives H⁺ ions and an anion.",
          "\\(\\text{HNO}_3(aq) \\rightarrow \\text{H}^+(aq) + \\text{NO}_3^-(aq)\\).",
          "The anion is the nitrate ion, NO₃⁻.",
          "The solution holds moving ions, and ions carry current, so the bulb glows.",
        ],
        answer: "HNO₃ → H⁺ + NO₃⁻; the nitrate ion; yes, the bulb glows",
      },
      selfCheckExample: {
        prompt: "How many hydrogen ions does one unit of sulphuric acid give in water, and which anion is left behind?",
        steps: [
          "\\(\\text{H}_2\\text{SO}_4(aq) \\rightarrow 2\\text{H}^+(aq) + \\text{SO}_4^{2-}(aq)\\).",
          "Two hydrogen ions come off, and the sulphate ion remains.",
        ],
        answer: "Two H⁺ ions; the sulphate ion, SO₄²⁻",
      },
      practiceSet: [
        { prompt: "A glucose solution is placed in the bulb circuit. Does the bulb glow? Give the reason.", answer: "No. Glucose gives no ions in water, so no current flows through the solution" },
        { prompt: "Which ion makes a solution basic?", answer: "The hydroxide ion, OH⁻" },
        { prompt: "With what does an H⁺ ion combine in water, and what is the new ion called?", answer: "With a water molecule; it forms the hydronium ion, H₃O⁺" },
      ],
      pyqExampleId: "ba1ba656-e2fd-4c67-87b2-cbeeb89b6f16",
      traps: [
        {
          title: "Writing Cl or Cl₂ for the anion",
          body: "The anion from HCl is the chloride ion, Cl⁻, with its minus sign. Cl is an atom and Cl₂ is chlorine gas; neither earns the blank.",
        },
        {
          title: "Calling glucose an acid because it has hydrogen",
          body: "Having hydrogen is not enough. Only a substance that gives H⁺ ions in water is an acid, and glucose and alcohol give none.",
        },
        {
          title: "Naming the property loosely",
          body: "For the glowing bulb, write the property in full: an aqueous solution of an acid conducts electricity, because it contains ions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsab-sour-nature",
      name: "Natural sources and the acid in each",
      intuition:
        "Sour foods and painful stings are chemistry we meet every day. Each comes from an acid made by a plant, an animal or bacteria, and the board likes to give the source and ask for the acid.",
      definition:
        "- Acids made by living things are **natural acids**. They are weak acids.\n" +
        "- **Nettle** is a wild herb. The stinging hairs on its leaves inject **methanoic acid**, which causes a burning pain. An old remedy is to rub the spot with a leaf of the **dock plant**, which often grows next to the nettle.\n" +
        "- An ant sting also leaves methanoic acid in the skin. A mild base such as baking soda rubbed on the spot gives relief.\n" +
        "- In a blank, write the acid's name in full: \"methanoic acid\" or \"lactic acid\", not just \"acid\".",
      table: {
        columns: ["Source", "Acid present"],
        rows: [
          { cells: ["Curd (sour milk)", "Lactic acid"], pyqExampleId: "9f1a3520-e268-4023-8920-71d255db189c", noteAmber: "Board 2024 MCQ: lactic acid, not oxalic, tartaric or methanoic." },
          { cells: ["Nettle sting, ant sting", "Methanoic acid (formic acid)"] },
          { cells: ["Vinegar", "Acetic acid"] },
          { cells: ["Lemon, orange", "Citric acid"] },
          { cells: ["Tamarind", "Tartaric acid"] },
          { cells: ["Tomato", "Oxalic acid"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the acid that makes a tomato sour.", answer: "Oxalic acid" },
        { prompt: "Which leaf is rubbed on a nettle sting as a traditional remedy?", answer: "A leaf of the dock plant" },
        { prompt: "Lemon juice tastes sour because of which acid?", answer: "Citric acid" },
      ],
      pyqExampleId: "83c1ce26-de47-46e3-a973-d7dd657c339a",
      traps: [
        {
          title: "Tartaric acid put in tomato",
          body: "Tartaric acid is in tamarind. Tomato has oxalic acid. Learn the two as a pair so they do not swap.",
        },
        {
          title: "Acetic acid for a sting",
          body: "A nettle or ant sting leaves methanoic acid. Acetic acid belongs to vinegar.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsab-cancel-out",
      name: "Neutralisation: an acid and a base cancel out",
      intuition:
        "The H⁺ ions of an acid and the OH⁻ ions of a base join to make water. Once they have joined, neither the acid nor the base is left to act, and the remaining ions stay behind as a salt.",
      definition:
        "- **Neutralisation reaction:** an acid reacts with a base to give a **salt and water**.\n" +
        "- **Book activity:** dilute NaOH with two drops of phenolphthalein is pink. Dilute HCl added drop by drop makes the pink colour disappear once all the base is used up.\n" +
        "- A metal oxide also gives a salt and water with an acid: copper oxide dissolves in dilute HCl and the solution turns **blue-green** (copper(II) chloride). So metal oxides are basic.\n" +
        "- In a one-mark definition, name both products and add one balanced example if space allows.",
      formula: {
        label: "Neutralisation in words",
        latex: "\\text{Base} + \\text{Acid} \\rightarrow \\text{Salt} + \\text{Water}",
      },
      authoredExample: {
        prompt: "Slaked lime, Ca(OH)₂, is used to neutralise hydrochloric acid. Write the balanced equation and name the salt.",
        steps: [
          "Base + acid gives salt + water: \\(\\text{Ca(OH)}_2 + \\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O}\\).",
          "CaCl₂ needs two Cl, so take 2HCl. The left side now has 4 H, so take 2H₂O.",
          "\\(\\text{Ca(OH)}_2 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + 2\\text{H}_2\\text{O}\\).",
          "The salt is calcium chloride.",
        ],
        answer: "Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O; calcium chloride",
      },
      selfCheckExample: {
        prompt: "Sodium hydroxide neutralises dilute sulphuric acid. Write the balanced equation and name the salt.",
        steps: [
          "Na₂SO₄ needs two Na, so take 2NaOH.",
          "\\(2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}\\). Four H on each side: balanced.",
        ],
        answer: "2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O; sodium sulphate",
      },
      practiceSet: [
        { prompt: "Phenolphthalein in sodium hydroxide solution is pink. What happens to the colour when enough dilute HCl is added, and why?", answer: "The pink colour goes, because the acid has neutralised all the base" },
        { prompt: "Name the salt formed when potassium hydroxide reacts with hydrochloric acid.", answer: "Potassium chloride, KCl (with water)" },
        { prompt: "Copper oxide is stirred into dilute hydrochloric acid. What colour does the solution become?", answer: "Blue-green, because copper(II) chloride forms" },
      ],
      pyqExampleId: "49ccd2d0-dd6c-4576-8155-e167e22b6895",
      traps: [
        {
          title: "Leaving water out of the definition",
          body: "An acid and a base give a salt AND water. A definition that names only the salt is incomplete.",
        },
        {
          title: "Unbalanced example equation",
          body: "Count each atom on both sides before you finish. With a base like Ca(OH)₂, the acid and the water both need a 2 in front.",
        },
      ],
    },
  ],
};
