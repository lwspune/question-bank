import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_AVERAGES_NOTE: SubtopicNote = {
  subtopicName: "Averages and Ages",
  title: "Averages and Ages",
  oneLineDefinition:
    "Work an average through its total, find the value that moved an average up or down, and set up age problems on a then-and-now line.",
  whyItMatters:
    "Twenty-six questions in the bank: eight work an average through its total, five add one value that shifts the average, and thirteen are age problems.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatav-mean",
      name: "Average through the total",
      intuition:
        "An average (सरासरी) hides a total: average × count. Almost every average question is solved by turning the averages back into totals, adding or subtracting them, and dividing again.",
      definition:
        "1. **Total = average × count.** Work with totals, never by adding averages.\n" +
        "2. **Groups inside a whole:** total of the whole = sum of the totals of its groups.\n" +
        "3. **Corrected mean:** new mean = old mean + (correct values − wrong values) ÷ count.\n" +
        "- **Evenly spaced numbers** (consecutive, consecutive odd, an arithmetic list): the average is the middle term, or (first + last) ÷ 2.\n" +
        "- **Weighted average:** two groups of sizes m and n with averages a and b have a combined average (ma + nb) ÷ (m + n). Its distance from each average is in the ratio n : m.",
      authoredExample: {
        prompt: "The average of 20 numbers is 45. Two of them were copied as 37 and 52 instead of 73 and 25. Find the correct average.",
        steps: [
          "Correct values minus wrong ones: (73 + 25) − (37 + 52) = 98 − 89 = 9.",
          "The total rises by 9, so the average rises by 9 ÷ 20 = 0.45.",
          "Correct average = 45.45.",
        ],
        answer: "45.45",
      },
      selfCheckExample: {
        prompt: "In a class of 40, the average mark is 60. The 15 girls average 68. What do the boys average?",
        steps: ["Class total = 40 × 60 = 2,400. Girls' total = 15 × 68 = 1,020.", "Boys' total = 1,380 over 25 boys.", "1,380 ÷ 25 = 55.2."],
        answer: "55.2",
      },
      practiceSet: [
        { prompt: "Find the average of all the whole numbers from 20 to 80.", answer: "50", method: "(20 + 80) ÷ 2." },
        { prompt: "Seven consecutive even numbers average 40. What is the largest?", answer: "46", method: "The middle one is 40; three steps of 2 above it." },
        { prompt: "12 apples average ₹ 15. Nine of them average ₹ 12. What do the other three average?", answer: "₹ 24", method: "180 − 108 = 72 over 3." },
      ],
      pyqExampleId: "d4f277c8-6973-4be1-a0bc-548673b27a7c",
      traps: [
        {
          title: "Averaging the averages",
          body: "Two groups of different sizes do not combine to the plain middle of their averages. Weight each by its count.",
        },
        {
          title: "Correcting the total but not dividing",
          body: "A correction changes the total. The average moves by the change divided by the count, not by the whole change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatav-change",
      name: "One more value moves the average",
      intuition:
        "When a new value joins and the average rises by d, the new value has paid the old average to every member and a little more: d to each of them, including itself.",
      definition:
        "1. With n values averaging a, a new value x makes the average a + d.\n" +
        "2. **x = a + d × (n + 1).** It brings the old average, plus d for each of the n + 1 values now present.\n" +
        "3. If the average falls by d instead, x = a − d × (n + 1).\n" +
        "- Write the equation n × a + x = (n + 1)(a ± d) when you are unsure, and solve for the unknown.\n" +
        "- **One value removed:** the same idea backwards; the removed value is the new average ± d × n.",
      authoredExample: {
        prompt: "A team of 8 players has an average weight of 60 kg. A new player joins and the average rises to 61 kg. How heavy is the new player?",
        steps: [
          "The new player brings the old average, 60 kg.",
          "Plus 1 kg for each of the 9 players now in the team.",
          "60 + 9 = 69 kg.",
        ],
        answer: "69 kg",
      },
      selfCheckExample: {
        prompt: "A bowler's average over 10 matches is unknown. He takes 2 wickets in his 11th match, and his average falls by 0.5. What is his average after 11 matches?",
        steps: ["10a + 2 = 11(a − 0.5) = 11a − 5.5.", "a = 7.5, so the new average is 7.5 − 0.5 = 7."],
        answer: "7",
      },
      practiceSet: [
        { prompt: "The average age of 9 friends is 20. When their teacher joins, the average becomes 22. How old is the teacher?", answer: "40", method: "20 + 2 × 10." },
        { prompt: "A batsman scores 120 in his 21st innings and raises his average by 5. What is his new average?", answer: "20", method: "20a + 120 = 21(a + 5) gives a = 15." },
      ],
      pyqExampleId: "8545c919-0bb5-4530-8928-ac0ac789d68d",
      traps: [
        {
          title: "Old average or new average",
          body: "Questions ask for the average before or after the new value. Both are among the options, so read which one is wanted.",
        },
        {
          title: "Multiplying by n instead of n + 1",
          body: "The rise is shared by every value after the new one joins, including the newcomer. Use n + 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatav-ages",
      name: "Ages then and now",
      intuition:
        "Every person ages by the same number of years, so the gap between two ages never changes. Put the present ages as unknowns and move everyone together along the years.",
      definition:
        "1. Let the present ages (वय) be unknowns: often x and a multiple of x, or ratio parts like 3k and 5k.\n" +
        "2. 'n years ago' subtracts n from each age; 'after n years' adds n to each.\n" +
        "3. Write one equation per fact and solve.\n" +
        "- **Ratio then and now:** (3k + 7) ÷ (5k + 7) = given new ratio. Cross-multiply.\n" +
        "- **Averages of ages:** the total of three ages grows by 3 each year, so their average grows by exactly 1 a year.\n" +
        "- **Check:** put your answer back into every sentence before choosing.",
      authoredExample: {
        prompt: "The ages of Anil and Sunil are in the ratio 4 : 7. Nine years from now they will be in the ratio 7 : 10. How old is Sunil now?",
        steps: [
          "Present ages 4k and 7k.",
          "(4k + 9) ÷ (7k + 9) = 7 ÷ 10, so 40k + 90 = 49k + 63.",
          "9k = 27, k = 3, so Sunil is 7 × 3 = 21.",
        ],
        answer: "21 years",
      },
      selfCheckExample: {
        prompt: "A mother is now 4 times her daughter's age. In 6 years she will be 2.5 times the daughter's age. How old is the mother now?",
        steps: ["Daughter x, mother 4x.", "4x + 6 = 2.5(x + 6) = 2.5x + 15, so 1.5x = 9 and x = 6.", "Mother = 24."],
        answer: "24 years",
      },
      practiceSet: [
        { prompt: "The average age of four friends was 20 three years ago. What is their average age 2 years from now?", answer: "25", method: "The average grows 1 a year: 20 + 3 + 2." },
        { prompt: "A father is 30 years older than his son. In 5 years he will be three times as old as the son. How old is the son now?", answer: "10", method: "x + 35 = 3(x + 5)." },
      ],
      pyqExampleId: "fcf631b5-7962-4d4a-af54-75e60055d929",
      traps: [
        {
          title: "Adding years to only one person",
          body: "'After 7 years' adds 7 to every age in the sentence. Moving only one of them breaks the equation.",
        },
        {
          title: "Answering with the wrong person",
          body: "Age problems ask about one person, sometimes at another time. Check whose age, and when, before picking an option.",
        },
      ],
    },
  ],
};
