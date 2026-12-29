import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_AT_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model",
  title: "Bohr Model",
  oneLineDefinition:
    "Rules of the model, and how radius and speed depend on the orbit number.",
  whyItMatters:
    "9 questions: 2 from KEAM Pharmacy and 7 from KEAM Engineering (4 from 2026). Radius goes with the square of n, speed with its inverse.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepat-rules",
      name: "Bohr's rules and electron waves",
      intuition:
        "Only some orbits are allowed. They are those in which the electron wave closes on itself after one turn.",
      definition:
        "- Angular momentum: \\(L=mvr=\\dfrac{nh}{2\\pi}\\).\n" +
        "- Same as \\(2\\pi r=n\\lambda\\): the \\(n\\)th orbit holds \\(n\\) de Broglie waves.\n" +
        "- No radiation in an allowed orbit. Light of energy \\(E_2-E_1\\) comes out in a jump.\n" +
        "- The model works for one electron: H, deuterium, \\(He^+\\), \\(Li^{2+}\\). It fails for atoms with more electrons.",
      formula: {
        label: "Quantum condition",
        latex: "mvr=\\dfrac{nh}{2\\pi}",
      },
      authoredExample: {
        prompt: "Find the change of angular momentum when an electron goes from the 6th to the 2nd orbit.",
        steps: [
          "\\(\\dfrac{(6-2)h}{2\\pi}\\).",
        ],
        answer: "\\(\\dfrac{2h}{\\pi}\\)",
      },
      selfCheckExample: {
        prompt: "An orbit has a circumference of 5 de Broglie wavelengths. Which orbit is it?",
        steps: [
          "\\(2\\pi r=n\\lambda\\).",
        ],
        answer: "The fifth",
      },
      practiceSet: [
        { prompt: "Angular momentum in the first orbit?", answer: "\\(\\dfrac{h}{2\\pi}\\)" },
        { prompt: "Electrons in singly ionised helium?", answer: "1" },
        { prompt: "Does Bohr's model work for neutral helium?", answer: "no" },
        { prompt: "Ratio of L in orbits 2 and 5?", answer: "\\(2:5\\)" },
      ],
      pyqExampleId: "28697117-1edb-4651-9c6b-0f6a681b36e5",
      traps: [
        {
          title: "Count the electrons left",
          body: "Doubly ionised helium has no electron at all. Singly ionised helium has one.",
        },
        {
          title: "h over pi",
          body: "Steps of \\(L\\) are \\(\\dfrac{h}{2\\pi}\\). A difference of two steps is \\(\\dfrac h\\pi\\).",
        },
        {
          title: "Waves equal the orbit number",
          body: "The third orbit has 3 waves, not 6 half waves counted as 6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepat-scaling",
      name: "Radius and speed",
      intuition:
        "A larger orbit is farther from the nucleus and feels a weaker pull. So the electron moves more slowly there.",
      definition:
        "- \\(r_n=0.53\\dfrac{n^2}{Z}\\) Å, so \\(r\\propto n^2\\).\n" +
        "- \\(v_n=2.18\\times10^6\\dfrac Zn\\) m/s, so \\(v\\propto\\dfrac1n\\).\n" +
        "- Period: \\(T\\propto\\dfrac{n^3}{Z^2}\\).\n" +
        "- Current in the orbit \\(\\propto\\dfrac{1}{n^3}\\).",
      formula: {
        label: "Scaling",
        latex: "r_n=n^2r_1,\\qquad v_n=\\dfrac{v_1}n",
      },
      authoredExample: {
        prompt: "Find the radius of the fourth orbit of hydrogen (\\(r_1=0.53\\) Å).",
        steps: [
          "\\(16\\times0.53\\).",
        ],
        answer: "8.48 Å",
      },
      selfCheckExample: {
        prompt: "Find the ratio of the speeds in orbits 1, 2 and 4.",
        steps: [
          "\\(1:\\dfrac12:\\dfrac14\\).",
        ],
        answer: "\\(4:2:1\\)",
      },
      practiceSet: [
        { prompt: "Radius of orbit 5 compared with orbit 1?", answer: "25 times" },
        { prompt: "Speed in orbit 5 compared with orbit 1?", answer: "\\(\\dfrac15\\)" },
        { prompt: "First radius of \\(He^+\\) compared with H?", answer: "half" },
        { prompt: "Ratio of the periods in orbits 1 and 2?", answer: "\\(1:8\\)" },
      ],
      pyqExampleId: "67ab5641-0786-43b5-a51a-fe28926a94fc",
      traps: [
        {
          title: "Square for the radius",
          body: "\\(3\\times0.53=1.59\\) Å is printed. The radius needs \\(n^2\\).",
        },
        {
          title: "Three inverses",
          body: "\\(\\dfrac12:\\dfrac13:\\dfrac14\\) is \\(6:4:3\\). Turning the order of the numbers around gives \\(4:3:2\\), which is wrong.",
        },
        {
          title: "Speed falls",
          body: "A higher orbit has a slower electron, though its total energy is higher.",
        },
      ],
    },
  ],
};
