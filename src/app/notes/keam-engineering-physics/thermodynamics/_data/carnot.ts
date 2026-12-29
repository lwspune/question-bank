import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_TD_CARNOT_NOTE: SubtopicNote = {
  subtopicName: "Carnot Engine",
  title: "Carnot Engine",
  oneLineDefinition:
    "Efficiency from two temperatures or from two amounts of heat.",
  whyItMatters:
    "11 questions: 2 from KEAM Pharmacy and 9 from KEAM Engineering (4 from 2026). Kelvin first, then one formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keptd-temperature",
      name: "Efficiency from the temperatures",
      intuition:
        "The best possible engine still gives some heat to the sink. How much depends only on the two temperatures.",
      definition:
        "- \\(\\eta=1-\\dfrac{T_2}{T_1}\\), with \\(T_1\\) the source and \\(T_2\\) the sink, in kelvin.\n" +
        "- Source from efficiency: \\(T_1=\\dfrac{T_2}{1-\\eta}\\).\n" +
        "- It does not depend on the working substance.\n" +
        "- It would be \\(100\\%\\) only for a sink at 0 K.\n" +
        "- To raise it, make the source hotter or the sink colder.",
      visualizationSlug: "cet-carnot-engine",
      formula: {
        label: "Efficiency",
        latex: "\\eta=1-\\dfrac{T_2}{T_1}",
      },
      authoredExample: {
        prompt: "An engine works between 227 °C and 127 °C. To what temperature must the source be raised to double the efficiency?",
        steps: [
          "\\(\\eta=1-\\dfrac{400}{500}=0.2\\).",
          "\\(0.4=1-\\dfrac{400}{T}\\), so \\(T=\\dfrac{400}{0.6}\\).",
        ],
        answer: "About 667 K (394 °C)",
      },
      selfCheckExample: {
        prompt: "The sink is at 300 K and the efficiency is \\(25\\%\\). Find the source temperature.",
        steps: [
          "\\(\\dfrac{300}{0.75}\\).",
        ],
        answer: "400 K",
      },
      practiceSet: [
        { prompt: "600 K and 300 K: efficiency?", answer: "50 %" },
        { prompt: "Sink at 27 °C, efficiency 70 %: source?", answer: "1000 K" },
        { prompt: "Better working gas: efficiency?", answer: "unchanged" },
        { prompt: "Equal temperatures: efficiency?", answer: "zero" },
      ],
      pyqExampleId: "8d325e5b-de7f-4fc5-842a-622103f8f0b3",
      traps: [
        {
          title: "Answer in the asked unit",
          body: "After finding kelvin, subtract 273 if the options are in °C. The kelvin number with °C behind it can be a trap.",
        },
        {
          title: "Rise by 10 %",
          body: "In KEAM a rise by \\(10\\%\\) from \\(40\\%\\) was taken as \\(50\\%\\), not \\(44\\%\\). Try this meaning first.",
        },
        {
          title: "Celsius ratio",
          body: "\\(1-\\dfrac{0}{100}\\) for ice and steam would give \\(100\\%\\). With kelvin it is about \\(27\\%\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keptd-heat",
      name: "Efficiency from the heats",
      intuition:
        "What is not rejected becomes work. For a Carnot engine the heats are in the same ratio as the temperatures.",
      definition:
        "- \\(\\eta=\\dfrac{W}{Q_1}=1-\\dfrac{Q_2}{Q_1}\\) and \\(W=Q_1-Q_2\\).\n" +
        "- \\(\\dfrac{Q_2}{Q_1}=\\dfrac{T_2}{T_1}\\).\n" +
        "- Heat taken in: \\(Q_1=\\dfrac W\\eta\\).\n" +
        "- A refrigerator runs the cycle backwards: \\(\\beta=\\dfrac{Q_2}{W}=\\dfrac{T_2}{T_1-T_2}\\).",
      formula: {
        label: "Work and heat",
        latex: "\\eta=\\dfrac{W}{Q_1}=1-\\dfrac{Q_2}{Q_1}",
      },
      authoredExample: {
        prompt: "A Carnot engine between 400 K and 300 K gives 2 kJ of work. Find the heat taken in and rejected.",
        steps: [
          "\\(\\eta=\\dfrac14\\), so \\(Q_1=8\\) kJ.",
          "\\(Q_2=8-2\\).",
        ],
        answer: "8 kJ and 6 kJ",
      },
      selfCheckExample: {
        prompt: "An engine rejects 3 parts of heat for every 5 parts it takes. Find its efficiency.",
        steps: [
          "\\(1-\\dfrac35\\).",
        ],
        answer: "\\(40\\%\\)",
      },
      practiceSet: [
        { prompt: "Takes 100 J, rejects 70 J: efficiency?", answer: "30 %" },
        { prompt: "Efficiency 20 %, takes 50 J: work?", answer: "10 J" },
        { prompt: "Rejected to absorbed 1:5: efficiency?", answer: "80 %" },
        { prompt: "Efficiency 40 %, work 6 kJ: heat taken in?", answer: "15 kJ" },
      ],
      pyqExampleId: "94445b01-10e3-4b2e-a362-5c95724253b1",
      traps: [
        {
          title: "The ratio is what is lost",
          body: "Rejected to absorbed as \\(1:4\\) means \\(25\\%\\) is lost, so the efficiency is \\(75\\%\\). The option \\(25\\%\\) is printed.",
        },
        {
          title: "Absorbed or rejected",
          body: "\\(\\dfrac W\\eta\\) is the heat absorbed. Subtract the work to get the heat rejected.",
        },
      ],
    },
  ],
};
