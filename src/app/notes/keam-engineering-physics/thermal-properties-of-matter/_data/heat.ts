import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_TH_HEAT_NOTE: SubtopicNote = {
  subtopicName: "Heat Capacity and Latent Heat",
  title: "Heat Capacity and Latent Heat",
  oneLineDefinition:
    "Heat that changes the temperature, heat that changes the state, and mixtures.",
  whyItMatters:
    "8 questions: 2 from KEAM Pharmacy and 6 from KEAM Engineering (all EASY). Divide the process into steps, one for each change.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepth-mix",
      name: "Specific heat and mixtures",
      intuition:
        "In a closed system the heat given by the hot part is taken by the cold part. The final temperature is an average weighted with \\(ms\\).",
      definition:
        "- \\(Q=ms\\,\\Delta T\\).\n" +
        "- Mixture: \\(T=\\dfrac{m_1s_1T_1+m_2s_2T_2}{m_1s_1+m_2s_2}\\).\n" +
        "- Specific heat capacity belongs to the material and changes a little with temperature. Mass and volume do not matter.\n" +
        "- Heat capacity \\(=ms\\), for the whole body.",
      formula: {
        label: "Temperature of a mixture",
        latex: "T=\\dfrac{m_1s_1T_1+m_2s_2T_2}{m_1s_1+m_2s_2}",
      },
      authoredExample: {
        prompt: "Equal masses of two liquids with specific heats \\(s\\) and \\(1.5s\\) are mixed at \\(T_1\\) and \\(T_2\\). Find the temperature of the mixture.",
        steps: [
          "\\(T=\\dfrac{T_1+1.5T_2}{2.5}\\). Multiply above and below by 2.",
        ],
        answer: "\\(\\dfrac{2T_1+3T_2}{5}\\)",
      },
      selfCheckExample: {
        prompt: "200 g of water at 80 °C is mixed with 300 g of water at 30 °C. Find the final temperature.",
        steps: [
          "\\(\\dfrac{2\\times80+3\\times30}{5}\\).",
        ],
        answer: "50 °C",
      },
      practiceSet: [
        { prompt: "Equal masses of water at 20 °C and 60 °C?", answer: "40 °C" },
        { prompt: "Heat to warm 2 kg of water by 5 °C, s = 4200?", answer: "42 kJ" },
        { prompt: "Mass doubled: specific heat?", answer: "unchanged" },
        { prompt: "Unit of specific heat capacity?", answer: "\\(J\\,kg^{-1}K^{-1}\\)" },
      ],
      pyqExampleId: "efa733dd-1e6b-4c65-bf66-0eb9a1b5eb8d",
      traps: [
        {
          title: "Weight goes with its own temperature",
          body: "The liquid with the larger \\(s\\) pulls the result towards its own temperature. Two options differ only in this order.",
        },
        {
          title: "Plain average",
          body: "\\(\\dfrac{T_1+T_2}{2}\\) is right only when \\(ms\\) is equal for both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepth-latent",
      name: "Latent heat and change of state",
      intuition:
        "While a substance melts or boils, heat goes into separating the molecules, and the temperature stands still. So melting needs its own term.",
      definition:
        "- Change of state: \\(Q=mL\\). Change of temperature: \\(Q=ms\\Delta T\\).\n" +
        "- From ice below zero to warm water: warm the ice, melt it, warm the water, and add the three.\n" +
        "- Melting, freezing, vaporisation, sublimation (solid to vapour), deposition (vapour to solid).\n" +
        "- Regelation: ice melts under pressure and freezes again when the pressure is removed.",
      visualizationSlug: "jee-heating-curve",
      formula: {
        label: "Heat for the whole change",
        latex: "Q=ms_{ice}\\Delta T_1+mL+ms_{water}\\Delta T_2",
      },
      authoredExample: {
        prompt: "Find the heat to change 0.5 kg of ice at −20 °C to water at 20 °C. Take \\(s_{ice}=2100\\), \\(s_{water}=4200\\) and \\(L=3.35\\times10^5\\) in SI units.",
        steps: [
          "Ice: \\(0.5\\times2100\\times20=21\\) kJ.",
          "Melting: 167.5 kJ. Water: \\(0.5\\times4200\\times20=42\\) kJ.",
        ],
        answer: "230.5 kJ",
      },
      selfCheckExample: {
        prompt: "How much ice at 0 °C melts with 67 kJ? (\\(L=3.35\\times10^5\\) J/kg)",
        steps: [
          "\\(\\dfrac{67000}{335000}\\).",
        ],
        answer: "0.2 kg",
      },
      practiceSet: [
        { prompt: "Heat to melt 2 kg of ice at 0 °C, L = 80 kcal/kg?", answer: "160 kcal" },
        { prompt: "Temperature during melting?", answer: "constant" },
        { prompt: "Camphor turns directly to vapour: name?", answer: "sublimation" },
        { prompt: "Heat given out when 1 kg of water at 0 °C freezes, L = 80 kcal/kg?", answer: "80 kcal" },
      ],
      pyqExampleId: "648658a1-907f-4ffe-bce0-552412e46ac2",
      traps: [
        {
          title: "Forgotten step",
          body: "The heat for one kilogram, or for melting alone, is printed as an option. Check that you have a term for each part of the heating curve and that you used the full mass.",
        },
        {
          title: "Two specific heats",
          body: "Ice has about half the specific heat of water. Use the right one below and above \\(0^\\circ C\\).",
        },
        {
          title: "Regelation",
          body: "It is refreezing after pressure is removed. It is not the change from vapour to solid.",
        },
      ],
    },
  ],
};
