import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_EC_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion",
  title: "Corrosion: The Rusting of Iron",
  oneLineDefinition:
    "Rusting is an electrochemical process: iron is oxidised to Fe²⁺ at anodic spots, oxygen is reduced at cathodic spots, and the iron ions end up as rust, hydrated ferric oxide Fe₂O₃·xH₂O.",
  whyItMatters:
    "2 questions: a 2024 short answer on the electrochemical principle of the rusting of iron, and a 2025 MCQ on what rust is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcec-rusting",
      name: "Electrochemical theory of rusting",
      intuition:
        "A drop of water on iron, with oxygen and carbon dioxide dissolved in it, turns a patch of the metal into a tiny galvanic cell. One spot of iron acts as the anode and dissolves; another spot acts as the cathode where oxygen takes the electrons.",
      definition:
        "- **Corrosion:** a metal slowly eaten away by oxide or other compounds forming on its surface. Rusting of iron is the commonest case.\n" +
        "- **Anode (a spot of iron):** \\(2\\text{Fe} \\rightarrow 2\\text{Fe}^{2+} + 4e^-\\).\n" +
        "- **Cathode (another spot):** \\(\\text{O}_2 + 4\\text{H}^+ + 4e^- \\rightarrow 2\\text{H}_2\\text{O}\\). The H⁺ comes from H₂CO₃ (CO₂ in water).\n" +
        "- **Overall:** \\(2\\text{Fe} + \\text{O}_2 + 4\\text{H}^+ \\rightarrow 2\\text{Fe}^{2+} + 2\\text{H}_2\\text{O}\\).\n" +
        "- Fe²⁺ is oxidised further by air to Fe³⁺, which forms **rust, hydrated ferric oxide, Fe₂O₃·xH₂O**.\n" +
        "- **Prevention:** paint or grease (a barrier), galvanising (a zinc coat), sacrificial protection with a more active metal such as Mg or Zn.",
      table: {
        columns: ["Method", "How it stops rusting"],
        rows: [
          { cells: ["Painting or greasing", "Keeps air and water off the surface"] },
          { cells: ["Galvanising (zinc coat)", "Zinc corrodes in place of iron"] },
          { cells: ["Sacrificial anode (Mg, Zn)", "The more active metal is oxidised first"] },
          { cells: ["Tin plating", "A barrier, while the coat is unbroken"] },
        ],
      },
      practiceSet: [
        { prompt: "What acts as the electrolyte when iron rusts in moist air?", answer: "A film of water with carbon dioxide dissolved in it (carbonic acid)" },
        { prompt: "Why does iron rust faster in salty water?", answer: "Salt water is a better electrolyte, so the tiny cells conduct more easily" },
        { prompt: "What is galvanisation?", answer: "Coating iron with a layer of zinc" },
      ],
      pyqExampleId: "8fca3308-af00-45c5-bf09-2b85d9789562",
      traps: [
        {
          title: "Rust as ferrous oxide",
          body: "Rust is HYDRATED FERRIC oxide, Fe₂O₃·xH₂O. Ferrous oxide (FeO) and dry ferric oxide are the decoys.",
        },
        {
          title: "Rusting without water",
          body: "Rusting needs BOTH oxygen and water. Iron in dry air, or in boiled water with no air, does not rust.",
        },
      ],
    },
  ],
};
