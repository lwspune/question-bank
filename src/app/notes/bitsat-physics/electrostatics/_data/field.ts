import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_ES_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Charges and Electric Field",
  title: "Charges and Electric Field",
  oneLineDefinition:
    "How a charge sits in a field, and how a point charge sets up a field in space.",
  whyItMatters:
    "3 questions, 1 of them EASY. Both ideas are short once the units are in SI.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpes-balance",
      name: "A charged particle held at rest",
      intuition:
        "A particle floats when the electric push up equals its weight down. Charge comes only in whole electrons, so the charge tells you how many electrons moved.",
      definition:
        "- **Balance**: \\(qE=mg\\).\n" +
        "- **Quantisation**: \\(q=ne\\) with \\(e=1.6\\times10^{-19}\\) C.\n" +
        "- Sphere of density \\(\\rho\\): \\(m=\\dfrac43\\pi R^3\\rho\\).\n" +
        "- Convert first: \\(1\\) mg \\(=10^{-6}\\) kg and \\(1\\) g/cm\\(^3=1000\\) kg/m\\(^3\\).\n" +
        "- A positive particle needs an upward field. A negative particle needs a downward field.",
      formula: {
        label: "Number of electrons for balance",
        latex: "n=\\dfrac{mg}{eE}",
      },
      authoredExample: {
        prompt: "A drop of mass \\(3.2\\times10^{-15}\\) kg floats in a field of \\(2\\times10^{4}\\) N/C. How many excess electrons does it carry? Take \\(g=10\\) m/s\\(^2\\).",
        steps: [
          "Weight: \\(mg=3.2\\times10^{-14}\\) N.",
          "Charge: \\(q=\\dfrac{mg}{E}=1.6\\times10^{-18}\\) C.",
          "\\(n=\\dfrac{q}{e}\\).",
        ],
        answer: "\\(10\\) electrons",
      },
      selfCheckExample: {
        prompt: "A speck of mass \\(9.6\\times10^{-15}\\) kg carries 3 extra electrons. What field holds it at rest? Take \\(g=10\\) m/s\\(^2\\).",
        steps: [
          "\\(q=3e=4.8\\times10^{-19}\\) C.",
          "\\(E=\\dfrac{mg}{q}=\\dfrac{9.6\\times10^{-14}}{4.8\\times10^{-19}}\\).",
        ],
        answer: "\\(2\\times10^{5}\\) N/C, pointing downwards",
      },
      practiceSet: [
        { prompt: "Charge of \\(10^{10}\\) electrons?", answer: "\\(1.6\\times10^{-9}\\) C" },
        { prompt: "How many electrons make \\(3.2\\times10^{-18}\\) C?", answer: "\\(20\\)" },
        { prompt: "Write \\(2\\) mg in kg.", answer: "\\(2\\times10^{-6}\\) kg" },
        { prompt: "A particle has lost electrons. Sign of its charge?", answer: "Positive" },
        { prompt: "\\(m\\) is doubled, \\(E\\) fixed. The charge needed for balance?", answer: "Doubles" },
      ],
      pyqExampleId: "e0594077-2866-45c8-86e0-f32e8719c8d3",
      traps: [
        {
          title: "Milligram is not kilogram",
          body: "A mass in mg must be multiplied by \\(10^{-6}\\) to get kg. A slip of \\(10^3\\) gives an impossible number of electrons.",
        },
        {
          title: "Radius enters as a cube",
          body: "For a drop given by radius and density, find the volume with \\(R^3\\). Using \\(R^2\\) or the diameter changes the answer by a large factor.",
        },
        {
          title: "Gain or loss",
          body: "Removing electrons makes a particle positive. Adding electrons makes it negative. The count is \\(n\\) either way.",
        },
        {
          title: "Density in the wrong unit",
          body: "g/cm\\(^3\\) must be multiplied by 1000 to get kg/m\\(^3\\). Without this the weight is a thousand times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpes-point",
      name: "Field of a point charge as a vector",
      intuition:
        "The field points straight away from a positive charge, along the line from the charge to the point. Find its size first, then split it along the axes.",
      definition:
        "- Size: \\(E=\\dfrac{kq}{r^2}\\) with \\(k=9\\times10^9\\) SI units.\n" +
        "- \\(r^2=x^2+y^2\\) with \\(x\\) and \\(y\\) in metres.\n" +
        "- Vector: \\(\\vec E=\\dfrac{kq}{r^3}(x\\hat i+y\\hat j)\\).\n" +
        "- Away from \\(+q\\), towards \\(-q\\).\n" +
        "- On the line \\(x=y\\) each component is \\(E/\\sqrt2\\).",
      visualizationSlug: "field-lines-charge",
      formula: {
        label: "Field at the point (x, y)",
        latex: "\\vec E=\\dfrac{kq}{r^2}\\cdot\\dfrac{x\\hat i+y\\hat j}{r}",
      },
      authoredExample: {
        prompt: "A charge of \\(5\\) nC is at the origin. Find \\(\\vec E\\) at \\((30, 40)\\) cm.",
        steps: [
          "\\(r=0.5\\) m.",
          "\\(E=\\dfrac{9\\times10^9\\times5\\times10^{-9}}{0.25}=180\\) N/C.",
          "Unit vector \\(=0.6\\hat i+0.8\\hat j\\).",
        ],
        answer: "\\((108\\hat i+144\\hat j)\\) N/C",
      },
      selfCheckExample: {
        prompt: "A charge of \\(-4\\) nC is at the origin. Find \\(\\vec E\\) at \\((0, 20)\\) cm.",
        steps: [
          "\\(E=\\dfrac{36}{0.04}=900\\) N/C.",
          "A negative charge pulls the field towards itself, so it points along \\(-\\hat j\\).",
        ],
        answer: "\\(-900\\hat j\\) N/C",
      },
      practiceSet: [
        { prompt: "\\(r\\) is doubled. \\(E\\) becomes?", answer: "\\(E/4\\)" },
        { prompt: "Unit vector towards \\((1,1)\\)?", answer: "\\(\\dfrac{\\hat i+\\hat j}{\\sqrt2}\\)" },
        { prompt: "\\(E=10\\) N/C at \\(45^\\circ\\). Each component?", answer: "\\(5\\sqrt2\\) N/C" },
        { prompt: "Distance of \\((3,4)\\) m from the origin?", answer: "\\(5\\) m" },
      ],
      pyqExampleId: "40a59126-4ad4-4d3a-9a47-5baf6ee84fe9",
      traps: [
        {
          title: "Component is smaller than the size",
          body: "A component is \\(E\\) times a number not bigger than 1. At \\(45^\\circ\\) divide \\(E\\) by \\(\\sqrt2\\), never multiply.",
        },
        {
          title: "Centimetres in r squared",
          body: "\\(r^2\\) must be in m\\(^2\\). Leaving cm gives an answer wrong by \\(10^4\\).",
        },
      ],
    },
  ],
};
