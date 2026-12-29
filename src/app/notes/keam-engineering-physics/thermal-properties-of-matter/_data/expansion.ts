import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_TH_EXPANSION_NOTE: SubtopicNote = {
  subtopicName: "Thermal Expansion",
  title: "Thermal Expansion",
  oneLineDefinition:
    "Growth of length, area and volume on heating, stress in a fixed rod, and the special case of water.",
  whyItMatters:
    "6 questions: 1 from KEAM Pharmacy and 5 from KEAM Engineering (all EASY). Coefficients of length, area and volume are in the ratio 1 : 2 : 3.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepth-length",
      name: "Expansion and thermal stress",
      intuition:
        "Every length in a body grows by the same fraction. An area has two lengths and a volume has three, so their fractions are two and three times as large.",
      definition:
        "- \\(\\Delta L=\\alpha L\\Delta T\\), \\(\\beta=2\\alpha\\), \\(\\gamma=3\\alpha\\).\n" +
        "- Percentage change: radius \\(\\alpha\\Delta T\\), area \\(2\\alpha\\Delta T\\), volume \\(3\\alpha\\Delta T\\). The mass does not change.\n" +
        "- A rod that is not allowed to expand: stress \\(=Y\\alpha\\Delta T\\), whatever its length.\n" +
        "- A hole in a plate also becomes larger.",
      formula: {
        label: "Thermal stress",
        latex: "\\dfrac FA=Y\\alpha\\,\\Delta T",
      },
      authoredExample: {
        prompt: "A 2 m rod with \\(\\alpha=1.5\\times10^{-5}\\) per °C is at 10 °C. At what temperature is it longer by 0.6 mm?",
        steps: [
          "\\(\\Delta T=\\dfrac{6\\times10^{-4}}{1.5\\times10^{-5}\\times2}=20\\).",
          "Add this to the first temperature.",
        ],
        answer: "30 °C",
      },
      selfCheckExample: {
        prompt: "A fixed steel rod (\\(Y=2\\times10^{11}\\) Pa, \\(\\alpha=1.2\\times10^{-5}\\) per °C) is heated by 10 °C. Find the stress.",
        steps: [
          "\\(2\\times10^{11}\\times1.2\\times10^{-5}\\times10\\).",
        ],
        answer: "\\(2.4\\times10^7\\) Pa",
      },
      practiceSet: [
        { prompt: "\\(\\gamma=6\\times10^{-5}\\): \\(\\alpha\\)?", answer: "\\(2\\times10^{-5}\\)" },
        { prompt: "Radius grows by 0.1 %: volume grows by?", answer: "0.3 %" },
        { prompt: "A ring is heated: its inner diameter?", answer: "increases" },
        { prompt: "Length of a fixed rod doubled: thermal stress?", answer: "unchanged" },
      ],
      pyqExampleId: "dca59769-c67a-4c86-a903-3042c28b7bff",
      traps: [
        {
          title: "Rise or final temperature",
          body: "\\(\\Delta T\\) is only the rise. Add the starting temperature. The rise itself is one of the options.",
        },
        {
          title: "Length given for stress",
          body: "Thermal stress does not contain the length. A length of 1 m in the stem is extra data.",
        },
        {
          title: "Two or three",
          body: "\\(2\\alpha\\) is for area and \\(3\\alpha\\) for volume. Both products are printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepth-water",
      name: "Water between 0 °C and 4 °C",
      intuition:
        "Most liquids shrink steadily when cooled. Water shrinks only down to a certain temperature and then expands again.",
      definition:
        "- From \\(4^\\circ C\\) down to \\(0^\\circ C\\) water expands and becomes lighter.\n" +
        "- Cold light water stays at the surface and freezes there, while the water below remains liquid.\n" +
        "- Ice conducts heat badly, so it protects the water below.\n" +
        "- Heating water from \\(0^\\circ C\\): its volume first falls and then rises.",
      visualizationSlug: "ht-anomalous-water-expansion",
      formula: {
        label: "Density and volume",
        latex: "\\rho=\\dfrac mV",
      },
      authoredExample: {
        prompt: "A flask is full of water at \\(4^\\circ C\\). What happens if it is cooled a little? What happens if it is heated a little?",
        steps: [
          "At this temperature the volume of a given mass is least.",
          "Any change of temperature makes the volume larger.",
        ],
        answer: "It overflows in both cases (if the flask itself hardly changes).",
      },
      selfCheckExample: {
        prompt: "A lake has ice on top. What is the temperature just under the ice, and near the bottom?",
        steps: [
          "Water touching ice is at the melting point.",
          "The densest water sinks.",
        ],
        answer: "0 °C just under the ice, and about 4 °C at the bottom",
      },
      practiceSet: [
        { prompt: "Volume of water heated from 0 °C to 3 °C?", answer: "decreases" },
        { prompt: "Volume of water heated from 5 °C to 9 °C?", answer: "increases" },
        { prompt: "Is ice lighter than water?", answer: "yes" },
        { prompt: "Is ice a good conductor?", answer: "no" },
      ],
      pyqExampleId: "60a1704a-5910-4376-90af-bd061a396932",
      traps: [
        {
          title: "Pressure is not the reason",
          body: "Options speak of pressure at the bottom or a change of freezing point. The reason lies in the density.",
        },
        {
          title: "Zero degrees",
          body: "Water at \\(0^\\circ C\\) is not at its densest. An option uses this wrong temperature.",
        },
      ],
    },
  ],
};
