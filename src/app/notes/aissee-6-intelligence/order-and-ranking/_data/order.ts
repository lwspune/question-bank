import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_OR_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Ranking and Logical Order",
  title: "Ranking and Logical Order",
  oneLineDefinition:
    "Ranking questions find a place in a row or line from clues, and logical-order questions put words in the order they happen or by size, height or length of time.",
  whyItMatters:
    "All nine questions of the chapter are on this page. One finds a boy's place in a row after he moves, two work out an order from clues (tallest building, last reader), and six arrange words in a logical order: body parts from top to bottom or bottom to top, units of time, animal sizes and the steps of the water cycle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6oror-row",
      name: "Places in a row",
      intuition:
        "If you stand 3rd from the left in a row of 10, there are 2 people on your left and 7 on your right, so you are 8th from the right. Your place from the left and your place from the right always add up to one more than the number of people, because you are counted in both.",
      definition:
        "- **Place from left + place from right = total + 1.**\n" +
        "- So **place from right = total + 1 − place from left**, and the other way round.\n" +
        "- Moving **left** makes the place from the left **smaller**; moving **right** makes it **bigger**.\n" +
        "- Do the move from **one end**, then change to the other end if the question asks for it.",
      formula: {
        label: "Places from the two ends",
        latex: "\\text{place from left} + \\text{place from right} = \\text{total} + 1",
        symbols: [{ symbol: "total", meaning: "how many are in the row" }],
      },
      authoredExample: {
        prompt: "40 girls stand in a row. Riya is 10th from the left. She moves 5 places to the right. What is her place from the right end now?",
        steps: [
          "After the move she is \\(10 + 5 = 15\\)th from the left.",
          "Place from the right \\(= 40 + 1 - 15 = 26\\).",
        ],
        answer: "26th",
      },
      selfCheckExample: {
        prompt: "In a row of 25 boys, Ravi is 7th from the right. What is his place from the left?",
        steps: ["\\(25 + 1 - 7\\)."],
        answer: "19th",
      },
      practiceSet: [
        { prompt: "Asha is 9th from the left and 12th from the right in a row. How many people are in the row?", answer: "20", method: "9 + 12 − 1." },
        { prompt: "In a row of 50, Kiran is 20th from the left. He moves 4 places to the left. What is his place from the left now?", answer: "16th" },
        { prompt: "In a queue of 15, Sam is 5th from the front. What is his place from the back?", answer: "11th", method: "15 + 1 − 5." },
        { prompt: "In a row of 31 children, Tom stands exactly in the middle. What is his place from either end?", answer: "16th" },
      ],
      pyqExampleId: "aa7e4f64-a280-4580-8c6f-f0c21609f24e",
      traps: [
        {
          title: "Forgetting the plus 1",
          body: "In a row of 30, 10th from the right is 21st from the left (30 + 1 − 10), not 20th.",
        },
        {
          title: "Moving the wrong way",
          body: "Moving 4 places to the left takes 4 off the place from the left. It adds 4 to the place from the right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6oror-puzzle",
      name: "Working out an order from clues",
      intuition:
        "Draw a line of empty places, from tallest to shortest or from first to last. Put in the clue that fixes a place exactly first, such as \"only B is taller\" or \"gives it to C\". Then fill in the rest one clue at a time.",
      definition:
        "- Draw **empty places** in order (1st to last, or tallest to shortest).\n" +
        "- Use the clues that fix a place **exactly** first.\n" +
        "- \"**Shorter only than B**\" means exactly one is taller: it is **2nd tallest**, and B is tallest.\n" +
        "- \"**Two between B and A**\" means their places differ by **3**.\n" +
        "- Fill the last empty place with whoever is left.",
      formula: {
        label: "Two between",
        latex: "\\text{two between} \\Rightarrow \\text{places differ by } 3",
        symbols: [{ symbol: "two between", meaning: "two people stand in the middle, so the places are like 1st and 4th" }],
      },
      authoredExample: {
        prompt: "Four friends P, Q, R and S have different heights. Q is taller only than R. S is shorter than P. Who is the tallest?",
        steps: [
          "Q is taller than R only, so R is the shortest (4th) and Q is 3rd.",
          "P and S fill the 1st and 2nd places. S is shorter than P, so P is 1st and S is 2nd.",
        ],
        answer: "P",
      },
      selfCheckExample: {
        prompt: "A is taller than B, and B is taller than C. Who is the shortest?",
        steps: ["The order from tallest is A, B, C."],
        answer: "C",
      },
      practiceSet: [
        { prompt: "Five runners finish a race. Q is first and P is last. M finishes after O but before N. In which place does N finish?", answer: "4th", method: "Q, O, M, N, P." },
        { prompt: "R is heavier than S, and T is heavier than R. Who is the heaviest?", answer: "T" },
        { prompt: "Of four boxes, box 2 is lighter only than box 4. Which box is the second heaviest?", answer: "Box 2" },
        { prompt: "Five children stand in a line. X is 1st, and there are two children between X and Y. In which place is Y?", answer: "4th" },
      ],
      pyqExampleId: "393160bd-5170-4bf5-a036-c0d338e42906",
      traps: [
        {
          title: "Reading \"only shorter than\" as \"the shortest\"",
          body: "Q is lighter only than P means Q is second heaviest. It tells you P is the heaviest, not that Q is light.",
        },
        {
          title: "Counting the two people at the ends",
          body: "\"Two readers between B and A\" means two people in the middle. If A is 4th, B is 1st, not 2nd.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6oror-sequence",
      name: "Putting words in a logical order",
      intuition:
        "These questions give five words and ask for their natural order: what happens first, what is smaller or shorter, or what is higher up. Read the instruction carefully (ascending, top to bottom, big to small) and then line the words up one by one.",
      definition:
        "- **Ascending** means smallest or shortest first; **descending** means biggest first.\n" +
        "- **Top to bottom** on the body starts at the head; **bottom to top** starts at the feet.\n" +
        "- For a **process**, ask what must happen before each step.\n" +
        "- Check both the **first** and the **last** word of each option; that usually leaves one.",
      table: {
        columns: ["Kind of order", "The order"],
        rows: [
          { cells: ["Units of time, shortest first", "Second, Minute, Hour, Day, Week, Month, Year, Decade, Century"] },
          { cells: ["Body, top to bottom", "Head, Neck, Chest, Waist, Knee, Ankle, Heel"] },
          { cells: ["Water cycle", "Heating, Evaporation, Cooling, Condensation, Rain"] },
          { cells: ["Life of a plant", "Seed, Sprout, Plant, Flower, Fruit"] },
          { cells: ["Animals, small to big", "Honey-bee, Cat, Lion, Elephant, Whale"] },
          { cells: ["From wheat to bread", "Sowing, Growing, Harvesting, Grinding, Baking"] },
        ],
        caption: "A decade is 10 years and a century is 100 years. The whale is the biggest animal.",
      },
      selfCheckExample: {
        prompt: "Put in order, shortest first: Year, Day, Month.",
        steps: ["A day is shorter than a month, and a month is shorter than a year."],
        answer: "Day, Month, Year",
      },
      practiceSet: [
        { prompt: "Arrange from top to bottom: Knee, Chest, Head, Ankle.", answer: "Head, Chest, Knee, Ankle" },
        { prompt: "Arrange in the order they happen: Rain, Evaporation, Condensation.", answer: "Evaporation, Condensation, Rain" },
        { prompt: "Arrange shortest first: Century, Decade, Year.", answer: "Year, Decade, Century" },
        { prompt: "Arrange in the order they happen: Flower, Seed, Fruit, Plant.", answer: "Seed, Plant, Flower, Fruit" },
      ],
      pyqExampleId: "ef3b2960-eb39-4f3c-aa88-9358c39a18b6",
      traps: [
        {
          title: "Mixing up ascending and descending",
          body: "Ascending order of size starts with the smallest and ends with the biggest. Descending is the other way round.",
        },
        {
          title: "Starting from the wrong end of the body",
          body: "Bottom to top starts at the toes and heel and goes up to the knee. Top to bottom starts at the face or head.",
        },
        {
          title: "Putting rain before the clouds form",
          body: "Water must evaporate, cool and condense into clouds before it falls as rain.",
        },
      ],
    },
  ],
};
