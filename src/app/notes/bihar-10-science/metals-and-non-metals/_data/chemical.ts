import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MN_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Metals",
  title: "Metals with Oxygen: Basic, Amphoteric and Acidic Oxides",
  oneLineDefinition:
    "Metals combine with oxygen to form oxides that are basic, a few of them amphoteric, while non-metals give acidic or neutral oxides, and the oxides of very reactive metals dissolve in water to give alkalis.",
  whyItMatters:
    "2 questions, both MCQs on oxides. In 2024 the paper described an element whose oxide has a high melting point and dissolves in water (calcium); in 2025 it asked which of four oxides is the most basic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsmn-burn-in-air",
      name: "How metals react with oxygen",
      intuition:
        "Not every metal reacts with air in the same way. Sodium catches fire on its own, iron only sparkles as fine filings in a flame, copper merely turns black on heating, and gold stays bright for ever. The difference is how reactive each metal is.",
      definition:
        "- **Metal + oxygen → metal oxide.**\n" +
        "- **Potassium and sodium** react so vigorously that they **catch fire** in the open, so they are **kept under kerosene**.\n" +
        "- **Magnesium, aluminium, zinc and lead** get a thin **protective oxide layer** at ordinary temperature.\n" +
        "- **Iron** does not burn on heating, but **iron filings** burn vigorously in a flame. **Copper** does not burn; hot copper gets a **black coat of copper(II) oxide**.\n" +
        "- **Silver and gold** do not react with oxygen even at high temperatures.\n" +
        "- The oxides of reactive metals such as sodium, potassium and calcium **dissolve in water to form alkalis**. These ionic oxides have **high melting points**.",
      formula: {
        label: "Sodium with oxygen, and its oxide with water",
        latex: "4\\text{Na} + \\text{O}_2 \\rightarrow 2\\text{Na}_2\\text{O};\\quad \\text{Na}_2\\text{O} + \\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH}",
      },
      authoredExample: {
        prompt: "A small piece of sodium is burnt in oxygen and its white product is then dissolved in water. Write the two balanced equations and say how the solution affects red litmus.",
        steps: [
          "With oxygen: \\(4\\text{Na} + \\text{O}_2 \\rightarrow 2\\text{Na}_2\\text{O}\\). Check: Na 4 = 4, O 2 = 2.",
          "With water: \\(\\text{Na}_2\\text{O} + \\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH}\\). Check: Na 2 = 2, O 2 = 2, H 2 = 2.",
          "Sodium hydroxide is an alkali, so red litmus turns blue.",
        ],
        answer: "4Na + O₂ → 2Na₂O; Na₂O + H₂O → 2NaOH; red litmus turns blue",
      },
      selfCheckExample: {
        prompt: "Why do silver and gold ornaments stay bright when heated in a flame, while a copper wire turns black?",
        steps: [
          "Silver and gold are among the least reactive metals and do not combine with oxygen even when hot.",
          "Copper is more reactive: hot copper combines with oxygen and forms black copper(II) oxide.",
        ],
        answer: "Silver and gold do not react with oxygen; copper forms a black layer of copper(II) oxide",
      },
      practiceSet: [
        { prompt: "Why are potassium and sodium kept under kerosene?", answer: "They react so strongly with oxygen that they catch fire in the open air" },
        { prompt: "What protects the surface of aluminium from further reaction with air?", answer: "A thin layer of aluminium oxide" },
        { prompt: "What do the oxides of very reactive metals give when dissolved in water?", answer: "Alkalis (soluble bases)" },
      ],
      pyqExampleId: "0d4d9f52-32eb-48a8-b291-303c6c21cfd0",
      traps: [
        {
          title: "Choosing a non-metal for a high-melting soluble oxide",
          body: "Carbon and silicon are not metals. An oxide that has a high melting point and dissolves in water to give an alkali comes from a reactive metal such as calcium. Iron's oxide does not dissolve in water.",
        },
        {
          title: "Storing sodium under water",
          body: "Kerosene keeps both air and moisture away from sodium. Sodium is never stored under water, because it reacts violently with water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsmn-oxide-nature",
      name: "Which oxides are basic, amphoteric, acidic or neutral",
      intuition:
        "Put an oxide's element on the metal side or the non-metal side and you know most of its behaviour. The more reactive the metal, the more strongly basic its oxide; two metal oxides sit in the middle and react both ways.",
      definition:
        "- **Metal oxides are basic:** they react with acids to give a salt and water.\n" +
        "- **Amphoteric oxides** react with **both acids and bases** to give a salt and water. NCERT's examples are **aluminium oxide (Al₂O₃)** and **zinc oxide (ZnO)**.\n" +
        "- **Non-metal oxides** are **acidic** (sulphur dioxide, carbon dioxide, nitrogen dioxide) or **neutral** (carbon monoxide).\n" +
        "- The oxide of a **very reactive metal** (sodium, potassium) is the **most strongly basic**.\n" +
        "- Litmus test: a basic oxide's solution turns red litmus **blue**; an acidic oxide's solution turns blue litmus **red**.",
      table: {
        columns: ["Oxide", "Element is", "Nature"],
        rows: [
          {
            cells: ["Sodium oxide, Na₂O", "A very reactive metal", "Strongly basic, gives NaOH with water"],
            noteAmber: "Board 2025 asked the most basic of SO₂, Na₂O, Al₂O₃ and NO₂.",
          },
          { cells: ["Calcium oxide, CaO", "A reactive metal", "Basic, gives Ca(OH)₂ with water"] },
          { cells: ["Magnesium oxide, MgO", "A metal", "Basic"] },
          { cells: ["Aluminium oxide, Al₂O₃", "A metal", "Amphoteric"] },
          { cells: ["Zinc oxide, ZnO", "A metal", "Amphoteric"] },
          { cells: ["Sulphur dioxide, SO₂", "A non-metal", "Acidic"] },
          { cells: ["Carbon dioxide, CO₂", "A non-metal", "Acidic"] },
          { cells: ["Carbon monoxide, CO", "A non-metal", "Neutral"] },
        ],
      },
      practiceSet: [
        { prompt: "What is an amphoteric oxide? Give one example.", answer: "A metal oxide that reacts with both acids and bases to give salt and water, for example zinc oxide" },
        { prompt: "Is the oxide of sulphur acidic or basic? What does its solution do to blue litmus?", answer: "Acidic; it turns blue litmus red" },
        { prompt: "Name a neutral oxide.", answer: "Carbon monoxide, CO" },
      ],
      pyqExampleId: "1745d19c-23a0-45b0-9e8e-7454d7f53a65",
      traps: [
        {
          title: "Aluminium oxide as the most basic",
          body: "Al₂O₃ is a metal oxide, but it is amphoteric, so it is less basic than the oxide of a very reactive metal like sodium.",
        },
        {
          title: "Every non-metal oxide is acidic",
          body: "Most are, but carbon monoxide is neutral. Write \"acidic or neutral\" for non-metal oxides.",
        },
      ],
    },
  ],
};
