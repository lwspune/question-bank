import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SC_CATALYSIS_NOTE: SubtopicNote = {
  subtopicName: "Catalysis",
  title: "Catalysis: The Adsorption Theory",
  oneLineDefinition:
    "Homogeneous and heterogeneous catalysis, and the five steps of the adsorption theory that explains how a solid catalyst speeds up a reaction between gases.",
  whyItMatters:
    "1 question, a long answer in the 2023 UP Board paper: explain the adsorption theory of heterogeneous catalysis. The marks are in the five steps written in order, with an example such as iron in the Haber process.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcsc-catalysis-theory",
      name: "Adsorption theory of heterogeneous catalysis",
      intuition:
        "Two gas molecules meet rarely and gently in open space. On a catalyst's surface they are held side by side, crowded together, with their bonds already stretched by the pull of the surface. So they react far faster. Once the product forms it leaves, freeing the spot for the next pair.",
      definition:
        "- **Catalyst:** a substance that changes the rate of a reaction and is itself unchanged in mass and composition at the end.\n" +
        "- **Homogeneous catalysis:** catalyst and reactants are in the same phase (NO gas in the lead chamber process for SO₂ oxidation).\n" +
        "- **Heterogeneous catalysis:** catalyst in a different phase, usually a solid with gaseous reactants (iron in the Haber process for NH₃, Pt in the Ostwald process).\n" +
        "- **Adsorption theory**, modern form, in five steps: (1) the reactants **diffuse** to the catalyst surface; (2) they are **adsorbed** on it, on active centres with free valencies; (3) they **react** on the surface through an intermediate; (4) the products are **desorbed**, freeing the surface; (5) the products **diffuse away**.\n" +
        "- The theory explains why a catalyst is more effective when finely divided (more surface) and why poisons that block the surface stop it working.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1. Diffusion", "Reactant molecules reach the catalyst surface"] },
          { cells: ["2. Adsorption", "Reactants are held on active centres; their concentration rises and their bonds weaken"] },
          { cells: ["3. Surface reaction", "Reactants combine through an intermediate"] },
          { cells: ["4. Desorption", "Products leave the surface, freeing it for more reactant"] },
          { cells: ["5. Diffusion away", "Products move away from the surface"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the catalyst in the Haber process for ammonia.", answer: "Finely divided iron" },
        { prompt: "Why is a catalyst used in a finely divided form?", answer: "More surface means more active centres for adsorption, so the reaction is faster" },
        { prompt: "Is the oxidation of SO₂ by NO in the lead chamber process homogeneous or heterogeneous catalysis?", answer: "Homogeneous: everything is in the gas phase" },
      ],
      pyqExampleId: "6cb60181-a09a-4db5-8722-3a4ee44b5491",
      traps: [
        {
          title: "Skipping desorption",
          body: "The surface must be freed for the catalyst to work again. An answer without the desorption step misses why the catalyst is not used up.",
        },
        {
          title: "A catalyst changes equilibrium",
          body: "A catalyst speeds up the forward and backward reactions alike. It shortens the time to reach equilibrium but does not shift it.",
        },
      ],
    },
  ],
};
