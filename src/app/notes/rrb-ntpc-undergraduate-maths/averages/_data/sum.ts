import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_AV_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum and Mean",
  title: "Sum and Mean",
  oneLineDefinition:
    "An average is the total shared out equally among the members, so the total is the average times the count, and almost every question here starts by finding that total.",
  whyItMatters:
    "Fifteen questions in the bank, all of them EASY. Twelve give an average and ask for the total, a missing value or the average of a short list; three are numbers in equal steps, where the middle term is the average. Each takes well under a minute once the average is turned into a total, and the next two pages are built on that one move.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruavsu-total",
      name: "Average, total and count",
      intuition:
        "If six numbers have an average of 28, they behave as if each one were 28, so together they add to 168. Turn the average into a total first; after that a missing number is just the total minus the numbers you already know.",
      definition:
        "- **Full method:** average \\(=\\) total \\(\\div\\) count, so total \\(=\\) average \\(\\times\\) count.\n" +
        "- **A missing value:** find the total from the average, add the values you know, and subtract.\n" +
        "- **Part of the group with its own average:** turn that part into a total too. Seven values averaging 48 add 336 to the known total, not 48.\n" +
        "- **List the members first** when the question names them by a rule (the primes between two numbers, the scores in a contest), then add and divide by how many there are.\n" +
        "- **Fast route (differences):** write how far each known value sits above or below the average. The differences of all the values must add to zero, so the missing value is the average minus the sum of the known differences. For an average of 20 with 14, 18, 26 and one unknown, the differences are \\(-6, -2, +6\\), adding to \\(-2\\), so the unknown is \\(20 + 2 = 22\\).\n" +
        "- **Decimals:** the options often differ by exactly 1 in the units place, so add decimal values with care and check the last digit.",
      formula: {
        label: "Average, total and count",
        latex: "\\text{average} = \\frac{\\text{total}}{\\text{count}} \\qquad \\text{total} = \\text{average} \\times \\text{count}",
      },
      authoredExample: {
        prompt: "The average of six numbers is 28. Five of them are 21, 25, 30, 34 and 19. Find the sixth number.",
        steps: [
          "Total of the six numbers \\(= 6 \\times 28 = 168\\).",
          "The five known numbers add to \\(21 + 25 + 30 + 34 + 19 = 129\\).",
          "Sixth number \\(= 168 - 129 = 39\\).",
          "Check by differences from 28: \\(-7, -3, +2, +6, -9\\) add to \\(-11\\), so the sixth is \\(28 + 11 = 39\\).",
        ],
        answer: "39",
      },
      selfCheckExample: {
        prompt:
          "The average of 12 observations is 50. Four of them are 41, 47, 55 and 62, and seven others have an average of 48. Find the remaining observation.",
        steps: [
          "Total of all 12 \\(= 12 \\times 50 = 600\\).",
          "Known: \\(41 + 47 + 55 + 62 = 205\\) and \\(7 \\times 48 = 336\\), together 541.",
          "Remaining observation \\(= 600 - 541 = 59\\).",
        ],
        answer: "59",
      },
      practiceSet: [
        { prompt: "The average of 9 numbers is 16. What is their total?", answer: "144" },
        { prompt: "The average of 4.2, 7.9, 12.6 and b is 9. Find b.", answer: "11.3" },
        {
          prompt:
            "15 chairs, 4 tables and 10 stools cost ₹9,800 in all. A chair costs ₹300 on average and a stool ₹200. What is the average cost of a table?",
          answer: "₹825",
        },
        { prompt: "What is the average of the prime numbers between 30 and 50?", answer: "39.8" },
        {
          prompt: "The average of 20 numbers is 36.5. The average of the first 19 of them is 35. Find the 20th number.",
          answer: "65",
        },
      ],
      pyqExampleId: "a84ed9dc-7674-4338-82c7-cc8e826d5761",
      traps: [
        {
          title: "Counting a part's average as one value",
          body:
            "When seven of the observations have an average of 48, they add \\(7 \\times 48 = 336\\) to the known total. Adding only 48 leaves the missing value far too large.",
        },
        {
          title: "Working from the average instead of the total",
          body:
            "If five numbers average 24 and four of them are known, the fifth is \\(5 \\times 24 = 120\\) minus the four. Subtracting the known numbers from 24, or from their own average, gives a wrong option.",
        },
        {
          title: "A slip in adding decimals",
          body:
            "\\(4.6 + 8.7 + 11 = 24.3\\), not 23.3. When the options differ by 1 in the units place, one lost carry lands on a printed wrong answer, so add the decimal values twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruavsu-steps",
      name: "Numbers in equal steps",
      intuition:
        "Consecutive numbers, consecutive even or odd numbers, and any list that rises by the same step are balanced about their middle. Every number above the middle has a partner the same distance below it, so the average is the middle term, and also the mean of the first and last terms.",
      definition:
        "- **Odd count:** the average is the middle number. With 9 numbers it is the 5th.\n" +
        "- **Even count:** the average is the mean of the two middle numbers, so it is not one of the numbers. Four consecutive integers averaging 12.5 are 11, 12, 13 and 14.\n" +
        "- **Any list in equal steps:** average \\(= \\frac{\\text{first} + \\text{last}}{2}\\). The number of terms is \\(\\frac{\\text{last} - \\text{first}}{\\text{step}} + 1\\).\n" +
        "- **From the average back to the numbers:** with an odd count \\(n\\) and step \\(d\\), the smallest is the average minus \\(\\frac{n - 1}{2} \\times d\\) and the largest is the average plus the same amount.\n" +
        "- **Smallest plus largest** is always twice the average.\n" +
        "- **Speed:** never add the whole list. Consecutive even or odd numbers go up in steps of 2, not 1.",
      formula: {
        label: "Average of numbers in equal steps",
        latex:
          "\\text{average} = \\frac{\\text{first} + \\text{last}}{2} \\qquad \\text{terms} = \\frac{\\text{last} - \\text{first}}{\\text{step}} + 1",
      },
      authoredExample: {
        prompt: "The average of 9 consecutive odd numbers is 41. Find the largest of them.",
        steps: [
          "With 9 numbers the 5th is the middle one, so it is 41.",
          "The largest is four steps of 2 above it: \\(41 + 4 \\times 2 = 49\\).",
          "Check: the numbers run from 33 to 49, and \\(\\frac{33 + 49}{2} = 41\\).",
        ],
        answer: "49",
      },
      selfCheckExample: {
        prompt: "Find the average of 6, 11, 16, ..., 81.",
        steps: [
          "The list rises in steps of 5, so the average is \\(\\frac{6 + 81}{2} = 43.5\\).",
          "Check: there are \\(\\frac{81 - 6}{5} + 1 = 16\\) terms, adding to \\(16 \\times 43.5 = 696\\).",
        ],
        answer: "43.5",
      },
      practiceSet: [
        { prompt: "The average of 5 consecutive even numbers is 26. What is the smallest of them?", answer: "22" },
        { prompt: "The average of 6 consecutive integers is 17.5. What is the largest of them?", answer: "20" },
        { prompt: "What is the average of 4, 9, 14, ..., 59?", answer: "31.5" },
        {
          prompt: "The average of 11 consecutive multiples of 3 is 45. Find the sum of the smallest and largest of them.",
          answer: "90",
        },
        { prompt: "How many terms are there in the list 7, 11, 15, ..., 87?", answer: "21" },
      ],
      pyqExampleId: "7524d3e6-c950-49d8-b9f1-8b5cfa6572ab",
      traps: [
        {
          title: "Using a step of 1 for even or odd numbers",
          body:
            "Seven consecutive even numbers with an average of 40 run from 34 to 46. Counting three steps of 1 down from 40 gives 37, which is not even and not the answer.",
        },
        {
          title: "Expecting the average to be one of the numbers",
          body:
            "With an even count the average falls between the two middle numbers. Eight consecutive integers averaging 30.5 are 27 to 34; none of them is 30.5.",
        },
        {
          title: "Leaving out the first term in a count",
          body:
            "The list 5, 10, ..., 50 has \\(\\frac{50 - 5}{5} + 1 = 10\\) terms, not 9. The \\(+1\\) counts the first term, which no step reaches.",
        },
      ],
    },
  ],
};
