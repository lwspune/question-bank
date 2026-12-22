import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of a Chemical Reaction",
  title: "Rate of Reaction, Rate Constant, Order and Molecularity",
  oneLineDefinition:
    "The rate of a reaction is the change in concentration of a reactant or product per unit time (mol L⁻¹ s⁻¹); the rate constant k is the rate when every concentration is 1 mol L⁻¹, and the order is the sum of the powers in the rate law.",
  whyItMatters:
    "10 questions, the biggest page of the chapter: three from 2023, two from 2024, four from 2025 and one from 2026. Seven are written answers: the definition of rate (2024), two differences between rate and rate constant (2023), the rate determining step and order (2023), three characteristics each of order and of molecularity (2025), and what elementary and complex reactions are (2025). The objective parts ask the order of a rate law (2023), a true or false on the unit of rate (2024) and the unit of k for a second order reaction (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcck-definition",
      name: "What the rate of a reaction means",
      intuition:
        "Watch a reaction in a flask: the reactant is used up and the product builds up. How quickly the concentration changes each second is the rate. Fast reactions like ionic ones finish in a blink; rusting takes months.",
      definition:
        "- **Rate of reaction:** the change in concentration of a reactant or product in unit time.\n" +
        "- For \\(\\text{R} \\rightarrow \\text{P}\\): rate \\(= -\\dfrac{\\Delta[\\text{R}]}{\\Delta t} = +\\dfrac{\\Delta[\\text{P}]}{\\Delta t}\\). The minus sign makes the rate positive, because [R] falls.\n" +
        "- When the equation has coefficients, divide by them: for \\(2\\text{A} \\rightarrow \\text{B}\\), rate \\(= -\\dfrac{1}{2}\\dfrac{\\Delta[\\text{A}]}{\\Delta t} = \\dfrac{\\Delta[\\text{B}]}{\\Delta t}\\).\n" +
        "- **Average rate** is over a time interval; **instantaneous rate** is at one moment, the slope of the tangent to the concentration-time curve.\n" +
        "- **Unit:** mol L⁻¹ s⁻¹. For gases, with pressure in atm, atm s⁻¹.",
      formula: {
        label: "Average rate for R → P",
        latex: "r_{av} = -\\frac{\\Delta[\\text{R}]}{\\Delta t} = \\frac{\\Delta[\\text{P}]}{\\Delta t}",
      },
      authoredExample: {
        prompt:
          "In the reaction \\(2\\text{A} \\rightarrow \\text{B}\\), the concentration of A falls from 0.50 mol L⁻¹ to 0.38 mol L⁻¹ in 40 s. Find the rate of disappearance of A and the average rate of the reaction.",
        steps: [
          "Given: \\(\\Delta[\\text{A}] = 0.38 - 0.50 = -0.12\\) mol L⁻¹, \\(\\Delta t = 40\\) s.",
          "Rate of disappearance of A \\(= -\\dfrac{\\Delta[\\text{A}]}{\\Delta t} = \\dfrac{0.12}{40} = 3.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
          "Rate of reaction \\(= -\\dfrac{1}{2}\\dfrac{\\Delta[\\text{A}]}{\\Delta t} = \\dfrac{3.0 \\times 10^{-3}}{2} = 1.5 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
        ],
        answer: "A disappears at 3.0 × 10⁻³ mol L⁻¹ s⁻¹; the rate of reaction is 1.5 × 10⁻³ mol L⁻¹ s⁻¹",
      },
      selfCheckExample: {
        prompt: "Write the rate of the reaction \\(2\\text{HI} \\rightarrow \\text{H}_2 + \\text{I}_2\\) in terms of HI and of I₂.",
        steps: ["Reactant with a minus sign, each term divided by its coefficient."],
        answer: "Rate = −½ d[HI]/dt = +d[I₂]/dt",
      },
      practiceSet: [
        { prompt: "What is the difference between average rate and instantaneous rate?", answer: "Average rate is taken over a time interval; instantaneous rate is at one moment, the slope of the tangent to the curve" },
        { prompt: "What is the unit of rate for a gas reaction followed by its pressure in atm?", answer: "atm s⁻¹" },
      ],
      pyqExampleId: "052e8f87-9e14-476d-b850-d32fc89f51d6",
      traps: [
        {
          title: "Rate written with a negative value",
          body: "Rate is always positive. Put a minus sign before \\(\\Delta[\\text{R}]\\) for a reactant, because its concentration falls.",
        },
        {
          title: "A definition with no unit",
          body: "A 2-mark definition of rate wants the unit too: mol L⁻¹ s⁻¹. Writing the words alone loses the second mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcck-rate-constant",
      name: "Rate of reaction and rate constant compared",
      intuition:
        "The rate keeps falling as the reactants are used up, like a car slowing as its fuel runs low. The rate constant is a fixed number for the reaction at one temperature, the rate it would have with every concentration held at 1 mol L⁻¹.",
      definition:
        "- **Rate law:** rate \\(= k[\\text{A}]^x[\\text{B}]^y\\). The proportionality constant k is the **rate constant**.\n" +
        "- Put every concentration equal to 1 mol L⁻¹ and rate = k, so k is also called the **specific reaction rate**.\n" +
        "- k does not change with concentration or time; it changes with temperature and with a catalyst.\n" +
        "- Unit of k depends on the order: zero order mol L⁻¹ s⁻¹, first order s⁻¹, second order mol⁻¹ L s⁻¹.",
      table: {
        columns: ["Point", "Rate of reaction", "Rate constant"],
        rows: [
          { cells: ["Meaning", "Change in concentration per unit time", "Rate when every concentration is 1 mol L⁻¹"] },
          { cells: ["Depends on concentration", "Yes", "No"] },
          { cells: ["As the reaction goes on", "Falls with time", "Stays the same"] },
          { cells: ["Unit", "Always mol L⁻¹ s⁻¹", "Depends on the order"], noteAmber: "Board 2023 asked two differences, and 2026 asked the unit of k for a second order reaction." },
          { cells: ["Changes with temperature", "Yes", "Yes"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the rate constant called the specific reaction rate?", answer: "It equals the rate when every reactant concentration is 1 mol L⁻¹" },
        { prompt: "A rate constant has the unit mol L⁻¹ s⁻¹. What is the order of the reaction?", answer: "Zero order" },
        { prompt: "Does doubling the concentration of a reactant change k?", answer: "No: k changes only with temperature or a catalyst" },
      ],
      pyqExampleId: "1c0c665d-a0a4-441f-9e2e-d1856feac006",
      traps: [
        {
          title: "Same unit for rate and k",
          body: "Only for a zero order reaction are the units the same. For second order, k is mol⁻¹ L s⁻¹ while the rate is still mol L⁻¹ s⁻¹.",
        },
        {
          title: "k changes as the reaction slows",
          body: "The RATE falls as reactants are used up; k stays fixed at a given temperature.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcck-order",
      name: "Order of reaction and the rate determining step",
      intuition:
        "The powers in the rate law tell you how sensitive the rate is to each reactant. Add them up and you get one number, the order. When a reaction has several steps, the slowest one sets the pace, like the slowest runner in a relay team.",
      definition:
        "- **Order:** the sum of the powers of the concentration terms in the rate law. For rate \\(= k[\\text{A}]^x[\\text{B}]^y\\), order \\(= x + y\\); x is the order with respect to A.\n" +
        "- Order is found **by experiment**, never from the balanced equation.\n" +
        "- It can be 0, 1, 2, 3 or a fraction. Zero order means the rate does not depend on concentration.\n" +
        "- It applies to elementary and complex reactions alike.\n" +
        "- **Rate determining step:** in a reaction of several steps, the slowest step controls the overall rate.",
      formula: {
        label: "Order from the rate law",
        latex: "\\text{Rate} = k[\\text{A}]^x[\\text{B}]^y, \\qquad \\text{order} = x + y",
      },
      authoredExample: {
        prompt: "A reaction has the rate law Rate \\(= k[\\text{P}]^2[\\text{Q}]^{1/2}\\). Give the order with respect to each reactant and the overall order.",
        steps: [
          "Order with respect to P = 2.",
          "Order with respect to Q \\(= \\dfrac{1}{2}\\).",
          "Overall order \\(= 2 + \\dfrac{1}{2} = \\dfrac{5}{2}\\).",
        ],
        answer: "2 in P, ½ in Q, overall 5/2 (two and a half)",
      },
      selfCheckExample: {
        prompt: "What is the order of a reaction whose rate law is Rate \\(= k[\\text{X}][\\text{Y}]^0\\)?",
        steps: ["Add the powers: \\(1 + 0\\)."],
        answer: "First order (the rate does not depend on [Y])",
      },
      practiceSet: [
        { prompt: "In a two-step reaction the first step is fast and the second slow. Which step decides the overall rate?", answer: "The second (slow) step" },
        { prompt: "Can the order of a reaction be a fraction?", answer: "Yes, for example ½ or 3/2, because it is found by experiment" },
      ],
      pyqExampleId: "5c195a0a-338c-4a3b-9a57-ac2dad717e1c",
      traps: [
        {
          title: "Order read from the coefficients",
          body: "KClO₃ + 6FeSO₄ + 3H₂SO₄ looks like a tenth order reaction from its equation, but by experiment it is second order. Order comes from the rate law only.",
        },
        {
          title: "Two and a half and 2.5 as different answers",
          body: "In an MCQ two options can show the same value written two ways. Work out the sum first, then match the value, not the look of the option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcck-elementary",
      name: "Elementary and complex reactions, and molecularity",
      intuition:
        "Some reactions happen in one go: the molecules meet and the products form. Most go through a chain of small steps, with short-lived intermediates that never appear in the overall equation.",
      definition:
        "- **Elementary reaction:** takes place in a single step. Its order equals its molecularity.\n" +
        "- **Complex reaction:** takes place through a sequence of elementary steps (the mechanism). Its order is found by experiment and is given by the slowest step.\n" +
        "- Example of a complex reaction: \\(2\\text{H}_2\\text{O}_2 \\xrightarrow{\\text{I}^-,\\ \\text{alkaline}} 2\\text{H}_2\\text{O} + \\text{O}_2\\) goes in two steps: \\(\\text{H}_2\\text{O}_2 + \\text{I}^- \\rightarrow \\text{H}_2\\text{O} + \\text{IO}^-\\) (slow), then \\(\\text{H}_2\\text{O}_2 + \\text{IO}^- \\rightarrow \\text{H}_2\\text{O} + \\text{I}^- + \\text{O}_2\\) (fast). IO⁻ is the intermediate.\n" +
        "- **Molecularity:** the number of reacting species that must collide at the same time in an elementary reaction. It is always a whole number (1, 2 or 3), never zero or a fraction.\n" +
        "- Molecularity above three is very rare, because three or more particles seldom collide at the same instant.\n" +
        "- Molecularity has no meaning for a complex reaction as a whole; each step has its own.",
      table: {
        columns: ["Point", "Elementary reaction", "Complex reaction"],
        rows: [
          { cells: ["Number of steps", "One", "Two or more"] },
          { cells: ["Intermediate", "None", "Formed and used up (IO⁻ in the H₂O₂ example)"] },
          { cells: ["Order", "Equals the molecularity", "Found by experiment, set by the slowest step"] },
          { cells: ["Molecularity", "1, 2 or 3", "No meaning for the overall reaction"] },
          { cells: ["Example", "2HI → H₂ + I₂", "2H₂O₂ → 2H₂O + O₂ with I⁻"], noteAmber: "Board 2025 asked both definitions as an OR pair, and three characteristics of molecularity." },
        ],
      },
      practiceSet: [
        { prompt: "Name the intermediate in the iodide catalysed decomposition of hydrogen peroxide.", answer: "The hypoiodite ion, IO⁻" },
        { prompt: "KClO₃ + 6FeSO₄ + 3H₂SO₄ is second order by experiment. What does this tell you about how it takes place?", answer: "It is a complex reaction: it takes place in several steps" },
        { prompt: "What is the molecularity of 2NO + O₂ → 2NO₂ as an elementary step?", answer: "Three (termolecular)" },
      ],
      pyqExampleId: "b9d402f1-923a-4d3f-b8f4-c1ee9ad09715",
      traps: [
        {
          title: "Molecularity of zero",
          body: "Order can be zero; molecularity cannot. At least one species must take part, so molecularity is 1, 2 or 3.",
        },
        {
          title: "Molecularity of a complex reaction",
          body: "Do not count the molecules in the overall equation of a complex reaction. Molecularity belongs to one elementary step only.",
        },
      ],
    },
  ],
};
