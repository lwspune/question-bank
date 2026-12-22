import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PP_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Percentage Word Problems",
  title: "Percentage Word Problems",
  oneLineDefinition:
    "Elections, budgets and mixtures are percentage questions with a story: first decide what the whole is, then which part of it the given number is.",
  whyItMatters:
    "Thirteen questions in the bank, and six of them MODERATE, the highest share of any page in this chapter: five elections, five income and savings budgets, and three parts of a group or a mixture. The arithmetic is short once the base is fixed. Fixing the base (valid votes or all votes, the salary or what is left of it) is where the marks are lost.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslpppr-election",
      name: "Elections: valid votes and the winning margin",
      intuition:
        "An election question is a chain of wholes, each smaller than the one before: everyone on the list, then those who voted, then the votes that counted. The candidates' shares are always of the last whole, the valid votes.",
      definition:
        "- Enrolled voters times the turnout gives the votes cast (polled).\n" +
        "- Votes cast minus the invalid votes gives the valid votes.\n" +
        "- Each candidate's percentage is of the **valid** votes.\n" +
        "- With two candidates, the loser has \\((100 - w)\\%\\) when the winner has \\(w\\%\\), so the margin is \\((2w - 100)\\%\\) of the valid votes.\n" +
        "- **Fast route:** divide the margin in votes by the margin as a percentage to get the valid votes, then divide back up the chain: by the share of votes that were valid, then by the turnout.",
      formula: {
        label: "Margin and valid votes",
        latex:
          "\\text{margin} = (w - l)\\% \\text{ of valid votes}, \\qquad \\text{valid} = \\text{enrolled} \\times \\frac{\\text{turnout}}{100} \\times \\frac{100 - \\text{invalid}}{100}",
      },
      authoredExample: {
        prompt: "In an election between two candidates, 20% of the votes cast were invalid. The winner got 60% of the valid votes and won by 2,400 votes. How many votes were cast?",
        steps: [
          "The loser got 40%, so the margin is \\(60 - 40 = 20\\%\\) of the valid votes.",
          "Valid votes \\(= \\frac{2400}{0.2} = 12000\\).",
          "Valid votes are 80% of the votes cast: \\(\\frac{12000}{0.8} = 15000\\).",
        ],
        answer: "15,000",
      },
      selfCheckExample: {
        prompt: "In an election between two candidates there were 6,000 valid votes, and the loser got 45% of them. By how many votes did the winner win?",
        steps: [
          "The winner got 55%, so the margin is \\(55 - 45 = 10\\%\\) of 6,000.",
          "\\(0.1 \\times 6000 = 600\\).",
        ],
        answer: "600 votes",
      },
      practiceSet: [
        { prompt: "In a two-candidate contest with no invalid votes, one candidate gets 65% of the votes and wins by 1,800. How many votes were polled?", answer: "6,000" },
        { prompt: "Of 9,000 votes cast, 10% are invalid. How many votes are valid?", answer: "8,100" },
        { prompt: "75% of the 12,000 voters on a list cast their votes. How many did not vote?", answer: "3,000" },
        { prompt: "In a two-candidate election the winner gets 54% of the valid votes. What percent of the valid votes is the winning margin?", answer: "8%" },
      ],
      pyqExampleId: "7b36e677-b5c9-4cd2-b9fd-b3a7f9e1e722",
      traps: [
        {
          title: "Treating the winner's share as the margin",
          body: "A winner with 60% beats a rival with 40%, so the margin is 20% of the valid votes. Dividing the margin by 0.6 gives a total three times too small.",
        },
        {
          title: "Taking the shares on all the votes cast",
          body: "When some votes are invalid, the candidates' percentages are of the valid votes only. Remove the invalid votes before you use the shares.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslpppr-savings",
      name: "Income, spending and savings",
      intuition:
        "Whatever is not spent is saved, so income splits into two parts that add back to the whole. When spending happens in steps ('of what is left'), each step works on a smaller amount.",
      definition:
        "- Saving percent \\(= 100 -\\) the total spending percent, when every spending is a percent of the income.\n" +
        "- **Spending in steps:** after spending some percent, 'half of what is left' is half of the remainder, not half of the income. Multiply the leftovers: 60% left, then half of it, leaves 30% of the income.\n" +
        "- **Fast route:** once you know which percent of the income the given amount is, the income is the amount divided by that percent.\n" +
        "- **Two years compared:** take the first income as 100, find the spending and the saving in each year separately (spending \\(=\\) income \\(-\\) saving), then compare the two spendings.",
      formula: {
        label: "Income from savings",
        latex: "\\text{Income} = \\text{Spending} + \\text{Savings}, \\qquad \\text{Income} = \\frac{\\text{Savings}}{\\text{saving}\\%} \\times 100",
      },
      authoredExample: {
        prompt: "Neha spends 35% of her income on rent, 25% on food and 15% on travel. She saves the rest, which is ₹9,000. What is her income?",
        steps: [
          "She spends \\(35 + 25 + 15 = 75\\%\\), so she saves 25%.",
          "25% of the income is ₹9,000, so the income is \\(9000 \\times 4 = 36000\\).",
        ],
        answer: "₹36,000",
      },
      selfCheckExample: {
        prompt: "A man spends 40% of his income and then gives half of what is left to his parents. He keeps ₹12,000. What is his income?",
        steps: [
          "After spending 40%, 60% of the income is left. Half of that is 30% of the income.",
          "30% of the income is ₹12,000, so the income is \\(\\frac{12000}{0.3} = 40000\\).",
        ],
        answer: "₹40,000",
      },
      practiceSet: [
        { prompt: "A clerk earns ₹40,000 a month and saves 15% of it. How much does he spend?", answer: "₹34,000" },
        { prompt: "Ravi saves ₹6,000, which is 20% of his income. What is his income?", answer: "₹30,000" },
        { prompt: "Asha earns ₹50,000 and saves ₹10,000. Next year she earns ₹75,000 and saves ₹25,000. By what percent does her spending rise?", answer: "25%" },
      ],
      pyqExampleId: "5960178a-0ee4-4604-8dc6-0067d96c9360",
      traps: [
        {
          title: "Taking 'of what is left' as a share of the whole income",
          body: "Spending 40% and then giving away half of the rest leaves 30% of the income, not 10%. The half is of the 60% that remained.",
        },
        {
          title: "Comparing savings when the question asks about spending",
          body: "If income and saving both change, the spending is what is left after the saving in each year. Work out both spendings before you find the percentage change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslpppr-mixture",
      name: "A part of a group or a mixture",
      intuition:
        "A share is always a part divided by its whole. When people join a group or water is poured into a mixture, the whole grows too, so the share has to be worked out afresh.",
      definition:
        "- Share \\(= \\frac{\\text{part}}{\\text{whole}} \\times 100\\%\\).\n" +
        "- When some of the part is added, add it to the whole as well before you divide.\n" +
        "- **An unknown amount added:** write the share as an equation, \\(\\frac{\\text{part}}{\\text{whole}} = \\frac{r}{100}\\), and solve for the unknown in the whole.\n" +
        "- **Equal wholes:** when several machines or groups are the same size, their percentages can be added or averaged as they stand. When the wholes differ, convert each percentage to an amount first.",
      formula: {
        label: "Share of a whole",
        latex: "\\text{share} = \\frac{\\text{part}}{\\text{whole}} \\times 100\\%",
      },
      authoredExample: {
        prompt: "A class has 40 students, and 25% of them are girls. Then 10 more girls join the class. What percent of the class are girls now?",
        steps: [
          "Girls at first: 25% of 40 \\(= 10\\).",
          "After 10 join, there are 20 girls in a class of 50.",
          "\\(\\frac{20}{50} \\times 100 = 40\\%\\).",
        ],
        answer: "40%",
      },
      selfCheckExample: {
        prompt: "8 litres of juice are mixed with water so that the juice is 40% of the mixture. How many litres of water are used?",
        steps: [
          "8 litres is 40% of the mixture, so the mixture is \\(\\frac{8}{0.4} = 20\\) litres.",
          "Water \\(= 20 - 8 = 12\\) litres.",
        ],
        answer: "12 litres",
      },
      practiceSet: [
        { prompt: "A 60-litre solution is 15% salt. How many litres of salt does it hold?", answer: "9 litres" },
        { prompt: "A team of 30 has 12 juniors. Then 6 more juniors join. What percent of the team are juniors now?", answer: "50%" },
        { prompt: "Three machines make the same number of items, with defect rates of 2%, 3% and 4%. What is the defect rate of all their items together?", answer: "3%" },
      ],
      pyqExampleId: "f359e3e3-6f24-4d55-9e21-a4f67112a6fa",
      traps: [
        {
          title: "Keeping the old total after something is added",
          body: "When 10 girls join a class of 40, the class becomes 50. Dividing the new number of girls by 40 gives a share that is too big.",
        },
        {
          title: "Averaging percentages of unequal wholes",
          body: "Defect rates of 2% on 100 items and 4% on 300 items are not 3% overall: the defects are 2 and 12, so the rate is \\(\\frac{14}{400} = 3.5\\%\\). Average the rates as they stand only when the wholes are equal.",
        },
      ],
    },
  ],
};
