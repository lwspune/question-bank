import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_NITRIC_NOTE: SubtopicNote = {
  subtopicName: "Nitric Acid",
  title: "Nitric Acid: The Ostwald Process",
  oneLineDefinition:
    "Nitric acid is made from ammonia by the Ostwald process: NH₃ is oxidised over a Pt/Rh gauze to NO, which becomes NO₂ and is absorbed in water to give HNO₃.",
  whyItMatters:
    "1 question, a 2026 MCQ: the process that makes nitric acid from ammonia. A 2025 short answer on the next pages also asks the Ostwald catalyst.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-ostwald",
      name: "Steps of the Ostwald process",
      intuition:
        "The nitrogen in ammonia is at -3 and in nitric acid at +5. The Ostwald process climbs that ladder in three oxidation steps, using air each time.",
      definition:
        "- Step 1: \\(4\\text{NH}_3 + 5\\text{O}_2 \\xrightarrow{\\text{Pt/Rh, 500 K, 9 bar}} 4\\text{NO} + 6\\text{H}_2\\text{O}\\).\n" +
        "- Step 2: \\(2\\text{NO} + \\text{O}_2 \\rightleftharpoons 2\\text{NO}_2\\).\n" +
        "- Step 3: \\(3\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HNO}_3 + \\text{NO}\\).\n" +
        "- The Birkeland-Eyde process makes it from the N₂ and O₂ of air by electric arc; the lab method heats KNO₃ or NaNO₃ with conc. H₂SO₄.",
      table: {
        columns: ["Method", "Starts from"],
        rows: [
          { cells: ["Ostwald process", "Ammonia, over Pt/Rh"] },
          { cells: ["Birkeland-Eyde process", "N₂ and O₂ of air, electric arc"] },
          { cells: ["Laboratory", "KNO₃ + conc. H₂SO₄"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the catalyst in the Ostwald process?", answer: "Platinum-rhodium gauze" },
        { prompt: "What does NO₂ give with water?", answer: "HNO₃ and NO" },
        { prompt: "How is nitric acid made in the laboratory?", answer: "By heating KNO₃ (or NaNO₃) with conc. H₂SO₄" },
      ],
      pyqExampleId: "f7d4a52f-260f-44d1-8abe-52f0a47c5465",
      traps: [
        {
          title: "Birkeland-Eyde from ammonia",
          body: "Birkeland-Eyde starts from AIR (N₂ + O₂). The process that starts from ammonia is Ostwald's.",
        },
      ],
    },
  ],
};
