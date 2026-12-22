import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CK_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Influencing Rate of a Reaction",
  title: "Rate Law, Rate Constant, Order and Molecularity",
  oneLineDefinition:
    "The rate depends on concentration (pressure for gases), temperature and a catalyst; the rate law Rate = k[A]^x[B]^y gives the overall order x + y, k is the rate when every concentration is 1 mol L⁻¹, and molecularity counts the species that collide in one elementary step.",
  whyItMatters:
    "11 questions, the biggest page of the chapter: four from 2023, one from 2024, five from 2025 and one from 2026. Eight are written answers: two differences between rate and rate constant (2023), the rate determining step and order (2023), two differences between molecularity and order (2023), the definition of molecularity (2024), three characteristics each of order and of molecularity (2025), and what elementary and complex reactions are (2025). The objective parts ask the overall order of the same rate law in 2023 and 2025 (powers of one half and three halves) and the unit of k for a second order reaction (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcck-rate-law",
      name: "Using the rate law",
      intuition:
        "The rate law is a recipe for how the rate responds when you change a concentration. A reactant with power 1 doubles the rate when it is doubled; one with power 2 makes it four times faster. The overall order is just the total of the powers.",
      definition:
        "- **Factors:** the rate depends on the concentration of the reactants (pressure in the case of gases), the temperature and a catalyst.\n" +
        "- **Rate law:** Rate \\(= k[\\text{A}]^x[\\text{B}]^y\\), found by experiment.\n" +
        "- **Overall order** \\(= x + y\\).\n" +
        "- If [A] is multiplied by a factor n, the rate is multiplied by \\(n^x\\).\n" +
        "- A power of zero means changing that concentration has no effect on the rate.",
      formula: {
        label: "Effect of changing a concentration",
        latex: "\\frac{\\text{Rate}_2}{\\text{Rate}_1} = \\left(\\frac{[\\text{A}]_2}{[\\text{A}]_1}\\right)^x \\left(\\frac{[\\text{B}]_2}{[\\text{B}]_1}\\right)^y",
      },
      authoredExample: {
        prompt: "For Rate \\(= k[\\text{A}][\\text{B}]^2\\), find the overall order, and the change in rate when [A] is doubled and [B] is trebled together.",
        steps: [
          "Overall order \\(= 1 + 2 = 3\\).",
          "New rate \\(= k(2[\\text{A}])(3[\\text{B}])^2 = k \\times 2 \\times 9 \\times [\\text{A}][\\text{B}]^2\\).",
          "New rate \\(= 18 \\times\\) old rate.",
        ],
        answer: "Third order; the rate becomes 18 times",
      },
      selfCheckExample: {
        prompt: "The rate law for \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\) is Rate \\(= k[\\text{NO}]^2[\\text{O}_2]\\). What is the overall order?",
        steps: ["Add the powers: \\(2 + 1\\)."],
        answer: "Third order",
      },
      practiceSet: [
        { prompt: "A reaction is second order in A. What happens to the rate when [A] is halved?", answer: "It becomes one quarter: \\((\\tfrac{1}{2})^2 = \\tfrac{1}{4}\\)" },
        { prompt: "Name three factors that affect the rate of a reaction.", answer: "Concentration (pressure for gases), temperature and a catalyst" },
        { prompt: "For Rate \\(= k[\\text{A}]^3\\), by what factor does the rate rise when [A] is doubled?", answer: "\\(2^3 = 8\\) times" },
      ],
      pyqExampleId: "d26bc71a-ae5c-4fbc-8eb9-9a36f0888f6e",
      traps: [
        {
          title: "Multiplying by the power",
          body: "Trebling a concentration that carries power 2 multiplies the rate by \\(3^2 = 9\\), not by \\(3 \\times 2 = 6\\).",
        },
        {
          title: "Adding the denominators of fractional powers",
          body: "Add fractions as fractions: \\(\\tfrac{1}{4} + \\tfrac{3}{4} = 1\\). A hurried student adds tops and bottoms and picks a wrong option such as 4/8.",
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
    {
      kind: "reference" as const,
      slug: "mpcck-order-molecularity",
      name: "Order and molecularity told apart",
      intuition:
        "Order is what an experiment tells you about the rate. Molecularity is what a picture of one collision tells you. For a one-step reaction they agree; for a many-step reaction only order makes sense.",
      definition:
        "- **Order:** the sum of the powers of the concentrations in the experimental rate law.\n" +
        "- **Molecularity:** the number of reacting species colliding at the same time in an elementary step.\n" +
        "- For a complex reaction, the order is given by the slowest step, and the molecularity of that slowest step equals the order of the overall reaction.",
      table: {
        columns: ["Point", "Order", "Molecularity"],
        rows: [
          { cells: ["Meaning", "Sum of the powers in the rate law", "Number of species colliding in one elementary step"] },
          { cells: ["How it is found", "By experiment", "From the mechanism, a theoretical idea"] },
          { cells: ["Possible values", "0, 1, 2, 3 or a fraction", "1, 2 or 3 only"], noteAmber: "Board 2023 asked any two differences, 2 marks." },
          { cells: ["Applies to", "Elementary and complex reactions", "Elementary reactions only"] },
          { cells: ["Effect of conditions", "Can change (NH₃ on hot platinum is zero order at high pressure)", "Does not change"] },
        ],
      },
      practiceSet: [
        { prompt: "Can a reaction have a molecularity of zero?", answer: "No: molecularity is always 1, 2 or 3" },
        { prompt: "For a complex reaction, how is the overall order related to the slowest step?", answer: "The molecularity of the slowest step equals the order of the overall reaction" },
      ],
      pyqExampleId: "48bef162-236e-4de5-a52a-2cfe84e5dbc5",
      traps: [
        {
          title: "A difference that covers one side",
          body: "Each difference must state BOTH sides: 'order can be fractional, molecularity is always a whole number'. Half a pair earns half the mark.",
        },
      ],
    },
  ],
};
