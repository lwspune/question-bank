import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PP_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Percentage Basics",
  title: "Percentage Basics",
  oneLineDefinition:
    "A percentage is a count of hundredths, and every percentage change or comparison is worked out on the quantity it is measured against.",
  whyItMatters:
    "Eleven questions in the bank, ten of them EASY: a percentage of a number, a change from an old value to a new one, and one quantity compared with another. Each takes one line of working, so the aim is to finish them in well under the 36 seconds a CHSL question allows, and to keep the spare time for the profit and discount pages.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslppba-fraction",
      name: "A percentage as a fraction of 100",
      intuition:
        "Per cent means 'out of every hundred'. So 15% of a number is 15 parts out of every 100 parts of it, and the quickest way to take it is to swap the percentage for the fraction it stands for.",
      definition:
        "- \\(x\\%\\) of \\(N\\) is \\(\\frac{x}{100} \\times N\\).\n" +
        "- 'What percent of A is B?' is \\(\\frac{B}{A} \\times 100\\). The number after 'of' is always the base, so it goes at the bottom.\n" +
        "- **Fast route:** learn the common fractions by heart: \\(10\\% = \\frac{1}{10}\\), \\(12\\frac{1}{2}\\% = \\frac{1}{8}\\), \\(16\\frac{2}{3}\\% = \\frac{1}{6}\\), \\(20\\% = \\frac{1}{5}\\), \\(25\\% = \\frac{1}{4}\\), \\(33\\frac{1}{3}\\% = \\frac{1}{3}\\), \\(37\\frac{1}{2}\\% = \\frac{3}{8}\\), \\(62\\frac{1}{2}\\% = \\frac{5}{8}\\), \\(75\\% = \\frac{3}{4}\\).\n" +
        "- **Scaling:** if \\(a\\%\\) of a number is \\(k\\), then \\(b\\%\\) of it is \\(k \\times \\frac{b}{a}\\). You never need the number itself. This works only when both percentages are of the same number.",
      formula: {
        label: "Percentage of a number and one number as a percentage of another",
        latex: "x\\% \\text{ of } N = \\frac{x}{100} \\times N, \\qquad \\text{B as a percent of A} = \\frac{B}{A} \\times 100",
      },
      authoredExample: {
        prompt: "15% of a number is 54. What is 35% of the same number?",
        steps: [
          "Both percentages are of the same number, so scale: \\(35\\%\\) is \\(\\frac{35}{15} = \\frac{7}{3}\\) times \\(15\\%\\).",
          "\\(54 \\times \\frac{7}{3} = 18 \\times 7 = 126\\).",
          "Check: the number is \\(\\frac{54}{0.15} = 360\\), and \\(35\\%\\) of 360 is 126.",
        ],
        answer: "126",
      },
      selfCheckExample: {
        prompt: "What percent of 360 is 54?",
        steps: [
          "The base is 360, the number after 'of'.",
          "\\(\\frac{54}{360} \\times 100 = 15\\%\\).",
        ],
        answer: "15%",
      },
      practiceSet: [
        { prompt: "Find \\(12\\frac{1}{2}\\%\\) of 640.", answer: "80, since \\(12\\frac{1}{2}\\% = \\frac{1}{8}\\)" },
        { prompt: "Find \\(37\\frac{1}{2}\\%\\) of 96.", answer: "36, since \\(\\frac{3}{8} \\times 96 = 36\\)" },
        { prompt: "What percent of 75 is 30?", answer: "40%" },
        { prompt: "8% of a number is 36. What is the number?", answer: "450" },
        { prompt: "20% of a number is 46. What is 30% of the same number?", answer: "69" },
      ],
      pyqExampleId: "2a04fc53-e28f-4ae1-9859-353edc97e049",
      traps: [
        {
          title: "Putting the wrong number at the bottom",
          body:
            "'What percent of 360 is 54?' is \\(\\frac{54}{360}\\), not \\(\\frac{360}{54}\\). The base is the number after 'of'; the answer can only be above 100% when the part is bigger than the base.",
        },
        {
          title: "Rounding a third to a whole number",
          body:
            "\\(33\\frac{1}{3}\\%\\) of 300 is 100, while 33% of 300 is 99. SSC options are often one apart for exactly this reason, so use the fraction \\(\\frac{1}{3}\\), not 33.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslppba-change",
      name: "Percentage change on the old value",
      intuition:
        "A change is always compared with where you started. A rise from 50 to 60 is a rise of 10 on a start of 50, so it is 20%, even though 10 is only one sixth of the new value.",
      definition:
        "- Percentage change \\(= \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\). A minus answer is a decrease.\n" +
        "- **Fast route, the multiplying factor:** a rise of \\(r\\%\\) multiplies by \\(1 + \\frac{r}{100}\\), a fall multiplies by \\(1 - \\frac{r}{100}\\). A rise of 15% is \\(\\times 1.15\\); a fall of 8% is \\(\\times 0.92\\).\n" +
        "- **Going back:** to find the old value, divide the new value by the factor. Never take the percentage off the new value.\n" +
        "- **Error percentage** is the same idea: \\(\\frac{\\text{error}}{\\text{true value}} \\times 100\\). The true value is the base. Change hours and minutes to minutes first.",
      formula: {
        label: "Percentage change and the old value from the new",
        latex:
          "\\text{change}\\% = \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100, \\qquad \\text{old} = \\frac{\\text{new}}{1 + \\frac{r}{100}}",
      },
      authoredExample: {
        prompt: "A shop's monthly electricity bill falls from ₹6,400 to ₹5,920. Find the percentage decrease.",
        steps: [
          "Decrease \\(= 6400 - 5920 = 480\\).",
          "Divide by the old bill: \\(\\frac{480}{6400} \\times 100 = 7.5\\%\\).",
          "Check: \\(6400 \\times 0.925 = 5920\\).",
        ],
        answer: "7.5%",
      },
      selfCheckExample: {
        prompt: "After a rise of 15%, a school fee is ₹920. What was the fee before the rise?",
        steps: [
          "The new fee is the old fee times 1.15.",
          "Old fee \\(= \\frac{920}{1.15} = 800\\).",
        ],
        answer: "₹800",
      },
      practiceSet: [
        { prompt: "A price goes up from ₹250 to ₹290. Find the percentage increase.", answer: "16%" },
        { prompt: "Increase 640 by \\(12\\frac{1}{2}\\%\\).", answer: "720, since \\(640 \\times \\frac{9}{8} = 720\\)" },
        { prompt: "A number decreased by 30% gives 154. Find the number.", answer: "220" },
        { prompt: "A length of 80 cm is measured as 82 cm. What is the error percentage?", answer: "2.5%" },
      ],
      pyqExampleId: "493634ba-4e78-4291-99c5-965c51b46aa1",
      traps: [
        {
          title: "Dividing by the new value",
          body:
            "A bill falling from ₹6,400 to ₹5,920 has fallen by \\(\\frac{480}{6400} = 7.5\\%\\). Dividing 480 by 5,920 gives about 8.1%, a wrong option SSC likes to print.",
        },
        {
          title: "Undoing a rise by taking the same percentage off",
          body:
            "A price of ₹600 after a 20% rise was \\(\\frac{600}{1.2} = 500\\) before it. Taking 20% off 600 gives 480, which is wrong, because the 20% was of the old price, not the new one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslppba-compare",
      name: "Comparing two quantities with percentages",
      intuition:
        "When two numbers are described against a third, give the third a value of 100. Then 'more than' and 'less than' become plain numbers you can put side by side.",
      definition:
        "- 'A is \\(r\\%\\) more than B' means \\(A = B\\left(1 + \\frac{r}{100}\\right)\\). 'A is \\(r\\%\\) less than B' means \\(A = B\\left(1 - \\frac{r}{100}\\right)\\).\n" +
        "- **The two directions differ.** If A is \\(r\\%\\) more than B, then B is \\(\\frac{r}{100 + r} \\times 100\\%\\) less than A. If A is \\(r\\%\\) less than B, then B is \\(\\frac{r}{100 - r} \\times 100\\%\\) more than A.\n" +
        "- **Equal percentages:** if \\(a\\%\\) of X equals \\(b\\%\\) of Y, then \\(X : Y = b : a\\). The number taken at the smaller percentage is the larger number.\n" +
        "- **Fast route:** set the common quantity to 100 (or to the value given) and walk through the statements one at a time.",
      formula: {
        label: "More than, less than, and equal percentages",
        latex:
          "A = B\\left(1 + \\frac{r}{100}\\right) \\Rightarrow B \\text{ is } \\frac{r}{100 + r} \\times 100\\% \\text{ less than } A, \\qquad a\\% \\text{ of } X = b\\% \\text{ of } Y \\Rightarrow X : Y = b : a",
      },
      authoredExample: {
        prompt: "Two numbers are 15% and 40% more than a third number. Find the ratio of the first number to the second.",
        steps: [
          "Take the third number as 100. The first is 115 and the second is 140.",
          "\\(115 : 140\\); divide both by 5 to get \\(23 : 28\\).",
        ],
        answer: "23 : 28",
      },
      selfCheckExample: {
        prompt: "P is 25% more than Q. By what percent is Q less than P?",
        steps: [
          "Take Q as 100, so P is 125.",
          "Q is 25 less than P: \\(\\frac{25}{125} \\times 100 = 20\\%\\).",
        ],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "40% of X is equal to 25% of Y. Find X : Y.", answer: "5 : 8" },
        { prompt: "A is 60% more than B. By what percent is B less than A?", answer: "37.5%" },
        { prompt: "A's salary is 20% less than B's. By what percent is B's salary more than A's?", answer: "25%" },
        { prompt: "M is 50% more than N, and N is 240. Find M.", answer: "360" },
      ],
      pyqExampleId: "8fc4590d-114d-46bb-84fe-3d14eac2eff5",
      traps: [
        {
          title: "Using the same percentage in both directions",
          body:
            "If P is 25% more than Q, Q is 20% less than P, not 25% less. The base changes from Q to P, and P is the bigger number.",
        },
        {
          title: "Giving the larger share of the ratio to the larger percentage",
          body:
            "20% of X equal to 50% of Y means X is the larger number: \\(X : Y = 50 : 20 = 5 : 2\\). A small share of a big number matches a big share of a small one, so the percentages swap sides in the ratio.",
        },
      ],
    },
  ],
};
