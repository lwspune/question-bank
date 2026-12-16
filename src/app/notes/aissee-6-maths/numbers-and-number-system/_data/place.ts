import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NN_PLACE_NOTE: SubtopicNote = {
  subtopicName: "Place Value",
  title: "Place Value",
  oneLineDefinition:
    "The place value of a digit is the digit multiplied by the value of its place; the face value is the digit itself, wherever it sits.",
  whyItMatters:
    "Eight questions, three EASY and five MODERATE. Five ask about the worth of a digit (a place value, a sum of place values, a digit puzzle, two digits swapped), and three ask you to write a number in the international system, put numbers in order or count the five-digit numbers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6nnpl-value",
      name: "Place value and face value",
      intuition:
        "In 4,72,315 the 7 does not mean seven. It sits in the ten thousands place, so it is worth 70000. That worth is its place value. The digit itself, 7, is its face value, and the face value never changes wherever the digit sits.",
      definition:
        "- **Face value** = the digit itself.\n" +
        "- **Place value** = the digit × the value of its place.\n" +
        "- Name the places **from the right**: ones, tens, hundreds, thousands, ten thousands, lakhs and so on.\n" +
        "- A digit that appears twice has **two different place values**. In 3,43,215 the first 3 is worth 300000 and the second 3 is worth 3000, so the first is 100 times the second.\n" +
        "- In the **ones place**, the place value and the face value are the same.\n" +
        "- **Digit puzzles** (\"I have 9 at my tens place\") are solved one clue at a time: fill each place as its clue allows, then test the options.\n" +
        "- **Swapping two digits** makes a new number: write it out in full before adding or subtracting.",
      table: {
        columns: ["Place (counting from the right)", "Value"],
        rows: [
          { cells: ["Ones", "1"] },
          { cells: ["Tens", "10"] },
          { cells: ["Hundreds", "100"] },
          { cells: ["Thousands", "1,000"] },
          { cells: ["Ten thousands", "10,000"] },
          { cells: ["Lakhs (hundred thousands)", "1,00,000"] },
          { cells: ["Ten lakhs (millions)", "10,00,000"] },
          { cells: ["Crores (ten millions)", "1,00,00,000"] },
        ],
        caption: "Each place to the left is worth 10 times the place on its right.",
      },
      selfCheckExample: {
        prompt: "What is the place value of 3 in 9,35,206?",
        steps: ["The 3 is in the ten thousands place, so it is worth 3 × 10000."],
        answer: "30000",
      },
      practiceSet: [
        { prompt: "What is the place value of 7 in 4,72,315?", answer: "70000" },
        { prompt: "Find the difference between the place value and the face value of 8 in 3,84,921.", answer: "80000 − 8 = 79992" },
        { prompt: "In the number 727, how many times is the place value of the first 7 the place value of the last 7?", answer: "700 ÷ 7 = 100 times" },
        { prompt: "Find the product of the place value and the face value of 4 in 5436.", answer: "400 × 4 = 1600" },
      ],
      pyqExampleId: "4e5d284c-0e54-4d63-8ece-0084412e6ce2",
      traps: [
        {
          title: "Giving the face value for the place value",
          body: "The place value of 7 in 4,72,315 is 70000, not 7. Only in the ones place are the two the same.",
        },
        {
          title: "Counting places from the left",
          body: "Places are named from the right. In 5,36,418 the 6 is in the thousands place (worth 6000), because it is the fourth digit from the right.",
        },
        {
          title: "Adding the old number to itself after a swap",
          body: "When two digits change places, both place values change. Write the new number in full (swapping the tens and hundreds of 2,457 gives 2,547) before you add.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6nnpl-systems",
      name: "Reading, ordering and counting numbers",
      intuition:
        "India and most other countries group the same digits differently. In the Indian system the first comma comes after three digits from the right and then after every two digits; in the international system a comma comes after every three digits. The digits never change, only the commas and the names.",
      definition:
        "- **Indian system**: commas after the first 3 digits from the right, then every 2 (45,06,019).\n" +
        "- **International system**: a comma after every 3 digits from the right (4,506,019).\n" +
        "- **10 lakh = 1 million** and **1 crore = 10 million**.\n" +
        "- **Ascending** order means smallest to largest; **descending** means largest to smallest.\n" +
        "- To compare, first count the digits (more digits means bigger), then compare place by place from the left.\n" +
        "- **How many numbers** from one number to another, both included: last − first + 1. So there are 9 one-digit numbers and 90 two-digit numbers, and the count grows ten times with each extra digit.",
      table: {
        columns: ["Indian name", "Indian commas", "International name", "International commas"],
        rows: [
          { cells: ["1 lakh", "1,00,000", "100 thousand", "100,000"] },
          { cells: ["10 lakh", "10,00,000", "1 million", "1,000,000"] },
          { cells: ["1 crore", "1,00,00,000", "10 million", "10,000,000"] },
          { cells: ["10 crore", "10,00,00,000", "100 million", "100,000,000"] },
        ],
        caption: "Same number, different commas and names.",
      },
      selfCheckExample: {
        prompt: "How many three-digit numbers are there?",
        steps: ["They run from 100 to 999: 999 − 100 + 1."],
        answer: "900",
      },
      practiceSet: [
        { prompt: "Write 45,06,019 in the international system.", answer: "4,506,019" },
        { prompt: "Write 8,302,450 in the Indian system.", answer: "83,02,450" },
        { prompt: "How many four-digit numbers are there?", answer: "9999 − 1000 + 1 = 9000" },
        { prompt: "Arrange 40312, 40231, 43012 and 40123 in ascending order.", answer: "40123, 40231, 40312, 43012" },
      ],
      pyqExampleId: "d04fb4bf-91ba-4108-a74e-0d7418d699f1",
      traps: [
        {
          title: "Forgetting the plus one when counting",
          body: "From 1000 to 9999 there are 9999 − 1000 + 1 = 9000 numbers. Taking away alone gives 8999 and misses one end.",
        },
        {
          title: "Mixing the two comma patterns",
          body: "In the international system every group has three digits: 7,604,083. A number like 76,04,083 is written the Indian way.",
        },
        {
          title: "Reading ascending as descending",
          body: "Ascending order starts with the smallest number. A list that falls from left to right is in descending order.",
        },
      ],
    },
  ],
};
