import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EL_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electric Power and Energy",
  title: "Electric Power, the Kilowatt Hour and Rated Appliances",
  oneLineDefinition:
    "Electric power is the rate at which electric energy is used, P = VI = I²R = V²/R, in watts; energy is sold in kilowatt hours.",
  whyItMatters:
    "2 questions, both MCQs from 2024: which expressions give electric power, and the total power of two rated appliances run on a lower supply voltage. The second is the hardest question of the chapter in this bank.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsel-three-power-forms",
      name: "Power: P = VI and its two other forms",
      intuition:
        "Power tells you how fast an appliance uses energy. Since V = IR, the one formula P = VI can be written in two more ways; pick the one that uses the values the question gives.",
      definition:
        "- **Electric power** is the rate at which electric energy is consumed (used up): \\(P = VI\\).\n" +
        "- Putting \\(V = IR\\): \\(P = I^2 R\\). Putting \\(I = \\dfrac{V}{R}\\): \\(P = \\dfrac{V^2}{R}\\).\n" +
        "- SI unit: the **watt (W)**. **1 W** is the power used when 1 A flows at a potential difference of 1 V. 1 kilowatt (kW) = 1000 W.\n" +
        "- **Energy = power × time.** The commercial unit of electric energy is the **kilowatt hour (kW h)**, often called one **unit**.\n" +
        "- 1 kW h = 1000 W × 3600 s = 3.6 × 10⁶ J.",
      formula: {
        label: "Electric power",
        latex: "P = V I = I^2 R = \\frac{V^2}{R}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power, in watt" },
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "An electric heater is rated 1100 W on a 220 V supply. Find the current it draws and its resistance.",
        steps: [
          "Given: \\(P = 1100\\) W, \\(V = 220\\) V.",
          "\\(I = \\dfrac{P}{V} = \\dfrac{1100}{220} = 5\\) A.",
          "\\(R = \\dfrac{V}{I} = \\dfrac{220}{5} = 44\\ \\Omega\\). Check: \\(\\dfrac{V^2}{R} = \\dfrac{48400}{44} = 1100\\) W.",
        ],
        answer: "5 A; 44 Ω",
      },
      selfCheckExample: {
        prompt: "A 2 kW geyser runs for 3 hours a day. How many units of electric energy does it use in 30 days?",
        steps: [
          "Energy in one day = \\(2\\ \\text{kW} \\times 3\\ \\text{h} = 6\\) kW h.",
          "In 30 days: \\(6 \\times 30 = 180\\) kW h.",
        ],
        answer: "180 units (kW h)",
      },
      practiceSet: [
        { prompt: "How many joules make one kilowatt hour?", answer: "3.6 × 10⁶ J" },
        { prompt: "A current of 3 A flows through a 10 Ω resistor. Find the power.", answer: "P = I²R = 9 × 10 = 90 W" },
        { prompt: "What is the commercial unit of electric energy?", answer: "The kilowatt hour (kW h)" },
      ],
      pyqExampleId: "757514f6-b4a5-48bf-b556-70773f1e6c7f",
      traps: [
        {
          title: "Kilowatt hour as a unit of power",
          body: "The kilowatt hour is a unit of ENERGY. The watt and the kilowatt are units of power.",
        },
        {
          title: "Picking only one form",
          body: "VI, I²R and V²/R are the same power. When all three are listed with \"all of these\", that option is right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsel-rated-on-low-supply",
      name: "A rated appliance on a different voltage",
      intuition:
        "A label such as \"100 W, 220 V\" tells you the power only at 220 V. The coil's resistance stays the same, so on a lower voltage the power falls, and it falls with the square of the voltage.",
      definition:
        "- From the rating, find the fixed resistance: \\(R = \\dfrac{V_{\\text{rated}}^2}{P_{\\text{rated}}}\\).\n" +
        "- On the new supply: \\(P = \\dfrac{V^2}{R}\\). Shortcut: \\(P = P_{\\text{rated}} \\times \\left(\\dfrac{V}{V_{\\text{rated}}}\\right)^2\\).\n" +
        "- At half the rated voltage, an appliance uses one quarter of its rated power.\n" +
        "- Appliances in a house are in parallel, so each gets the full supply voltage, and the total power is the **sum** of their powers.",
      formula: {
        label: "Power on a new voltage",
        latex: "P = P_{\\text{rated}}\\left(\\frac{V}{V_{\\text{rated}}}\\right)^2",
      },
      authoredExample: {
        prompt: "A bulb is rated 100 W, 220 V. Find its resistance and the power it uses on a 110 V supply.",
        steps: [
          "\\(R = \\dfrac{220^2}{100} = \\dfrac{48400}{100} = 484\\ \\Omega\\).",
          "On 110 V: \\(P = \\dfrac{110^2}{484} = \\dfrac{12100}{484} = 25\\) W.",
          "Check with the shortcut: \\(100 \\times \\left(\\dfrac{110}{220}\\right)^2 = 100 \\times \\dfrac{1}{4} = 25\\) W.",
        ],
        answer: "484 Ω; 25 W",
      },
      selfCheckExample: {
        prompt: "A heater is rated 500 W, 250 V. What power does it use on a 150 V supply?",
        steps: [
          "\\(R = \\dfrac{250^2}{500} = \\dfrac{62500}{500} = 125\\ \\Omega\\).",
          "\\(P = \\dfrac{150^2}{125} = \\dfrac{22500}{125} = 180\\) W.",
        ],
        answer: "180 W",
      },
      practiceSet: [
        { prompt: "An appliance runs at half its rated voltage. What fraction of its rated power does it use?", answer: "One quarter" },
        { prompt: "A 1000 W iron and a 750 W mixer both run on their rated voltage in a house. What is the total power?", answer: "1750 W, because appliances in parallel add their powers" },
      ],
      pyqExampleId: "b631c182-0ae5-4af2-83d5-d9167b0e551e",
      traps: [
        {
          title: "Using the rated power on a lower voltage",
          body: "The rated power holds only at the rated voltage. Find R first; R does not change, the power does.",
        },
        {
          title: "Halving the power when the voltage is halved",
          body: "Power goes as the square of the voltage. Half the voltage gives one quarter of the power, not one half.",
        },
      ],
    },
  ],
};
