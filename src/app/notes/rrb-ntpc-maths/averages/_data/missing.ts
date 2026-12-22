import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_AV_MISSING_NOTE: SubtopicNote = {
  subtopicName: "Missing Values and Corrections",
  title: "Missing Values and Corrections",
  oneLineDefinition:
    "When one value is unknown, turn every average into a total, and the unknown is the difference between two totals.",
  whyItMatters:
    "Nine questions in the bank, all EASY: a value left out, the member shared by two overlapping parts, the run rate still needed, ages read in different years, a person joining a group and two numbers copied wrongly. They look different but every one is a subtraction of totals, so learn that one move and the page is done.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbavmi-missing",
      name: "A missing value from two totals",
      intuition:
        "A total is a container. If you know how much the full container holds and how much the known values take up, what is left over must be the missing value. Averages only hide the totals; multiply them out and the gap shows itself.",
      definition:
        "- **One value left out:** missing value \\(=\\) total of all \\(-\\) total of the rest.\n" +
        "- **Two parts that share a member** (first 6 and last 6 of 11 results): the two part totals count the shared member twice, so shared member \\(=\\) part total \\(+\\) part total \\(-\\) total of all.\n" +
        "- **A target still to reach** (runs in a match, marks for a grade): needed rate \\(=\\) (target \\(-\\) amount so far) \\(\\div\\) what is left (overs, papers).\n" +
        "- **Speed move for one value removed:** if \\(n\\) values average \\(A\\) and the other \\(n - 1\\) average \\(B\\), the removed value is \\(B + n(A - B)\\). It holds only when exactly one value leaves.",
      formula: {
        label: "Missing value and shared member",
        latex:
          "\\text{Missing} = nA - (n-1)B = B + n(A - B) \\qquad \\text{Shared} = T_1 + T_2 - T",
      },
      authoredExample: {
        prompt:
          "The average of 7 numbers is 30. The average of the first 4 is 27 and the average of the last 4 is 35. Find the 4th number.",
        steps: [
          "Total of all 7 \\(= 7 \\times 30 = 210\\).",
          "First 4 \\(= 4 \\times 27 = 108\\); last 4 \\(= 4 \\times 35 = 140\\).",
          "The 4th number sits in both parts, so it is counted twice: \\(108 + 140 - 210 = 38\\).",
        ],
        answer: "38",
      },
      selfCheckExample: {
        prompt:
          "The average of 6 numbers is 40. When one number is removed, the average of the rest is 38. Which number was removed?",
        steps: [
          "Totals: \\(6 \\times 40 = 240\\) and \\(5 \\times 38 = 190\\), so the removed number is \\(240 - 190 = 50\\).",
          "Speed move: \\(38 + 6 \\times (40 - 38) = 38 + 12 = 50\\).",
        ],
        answer: "50",
      },
      practiceSet: [
        { prompt: "The average of four numbers is 15. Three of them are 12, 14 and 20. Find the fourth.", answer: "\\(60 - 46 = 14\\)" },
        {
          prompt:
            "A team needs 250 runs in 50 overs. It scores 140 runs in the first 30 overs. What run rate does it need in the remaining overs?",
          answer: "\\(110 \\div 20 = 5.5\\) runs per over",
        },
        {
          prompt: "The mean of 9 observations is 12, and the sum of eight of them is 95. Find the ninth observation.",
          answer: "\\(108 - 95 = 13\\)",
        },
        {
          prompt:
            "The average of 11 numbers is 20. The average of the first 6 is 18 and that of the last 6 is 23. Find the 6th number.",
          answer: "\\(108 + 138 - 220 = 26\\)",
        },
      ],
      pyqExampleId: "b0a305d0-8205-42fb-898b-19262a5d4b1d",
      traps: [
        {
          title: "Adding two overlapping parts and stopping",
          body:
            "The first 6 and the last 6 of 11 results overlap in the 6th. Their totals add to more than the whole, and the excess is exactly the shared result, so subtract the total of all 11.",
        },
        {
          title: "Averaging the earlier run rates",
          body:
            "The rate still needed comes from runs left divided by overs left. Averaging the earlier rates of each spell tells you nothing about what remains.",
        },
        {
          title: "Giving the new average as the removed value",
          body:
            "When one value leaves and the average falls to 18, the removed value is not 18. It is the difference of the two totals.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbavmi-ages",
      name: "Average ages across the years",
      intuition:
        "Everyone in a group grows older at the same speed. After 4 years each person has 4 more years, so a group of 3 has 12 more years between them. Before you add or subtract two totals, bring both to the same year.",
      definition:
        "- A group of \\(n\\) people: after \\(t\\) years its total age rises by \\(n \\times t\\); \\(t\\) years ago it was \\(n \\times t\\) less.\n" +
        "- The **average** age of a fixed group rises by just \\(t\\) in \\(t\\) years.\n" +
        "- Method: turn each average into a total, move every total to the same year (usually today), subtract to find one person, and only then move that person to the year the question asks about.\n" +
        "- Read the last line twice: \"after 16 years\" and \"three years ago\" are different answers from \"today\", and today's age is usually a printed option.",
      formula: {
        label: "Total age t years later",
        latex: "\\text{Total after } t \\text{ years} = \\text{Total now} + n \\times t",
      },
      authoredExample: {
        prompt:
          "Five years ago the average age of P and Q was 20 years. Today the average age of P, Q and R is 27 years. How old is R today?",
        steps: [
          "Five years ago P and Q together were \\(2 \\times 20 = 40\\) years; today they are \\(40 + 2 \\times 5 = 50\\).",
          "Today P, Q and R together are \\(3 \\times 27 = 81\\) years.",
          "R \\(= 81 - 50 = 31\\) years.",
        ],
        answer: "31 years",
      },
      selfCheckExample: {
        prompt: "The average age of a family of 4 is 30 years today. What was the average age of the same 4 people 6 years ago?",
        steps: ["Each person was 6 years younger, so the average was \\(30 - 6 = 24\\) years."],
        answer: "24 years",
      },
      practiceSet: [
        {
          prompt: "The average age of 3 brothers is 18 years. What will the sum of their ages be after 4 years?",
          answer: "\\(54 + 12 = 66\\) years",
        },
        {
          prompt: "Two years ago the average age of X and Y was 15 years. What is the sum of their ages today?",
          answer: "\\(30 + 4 = 34\\) years",
        },
        {
          prompt:
            "The average age of A, B and C today is 25 years, and A and B together are 46 years old. How old will C be in 10 years?",
          answer: "C is \\(75 - 46 = 29\\) today, so 39 years",
        },
        {
          prompt: "The average age of 6 friends is 20 years today. What will their average age be 5 years from now?",
          answer: "25 years",
        },
      ],
      pyqExampleId: "2a19ceda-69df-4bb6-a9e3-8f6e2856970c",
      traps: [
        {
          title: "Moving a total by t instead of n times t",
          body:
            "If two people's total age was 40 five years ago, it is 50 today, not 45. Each of the two gained 5 years.",
        },
        {
          title: "Stopping at today's age",
          body:
            "When the question asks for an age after some years or some years ago, today's age is a wrong option waiting for you. Move it to the year asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbavmi-change",
      name: "A member joins or a value was entered wrongly",
      intuition:
        "A newcomer who lifts the average by 1 must bring their own share of the new average and also 1 extra for every old member. A wrong entry is simpler: the count stays the same, so only the total needs fixing.",
      definition:
        "- **A member joins:** newcomer \\(=\\) new total \\(-\\) old total. Speed move: newcomer \\(=\\) new average \\(+ n \\times\\) rise, where \\(n\\) is the old count. (If the average falls, use \\(-\\).)\n" +
        "- **Wrong entries:** correct total \\(=\\) wrong total \\(+\\) (right values \\(-\\) values used).\n" +
        "- The count does not change, so the mean moves by (right \\(-\\) used) \\(\\div n\\). Add that to the wrong mean and you are done.\n" +
        "- If the right values are larger, the mean goes up; if smaller, it goes down. Check the direction before choosing.",
      formula: {
        label: "Newcomer and corrected mean",
        latex:
          "\\text{Newcomer} = \\text{new average} + n \\times \\text{rise} \\qquad \\text{Correct mean} = \\text{wrong mean} + \\frac{\\text{right} - \\text{used}}{n}",
      },
      authoredExample: {
        prompt:
          "The mean of 50 numbers was found to be 36. Later it was found that the number 47 had been copied as 22. What is the correct mean?",
        steps: [
          "Wrong total \\(= 50 \\times 36 = 1800\\). The correction is \\(47 - 22 = 25\\), so the right total is 1825.",
          "Correct mean \\(= 1825 \\div 50 = 36.5\\).",
          "Quick way: the mean moves by \\(25 \\div 50 = 0.5\\), up because the right number is larger.",
        ],
        answer: "36.5",
      },
      selfCheckExample: {
        prompt:
          "The average age of 15 players is 24 years. When the coach joins them, the average rises by 1 year. How old is the coach?",
        steps: [
          "Totals: \\(16 \\times 25 = 400\\) and \\(15 \\times 24 = 360\\), so the coach is \\(400 - 360 = 40\\).",
          "Speed move: \\(25 + 15 \\times 1 = 40\\).",
        ],
        answer: "40 years",
      },
      practiceSet: [
        {
          prompt: "The mean of 40 numbers is 25. One number was read as 18 instead of 58. What is the correct mean?",
          answer: "\\(25 + \\frac{40}{40} = 26\\)",
        },
        {
          prompt:
            "The average weight of 8 people is 60 kg. A ninth person joins and the average becomes 61 kg. Find the ninth person's weight.",
          answer: "\\(61 + 8 \\times 1 = 69\\) kg",
        },
        {
          prompt:
            "The mean of 20 numbers is 30. Two numbers were taken as 15 and 25 instead of 35 and 45. Find the correct mean.",
          answer: "\\(30 + \\frac{40}{20} = 32\\)",
        },
        {
          prompt:
            "The average of 12 numbers is 18. A thirteenth number is added and the average stays 18. What is the thirteenth number?",
          answer: "18",
        },
      ],
      pyqExampleId: "b2fba8f0-6750-4079-beca-b5d7036fdb2e",
      traps: [
        {
          title: "Dividing a correction by the wrong count",
          body:
            "Fixing a wrong entry does not add or remove a value, so the correction is shared over the original count. Only a joining member changes the count.",
        },
        {
          title: "Forgetting the lift for the old members",
          body:
            "A newcomer who raises the average of 10 people by 1 brings the new average plus 10, not the old average plus 1.",
        },
      ],
    },
  ],
};
