import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_AB_METALS_NOTE: SubtopicNote = {
  subtopicName: "Reactions with Metals and Carbonates",
  title: "How Acids React with Metals and Carbonates",
  oneLineDefinition:
    "An acid attacks a reactive metal and gives a salt and hydrogen gas, and it reacts with a carbonate or hydrogencarbonate to give a salt, water and carbon dioxide.",
  whyItMatters:
    "1 question: the 2024 paper asked why curd and sour substances should not be kept in brass and copper vessels. The same reactions explain the hydrogen and carbon dioxide tests, so learn both together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsab-acid-metal-vessels",
      name: "Acid with a metal, and why sour food spoils in metal pots",
      intuition:
        "Put a reactive metal in a dilute acid and the metal slowly eats into the acid, taking the place of its hydrogen. A salt is left in the liquid and hydrogen bubbles out. The same kind of attack goes on when sour food sits in a metal pot.",
      definition:
        "- **Acid + metal → salt + hydrogen gas.**\n" +
        "- **Test for hydrogen:** bring a burning candle near the gas. It burns with a **pop** sound.\n" +
        "- Curd, buttermilk, pickles and lemon juice are sour because they contain acids.\n" +
        "- **Brass** is an alloy of copper and zinc. Zinc reacts with acids, and copper is slowly attacked by acids in moist air. The salts formed dissolve in the food.\n" +
        "- These copper and zinc salts are poisonous, so the food becomes unsafe to eat. Sour food is kept in glass, steel or earthen pots instead.",
      formula: {
        label: "Acid with a metal",
        latex: "\\text{Metal} + \\text{Acid} \\rightarrow \\text{Salt} + \\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Iron filings are added to dilute sulphuric acid. Name the gas given off, write the balanced equation and give the test for the gas.",
        steps: [
          "Iron is more reactive than hydrogen, so it pushes hydrogen out of the acid.",
          "\\(\\text{Fe}(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{H}_2(g)\\). One Fe, two H, one SO₄ on each side: it is balanced.",
          "The salt is iron(II) sulphate; the gas is hydrogen.",
          "Test: a burning candle brought near the gas makes a pop sound.",
        ],
        answer: "Hydrogen; Fe + H₂SO₄ → FeSO₄ + H₂; pop sound with a burning candle",
      },
      selfCheckExample: {
        prompt: "Why is pickle stored in a glass jar and not in a brass pot? Give the reason in two points.",
        steps: [
          "Pickle is sour, so it contains acid.",
          "The acid reacts with the zinc and copper of brass and forms poisonous salts that mix into the pickle. Glass does not react with the acid.",
        ],
        answer: "The acid in pickle reacts with brass and forms poisonous salts; glass does not react",
      },
      practiceSet: [
        { prompt: "Name the gas formed when magnesium ribbon is put in dilute hydrochloric acid.", answer: "Hydrogen gas" },
        { prompt: "Which two metals make up brass?", answer: "Copper and zinc" },
        { prompt: "What sound does hydrogen make when a burning candle is brought near it?", answer: "A pop sound" },
      ],
      pyqExampleId: "1047f9b2-3b17-4944-a62a-6a143aa4a919",
      traps: [
        {
          title: "Answering \"the food tastes bad\"",
          body: "Taste is not the reason the board wants. Write that the acid reacts with the metal and forms poisonous compounds that harm health.",
        },
        {
          title: "Forgetting what brass is",
          body: "Name brass as an alloy of copper and zinc. Without it, the examiner cannot see why brass reacts at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsab-carbonate-fizz",
      name: "Acid with a carbonate or hydrogencarbonate",
      intuition:
        "Squeeze lemon juice on washing soda and it fizzes. Every carbonate and hydrogencarbonate fizzes like this with an acid, because carbon dioxide gas is set free.",
      definition:
        "- **Acid + metal carbonate → salt + water + carbon dioxide.**\n" +
        "- **Acid + metal hydrogencarbonate → salt + water + carbon dioxide.**\n" +
        "- **Test for carbon dioxide:** pass the gas through lime water. It turns **milky** because white calcium carbonate forms.\n" +
        "- Chalk, marble and limestone are the same compound, calcium carbonate, CaCO₃.",
      formula: {
        label: "Washing soda with dilute sulphuric acid",
        latex: "\\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "Chalk powder is added to dilute nitric acid. Write the balanced equation and say how you would show the gas is carbon dioxide.",
        steps: [
          "Chalk is calcium carbonate, CaCO₃.",
          "Skeletal: \\(\\text{CaCO}_3 + \\text{HNO}_3 \\rightarrow \\text{Ca(NO}_3)_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "Ca(NO₃)₂ has two NO₃, so take 2HNO₃: \\(\\text{CaCO}_3 + 2\\text{HNO}_3 \\rightarrow \\text{Ca(NO}_3)_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "Bubble the gas through lime water. Lime water turning milky proves the gas is carbon dioxide.",
        ],
        answer: "CaCO₃ + 2HNO₃ → Ca(NO₃)₂ + H₂O + CO₂; lime water turns milky",
      },
      practiceSet: [
        { prompt: "Name the three products when sodium hydrogencarbonate reacts with an acid.", answer: "A sodium salt, water and carbon dioxide" },
        { prompt: "Which gas turns lime water milky?", answer: "Carbon dioxide" },
      ],
      traps: [
        {
          title: "Saying a carbonate gives hydrogen",
          body: "A carbonate with an acid gives carbon dioxide, not hydrogen. Hydrogen comes from an acid with a metal.",
        },
        {
          title: "Leaving water out of the equation",
          body: "The products are a salt, carbon dioxide AND water. Drop the H₂O and the H atoms on the two sides never match.",
        },
      ],
    },
  ],
};
