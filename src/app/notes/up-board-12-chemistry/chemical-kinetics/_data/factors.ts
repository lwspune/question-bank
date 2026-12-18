import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CK_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Influencing Rate of a Reaction",
  title: "What Changes the Rate: Rate Law, Order and Molecularity",
  oneLineDefinition:
    "The things that speed a reaction up or slow it down, the rate law and the order of a reaction, how a change in concentration changes the rate, and how molecularity differs from order.",
  whyItMatters:
    "20 questions, all from UP Board papers of 2023 to 2026, with seven in 2025 and six in 2026. The difference between order and molecularity was asked in 2024 (twice), 2025 (twice) and 2026, and molecularity or order with examples in 2025 and 2026. The order of a given rate law came in 2025 and 2026 (fractional and negative powers in 2025), and how to find the order of a reaction in 2025. The effect of concentration and temperature on the rate was asked in 2024, 2025 and 2026, and all the factors together in 2026. Short items asked the order when doubling the volume halves the rate (2024), the new rate of a first order reaction when the concentration doubles (2023), and the order from the unit of k (2023, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcck-factors-list",
      name: "Factors that change the rate of a reaction",
      intuition:
        "A reaction happens when reacting molecules meet with enough energy. Anything that makes them meet more often (more of them in the same space) or gives more of them enough energy (heat) or lowers the energy they need (a catalyst) makes the reaction faster.",
      definition:
        "- The book names three experimental conditions that decide the rate: the **concentration of the reactants** (pressure, for gases), the **temperature** and a **catalyst**.\n" +
        "- The **nature of the reactants** matters too. Ionic reactions are very fast: silver chloride is precipitated at once when silver nitrate and sodium chloride solutions are mixed. Rusting of iron in moist air is very slow.\n" +
        "- **Concentration** acts through the rate law, rate \\(= k[\\text{A}]^x[\\text{B}]^y\\): more molecules in the same volume collide more often. As the reactants are used up, the rate falls.\n" +
        "- **Temperature** acts through the rate constant: for a 10° rise, \\(k\\) is nearly doubled, because more molecules now have energy equal to or more than the activation energy.\n" +
        "- **A catalyst** gives another path with a lower activation energy, so the reaction goes faster while the catalyst is not used up.\n" +
        "- In a long answer, write each factor as a heading, say how the rate changes, and give the reason in one line.",
      table: {
        columns: ["Factor", "Effect on the rate", "Reason"],
        rows: [
          {
            cells: ["Concentration of reactants (pressure for gases)", "Rate rises when the concentration rises; it falls as the reactants are used up", "More molecules per unit volume collide more often; rate = k[A]ˣ[B]ʸ"],
            noteAmber: "Board 2024 asked the effect of concentration and temperature together; 2025 asked concentration as one part of a 4-mark question.",
            pyqExampleId: "01812084-9b60-4408-9ca2-a2a25e2b6589",
          },
          { cells: ["Temperature", "Rate rises; k is nearly doubled for a 10° rise", "A larger fraction of molecules has energy at least equal to the activation energy"] },
          { cells: ["Catalyst", "Rate rises; the catalyst is left unchanged at the end", "It provides a path of lower activation energy"] },
          { cells: ["Nature of reactants", "Ionic reactions are very fast; reactions such as rusting are very slow", "The speed is a property of the reacting substances themselves"] },
        ],
      },
      selfCheckExample: {
        prompt: "Inversion of cane sugar is a moderately fast reaction. Give two ways of making it go faster, with a reason for each.",
        steps: [
          "Raise the temperature: more molecules then have energy at least equal to the activation energy, and k nearly doubles for each 10° rise.",
          "Increase the concentration of the sugar solution: more molecules per unit volume react in unit time.",
        ],
        answer: "Heat it, or use a more concentrated solution (a suitable catalyst also works)",
      },
      practiceSet: [
        { prompt: "Give one example each of a very fast and a very slow reaction from the book.", answer: "Fast: precipitation of AgCl from AgNO₃ and NaCl solutions. Slow: rusting of iron in air and moisture" },
        { prompt: "For a gaseous reaction, which quantity plays the part of concentration?", answer: "The (partial) pressure of the gas" },
        { prompt: "Which factor changes the rate without changing the rate constant?", answer: "Concentration of the reactants" },
      ],
      pyqExampleId: "cde0881a-c1af-4f12-9945-a808966a29b3",
      traps: [
        {
          title: "Listing factors without reasons",
          body: "\"Temperature, concentration, catalyst\" as a bare list earns little in a 4-mark answer. Each factor needs the direction (rate rises or falls) and the reason, in one or two lines.",
        },
        {
          title: "Saying concentration changes k",
          body: "Concentration changes the rate, not the rate constant. Only temperature and a catalyst change k.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-rate-law",
      name: "Rate law and order of a reaction",
      intuition:
        "The balanced equation tells you what reacts, but not how the rate depends on each reactant. That has to be measured. The power each concentration carries in the measured rate law shows how sensitive the rate is to that reactant, and the sum of the powers is the order.",
      definition:
        "- **Rate law (rate equation):** the rate written in terms of the molar concentrations of the reactants, each raised to a power: rate \\(= k[\\text{A}]^x[\\text{B}]^y\\).\n" +
        "- The powers \\(x\\) and \\(y\\) may or may not equal the coefficients in the balanced equation. The rate law is found by experiment, never just read from the equation.\n" +
        "- **Order of a reaction:** the sum of the powers of the concentration terms in the rate law, \\(x + y\\). \\(x\\) is the order with respect to A and \\(y\\) with respect to B.\n" +
        "- The order can be 0, 1, 2, 3 or a fraction; a power in the rate law can even be negative. Zero order means the rate does not depend on the concentration of the reactant.\n" +
        "- Book rate laws: \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\), rate \\(= k[\\text{NO}]^2[\\text{O}_2]\\); \\(\\text{CHCl}_3 + \\text{Cl}_2 \\rightarrow \\text{CCl}_4 + \\text{HCl}\\), rate \\(= k[\\text{CHCl}_3][\\text{Cl}_2]^{1/2}\\).\n" +
        "- **Finding the order (initial rate method):** measure the initial rate while changing [A] and keeping [B] fixed. Doubling [A] doubles the rate if \\(x = 1\\), makes it four times if \\(x = 2\\), and leaves it unchanged if \\(x = 0\\). Repeat with [B] to find \\(y\\). For NO and O₂, doubling [NO] made the rate four times and doubling [O₂] doubled it.\n" +
        "- **Order from the unit of k:** the unit of \\(k\\) is \\((\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}\\), so mol L⁻¹ s⁻¹ means zero order (the same unit as rate), s⁻¹ first order and L mol⁻¹ s⁻¹ second order.",
      formula: {
        label: "Rate law and overall order",
        latex: "\\text{rate} = k[\\text{A}]^x[\\text{B}]^y, \\qquad \\text{order} = x + y",
      },
      authoredExample: {
        prompt:
          "Find the order with respect to each reactant and the overall order: (a) \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\), rate \\(= k[\\text{NO}]^2[\\text{O}_2]\\); (b) \\(\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\rightarrow \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}\\), rate \\(= k[\\text{CH}_3\\text{COOC}_2\\text{H}_5]^1[\\text{H}_2\\text{O}]^0\\).",
        steps: [
          "Formula: order = sum of the powers in the rate law.",
          "(a) Order with respect to NO = 2, with respect to O₂ = 1. Overall order \\(= 2 + 1 = 3\\): a third order reaction.",
          "(b) Order with respect to the ester = 1, with respect to water = 0. Overall order \\(= 1 + 0 = 1\\): a first order reaction.",
          "In (b) two molecules appear in the equation, yet the order is 1: the order comes from the measured rate law, not from the coefficients.",
        ],
        answer: "(a) third order; (b) first order",
      },
      selfCheckExample: {
        prompt: "For \\(\\text{A} + \\text{B} \\rightarrow\\) products, the rate law is rate \\(= k[\\text{A}][\\text{B}]^2\\). State the order with respect to A and B and the overall order.",
        steps: ["Power of [A] is 1, so first order in A.", "Power of [B] is 2, so second order in B. Overall order \\(= 1 + 2 = 3\\)."],
        answer: "First in A, second in B, third order overall",
      },
      practiceSet: [
        { prompt: "Rate \\(= k[\\text{NO}_2]^2\\). What is the order of the reaction?", answer: "2 (second order)" },
        { prompt: "What does it mean if a reaction is zero order with respect to B?", answer: "Changing [B] does not change the rate" },
        { prompt: "Can the rate law of a reaction be written down from its balanced equation alone?", answer: "No. It must be found by experiment" },
        { prompt: "The rate constant of a reaction is 4.0 × 10⁻³ s⁻¹. What is the order of the reaction?", answer: "First order (unit s⁻¹)" },
      ],
      pyqExampleId: "8ca2ff75-8952-4eac-8195-b6d8cd19297b",
      traps: [
        {
          title: "Reading the order from the coefficients",
          body: "\\(\\text{KClO}_3 + 6\\text{FeSO}_4 + 3\\text{H}_2\\text{SO}_4\\) looks like a tenth order reaction from its coefficients, but it is actually second order. Take the order only from the rate law given.",
        },
        {
          title: "Leaving out a negative power",
          body: "When a concentration has a negative power in the rate law, it still counts in the sum: add it with its sign. Dropping it gives the wrong order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-conc-change",
      name: "How the rate changes when the concentration changes",
      intuition:
        "If the rate depends on the square of a concentration, making that concentration twice as big makes the rate four times as big. Working backwards, the factor by which the rate changes tells you the power, that is, the order.",
      definition:
        "- For rate \\(= k[\\text{A}]^n\\), at the same temperature \\(k\\) cancels: \\(\\dfrac{r_2}{r_1} = \\left(\\dfrac{[\\text{A}]_2}{[\\text{A}]_1}\\right)^n\\).\n" +
        "- **New rate from the order:** raise the concentration factor to the power \\(n\\).\n" +
        "- **Order from the change:** write the rate factor as a power of the concentration factor and read off \\(n\\).\n" +
        "- **Gases:** the concentration of a gas is \\(n/V\\). Making the volume of the vessel larger lowers every concentration by the same factor, and raising the pressure increases it.\n" +
        "- Zero order: the rate does not change. First order: the rate changes by the same factor as the concentration. Second order: by the square of that factor.",
      formula: {
        label: "Ratio of rates for rate = k[A] to the power n",
        latex: "\\frac{r_2}{r_1} = \\left(\\frac{[\\text{A}]_2}{[\\text{A}]_1}\\right)^n",
      },
      authoredExample: {
        prompt: "When the concentration of a reactant is made four times, the rate of the reaction becomes sixteen times. Find the order of the reaction with respect to this reactant.",
        steps: [
          "Given: \\(\\dfrac{[\\text{A}]_2}{[\\text{A}]_1} = 4\\), \\(\\dfrac{r_2}{r_1} = 16\\).",
          "Formula: \\(\\dfrac{r_2}{r_1} = \\left(\\dfrac{[\\text{A}]_2}{[\\text{A}]_1}\\right)^n\\).",
          "Substitution: \\(16 = 4^n\\), and \\(16 = 4^2\\).",
          "So \\(n = 2\\).",
        ],
        answer: "Second order with respect to the reactant",
      },
      selfCheckExample: {
        prompt: "Doubling the concentration of a reactant makes the rate of a reaction eight times. What is the order?",
        steps: ["\\(8 = 2^n\\).", "\\(2^3 = 8\\), so \\(n = 3\\)."],
        answer: "Third order",
      },
      practiceSet: [
        { prompt: "For a zero order reaction, the concentration of the reactant is made five times. How does the rate change?", answer: "It does not change" },
        { prompt: "For a first order reaction, the concentration of the reactant is cut to one-third. What happens to the rate?", answer: "It becomes one-third" },
        { prompt: "Rate \\(= k[\\text{A}][\\text{B}]^2\\). Both concentrations are doubled. By what factor does the rate change?", answer: "\\(2 \\times 2^2 = 8\\) times" },
      ],
      pyqExampleId: "524d5df4-8f6f-4808-a282-de7d6d5f3e47",
      traps: [
        {
          title: "Doubling a second order reactant",
          body: "For a second order reactant, twice the concentration gives four times the rate, not twice. Square the factor; do not multiply it by 2.",
        },
        {
          title: "Forgetting that volume changes concentration",
          body: "For a gaseous reaction, a change in the volume of the vessel changes the concentration of every gas. Turn the volume change into a concentration change first, then use the ratio of rates.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcck-molecularity",
      name: "Molecularity and how it differs from order",
      intuition:
        "Most reactions do not happen in one go. They pass through a few simple steps, and each simple step is a meeting of one, two or at most three particles. Molecularity counts the particles meeting in one such step. Order is a different thing: a number measured for the whole reaction, set by its slowest step.",
      definition:
        "- **Elementary reaction:** a reaction that takes place in one step. **Complex reaction:** one that takes place through a sequence of elementary steps, called its mechanism.\n" +
        "- **Molecularity:** the number of reacting species (atoms, ions or molecules) taking part in an elementary reaction, which must collide simultaneously to bring about the reaction.\n" +
        "- **Unimolecular:** \\(\\text{NH}_4\\text{NO}_2 \\rightarrow \\text{N}_2 + 2\\text{H}_2\\text{O}\\). **Bimolecular:** \\(2\\text{HI} \\rightarrow \\text{H}_2 + \\text{I}_2\\). **Termolecular:** \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\).\n" +
        "- Three particles seldom collide at the same instant, so molecularity three is rare and slow, and a reaction with many molecules in its equation must go in several steps.\n" +
        "- **Rate determining step:** the slowest step of a mechanism. It controls the overall rate, so the order of a complex reaction comes from it.\n" +
        "- For an elementary reaction, order and molecularity are equal. For a complex reaction, molecularity of the slowest step equals the order of the overall reaction.\n" +
        "- **Zero order example in the UP papers:** the 2023 and 2024 papers treat the photochemical reaction \\(\\text{H}_2 + \\text{Cl}_2 \\xrightarrow{h\\nu} 2\\text{HCl}\\) as zero order, rate \\(= k\\). The present NCERT book does not use this example; its zero order example is ammonia decomposing on hot platinum.",
      table: {
        columns: ["Point", "Order", "Molecularity"],
        rows: [
          { cells: ["Meaning", "Sum of the powers of the concentration terms in the rate law", "Number of species that collide simultaneously in an elementary reaction"] },
          { cells: ["How it is obtained", "By experiment", "From the elementary step: a theoretical number"] },
          { cells: ["Possible values", "0, 1, 2, 3 or a fraction", "1, 2 or 3 only; never zero, never a fraction"] },
          { cells: ["Applies to", "Elementary and complex reactions", "Elementary reactions only; no meaning for a complex reaction"] },
          {
            cells: ["Example", "2N₂O₅ → 4NO₂ + O₂ has rate = k[N₂O₅], order 1", "2HI → H₂ + I₂ is bimolecular, molecularity 2"],
            noteAmber: "Board 2025 asked molecularity with an example of each kind (unimolecular, bimolecular, termolecular).",
            pyqExampleId: "3dc26b36-0e53-4d96-ab77-4a4859ebec47",
          },
          {
            cells: ["Zero order case", "H₂ + Cl₂ → 2HCl in light: rate = k, order 0", "Molecularity can never be zero"],
            noteAmber: "Board 2024 asked the rate equation of this zero order reaction after the difference table.",
            pyqExampleId: "0f9c98e4-538b-48b8-882c-58f1ad8665bc",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "The reaction \\(\\text{A} + 2\\text{B} \\rightarrow \\text{AB}_2\\) goes in two steps: \\(\\text{A} + \\text{B} \\rightarrow \\text{AB}\\) (slow), then \\(\\text{AB} + \\text{B} \\rightarrow \\text{AB}_2\\) (fast). Write the rate law, the overall order and the molecularity of the slow step.",
        steps: ["The slow step decides the rate: rate \\(= k[\\text{A}][\\text{B}]\\).", "Order \\(= 1 + 1 = 2\\). Two species collide in the slow step, so its molecularity is 2."],
        answer: "Rate = k[A][B]; second order; molecularity of the slow step 2",
      },
      practiceSet: [
        { prompt: "What is the molecularity of the elementary reaction \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\)?", answer: "3 (termolecular)" },
        { prompt: "Why can molecularity never be zero?", answer: "At least one species must take part in an elementary step" },
        { prompt: "A reaction is found to have an order of 2.5. Can it be an elementary reaction?", answer: "No. An elementary reaction has order equal to its molecularity, which is a whole number" },
        { prompt: "Which step of a complex reaction decides its order?", answer: "The slowest step (rate determining step)" },
      ],
      pyqExampleId: "62c49ed6-5633-4ef5-b31e-16d2a6b049bc",
      traps: [
        {
          title: "A one-sided difference",
          body: "In a \"differentiate\" answer, each point must say what order is AND what molecularity is. Writing only \"molecularity is theoretical\" without \"order is experimental\" gets half the mark for that point.",
        },
        {
          title: "Molecularity from a rate law",
          body: "Molecularity is defined only for an elementary step. An MCQ that gives a rate law and asks the molecularity expects you to treat the reaction as one elementary step and count the colliding species.",
        },
      ],
    },
  ],
};
