import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_CE_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electrical Energy and Power",
  title: "Electrical Energy and Power",
  oneLineDefinition:
    "A current I through a resistor with p.d. V across it turns electrical energy into heat at the rate P = VI = I²R = V²/R, so an appliance rated P watts at V volts has resistance R = V²/P, and at the same voltage the lower-wattage bulb has the higher resistance.",
  whyItMatters:
    "2 questions, both from 2023 and both two-step numericals: the resistance of a bulb rated 200 W for a 220 V supply, and the ratio of the resistances of a 100 W and a 400 W bulb made for the same voltage.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppce-power-rating",
      name: "Electric power and the rating of an appliance",
      intuition:
        "Electrons pushed through a resistor keep colliding with its atoms and hand over the energy they pick up, so the atoms vibrate harder and the resistor heats up. Power is how fast that energy is handed over. A label such as '60 W, 230 V' gives the power the appliance takes on that voltage, and from it you can find its resistance.",
      definition:
        "- In time Δt a charge ΔQ = IΔt falls through a p.d. V, so the energy given out as heat is \\(\\Delta W = IV\\Delta t\\).\n" +
        "- **Power**, the energy per unit time: \\(P = IV\\). Using V = IR, \\(P = I^2R = \\dfrac{V^2}{R}\\). SI unit watt, 1 W = 1 J/s.\n" +
        "- **Energy** used in time t: \\(W = Pt = VIt = I^2Rt\\), in joule.\n" +
        "- The source of this energy is the cell or supply: in a simple circuit it is the chemical energy of the cell.\n" +
        "- **Rating P watts at V volts:** the resistance is \\(R = \\dfrac{V^2}{P}\\) and the working current is \\(I = \\dfrac{P}{V}\\).",
      formula: {
        label: "Electric power",
        latex: "P = VI = I^2R = \\frac{V^2}{R}, \\qquad R = \\frac{V^2}{P}",
      },
      authoredExample: {
        prompt: "A heater is rated 920 W, 230 V. Find its resistance, the current it draws on that supply and the energy it gives out in 5 minutes.",
        steps: [
          "Given: P = 920 W, V = 230 V, t = 5 min = 300 s.",
          "\\(R = \\dfrac{V^2}{P} = \\dfrac{230^2}{920} = \\dfrac{52\\,900}{920} = 57.5\\ \\Omega\\).",
          "\\(I = \\dfrac{P}{V} = \\dfrac{920}{230} = 4\\) A.",
          "\\(W = Pt = 920 \\times 300 = 2.76 \\times 10^{5}\\) J.",
        ],
        answer: "57.5 Ω; 4 A; \\(2.76 \\times 10^{5}\\) J",
      },
      selfCheckExample: {
        prompt: "A 6 Ω resistor carries a current of 1.5 A. Find the power turned into heat in it.",
        steps: ["\\(P = I^2R = 1.5^2 \\times 6 = 2.25 \\times 6 = 13.5\\) W."],
        answer: "13.5 W",
      },
      practiceSet: [
        { prompt: "Write the watt in terms of the joule and the second.", answer: "1 W = 1 J/s" },
        { prompt: "A 12 V lamp has a resistance of 24 Ω. Find the power it takes.", answer: "6 W" },
        { prompt: "Which form of the power formula suits a problem that gives V and R?", answer: "\\(P = \\dfrac{V^2}{R}\\)" },
      ],
      pyqExampleId: "29a53501-8ebc-4217-9b39-60874d660ce8",
      traps: [
        {
          title: "Power written as V²R",
          body: "Power is \\(V^2/R\\). Check with \\(P = VI\\) and \\(I = V/R\\): the R goes below the line.",
        },
        {
          title: "Answer without its unit",
          body: "The answer to a 'find the resistance' question is in Ω. A bare number loses the mark for the unit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppce-bulb-ratio",
      name: "Comparing two bulbs made for the same voltage",
      intuition:
        "On the same voltage, a bulb that takes more power must let more current through, so its resistance must be smaller. Power rating and resistance go opposite ways.",
      definition:
        "- At the same V, \\(R = \\dfrac{V^2}{P}\\) gives \\(R \\propto \\dfrac{1}{P}\\).\n" +
        "- So \\(\\dfrac{R_1}{R_2} = \\dfrac{P_2}{P_1}\\): the ratio of resistances is the ratio of powers turned upside down.\n" +
        "- The **lower-wattage** bulb has the **higher** resistance.\n" +
        "- Use \\(P = V^2/R\\), not \\(P = I^2R\\): the bulbs share the same rated voltage, not the same current.",
      formula: {
        label: "Two bulbs rated for the same voltage",
        latex: "\\frac{R_1}{R_2} = \\frac{P_2}{P_1}",
      },
      authoredExample: {
        prompt: "Two lamps are rated 40 W and 200 W, both for the same supply voltage. Find the ratio of their resistances and say which lamp has the larger resistance.",
        steps: [
          "At the same voltage \\(R = \\dfrac{V^2}{P}\\), so \\(R \\propto \\dfrac{1}{P}\\).",
          "\\(\\dfrac{R_{40}}{R_{200}} = \\dfrac{200}{40} = 5\\).",
          "So \\(R_{40} : R_{200} = 5 : 1\\); the 40 W lamp has the larger resistance.",
        ],
        answer: "5 : 1; the 40 W lamp",
      },
      selfCheckExample: {
        prompt: "Two heaters rated 500 W and 1500 W work on the same supply. Find the ratio of the resistance of the 500 W heater to that of the 1500 W heater.",
        steps: ["\\(\\dfrac{R_{500}}{R_{1500}} = \\dfrac{1500}{500} = 3\\), so the ratio is 3 : 1."],
        answer: "3 : 1",
      },
      practiceSet: [
        { prompt: "Two bulbs rated 60 W and 120 W are made for the same voltage. Which has the higher resistance, and how many times?", answer: "The 60 W bulb, twice as much" },
        { prompt: "At a fixed voltage, how does the resistance of an appliance depend on its power rating?", answer: "Inversely: \\(R \\propto 1/P\\)" },
      ],
      pyqExampleId: "698b9c81-b20b-45e3-97f8-62bbadfb4bfa",
      traps: [
        {
          title: "Ratio written the way round of the powers",
          body: "At the same voltage the resistance ratio is the powers' ratio turned upside down. The lower-wattage bulb always comes out with the larger R.",
        },
        {
          title: "Using P = I²R for rated bulbs",
          body: "\\(P = I^2R\\) makes R seem to grow with P, but that holds only at the same current. Bulbs rated for the same voltage are compared with \\(P = V^2/R\\).",
        },
      ],
    },
  ],
};
