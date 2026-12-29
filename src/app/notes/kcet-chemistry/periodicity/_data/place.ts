import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_PT_PLACE_NOTE: SubtopicNote = {
  subtopicName: "Place in the Periodic Table",
  title: "Place in the Periodic Table",
  oneLineDefinition:
    "Triads, and how to find the period, group and type of an element.",
  whyItMatters:
    "3 questions. Two of them are answered from the atomic number or the atomic mass alone.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccpt-triads",
      name: "Dobereiner's triads",
      intuition:
        "Dobereiner saw that three similar elements often have a middle member with an average mass. It was the first sign of a pattern.",
      definition:
        "- **Triad**: three elements with similar properties. The mass of the middle one is close to the mean of the other two.\n" +
        "- Known triads: Li, Na, K. Ca, Sr, Ba. Cl, Br, I.\n" +
        "- **Newlands** (1865): every eighth element repeats. It worked only up to calcium.\n" +
        "- **Mendeleev**: order of atomic mass. **Moseley**: order of atomic number, the modern law.",
      formula: {
        label: "Middle member",
        latex: "M_{\\text{middle}}\\approx\\dfrac{M_1+M_3}2",
      },
      authoredExample: {
        prompt: "S has mass 32 and Te 128. Predict the mass of Se if the three form a triad.",
        steps: [
          "\\(\\dfrac{32+128}2\\).",
        ],
        answer: "80, close to the real 79",
      },
      selfCheckExample: {
        prompt: "Can N (14), P (31) and As (75) be called a triad by mass?",
        steps: [
          "\\(\\dfrac{14+75}2=44.5\\), far from 31.",
        ],
        answer: "No, although they are in one group",
      },
      practiceSet: [
        { prompt: "Middle member of Cl and I?", answer: "Br" },
        { prompt: "Mean of 7 and 39?", answer: "23" },
        { prompt: "Law of octaves is by whom?", answer: "Newlands" },
        { prompt: "Property used by Moseley?", answer: "atomic number" },
      ],
      pyqExampleId: "5fdca303-c808-471f-b257-e0e1ffb68717",
      traps: [
        {
          title: "Neighbours in the table",
          body: "Cl, K and Ca stand next to one another by mass, but they have different properties. A triad needs one family.",
        },
        {
          title: "Order in the option",
          body: "Ba, Sr, Ca is written from heavy to light. It is still a triad: \\(\\dfrac{40+137}2\\approx88\\).",
        },
        {
          title: "Which one does NOT",
          body: "Three options are real triads. The question wants the one that is not, so do not stop at the first true triad.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpt-position",
      name: "Period and group from atomic number",
      intuition:
        "The outermost shell gives the period. The electrons after the last noble gas give the group.",
      definition:
        "- Noble gases: 2, 10, 18, 36, 54, 86, 118. The next noble gas above \\(Z\\) closes the period of the element.\n" +
        "- **s-block**: group = number of outer s electrons.\n" +
        "- **p-block**: group = \\(10+\\) outer s and p electrons.\n" +
        "- **d-block**: group = \\((n-1)d+ns\\) electrons.\n" +
        "- **f-block**: placed in group 3.\n" +
        "- **Metalloids**: B, Si, Ge, As, Sb, Te. They lie along the stair-step line.",
      visualizationSlug: "imat-aufbau-filling",
      formula: {
        label: "Group of a p-block element",
        latex: "\\text{group}=10+(ns+np\\text{ electrons})",
      },
      authoredExample: {
        prompt: "Find the period and group of the element with Z = 33.",
        steps: [
          "After Ar (18) there are 15 electrons: \\(3d^{10}4s^24p^3\\).",
          "Outer shell 4, so period 4. Group \\(10+2+3=15\\).",
        ],
        answer: "Period 4, group 15 (As)",
      },
      selfCheckExample: {
        prompt: "Find the period and group for Z = 25.",
        steps: [
          "\\([Ar]3d^54s^2\\).",
          "\\(5+2=7\\).",
        ],
        answer: "Period 4, group 7 (Mn)",
      },
      practiceSet: [
        { prompt: "Period of Z = 55?", answer: "6" },
        { prompt: "Group of Z = 38?", answer: "2" },
        { prompt: "Group of Z = 29?", answer: "11" },
        { prompt: "Is silicon a metal, a non-metal or a metalloid?", answer: "metalloid" },
      ],
      pyqExampleId: "11050674-53c6-4b32-80f0-7e00ab87240c",
      traps: [
        {
          title: "Palladium has no 5s electron",
          body: "Pd is \\([Kr]4d^{10}\\). Its group is still 10, and its period is 5, as for its neighbours in the row.",
        },
        {
          title: "Forgetting the 4f electrons",
          body: "For W (74), after Xe come 14 f electrons. Take them away before counting: \\(4+2=6\\).",
        },
        {
          title: "Bismuth and antimony",
          body: "Antimony is the metalloid; bismuth, just below it, is a metal. KEA's final key accepted both for this question, but learn antimony.",
        },
        {
          title: "Selenium",
          body: "Selenium is a non-metal in the NCERT list. Tellurium, below it, is the metalloid.",
        },
      ],
    },
  ],
};
