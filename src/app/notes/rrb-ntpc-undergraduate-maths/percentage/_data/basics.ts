import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PP_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Percentage Basics",
  title: "Percentage Basics",
  oneLineDefinition:
    "A percentage is a share out of 100 of some base, so every question here starts by naming the base: the old value for a change, the whole number for a part, the income for savings.",
  whyItMatters:
    "Twenty-six questions in the bank, twenty of them EASY: a price or a count that moved from one value to another, two percentages of the same number that differ by a known amount, marks short of a pass mark, and savings when income and spending both change. Each is one or two lines once the base is right, and the wrong options are built from the wrong base.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruppba-change",
      name: "Percentage change on the old value",
      intuition:
        "A change is always measured against where the value started. A rise from 64 to 72 is 8 more, and 8 is one eighth of the 64 you began with, so the rise is 12.5%. The new value is never the base.",
      definition:
        "- **Full method:** change \\(=\\) new \\(-\\) old; percentage change \\(= \\frac{\\text{change}}{\\text{old}} \\times 100\\). A positive answer is a rise, a negative one a fall.\n" +
        "- **Fast route:** know the common fractions. \\(10\\% = \\frac{1}{10}\\), \\(12.5\\% = \\frac{1}{8}\\), \\(20\\% = \\frac{1}{5}\\), \\(25\\% = \\frac{1}{4}\\), \\(16\\frac{2}{3}\\% = \\frac{1}{6}\\). If the change is a simple fraction of the old value, read the percentage straight off.\n" +
        "- **Undoing a change:** after a rise of \\(r\\%\\), the cut that brings the value back is \\(\\frac{r}{100 + r} \\times 100\\), smaller than \\(r\\), because it is taken of the bigger number. A rise of \\(\\frac{1}{n}\\) is undone by a fall of \\(\\frac{1}{n + 1}\\): up 25% (one quarter), back down 20% (one fifth).\n" +
        "- **Equal bases:** when two parts start equal (equal marks in two subjects), the change in the total is the plain average of their two changes.\n" +
        "- **Percentage points:** when two prices start from the same base, the gap between their percentage cuts is the rupee gap as a percentage of that base.",
      formula: {
        label: "Percentage change and its undoing",
        latex:
          "\\text{change}\\% = \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100 \\qquad \\text{undo } r\\% \\text{ rise} = \\frac{r}{100 + r} \\times 100",
      },
      authoredExample: {
        prompt: "A bus fare rises from ₹64 to ₹72. What is the percentage increase?",
        steps: [
          "The increase is \\(72 - 64 = 8\\) rupees.",
          "The base is the old fare, 64: \\(\\frac{8}{64} = \\frac{1}{8}\\).",
          "\\(\\frac{1}{8} = 12.5\\%\\).",
        ],
        answer: "12.5%",
      },
      selfCheckExample: {
        prompt: "The water in a tank falls from 1,250 litres to 1,100 litres. What is the percentage fall?",
        steps: [
          "The fall is \\(1250 - 1100 = 150\\) litres.",
          "\\(\\frac{150}{1250} \\times 100 = 12\\%\\).",
        ],
        answer: "12%",
      },
      practiceSet: [
        { prompt: "A value rises from 80 to 92. What is the percentage rise?", answer: "15%" },
        { prompt: "A price falls from ₹450 to ₹405. What is the percentage fall?", answer: "10%" },
        {
          prompt: "A price goes up by 20%. By what percentage must the new price be cut to bring it back to the old price?",
          answer: "\\(16\\frac{2}{3}\\%\\)",
        },
        {
          prompt:
            "A student had equal marks in English and Hindi. English marks rise by 30% and Hindi marks fall by 10%. What is the percentage change in the total?",
          answer: "A 10% increase",
        },
        {
          prompt:
            "Two items are each priced ₹5,000. One is cut by ₹750 and the other by ₹400. By how many percentage points do the two cuts differ?",
          answer: "7 (15% against 8%)",
        },
      ],
      pyqExampleId: "60a17d15-7ada-464d-b19f-572da4a68da7",
      traps: [
        {
          title: "Dividing by the new value",
          body:
            "A fall from 500 to 450 is \\(\\frac{50}{500} = 10\\%\\), not \\(\\frac{50}{450} \\approx 11.1\\%\\). The base for any change is the value before the change.",
        },
        {
          title: "Undoing a rise with the same percentage",
          body:
            "After a 25% rise, a 25% cut does not bring the price back: 100 goes to 125 and then to 93.75. The cut needed is \\(\\frac{25}{125} = 20\\%\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppba-exceeds",
      name: "A part of a number and finding the whole",
      intuition:
        "If 35% of a number is 63 more than 17% of the same number, the 63 is the extra 18% of that number. Every question of this kind hands you one percentage and its value; dividing gives 1%, and 100 times that is the whole.",
      definition:
        "- **Part of a number:** \\(a\\%\\) of \\(N\\) is \\(\\frac{a}{100} \\times N\\).\n" +
        "- **Finding the whole:** if \\(a\\%\\) of \\(N\\) is \\(P\\), then \\(N = \\frac{P \\times 100}{a}\\).\n" +
        "- **Two percentages of one number:** \\(a\\%\\) of \\(N\\) minus \\(b\\%\\) of \\(N\\) is \\((a - b)\\%\\) of \\(N\\). Subtract the percentages first, then find the whole.\n" +
        "- **Marks short of a mark:** a student who is \\(k\\) marks short of \\(a\\%\\) of the maximum has scored \\(a\\%\\) of the maximum minus \\(k\\). So \\(a\\%\\) of the maximum \\(=\\) score \\(+ k\\). A student who is \\(k\\) marks above it gives score \\(- k\\).\n" +
        "- **Fast route:** once the maximum is known, any other score is a percentage of the same maximum, so a score 1.5 times another is 1.5 times its percentage.",
      formula: {
        label: "Finding the whole from a part",
        latex: "N = \\frac{P \\times 100}{a} \\qquad a\\% \\text{ of } N - b\\% \\text{ of } N = (a - b)\\% \\text{ of } N",
      },
      authoredExample: {
        prompt: "35% of a number is 63 more than 17% of it. Find the number.",
        steps: [
          "The difference is \\(35\\% - 17\\% = 18\\%\\) of the number, and that is 63.",
          "1% of the number is \\(\\frac{63}{18} = 3.5\\), so the number is \\(350\\).",
          "Check: 35% of 350 is 122.5 and 17% of 350 is 59.5; the gap is 63.",
        ],
        answer: "350",
      },
      selfCheckExample: {
        prompt: "A student scored 312 marks and was 48 marks short of 40% of the maximum marks. What are the maximum marks?",
        steps: [
          "40% of the maximum is \\(312 + 48 = 360\\).",
          "Maximum \\(= \\frac{360 \\times 100}{40} = 900\\).",
        ],
        answer: "900",
      },
      practiceSet: [
        { prompt: "30% of a number exceeds 18% of it by 54. Find the number.", answer: "450" },
        { prompt: "15% of a number is 81. Find the number.", answer: "540" },
        { prompt: "What is 12.5% of 640?", answer: "80" },
        {
          prompt:
            "A plan costs ₹220 a month. A yearly plan saves 25% on the cost of 12 monthly payments. How much does the yearly plan save?",
          answer: "₹660",
        },
        { prompt: "60% of the maximum marks is 432. What is 75% of the maximum marks?", answer: "540" },
      ],
      pyqExampleId: "630a8744-3ec9-45af-b556-39d8db2a1f65",
      traps: [
        {
          title: "Subtracting the shortfall",
          body:
            "Short of a mark means the student needed more. If 270 marks is 36 short of 34% of the maximum, then 34% of the maximum is \\(270 + 36 = 306\\), not \\(270 - 36\\), and the maximum is 900.",
        },
        {
          title: "Treating the gap as a share of one percentage",
          body:
            "When 45% of a number exceeds 20% of it by 30, the 30 is 25% of the number, so the number is 120. Dividing 30 by 45% or by 20% gives a printed wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppba-savings",
      name: "Income, expenditure and savings",
      intuition:
        "Savings are what is left of income after spending. When income and spending change by different percentages, the savings change by a third percentage that is neither of them, so work in rupees from an income of 100.",
      definition:
        "- **The line:** savings \\(=\\) income \\(-\\) expenditure, so \\(S = I - E\\).\n" +
        "- **Full method:** take income 100. Spending is the given percentage, savings the rest. Apply each change to its own part, subtract again, and compare the new savings with the old.\n" +
        "- **Fast route:** if income and spending change by the same percentage, savings change by that percentage too.\n" +
        "- **Spending as a share before and after:** when spending is 65% of the old salary and 60% of a salary 10% higher, old savings are \\(0.35S\\) and new savings are \\(0.40 \\times 1.1S = 0.44S\\). The rupee rise in savings is \\(0.09S\\).\n" +
        "- **Tax works the same way:** tax is the spending, take-home pay is the savings. A rise in the tax is a percentage of the tax, not of the income.",
      formula: {
        label: "Savings",
        latex: "S = I - E",
      },
      authoredExample: {
        prompt:
          "A clerk spends 80% of her income. Her income rises by 15% and her spending rises by 10%. What is the percentage change in her savings?",
        steps: [
          "Take income 100: spending 80, savings 20.",
          "New income 115, new spending \\(80 \\times 1.1 = 88\\), new savings \\(115 - 88 = 27\\).",
          "Savings rose by 7 on 20: \\(\\frac{7}{20} \\times 100 = 35\\%\\).",
        ],
        answer: "A 35% increase",
      },
      selfCheckExample: {
        prompt:
          "A man spends 60% of his income. His income rises by 20% and his savings rise by ₹2,400; he now spends 50% of his new income. What is his present income?",
        steps: [
          "Old savings \\(= 0.4S\\). New savings \\(= 0.5 \\times 1.2S = 0.6S\\).",
          "The rise is \\(0.2S = 2400\\), so \\(S = 12000\\).",
          "Present income \\(= 1.2 \\times 12000 = 14400\\).",
        ],
        answer: "₹14,400",
      },
      practiceSet: [
        {
          prompt:
            "A family earns ₹40,000 a month and spends ₹30,000. Income rises by 5% and spending by 10%. What are the new monthly savings?",
          answer: "₹9,000",
        },
        { prompt: "A person saves 25% of an income of ₹36,000. How much does the person spend?", answer: "₹27,000" },
        {
          prompt: "A man spends 75% of his income. Income and spending both rise by 20%. By what percentage do his savings change?",
          answer: "A 20% increase",
        },
        {
          prompt:
            "Income tax takes 20% of an income. The tax is raised by 25% of itself. By what percentage does the take-home pay fall?",
          answer: "6.25%",
        },
      ],
      pyqExampleId: "54b8534e-4875-4327-bf62-c12cf65a036a",
      traps: [
        {
          title: "Taking the gap between the two changes",
          body:
            "Income up 30% and spending up 10% does not mean savings up 20%. From income 100 and spending 60, savings go from 40 to \\(130 - 66 = 64\\), a 60% rise.",
        },
        {
          title: "Raising the tax rate by the given points",
          body:
            "A tax raised by 18% of itself goes from \\(t\\) to \\(1.18t\\), not from \\(t\\%\\) to \\((t + 18)\\%\\). Write the take-home pay as \\(100 - t\\) before and \\(100 - 1.18t\\) after.",
        },
      ],
    },
  ],
};
