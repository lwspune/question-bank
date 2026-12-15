import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate Laws, Order and Molecularity",
  title: "Rate Laws, Order and Molecularity",
  oneLineDefinition:
    "How the rate of a reaction depends on the concentrations of its reactants, what the order of a reaction is and how it differs from molecularity, the units of the rate constant, and how a reaction happens step by step.",
  whyItMatters:
    "This page has 9 of the chapter's 17 questions, four of them from one 2025 passage. Five use a rate law (the overall order, ranking orders, finding the order from a rate change, and the new rate when the volume changes), one asks the unit of k, and three are on mechanism: elementary and complex reactions, the slowest step, and intermediates.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetcck-rate-law",
      name: "Rate law and order of reaction",
      intuition:
        "The rate law says how strongly the rate leans on each reactant. If doubling a concentration doubles the rate, the reaction is first order in it; if it quadruples the rate, second order. The order is found by experiment, not read off the balanced equation.",
      definition:
        "- Rate law: \\(r = k[\\text{A}]^{x}[\\text{B}]^{y}\\); x and y are the orders in A and B, and the overall order is \\(x + y\\).\n" +
        "- Orders can be zero, whole numbers, fractions or even negative; they come from experiment.\n" +
        "- Multiplying a concentration by a factor f multiplies the rate by \\(f^{x}\\). So if a factor f gives a rate f³ times as large, the order is 3.\n" +
        "- In a gas reaction, changing the volume changes every concentration together: halving the volume doubles each concentration.",
      formula: {
        label: "Rate law",
        latex: "r = k[\\text{A}]^{x}[\\text{B}]^{y}, \\qquad \\text{order} = x + y",
      },
      authoredExample: {
        prompt: "For r = k[A]²[B], the volume of the gas mixture is halved. By what factor does the rate change?",
        steps: [
          "Halving the volume doubles both concentrations.",
          "New rate \\(= k(2[\\text{A}])^{2}(2[\\text{B}]) = 8\\,k[\\text{A}]^{2}[\\text{B}]\\).",
        ],
        answer: "8 times faster",
      },
      selfCheckExample: {
        prompt: "Doubling the concentration of a reactant makes the rate 4 times as large. What is the order in that reactant?",
        steps: ["\\(2^{x} = 4\\), so \\(x = 2\\)."],
        answer: "Second order",
      },
      practiceSet: [
        { prompt: "What is the overall order of r = k[A]^(1/2)[B]?", answer: "3/2" },
        { prompt: "Tripling a concentration leaves the rate unchanged. What is the order in it?", answer: "Zero" },
        { prompt: "What is the overall order of r = k[A]²[B]⁻¹?", answer: "1" },
        { prompt: "For r = k[A], the volume is doubled. What happens to the rate?", answer: "It halves" },
      ],
      pyqExampleId: "e18267e9-b5c1-48b6-9b07-39652a91d13f",
      traps: [
        {
          title: "Volume down means concentration UP",
          body: "Squeezing a gas into a smaller vessel raises every concentration, so the rate rises. Reading 'smaller volume' as 'smaller rate' gets the direction backwards.",
        },
        {
          title: "Order is not the coefficient",
          body: "The powers in the rate law come from experiment. A coefficient of 2 in the balanced equation does not make the reaction second order.",
        },
        {
          title: "A negative power lowers the order",
          body: "[B]⁻¹ subtracts 1 from the overall order; it does not add 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcck-units",
      name: "Units of the rate constant",
      intuition:
        "The rate always has the unit of concentration per time. The rate constant must carry whatever is left over once the concentration terms are divided out, so its unit tells you the order.",
      definition:
        "- For order n: unit of \\(k = (\\text{concentration})^{1-n}\\,\\text{time}^{-1}\\).\n" +
        "- Zero order: mol L\\(^{-1}\\) s\\(^{-1}\\). First order: s\\(^{-1}\\). Second order: L mol\\(^{-1}\\) s\\(^{-1}\\).\n" +
        "- For gases, pressure (atm or bar) takes the place of concentration: second order is bar\\(^{-1}\\) s\\(^{-1}\\).\n" +
        "- A k with only a time unit (s\\(^{-1}\\), min\\(^{-1}\\)) means first order.",
      formula: {
        label: "Unit of k",
        latex: "[k] = (\\text{conc})^{1-n}\\,\\text{time}^{-1}",
      },
      authoredExample: {
        prompt: "A gas reaction is second order, with pressure in atm and time in seconds. Find the unit of k.",
        steps: ["\\(k = \\dfrac{\\text{atm s}^{-1}}{\\text{atm}^{2}} = \\text{atm}^{-1}\\,\\text{s}^{-1}\\)."],
        answer: "atm⁻¹ s⁻¹",
      },
      selfCheckExample: {
        prompt: "A rate constant has the unit mol L⁻¹ s⁻¹. What is the order?",
        steps: ["\\((\\text{conc})^{1-n} = (\\text{mol L}^{-1})^{1}\\), so \\(1 - n = 1\\) and n = 0."],
        answer: "Zero order",
      },
      practiceSet: [
        { prompt: "What is the unit of k for a first order reaction with time in minutes?", answer: "min⁻¹" },
        { prompt: "k = 3 × 10⁻⁴ L mol⁻¹ s⁻¹. What is the order?", answer: "Second order" },
        { prompt: "What is the unit of k for a half order reaction, in mol L⁻¹ and s?", answer: "mol^(1/2) L^(−1/2) s⁻¹" },
      ],
      pyqExampleId: "1393cd79-9e69-434f-897a-556ca0bacec3",
      traps: [
        {
          title: "1 minus n, not n minus 1",
          body: "The power of concentration in k's unit is 1 − n. For a second order reaction that is −1, which is why its unit has L mol⁻¹.",
        },
        {
          title: "Keep the pressure unit given",
          body: "If the rate is in atm per second, k carries atm and seconds too. Switching to mol L⁻¹ or minutes matches no option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcck-mechanism",
      name: "Molecularity, mechanism and intermediates",
      intuition:
        "Most reactions do not happen in one collision but in a chain of simple steps. The slowest step is the bottleneck, so the overall rate, and the order, is set by it. Molecularity is a count of particles colliding in one step, so it applies only to a single step.",
      definition:
        "- **Elementary reaction**: happens in a single step. **Complex reaction**: a sequence of elementary steps (its mechanism).\n" +
        "- **Molecularity**: the number of particles colliding in one elementary step; always a whole number 1, 2 or (rarely) 3, never zero or a fraction.\n" +
        "- **Rate-determining step**: the slowest step; the order of a complex reaction equals the molecularity of this step.\n" +
        "- **Intermediate**: formed in one step and used up in a later one; it is not in the overall equation. A **catalyst** is the reverse: used in one step and given back in a later one.",
      table: {
        columns: ["Order", "Molecularity"],
        rows: [
          { cells: ["Found by experiment", "Found from the mechanism"] },
          { cells: ["Can be zero, a fraction or negative", "A whole number: 1, 2 or 3"] },
          { cells: ["Applies to the overall reaction", "Applies to one elementary step"] },
          { cells: ["For a complex reaction, equals the molecularity of the slowest step", "Has no meaning for the overall complex reaction"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do radicals combine with almost no activation energy?",
        steps: ["Each has an unpaired electron ready to pair: they bond on contact, with no old bond to break first."],
        answer: "They bond on contact; no bond has to break first",
      },
      practiceSet: [
        { prompt: "Can molecularity be zero?", answer: "No" },
        { prompt: "Which step of a mechanism sets the rate?", answer: "The slowest step" },
        { prompt: "What is a species made in one step and used in a later one called?", answer: "An intermediate" },
        { prompt: "Do slow reactions have a high or a low activation energy?", answer: "High" },
      ],
      pyqExampleId: "0571dc50-4dd0-442c-82eb-c7b751df742c",
      traps: [
        {
          title: "Intermediate or catalyst?",
          body: "An intermediate is made, then used up. A catalyst is used, then given back, so it is there at the start and the end.",
        },
        {
          title: "Molecularity is never a fraction",
          body: "Order can be 3/2; molecularity, a count of colliding particles, cannot.",
        },
      ],
    },
  ],
};
