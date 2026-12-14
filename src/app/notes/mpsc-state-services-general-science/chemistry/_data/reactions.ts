import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Reactions, Rates and Redox",
  title: "Reactions, Rates and Redox",
  oneLineDefinition:
    "How reaction rates change, Le Chatelier's principle for ammonia, decomposition, redox and oxidation states, cell EMF and free energy, Faraday's laws and a mild reducing agent.",
  whyItMatters:
    "Eleven questions in the bank, three of them on how a reaction's rate changes. Oxidation states need only one line of algebra.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschre-rates",
      name: "Rates and equilibrium",
      intuition:
        "A reaction runs fastest when reactants are plentiful and slows as they are used up; at equilibrium a change pushes it the other way.",
      definition:
        "- The rate is **proportional to concentration** and **rises with temperature**.\n" +
        "- It is **greatest at the start** and **decreases with time** as reactants run out.\n" +
        "- **Le Chatelier**: for \\(\\mathrm{N_2 + 3H_2 \\rightleftharpoons 2NH_3}\\) + heat, **high pressure** and **low temperature** give more ammonia.\n" +
        "- One compound splitting on heating, \\(\\mathrm{2KClO_3 \\rightarrow 2KCl + 3O_2}\\), is **decomposition**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["As a reaction progresses, its rate", "Decreases"], pyqExampleId: "5927945d-457f-4769-b898-65c69cb53520" },
          { cells: ["Reaction rates generally", "Greatest at the beginning, then decrease"], pyqExampleId: "14cb1eba-71e6-4e7e-97e5-02715c436281" },
          { cells: ["Rate vs concentration and temperature", "Proportional to concentration, rises with temperature"], pyqExampleId: "b63087f8-f92f-4aa4-afb1-ce3fdb427eef" },
          { cells: ["Conditions for more \\(\\mathrm{NH_3}\\)", "High pressure, low temperature"], pyqExampleId: "2e9d47a7-a143-4227-a630-551d401a9419" },
          { cells: ["Type of reaction for \\(\\mathrm{KClO_3}\\) on heating", "Decomposition only"], pyqExampleId: "5b445a52-3898-4474-8bc4-38250ed70ea4" },
        ],
      },
      pyqExampleId: "2e9d47a7-a143-4227-a630-551d401a9419",
      selfCheckExample: {
        prompt: "The reaction \\(\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}\\) absorbs heat going forward. Does a higher or lower temperature give more \\(\\mathrm{NO_2}\\)?",
        steps: ["The forward reaction is endothermic.", "Adding heat pushes an endothermic reaction forward."],
        answer: "A higher temperature.",
      },
      practiceSet: [
        { prompt: "Does pressure help or hinder the formation of ammonia?", answer: "High pressure helps" },
        { prompt: "When is a reaction fastest?", answer: "At the beginning" },
      ],
      traps: [
        {
          title: "Exothermic wants cold",
          body: "Ammonia's forward reaction gives out heat, so **low** temperature favours it. High temperature drives it back.",
        },
        {
          title: "Rates fall, not rise",
          body: "Reactants are used up as the reaction goes on, so the rate **falls** with time. More reactant never slows it down.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschre-redox",
      name: "Redox and electrochemistry",
      intuition:
        "In a redox (ऑक्सिडिकरण-क्षपण) reaction one substance loses electrons and another gains them, and their oxidation numbers move.",
      definition:
        "- A reaction is **redox** when any oxidation number changes.\n" +
        "- Oxidation states add up to the ion's charge; oxygen is usually \\(-2\\). An element in any **free or allotropic** form is **zero**.\n" +
        "- \\(\\Delta G = -nFE\\): a **positive EMF** means \\(\\Delta G < 0\\).\n" +
        "- **Faraday's laws**: mass deposited is proportional to the **equivalent weight**.\n" +
        "- \\(\\mathrm{NaBH_4}\\) is the **mild** reducing agent that reduces only the carbonyl group.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Mg with \\(\\mathrm{O_2}\\), \\(\\mathrm{MnO_2}\\) with HCl, Na with \\(\\mathrm{Cl_2}\\), NaBr with \\(\\mathrm{H_2O_2}\\): which are redox?", "All of them"], pyqExampleId: "8c0a707a-5c7c-4266-bf7e-8497f09fdfd9" },
          { cells: ["Oxidation state of V in \\(\\mathrm{V_2O_7^{4-}}\\)", "+5"], pyqExampleId: "25149864-6eee-425f-bc1a-f0baa2b1203b" },
          { cells: ["Oxidation state of an element in any allotropic form", "Zero"], pyqExampleId: "0380be33-33d2-4d56-86da-2ae439fea9a3" },
          { cells: ["EMF positive when \\(\\Delta G\\) is", "< 0"], pyqExampleId: "8507baae-337a-4521-9d8c-5cfaa96950be" },
          { cells: ["Faraday's laws are concerned with", "Equivalent weight"], pyqExampleId: "f77a3ab7-4d68-4203-a5e7-a4df1d41ef7b" },
          { cells: ["Mildest reducing agent for the carbonyl group alone", "\\(\\mathrm{NaBH_4}\\)"], pyqExampleId: "40444558-e646-43f3-b8a4-6a129c4d11ae" },
        ],
      },
      pyqExampleId: "25149864-6eee-425f-bc1a-f0baa2b1203b",
      selfCheckExample: {
        prompt: "Find the oxidation state of chromium in \\(\\mathrm{Cr_2O_7^{2-}}\\).",
        steps: ["\\(2x + 7(-2) = -2\\).", "\\(2x = 12\\), so \\(x = +6\\)."],
        answer: "+6.",
      },
      practiceSet: [
        { prompt: "What is the oxidation state of oxygen in \\(\\mathrm{O_2}\\)?", answer: "Zero" },
        { prompt: "Is \\(\\Delta G\\) positive or negative for a cell with positive EMF?", answer: "Negative" },
      ],
      traps: [
        {
          title: "Set the sum to the ion's charge",
          body: "\\(2x - 14 = -4\\) gives \\(x = +5\\). Stopping at \\(2x = 10\\) gives the +10 option.",
        },
        {
          title: "LiAlH₄ is too strong",
          body: "\\(\\mathrm{LiAlH_4}\\) also reduces esters and acids. Only **\\(\\mathrm{NaBH_4}\\)** leaves them alone and reduces just the carbonyl.",
        },
      ],
    },
  ],
};
