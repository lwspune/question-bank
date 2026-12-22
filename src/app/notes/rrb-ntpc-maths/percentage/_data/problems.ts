import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PP_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Percentage Word Problems",
  title: "Percentage Word Problems",
  oneLineDefinition:
    "Elections and exam marks are percentages taken in layers: find which total each percentage is of, peel the layers in order, and the unknown total falls out of one division.",
  whyItMatters:
    "Fourteen questions in the bank, nine MODERATE and five EASY: eight elections between two candidates and six students who fell short of a pass mark. The options sit only a few votes or one per cent apart, so a slip in one layer always lands on a printed wrong answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbpppr-election",
      name: "Elections: turnout, invalid votes and the margin",
      intuition:
        "The voter list shrinks in layers: registered voters, then the votes actually polled, then the valid votes. With only two candidates, their shares of the valid votes add to 100%, so the winning margin is simply the gap between the two shares.",
      definition:
        "- **Votes polled** \\(=\\) registered \\(\\times\\) turnout %. **Valid votes** \\(=\\) votes polled \\(\\times\\) (100 minus the invalid %). The invalid % is of the votes polled, not of the registered voters.\n" +
        "- **Two candidates:** if the winner has \\(w\\%\\) of the valid votes, the loser has \\((100 - w)\\%\\), and the margin is \\((2w - 100)\\%\\) of the valid votes.\n" +
        "- So registered voters \\(=\\) margin \\(\\div\\) (margin share \\(\\times\\) turnout share \\(\\times\\) valid share), all as decimals.\n" +
        "- If the question gives shares of ALL votes and mentions no invalid votes, skip that layer.\n" +
        "- **Fast route:** multiply the three decimals once and divide the margin by the product. The options usually differ by 1 to 10 voters, so check that your answer is exactly a whole number.",
      formula: {
        label: "Two-candidate election",
        latex: "\\text{Margin} = \\frac{2w - 100}{100} \\times V \\qquad V = R \\times \\frac{t}{100} \\times \\frac{100 - i}{100}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "registered voters" },
          { symbol: "\\(t\\)", meaning: "turnout, the percentage of registered voters who voted" },
          { symbol: "\\(i\\)", meaning: "invalid votes as a percentage of votes polled" },
          { symbol: "\\(V\\)", meaning: "valid votes" },
          { symbol: "\\(w\\)", meaning: "the winner's percentage of the valid votes" },
        ],
      },
      authoredExample: {
        prompt: "In an election between two candidates, 70% of the registered voters voted and 5% of the votes polled were invalid. The winner got 60% of the valid votes and won by 2,660 votes. How many voters were registered?",
        steps: [
          "Valid votes \\(= 0.7 \\times 0.95 \\times R = 0.665R\\).",
          "The loser got 40%, so the margin is \\(60\\% - 40\\% = 20\\%\\) of the valid votes: \\(0.2 \\times 0.665R = 0.133R\\).",
          "\\(0.133R = 2660\\), so \\(R = 20000\\).",
          "Check: 14,000 voted, 13,300 were valid, and 20% of 13,300 is 2,660.",
        ],
        answer: "20,000",
      },
      selfCheckExample: {
        prompt: "Only two candidates stood and no vote was invalid. The loser got 42% of the votes cast and lost by 9,600 votes. How many votes were cast?",
        steps: [
          "The winner got 58%, so the margin is \\(58\\% - 42\\% = 16\\%\\) of the votes cast.",
          "Votes cast \\(= 9600 \\div 0.16 = 60000\\).",
        ],
        answer: "60,000",
      },
      practiceSet: [
        {
          prompt: "Two candidates stand. The winner gets 65% of the valid votes and wins by 1,200 votes. How many valid votes were there?",
          answer: "4,000",
          method: "The margin is 30% of the valid votes, and \\(1200 \\div 0.3 = 4000\\).",
        },
        { prompt: "Of 8,000 registered voters, 85% voted. How many voted?", answer: "6,800" },
        {
          prompt: "In a two-candidate election, 6,000 votes were polled and 10% of them were invalid. The winner got 70% of the valid votes. How many votes did the loser get?",
          answer: "1,620",
          method: "Valid votes are 5,400, and the loser has 30% of them.",
        },
        {
          prompt: "In a two-candidate election with no invalid votes, the winner got 55% of the votes and won by 500. How many votes were cast?",
          answer: "5,000",
        },
      ],
      pyqExampleId: "04961dfa-0127-45d5-8967-d419b2d4ef1f",
      traps: [
        {
          title: "Taking the winner's share as the margin",
          body:
            "A winner with 55% of the valid votes wins by 10% of them, because the loser has 45%. The margin is the winner's share minus the loser's share, which is \\(2w - 100\\).",
        },
        {
          title: "Taking the invalid percentage of the registered voters",
          body:
            "\"20% of the votes polled were invalid\" is 20% of the votes cast, after turnout. Apply turnout first, then the invalid share, and multiply the two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbpppr-marks",
      name: "Pass marks and marks scored",
      intuition:
        "A student who falls short of a target by some marks tells you the target: add the shortfall to the score. That target is a known percentage of the maximum, so the maximum marks follow, and every other score in the same exam is then a simple percentage.",
      definition:
        "- **Short of the target by \\(s\\):** target \\(=\\) score \\(+ s\\). **Above the target by \\(s\\):** target \\(=\\) score \\(- s\\).\n" +
        "- **Maximum marks** \\(=\\) target \\(\\times \\frac{100}{p}\\), where the target is \\(p\\%\\) of the maximum.\n" +
        "- **Any other score** as a percentage \\(=\\) score \\(\\div\\) maximum \\(\\times 100\\).\n" +
        "- **Two students:** if one scores \\(a\\%\\) and fails by \\(x\\) marks while another scores \\(b\\%\\) and passes by \\(y\\) marks, then \\((b - a)\\%\\) of the maximum is \\(x + y\\).\n" +
        "- **Fast route:** the maximum must be a whole number and the options are whole percentages, so a division that does not come out clean means an arithmetic slip.",
      formula: {
        label: "Maximum marks",
        latex: "M = (\\text{score} + s) \\times \\frac{100}{p} \\qquad (b - a)\\% \\text{ of } M = x + y",
        symbols: [
          { symbol: "\\(M\\)", meaning: "the maximum marks" },
          { symbol: "\\(s\\)", meaning: "the marks by which the student fell short" },
          { symbol: "\\(p\\)", meaning: "the target as a percentage of the maximum" },
        ],
      },
      authoredExample: {
        prompt: "Meena scored 312 marks and missed 40% of the maximum marks by 48. Her brother scored 486 in the same exam. What percentage did he score?",
        steps: [
          "40% of the maximum is \\(312 + 48 = 360\\).",
          "Maximum marks \\(= 360 \\times \\frac{100}{40} = 900\\).",
          "Her brother scored \\(\\frac{486}{900} \\times 100 = 54\\%\\).",
        ],
        answer: "54%",
      },
      selfCheckExample: {
        prompt: "A student who scores 30% fails by 25 marks, and another who scores 45% gets 35 marks more than the pass mark. Find the maximum marks.",
        steps: [
          "The two scores are \\(25 + 35 = 60\\) marks apart.",
          "That gap is \\(45\\% - 30\\% = 15\\%\\) of the maximum, so the maximum is \\(60 \\div 0.15 = 400\\).",
          "Check: the pass mark is \\(120 + 25 = 145\\), and \\(180 - 145 = 35\\).",
        ],
        answer: "400",
      },
      practiceSet: [
        {
          prompt: "The pass mark is 35% of 600. A student scored 180. By how many marks did he fail?",
          answer: "30",
          method: "35% of 600 is 210.",
        },
        { prompt: "A student scored 270 and was 30 marks short of 50% of the maximum marks. What were the maximum marks?", answer: "600" },
        { prompt: "In an exam out of 750 marks, a student scored 615. What percentage is that?", answer: "82%" },
        {
          prompt: "A student scored 20% and failed by 30 marks; another scored 32% and passed by 42 marks. Find the maximum marks.",
          answer: "600",
          method: "12% of the maximum is \\(30 + 42 = 72\\).",
        },
      ],
      pyqExampleId: "30587bf5-413d-4b7d-bbc3-50ec8f7edece",
      traps: [
        {
          title: "Subtracting the shortfall",
          body:
            "A student 50 marks short of the pass mark scored LESS than it, so the pass mark is his score plus 50. Subtracting gives a maximum that is too small.",
        },
        {
          title: "Dividing the friend's score by the pass mark",
          body:
            "The friend's percentage is his score out of the MAXIMUM marks. Dividing it by the pass mark gives a number far above any printed option.",
        },
      ],
    },
  ],
};
