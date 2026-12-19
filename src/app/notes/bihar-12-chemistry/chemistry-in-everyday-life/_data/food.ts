import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CE_FOOD_NOTE: SubtopicNote = {
  subtopicName: "Chemicals in Food",
  title: "Chemicals in Food: Preservatives, Sweeteners and Antioxidants",
  oneLineDefinition:
    "Preservatives (salt, sugar, sodium benzoate) stop microbes spoiling food; artificial sweeteners (saccharin, aspartame) taste sweet with little or no calories; antioxidants (vitamin E, citric acid, BHT, BHA) slow the oxidation of fats.",
  whyItMatters:
    "6 questions: three from 2023, one from 2025 and two from 2026. Short answers ask what preservatives are (2023) and what artificial sweeteners are (2026). The MCQs ask which substances are antioxidants (2023 and 2026), what saccharin is (2023), and the source of fats (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcce-preservatives",
      name: "Preservatives and artificial sweeteners",
      intuition:
        "A preservative makes food a bad home for bacteria and fungi. An artificial sweetener fools the tongue: it tastes sweet but the body cannot get energy from it, which is why diabetics use it.",
      definition:
        "- **Preservatives:** prevent spoilage by stopping the growth of microbes: table salt, sugar, vegetable oil, **sodium benzoate**, salts of sorbic and propanoic acid.\n" +
        "- **Artificial sweeteners:** sweet, little or no calories; useful for diabetics.\n" +
        "- **Saccharin:** about 550 times as sweet as cane sugar; passes out unchanged in urine. It is not a sugar.\n" +
        "- **Aspartame:** about 100 times; unstable at cooking temperature, so used in cold drinks. **Sucralose:** about 600 times, stable when cooked. **Alitame:** about 2000 times.",
      table: {
        columns: ["Sweetener", "Sweetness (cane sugar = 1)", "Note"],
        rows: [
          { cells: ["Saccharin", "550", "First popular sweetener"] },
          { cells: ["Aspartame", "100", "Breaks down on cooking"] },
          { cells: ["Sucralose", "600", "Stable when cooked"] },
          { cells: ["Alitame", "2000", "Hard to control sweetness"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is aspartame used only in cold foods?", answer: "It breaks down at cooking temperature" },
        { prompt: "Name a preservative that is a salt of benzoic acid.", answer: "Sodium benzoate" },
        { prompt: "Which artificial sweetener is the sweetest of these: saccharin, aspartame, alitame?", answer: "Alitame" },
      ],
      pyqExampleId: "19e44ebd-b07f-4a13-a6b0-5e4d4b9f5215",
      traps: [
        {
          title: "Saccharin as a sugar",
          body: "Saccharin is a synthetic sweetening agent, not a sugar (carbohydrate). It gives no calories.",
        },
        {
          title: "Sodium nitrite as an antioxidant",
          body: "Sodium nitrite is a meat PRESERVATIVE. Antioxidants slow fat oxidation; citric acid is one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcce-antioxidants",
      name: "Antioxidants and fats in food",
      intuition:
        "Fats go rancid when air oxidises them. An antioxidant reacts with the oxidising species first, or locks up the metal traces that speed the oxidation, and so protects the fat.",
      definition:
        "- **Antioxidants:** slow oxidation of food (rancidity of fats): **vitamin E** (natural), **citric acid**, lecithin, BHT (butylated hydroxytoluene), BHA (butylated hydroxyanisole), SO₂ and sulphites in wine and juices.\n" +
        "- Citric acid also binds traces of metal ions that catalyse oxidation.\n" +
        "- **Fats and oils:** triglycerides (esters of glycerol and fatty acids); milk, butter and cheese are all sources.",
      table: {
        columns: ["Antioxidant", "Where used"],
        rows: [
          { cells: ["Vitamin E", "Natural, in vegetable oils"] },
          { cells: ["Citric acid", "Fats, oils, juices"] },
          { cells: ["BHT, BHA", "Butter, oils"] },
          { cells: ["SO₂, sulphites", "Wine, beer, juices"] },
        ],
      },
      practiceSet: [
        { prompt: "What does BHT stand for?", answer: "Butylated hydroxytoluene" },
        { prompt: "What chemically are fats and oils?", answer: "Triglycerides: esters of glycerol and fatty acids" },
        { prompt: "What is the natural antioxidant in vegetable oils?", answer: "Vitamin E" },
      ],
      pyqExampleId: "734fe231-c080-48f9-bdc7-f43b0c327261",
      traps: [
        {
          title: "Picking only vitamin E",
          body: "Lecithin and citric acid are antioxidants too, so when all three are offered the answer is 'All of these'.",
        },
        {
          title: "Butter alone as the fat source",
          body: "Milk and cheese also carry fat. When the options are milk, butter, cheese and 'all of these', take all.",
        },
      ],
    },
  ],
};
