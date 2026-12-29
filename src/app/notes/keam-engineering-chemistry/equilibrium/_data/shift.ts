import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_EQ_SHIFT_NOTE: SubtopicNote = {
  subtopicName: "Le Chatelier's Principle",
  title: "Le Chatelier's Principle",
  oneLineDefinition:
    "How concentration, pressure, temperature and a catalyst affect an equilibrium.",
  whyItMatters:
    "7 questions: 3 from KEAM Pharmacy and 4 from KEAM Engineering (3 of them EASY). Only temperature changes K.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keceq-pressure",
      name: "Effect of pressure and volume",
      intuition:
        "A system at equilibrium works against a change. If you press it, it moves to the side with fewer gas molecules.",
      definition:
        "- Pressure up (volume down): towards fewer moles of gas.\n" +
        "- Pressure down (volume up): towards more moles of gas.\n" +
        "- \\(\\Delta n_g=0\\): no shift.\n" +
        "- Adding an inert gas at constant volume: no shift. At constant pressure: towards more moles.",
      visualizationSlug: "imat-le-chatelier",
      formula: {
        label: "Test",
        latex: "\\Delta n_g<0\\ \\Rightarrow\\ \\text{high pressure helps}",
      },
      authoredExample: {
        prompt: "Which way does \\(\\mathrm{N_2O_4}\\rightleftharpoons \\mathrm{2NO_2}\\) move when the volume is doubled?",
        steps: [
          "Larger volume means lower pressure.",
          "The right side has more moles of gas.",
        ],
        answer: "Forward",
      },
      selfCheckExample: {
        prompt: "Does pressure affect \\(\\mathrm{H_2}+\\mathrm{Br_2}\\rightleftharpoons \\mathrm{2HBr}\\) (all gases)?",
        steps: [
          "Two moles on each side.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "High pressure for ammonia formation: helps or hinders?", answer: "helps" },
        { prompt: "Volume reduced for \\(\\mathrm{PCl_5}\\rightleftharpoons \\mathrm{PCl_3}+\\mathrm{Cl_2}\\): shift?", answer: "backward" },
        { prompt: "Argon added at constant volume: shift?", answer: "none" },
        { prompt: "Does pressure help \\(\\mathrm{2SO_2}+\\mathrm{O_2}\\rightleftharpoons \\mathrm{2SO_3}\\)?", answer: "yes" },
      ],
      pyqExampleId: "e6d83129-8fd6-413a-9372-cb7831e71ee0",
      traps: [
        {
          title: "More reactants written",
          body: "Compare the total moles of gas, not the number of substances.",
        },
        {
          title: "Volume and pressure",
          body: "A larger volume means a smaller pressure. Turn the wording into pressure first.",
        },
        {
          title: "A misprinted equation",
          body: "One KEAM option writes an extra \\(\\mathrm{H_2O}\\) in the reaction of \\(\\mathrm{NO_2}\\) with \\(\\mathrm{SO_2}\\). The real reaction has two moles on each side, so it is the one that does not shift.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keceq-constant",
      name: "Temperature, concentration and catalyst",
      intuition:
        "Adding a substance moves the position, but the constant stays. Only a new temperature gives a new constant.",
      definition:
        "- Exothermic: \\(K\\) falls when \\(T\\) rises. Endothermic: \\(K\\) rises.\n" +
        "- Adding a reactant or removing a product: forward shift, same \\(K\\).\n" +
        "- **Catalyst**: lowers the activation energy of both directions by the same amount. Equilibrium comes sooner, at the same composition.",
      visualizationSlug: "imat-catalyst-profile",
      formula: {
        label: "Only temperature",
        latex: "K=f(T)",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{N_2}+\\mathrm{3H_2}\\rightleftharpoons \\mathrm{2NH_3}\\) is exothermic. What happens to \\(K\\) and to the yield when it is heated?",
        steps: [
          "Heat favours the direction that absorbs it, the backward one.",
        ],
        answer: "Both fall",
      },
      selfCheckExample: {
        prompt: "A product is removed at constant temperature. What happens to \\(K\\)?",
        steps: [
          "The position moves forward, but the temperature is the same.",
        ],
        answer: "No change",
      },
      practiceSet: [
        { prompt: "Endothermic, heated: K?", answer: "rises" },
        { prompt: "Catalyst: effect on K?", answer: "none" },
        { prompt: "Catalyst: effect on the time needed?", answer: "shorter" },
        { prompt: "Reactant added: shift?", answer: "forward" },
      ],
      pyqExampleId: "3cabb0f3-a691-4f6d-9c25-22bbe4d68313",
      traps: [
        {
          title: "Position or constant",
          body: "A shift does not mean a new \\(K\\). Pressure and concentration move the position only.",
        },
        {
          title: "One direction only",
          body: "A catalyst cannot help the forward reaction alone, because both directions share the same barrier top.",
        },
      ],
    },
  ],
};
