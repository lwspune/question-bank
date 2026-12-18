import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_CE_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of Resistivity",
  title: "Temperature Dependence of Resistivity",
  oneLineDefinition:
    "A metal's resistance rises almost in a straight line with temperature, R = R₀(1 + αt); a semiconductor's falls; alloys such as manganin hardly change.",
  whyItMatters:
    "1 question, from the 2023 paper: give the relation of a conductor's resistance and resistivity with temperature, and define the temperature coefficient of resistance with its unit. It is a full definition answer, so learn the formula, the words of the definition and the unit together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppce-temp-coefficient",
      name: "Temperature coefficient of resistance",
      intuition:
        "Heat a metal and its ions vibrate harder, so the drifting electrons collide more often. The time between collisions falls, and the resistance rises. For moderate temperatures the rise is very nearly a straight line.",
      definition:
        "- For a metal: \\(R_t = R_0(1 + \\alpha t)\\) and \\(\\rho_t = \\rho_0(1 + \\alpha t)\\), where \\(R_0\\), \\(\\rho_0\\) are the values at 0 °C.\n" +
        "- **Temperature coefficient of resistance:** the increase in resistance per unit resistance (at 0 °C) per degree rise of temperature: \\(\\alpha = \\dfrac{R_t - R_0}{R_0 t}\\). Unit °C⁻¹ (or K⁻¹).\n" +
        "- Between two temperatures: \\(\\dfrac{R_2}{R_1} = \\dfrac{1 + \\alpha t_2}{1 + \\alpha t_1}\\).\n" +
        "- **Metals:** α positive (ρ rises because τ falls).\n" +
        "- **Semiconductors and insulators:** α negative (ρ falls because n, the number of free carriers, rises steeply).\n" +
        "- **Alloys** (manganin, constantan, nichrome): very small α, so they are used in standard resistors.",
      formula: {
        label: "Resistance at temperature t",
        latex: "R_t = R_0(1 + \\alpha t), \\qquad \\alpha = \\frac{R_t - R_0}{R_0\\,t}",
      },
      authoredExample: {
        prompt: "A coil has a resistance of 20 Ω at 0 °C and 24 Ω at 50 °C. Find its temperature coefficient of resistance, and its resistance at 100 °C.",
        steps: [
          "\\(\\alpha = \\dfrac{R_t - R_0}{R_0 t} = \\dfrac{24 - 20}{20 \\times 50} = 4 \\times 10^{-3}\\) °C⁻¹.",
          "\\(R_{100} = 20(1 + 4 \\times 10^{-3} \\times 100) = 20 \\times 1.4 = 28\\ \\Omega\\).",
        ],
        answer: "α = 4 × 10⁻³ °C⁻¹; 28 Ω at 100 °C",
      },
      selfCheckExample: {
        prompt: "Is the temperature coefficient of resistance of silicon positive or negative?",
        steps: ["In a semiconductor the number of free carriers rises with temperature, so the resistance falls."],
        answer: "Negative",
      },
      practiceSet: [
        { prompt: "What is the unit of the temperature coefficient of resistance?", answer: "°C⁻¹ (or K⁻¹)" },
        { prompt: "Why is manganin used for standard resistors?", answer: "Its resistance hardly changes with temperature" },
      ],
      pyqExampleId: "45fea33e-e393-4e45-b94e-e9487fc2b9cb",
      traps: [
        {
          title: "Dividing by the wrong resistance",
          body: "α is the rise per unit resistance AT 0 °C: divide by R₀, not by R_t.",
        },
        {
          title: "Same sign for every material",
          body: "α is positive for metals but negative for semiconductors. A question on a thermistor or silicon wants the negative case.",
        },
      ],
    },
  ],
};
