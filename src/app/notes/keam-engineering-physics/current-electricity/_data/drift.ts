import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_CE_DRIFT_NOTE: SubtopicNote = {
  subtopicName: "Current, Drift Velocity and Mobility",
  title: "Current, Drift Velocity and Mobility",
  oneLineDefinition:
    "Charge per second, and the slow drift of electrons in a field.",
  whyItMatters:
    "13 questions: 2 from KEAM Pharmacy and 11 from KEAM Engineering (all EASY). Know the definition of mobility word for word.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepce-current",
      name: "Electric current",
      intuition:
        "Current counts the charge that passes each second. More charge in less time gives more current on both counts.",
      definition:
        "- \\(I=\\dfrac qt=\\dfrac{ne}{t}\\).\n" +
        "- Electrons per second \\(=\\dfrac Ie\\).\n" +
        "- Carriers: free electrons in metals, positive and negative ions in an electrolyte, electrons and holes in a semiconductor.\n" +
        "- Current is a scalar, taken along the flow of positive charge.",
      formula: {
        label: "Current",
        latex: "I=\\dfrac{ne}{t}",
      },
      authoredExample: {
        prompt: "\\(n\\) electrons in 40 s make a current of 0.3 A. What current do \\(3n\\) electrons make in 10 s?",
        steps: [
          "\\(0.3\\times3\\times4\\).",
        ],
        answer: "3.6 A",
      },
      selfCheckExample: {
        prompt: "How many electrons pass each second in a current of 0.8 A?",
        steps: [
          "\\(\\dfrac{0.8}{1.6\\times10^{-19}}\\).",
        ],
        answer: "\\(5\\times10^{18}\\)",
      },
      practiceSet: [
        { prompt: "120 C in 1 minute: current?", answer: "2 A" },
        { prompt: "Is current a vector?", answer: "no" },
        { prompt: "Carriers in copper?", answer: "free electrons" },
        { prompt: "3 A for 5 s: charge?", answer: "15 C" },
      ],
      pyqExampleId: "100f16ad-ce7c-4c47-b11a-00238b2dbc2f",
      traps: [
        {
          title: "Minutes",
          body: "Change minutes to seconds before comparing times.",
        },
        {
          title: "Both kinds of ions",
          body: "In an electrolyte both ions move, in opposite directions, and both add to the current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepce-mobility",
      name: "Drift velocity and mobility",
      intuition:
        "Electrons run about at random and collide. The field adds a small steady drift, and this drift is the current.",
      definition:
        "- \\(v_d=\\dfrac{eE\\tau}{m}\\), so \\(v_d\\propto E\\).\n" +
        "- Mobility \\(\\mu=\\dfrac{v_d}{E}=\\dfrac{e\\tau}{m}\\): drift velocity for a unit electric field.\n" +
        "- \\(I=neAv_d\\), so \\(v_d=\\dfrac{I}{neA}\\).\n" +
        "- \\(v_d\\propto E\\) with a constant \\(\\tau\\) is Ohm's law.",
      formula: {
        label: "Drift velocity",
        latex: "v_d=\\dfrac{eE\\tau}{m}=\\dfrac{I}{neA}",
      },
      authoredExample: {
        prompt: "Copper wires of area \\(3\\text{ mm}^2\\) and \\(1\\text{ mm}^2\\) carry \\(2I\\) and \\(I\\). Find the ratio of the drift velocities.",
        steps: [
          "\\(\\dfrac23:\\dfrac11\\).",
        ],
        answer: "\\(2:3\\)",
      },
      selfCheckExample: {
        prompt: "A wire of area \\(10^{-6}\\text{ m}^2\\) with \\(n=10^{29}\\text{ m}^{-3}\\) carries 8 A. Find the drift velocity.",
        steps: [
          "\\(\\dfrac{8}{10^{29}\\times1.6\\times10^{-19}\\times10^{-6}}=5\\times10^{-4}\\) m/s.",
        ],
        answer: "0.5 mm/s",
      },
      practiceSet: [
        { prompt: "Unit of mobility?", answer: "\\(m^2V^{-1}s^{-1}\\)" },
        { prompt: "Field made 3 times, same temperature: drift velocity?", answer: "3 times" },
        { prompt: "Same current, area doubled: drift velocity?", answer: "halved" },
        { prompt: "Field doubled: mobility?", answer: "unchanged" },
      ],
      pyqExampleId: "e3e87382-0fba-4012-b107-70694776caea",
      traps: [
        {
          title: "Definition or value",
          body: "Mobility does not contain \\(E\\). An option \\(\\dfrac{Ee\\tau}{m}\\) is the drift velocity.",
        },
        {
          title: "Conductivity is another ratio",
          body: "Drift velocity for a unit field is mobility. Current density for a unit field is conductivity.",
        },
        {
          title: "Millimetres",
          body: "Read the asked unit. \\(2\\times10^{-3}\\) m/s is 2 mm/s.",
        },
      ],
    },
  ],
};
