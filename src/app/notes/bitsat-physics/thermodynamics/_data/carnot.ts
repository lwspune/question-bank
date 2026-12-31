import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_TD_CARNOT_NOTE: SubtopicNote = {
  subtopicName: "Second Law and Carnot Engine",
  title: "Second Law and Carnot Engine",
  oneLineDefinition:
    "Efficiency of an ideal engine between two temperatures.",
  whyItMatters:
    "2 questions, 0 of them EASY. Both use temperatures in kelvin.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitptd-engine",
      name: "Carnot efficiency",
      intuition:
        "The best engine can only use the gap between hot and cold temperatures. The rest of the heat must be thrown to the sink.",
      definition:
        "- \\(\\eta=1-\\dfrac{T_2}{T_1}\\) with \\(T_1\\) source and \\(T_2\\) sink in kelvin.\n" +
        "- \\(\\eta=\\dfrac{W}{Q_1}\\), so \\(Q_1=\\dfrac{W}{\\eta}\\).\n" +
        "- Heat rejected: \\(Q_2=Q_1-W\\).\n" +
        "- \\(T(\\mathrm K)=t(^\\circ\\mathrm C)+273\\).\n" +
        "- When the sink changes, write one equation for each case.",
      visualizationSlug: "cet-carnot-engine",
      formula: {
        label: "Carnot efficiency",
        latex: "\\eta=\\dfrac{W}{Q_1}=1-\\dfrac{T_2}{T_1}",
      },
      authoredExample: {
        prompt: "A Carnot engine has \\(\\eta=\\dfrac14\\). Lowering the sink by \\(50\\) K raises it to \\(\\dfrac13\\). Find the temperatures.",
        steps: [
          "\\(\\dfrac{T_2}{T_1}=\\dfrac34\\) and \\(\\dfrac{T_2-50}{T_1}=\\dfrac23\\).",
          "Subtract: \\(\\dfrac{50}{T_1}=\\dfrac1{12}\\).",
        ],
        answer: "\\(T_1=600\\) K, \\(T_2=450\\) K",
      },
      selfCheckExample: {
        prompt: "A Carnot engine works between \\(600\\) K and \\(300\\) K and delivers \\(2\\) kW. Find the heat taken per second in calories.",
        steps: [
          "\\(\\eta=0.5\\), so \\(Q_1=4000\\) J.",
          "Divide by \\(4.2\\).",
        ],
        answer: "about \\(952\\) cal",
      },
      practiceSet: [
        { prompt: "\\(T_1=500\\) K, \\(T_2=300\\) K. \\(\\eta\\)?", answer: "\\(0.4\\)" },
        { prompt: "\\(227^\\circ\\)C in kelvin?", answer: "\\(500\\) K" },
        { prompt: "\\(\\eta=0.25\\), \\(Q_1=800\\) J. \\(W\\)?", answer: "\\(200\\) J" },
        { prompt: "Same engine: heat rejected?", answer: "\\(600\\) J" },
      ],
      pyqExampleId: "21aa9097-ac66-4b3c-86e8-8712d3e7964d",
      traps: [
        {
          title: "Celsius in the ratio",
          body: "Temperatures in \\(^\\circ\\)C give a wrong efficiency. Add \\(273\\) first.",
        },
        {
          title: "Per second and units",
          body: "Power in kW is joules per second. Then change to calories and to kilocalories carefully, since options may differ only by a factor of ten.",
        },
        {
          title: "Heat in is bigger than work",
          body: "Divide the work by \\(\\eta\\) to get heat taken in. Multiplying gives a number smaller than the work.",
        },
        {
          title: "Source and sink swapped",
          body: "\\(T_2\\) is the colder one and goes on top. Swapping the two gives an efficiency that is negative.",
        },
      ],
    },
  ],
};
