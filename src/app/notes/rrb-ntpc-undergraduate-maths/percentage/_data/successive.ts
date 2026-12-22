import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PP_SUCCESSIVE_NOTE: SubtopicNote = {
  subtopicName: "Successive Percentage Change",
  title: "Successive Percentage Change",
  oneLineDefinition:
    "When a value changes by one percentage and then another, each change acts on the value left by the one before, so the changes multiply as factors and never simply add.",
  whyItMatters:
    "Thirty-three questions in the bank, twenty-six of them EASY: a price or salary that rises and falls, a population over two years, four months of fuel prices, a starting value found from the end, and revenue when price and sales move together. One habit settles all of them: write each change as a factor such as 1.2 or 0.75 and multiply.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruppsc-factors",
      name: "Chaining changes as factors",
      intuition:
        "A 25% rise turns every 100 into 125, so it multiplies by 1.25. A 12% fall multiplies by 0.88. Two changes in a row multiply the value twice, so the overall change is the product of the factors, and the second change works on a bigger or smaller base than the first.",
      definition:
        "- **Factor of a change:** a rise of \\(r\\%\\) is \\(\\times\\left(1 + \\frac{r}{100}\\right)\\); a fall of \\(r\\%\\) is \\(\\times\\left(1 - \\frac{r}{100}\\right)\\).\n" +
        "- **Full method:** multiply all the factors. A product above 1 is a net rise, below 1 a net fall; the distance from 1 is the net percentage.\n" +
        "- **Fast route for two changes:** net \\(= a + b + \\frac{ab}{100}\\), with a fall entered as a negative number. Up 15% then down 12% is \\(15 - 12 - 1.8 = 1.2\\%\\) up.\n" +
        "- **Equal rise then fall:** up \\(x\\%\\) and down \\(x\\%\\), in either order, is always a fall of \\(\\frac{x^2}{100}\\%\\).\n" +
        "- **Cancelling pairs:** \\(1.25 \\times 0.8 = 1\\), \\(1.2 \\times \\frac{5}{6} = 1\\), \\(1.5 \\times \\frac{2}{3} = 1\\). Spot a pair that cancels before multiplying.\n" +
        "- **Three or four changes:** multiply in order and keep every decimal to the end; round only the final answer.",
      formula: {
        label: "Two successive changes",
        latex: "\\text{net}\\% = a + b + \\frac{ab}{100}",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the two changes in percent, a fall entered as negative" },
        ],
      },
      authoredExample: {
        prompt: "A price rises by 25%, then falls by 12%, then rises by 10%. What is the overall percentage change?",
        steps: [
          "Factors: \\(1.25\\), \\(0.88\\), \\(1.10\\).",
          "\\(1.25 \\times 0.88 = 1.1\\), and \\(1.1 \\times 1.1 = 1.21\\).",
          "The price is 1.21 times the start: an increase of 21%.",
        ],
        answer: "A 21% increase",
      },
      selfCheckExample: {
        prompt: "A salary rises by 8% one year and by 5% the next. What single rise is the same as these two?",
        steps: ["\\(8 + 5 + \\frac{8 \\times 5}{100} = 13 + 0.4 = 13.4\\%\\)."],
        answer: "13.4%",
      },
      practiceSet: [
        { prompt: "A price is raised by 30% and then cut by 30%. What is the net change?", answer: "A 9% decrease" },
        {
          prompt: "A car worth ₹5,00,000 loses 20% of its value every year. What is it worth after 2 years?",
          answer: "₹3,20,000",
        },
        { prompt: "A price rises by 40% and then falls by 25%. What is the net change?", answer: "A 5% increase" },
        { prompt: "A value rises by 10% three times in a row. What is the total percentage rise?", answer: "33.1%" },
        {
          prompt: "A price falls by 50%, then by 20%, and then rises by 60%. What is the net change?",
          answer: "A 36% decrease",
        },
      ],
      pyqExampleId: "57ac4125-5979-4f55-9f79-5285d4cb956b",
      tricks: [
        {
          title: "Look for a pair that multiplies to 1",
          body:
            "Up 25% then down 20% cancels exactly, because \\(\\frac{5}{4} \\times \\frac{4}{5} = 1\\). In a chain of three changes, cancel such a pair first and the third change is the whole answer.",
        },
      ],
      traps: [
        {
          title: "Adding the percentages",
          body:
            "Up 20% then down 25% is not a 5% fall. The factors give \\(1.2 \\times 0.75 = 0.9\\), a 10% fall, because the 25% is taken of the raised price.",
        },
        {
          title: "Expecting no change after an equal rise and fall",
          body:
            "Up 20% then down 20% leaves \\(1.2 \\times 0.8 = 0.96\\) of the start, a 4% fall. Only a rise and a fall whose factors multiply to 1 cancel.",
        },
        {
          title: "Rounding in the middle of a long chain",
          body:
            "With four monthly changes the options often differ in the second decimal. Keep \\(0.4125\\) and \\(0.350625\\) as they are and round only the last product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppsc-back",
      name: "Working back to the starting value",
      intuition:
        "The end value is the start times the product of the factors. So the start is the end divided by that product, done once, not undone one percentage at a time.",
      definition:
        "- **Start from the end:** start \\(=\\) end \\(\\div\\) (product of factors).\n" +
        "- **Start from a rupee gap:** if the end is ₹\\(d\\) above the start, then (product \\(- 1\\)) of the start is \\(d\\). A net rise of 4% that equals ₹40 means the start is ₹1,000.\n" +
        "- **A missing change:** take the start as 100, run the known changes, and compare with the value the stem wants at that point.\n" +
        "- **Read the base of each step:** \"10% of the original price\" adds a fixed amount, while \"10% of the new price\" is a factor. A stem may mix the two.\n" +
        "- **Alternate changes:** a value that goes up and down by turns has a factor for each year; the gap between two years' values is a percentage of the earlier one.",
      formula: {
        label: "The start from the end",
        latex: "\\text{start} = \\frac{\\text{end}}{\\left(1 + \\frac{a}{100}\\right)\\left(1 + \\frac{b}{100}\\right)}",
      },
      authoredExample: {
        prompt:
          "A town's population rose by 20% in one year and fell by 10% the next. It is now 54,000. What was it at the start?",
        steps: [
          "Product of factors: \\(1.2 \\times 0.9 = 1.08\\).",
          "Start \\(= \\frac{54000}{1.08} = 50000\\).",
          "Check: 50,000 rises to 60,000 and falls to 54,000.",
        ],
        answer: "50,000",
      },
      selfCheckExample: {
        prompt:
          "A price rises by 25% and then falls by 16%. It ends ₹63 above where it started. What was the starting price?",
        steps: [
          "\\(1.25 \\times 0.84 = 1.05\\), a net rise of 5%.",
          "5% of the start is ₹63, so the start is \\(\\frac{63}{0.05} = 1260\\).",
        ],
        answer: "₹1,260",
      },
      practiceSet: [
        { prompt: "After a rise of 10% and then a fall of 20%, a value is 704. What was it at the start?", answer: "800" },
        {
          prompt:
            "A value rises by 50%. By what percentage must the new value then fall so that it ends 20% above the start?",
          answer: "20%",
        },
        { prompt: "After two rises of 10% each, a salary is ₹36,300. What was it at the start?", answer: "₹30,000" },
        {
          prompt: "A price goes up by 20% and then down by 20%. It ends ₹200 below the start. What was the starting price?",
          answer: "₹5,000",
        },
      ],
      pyqExampleId: "227ad83d-f5e1-45a4-96ff-09ba0b6d771d",
      traps: [
        {
          title: "Undoing each change on the end value",
          body:
            "To reverse a 20% rise you divide by 1.2; taking 20% off the end value gives the wrong start. Divide the end by the whole product of factors in one step.",
        },
        {
          title: "Missing a step that adds a share of the original",
          body:
            "\"Increased by 10% of the original price\" adds 10 to a start of 100 whatever the price is at that moment. It is an addition, not a factor of 1.1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppsc-product",
      name: "Two quantities that multiply",
      intuition:
        "Revenue is price times units sold, spending is price times amount used, area is length times width. A change in each part is a factor, so the change in the product is the two factors multiplied.",
      definition:
        "- **Product of two changing parts:** new product \\(=\\) old product \\(\\times\\) (factor of the first) \\(\\times\\) (factor of the second). The fast route \\(a + b + \\frac{ab}{100}\\) works here too.\n" +
        "- **Spending kept fixed:** if the price rises by \\(r\\%\\), the amount used must fall by \\(\\frac{r}{100 + r} \\times 100\\) percent.\n" +
        "- **Price falls, spending fixed:** if the price falls by \\(r\\%\\), the amount can rise by \\(\\frac{r}{100 - r} \\times 100\\) percent.\n" +
        "- **Fast route:** a rise of \\(\\frac{1}{n}\\) needs a cut of \\(\\frac{1}{n + 1}\\); a fall of \\(\\frac{1}{n}\\) allows a rise of \\(\\frac{1}{n - 1}\\).",
      formula: {
        label: "Keeping a product fixed",
        latex:
          "\\text{cut} = \\frac{r}{100 + r} \\times 100 \\qquad \\text{rise} = \\frac{r}{100 - r} \\times 100",
      },
      authoredExample: {
        prompt: "The price of a toy falls by 20% and the number sold rises by 30%. What happens to the revenue?",
        steps: [
          "Revenue factor \\(= 0.8 \\times 1.3 = 1.04\\).",
          "Check: \\(-20 + 30 + \\frac{(-20)(30)}{100} = 10 - 6 = 4\\).",
        ],
        answer: "A 4% increase",
      },
      selfCheckExample: {
        prompt:
          "The price of milk rises by 25%. By what percentage must a family cut its milk use so that its spending on milk stays the same?",
        steps: ["Cut \\(= \\frac{25}{125} \\times 100 = 20\\%\\)."],
        answer: "20%",
      },
      practiceSet: [
        {
          prompt: "A shop raises a price by 10% and sells 10% fewer units. What happens to its revenue?",
          answer: "A 1% decrease",
        },
        {
          prompt:
            "The price of oil rises by 5%. By what percentage, to one decimal place, must use be cut to keep spending the same?",
          answer: "4.8%",
        },
        {
          prompt: "The price of rice falls by 20%. By what percentage can a family buy more rice for the same money?",
          answer: "25%",
        },
        {
          prompt: "The length of a rectangle grows by 20% and its width shrinks by 20%. What happens to its area?",
          answer: "A 4% decrease",
        },
      ],
      pyqExampleId: "9526d083-56ad-42ca-873b-28a45463daa0",
      traps: [
        {
          title: "Cutting use by the same percentage as the price rise",
          body:
            "A 25% rise in price is offset by a 20% cut in use, not a 25% cut. The cut is taken of the larger spending, so it is always smaller than the rise.",
        },
        {
          title: "Using 100 plus r when the price falls",
          body:
            "When the price falls by 20%, the amount bought can rise by \\(\\frac{20}{80} = 25\\%\\). The denominator is \\(100 - r\\) for a fall and \\(100 + r\\) for a rise.",
        },
      ],
    },
  ],
};
