import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CR_REDOX_NOTE: SubtopicNote = {
  subtopicName: "Oxidation and Reduction",
  title: "Oxidation and Reduction: Redox Reactions",
  oneLineDefinition:
    "Oxidation and reduction as the gain or loss of oxygen or hydrogen, the copper and copper oxide experiment, redox reactions, and how to name the oxidising and reducing agents.",
  whyItMatters:
    "24 questions. Eighteen were set in board papers from 2023 to 2026: copper powder heated until it turns black, and the black coat turned brown again by hydrogen (every year from 2023 to 2026), the substance oxidised and the substance reduced in a given reaction, the oxidising and reducing agents (2023, 2024 and 2026), and whether a reaction is a redox reaction (2023 and 2024). The textbook adds the NCERT questions on oxidation and reduction with two examples each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctscr-oxidation-reduction",
      name: "Oxidation, reduction and redox reactions",
      intuition:
        "Follow the oxygen. The substance that picks up oxygen is oxidised; the one that gives it away is reduced. Hydrogen works the other way round: losing hydrogen is oxidation, gaining it is reduction. One substance cannot gain oxygen unless another gives it up, so oxidation and reduction always happen together.",
      definition:
        "- **Oxidation:** a substance gains oxygen or loses hydrogen during a reaction.\n" +
        "- **Reduction:** a substance loses oxygen or gains hydrogen during a reaction.\n" +
        "- **Redox reaction:** one reactant gets oxidised while the other gets reduced.\n" +
        "- Copper powder heated in a china dish (NCERT Activity 1.11): its surface turns black as copper(II) oxide forms: \\(2\\text{Cu} + \\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{CuO}\\).\n" +
        "- Hydrogen passed over the heated black material turns it brown again: \\(\\text{CuO} + \\text{H}_2 \\xrightarrow{\\text{Heat}} \\text{Cu} + \\text{H}_2\\text{O}\\). Copper(II) oxide is reduced; hydrogen is oxidised.\n" +
        "- More redox examples: \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\) (carbon oxidised, ZnO reduced); \\(\\text{MnO}_2 + 4\\text{HCl} \\rightarrow \\text{MnCl}_2 + 2\\text{H}_2\\text{O} + \\text{Cl}_2\\) (HCl oxidised, MnO₂ reduced).",
      formula: {
        label: "Copper oxide reduced by hydrogen",
        latex: "\\text{CuO} + \\text{H}_2 \\xrightarrow{\\text{Heat}} \\text{Cu} + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "In MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂, name the substance oxidised and the substance reduced. Is it a redox reaction?",
        steps: [
          "MnO₂ loses its oxygen (it ends up in water) and becomes MnCl₂: MnO₂ is reduced.",
          "HCl loses hydrogen and gives chlorine gas, Cl₂: HCl is oxidised.",
          "One reactant is oxidised and the other reduced in the same reaction, so it is a redox reaction.",
        ],
        answer: "HCl is oxidised, MnO₂ is reduced; a redox reaction",
      },
      selfCheckExample: {
        prompt: "Magnesium ribbon burns in air to form magnesium oxide. Is magnesium oxidised or reduced?",
        steps: ["\\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\).", "Magnesium gains oxygen, so it is oxidised."],
        answer: "Oxidised",
      },
      practiceSet: [
        { prompt: "In 2PbO + C → 2Pb + CO₂, which substance is reduced?", answer: "Lead oxide, PbO, because it loses oxygen" },
        { prompt: "Define reduction in terms of hydrogen.", answer: "The gain of hydrogen by a substance during a reaction" },
        { prompt: "A copper wire held in a flame turns black. How can the change be reversed?", answer: "Pass hydrogen gas over the heated black wire: CuO + H₂ → Cu + H₂O, and it turns brown again" },
      ],
      pyqExampleId: "7b27fc1f-7080-44fe-bbed-7ee35463a169",
      traps: [
        {
          title: "Saying the metal is reduced instead of its oxide",
          body: "In 2PbO + C → 2Pb + CO₂ it is lead OXIDE that is reduced; lead is the product. And carbon dioxide is not \"oxidised\": it is what carbon becomes when carbon is oxidised.",
        },
        {
          title: "Mixing up the black coat and the green coat on copper",
          body: "Heated in a flame, copper turns black (copper(II) oxide). Left in moist air for a long time, it slowly gets a green coat (basic copper carbonate): that is corrosion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscr-agents",
      name: "Oxidising agent and reducing agent",
      intuition:
        "An agent is the one that does the job to the other substance. The oxidising agent oxidises something else by handing over oxygen (or taking away hydrogen), and in doing so it is itself reduced. The reducing agent takes the oxygen and is itself oxidised. Both agents are always reactants.",
      definition:
        "- **Oxidising agent:** the substance that gives oxygen to, or removes hydrogen from, another substance. It is itself reduced.\n" +
        "- **Reducing agent:** the substance that removes oxygen from, or gives hydrogen to, another substance. It is itself oxidised.\n" +
        "- In \\(\\text{CuO} + \\text{H}_2 \\rightarrow \\text{Cu} + \\text{H}_2\\text{O}\\): CuO is the oxidising agent and H₂ the reducing agent.\n" +
        "- In \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\): carbon is the reducing agent that reduces ZnO to Zn.",
      formula: {
        label: "The agents in a redox reaction",
        latex: "\\underbrace{\\text{ZnO}}_{\\text{oxidising agent}} + \\underbrace{\\text{C}}_{\\text{reducing agent}} \\rightarrow \\text{Zn} + \\text{CO}",
      },
      authoredExample: {
        prompt: "In Fe₂O₃ + 3CO → 2Fe + 3CO₂, name the oxidising agent and the reducing agent.",
        steps: [
          "Fe₂O₃ loses oxygen and becomes Fe: it is reduced, so it is the oxidising agent.",
          "CO gains oxygen and becomes CO₂: it is oxidised, so it is the reducing agent.",
        ],
        answer: "Oxidising agent Fe₂O₃; reducing agent CO",
      },
      selfCheckExample: {
        prompt: "In 2H₂S + SO₂ → 2H₂O + 3S, which substance is the oxidising agent?",
        steps: ["SO₂ loses its oxygen and becomes sulphur: it is reduced.", "H₂S loses its hydrogen and becomes sulphur: it is oxidised."],
        answer: "SO₂ is the oxidising agent (H₂S is the reducing agent)",
      },
      practiceSet: [
        { prompt: "In CuO + H₂ → Cu + H₂O, name the reducing agent.", answer: "Hydrogen, H₂" },
        { prompt: "In 4Na + O₂ → 2Na₂O, name the oxidising agent.", answer: "Oxygen, O₂ (sodium is the reducing agent)" },
        { prompt: "In 3MnO₂ + 4Al → 3Mn + 2Al₂O₃, which substance is the oxidising agent?", answer: "MnO₂, which gives its oxygen to aluminium and is reduced" },
      ],
      pyqExampleId: "4299da66-f016-4c9a-a608-5c97cdfd0f8e",
      traps: [
        {
          title: "Naming a product as the agent",
          body: "Agents are always reactants. In 2Na + 2H₂O → 2NaOH + H₂ the reducing agent is Na, not NaOH or H₂.",
        },
        {
          title: "Thinking the oxidising agent is oxidised",
          body: "The oxidising agent oxidises the OTHER substance and is itself reduced. The reducing agent is the one that is oxidised.",
        },
      ],
    },
  ],
};
