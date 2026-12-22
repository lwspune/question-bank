import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of a Chemical Reaction",
  title: "Rate of Reaction, Order and Molecularity",
  oneLineDefinition:
    "The rate of a reaction is how fast a reactant's concentration falls or a product's rises per unit time; the order is the sum of the powers in the rate law, while molecularity counts the species colliding in one elementary step.",
  whyItMatters:
    "6 questions: one from 2020, one from 2023, one from 2025 and three from 2026. Four are short objective parts: an MCQ on the instantaneous rate (2023), the meaning of a complex reaction (2025), the order from a rate law with a negative power and the order from the unit of k (both 2026). Two are written answers in parts: the 2020 paper asked half-life, two differences between order and molecularity and an average rate in minutes and seconds, and the 2026 paper asked the same two differences with the zero order derivation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcck-average-rate",
      name: "Average and instantaneous rate",
      intuition:
        "Think of a candle burning down. Over an hour you can say how many centimetres it lost on the whole, which is an average. If you want the speed at exactly 10 o'clock, you need the burning in that one moment. A reaction is the same: as reactants get used up it slows, so the rate at one instant differs from the rate over a stretch of time.",
      definition:
        "- **Rate of reaction:** the decrease in concentration of a reactant, or the increase in concentration of a product, in unit time.\n" +
        "- **Average rate** over a finite interval for \\(\\text{R} \\rightarrow \\text{P}\\): \\(r_{av} = -\\dfrac{\\Delta[\\text{R}]}{\\Delta t} = \\dfrac{\\Delta[\\text{P}]}{\\Delta t}\\). The minus sign keeps the rate positive, since [R] goes down.\n" +
        "- **Instantaneous rate:** the average rate over a very small interval dt, \\(r_{inst} = -\\dfrac{d[\\text{R}]}{dt} = \\dfrac{d[\\text{P}]}{dt}\\). On a plot of concentration against time it is the slope of the tangent drawn at that instant.\n" +
        "- **Unequal coefficients:** divide each term by its coefficient, so that one rate fits the whole reaction. For \\(\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3\\): rate \\(= -\\dfrac{\\Delta[\\text{N}_2]}{\\Delta t} = -\\dfrac{1}{3}\\dfrac{\\Delta[\\text{H}_2]}{\\Delta t} = \\dfrac{1}{2}\\dfrac{\\Delta[\\text{NH}_3]}{\\Delta t}\\).\n" +
        "- **Units:** concentration per time, mol L⁻¹ s⁻¹ (or mol L⁻¹ min⁻¹). One minute is 60 s, so a rate per minute is divided by 60 to give the rate per second. For gases followed by partial pressure the rate is in atm s⁻¹.\n" +
        "- **Rate and rate constant:** in the rate law, rate \\(= k[\\text{A}]^x[\\text{B}]^y\\), k is the rate constant. With every concentration at 1 mol L⁻¹, rate = k, which is why the 2020 paper (old syllabus) called k the **specific reaction rate**. The rate falls as reactants are used up; k stays fixed at a given temperature.\n" +
        "- **Half-life (t½):** the time in which the concentration of a reactant falls to half of its starting value. The 2020 paper asked this definition beside the rate.",
      formula: {
        label: "Average and instantaneous rate for R → P",
        latex: "r_{av} = -\\frac{\\Delta[\\text{R}]}{\\Delta t}, \\qquad r_{inst} = -\\frac{d[\\text{R}]}{dt}",
      },
      authoredExample: {
        prompt:
          "For \\(\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3\\), the concentration of H₂ falls by 0.090 mol L⁻¹ in 30 s. Find the rate of disappearance of H₂, the rate of the reaction and the rate of formation of NH₃.",
        steps: [
          "Given: \\(\\Delta[\\text{H}_2] = -0.090\\) mol L⁻¹, \\(\\Delta t = 30\\) s.",
          "Rate of disappearance of H₂ \\(= -\\dfrac{\\Delta[\\text{H}_2]}{\\Delta t} = \\dfrac{0.090}{30} = 3.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
          "Rate of reaction \\(= \\dfrac{1}{3} \\times 3.0 \\times 10^{-3} = 1.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
          "Rate of formation of NH₃ \\(= 2 \\times 1.0 \\times 10^{-3} = 2.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
        ],
        answer: "H₂ used at 3.0 × 10⁻³, reaction rate 1.0 × 10⁻³, NH₃ formed at 2.0 × 10⁻³ mol L⁻¹ s⁻¹",
      },
      selfCheckExample: {
        prompt: "Write the rate of \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\) in terms of NO, O₂ and NO₂.",
        steps: ["Minus sign for each reactant, and every term divided by its coefficient."],
        answer: "Rate = −½ d[NO]/dt = −d[O₂]/dt = +½ d[NO₂]/dt",
      },
      practiceSet: [
        { prompt: "How is the instantaneous rate of a reaction found from a graph of reactant concentration against time?", answer: "Draw the tangent to the curve at that time; its slope (taken as positive) is the instantaneous rate" },
        { prompt: "A rate is 4.8 × 10⁻³ mol L⁻¹ min⁻¹. Express it in mol L⁻¹ s⁻¹.", answer: "\\(\\dfrac{4.8 \\times 10^{-3}}{60} = 8.0 \\times 10^{-5}\\) mol L⁻¹ s⁻¹" },
        { prompt: "Define the half-life of a reaction.", answer: "The time in which the concentration of a reactant falls to one half of its initial value" },
      ],
      pyqExampleId: "be405f1d-621f-41dd-ba25-75cb35b507d9",
      traps: [
        {
          title: "A negative answer for the rate",
          body: "The change in [R] is negative, but the rate is not. Put the minus sign in front of \\(\\Delta[\\text{R}]\\) so the rate comes out positive.",
        },
        {
          title: "Multiplying by 60 to get the rate per second",
          body: "A second is shorter than a minute, so less reacts in it. A rate per minute is DIVIDED by 60 to give the rate per second.",
        },
        {
          title: "Forgetting the coefficient",
          body: "In a reaction with unequal coefficients, the rate of disappearance of one reactant is not the rate of the reaction. Divide by the coefficient first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcck-order-rate-law",
      name: "Order from the rate law",
      intuition:
        "The rate law tells you how sharply the rate reacts when you change each concentration. Each power is found in the laboratory, not read from the balanced equation, and the order is just those powers added up.",
      definition:
        "- **Rate law:** rate \\(= k[\\text{A}]^x[\\text{B}]^y\\). The powers x and y are found by experiment and may not equal the coefficients of the balanced equation.\n" +
        "- **Order with respect to A** is x; **overall order** is \\(x + y\\).\n" +
        "- Order can be 0, 1, 2, 3 or even a fraction. A power with a minus sign is added with its sign: it means that species slows the reaction.\n" +
        "- **Zero order:** the rate does not depend on the concentration of the reactant.\n" +
        "- The unit of k also tells the order: mol L⁻¹ s⁻¹ is zero order, s⁻¹ first order, L mol⁻¹ s⁻¹ second order (the general rule is on the Integrated Rate Equations page).",
      formula: {
        label: "Overall order",
        latex: "\\text{rate} = k[\\text{A}]^x[\\text{B}]^y \\;\\Rightarrow\\; n = x + y",
      },
      authoredExample: {
        prompt:
          "For \\(2\\text{NO} + 2\\text{H}_2 \\rightarrow \\text{N}_2 + 2\\text{H}_2\\text{O}\\) the rate law is rate \\(= k[\\text{NO}]^2[\\text{H}_2]\\). State the order in NO, the order in H₂ and the overall order. By what factor does the rate change if [NO] is made three times, [H₂] unchanged?",
        steps: [
          "Order with respect to NO = 2; with respect to H₂ = 1.",
          "Overall order \\(= 2 + 1 = 3\\).",
          "New rate \\(= k(3[\\text{NO}])^2[\\text{H}_2] = 9\\,k[\\text{NO}]^2[\\text{H}_2]\\).",
        ],
        answer: "Orders 2 and 1, overall 3; the rate becomes 9 times",
      },
      selfCheckExample: {
        prompt: "The rate law of a reaction is rate \\(= k[\\text{P}]^0[\\text{Q}]^2\\). What is the overall order, and what happens to the rate if [P] is doubled?",
        steps: ["Add the powers: \\(0 + 2\\). A zero power means P does not affect the rate."],
        answer: "Second order; the rate does not change",
      },
      practiceSet: [
        { prompt: "For rate \\(= k[\\text{A}][\\text{B}]^2\\), by what factor does the rate change when [B] alone is doubled?", answer: "4 times" },
        { prompt: "The rate constant of a reaction is 6.4 × 10⁻³ s⁻¹. What is the order?", answer: "First order, because the unit s⁻¹ has no concentration in it" },
      ],
      pyqExampleId: "ad618d7d-c439-4086-9bbd-836a9af2d541",
      traps: [
        {
          title: "Reading the order from the balanced equation",
          body: "The coefficients of the equation are not the powers of the rate law. The order comes only from the experimental rate law.",
        },
        {
          title: "Dropping the sign of a negative power",
          body: "When a power is negative, subtract it. Adding its size as if it were positive gives an option that looks right and is wrong.",
        },
        {
          title: "Thinking L mol⁻¹ s⁻¹ and mol⁻¹ L s⁻¹ are different",
          body: "The order in which the units are written does not matter. Both are the unit of a second order rate constant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcck-molecularity",
      name: "Order and molecularity, elementary and complex reactions",
      intuition:
        "A balanced equation is the start and the finish of a journey; it hides the route. An elementary reaction gets there in one step. A complex reaction goes through several small steps, and only an elementary step can be counted by how many particles meet in it.",
      definition:
        "- **Elementary reaction:** takes place in one step.\n" +
        "- **Complex reaction:** a sequence of elementary reactions (the mechanism) gives the products.\n" +
        "- **Molecularity:** the number of reacting species (atoms, ions or molecules) taking part in an elementary reaction, which must collide at the same time to bring about the reaction.\n" +
        "- Unimolecular: \\(\\text{NH}_4\\text{NO}_2 \\rightarrow \\text{N}_2 + 2\\text{H}_2\\text{O}\\). Bimolecular: \\(2\\text{HI} \\rightarrow \\text{H}_2 + \\text{I}_2\\). Trimolecular: \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\).\n" +
        "- Three particles seldom meet at once, so molecularity three is rare and such reactions are slow.\n" +
        "- In a complex reaction the slowest step decides the overall rate, so the order is given by the slowest step.",
      table: {
        columns: ["Point", "Order", "Molecularity"],
        rows: [
          { cells: ["Meaning", "Sum of the powers of the concentrations in the rate law", "Number of species colliding at once in an elementary step"], noteAmber: "Board 2020 and 2026 each asked two differences between order and molecularity." },
          { cells: ["How it is found", "By experiment", "From the elementary step as written (a theoretical count)"] },
          { cells: ["Values", "0, 1, 2, 3 or a fraction", "Only a whole number: 1, 2 or 3"] },
          { cells: ["Applies to", "Elementary and complex reactions", "Only elementary reactions"] },
          { cells: ["For a complex reaction", "Given by the slowest step", "Has no meaning for the overall reaction"] },
        ],
      },
      practiceSet: [
        { prompt: "Define a complex reaction.", answer: "A reaction in which the products form through a sequence of elementary steps, not in a single step" },
        { prompt: "Why can molecularity never be zero?", answer: "At least one species must take part in a step for any reaction to happen" },
        { prompt: "What is the molecularity of \\(2\\text{HI} \\rightarrow \\text{H}_2 + \\text{I}_2\\) taken as an elementary step?", answer: "Two: it is bimolecular" },
      ],
      pyqExampleId: "e1b27d5b-1a3e-4728-8287-3f08a2eb1491",
      traps: [
        {
          title: "Giving a fraction for molecularity",
          body: "Molecularity counts particles, so it is always 1, 2 or 3. Only order can be zero or a fraction.",
        },
        {
          title: "Two differences that say one thing",
          body: "\"Order is found by experiment\" and \"order is not theoretical\" are the same point. A two-mark answer needs two separate points, each with both sides.",
        },
      ],
    },
  ],
};
