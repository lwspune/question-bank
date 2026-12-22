import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_AB_PH_NOTE: SubtopicNote = {
  subtopicName: "pH Scale and its Importance",
  title: "The pH Scale and Why pH Matters",
  oneLineDefinition:
    "pH is a number from 0 to 14 that shows how acidic or basic a solution is; living things, soil, teeth and rivers each need the right pH.",
  whyItMatters:
    "4 questions. Three are MCQs: the pH range our body works in (2024), whether ammonium chloride solution is acidic (2024) and the likely pH of a liquid that turns blue litmus red (2026). The 2026 paper also asked, as a written answer, what pH is and why it matters in daily life.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsab-reading-ph",
      name: "Reading the pH scale",
      intuition:
        "The pH scale is like a number line for acid and base strength. Seven sits in the middle. The further below seven, the stronger the acid; the further above seven, the stronger the base.",
      definition:
        "- **pH** is a scale for measuring the **hydrogen ion concentration** of a solution. The p stands for \"potenz\", German for power.\n" +
        "- It runs from **0** (very acidic) to **14** (very basic). A **neutral** solution has pH **7**.\n" +
        "- **Below 7:** acidic. The lower the pH, the more H⁺ ions and the stronger the acid.\n" +
        "- **Above 7:** basic (alkaline). The higher the pH, the more OH⁻ ions and the stronger the base.\n" +
        "- pH is found with **universal indicator**, a mixture of several indicators that shows a different colour at each pH.\n" +
        "- A salt of a **strong acid and a weak base**, such as ammonium chloride (from HCl and NH₄OH), gives an **acidic** solution.",
      table: {
        columns: ["pH", "Nature", "Example"],
        rows: [
          { cells: ["Near 0", "Very strongly acidic", "1 M hydrochloric acid"] },
          { cells: ["Between 0 and 7", "Acidic, weaker as the pH rises", "Lemon juice, vinegar, coffee"] },
          { cells: ["7", "Neutral", "Pure water, common salt solution"] },
          { cells: ["Below 7 (a salt solution)", "Acidic", "Ammonium chloride solution"], pyqExampleId: "131bef90-4fd9-4b8d-a22b-efffe39ed009", noteAmber: "Board 2024 asked the nature of ammonium chloride solution: acidic." },
          { cells: ["Between 7 and 14", "Basic, stronger as the pH rises", "Baking soda solution, milk of magnesia"] },
          { cells: ["Near 14", "Very strongly basic", "1 M sodium hydroxide solution"] },
        ],
      },
      practiceSet: [
        { prompt: "A solution has pH 2 and another has pH 6. Which has more hydrogen ions?", answer: "The solution of pH 2" },
        { prompt: "What colour does red litmus take in a solution of pH 12?", answer: "Blue, because the solution is basic" },
        { prompt: "What is the pH of pure water?", answer: "7" },
      ],
      pyqExampleId: "1a9ea2b2-79da-40f8-98ae-f03f7d20cb94",
      traps: [
        {
          title: "Higher pH means more acid",
          body: "It is the other way round. A lower pH means more H⁺ ions and a stronger acid; a higher pH means a stronger base.",
        },
        {
          title: "Every salt solution is neutral",
          body: "Only a salt of a strong acid and a strong base, such as NaCl, is neutral. Ammonium chloride gives an acidic solution and sodium carbonate a basic one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsab-ph-in-life",
      name: "pH in our body, soil, teeth and rivers",
      intuition:
        "Living things are fussy about pH. A small change in the pH of blood, the mouth, the soil or a river can harm the life that depends on it. This is why the board asks for the importance of pH as a list of examples.",
      definition:
        "- **Our body** works within the pH range **7.0 to 7.8**. Living organisms survive only within a narrow range of pH.\n" +
        "- **Digestion:** the stomach makes hydrochloric acid. During indigestion it makes too much, which causes pain. An **antacid**, a mild base such as milk of magnesia (magnesium hydroxide), neutralises the extra acid.\n" +
        "- **Tooth decay** starts when the pH of the mouth falls **below 5.5**. Bacteria break down sugar and food left in the mouth into acids, which attack tooth enamel. Toothpaste is basic and neutralises the acid.\n" +
        "- **Soil:** plants grow best in soil of a particular pH. Acidic soil is treated with quick lime or slaked lime.\n" +
        "- **Stings:** a bee sting leaves an acid; a mild base like baking soda rubbed on it gives relief. A nettle sting is treated by rubbing the leaf of the dock plant.\n" +
        "- **Acid rain** has a pH **below 5.6**. Flowing into rivers, it lowers their pH and aquatic life finds it hard to survive.\n" +
        "- For \"what is pH and its importance\", write the definition first, then three or four of these points.",
      table: {
        columns: ["Where", "pH fact", "What it means"],
        rows: [
          { cells: ["Human body", "Works within 7.0 to 7.8", "Living things survive only in a narrow pH range"] },
          { cells: ["Mouth", "Decay starts below 5.5", "Basic toothpaste neutralises the acid"], pyqExampleId: "b818ca7c-1260-4b90-ac87-b82310d8db8f", noteAmber: "Board 2026 asked what pH is and its importance in daily life." },
          { cells: ["Stomach", "Too much HCl in indigestion", "An antacid such as milk of magnesia neutralises it"] },
          { cells: ["Rain", "Acid rain is below 5.6", "Lowers river pH and harms aquatic life"] },
          { cells: ["Soil", "Too acidic for some crops", "Treated with quick lime or slaked lime"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is toothpaste basic?", answer: "So that it neutralises the acid formed in the mouth and prevents tooth decay" },
        { prompt: "Name a mild base used as an antacid.", answer: "Milk of magnesia, magnesium hydroxide" },
        { prompt: "What does a farmer add to soil that is too acidic?", answer: "Quick lime (calcium oxide) or slaked lime (calcium hydroxide)" },
      ],
      pyqExampleId: "025be1d8-9e3a-4f46-a0d2-d7dcfaf5774e",
      traps: [
        {
          title: "Giving one exact pH for the body",
          body: "The body works within a narrow range of pH, on the slightly basic side of neutral, not at one single value. Learn the range as two numbers.",
        },
        {
          title: "Calling any rain with pH below 7 acid rain",
          body: "Acid rain has a pH below 5.6. Write that limit when the question asks what acid rain is.",
        },
        {
          title: "Importance with no definition",
          body: "\"What is pH?\" is half of the question. Define it as the scale of hydrogen ion concentration from 0 to 14 before listing its uses.",
        },
      ],
    },
  ],
};
