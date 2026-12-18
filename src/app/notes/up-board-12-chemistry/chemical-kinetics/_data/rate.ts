import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of a Chemical Reaction",
  title: "Rate of a Reaction: Average, Instantaneous and Each Species",
  oneLineDefinition:
    "How fast a reaction goes, measured as the change in concentration per unit time, worked out over an interval or at one instant, and shared out among the reactants and products by their coefficients.",
  whyItMatters:
    "11 questions, all from UP Board papers of 2023 to 2025. The paper asks you to explain the rate (velocity) of a reaction or to tell average rate from instantaneous rate (2023 twice, 2025 twice). The book's own sum on 2A to products, where A falls from 0.5 to 0.4 mol L⁻¹ in 10 minutes, came in 2023 and again in 2025. Linking the rates of different species came four times: 2A + B to 2C + 3D and the constants K′, K″, K‴ for N₂O₅ (both 2023), an MCQ on ½A to 2B (2024), and the rates of formation of N₂ and H₂ from ammonia on platinum (2025). In 2024 the paper asked what the rate constant means.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcck-average",
      name: "Average rate and instantaneous rate",
      intuition:
        "Think of a bus trip. Distance over total time gives the average speed, but the speedometer shows the speed at one moment. A reaction is the same: the change in concentration over a long interval gives an average rate, while the rate at one moment needs a very short interval. Since a reaction slows down as its reactants are used up, the two numbers are usually different.",
      definition:
        "- **Rate of a reaction:** the change in concentration of a reactant or a product in unit time. It can be given as the rate of decrease of any one reactant or the rate of increase of any one product.\n" +
        "- **Average rate** for \\(\\text{R} \\rightarrow \\text{P}\\) between times \\(t_1\\) and \\(t_2\\): \\(r_{av} = -\\dfrac{\\Delta[\\text{R}]}{\\Delta t} = \\dfrac{\\Delta[\\text{P}]}{\\Delta t}\\), where \\(\\Delta[\\text{R}] = [\\text{R}]_2 - [\\text{R}]_1\\) and \\(\\Delta t = t_2 - t_1\\).\n" +
        "- \\([\\text{R}]\\) goes down, so \\(\\Delta[\\text{R}]\\) is negative. The minus sign in front keeps the rate a positive number.\n" +
        "- **Instantaneous rate:** the rate at one particular moment. It is the average rate as \\(\\Delta t\\) becomes very small: \\(r_{inst} = -\\dfrac{d[\\text{R}]}{dt} = \\dfrac{d[\\text{P}]}{dt}\\).\n" +
        "- **Finding it from a graph:** plot concentration against time and draw a tangent at the chosen time. The slope of the tangent is the instantaneous rate. A straight line joining two points of the curve (a chord) gives only the average rate between them.\n" +
        "- **Units:** mol L⁻¹ s⁻¹ (or mol L⁻¹ min⁻¹). For a gas followed by its partial pressure, atm s⁻¹.\n" +
        "- The rate falls with time because the concentration of the reactants falls.",
      formula: {
        label: "Average and instantaneous rate for R to P",
        latex: "r_{av} = -\\frac{\\Delta[\\text{R}]}{\\Delta t} = \\frac{\\Delta[\\text{P}]}{\\Delta t}, \\qquad r_{inst} = -\\frac{d[\\text{R}]}{dt} = \\frac{d[\\text{P}]}{dt}",
      },
      authoredExample: {
        prompt:
          "In the reaction \\(\\text{A} \\rightarrow \\text{B}\\), the concentration of A drops from 0.64 mol L⁻¹ to 0.40 mol L⁻¹ in 8 minutes. Find the average rate of the reaction in mol L⁻¹ min⁻¹ and in mol L⁻¹ s⁻¹.",
        steps: [
          "Given: \\([\\text{A}]_1 = 0.64\\) mol L⁻¹, \\([\\text{A}]_2 = 0.40\\) mol L⁻¹, \\(\\Delta t = 8\\) min.",
          "Formula: \\(r_{av} = -\\dfrac{\\Delta[\\text{A}]}{\\Delta t} = -\\dfrac{[\\text{A}]_2 - [\\text{A}]_1}{\\Delta t}\\).",
          "Substitution: \\(r_{av} = -\\dfrac{(0.40 - 0.64)\\ \\text{mol L}^{-1}}{8\\ \\text{min}} = \\dfrac{0.24}{8} = 0.03\\) mol L⁻¹ min⁻¹.",
          "Per second: \\(\\dfrac{0.03}{60} = 5.0 \\times 10^{-4}\\) mol L⁻¹ s⁻¹.",
        ],
        answer: "0.03 mol L⁻¹ min⁻¹ = 5.0 × 10⁻⁴ mol L⁻¹ s⁻¹",
      },
      selfCheckExample: {
        prompt:
          "The concentration of a product is 0.010 mol L⁻¹ at 20 s and 0.028 mol L⁻¹ at 50 s. Calculate the average rate of its formation in this interval.",
        steps: ["\\(\\Delta[\\text{P}] = 0.028 - 0.010 = 0.018\\) mol L⁻¹ and \\(\\Delta t = 50 - 20 = 30\\) s.", "Average rate \\(= \\dfrac{0.018}{30} = 6.0 \\times 10^{-4}\\) mol L⁻¹ s⁻¹."],
        answer: "6.0 × 10⁻⁴ mol L⁻¹ s⁻¹",
      },
      practiceSet: [
        { prompt: "Which rate is read from the slope of a tangent to the concentration and time curve: average or instantaneous?", answer: "The instantaneous rate" },
        { prompt: "Express a rate of 4.5 × 10⁻³ mol L⁻¹ s⁻¹ in mol L⁻¹ min⁻¹.", answer: "0.27 mol L⁻¹ min⁻¹ (multiply by 60)" },
        { prompt: "Why does the rate of most reactions fall as time passes?", answer: "The concentration of the reactants keeps falling, and the rate depends on it" },
        { prompt: "Write the unit of rate when the concentration is in mol L⁻¹ and time in minutes.", answer: "mol L⁻¹ min⁻¹" },
      ],
      pyqExampleId: "5ff83a3a-7e27-493c-9b3e-6cfaf5552087",
      traps: [
        {
          title: "Chord and tangent are not the same line",
          body: "A line through two points of the curve gives the average rate over that interval. For the instantaneous rate, the line must touch the curve at the one time asked. In a \"differentiate\" answer, write this point for both rates.",
        },
        {
          title: "A negative rate",
          body: "If you write \\(\\dfrac{\\Delta[\\text{R}]}{\\Delta t}\\) for a reactant without the minus sign, the answer comes out negative. A rate is always reported as a positive number, so keep the minus sign with every reactant term.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-coefficients",
      name: "Rates of different species from the balanced equation",
      intuition:
        "When four molecules of ammonia burn, five molecules of oxygen go with them. So oxygen is used up faster than ammonia, and water, with six molecules formed, appears fastest of all. To get one number for the whole reaction, divide each species' rate by its own coefficient.",
      definition:
        "- For \\(a\\text{A} + b\\text{B} \\rightarrow c\\text{C} + d\\text{D}\\): rate of reaction \\(= -\\dfrac{1}{a}\\dfrac{d[\\text{A}]}{dt} = -\\dfrac{1}{b}\\dfrac{d[\\text{B}]}{dt} = \\dfrac{1}{c}\\dfrac{d[\\text{C}]}{dt} = \\dfrac{1}{d}\\dfrac{d[\\text{D}]}{dt}\\).\n" +
        "- Reactants carry a minus sign, products a plus sign.\n" +
        "- **Two steps for any question:** (1) divide the rate you are given by that species' coefficient: this is the rate of reaction; (2) multiply the rate of reaction by the coefficient of the species asked.\n" +
        "- **Rate of reaction** is one value for the whole reaction. **Rate of disappearance** of a reactant or **rate of formation** of a product is that species' own rate.\n" +
        "- A fractional coefficient follows the same rule: dividing by \\(\\tfrac{1}{2}\\) is the same as multiplying by 2.\n" +
        "- For a zero order reaction, the rate of reaction equals \\(k\\), so each species' rate is \\(k\\) times its coefficient.",
      formula: {
        label: "Rate for aA + bB to cC + dD",
        latex: "\\text{rate} = -\\frac{1}{a}\\frac{d[\\text{A}]}{dt} = -\\frac{1}{b}\\frac{d[\\text{B}]}{dt} = \\frac{1}{c}\\frac{d[\\text{C}]}{dt} = \\frac{1}{d}\\frac{d[\\text{D}]}{dt}",
      },
      authoredExample: {
        prompt:
          "For the reaction \\(4\\text{NH}_3(\\text{g}) + 5\\text{O}_2(\\text{g}) \\rightarrow 4\\text{NO}(\\text{g}) + 6\\text{H}_2\\text{O}(\\text{g})\\), NO is formed at 3.6 × 10⁻³ mol L⁻¹ s⁻¹. Calculate the rate of reaction, the rates of disappearance of NH₃ and O₂, and the rate of formation of H₂O.",
        steps: [
          "Given: \\(\\dfrac{d[\\text{NO}]}{dt} = 3.6 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
          "Formula: rate \\(= -\\dfrac{1}{4}\\dfrac{d[\\text{NH}_3]}{dt} = -\\dfrac{1}{5}\\dfrac{d[\\text{O}_2]}{dt} = \\dfrac{1}{4}\\dfrac{d[\\text{NO}]}{dt} = \\dfrac{1}{6}\\dfrac{d[\\text{H}_2\\text{O}]}{dt}\\).",
          "Rate of reaction \\(= \\dfrac{3.6 \\times 10^{-3}}{4} = 9.0 \\times 10^{-4}\\) mol L⁻¹ s⁻¹.",
          "NH₃ used: \\(4 \\times 9.0 \\times 10^{-4} = 3.6 \\times 10^{-3}\\); O₂ used: \\(5 \\times 9.0 \\times 10^{-4} = 4.5 \\times 10^{-3}\\); H₂O formed: \\(6 \\times 9.0 \\times 10^{-4} = 5.4 \\times 10^{-3}\\) (all mol L⁻¹ s⁻¹).",
        ],
        answer: "Rate 9.0 × 10⁻⁴; NH₃ 3.6 × 10⁻³; O₂ 4.5 × 10⁻³; H₂O 5.4 × 10⁻³ (mol L⁻¹ s⁻¹)",
      },
      selfCheckExample: {
        prompt:
          "In \\(2\\text{NO}(\\text{g}) + \\text{O}_2(\\text{g}) \\rightarrow 2\\text{NO}_2(\\text{g})\\), oxygen is used up at 1.2 × 10⁻⁴ mol L⁻¹ s⁻¹. At what rate is NO₂ formed?",
        steps: ["Rate of reaction \\(= -\\dfrac{d[\\text{O}_2]}{dt} = 1.2 \\times 10^{-4}\\) mol L⁻¹ s⁻¹.", "NO₂ formed: \\(2 \\times 1.2 \\times 10^{-4} = 2.4 \\times 10^{-4}\\) mol L⁻¹ s⁻¹."],
        answer: "2.4 × 10⁻⁴ mol L⁻¹ s⁻¹",
      },
      practiceSet: [
        { prompt: "For \\(3\\text{X} \\rightarrow 2\\text{Y}\\), write \\(-\\dfrac{d[\\text{X}]}{dt}\\) in terms of \\(\\dfrac{d[\\text{Y}]}{dt}\\).", answer: "\\(-\\dfrac{d[\\text{X}]}{dt} = \\dfrac{3}{2}\\dfrac{d[\\text{Y}]}{dt}\\)" },
        { prompt: "In \\(\\text{N}_2\\text{O}_5 \\rightarrow 2\\text{NO}_2 + \\tfrac{1}{2}\\text{O}_2\\), NO₂ is formed at 4.0 × 10⁻⁴ mol L⁻¹ s⁻¹. Find the rate of formation of O₂.", answer: "1.0 × 10⁻⁴ mol L⁻¹ s⁻¹ (rate of reaction 2.0 × 10⁻⁴, times ½)" },
        { prompt: "In \\(\\text{H}_2 + \\text{I}_2 \\rightarrow 2\\text{HI}\\), HI is formed at 0.08 mol L⁻¹ s⁻¹. How fast is H₂ used up?", answer: "0.04 mol L⁻¹ s⁻¹" },
      ],
      pyqExampleId: "c37efaab-b79a-426e-bb48-5722d119dcf6",
      traps: [
        {
          title: "Rate of reaction or rate of formation?",
          body: "Read which one is asked. The rate of reaction is divided by the coefficient; the rate of formation of a product is not. A 2023 long answer asked for both, so give both with labels.",
        },
        {
          title: "Half a molecule in the equation",
          body: "With \\(\\tfrac{1}{2}\\text{O}_2\\) in the equation, the O₂ term is \\(\\dfrac{1}{1/2}\\dfrac{d[\\text{O}_2]}{dt} = 2\\dfrac{d[\\text{O}_2]}{dt}\\). Students often halve it instead of doubling it, and the MCQ options are built on that slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-specific-rate",
      name: "The rate constant (specific reaction rate)",
      intuition:
        "The rate of a reaction keeps changing as the reactants are used up, so it is not a fixed property of the reaction. The rate constant is. It is the rate you would measure if every reactant were at 1 mol L⁻¹, and at a fixed temperature it stays the same however the concentrations change.",
      definition:
        "- **Rate law:** for \\(a\\text{A} + b\\text{B} \\rightarrow\\) products, rate \\(= k[\\text{A}]^x[\\text{B}]^y\\). Here \\(k\\) is the **rate constant** (velocity constant).\n" +
        "- If \\([\\text{A}] = [\\text{B}] = 1\\) mol L⁻¹, then rate \\(= k\\). So \\(k\\) is also called the **specific reaction rate**: the rate at unit concentration of each reactant.\n" +
        "- \\(k\\) does not change with concentration. It changes with temperature (Arrhenius equation, \\(k = Ae^{-E_a/RT}\\)) and when a catalyst is added.\n" +
        "- A larger \\(k\\) means a faster reaction at the same concentrations.\n" +
        "- Its unit depends on the order: mol L⁻¹ s⁻¹ for zero order, s⁻¹ for first order, L mol⁻¹ s⁻¹ for second order.",
      formula: {
        label: "Rate law and the rate constant",
        latex: "\\text{rate} = k[\\text{A}]^x[\\text{B}]^y, \\qquad k = \\frac{\\text{rate}}{[\\text{A}]^x[\\text{B}]^y}",
      },
      authoredExample: {
        prompt:
          "A reaction follows rate \\(= k[\\text{A}][\\text{B}]\\) with \\(k = 2.0 \\times 10^{-3}\\) L mol⁻¹ s⁻¹. Find the rate when \\([\\text{A}] = 0.10\\) mol L⁻¹ and \\([\\text{B}] = 0.20\\) mol L⁻¹. What would the rate be with both at 1 mol L⁻¹?",
        steps: [
          "Given: \\(k = 2.0 \\times 10^{-3}\\) L mol⁻¹ s⁻¹, \\([\\text{A}] = 0.10\\), \\([\\text{B}] = 0.20\\) mol L⁻¹.",
          "Formula: rate \\(= k[\\text{A}][\\text{B}]\\).",
          "Substitution: rate \\(= 2.0 \\times 10^{-3} \\times 0.10 \\times 0.20 = 4.0 \\times 10^{-5}\\) mol L⁻¹ s⁻¹.",
          "At unit concentrations, rate \\(= k \\times 1 \\times 1\\), which is numerically \\(2.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹.",
        ],
        answer: "4.0 × 10⁻⁵ mol L⁻¹ s⁻¹; at unit concentrations the rate equals k numerically",
      },
      selfCheckExample: {
        prompt:
          "For a first order reaction, rate \\(= k[\\text{A}]\\). The rate is 3.6 × 10⁻⁴ mol L⁻¹ s⁻¹ when \\([\\text{A}] = 0.060\\) mol L⁻¹. Find \\(k\\).",
        steps: ["\\(k = \\dfrac{\\text{rate}}{[\\text{A}]} = \\dfrac{3.6 \\times 10^{-4}}{0.060}\\).", "\\(k = 6.0 \\times 10^{-3}\\) s⁻¹."],
        answer: "6.0 × 10⁻³ s⁻¹",
      },
      practiceSet: [
        { prompt: "Does the rate constant of a reaction change when the concentration of a reactant is doubled at the same temperature?", answer: "No. The rate may change, but k stays the same" },
        { prompt: "Name two things that change the value of the rate constant.", answer: "Temperature and a catalyst" },
        { prompt: "Why is the rate constant called the specific reaction rate?", answer: "It equals the rate when every reactant is at unit concentration (1 mol L⁻¹)" },
      ],
      pyqExampleId: "2ae47070-1044-4ce7-bcf1-a8b54b82ca99",
      traps: [
        {
          title: "Rate and rate constant mixed up",
          body: "The rate falls as the reaction goes on; the rate constant does not. Writing \"k decreases with time\" in an \"explain the rate constant\" answer costs the mark.",
        },
      ],
    },
  ],
};
