import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_AB_PH_NOTE: SubtopicNote = {
  subtopicName: "pH Scale and its Importance",
  title: "The pH Scale, Tooth Decay, Antacids and Acid Rain",
  oneLineDefinition:
    "The pH scale from 0 to 14 tells how acidic or basic a solution is, and pH explains tooth decay, the use of antacids and acid rain.",
  whyItMatters:
    "6 questions, at least one every year. Acid rain is asked twice: when it occurs, with its reason and effects (2024), and what it is (2026). The papers also asked how tooth decay happens and how to stop it (2023), what the pH scale is (2026), the pH of a solution that turns blue litmus red (2025 MCQ), and which medicine treats indigestion (2024 MCQ).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsab-ph-number",
      name: "The pH scale",
      intuition:
        "Litmus only says acid or base. It cannot say how strong. The pH scale gives a number: the more hydrogen ions a solution holds, the smaller its pH.",
      definition:
        "- The **pH scale** measures the **hydrogen ion concentration** of a solution. It runs from **0 to 14**. The p comes from potenz, German for power.\n" +
        "- **pH 7:** neutral, like pure water.\n" +
        "- **pH less than 7:** acidic. The lower the pH, the stronger the acid.\n" +
        "- **pH more than 7:** basic. The higher the pH, the stronger the base.\n" +
        "- **Universal indicator** is a mixture of indicators. It shows a different colour at each pH, so it is used to find pH.",
      formula: {
        label: "Reading a pH value",
        latex: "\\text{pH} < 7: \\text{acidic} \\qquad \\text{pH} = 7: \\text{neutral} \\qquad \\text{pH} > 7: \\text{basic}",
      },
      authoredExample: {
        prompt: "Four solutions have pH 2, 6, 9 and 13. Which is the strongest acid, which is a weak base, and which one turns red litmus blue most strongly?",
        steps: [
          "Below 7 is acidic, and the lowest pH is the strongest acid: pH 2.",
          "pH 6 is a weak acid, so it is not a base.",
          "Above 7 is basic. pH 9 is only a little above 7, so it is a weak base.",
          "pH 13 is the strongest base, so it turns red litmus blue most strongly.",
        ],
        answer: "Strongest acid pH 2; weak base pH 9; strongest base pH 13",
      },
      selfCheckExample: {
        prompt: "Soap solution turns red litmus blue. Is its pH 3, 7 or 11? Give a reason.",
        steps: [
          "Red litmus turns blue in a base.",
          "A base has pH more than 7, and only 11 is more than 7.",
        ],
        answer: "pH 11, because the solution is basic",
      },
      practiceSet: [
        { prompt: "What is the pH of a neutral solution?", answer: "7" },
        { prompt: "Which solution has more hydrogen ions: one of pH 3 or one of pH 5?", answer: "The solution of pH 3" },
        { prompt: "What is universal indicator?", answer: "Several indicators mixed together; it takes a different colour at each pH, so it shows the pH number" },
      ],
      pyqExampleId: "c043946f-72d4-451a-8190-606cd43a3e57",
      traps: [
        {
          title: "Higher pH taken as a stronger acid",
          body: "A smaller pH number means more H⁺ ions, so a stronger acid: pH 1 is more acidic than pH 4.",
        },
        {
          title: "Defining pH without the range",
          body: "A one-sentence answer needs both: it measures hydrogen ion concentration, and it runs from 0 to 14 with 7 as neutral.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsab-ph-body",
      name: "pH in our body: digestion and teeth",
      intuition:
        "Our body works well only in a narrow range of pH. When an acid builds up in the stomach or the mouth, it causes pain or decay, and the cure is a mild base that neutralises the extra acid.",
      definition:
        "- Our body works within a pH range of **7.0 to 7.8**.\n" +
        "- **Hydrochloric acid** made in the stomach helps us digest food. When there is too much of it, we feel pain and irritation (indigestion).\n" +
        "- An **antacid** is a mild base, such as **milk of magnesia** (magnesium hydroxide). It neutralises the extra acid.\n" +
        "- **Tooth decay:** bacteria break down sugar and bits of food left in the mouth and make acids. Once the mouth's pH drops **below 5.5**, the enamel starts to be eaten away.\n" +
        "- Tooth enamel is made of calcium hydroxyapatite (a form of calcium phosphate), the hardest substance in the body. It does not dissolve in water but is corroded by acid.\n" +
        "- **Prevention:** clean the mouth after eating, and use toothpaste, which is generally basic and neutralises the acid.",
      table: {
        columns: ["Problem", "Cause", "Remedy"],
        rows: [
          { cells: ["Indigestion", "Too much hydrochloric acid in the stomach", "An antacid, a mild base such as milk of magnesia"], pyqExampleId: "76347d51-4a0f-463a-8c9d-f82611c5d00d", noteAmber: "Board 2024 MCQ: an antacid, not an antibiotic or an analgesic." },
          { cells: ["Tooth decay", "Acid made by mouth bacteria drops the pH below 5.5", "Clean the mouth after eating; use basic toothpaste"] },
          { cells: ["Bee or ant sting", "Methanoic acid left in the skin", "Rub a mild base such as baking soda"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the acid made by our stomach.", answer: "Hydrochloric acid" },
        { prompt: "Why is toothpaste basic?", answer: "So that it neutralises the acid made by bacteria in the mouth and stops tooth decay" },
        { prompt: "Within what pH range does our body work?", answer: "7.0 to 7.8" },
      ],
      pyqExampleId: "37b62442-46ff-4ad3-a855-3fa973db9a53",
      traps: [
        {
          title: "Mixing up 5.5 and 5.6",
          body: "Tooth decay starts below pH 5.5. Rain below pH 5.6 is acid rain. Keep the two numbers apart.",
        },
        {
          title: "Leaving out the bacteria",
          body: "A tooth decay answer must say who makes the acid: bacteria acting on sugar and food left in the mouth.",
        },
        {
          title: "Antacid confused with antibiotic",
          body: "An antibiotic kills germs and an analgesic relieves pain. Only an antacid neutralises stomach acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsab-acid-rain",
      name: "Acid rain",
      intuition:
        "When smoke from burning fuels mixes into the air, its gases dissolve in rain drops and make acids. The rain then falls with a low pH and harms the rivers it flows into.",
      definition:
        "- **Acid rain:** rain water whose pH is **less than 5.6**.\n" +
        "- It forms when oxides of sulphur and nitrogen, given out when coal, petrol and diesel burn, dissolve in rain water and form acids.\n" +
        "- When acid rain flows into rivers, it lowers the pH of the river water and aquatic life finds it hard to survive.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["When it occurs", "When the pH of rain water falls below 5.6"] },
          { cells: ["Reason", "Oxides of sulphur and nitrogen from burning fuels dissolve in rain water and form acids"] },
          { cells: ["Effect on water", "Lowers the pH of rivers and lakes, so fish and other aquatic life struggle to survive"], pyqExampleId: "5e1769fc-9ad5-4696-a538-fe9ccac7af9f", noteAmber: "Board 2024 asked when it occurs, its reason and its effects." },
        ],
      },
      practiceSet: [
        { prompt: "Below what pH is rain water called acid rain?", answer: "Below pH 5.6" },
        { prompt: "Name the two kinds of gases that cause acid rain.", answer: "Oxides of sulphur and oxides of nitrogen" },
        { prompt: "How does acid rain harm fish in a river?", answer: "It lowers the pH of the river water, and aquatic life cannot survive easily at low pH" },
      ],
      pyqExampleId: "cc9bb31a-c1da-4300-ab05-b21badb3fc52",
      traps: [
        {
          title: "Saying any rain below pH 7 is acid rain",
          body: "The number in the definition is 5.6, not 7. Write \"rain water with pH less than 5.6\".",
        },
        {
          title: "A reason with no gas named",
          body: "\"Pollution\" alone is too vague for the reason. Name the oxides of sulphur and nitrogen and say they come from burning fuels.",
        },
      ],
    },
  ],
};
