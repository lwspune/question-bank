import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_AB_PH_NOTE: SubtopicNote = {
  subtopicName: "pH Scale and its Importance",
  title: "The pH Scale and pH in Daily Life",
  oneLineDefinition:
    "The pH scale from 0 to 14 measures how acidic or basic a solution is, and a narrow pH range matters for our body, our teeth, digestion, soil and rain.",
  whyItMatters:
    "18 questions, nine in each year. A short note on pH or the pH scale is asked five times, and a short note on the importance of pH in daily life twice (2025 and 2026). The MCQs ask the pH of pure water or a neutral solution, of a solution that turns red litmus blue, of an acid, of dilute NaOH, of acid rain, and which acid tomato contains.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsab-ph-scale",
      name: "The pH scale",
      intuition:
        "Strong and weak acids both turn litmus red, so litmus cannot say how strong an acid is. The pH scale gives a number instead: the more hydrogen ions in the solution, the lower its pH.",
      definition:
        "- **pH** measures the hydrogen ion concentration of a solution. The p stands for potenz, German for power.\n" +
        "- The scale runs from **0** (very acidic) to **14** (very basic).\n" +
        "- **pH 7:** neutral, as pure water. **Below 7:** acidic; the lower the pH, the stronger the acid. **Above 7:** basic; the higher the pH, the stronger the base.\n" +
        "- More H⁺ ions means a lower pH.\n" +
        "- pH is measured with **universal indicator**, a mixture of indicators that shows a different colour at each pH.",
      formula: {
        label: "Reading the pH scale",
        latex: "\\text{pH} < 7 \\;\\text{acidic},\\quad \\text{pH} = 7 \\;\\text{neutral},\\quad \\text{pH} > 7 \\;\\text{basic}",
      },
      authoredExample: {
        prompt: "Solutions P, Q, R and S have pH 9, 3, 7 and 12. Which is neutral, which is most acidic, and which is most basic? Arrange them in increasing order of H⁺ ion concentration.",
        steps: [
          "pH 7 is neutral, so R is neutral.",
          "The lowest pH is the strongest acid: Q (pH 3) is most acidic.",
          "The highest pH is the strongest base: S (pH 12) is most basic.",
          "More H⁺ means lower pH, so increasing H⁺ concentration runs from the highest pH to the lowest: S, P, R, Q.",
        ],
        answer: "R neutral; Q most acidic; S most basic; S < P < R < Q",
      },
      practiceSet: [
        { prompt: "A solution turns blue litmus red. Is its pH more or less than 7?", answer: "Less than 7: it is acidic" },
        { prompt: "What is universal indicator?", answer: "A mixture of indicators that shows different colours at different pH values" },
        { prompt: "Which has the higher H⁺ concentration: a solution of pH 2 or one of pH 5?", answer: "The solution of pH 2" },
      ],
      pyqExampleId: "7a57fe67-7adf-41ab-8d6a-453b490a2f0d",
      traps: [
        {
          title: "Thinking a higher pH means a stronger acid",
          body: "It is the other way round: the lower the pH, the stronger the acid. pH 2 is more acidic than pH 5.",
        },
        {
          title: "Increasing versus decreasing order",
          body: "When a question asks for increasing acidic strength, start from the HIGHEST pH and end at the lowest. Read the order the question asks before matching an option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsab-ph-daily",
      name: "Importance of pH in daily life",
      intuition:
        "Living things work only within a small window of pH. A little too acidic and teeth decay, stomachs ache and fish die in lakes. Many everyday cures are simply a mild base meeting an unwanted acid.",
      definition:
        "- Our body works within a pH range of **7.0 to 7.8**.\n" +
        "- Rain water with pH **less than 5.6** is called **acid rain**; in rivers it makes survival hard for aquatic life.\n" +
        "- The stomach makes hydrochloric acid to help digestion. Too much acid causes pain; an **antacid** (a mild base such as milk of magnesia) neutralises it.\n" +
        "- **Tooth decay** starts when the pH in the mouth falls below **5.5**; bacteria make acids from food left in the mouth. Basic toothpaste neutralises them.\n" +
        "- Plants need soil of a particular pH to grow well.\n" +
        "- A bee sting or a nettle leaf injects **methanoic acid**; rubbing a mild base such as baking soda gives relief.",
      table: {
        columns: ["Natural source", "Acid in it"],
        rows: [
          { cells: ["Vinegar", "Acetic acid"] },
          { cells: ["Orange, lemon", "Citric acid"] },
          { cells: ["Tamarind", "Tartaric acid"] },
          { cells: ["Tomato", "Oxalic acid"] },
          { cells: ["Sour milk (curd)", "Lactic acid"] },
          { cells: ["Ant sting, nettle sting", "Methanoic acid"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does tooth decay start when the pH in the mouth falls below 5.5?", answer: "Tooth enamel is corroded at that acidity; bacteria make the acid from food left in the mouth" },
        { prompt: "Which acid is in curd?", answer: "Lactic acid" },
        { prompt: "What is the pH range in which our body works?", answer: "7.0 to 7.8" },
      ],
      pyqExampleId: "c00b56cb-67a4-4215-b3d0-753214765dc0",
      traps: [
        {
          title: "Mixing up 5.5 and 5.6",
          body: "5.5 is the pH in the mouth at which tooth decay starts. 5.6 is the pH below which rain is called acid rain.",
        },
        {
          title: "Swapping the natural acids",
          body: "Tamarind has tartaric acid and tomato has oxalic acid. These two are the pair most often swapped in MCQs.",
        },
      ],
    },
  ],
};
