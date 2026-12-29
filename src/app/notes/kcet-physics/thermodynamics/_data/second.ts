import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_TD_SECOND_NOTE: SubtopicNote = {
  subtopicName: "Second Law and Carnot Engine",
  title: "Second Law and Carnot Engine",
  oneLineDefinition:
    "The direction in which heat flows, processes that cannot be undone, and the best possible engine.",
  whyItMatters:
    "3 questions: two on ideas, both EASY, and one HARD calculation from a graph.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcptd-law",
      name: "Second law and irreversible processes",
      intuition:
        "A cup of hot tea cools by itself, but cold tea never gets hot by itself. The first law would allow both. The second law tells which of them really happens.",
      definition:
        "- Clausius: heat does not flow by itself from cold to hot.\n" +
        "- Kelvin-Planck: no engine turns all the heat of one source into work.\n" +
        "- Reversible: slow, and without friction. It is an ideal case.\n" +
        "- Irreversible: free expansion, burning, leaking gas, friction, heat flow from hot to cold.\n" +
        "- A refrigerator moves heat from cold to hot, but it needs work.",
      formula: {
        label: "Refrigerator",
        latex: "Q_1=Q_2+W",
      },
      authoredExample: {
        prompt: "A refrigerator takes 400 J from the cold inside and uses 100 J of work. Find the heat given to the room and the coefficient of performance.",
        steps: [
          "\\(Q_1=400+100\\).",
          "\\(\\beta=\\dfrac{Q_2}W=\\dfrac{400}{100}\\).",
        ],
        answer: "500 J and 4",
      },
      selfCheckExample: {
        prompt: "An engine takes 1000 J and does 1000 J of work in each cycle. Is it possible?",
        steps: [
          "No heat would be given out, against Kelvin-Planck.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Law behind energy conservation?", answer: "First law" },
        { prompt: "Is friction reversible?", answer: "No" },
        { prompt: "Is diffusion of a gas reversible?", answer: "No" },
        { prompt: "Law that defines temperature?", answer: "Zeroth law" },
      ],
      pyqExampleId: "b57d449f-9cfe-41a5-8a29-72886478beef",
      traps: [
        {
          title: "First or second law",
          body: "Heat from cold to hot would still conserve energy. So the first law cannot forbid it. The word \"by itself\" points to the second law.",
        },
        {
          title: "All natural processes",
          body: "Every process that runs by itself is irreversible. In the 2026 list there was no exception, so do not hunt for one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcptd-carnot",
      name: "Carnot engine",
      intuition:
        "An engine lives on the fall of heat from hot to cold, as a mill lives on falling water. The larger the drop in temperature, the larger the part that can become work.",
      definition:
        "- Two isothermal and two adiabatic steps.\n" +
        "- \\(\\eta=1-\\dfrac{T_2}{T_1}\\), with temperatures in kelvin.\n" +
        "- \\(\\eta=\\dfrac W{Q_1}\\) and \\(\\dfrac{Q_2}{Q_1}=\\dfrac{T_2}{T_1}\\).\n" +
        "- From a graph for a fixed amount of gas: \\(T\\propto PV\\).\n" +
        "- No engine between the same temperatures is better.",
      visualizationSlug: "cet-carnot-engine",
      formula: {
        label: "Carnot efficiency",
        latex: "\\eta=1-\\dfrac{T_2}{T_1}=\\dfrac{W}{Q_1}",
      },
      authoredExample: {
        prompt: "A Carnot engine works between 500 K and 300 K and takes 2000 J in a cycle. Find the work and the heat given out.",
        steps: [
          "\\(\\eta=1-0.6=0.4\\).",
          "\\(W=800\\) J.",
        ],
        answer: "800 J and 1200 J",
      },
      selfCheckExample: {
        prompt: "The source is at \\(127^\\circ C\\) and the sink at \\(27^\\circ C\\). Find the efficiency.",
        steps: [
          "400 K and 300 K.",
        ],
        answer: "25%",
      },
      practiceSet: [
        { prompt: "η = 1 needs a sink at?", answer: "0 K" },
        { prompt: "Same source and sink temperature: η?", answer: "Zero" },
        { prompt: "η = 40%, Q₁ = 500 J: W?", answer: "200 J" },
        { prompt: "Does η depend on the gas used?", answer: "No" },
      ],
      pyqExampleId: "1b51dd65-273f-45aa-a42e-dda3f9354801",
      traps: [
        {
          title: "No temperatures given",
          body: "Get them from the graph: \\(PV\\) is 4000 on the hot curve and 2500 on the cold one. Only their ratio is needed, so the units do not matter.",
        },
        {
          title: "Do not count the area",
          body: "The figure is curved, so its area is hard to measure. \\(W=\\eta Q_1=0.375\\times8000\\) is much faster.",
        },
        {
          title: "Points on the same curve",
          body: "A and B lie on the hot isotherm, C and D on the cold one. Any point of a curve gives the same \\(PV\\).",
        },
      ],
    },
  ],
};
