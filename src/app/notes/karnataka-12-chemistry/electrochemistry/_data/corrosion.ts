import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_EC_CORROSION_NOTE: SubtopicNote = {
  subtopicName: "Corrosion",
  title: "Corrosion: The Electrode Reactions of Rusting",
  oneLineDefinition:
    "Corrosion slowly coats a metal with its oxides or other salts; rusting of iron in water and air works like a small electrochemical cell, with iron oxidised at an anodic spot and oxygen reduced, with H⁺, at a cathodic spot.",
  whyItMatters:
    "1 question, a 3-mark answer from 2024: the anodic, cathodic and overall reactions for the corrosion of iron in the presence of water and air. Each of the three equations earns a mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacec-ironrust",
      name: "Rusting of iron as a cell",
      intuition:
        "A film of moist air on iron holds a little dissolved carbon dioxide, which makes it slightly acidic. That film joins two spots on the metal like a salt bridge. At one spot iron dissolves and leaves its electrons behind; they travel through the iron to another spot, where oxygen and H⁺ take them up. Later the dissolved iron is oxidised further by air and comes out as rust.",
      definition:
        "- **Corrosion:** the slow coating of the surface of a metal with its oxides or other salts. Examples: rusting of iron, tarnishing of silver, the green coating on copper and bronze.\n" +
        "- In corrosion the metal is OXIDISED by losing electrons to oxygen.\n" +
        "- **Anodic spot:** \\(2\\text{Fe(s)} \\rightarrow 2\\text{Fe}^{2+} + 4e^-\\), \\(E^{\\circ}_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\) V.\n" +
        "- **Cathodic spot:** \\(\\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^- \\rightarrow 2\\text{H}_2\\text{O(l)}\\), \\(E^{\\circ} = 1.23\\) V. The H⁺ is thought to come from H₂CO₃ formed when CO₂ of the air dissolves in water.\n" +
        "- **Overall:** \\(2\\text{Fe(s)} + \\text{O}_2(g) + 4\\text{H}^+(aq) \\rightarrow 2\\text{Fe}^{2+}(aq) + 2\\text{H}_2\\text{O(l)}\\), \\(E^{\\circ}_{\\text{cell}} = 1.67\\) V.\n" +
        "- **Then:** atmospheric oxygen oxidises Fe²⁺ to Fe³⁺, which comes out as rust, hydrated ferric oxide \\(\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}\\).",
      table: {
        columns: ["Method of prevention", "How it protects the iron"],
        rows: [
          { cells: ["Paint, or chemicals such as bisphenol", "Keeps air and water away from the surface"] },
          { cells: ["A coat of another metal such as tin or zinc", "The coat is inert or reacts in place of the iron"] },
          { cells: ["A sacrificial electrode of magnesium or zinc", "The more active metal is oxidised itself and spares the iron"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the chemical name and formula of rust.", answer: "Hydrated ferric oxide, \\(\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}\\)" },
        { prompt: "Where do the H⁺ ions needed at the cathodic spot of rusting come from?", answer: "From carbonic acid, H₂CO₃, formed when carbon dioxide of the air dissolves in water" },
        { prompt: "Why does a block of zinc joined to an iron ship's hull reduce rusting?", answer: "Zinc is oxidised more easily than iron, so it corrodes in place of the hull" },
        { prompt: "Give two examples of corrosion other than rusting.", answer: "Tarnishing of silver; the green coating on copper and bronze" },
      ],
      pyqExampleId: "8cfaff65-a78b-47b3-929d-e609a88548c2",
      traps: [
        {
          title: "Unbalanced electrons",
          body: "The cathode takes 4 electrons for one O₂, so the anode must be written for TWO iron atoms, 2Fe → 2Fe²⁺ + 4e⁻. Add the half-reactions only once the electrons match.",
        },
        {
          title: "Writing rust as Fe²⁺ or plain Fe₂O₃",
          body: "The overall cell reaction ends at Fe²⁺; rust forms only after further oxidation, and it is HYDRATED ferric oxide, \\(\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}\\).",
        },
      ],
    },
  ],
};
