import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ST_EMPIRICAL_NOTE: SubtopicNote = {
  subtopicName: "Empirical Relation of Mean, Median and Mode",
  title: "Empirical Relation of Mean, Median and Mode",
  oneLineDefinition:
    "For a moderately skewed distribution, mode = 3 × median − 2 × mean, so any two of the three measures give the third.",
  whyItMatters:
    "Seven questions in the bank, five of them EASY and all one line long once the relation is known. Three give two measures and ask for the third. The other four give a gap, such as how far the mode is above the mean, and ask for a different gap. These are the fastest marks in the chapter, so learn the gaps as a picture rather than redoing the algebra in the hall.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbstem-find",
      name: "One measure from the other two",
      intuition:
        "On a number line, the median always sits between the mean and the mode, one third of the way from the mean towards the mode. The relation is just that picture written as an equation.",
      definition:
        "- The relation: **Mode \\(= 3\\) Median \\(- 2\\) Mean**.\n" +
        "- Rearranged: Median \\(= \\frac{\\text{Mode} + 2\\,\\text{Mean}}{3}\\) and Mean \\(= \\frac{3\\,\\text{Median} - \\text{Mode}}{2}\\).\n" +
        "- It is an approximate rule for distributions that are only a little lopsided. The exam always says when to use it, so use it whenever the question asks for the empirical formula.\n" +
        "- **Speed move:** Median \\(=\\) Mean \\(+ \\frac{1}{3}(\\text{Mode} - \\text{Mean})\\). When the median is asked, any option that is not between the mean and the mode is wrong.",
      formula: {
        label: "Empirical relation",
        latex:
          "\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean} \\qquad \\text{Median} = \\frac{\\text{Mode} + 2\\,\\text{Mean}}{3}",
      },
      authoredExample: {
        prompt: "The mean of a distribution is 40 and its median is 36. Find the mode, using the empirical relation.",
        steps: [
          "Mode \\(= 3 \\times 36 - 2 \\times 40 = 108 - 80 = 28\\).",
          "Check the picture: the median 36 is between 40 and 28, and one third of the way from 40 to 28 is \\(40 - 4 = 36\\).",
        ],
        answer: "28",
      },
      selfCheckExample: {
        prompt: "The mode of a distribution is 30 and its median is 34. Find the mean.",
        steps: ["Mean \\(= \\frac{3 \\times 34 - 30}{2} = \\frac{102 - 30}{2} = 36\\)."],
        answer: "36",
      },
      practiceSet: [
        { prompt: "The mean of a distribution is 25 and its mode is 19. Find the median.", answer: "\\(\\frac{19 + 50}{3} = 23\\)" },
        { prompt: "The median of a distribution is 18 and its mode is 12. Find the mean.", answer: "\\(\\frac{54 - 12}{2} = 21\\)" },
        {
          prompt: "The mean of a distribution is 14.2 and its median is 15.1. Find the mode.",
          answer: "\\(45.3 - 28.4 = 16.9\\)",
        },
      ],
      pyqExampleId: "e475fa27-03fc-4f0e-8559-3e9d0ff8b5d3",
      traps: [
        {
          title: "Swapping the mean and the median in the relation",
          body:
            "It is 3 times the median minus 2 times the mean. Writing 3 times the mean minus 2 times the median gives a mode on the wrong side of the mean.",
        },
        {
          title: "Rounding before the last step",
          body:
            "When the median comes out as a recurring decimal, such as \\(50.3 \\div 3 = 16.7666\\ldots\\), keep the full value and round only the final answer, to the places the question asks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbstem-gaps",
      name: "Gaps between the mean, median and mode",
      intuition:
        "Mark the mean, the median and the mode on a line. The gap from the mean to the median is one part, and the gap from the median to the mode is two parts, so the whole gap from the mean to the mode is three parts. Every gap question is solved by counting parts.",
      definition:
        "- Mode \\(-\\) Median \\(= 2\\,(\\text{Median} - \\text{Mean})\\).\n" +
        "- Mode \\(-\\) Mean \\(= 3\\,(\\text{Median} - \\text{Mean})\\).\n" +
        "- So Mode \\(-\\) Median is \\(\\frac{2}{3}\\) of Mode \\(-\\) Mean.\n" +
        "- **Speed move:** write the gaps as 1 part, 2 parts and 3 parts. Find the size of one part from the gap you are given, then multiply by the parts in the gap you are asked for.\n" +
        "- \"The median is 10 less than the mode\" means Mode \\(-\\) Median \\(= 10\\). Read which gap is given before you divide.",
      formula: {
        label: "Gaps between the measures",
        latex:
          "\\text{Mode} - \\text{Median} = 2(\\text{Median} - \\text{Mean}) \\qquad \\text{Mode} - \\text{Mean} = 3(\\text{Median} - \\text{Mean})",
      },
      authoredExample: {
        prompt: "The mode of a distribution exceeds its median by 14. By how much does the mode exceed the mean?",
        steps: [
          "Mode \\(-\\) Median is 2 parts, so one part is \\(14 \\div 2 = 7\\).",
          "Mode \\(-\\) Mean is 3 parts: \\(3 \\times 7 = 21\\).",
        ],
        answer: "21",
      },
      selfCheckExample: {
        prompt: "The mode of a distribution exceeds its mean by 18. By how much does the median exceed the mean?",
        steps: ["Mode \\(-\\) Mean is 3 parts, so one part is 6.", "Median \\(-\\) Mean is 1 part: 6."],
        answer: "6",
      },
      practiceSet: [
        {
          prompt: "The median of a distribution is 9.6 less than its mode. By how much does the median exceed the mean?",
          answer: "\\(9.6 \\div 2 = 4.8\\)",
        },
        {
          prompt: "The mode of a distribution exceeds its mean by 45. By how much does the mode exceed the median?",
          answer: "\\(\\frac{2}{3} \\times 45 = 30\\)",
        },
        {
          prompt: "The median of a distribution exceeds its mean by 5.5. By how much does the mode exceed the mean?",
          answer: "\\(3 \\times 5.5 = 16.5\\)",
        },
      ],
      pyqExampleId: "bda89f59-9952-45ab-82d8-cbb3284c4cc6",
      traps: [
        {
          title: "Dividing by 3 when the given gap is two parts",
          body:
            "If the gap between the median and the mode is given, it is 2 parts, so divide by 2 to get the median minus the mean. Dividing by 3 is right only for the gap between the mean and the mode.",
        },
        {
          title: "Stopping at one part",
          body:
            "The mode minus the mean is 3 parts, and one part is the median minus the mean. When the question asks for the mode minus the median, the answer is 2 parts, so double the part you found.",
        },
      ],
    },
  ],
};
