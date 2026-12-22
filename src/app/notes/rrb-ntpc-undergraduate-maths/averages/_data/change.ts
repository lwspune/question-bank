import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_AV_CHANGE_NOTE: SubtopicNote = {
  subtopicName: "Changes in the Average",
  title: "Changes in the Average",
  oneLineDefinition:
    "When values are moved, added, removed or corrected, the average moves by the change in the total divided by the count, so these questions are solved from the change alone.",
  whyItMatters:
    "Thirteen questions in the bank, all EASY: three move every value by the same amount, six add or remove a member, and four change one value or correct a wrong entry. Each can be done with two totals, but the short rules on this page give the answer in one line, which matters when each question has about 54 seconds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruavch-shift",
      name: "Every value moved by the same amount",
      intuition:
        "If every one of 10 numbers goes up by 5, the total goes up by 50 and is still shared among 10, so the average goes up by exactly 5. The count drops out. Multiplying every value works the same way: the average is multiplied too.",
      definition:
        "- **Add or subtract \\(k\\) from every value:** the average goes up or down by \\(k\\). The total moves by \\(k\\) times the count.\n" +
        "- **Multiply or divide every value by \\(m\\):** the average is multiplied or divided by \\(m\\).\n" +
        "- **Two steps:** apply them to the average in the order the question gives. Add 5 and then double turns an average \\(a\\) into \\((a + 5) \\times 2\\).\n" +
        "- **Speed:** no total is needed. The wrong options are usually the count itself, the old average, and the change taken twice.",
      formula: {
        label: "Average after changing every value",
        latex: "\\text{new average} = m \\times \\text{old average} + k",
      },
      authoredExample: {
        prompt: "The average of 10 numbers is 36. Each number is increased by 5 and then doubled. What is the new average?",
        steps: [
          "Adding 5 to every number raises the average to \\(36 + 5 = 41\\).",
          "Doubling every number doubles the average: \\(41 \\times 2 = 82\\).",
        ],
        answer: "82",
      },
      selfCheckExample: {
        prompt: "The average of 12 numbers is 63. Each number is reduced by 9. What is the new average?",
        steps: ["Every number falls by 9, so the average falls by 9: \\(63 - 9 = 54\\)."],
        answer: "54",
      },
      practiceSet: [
        { prompt: "The average of 15 numbers is 22. Each number is increased by 6. What is the new average?", answer: "28" },
        { prompt: "The average of 7 numbers is 30. Each number is multiplied by 3. What is the new average?", answer: "90" },
        {
          prompt: "The average of 5 numbers is 18. Each number is halved and then 4 is added to it. What is the new average?",
          answer: "13",
        },
        {
          prompt: "The average of 20 numbers is 47. Each number is decreased by 2. By how much does their total fall?",
          answer: "40",
        },
      ],
      pyqExampleId: "2cf66bd3-c49c-4186-8c54-274ff803c31a",
      traps: [
        {
          title: "Sharing the change out over the count",
          body:
            "If every value falls by 6, the average falls by 6, not by 6 divided by the count. Each value carries the whole change, so the average does too.",
        },
        {
          title: "Doing two steps in the wrong order",
          body:
            "Add 5 and then double sends an average of 36 to \\((36 + 5) \\times 2 = 82\\). Doubling first and then adding 5 gives 77, which is a different question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruavch-join",
      name: "A member joins or leaves",
      intuition:
        "Compare the two totals. If 9 players average 64 kg and the 10 people with the coach average 66 kg, the totals are 576 and 660, so the coach weighs the 84 kg between them. The short rule gets there without writing either total.",
      definition:
        "- **Full method:** old total \\(=\\) old average \\(\\times\\) old count; new total \\(=\\) new average \\(\\times\\) new count. A member who joins is new total minus old total; a member who leaves is old total minus new total.\n" +
        "- **Fast route for joining:** the newcomer \\(=\\) new average \\(+\\) old count \\(\\times\\) the rise in the average. The newcomer must bring every old member up by the rise, and also carry the new average for himself. If the average falls, subtract instead.\n" +
        "- **Fast route for leaving:** the member who left \\(=\\) old average \\(+\\) remaining count \\(\\times\\) the fall in the average. If the average rises when someone leaves, subtract.\n" +
        "- **One way to remember both:** take the average of the bigger group and add the count of the smaller group times the change.\n" +
        "- **Several members join:** new total minus old total is their combined value; divide by how many joined if their average is asked.\n" +
        "- **Rounding:** keep the totals exact and round only the final division to the places the question asks for.",
      formula: {
        label: "The member who joined or left",
        latex:
          "\\text{joiner} = \\text{new avg} + \\text{old count} \\times \\text{rise} \\qquad \\text{leaver} = \\text{old avg} + \\text{remaining count} \\times \\text{fall}",
      },
      authoredExample: {
        prompt:
          "The average weight of 9 players is 64 kg. When the coach is included, the average weight becomes 66 kg. Find the coach's weight.",
        steps: [
          "Old total \\(= 9 \\times 64 = 576\\) kg. New total \\(= 10 \\times 66 = 660\\) kg.",
          "Coach \\(= 660 - 576 = 84\\) kg.",
          "Fast route: \\(66 + 9 \\times 2 = 84\\) kg.",
        ],
        answer: "84 kg",
      },
      selfCheckExample: {
        prompt:
          "The average of 11 numbers is 40. One number is removed, and the average of the remaining 10 numbers is 37. Find the number removed.",
        steps: [
          "Old total \\(= 11 \\times 40 = 440\\). New total \\(= 10 \\times 37 = 370\\).",
          "Removed number \\(= 440 - 370 = 70\\). Fast route: \\(40 + 10 \\times 3 = 70\\).",
        ],
        answer: "70",
      },
      practiceSet: [
        {
          prompt: "A batsman's average over 14 innings is 42. He scores 87 in the 15th innings. What is his new average?",
          answer: "45",
        },
        {
          prompt:
            "The average age of 5 friends is 21 years. A sixth friend joins and the average age becomes 22 years. How old is the sixth friend?",
          answer: "27 years",
        },
        { prompt: "The average of 8 numbers is 25. Two more numbers, 31 and 43, are added. What is the new average?", answer: "27.4" },
        {
          prompt:
            "The average of 6 numbers is 14.5. One number is removed, and the average of the other 5 numbers becomes 13. Find the number removed.",
          answer: "22",
        },
        {
          prompt:
            "The average monthly salary of 10 workers is ₹18,000. A worker earning ₹27,000 leaves. What is the average salary of the remaining 9 workers?",
          answer: "₹17,000",
        },
      ],
      pyqExampleId: "8f6fc901-3a02-403f-9a8e-c8b2e950f13b",
      traps: [
        {
          title: "Adding only the rise to the new average",
          body:
            "Six friends averaging 24 years move to 25 when a seventh joins. The seventh is \\(25 + 6 \\times 1 = 31\\) years old, not 26: the rise has to be given to each of the six old members.",
        },
        {
          title: "Using the old count for the new total",
          body:
            "After a 12th match the total is 12 times the new average. Multiplying the new average by 11 drops the newest score and gives a wrong option.",
        },
        {
          title: "Rounding the totals",
          body:
            "If 15 values add to 641, the average is \\(641 \\div 15 = 42.733...\\), which is 42.73 to two places. Round only this last step; rounding an earlier average and multiplying it back moves the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruavch-correct",
      name: "One value changed or entered wrongly",
      intuition:
        "Changing one value changes the total by the difference, and the average by that difference shared over the whole count. Turned round, a known change in the average and a known difference tell you how many values there are.",
      definition:
        "- **Change in the average** \\(=\\) (new value \\(-\\) old value) \\(\\div\\) count.\n" +
        "- **A wrong entry:** correct average \\(=\\) wrong average \\(-\\) (wrong value \\(-\\) right value) \\(\\div\\) count. An entry that was too big made the average too big.\n" +
        "- **Finding the count:** count \\(=\\) change in the total \\(\\div\\) change in the average. Dividing by a fraction such as \\(\\frac{3}{4}\\) is multiplying by \\(\\frac{4}{3}\\).\n" +
        "- **Several values changed:** add all the changes into one change in the total first. Three values each raised by 35 raise the total by 105.\n" +
        "- **Returns and deductions** from a total (units returned, marks taken off) are a change in one value and work the same way.",
      formula: {
        label: "Change in the average and the count",
        latex:
          "\\text{change in average} = \\frac{\\text{change in total}}{\\text{count}} \\qquad \\text{count} = \\frac{\\text{change in total}}{\\text{change in average}}",
      },
      authoredExample: {
        prompt:
          "The average of 25 marks was found to be 46. Later it was found that a mark of 73 had been entered as 38. What is the correct average?",
        steps: [
          "The correct total is \\(73 - 38 = 35\\) more than the one used.",
          "The average rises by \\(35 \\div 25 = 1.4\\).",
          "Correct average \\(= 46 + 1.4 = 47.4\\).",
        ],
        answer: "47.4",
      },
      selfCheckExample: {
        prompt:
          "A number was entered as 82 instead of 46, and because of this the average of all the numbers went up by 1.5. How many numbers are there?",
        steps: [
          "The total went up by \\(82 - 46 = 36\\).",
          "Count \\(= 36 \\div 1.5 = 24\\).",
        ],
        answer: "24",
      },
      practiceSet: [
        { prompt: "The average of 6 numbers is 30. One number is changed from 18 to 42. What is the new average?", answer: "34" },
        {
          prompt:
            "The average of n numbers is m. When 35 is added to each of three of the numbers, the average becomes m + 7. Find n.",
          answer: "15",
        },
        { prompt: "The average of 40 readings was 72. A reading of 95 was copied as 59. What is the correct average?", answer: "72.9" },
        {
          prompt:
            "A shop sold 210, 240, 190 and 260 units on four days. Later 20 units sold on the second day were returned. What is the new average of daily sales?",
          answer: "220 units",
        },
      ],
      pyqExampleId: "a93add20-d656-4530-8181-bdef18be6750",
      traps: [
        {
          title: "Dividing the wrong way round",
          body:
            "If the total rose by 21 and the average by 0.75, the count is \\(21 \\div 0.75 = 28\\). Multiplying the two, or dividing 0.75 by 21, gives nothing near a count.",
        },
        {
          title: "Moving the average by the whole difference",
          body:
            "In a class of 10, changing one mark from 40 to 70 raises the average by \\(30 \\div 10 = 3\\), not by 30.",
        },
        {
          title: "Correcting in the wrong direction",
          body:
            "If a value was entered as more than it really was, the average used was too high, so the correct average is lower. A 59 that should have been 95 makes the correct average higher.",
        },
      ],
    },
  ],
};
