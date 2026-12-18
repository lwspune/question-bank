import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CR_REDOX_NOTE: SubtopicNote = {
  subtopicName: "Oxidation and Reduction",
  title: "Oxidation and Reduction",
  oneLineDefinition:
    "Oxidation is the gain of oxygen (or loss of hydrogen), reduction the loss of oxygen (or gain of hydrogen); when both happen in one reaction it is a redox reaction, with an oxidising and a reducing agent.",
  whyItMatters:
    "6 questions, four of them from 2026. Hydrogen passed over heated copper oxide is the favourite: as an MCQ on the type of reaction and as an equation to complete (both 2026). The 2026 papers also asked to explain oxidation and reduction with an example, and to complete manganese dioxide with hydrochloric acid. The 2025 papers asked which substance is reduced when zinc reacts with copper oxide, and to pick the oxidising and reducing agent in three ion changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utscr-redox",
      name: "Oxidation, reduction and redox reactions",
      intuition:
        "Follow the oxygen. Whatever picks up oxygen is oxidised; whatever loses it is reduced. Oxygen cannot appear from nowhere, so one substance gives it up as the other takes it: the two always happen together.",
      definition:
        "- **Oxidation:** a substance gains oxygen or loses hydrogen.\n" +
        "- **Reduction:** a substance loses oxygen or gains hydrogen.\n" +
        "- **Redox reaction:** one reactant is oxidised and another is reduced in the same reaction.\n" +
        "- Hydrogen over heated copper oxide: the black copper oxide turns brown as copper forms. CuO loses oxygen and is reduced; H₂ gains oxygen and is oxidised to water.",
      formula: {
        label: "Copper oxide reduced by hydrogen",
        latex: "\\text{CuO} + \\text{H}_2 \\xrightarrow{\\text{Heat}} \\text{Cu} + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "In ZnO + C → Zn + CO, name the substance oxidised and the substance reduced.",
        steps: [
          "Zinc oxide loses its oxygen and becomes zinc, so ZnO is reduced.",
          "Carbon gains oxygen and becomes carbon monoxide, so C is oxidised.",
          "Both happen in one reaction, so it is a redox reaction.",
        ],
        answer: "Carbon is oxidised; zinc oxide is reduced",
      },
      selfCheckExample: {
        prompt: "In 2Cu + O₂ → 2CuO, on heating copper powder in air, is copper oxidised or reduced? What colour change is seen?",
        steps: [
          "Copper gains oxygen and becomes copper oxide, so copper is oxidised.",
          "The brown copper powder becomes coated with black copper oxide.",
        ],
        answer: "Oxidised; brown to black",
      },
      practiceSet: [
        { prompt: "In MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂, which substance is reduced?", answer: "MnO₂, because it loses oxygen" },
        { prompt: "Define reduction in terms of hydrogen.", answer: "Reduction is the gain of hydrogen by a substance" },
        { prompt: "Why must oxidation and reduction take place together?", answer: "The oxygen (or hydrogen) lost by one substance is gained by the other" },
      ],
      pyqExampleId: "ac59afa1-4830-4b8e-a9bd-6696f0b01214",
      traps: [
        {
          title: "Naming the product instead of the reactant",
          body: "In Zn + CuO → ZnO + Cu, the substance reduced is CuO, the reactant that lost oxygen. \"Copper is reduced\" names the product and is the wrong option.",
        },
        {
          title: "Calling CuO + H₂ a displacement reaction",
          body: "It does look like hydrogen displacing copper, but the type the board wants for this equation is redox: CuO is reduced and hydrogen is oxidised.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscr-agents",
      name: "Oxidising agent and reducing agent",
      intuition:
        "The agent is the one that makes the change happen to the other. A reducing agent takes oxygen away from its partner and is itself oxidised. An oxidising agent gives oxygen to its partner and is itself reduced.",
      definition:
        "- **Oxidising agent:** the substance that oxidises another and is itself reduced (it gives oxygen, takes hydrogen, or takes electrons).\n" +
        "- **Reducing agent:** the substance that reduces another and is itself oxidised (it takes oxygen, gives hydrogen, or gives electrons).\n" +
        "- In terms of electrons: losing electrons is oxidation, gaining electrons is reduction. So Zn → Zn²⁺ is oxidation and zinc is a reducing agent; Cl₂ → 2Cl⁻ is reduction and chlorine is an oxidising agent.",
      formula: {
        label: "Manganese dioxide with hydrochloric acid",
        latex: "\\text{MnO}_2 + 4\\text{HCl} \\rightarrow \\text{MnCl}_2 + 2\\text{H}_2\\text{O} + \\text{Cl}_2",
        symbols: [
          { symbol: "\\(\\text{MnO}_2\\)", meaning: "loses oxygen, so it is reduced: the oxidising agent" },
          { symbol: "\\(\\text{HCl}\\)", meaning: "loses hydrogen to become chlorine, so it is oxidised: the reducing agent" },
        ],
      },
      authoredExample: {
        prompt: "In Fe₂O₃ + 3CO → 2Fe + 3CO₂, name the oxidising agent and the reducing agent.",
        steps: [
          "Fe₂O₃ loses oxygen and becomes iron: it is reduced, so it is the oxidising agent.",
          "CO gains oxygen and becomes CO₂: it is oxidised, so it is the reducing agent.",
        ],
        answer: "Oxidising agent Fe₂O₃; reducing agent CO",
      },
      practiceSet: [
        { prompt: "In CuO + H₂ → Cu + H₂O, which is the reducing agent?", answer: "Hydrogen, H₂ (it is oxidised to water)" },
        { prompt: "Cu²⁺ + 2e⁻ → Cu. Is Cu²⁺ oxidised or reduced here?", answer: "Reduced, because it gains electrons" },
        { prompt: "Is a reducing agent itself oxidised or reduced?", answer: "Oxidised" },
      ],
      pyqExampleId: "838eecdd-b296-45d3-aebd-9c7627b8245e",
      traps: [
        {
          title: "Swapping agent and change",
          body: "The oxidising agent is the one REDUCED. Write the change first (gains or loses oxygen), then name the agent from it, and give that reason in the answer.",
        },
        {
          title: "No reason given",
          body: "\"Select with reason\" carries marks for the reason: say the substance gains or loses electrons, oxygen or hydrogen.",
        },
      ],
    },
  ],
};
