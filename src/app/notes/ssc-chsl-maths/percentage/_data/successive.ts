import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PP_SUCCESSIVE_NOTE: SubtopicNote = {
  subtopicName: "Successive Percentage Change",
  title: "Successive Percentage Change",
  oneLineDefinition:
    "Percentage changes made one after another multiply: turn each into a factor such as 1.2 or 0.85 and take the product of the factors.",
  whyItMatters:
    "Fifteen questions in the bank, eleven of them EASY: a rise followed by a fall, a chain of 'more than' and 'less than', a population or salary growing year after year, and price against quantity. One rule settles all of them, the product of factors, and the printed wrong options are nearly always the answer you get by adding the percentages instead.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslppsc-factors",
      name: "Changes in a row multiply",
      intuition:
        "The second change works on the value left by the first, not on the starting value. So a rise of 30% and then a cut of 10% cuts 10% of a bigger number, and the two do not simply add.",
      definition:
        "- Write each change as a factor: a rise of \\(r\\%\\) is \\(1 + \\frac{r}{100}\\), a fall of \\(r\\%\\) is \\(1 - \\frac{r}{100}\\).\n" +
        "- The overall factor is the product. A factor above 1 is an overall rise; below 1, an overall fall.\n" +
        "- **Fast route for exactly two changes:** net change \\(= a + b + \\frac{ab}{100}\\), with a fall written as a minus number. For three changes, combine two first, then the third with the result.\n" +
        "- **A rise and an equal fall** (in either order) always leave a loss of \\(\\frac{r^2}{100}\\%\\).\n" +
        "- **Chains** ('A is 10% more than B, B is 20% less than C') work the same way: give the last letter 100 and multiply back along the chain.",
      formula: {
        label: "Net effect of two changes, and of an equal rise and fall",
        latex: "\\text{net} = a + b + \\frac{ab}{100}\\,\\%, \\qquad r\\% \\text{ up then } r\\% \\text{ down} = \\frac{r^2}{100}\\% \\text{ down}",
      },
      authoredExample: {
        prompt: "The price of a phone is raised by 30%, and the new price is then cut by 10%. What is the overall change in the price?",
        steps: [
          "Factors: \\(1.3\\) for the rise and \\(0.9\\) for the cut.",
          "\\(1.3 \\times 0.9 = 1.17\\), so the price is 17% higher than at the start.",
          "Check with the two-change rule: \\(30 - 10 + \\frac{30 \\times (-10)}{100} = 20 - 3 = 17\\%\\).",
        ],
        answer: "An increase of 17%",
      },
      selfCheckExample: {
        prompt: "A worker's pay is cut by 20% and later raised by 20%. What is the overall change in the pay?",
        steps: [
          "\\(0.8 \\times 1.2 = 0.96\\).",
          "The pay ends at 96% of the start, a fall of 4%, which is \\(\\frac{20^2}{100}\\%\\).",
        ],
        answer: "A decrease of 4%",
      },
      practiceSet: [
        { prompt: "What single change equals a rise of 10% followed by a rise of 20%?", answer: "A rise of 32%" },
        { prompt: "A value falls by 10% and then by 10% again. What is the total fall?", answer: "19%" },
        { prompt: "A number is raised by 40% and the result is cut by 40%. How does the final number compare with the start?", answer: "It is 16% less" },
        { prompt: "X is 10% more than Y, and Y is 20% less than Z. By what percent is X less than Z?", answer: "12%, since \\(1.1 \\times 0.8 = 0.88\\)" },
      ],
      pyqExampleId: "c94fb1a1-0da2-49ab-8dee-a85638ada1e5",
      traps: [
        {
          title: "Adding the two percentages",
          body: "A rise of 30% followed by a rise of 10% is a rise of 43% (\\(1.3 \\times 1.1 = 1.43\\)), not 40%. The second rise is on the bigger value.",
        },
        {
          title: "Expecting a rise and an equal fall to cancel",
          body: "A fall of 10% and then a rise of 10% leaves 99% of the start (\\(0.9 \\times 1.1\\)), a net fall of 1%. The order does not matter; the loss is always there.",
        },
        {
          title: "Using the two-change rule on three changes at once",
          body:
            "Three rises of 10% are not \\(10 + 10 + 10\\) plus a correction. Combine two (21%), then the third: \\(21 + 10 + 2.1 = 33.1\\%\\), the same as \\(1.1^3 = 1.331\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslppsc-growth",
      name: "Growth year after year, and going back",
      intuition:
        "A population that grows 10% a year grows by 10% of a bigger number each year, so it is a run of equal factors. To find the value some years ago, divide by the same factors instead of multiplying.",
      definition:
        "- After \\(n\\) years at \\(r\\%\\) a year: \\(P\\left(1 + \\frac{r}{100}\\right)^n\\). For a fall, use \\(1 - \\frac{r}{100}\\).\n" +
        "- Different rates in different years: multiply each year's factor.\n" +
        "- A birth rate and a death rate in the same year combine to one net rate (birth minus death), then grow as usual.\n" +
        "- **Going back:** the value \\(n\\) years ago is today's value divided by the factor \\(n\\) times.\n" +
        "- **Equal rises to a given total:** if two equal rises make the value \\(k\\) times the start, each factor is \\(\\sqrt{k}\\).\n" +
        "- **Fast route:** know these by heart: \\(1.05^2 = 1.1025\\), \\(1.1^2 = 1.21\\), \\(1.2^2 = 1.44\\), \\(1.25^2 = 1.5625\\), \\(1.05^3 = 1.157625\\), \\(1.1^3 = 1.331\\).\n" +
        "- **Count the changes, not the months:** a pay rise each January, counted from one December to the February two years on, happens twice.",
      formula: {
        label: "Value after n years, and the value n years ago",
        latex: "P_n = P\\left(1 + \\frac{r}{100}\\right)^n, \\qquad P = \\frac{P_n}{\\left(1 + \\frac{r}{100}\\right)^n}",
      },
      authoredExample: {
        prompt: "A town of 50,000 people grows by 8% in the first year and by 10% in the second. What is its population after two years?",
        steps: [
          "First year: \\(50000 \\times 1.08 = 54000\\).",
          "Second year: \\(54000 \\times 1.1 = 59400\\).",
          "Check: \\(1.08 \\times 1.1 = 1.188\\), and \\(50000 \\times 1.188 = 59400\\).",
        ],
        answer: "59,400",
      },
      selfCheckExample: {
        prompt: "A sum of money grew by 20% a year for two years and is now ₹43,200. What was it at the start?",
        steps: [
          "Two rises of 20% multiply by \\(1.2^2 = 1.44\\).",
          "Start \\(= \\frac{43200}{1.44} = 30000\\).",
        ],
        answer: "₹30,000",
      },
      practiceSet: [
        { prompt: "A population of 16,000 grows by 5% a year. What is it after two years?", answer: "17,640" },
        { prompt: "A car worth ₹5,00,000 loses 20% of its value each year. What is it worth after two years?", answer: "₹3,20,000" },
        { prompt: "After two equal yearly rises, a price is 144% of what it was. What was each rise?", answer: "20%" },
        { prompt: "A village has a birth rate of 11% and a death rate of 3% a year. What is its net yearly growth rate?", answer: "8%" },
      ],
      pyqExampleId: "142d4b4a-462c-40c5-bd28-f13c55e4a669",
      traps: [
        {
          title: "Going back by taking the percentage off",
          body: "A value of 500 after a 25% rise was \\(\\frac{500}{1.25} = 400\\). Taking 25% off 500 gives 375, which is wrong: the rise was 25% of the old value.",
        },
        {
          title: "Adding the yearly rates",
          body: "Three years at 10% is a rise of 33.1%, not 30%, because each year's 10% is taken on the larger value left by the year before.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslppsc-quantity",
      name: "Price against quantity",
      intuition:
        "Money spent is price times quantity. If the spending must stay the same, a dearer price has to be balanced by buying less, and a cheaper price lets the same money buy more.",
      definition:
        "- **Same spending:** if the price rises by \\(r\\%\\), the quantity must fall by \\(\\frac{r}{100 + r} \\times 100\\%\\). If the price falls by \\(r\\%\\), the quantity can rise by \\(\\frac{r}{100 - r} \\times 100\\%\\).\n" +
        "- **Fast route with fractions:** a rise of \\(\\frac{1}{4}\\) (25%) is balanced by a cut of \\(\\frac{1}{5}\\) (20%), because \\(\\frac{5}{4} \\times \\frac{4}{5} = 1\\). In general a rise of \\(\\frac{1}{n}\\) needs a cut of \\(\\frac{1}{n + 1}\\).\n" +
        "- **Buy more for the same money:** a price cut of \\(r\\%\\) saves \\(r\\%\\) of the money on the old quantity, and that saving buys the extra quantity at the NEW price. So the new price is the saving divided by the extra quantity.",
      formula: {
        label: "Cut in quantity for the same spending, and the new price",
        latex:
          "\\text{cut} = \\frac{r}{100 + r} \\times 100\\%, \\qquad \\text{new price} = \\frac{\\frac{r}{100} \\times \\text{money}}{\\text{extra quantity}}",
      },
      authoredExample: {
        prompt: "Sugar becomes 20% dearer. By what percent must a family cut its use of sugar so that its spending on sugar does not change?",
        steps: [
          "A rise of 20% is a rise of \\(\\frac{1}{5}\\), so the cut is \\(\\frac{1}{6}\\).",
          "\\(\\frac{20}{120} \\times 100 = 16\\frac{2}{3}\\%\\).",
          "Check: \\(1.2 \\times \\frac{5}{6} = 1\\), so the spending is unchanged.",
        ],
        answer: "\\(16\\frac{2}{3}\\%\\)",
      },
      selfCheckExample: {
        prompt: "The price of cooking oil falls by 20%, so ₹1,600 now buys 5 litres more than before. What is the new price per litre?",
        steps: [
          "The saving on the old quantity is 20% of ₹1,600, that is ₹320.",
          "₹320 buys the extra 5 litres at the new price: \\(\\frac{320}{5} = 64\\).",
          "Check: the old price was \\(\\frac{64}{0.8} = 80\\); ₹1,600 bought 20 litres then and buys 25 litres now.",
        ],
        answer: "₹64 per litre",
      },
      practiceSet: [
        { prompt: "The price of tea rises by 50%. By what percent must a household cut its use to keep its spending the same?", answer: "\\(33\\frac{1}{3}\\%\\)" },
        { prompt: "The price of rice falls by 10%. By what percent can a buyer increase the quantity for the same money?", answer: "\\(11\\frac{1}{9}\\%\\)" },
        { prompt: "A price cut of 25% lets ₹900 buy 3 kg more. What is the reduced price per kg?", answer: "₹75" },
      ],
      pyqExampleId: "3252851e-c5e1-4c1c-a96c-b53a5968d549",
      traps: [
        {
          title: "Cutting the quantity by the same percent as the price rise",
          body: "Sugar 20% dearer needs a cut of \\(16\\frac{2}{3}\\%\\), not 20%. A 20% cut on a 20% dearer price leaves the spending at 96% of before.",
        },
        {
          title: "Pricing the extra quantity at the old rate",
          body: "In 'buys 5 kg more' questions, the money saved pays for the extra amount at the reduced price. Dividing the saving by the old price gives the wrong rate.",
        },
      ],
    },
  ],
};
