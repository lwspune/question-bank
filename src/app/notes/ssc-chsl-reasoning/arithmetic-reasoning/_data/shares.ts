import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAR_SHARES_NOTE: SubtopicNote = {
  subtopicName: "Percentages, Ratios and Averages",
  title: "Percentages, Ratios and Averages",
  oneLineDefinition:
    "A percentage is a part of a base, a ratio splits a total into equal parts, and an average is a total shared by a count: find the base, the one part or the total first and the rest is one step.",
  whyItMatters:
    "Ten questions, all EASY and all from the 2025 shifts. Four are percentages (two percentage changes and two prices worked back from a profit or a discount), three split a sum or a profit in a ratio, and three are averages. They all reward the same habit: turn the percentage into a fraction and the story into a total before you touch the options.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrarsh-change",
      name: "Percentage change and two changes in a row",
      intuition:
        "A rise from 500 to 600 is a rise of 100 on 500, so it is one fifth, or 20%. The base is always where you started, and that is why a rise and an equal fall do not cancel.",
      definition:
        "- **Percentage change:** the change divided by the OLD value, times 100.\n" +
        "- **Fractions to know:** 10% is 1/10, 20% is 1/5, 25% is 1/4, 12.5% is 1/8, 33⅓% is 1/3, 50% is 1/2.\n" +
        "- **Two changes in a row:** the net change is a + b + ab/100, with a fall written as a negative number.\n" +
        "- **Up by x%, then down by x%:** always a net fall of x²/100 per cent. Up 10 then down 10 is a fall of 1%.\n" +
        "- **Fast route:** read the change as a fraction of the old value. 150 on 600 is a quarter, so 25%, with no division by 100 needed.",
      formula: {
        label: "Percentage change, and the net effect of two changes",
        latex: "\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100 \\qquad a + b + \\frac{ab}{100}",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the two percentage changes, a fall taken as negative" },
        ],
      },
      authoredExample: {
        prompt: "The price of a lamp rises from ₹640 to ₹800. What is the percentage increase?",
        steps: [
          "Increase \\(= 800 - 640 = 160\\).",
          "As a fraction of the old price: \\(\\frac{160}{640} = \\frac{1}{4}\\).",
          "One quarter is 25%.",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "A salary is raised by 20% and the new salary is then cut by 20%. What is the net change?",
        steps: [
          "\\(a = 20\\), \\(b = -20\\): \\(20 - 20 + \\frac{20 \\times (-20)}{100} = -4\\).",
          "Check with 100: up to 120, and 20% of 120 is 24, so down to 96.",
        ],
        answer: "A 4% decrease",
      },
      practiceSet: [
        { prompt: "A number falls from 250 to 200. What is the percentage decrease?", answer: "20%", method: "The fall is 50 on 250, which is 1/5." },
        { prompt: "A price rises by 20% and then by 10% more. What is the total percentage rise?", answer: "32%", method: "\\(20 + 10 + \\frac{20 \\times 10}{100} = 32\\)." },
        { prompt: "What fraction is 12.5%?", answer: "1/8", method: "\\(\\frac{12.5}{100} = \\frac{125}{1000} = \\frac{1}{8}\\)." },
        { prompt: "A village of 4000 people grows by 15% in a year. How many people live there after the year?", answer: "4600", method: "15% of 4000 is 600, and \\(4000 + 600 = 4600\\)." },
      ],
      pyqExampleId: "77b4b2d9-11b8-401f-b691-e7deb3ab506a",
      traps: [
        {
          title: "Taking the new value as the base",
          body:
            "A rise from 640 to 800 is 160 on 640, which is 25%. Dividing 160 by 800 gives 20%, a wrong option that sits right next to the answer.",
        },
        {
          title: "Thinking an equal rise and fall cancel",
          body:
            "After a rise of 20%, the fall of 20% is taken on the larger number, so it removes more than was added. The result is always below where you started.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarsh-reverse",
      name: "Working back to the price before a profit or discount",
      intuition:
        "If a profit of 25% makes the selling price five quarters of the cost, then the cost is four fifths of the selling price. Going backwards is a division, never a subtraction of the same percentage.",
      definition:
        "- **Profit of r%:** selling price \\(= \\frac{100 + r}{100} \\times\\) cost price, so cost price \\(= \\frac{100}{100 + r} \\times\\) selling price.\n" +
        "- **Loss of r%:** cost price \\(= \\frac{100}{100 - r} \\times\\) selling price.\n" +
        "- **Discount of d% on the marked price:** marked price \\(= \\frac{100}{100 - d} \\times\\) selling price.\n" +
        "- **Fast route with fractions:** a 25% profit is ×5/4, so go back with ×4/5. A 20% discount is ×4/5, so go back with ×5/4.\n" +
        "- **Check:** apply the percentage to your answer and see that it lands on the price given.",
      formula: {
        label: "Cost price from the selling price, and marked price from the selling price",
        latex: "\\text{CP} = \\frac{100}{100 + r} \\times \\text{SP} \\qquad \\text{MP} = \\frac{100}{100 - d} \\times \\text{SP}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "the profit per cent (use 100 minus r for a loss)" },
          { symbol: "\\(d\\)", meaning: "the discount per cent" },
          { symbol: "CP, SP, MP", meaning: "cost, selling and marked price" },
        ],
      },
      authoredExample: {
        prompt: "A cooker is sold for ₹1,150 at a profit of 15%. What did it cost?",
        steps: [
          "The selling price is 115% of the cost.",
          "Cost \\(= \\frac{100}{115} \\times 1150 = 1000\\).",
          "Check: 15% of ₹1,000 is ₹150, and \\(1000 + 150 = 1150\\).",
        ],
        answer: "₹1,000",
      },
      selfCheckExample: {
        prompt: "After a 20% discount, a jacket sells for ₹480. What is its marked price?",
        steps: [
          "The selling price is 80% of the marked price, that is 4/5 of it.",
          "Marked price \\(= 480 \\times \\frac{5}{4} = 600\\).",
        ],
        answer: "₹600",
      },
      practiceSet: [
        { prompt: "A shirt sold for ₹660 gives a profit of 10%. What was its cost price?", answer: "₹600", method: "\\(660 \\times \\frac{100}{110} = 600\\)." },
        { prompt: "After a 40% discount a bag costs ₹900. What was its marked price?", answer: "₹1,500", method: "The price paid is 60% of the marked price: \\(900 \\div 0.6 = 1500\\)." },
        { prompt: "A seller loses 20% by selling a fan for ₹1,200. What did the fan cost?", answer: "₹1,500", method: "The selling price is 80% of the cost: \\(1200 \\div 0.8 = 1500\\)." },
      ],
      pyqExampleId: "3c8abba3-cd2c-4f79-ac15-e4cff9b7e7d6",
      traps: [
        {
          title: "Taking the percentage off the selling price",
          body:
            "With a sale at ₹1,150 and a 15% profit, taking 15% of 1,150 away gives ₹977.50. The 15% was worked out on the cost, so divide by 1.15 instead: the cost is ₹1,000.",
        },
        {
          title: "Adding the discount back to the price paid",
          body:
            "A 20% discount on the marked price is not undone by adding 20% of the selling price. ₹480 plus 20% is ₹576; the marked price is ₹600.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarsh-ratio",
      name: "Sharing a total in a ratio",
      intuition:
        "A ratio of 1 : 2 : 4 cuts the money into 7 equal parts. Once you know what one part is worth, every share is a single multiplication.",
      definition:
        "- **Given the total:** add the ratio terms, divide the total by that sum to get one part, then multiply by each person's term.\n" +
        "- **Given one share:** divide that share by its own term to get one part, then multiply by the sum of the terms for the total.\n" +
        "- **Profit in a business:** when all the partners invest for the same time, profit is shared in the ratio of the money put in. Cancel the zeros first: 2000 : 3000 : 4000 is 2 : 3 : 4.\n" +
        "- **Different times:** multiply each investment by its months before you form the ratio.\n" +
        "- **Fast route:** every share is a whole number of parts, so an option that is not a multiple of one part is wrong.",
      formula: {
        label: "One person's share",
        latex: "\\text{share} = \\frac{\\text{own term}}{\\text{sum of the terms}} \\times \\text{total}",
        symbols: [
          { symbol: "own term", meaning: "the person's number in the ratio" },
        ],
      },
      authoredExample: {
        prompt: "₹2,800 is divided among X, Y and Z in the ratio 1 : 2 : 4. How much does Z get?",
        steps: [
          "Total parts \\(= 1 + 2 + 4 = 7\\).",
          "One part \\(= 2800 \\div 7 = 400\\).",
          "Z gets 4 parts \\(= 1600\\).",
        ],
        answer: "₹1,600",
      },
      selfCheckExample: {
        prompt: "Some money is shared in the ratio 4 : 5 : 6, and the smallest share is ₹800. What is the total?",
        steps: [
          "The smallest share is 4 parts, so one part \\(= 800 \\div 4 = 200\\).",
          "Total \\(= (4 + 5 + 6) \\times 200 = 15 \\times 200 = 3000\\).",
        ],
        answer: "₹3,000",
      },
      practiceSet: [
        { prompt: "₹900 is shared between two friends in the ratio 4 : 5. What is the larger share?", answer: "₹500", method: "9 parts, one part ₹100, the larger share is 5 parts." },
        { prompt: "P and Q invest ₹6,000 and ₹9,000 for one year. What is Q's share of a profit of ₹2,500?", answer: "₹1,500", method: "The ratio is 2 : 3, so Q gets \\(\\frac{3}{5} \\times 2500 = 1500\\)." },
        { prompt: "Two shares are in the ratio 2 : 7 and the larger is ₹1,400. What is the smaller?", answer: "₹400", method: "One part \\(= 1400 \\div 7 = 200\\); the smaller is 2 parts." },
      ],
      pyqExampleId: "5b098c40-3a74-46a4-98ce-662a4dceda2a",
      traps: [
        {
          title: "Dividing the total by one term",
          body:
            "To share ₹2,800 in the ratio 1 : 2 : 4, divide by 7, the sum of the terms. Dividing by 4 to find Z's share gives ₹700, which is a quarter, not four sevenths.",
        },
        {
          title: "Forgetting the months when partners invest for different times",
          body:
            "₹5,000 for 12 months and ₹6,000 for 6 months share profit in the ratio 60,000 : 36,000, that is 5 : 3, not 5 : 6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarsh-average",
      name: "Averages through the total",
      intuition:
        "An average is a total spread evenly. So turn every average back into a total (average times count), add or take away what the question changes, and divide again.",
      definition:
        "- **Total from an average:** total \\(=\\) average \\(\\times\\) count.\n" +
        "- **A missing value:** the new total minus the sum of the values you know.\n" +
        "- **One person joins:** the average moves by (newcomer minus old average) divided by the NEW count.\n" +
        "- **Evenly spaced numbers:** the average is the middle number, or the mean of the first and last.\n" +
        "- **Fast route:** work in differences from a round guess. For 38, 42 and 46 guess 40: the differences \\(-2, +2, +6\\) add to 6, so the average is \\(40 + 6 \\div 3 = 42\\).",
      formula: {
        label: "Average, and the new average after one joins",
        latex: "\\text{average} = \\frac{\\text{sum}}{\\text{count}} \\qquad \\text{new average} = A + \\frac{x - A}{n + 1}",
        symbols: [
          { symbol: "\\(A\\)", meaning: "the old average of n values" },
          { symbol: "\\(x\\)", meaning: "the value that joins" },
          { symbol: "\\(n\\)", meaning: "the old count" },
        ],
      },
      authoredExample: {
        prompt: "The average of 6 numbers is 40. Five of them add up to 195. What is the sixth number?",
        steps: [
          "Total of all six \\(= 6 \\times 40 = 240\\).",
          "Sixth number \\(= 240 - 195 = 45\\).",
        ],
        answer: "45",
      },
      selfCheckExample: {
        prompt: "The average age of 5 players is 22 years. A coach aged 40 joins them. What is the new average age?",
        steps: [
          "Old total \\(= 5 \\times 22 = 110\\); new total \\(= 110 + 40 = 150\\).",
          "New average \\(= 150 \\div 6 = 25\\). Check: the coach is 18 above the average, shared by 6, a rise of 3.",
        ],
        answer: "25 years",
      },
      practiceSet: [
        { prompt: "What is the average of 15, 25, 35, 45 and 55?", answer: "35", method: "Evenly spaced, so the average is the middle number." },
        { prompt: "The average of 3 numbers is 18. Two of them are 15 and 20. What is the third?", answer: "19", method: "Total \\(= 54\\), and \\(54 - 35 = 19\\)." },
        { prompt: "The average mark of 9 students is 60. A tenth student scores 80. What is the new average?", answer: "62", method: "\\(60 + \\frac{80 - 60}{10} = 62\\)." },
      ],
      pyqExampleId: "0590acfd-02d6-4290-bbd8-f8f131903023",
      traps: [
        {
          title: "Sharing the newcomer's extra among the old count",
          body:
            "When a player 18 years above the average joins 5 others, the 18 is shared by 6 people, not 5. The rise is 3 years, not 3.6.",
        },
        {
          title: "Averaging two averages of unequal groups",
          body:
            "A class of 20 averaging 50 and a class of 30 averaging 60 do not average 55 together. The totals are 1000 and 1800, so the joint average is \\(2800 \\div 50 = 56\\).",
        },
      ],
    },
  ],
};
