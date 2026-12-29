import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CK_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Rate, Order and Rate Law",
  title: "Rate, Order and Rate Law",
  oneLineDefinition:
    "Average rate, order from units or experiments, and zero order reactions.",
  whyItMatters:
    "23 questions: 11 from KEAM Pharmacy and 12 from KEAM Engineering (4 from 2024). Order comes from experiment, not from the equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecck-rate",
      name: "Average rate",
      intuition:
        "Rate tells how fast a concentration changes. Over a time interval, divide the change by the time.",
      definition:
        "- For \\(\\mathrm{aA}\\rightarrow \\mathrm{bB}\\): rate \\(=-\\dfrac1a\\dfrac{\\Delta[A]}{\\Delta t}=\\dfrac1b\\dfrac{\\Delta[B]}{\\Delta t}\\).\n" +
        "- The minus sign keeps the rate of a reactant positive.\n" +
        "- Unit: mol/(L s).\n" +
        "- **Pseudo first order**: one reactant is in large excess, as water in the hydrolysis of an ester.",
      formula: {
        label: "Average rate",
        latex: "-\\dfrac{\\Delta[R]}{\\Delta t}",
      },
      authoredExample: {
        prompt: "\\([A]\\) falls from 0.80 M to 0.50 M in 60 s. Find the average rate.",
        steps: [
          "\\(\\dfrac{0.30}{60}\\).",
        ],
        answer: "\\(5\\times10^{-3}\\) mol/(L s)",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{2A}\\rightarrow \\mathrm{B}\\). \\([A]\\) falls at 0.04 mol/(L s). How fast does B form?",
        steps: [
          "Half as fast.",
        ],
        answer: "0.02 mol/(L s)",
      },
      practiceSet: [
        { prompt: "\\(\\mathrm{N_2}+\\mathrm{3H_2}\\rightarrow \\mathrm{2NH_3}\\): \\(\\mathrm{N_2}\\) falls at 1 unit. \\(\\mathrm{NH_3}\\) forms at?", answer: "2 units" },
        { prompt: "Same reaction: hydrogen falls at?", answer: "3 units" },
        { prompt: "Rate of a normal reaction with time?", answer: "falls" },
        { prompt: "0.2 M in 10 s: average rate?", answer: "0.02 mol/(L s)" },
      ],
      pyqExampleId: "f9a8c104-39f3-46a6-b4ac-a7f81dfac7a7",
      traps: [
        {
          title: "Wrong pair of readings",
          body: "Use the readings at the two times named, not the first and the last of the table.",
        },
        {
          title: "Division by the clock time",
          body: "Divide by the length of the interval, not by the later time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecck-law",
      name: "Order and units of the rate constant",
      intuition:
        "The order tells how strongly the rate reacts to concentration. It is measured and may be zero or a fraction.",
      definition:
        "- Rate \\(=k[A]^x[B]^y\\), order \\(=x+y\\).\n" +
        "- Unit of \\(k\\): \\((\\text{mol/L})^{1-n}\\text{s}^{-1}\\). Zero order: mol/(L s). First: \\(\\text{s}^{-1}\\). Second: L/(mol s).\n" +
        "- **Molecularity**: molecules in one elementary step, a whole number from 1 to 3.\n" +
        "- **Complex** reactions go in several steps or side reactions: oxidation of ethane, nitration of phenol.\n" +
        "- \\(\\mathrm{CHCl_3}+\\mathrm{Cl_2}\\): rate \\(=k[CHCl_3][Cl_2]^{1/2}\\).\n" +
        "- \\(\\mathrm{KClO_3}\\) with \\(\\mathrm{FeSO_4}\\) and acid is second order.\n" +
        "- Pseudo first order: water in large excess. Hydrolysis of an ester by acid, and inversion of cane sugar (sucrose).\n" +
        "- First order: hydrogenation of ethene, rate \\(=k[\\mathrm{C_2H_4}]\\).\n" +
        "- \\(\\mathrm{H_2O_2}\\) with \\(\\mathrm{I^-}\\) in alkaline medium: rate \\(=k[\\mathrm{H_2O_2}][\\mathrm{I^-}]\\).",
      formula: {
        label: "Unit of the rate constant",
        latex: "(\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}",
      },
      authoredExample: {
        prompt: "Rate \\(=k[A]^{1/2}[B]^2\\). How does the rate change when \\([A]\\) is made 4 times and \\([B]\\) is doubled?",
        steps: [
          "\\(4^{1/2}\\times2^2\\).",
        ],
        answer: "8 times",
      },
      selfCheckExample: {
        prompt: "The unit of \\(k\\) is L/(mol min). Find the order.",
        steps: [
          "\\(1-n=-1\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Rate does not change with concentration: order?", answer: "0" },
        { prompt: "Concentration tripled, rate 9 times: order?", answer: "2" },
        { prompt: "Can order be a fraction?", answer: "yes" },
        { prompt: "Can molecularity be zero?", answer: "no" },
      ],
      pyqExampleId: "6ca2791b-73af-4e4f-903b-0fa4d15aa3f5",
      traps: [
        {
          title: "Adding coefficients",
          body: "The sum of the coefficients in a long equation is not the order. For \\(\\mathrm{KClO_3}\\) and \\(\\mathrm{FeSO_4}\\) it would be ten, and ten is an option.",
        },
        {
          title: "Power, not product",
          body: "For order three, doubling the concentration gives \\(2^3=8\\) times, not \\(2\\times3=6\\).",
        },
        {
          title: "Fractional law",
          body: "The reaction of chloroform with chlorine looks first order in each. The power of chlorine is one half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecck-initial",
      name: "Order from initial rates",
      intuition:
        "Compare two experiments in which only one concentration changes. Then the change of rate belongs to it alone.",
      definition:
        "- Choose two rows with the same \\([B]\\) to find the order in A, and two rows with the same \\([A]\\) for B.\n" +
        "- \\(\\left(\\dfrac{[A]_2}{[A]_1}\\right)^x=\\dfrac{r_2}{r_1}\\).\n" +
        "- No change of rate: order 0.\n" +
        "- The coefficients in the equation do not help.",
      visualizationSlug: "jee-reaction-order-plots",
      formula: {
        label: "Comparing two runs",
        latex: "\\dfrac{r_2}{r_1}=\\left(\\dfrac{[A]_2}{[A]_1}\\right)^x",
      },
      authoredExample: {
        prompt: "\\([A]\\) goes from 0.1 to 0.3 M at fixed \\([B]\\) and the rate from 0.02 to 0.18. Find the order in A.",
        steps: [
          "\\(3^x=9\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "\\([B]\\) is doubled at fixed \\([A]\\) and the rate becomes 8 times. Find the order in B.",
        steps: [
          "\\(2^y=8\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Concentration halved, rate a quarter: order?", answer: "2" },
        { prompt: "Concentration halved, rate halved: order?", answer: "1" },
        { prompt: "Concentration doubled, rate the same: order?", answer: "0" },
        { prompt: "Orders 2 and 1: total order?", answer: "3" },
      ],
      pyqExampleId: "e0e1283d-1b28-409e-ad57-12647e6e6936",
      traps: [
        {
          title: "Both changed at once",
          body: "If two concentrations differ between the rows, first put in the order you already know.",
        },
        {
          title: "Which number is asked first",
          body: "\"Total order and order in B\" is a pair. Options such as 2,1 and 1,2 stand side by side, so write the total first.",
        },
        {
          title: "Halving",
          body: "A fall to one quarter when the concentration is halved is order 2, not order one half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecck-zero",
      name: "Zero order reactions",
      intuition:
        "When a surface is full, more reactant cannot speed up the reaction. The rate stays constant.",
      definition:
        "- \\([R]=[R]_0-kt\\): a straight line with slope \\(-k\\).\n" +
        "- \\(t_{1/2}=\\dfrac{[R]_0}{2k}\\): larger for a larger start.\n" +
        "- Complete in \\(\\dfrac{[R]_0}{k}\\).\n" +
        "- Examples: \\(\\mathrm{NH_3}\\) on hot platinum, \\(\\mathrm{HI}\\) on gold, some enzyme reactions on surfaces.",
      visualizationSlug: "neet-order-plots",
      formula: {
        label: "Zero order",
        latex: "[R]=[R]_0-kt,\\qquad t_{1/2}=\\dfrac{[R]_0}{2k}",
      },
      authoredExample: {
        prompt: "A zero order reaction has \\(k=0.02\\) mol/(L s) and starts at 1.0 M. Find the concentration after 20 s.",
        steps: [
          "\\(1.0-0.4\\).",
        ],
        answer: "0.6 M",
      },
      selfCheckExample: {
        prompt: "Find its half-life.",
        steps: [
          "\\(\\dfrac{1.0}{2\\times0.02}\\).",
        ],
        answer: "25 s",
      },
      practiceSet: [
        { prompt: "Start doubled: half-life?", answer: "doubled" },
        { prompt: "Slope of concentration against time?", answer: "\\(-k\\)" },
        { prompt: "Time to finish compared with the half-life?", answer: "twice" },
        { prompt: "Unit of \\(k\\)?", answer: "mol/(L s)" },
      ],
      pyqExampleId: "b6bbe7bf-a15a-44c0-b138-2afd61e78b9d",
      traps: [
        {
          title: "Slope with 2.303",
          body: "The factor 2.303 belongs to first order plots with a log.",
        },
        {
          title: "Sign of the slope",
          body: "The reactant decreases, so the line falls. The option with \\(+k\\) is printed.",
        },
        {
          title: "Other decompositions",
          body: "\\(\\mathrm{N_2O_5}\\) and \\(\\mathrm{H_2O_2}\\) decompose by first order. Only the surface reactions are zero order.",
        },
      ],
    },
  ],
};
