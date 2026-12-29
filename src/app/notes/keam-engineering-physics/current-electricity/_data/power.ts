import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_CE_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electrical Power and Heating",
  title: "Electrical Power and Heating",
  oneLineDefinition:
    "Power in resistors, loss in cables, and which form of the formula to use.",
  whyItMatters:
    "9 questions: 4 from KEAM Pharmacy and 5 from KEAM Engineering (4 of them EASY). Look for what is common: current or voltage.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepce-power",
      name: "Power and heat",
      intuition:
        "All forms of the power formula are the same. The useful one contains the quantity that does not change.",
      definition:
        "- \\(P=VI=I^2R=\\dfrac{V^2}{R}\\), heat \\(H=Pt\\).\n" +
        "- Series (same \\(I\\)): \\(H\\propto R\\). Parallel (same \\(V\\)): \\(H\\propto\\dfrac1R\\).\n" +
        "- Cable carrying power \\(P\\) at voltage \\(V\\): \\(I=\\dfrac PV\\) and loss \\(\\dfrac{P^2R_c}{V^2}\\). High voltage gives a small loss.\n" +
        "- Small change of voltage: \\(\\dfrac{\\Delta P}{P}=2\\dfrac{\\Delta V}{V}\\).\n" +
        "- Lamps joined in parallel to their rated voltage: the powers add.",
      formula: {
        label: "Loss in a cable",
        latex: "P_{loss}=\\dfrac{P^2R_c}{V^2}",
      },
      authoredExample: {
        prompt: "A cable of \\(0.5\\ \\Omega\\) carries 8 kW at 400 V. Find the power lost.",
        steps: [
          "\\(I=20\\) A.",
          "\\(400\\times0.5\\).",
        ],
        answer: "200 W",
      },
      selfCheckExample: {
        prompt: "A wire carries a fixed current. Its length is tripled and its radius is unchanged. How does the heat per second change?",
        steps: [
          "\\(P=I^2R\\).",
        ],
        answer: "3 times",
      },
      practiceSet: [
        { prompt: "\\(3\\ \\Omega\\) and \\(6\\ \\Omega\\) in parallel: ratio of heats?", answer: "\\(2:1\\)" },
        { prompt: "\\(3\\ \\Omega\\) and \\(6\\ \\Omega\\) in series: ratio of heats?", answer: "\\(1:2\\)" },
        { prompt: "Transmission voltage made 10 times: loss?", answer: "\\(\\dfrac{1}{100}\\)" },
        { prompt: "100 W for 2 hours?", answer: "0.2 kWh" },
      ],
      pyqExampleId: "ffdce8df-b3a1-4dd5-b9c7-36c585e81b4f",
      traps: [
        {
          title: "Cable voltage",
          body: "The supply voltage is not across the cable, so \\(\\dfrac{V^2}{R_c}\\) is wrong for the loss. Find the current first.",
        },
        {
          title: "Radius twice",
          body: "Resistance goes with \\(\\dfrac{1}{r^2}\\). Half the radius gives 4 times, and together with double the length 8 times.",
        },
        {
          title: "Twice the percentage",
          body: "A fall of voltage by \\(x\\%\\) lowers the power by about \\(2x\\%\\).",
        },
      ],
    },
  ],
};
