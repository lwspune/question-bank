import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_AV_WEIGHTED_NOTE: SubtopicNote = {
  subtopicName: "Weighted and Combined Averages",
  title: "Weighted and Combined Averages",
  oneLineDefinition:
    "When groups of different sizes are put together, the overall average is the sum of the group totals over the total count, and it always lies between the group averages, nearer the bigger group.",
  whyItMatters:
    "Fourteen questions in the bank, thirteen EASY and one MODERATE: six combine two or three groups of known size, five give the weights as percentages or a ratio, and three run backwards from the overall average to a group's size. The MODERATE one is of that last kind, and it falls quickly to the rule that the differences from the overall average cancel.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruavwe-combined",
      name: "Combined average of groups",
      intuition:
        "Thirty students averaging 58 and twenty averaging 73 do not average 65.5, because the bigger group pulls harder. Put each group back as a total, add the totals, and share over everyone.",
      definition:
        "- **Full method:** overall average \\(= \\frac{n_1 a_1 + n_2 a_2 + n_3 a_3}{n_1 + n_2 + n_3}\\), where \\(n\\) is a group's size and \\(a\\) its average.\n" +
        "- **Equal group sizes only:** the overall average is the plain average of the group averages.\n" +
        "- **Fast route (differences):** take one group's average as a base. The overall average is the base plus the sum of each group's size times its distance from the base, divided by the total count. For 30 at 58 and 20 at 73, the base 58 gives \\(58 + \\frac{20 \\times 15}{50} = 64\\).\n" +
        "- **Option check:** the answer lies strictly between the lowest and highest group averages, and nearer the bigger group. An option outside that range is wrong at sight.",
      formula: {
        label: "Combined average",
        latex: "\\bar{x} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2 + n_3 \\bar{x}_3}{n_1 + n_2 + n_3}",
      },
      authoredExample: {
        prompt:
          "Section P has 30 students with an average of 58 marks, and section Q has 20 students with an average of 73 marks. Find the average of all 50 students.",
        steps: [
          "Totals: \\(30 \\times 58 = 1740\\) and \\(20 \\times 73 = 1460\\), together 3200.",
          "Average \\(= 3200 \\div 50 = 64\\).",
          "Check: 64 lies between 58 and 73, nearer 58, the bigger section.",
        ],
        answer: "64",
      },
      selfCheckExample: {
        prompt:
          "Three batches of 25, 35 and 40 workers earn on average ₹600, ₹640 and ₹700 a day. Find the average daily wage of all 100 workers.",
        steps: [
          "Totals: \\(25 \\times 600 = 15000\\), \\(35 \\times 640 = 22400\\) and \\(40 \\times 700 = 28000\\), together 65400.",
          "Average \\(= 65400 \\div 100 = 654\\), that is ₹654.",
        ],
        answer: "₹654",
      },
      practiceSet: [
        {
          prompt: "A shop sells 18 shirts at an average price of ₹450 and 12 shirts at an average price of ₹600. What is the average price of all 30 shirts?",
          answer: "₹510",
        },
        { prompt: "The average of 6 numbers is 20 and the average of another 4 numbers is 35. What is the average of all 10 numbers?", answer: "26" },
        { prompt: "Two groups of 15 people each have average ages of 44 and 52 years. What is the average age of all 30 people?", answer: "48 years" },
        {
          prompt: "A runner covers 12 km a day on average for 4 days and 9 km a day on average for the next 6 days. What is the average over the 10 days?",
          answer: "10.2 km",
        },
      ],
      pyqExampleId: "dfa9f918-f210-4ed2-ac8b-e75ecf9b284b",
      traps: [
        {
          title: "Averaging the averages of unequal groups",
          body:
            "Groups of 18 at ₹450 and 12 at ₹600 average ₹510, not ₹525. The plain average of the two averages is right only when the groups are the same size.",
        },
        {
          title: "An answer outside the range",
          body:
            "The combined average of groups averaging 40 and 55 must lie between 40 and 55. An option of 58, or of 38, can be struck out before any working.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruavwe-shares",
      name: "Weights as percentages or a ratio",
      intuition:
        "Sometimes the sizes are not given, only the shares: 35% women, or weights 1, 3 and 4. The shares are the weights. Multiply each average by its weight, add, and divide by the total weight.",
      definition:
        "- **Percentages:** average \\(= \\frac{p_1}{100} a_1 + \\frac{p_2}{100} a_2 + \\dots\\). The shares must add to 100%, so find the share of the last group first if it is called the rest.\n" +
        "- **A ratio or plain weights:** weighted average \\(= \\frac{w_1 a_1 + w_2 a_2 + w_3 a_3}{w_1 + w_2 + w_3}\\).\n" +
        "- **A missing score:** weighted average \\(\\times\\) total weight is the weighted sum. Subtract the known products and divide by the missing score's weight.\n" +
        "- **Fast route for two groups:** average \\(=\\) lower average \\(+\\) share of the higher group \\(\\times\\) the gap between the two averages.",
      formula: {
        label: "Weighted average",
        latex: "\\bar{x} = \\frac{w_1 x_1 + w_2 x_2 + w_3 x_3}{w_1 + w_2 + w_3}",
      },
      authoredExample: {
        prompt:
          "In a town, 35% of the workers are women and the rest are men. The average daily wage of the women is ₹480 and that of the men is ₹560. Find the average daily wage of all the workers.",
        steps: [
          "The men are \\(100\\% - 35\\% = 65\\%\\).",
          "Average \\(= 0.35 \\times 480 + 0.65 \\times 560 = 168 + 364 = 532\\).",
          "Fast route: \\(480 + 0.65 \\times 80 = 480 + 52 = 532\\).",
        ],
        answer: "₹532",
      },
      selfCheckExample: {
        prompt: "A student scores 64, 72 and 85 in three tests with weights 1, 3 and 4. Find the weighted average.",
        steps: [
          "Weighted sum \\(= 64 \\times 1 + 72 \\times 3 + 85 \\times 4 = 64 + 216 + 340 = 620\\).",
          "Total weight \\(= 8\\), so the weighted average \\(= 620 \\div 8 = 77.5\\).",
        ],
        answer: "77.5",
      },
      practiceSet: [
        {
          prompt: "In a test, Part A has weight 2 and Part B has weight 3. A student scores 70 in Part A and 80 in Part B. What is the weighted score?",
          answer: "76",
        },
        {
          prompt:
            "A club is 30% juniors, 50% seniors and the rest veterans. Their average ages are 16, 32 and 60 years. What is the average age of the club?",
          answer: "32.8 years",
        },
        {
          prompt:
            "Subjects X, Y and Z have weights in the ratio 2 : 3 : 5. A student's weighted average is 74, with 65 in X and 70 in Y. Find the marks in Z.",
          answer: "80",
        },
        {
          prompt: "In a group, 75% are adults with an average weight of 62 kg and the rest are children with an average weight of 30 kg. What is the average weight of the group?",
          answer: "54 kg",
        },
      ],
      pyqExampleId: "545acfdc-d66b-4506-b086-5869879edee7",
      traps: [
        {
          title: "Forgetting the group called the rest",
          body:
            "If 30% are juniors and 45% are seniors, the rest are 25% and their average must be counted too. Leaving them out gives a weighted sum of only 75% of the group.",
        },
        {
          title: "Dividing a percentage sum again",
          body:
            "When the shares add to 100%, the sum of share times average is already the average. Dividing it by the number of groups gives an answer below every group's average.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruavwe-alligation",
      name: "Group sizes from the averages",
      intuition:
        "If the overall average is known, the group sizes are fixed. Each group's distance from the overall average, times its size, must cancel the others, so the group nearer the overall average is the bigger one.",
      definition:
        "- **Alligation for two groups:** size of the lower group : size of the higher group \\(=\\) (higher average \\(-\\) overall) : (overall \\(-\\) lower average). Each group takes the other group's distance.\n" +
        "- **Then split the total:** a ratio of \\(2 : 3\\) on 60 people gives 24 and 36.\n" +
        "- **Three groups with one size unknown:** write each group's size times its distance from the overall average, with a sign. These must add to zero; solve for the unknown size.\n" +
        "- **Check:** put the sizes back and confirm the overall average, or at least that it sits nearer the bigger group.",
      formula: {
        label: "Alligation",
        latex: "\\frac{n_1}{n_2} = \\frac{\\bar{x}_2 - \\bar{x}}{\\bar{x} - \\bar{x}_1}",
      },
      authoredExample: {
        prompt:
          "A team of 60 workers has skilled and unskilled workers. Skilled workers earn ₹900 a day on average and unskilled workers ₹600. The average for the whole team is ₹720. How many workers are skilled?",
        steps: [
          "Skilled : unskilled \\(= (720 - 600) : (900 - 720) = 120 : 180 = 2 : 3\\).",
          "Skilled \\(= \\frac{2}{5} \\times 60 = 24\\).",
          "Check: \\(24 \\times 900 + 36 \\times 600 = 21600 + 21600 = 43200\\), and \\(43200 \\div 60 = 720\\).",
        ],
        answer: "24",
      },
      selfCheckExample: {
        prompt:
          "Group A has 30 people with an average age of 28 years and Group B has 10 people with an average age of 36 years. Group C, with an average age of 33 years, joins them, and the average age of all three groups becomes 31 years. How many people are in Group C?",
        steps: [
          "Distances from 31, times size: A gives \\(30 \\times (-3) = -90\\), B gives \\(10 \\times 5 = 50\\), C gives \\(2n\\).",
          "\\(-90 + 50 + 2n = 0\\), so \\(n = 20\\).",
          "Check: \\(840 + 360 + 660 = 1860\\), and \\(1860 \\div 60 = 31\\).",
        ],
        answer: "20",
      },
      practiceSet: [
        {
          prompt: "In a class the boys average 72 marks and the girls 60 marks. The class average is 67. What is the ratio of boys to girls?",
          answer: "7 : 5",
        },
        {
          prompt:
            "A box of 40 tea packets holds packets priced ₹150 and ₹250. The average price of a packet is ₹180. How many ₹250 packets are there?",
          answer: "12",
        },
        {
          prompt: "The men in a group average 70 kg and the women 55 kg. The group's average is 64 kg. What is the ratio of women to men?",
          answer: "2 : 3",
        },
        {
          prompt:
            "A group of 20 people has an average score of 50. How many people with an average score of 65 must join so that the overall average becomes 55?",
          answer: "10",
        },
      ],
      pyqExampleId: "7db582de-fd47-4f77-88d2-9a40243174aa",
      traps: [
        {
          title: "Giving each group its own distance",
          body:
            "With averages 600 and 900 and an overall average of 720, the cheaper group is the bigger one, because 720 is nearer 600. Its share is the other group's distance, 180, against 120.",
        },
        {
          title: "Stopping at the ratio",
          body:
            "A ratio of \\(2 : 3\\) is not the answer when the question asks how many. Split the total: of 60 people, 24 and 36.",
        },
      ],
    },
  ],
};
