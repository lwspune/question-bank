import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electrical Energy and Power",
  title: "Electrical Energy and Power",
  oneLineDefinition:
    "A current I through a resistance R for time t turns electrical energy W = VIt = I²Rt into heat; the power, the energy per second, is P = VI = I²R = V²/R, and household energy is billed in kilowatt-hours.",
  whyItMatters:
    "6 questions, two each from 2022 and 2025 and one each from 2024 and 2026. Bihar asks the heat produced by a current with the meaning of power and energy (2022, the long answer), the watt in J/s (2022), power as V²/R (2025), the kilowatt-hour as a unit of energy (2025), VIt as energy (2026), and the ratio of the resistances of a 40 W and a 60 W bulb (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-joule-heating",
      name: "Heat produced by a current and electric power",
      intuition:
        "Electrons pushed through a wire keep bumping into the ions and hand them energy, so the wire warms up. The battery does the work, and every joule of it ends up as heat in a plain resistor.",
      definition:
        "**Heat produced** (board long answer):\n" +
        "- Current I flows for time t through resistance R with p.d. V across it. Charge moved: q = It.\n" +
        "- Work done: \\(W = qV = VIt\\). In a resistor all of it becomes heat.\n" +
        "- Using V = IR: \\(H = VIt = I^2Rt = \\dfrac{V^2}{R}t\\) (Joule's law of heating). In calories, \\(H = \\dfrac{I^2Rt}{4.2}\\).\n" +
        "**Electric power:** the rate of using electrical energy, \\(P = \\dfrac{W}{t} = VI = I^2R = \\dfrac{V^2}{R}\\). Unit watt, 1 W = 1 J s⁻¹.\n" +
        "- **Rated appliances** at the same voltage: \\(R = \\dfrac{V^2}{P}\\), so the higher-wattage bulb has the LOWER resistance.",
      formula: {
        label: "Joule heating and power",
        latex: "H = I^2Rt, \\qquad P = VI = I^2R = \\frac{V^2}{R}",
      },
      authoredExample: {
        prompt: "A heater is rated 1000 W, 250 V. Find its resistance, the current it takes, and the heat it gives in 2 minutes.",
        steps: [
          "\\(R = \\dfrac{V^2}{P} = \\dfrac{250^2}{1000} = 62.5\\ \\Omega\\).",
          "\\(I = \\dfrac{P}{V} = \\dfrac{1000}{250} = 4\\) A.",
          "\\(H = Pt = 1000 \\times 120 = 1.2 \\times 10^5\\) J.",
        ],
        answer: "62.5 Ω; 4 A; 1.2 × 10⁵ J",
      },
      selfCheckExample: {
        prompt: "Bulbs of 25 W and 100 W are both rated for 220 V. Find the ratio of their resistances.",
        steps: ["\\(R \\propto \\dfrac{1}{P}\\) at the same V, so \\(\\dfrac{R_{25}}{R_{100}} = \\dfrac{100}{25} = 4\\)."],
        answer: "4 : 1",
      },
      practiceSet: [
        { prompt: "A 5 Ω resistor carries 2 A. Find the power used.", answer: "20 W" },
        { prompt: "Which of two bulbs rated for the same voltage has the thicker filament, 60 W or 100 W?", answer: "100 W (lower resistance)" },
        { prompt: "Write three forms of electric power.", answer: "VI, I²R, V²/R" },
      ],
      pyqExampleId: "bf8975a5-a030-4296-8537-6228c8acf958",
      traps: [
        {
          title: "Bulb ratio turned the wrong way",
          body: "At the same voltage R ∝ 1/P, so the lower-wattage bulb has the HIGHER resistance. The ratio of resistances is the inverse of the ratio of powers.",
        },
        {
          title: "V²R or VR",
          body: "Power is V²/R. Multiplying by R gives wrong units; check P = VI first and substitute I = V/R.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpce-energy-units",
      name: "Electrical energy and its units",
      intuition:
        "Power is how fast energy is used; energy is power kept up for a time. The joule is tiny for a household, so the electricity board counts energy in kilowatt-hours, the 'units' on a bill.",
      definition:
        "- **Electrical energy:** \\(W = Pt = VIt = I^2Rt = \\dfrac{V^2}{R}t\\). SI unit joule.\n" +
        "- **Kilowatt-hour** (the board's 'unit'): energy used by 1 kW in 1 hour. 1 kWh = 1000 W × 3600 s = \\(3.6 \\times 10^6\\) J.\n" +
        "- **Watt** is a unit of POWER: 1 W = 1 J s⁻¹. kW is power; kWh is energy.\n" +
        "- **Units used** = (total watts × hours) ÷ 1000.",
      formula: {
        label: "Electrical energy",
        latex: "W = VIt, \\qquad 1\\ \\text{kWh} = 3.6 \\times 10^6\\ \\text{J}",
      },
      authoredExample: {
        prompt: "Four 50 W fans run 6 hours a day for 30 days. How many units are used? Find the bill at Rs 6 a unit.",
        steps: [
          "Power \\(= 4 \\times 50 = 200\\) W = 0.2 kW. Time \\(= 6 \\times 30 = 180\\) h.",
          "Energy \\(= 0.2 \\times 180 = 36\\) kWh = 36 units. Bill \\(= 36 \\times 6 = \\) Rs 216.",
        ],
        answer: "36 units; Rs 216",
      },
      selfCheckExample: {
        prompt: "Express 2 kWh in joule.",
        steps: ["\\(2 \\times 3.6 \\times 10^6 = 7.2 \\times 10^6\\) J."],
        answer: "7.2 × 10⁶ J",
      },
      practiceSet: [
        { prompt: "Is the kilowatt a unit of energy or of power?", answer: "Power" },
        { prompt: "How many joule make one kilowatt-hour?", answer: "3.6 × 10⁶ J" },
      ],
      pyqExampleId: "04b789d0-1dc8-4c0f-90bf-b241399f8987",
      traps: [
        {
          title: "kWh taken as power",
          body: "kW is power; kW × h is ENERGY. The 'unit' on a bill is a kilowatt-hour of energy.",
        },
        {
          title: "VI taken as energy",
          body: "VI is power. Energy needs the time as well: VIt.",
        },
      ],
    },
  ],
};
