import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_BC_MEASURE_NOTE: SubtopicNote = {
  subtopicName: "Matter and Measurement",
  title: "Matter and Measurement",
  oneLineDefinition:
    "What a uniform mixture is, how to change a temperature scale and how many figures an answer may keep.",
  whyItMatters:
    "3 questions, 2 of them EASY. The rules are few and fixed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccbc-mixtures",
      name: "Homogeneous and heterogeneous mixtures",
      intuition:
        "Take a spoonful from two different places. If both spoonfuls have the same composition, the mixture is uniform.",
      definition:
        "- **Homogeneous**: same composition everywhere. Sugar solution, salt water, air, brass.\n" +
        "- **Heterogeneous**: composition changes from place to place. Sand in water, oil in water, a mixture of grains.\n" +
        "- **Pure substance**: an element or a compound, with a fixed composition.\n" +
        "- A mixture has no fixed ratio, even when it is uniform.",
      formula: {
        label: "Test for a solution",
        latex: "\\text{same composition everywhere}\\Rightarrow\\text{homogeneous}",
      },
      authoredExample: {
        prompt: "Sort these: brass, muddy water, air without dust.",
        steps: [
          "Brass is a solid solution of zinc in copper, so it is uniform.",
          "Muddy water has bits of soil that settle.",
          "Clean air is a uniform mixture of gases.",
        ],
        answer: "Brass and air are homogeneous, muddy water is heterogeneous",
      },
      selfCheckExample: {
        prompt: "Is petrol mixed with kerosene homogeneous or heterogeneous?",
        steps: [
          "The two liquids mix in all proportions and form one layer.",
        ],
        answer: "Homogeneous",
      },
      practiceSet: [
        { prompt: "Milk seen under a microscope: uniform?", answer: "no" },
        { prompt: "Vinegar: homogeneous or heterogeneous?", answer: "homogeneous" },
        { prompt: "Is a mixture with uniform composition a compound?", answer: "no" },
        { prompt: "Oil shaken with water: how many layers after resting?", answer: "2" },
      ],
      pyqExampleId: "516016ba-d045-4326-b65c-bfd50a84df68",
      traps: [
        {
          title: "Clear does not mean pure",
          body: "A sugar solution is clear and uniform, but it is still a mixture. The question asks about composition, not about purity.",
        },
        {
          title: "Two liquids are not always one phase",
          body: "Oil and water are both liquids, yet they stay apart. Liquid with liquid is uniform only when they dissolve in each other.",
        },
        {
          title: "Small pieces are still pieces",
          body: "Grains with small stones look even from far away. Each piece keeps its own nature, so the mixture is heterogeneous.",
        },
        {
          title: "Stirring is not dissolving",
          body: "Sand can be spread through water by stirring, but it settles again. Dissolved sugar never settles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccbc-scales",
      name: "Temperature scales",
      intuition:
        "Celsius and kelvin have degrees of the same size, only a different zero. Fahrenheit has smaller degrees, so it needs a multiplication too.",
      definition:
        "- \\(T(K)=t(^\\circ C)+273.15\\).\n" +
        "- \\(t(^\\circ F)=\\dfrac95\\,t(^\\circ C)+32\\).\n" +
        "- Back: \\(t(^\\circ C)=\\dfrac59\\,(t(^\\circ F)-32)\\).\n" +
        "- Useful points: water freezes at 0 °C = 32 °F, and boils at 100 °C = 212 °F.\n" +
        "- A **difference** of 1 °C is a difference of 1 K and of 1.8 °F.",
      formula: {
        label: "Celsius to Fahrenheit",
        latex: "F=\\dfrac95C+32",
      },
      authoredExample: {
        prompt: "Change 40 °C to Fahrenheit and kelvin.",
        steps: [
          "\\(\\dfrac95\\times40=72\\), and \\(72+32=104\\).",
          "\\(40+273.15=313.15\\).",
        ],
        answer: "104 °F and 313.15 K",
      },
      selfCheckExample: {
        prompt: "A cold store is at 14 °F. Find the temperature in °C.",
        steps: [
          "\\(14-32=-18\\).",
          "\\(\\dfrac59\\times(-18)=-10\\).",
        ],
        answer: "−10 °C",
      },
      practiceSet: [
        { prompt: "10 °C in °F?", answer: "50 °F" },
        { prompt: "0 °C in K?", answer: "273.15 K" },
        { prompt: "68 °F in °C?", answer: "20 °C" },
        { prompt: "Rise of 5 °C: rise in K?", answer: "5 K" },
      ],
      pyqExampleId: "f6f73f7b-7916-46b8-890f-3d483508f642",
      traps: [
        {
          title: "Adding 32 first",
          body: "Multiply by \\(\\dfrac95\\) first and add 32 after. Going back, take away 32 first. The order cannot be changed.",
        },
        {
          title: "Forgetting the 32",
          body: "\\(\\dfrac95\\times25=45\\) was printed as an option in °F. It is the value before 32 is added.",
        },
        {
          title: "Both halves of the pair",
          body: "The question gave two values together. Check the easy one, kelvin, first: only the options with 298.15 K are left.",
        },
        {
          title: "The point where the scales meet",
          body: "At \\(-40\\) both Celsius and Fahrenheit read the same. Below that, the Fahrenheit number is the smaller one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccbc-figures",
      name: "Significant figures",
      intuition:
        "An answer cannot be more exact than the measurements it came from. Significant figures keep you honest about that.",
      definition:
        "- Non-zero digits count. Zeros between them count.\n" +
        "- Zeros **before** the first non-zero digit do not count: 0.0052 has 2.\n" +
        "- Zeros at the end count if there is a decimal point: 0.200 has 3.\n" +
        "- Counted objects are exact: 22 books has infinite significant figures.\n" +
        "- **Multiply or divide**: keep as many figures as the number with the fewest.\n" +
        "- **Add or subtract**: keep as many decimal places as the number with the fewest.",
      formula: {
        label: "Two different rules",
        latex: "\\times,\\div:\\ \\text{fewest figures}\\qquad +,-:\\ \\text{fewest decimal places}",
      },
      authoredExample: {
        prompt: "Find \\(3.2\\times2.150\\) and \\(3.2+2.150\\) to the right number of figures.",
        steps: [
          "\\(3.2\\times2.150=6.88\\). The fewest figures is 2, so it becomes 6.9.",
          "\\(3.2+2.150=5.350\\). The fewest decimal places is 1, so it becomes 5.4.",
        ],
        answer: "6.9 and 5.4",
      },
      selfCheckExample: {
        prompt: "How many significant figures are there in 0.03040?",
        steps: [
          "The two zeros in front do not count.",
          "3, 0, 4 and the last 0 count.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Figures in 0.0070?", answer: "2" },
        { prompt: "Figures in 10.05?", answer: "4" },
        { prompt: "Decimal places in 5.21 + 3.4?", answer: "1" },
        { prompt: "\\(2.0\\times3.00\\): figures to keep?", answer: "2" },
      ],
      pyqExampleId: "7e5cc633-8c71-42df-a111-073fc784d524",
      traps: [
        {
          title: "Using the product rule for a sum",
          body: "\\(12.11+18.0+1.012=31.122\\) keeps one decimal place, so it is 31.1 with three figures. Counting figures in each number is the wrong rule here.",
        },
        {
          title: "Leading zeros",
          body: "They only fix the place of the decimal point. Write the number as a power of ten and they vanish.",
        },
        {
          title: "All the digits on the calculator",
          body: "\\(2.5\\times1.25=3.125\\) shows four digits, but only two may be kept.",
        },
        {
          title: "Asked for the wrong ones",
          body: "The question asked for the INCORRECT statements. A true statement about counted books does not belong in the answer.",
        },
      ],
    },
  ],
};
