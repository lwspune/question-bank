import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_TH_TRANSFER_NOTE: SubtopicNote = {
  subtopicName: "Conduction and Radiation",
  title: "Conduction and Radiation",
  oneLineDefinition:
    "Rate of heat flow through rods, joined rods, and the radiation laws of a black body.",
  whyItMatters:
    "8 questions: 1 from KEAM Pharmacy and 7 from KEAM Engineering (2 of them MODERATE). Compare rates of flow, and use kelvin for radiation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepth-conduction",
      name: "Heat flow through a rod",
      intuition:
        "The flow depends on the difference of temperature, not on how hot the rod is. It is easier through a thick and short rod.",
      definition:
        "- \\(\\dfrac Qt=\\dfrac{KA(T_1-T_2)}{L}\\).\n" +
        "- All dimensions multiplied by \\(n\\): \\(A\\) becomes \\(n^2A\\) and \\(L\\) becomes \\(nL\\), so the rate becomes \\(n\\) times.\n" +
        "- Rods in series, steady state: the same rate in each, so \\(\\dfrac{K_1A(T_1-T)}{L_1}=\\dfrac{K_2A(T-T_2)}{L_2}\\).\n" +
        "- For equal rods the junction is \\(T=\\dfrac{K_1T_1+K_2T_2}{K_1+K_2}\\).",
      formula: {
        label: "Rate of conduction",
        latex: "\\dfrac Qt=\\dfrac{KA(T_1-T_2)}{L}",
      },
      authoredExample: {
        prompt: "Two equal rods with conductivities \\(3K\\) and \\(K\\) are joined. The free end of the first is at 80 °C, of the second at 20 °C. Find the temperature of the junction.",
        steps: [
          "\\(T=\\dfrac{3\\times80+1\\times20}{4}\\).",
        ],
        answer: "65 °C",
      },
      selfCheckExample: {
        prompt: "Length and radius of a rod are both tripled, with the same end temperatures. How does the heat flow change?",
        steps: [
          "Area 9 times, length 3 times.",
        ],
        answer: "3 times",
      },
      practiceSet: [
        { prompt: "Ends at 50 and 80 °C, then at 150 and 180 °C: rates?", answer: "equal" },
        { prompt: "Length doubled, same area: rate?", answer: "halved" },
        { prompt: "Radius doubled, same length: rate?", answer: "4 times" },
        { prompt: "Rate 8 J/s: heat in 1 minute?", answer: "480 J" },
      ],
      pyqExampleId: "b1546669-11ee-48dd-9383-81f15803aeba",
      traps: [
        {
          title: "Rate or total heat",
          body: "If the rate is in joule per second, multiply by the time asked. The rate itself is one of the options.",
        },
        {
          title: "Junction between the ends",
          body: "The temperature of the junction lies between \\(T_1\\) and \\(T_2\\), nearer to the end of the better conductor. Options that hold only \\(T_2-T_1\\) cannot be right.",
        },
        {
          title: "Area changes with the square",
          body: "Halving every dimension does not make the flow \\(\\dfrac18\\). The length is in the denominator and gives back a factor 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepth-radiation",
      name: "Radiation laws",
      intuition:
        "A hotter body radiates much more, and its strongest radiation moves to shorter wavelengths. Gases in the air that hold back this radiation warm the earth.",
      definition:
        "- Stefan's law: \\(E=\\sigma T^4\\) for a black body, with \\(T\\) in kelvin.\n" +
        "- With surroundings at \\(T_0\\): net rate \\(=\\sigma A(T^4-T_0^4)\\).\n" +
        "- Wien's law: \\(\\lambda_mT=\\) constant.\n" +
        "- Global warming: higher average temperature, faster melting of ice caps, rising sea level, spreading deserts.",
      visualizationSlug: "cet-wien-peak",
      formula: {
        label: "Stefan and Wien",
        latex: "\\dfrac{E_1}{E_2}=\\left(\\dfrac{T_1}{T_2}\\right)^4,\\qquad \\lambda_1T_1=\\lambda_2T_2",
      },
      authoredExample: {
        prompt: "A black body is heated from 127 °C to 527 °C. By what factor does its emission rise?",
        steps: [
          "\\(T\\): 400 K to 800 K.",
          "\\(2^4\\).",
        ],
        answer: "16 times",
      },
      selfCheckExample: {
        prompt: "The peak wavelength of a star is half of that of another star. Compare their temperatures.",
        steps: [
          "\\(T\\propto\\dfrac{1}{\\lambda_m}\\).",
        ],
        answer: "The first is twice as hot (in kelvin).",
      },
      practiceSet: [
        { prompt: "Kelvin value of 227 °C?", answer: "500 K" },
        { prompt: "Temperature raised to 3 times (K): emission?", answer: "81 times" },
        { prompt: "Hotter star: bluer or redder?", answer: "bluer" },
        { prompt: "Peak at 600 nm for 5000 K; peak at 6000 K?", answer: "500 nm" },
      ],
      pyqExampleId: "a34dee0e-a900-4d47-832e-8b620126ea8f",
      traps: [
        {
          title: "Celsius in a fourth power",
          body: "Add 273 first. A ratio of the Celsius numbers gives a meaningless answer.",
        },
        {
          title: "Fourth power or first power",
          body: "Emission goes with \\(T^4\\), but the peak wavelength goes with \\(\\dfrac1T\\). For \\(\\dfrac{\\lambda_m}{3}\\) the temperature is \\(3T\\), not \\(81T\\) or \\(9T\\).",
        },
        {
          title: "Which ratio",
          body: "\\(\\dfrac{E_1}{E_2}\\) with the cold state on top is less than 1.",
        },
      ],
    },
  ],
};
