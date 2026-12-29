import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_EQ_SHIFT_NOTE: SubtopicNote = {
  subtopicName: "Shifting an Equilibrium",
  title: "Shifting an Equilibrium",
  oneLineDefinition:
    "What moves the balance, what changes the constant and what does neither.",
  whyItMatters:
    "4 questions, all EASY. Learn one table and all of them are done.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcceq-lechatelier",
      name: "Le Chatelier's principle",
      intuition:
        "Disturb a balanced system and it moves in the direction that undoes a part of the disturbance.",
      definition:
        "- Add a reactant or remove a product: **forward**.\n" +
        "- Remove a reactant or add a product: **backward**.\n" +
        "- Raise the pressure: towards the side with **fewer** moles of gas.\n" +
        "- Raise the temperature: in the **endothermic** direction.\n" +
        "- Catalyst: no shift. Inert gas at constant volume: no shift.",
      visualizationSlug: "imat-le-chatelier",
      formula: {
        label: "Best yield of an exothermic synthesis",
        latex: "\\Delta H<0,\\ \\Delta n_g<0\\Rightarrow\\text{low }T,\\ \\text{high }p",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{2SO_2(g)}+\\mathrm{O_2(g)}\\rightleftharpoons \\mathrm{2SO_3(g)}\\) is exothermic. Name three changes that raise the yield.",
        steps: [
          "Three moles of gas become two, so raise the pressure.",
          "Exothermic, so lower the temperature.",
          "Take the product away.",
        ],
        answer: "Higher pressure, lower temperature, removal of the product",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{CaCO_3(s)}\\rightleftharpoons \\mathrm{CaO(s)}+\\mathrm{CO_2(g)}\\). What happens if \\(\\mathrm{CO_2}\\) is let out?",
        steps: [
          "A product is removed.",
        ],
        answer: "More calcium carbonate breaks up",
      },
      practiceSet: [
        { prompt: "Endothermic reaction heated: shift?", answer: "forward" },
        { prompt: "Pressure raised for \\(\\mathrm{H_2}+\\mathrm{I_2}\\rightleftharpoons \\mathrm{2HI}\\): shift?", answer: "none" },
        { prompt: "Product added: shift?", answer: "backward" },
        { prompt: "Volume doubled: which side is favoured?", answer: "more moles of gas" },
      ],
      pyqExampleId: "37c0fcd8-4729-43a0-aab8-ef75a6825db3",
      traps: [
        {
          title: "Increase or decrease",
          body: "Statement (c) said that methane is **decreased**, that is, removed. Read the verb in each statement before you judge it.",
        },
        {
          title: "Adding a catalyst to the list",
          body: "\"Temperature, pressure and catalyst\" was offered. A catalyst saves time but makes no extra product.",
        },
        {
          title: "Pressure alone",
          body: "For an exothermic reaction with fewer moles of gas on the right, both temperature and pressure matter. An option with \"alone\" is then wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcceq-features",
      name: "Features of equilibrium and the catalyst",
      intuition:
        "At equilibrium both reactions still run, at the same speed. A catalyst makes both faster by the same factor, so the balance point stays.",
      definition:
        "- Needs a **closed system** at a fixed temperature.\n" +
        "- It is **dynamic**: forward rate = backward rate, both not zero.\n" +
        "- Measurable properties (colour, pressure, concentration) stay constant.\n" +
        "- It can be reached from either side.\n" +
        "- \\(K_{reverse}=\\dfrac1{K_{forward}}\\). \\(K\\) depends on temperature only.",
      visualizationSlug: "imat-catalyst-profile",
      formula: {
        label: "Constant for the reverse",
        latex: "K_{b}=\\dfrac1{K_f}",
      },
      authoredExample: {
        prompt: "A reaction has \\(K=4\\times10^{-3}\\). A catalyst makes it 50 times faster. Find \\(K\\) for the reverse reaction in the presence of the catalyst.",
        steps: [
          "The catalyst does not change \\(K\\).",
          "\\(\\dfrac1{4\\times10^{-3}}\\).",
        ],
        answer: "250",
      },
      selfCheckExample: {
        prompt: "Is a glass of water left open in dry air at equilibrium with its vapour?",
        steps: [
          "The vapour escapes, so the system is open.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Do reactions stop at equilibrium?", answer: "no" },
        { prompt: "Effect of a catalyst on the activation energy?", answer: "lowers it" },
        { prompt: "Effect of pressure on K?", answer: "none" },
        { prompt: "K for a forward reaction is 0.2. K for the reverse?", answer: "5" },
      ],
      pyqExampleId: "cfbf249b-9af4-4210-9f5c-758d44e936ed",
      traps: [
        {
          title: "10 times faster",
          body: "The factor 10 invites you to multiply or divide \\(K\\) by 10, and both results were printed. Rate and \\(K\\) are separate things.",
        },
        {
          title: "'Constant' means 'equal'",
          body: "At equilibrium the concentrations are constant. They need not be equal to one another.",
        },
      ],
    },
  ],
};
