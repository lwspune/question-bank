import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PA_PERIMETER_NOTE: SubtopicNote = {
  subtopicName: "Perimeter",
  title: "Perimeter",
  oneLineDefinition:
    "The perimeter is the distance all the way round the edge of a shape: add every side, or use 2 × (length + breadth) for a rectangle and 4 × side for a square.",
  whyItMatters:
    "Eight of the 17 questions are on this page, two EASY and six MODERATE. Three find the perimeter of a drawn figure (a cross with pointed arms, a star, a hooked cross), three compare or total several rounds of a field, and two find the cost of fencing.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6pape-figure",
      name: "Perimeter of a drawn figure",
      intuition:
        "Imagine an ant walking once round the edge of the shape, back to where it started. The perimeter is how far it walks: every side once, none left out, none counted twice.",
      definition:
        "- **Perimeter = the sum of all the sides** round the outside.\n" +
        "- Start at one corner and go round in one direction, adding each side as you pass it. Count the sides too, so you know none is missed.\n" +
        "- If a shape has **n equal sides** of length a, its perimeter is **n × a**.\n" +
        "- For an **L shape** with only right-angle corners, the perimeter equals that of the rectangle that fits round it: the steps in just move pieces of the outline.\n" +
        "- Perimeter is a **length**, so its unit is cm or m, not square cm.",
      formula: {
        label: "Equal sides",
        latex: "\\text{Perimeter} = n \\times a",
        symbols: [
          { symbol: "n", meaning: "the number of equal sides" },
          { symbol: "a", meaning: "the length of one side" },
        ],
      },
      authoredExample: {
        prompt: "An L-shaped figure has sides of 8 cm, 3 cm, 5 cm, 4 cm, 3 cm and 7 cm, going round it in order. Find its perimeter.",
        steps: [
          "Add every side: \\(8 + 3 + 5 + 4 + 3 + 7 = 30\\) cm.",
          "Check with the rectangle round it, 8 cm by 7 cm: \\(2 \\times (8 + 7) = 30\\) cm.",
        ],
        answer: "30 cm",
      },
      selfCheckExample: {
        prompt: "A regular hexagon has each side 4.5 cm long. Find its perimeter.",
        steps: ["A hexagon has 6 sides: 6 × 4.5 cm."],
        answer: "27 cm",
      },
      practiceSet: [
        { prompt: "A figure has 8 equal sides, each 2.5 cm long. Find its perimeter.", answer: "20 cm" },
        { prompt: "An equilateral triangle has a perimeter of 27 cm. Find the length of one side.", answer: "9 cm" },
        { prompt: "A figure has 4 sides of 6 cm and 4 sides of 2 cm. Find its perimeter.", answer: "24 + 8 = 32 cm" },
        { prompt: "An L-shaped figure has sides of 6 cm, 2 cm, 4 cm, 3 cm, 2 cm and 5 cm in order round it. Find its perimeter.", answer: "22 cm" },
      ],
      pyqExampleId: "d945d85f-2b85-47cf-a2ed-21ae03d30bc3",
      traps: [
        {
          title: "Missing a side",
          body: "Shapes like crosses and stars have many short sides. Count them as you go round; a cross with four pointed arms has 16 sides, not 12.",
        },
        {
          title: "Adding only the labelled sides",
          body: "When a figure marks one side and shows the others are equal, every one of those sides still counts in the perimeter.",
        },
        {
          title: "Writing square units",
          body: "Perimeter is a length, so the answer is in cm or m. Square cm is the unit of area.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pape-rounds",
      name: "Rectangles, squares and rounds",
      intuition:
        "Running once round a rectangular ground means running two lengths and two breadths. Run 5 rounds and you run that distance 5 times. To compare two runners, work out each one's whole distance first.",
      definition:
        "- **Rectangle: perimeter = 2 × (length + breadth).**\n" +
        "- **Square: perimeter = 4 × side**, so **side = perimeter ÷ 4**.\n" +
        "- **One round = one perimeter.** Distance in n rounds = n × perimeter. Wire for n rounds = n × perimeter.\n" +
        "- To find **who goes farther and by how much**, work out each total, then subtract the smaller from the larger.",
      formula: {
        label: "Rectangle and square",
        latex: "P_{\\text{rect}} = 2(l + b) \\qquad P_{\\text{sq}} = 4a \\qquad \\text{distance} = \\text{rounds} \\times P",
        symbols: [
          { symbol: "l, b", meaning: "the length and breadth of the rectangle" },
          { symbol: "a", meaning: "the side of the square" },
        ],
      },
      authoredExample: {
        prompt: "Ajay runs 5 rounds of a rectangular ground 80 m long and 45 m wide. Neha runs 6 rounds of a square ground of side 50 m. Who runs farther, and by how much?",
        steps: [
          "Ajay: one round \\(= 2 \\times (80 + 45) = 250\\) m; 5 rounds \\(= 1250\\) m.",
          "Neha: one round \\(= 4 \\times 50 = 200\\) m; 6 rounds \\(= 1200\\) m.",
          "Ajay runs farther, by \\(1250 - 1200 = 50\\) m.",
        ],
        answer: "Ajay, by 50 m",
      },
      selfCheckExample: {
        prompt: "Find the perimeter of a rectangle 12 cm long and 7.5 cm wide.",
        steps: ["2 × (12 + 7.5) = 2 × 19.5."],
        answer: "39 cm",
      },
      practiceSet: [
        { prompt: "Find the perimeter of a square of side 18 m.", answer: "72 m" },
        { prompt: "How much wire is needed to go 3 times round a square field of side 40 m?", answer: "3 × 160 = 480 m" },
        { prompt: "A boy walks 4 rounds of a rectangular field 90 m long and 60 m wide. How far does he walk?", answer: "4 × 300 = 1200 m" },
        { prompt: "The perimeter of a square is 64 cm. Find its side.", answer: "16 cm" },
      ],
      pyqExampleId: "c2561af2-6b9a-4edd-a26c-7d69877932e5",
      traps: [
        {
          title: "Adding the length and breadth only once",
          body: "One round of a 35 m by 20 m park is 2 × (35 + 20) = 110 m, not 55 m. The runner passes each length and each breadth once.",
        },
        {
          title: "Forgetting the rounds",
          body: "Wire for 3 rounds is 3 times the perimeter. Stopping at one perimeter gives a third of the answer.",
        },
        {
          title: "Comparing rounds instead of distances",
          body: "More rounds do not mean more distance. Work out each person's whole distance before deciding who covers more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pape-cost",
      name: "Cost of fencing",
      intuition:
        "A fence goes round the edge of a field, never across it. So the length of fence is the perimeter, and its cost is that length times the price of one metre.",
      definition:
        "- **Length of fence = perimeter** (times the number of rounds, if there is more than one).\n" +
        "- **Cost = length of fence × rate per metre.**\n" +
        "- Working back: **perimeter = total cost ÷ rate per metre**.\n" +
        "- Fencing never uses the area: area is for covering the ground (tiles, grass, paint).",
      formula: {
        label: "Cost of fencing",
        latex: "\\text{Cost} = \\text{perimeter} \\times \\text{rounds} \\times \\text{rate per metre}",
        symbols: [
          { symbol: "rounds", meaning: "how many times the wire or rope goes round (1 for a plain fence)" },
          { symbol: "rate per metre", meaning: "the price of one metre of fence" },
        ],
      },
      authoredExample: {
        prompt: "Fencing costs ₹ 30 per metre. Find the cost of fencing a rectangular plot 25 m long and 15 m wide.",
        steps: [
          "Perimeter \\(= 2 \\times (25 + 15) = 80\\) m.",
          "Cost \\(= 80 \\times 30 = 2400\\) rupees.",
        ],
        answer: "₹ 2,400",
      },
      selfCheckExample: {
        prompt: "A square garden of side 20 m is fenced with 3 rounds of wire costing ₹ 5 per metre. Find the cost of the wire.",
        steps: ["Perimeter 80 m; 3 rounds need 240 m; 240 × 5."],
        answer: "₹ 1,200",
      },
      practiceSet: [
        { prompt: "Fencing costs ₹ 12 per metre. Find the cost of fencing a square park of side 45 m.", answer: "180 × 12 = ₹ 2,160" },
        { prompt: "Fencing a field cost ₹ 4,000 at ₹ 20 per metre. Find the perimeter of the field.", answer: "200 m" },
        { prompt: "A rectangular park is 60 m long and 40 m wide. Find the cost of fencing it at ₹ 15 per metre.", answer: "200 × 15 = ₹ 3,000" },
        { prompt: "Rope costs ₹ 3 per metre. Find the cost of rope to go twice round a rectangle 30 m long and 20 m wide.", answer: "200 m of rope, so ₹ 600" },
      ],
      pyqExampleId: "b91a765f-bad1-4cc6-bd9c-d1ae8afb83f2",
      traps: [
        {
          title: "Using the area for a fence",
          body: "A fence follows the edge. For a 25 m by 15 m plot use the perimeter 80 m, not the area 375 square m.",
        },
        {
          title: "Leaving out the rounds",
          body: "Two rounds of rope need twice the perimeter. Multiply by the rounds before multiplying by the rate.",
        },
        {
          title: "Stopping at the length",
          body: "The perimeter is the length of fence, not its cost. Multiply by the rate per metre to get the money.",
        },
      ],
    },
  ],
};
