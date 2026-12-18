import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_LE_WORD_NOTE: SubtopicNote = {
  subtopicName: "Word Problems and Applications",
  title: "Word Problems on Simultaneous Equations",
  oneLineDefinition:
    "Name the two unknowns, turn each condition of the problem into one linear equation, solve the pair, and answer in the words and units of the question.",
  whyItMatters:
    "28 questions, twelve of them from board papers between 2016 and 2026. The board asks about two numbers (2019 and 2026), ages (2022), students in two groups (2026), a fraction (2020), a three-digit number (2016), wages in a ratio (2025), the sides of a rectangle or an isosceles triangle (2022 and 2024), a point where two lines meet (2019) and a boat in a stream (2018).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssale-numbers-ages",
      name: "Numbers, ages, digits and fractions",
      intuition:
        "Say clearly what x and y stand for, then read the problem one condition at a time: each condition is one equation.",
      definition:
        "- Begin with \"Let the greater number be \\(x\\) and the smaller number be \\(y\\)\" (or the ages, or the digits): the board gives a mark for it.\n" +
        "- **Ages:** \\(n\\) years ago each age was less by \\(n\\); after \\(n\\) years each is more by \\(n\\). Change both ages.\n" +
        "- **Two-digit number** with tens digit \\(x\\) and units digit \\(y\\): the number is \\(10x + y\\), and with the digits interchanged it is \\(10y + x\\).\n" +
        "- **Fraction** \\(\\dfrac{x}{y}\\): change the numerator and denominator as the problem says, then cross-multiply.\n" +
        "- Answer exactly what is asked: both ages, the fraction, or only the smaller number.",
      formula: {
        label: "Two-digit number",
        latex: "\\text{number} = 10x + y, \\qquad \\text{digits interchanged} = 10y + x",
      },
      authoredExample: {
        prompt: "The sum of a mother's age and her daughter's age is 50 years. Five years ago the mother was 7 times as old as the daughter. Find their present ages.",
        steps: [
          "Let the mother's present age be \\(x\\) years and the daughter's \\(y\\) years.",
          "\\(x + y = 50\\) . . . (I)",
          "Five years ago: \\(x - 5 = 7(y - 5)\\), so \\(x - 7y = -30\\) . . . (II)",
          "Subtract (II) from (I): \\(8y = 80\\), so \\(y = 10\\) and \\(x = 40\\).",
        ],
        answer: "Mother 40 years, daughter 10 years",
      },
      selfCheckExample: {
        prompt: "Two numbers differ by 5. Three times the smaller number added to the greater number is 45. Find the numbers.",
        steps: [
          "Let the greater be \\(x\\) and the smaller \\(y\\): \\(x - y = 5\\) and \\(x + 3y = 45\\).",
          "Subtract: \\(4y = 40\\), so \\(y = 10\\) and \\(x = 15\\).",
        ],
        answer: "15 and 10",
      },
      practiceSet: [
        { prompt: "A two-digit number and the number with its digits interchanged add up to 121. The tens digit is 3 more than the units digit. Find the number.", answer: "\\(x + y = 11\\), \\(x - y = 3\\): the number is 74" },
        { prompt: "The denominator of a fraction is 3 more than its numerator. If 2 is added to both, the fraction becomes three-fourths. Find the fraction.", answer: "\\(4(x + 2) = 3(x + 5)\\), so \\(x = 7\\): the fraction is \\(\\dfrac{7}{10}\\)" },
        { prompt: "The sum of two numbers is 40 and their difference is 12. Find the numbers.", answer: "26 and 14" },
      ],
      pyqExampleId: "737edc5c-8f88-46c8-939c-71655ff48444",
      traps: [
        {
          title: "Changing only one age",
          body: "\"Six years ago\" takes 6 away from both ages. Writing \\(x - 6 = 2y\\) instead of \\(x - 6 = 2(y - 6)\\) changes only one of them.",
        },
        {
          title: "Answering the wrong unknown",
          body: "If the question asks for the smaller number, end with that number named in words. Two values with no labels can lose the last mark.",
        },
        {
          title: "Digits mixed with the number",
          body: "In \\(10x + y\\), \\(x\\) is the tens digit. The number with tens digit 4 and units digit 7 is 47, which is \\(10(4) + 7\\), not \\(4 + 7\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-money",
      name: "Money, prices, wages and weights",
      intuition:
        "Let the two rates be x and y. Number of items times the rate, added up, gives the total: one equation for each day, shop or load.",
      definition:
        "- Let \\(x\\) and \\(y\\) be the two rates: the price of one item, the wage of one worker, or the weight of one box.\n" +
        "- Each condition gives an equation: (number × rate) + (number × rate) = total.\n" +
        "- A **ratio** \\(3 : 2\\) gives \\(\\dfrac{x}{y} = \\dfrac{3}{2}\\), that is \\(2x = 3y\\). Or write the two amounts as \\(3k\\) and \\(2k\\).\n" +
        "- Bring all amounts to one unit first: 1 ton = 1000 kg.\n" +
        "- Take out amounts that are not the price of the goods, such as a rickshaw fare, before you form the equation.",
      formula: {
        label: "Totals",
        latex: "n_1x + m_1y = T_1, \\qquad n_2x + m_2y = T_2",
      },
      authoredExample: {
        prompt: "On the first day a shop sells 3 pens and 2 notebooks for ₹ 85. On the second day it sells 5 pens and 4 notebooks for ₹ 155. Find the price of a pen and of a notebook.",
        steps: [
          "Let a pen cost ₹ \\(x\\) and a notebook ₹ \\(y\\).",
          "\\(3x + 2y = 85\\) . . . (I) and \\(5x + 4y = 155\\) . . . (II)",
          "Double (I): \\(6x + 4y = 170\\) . . . (III). Subtract (II) from (III): \\(x = 15\\).",
          "From (I): \\(2y = 85 - 45 = 40\\), so \\(y = 20\\).",
        ],
        answer: "Pen ₹ 15, notebook ₹ 20",
      },
      selfCheckExample: {
        prompt: "The incomes of A and B are in the ratio 7 : 5 and together they earn ₹ 3600 a month. Find each income.",
        steps: [
          "Let the incomes be ₹ \\(7k\\) and ₹ \\(5k\\): \\(12k = 3600\\), so \\(k = 300\\).",
        ],
        answer: "A ₹ 2100, B ₹ 1500",
      },
      practiceSet: [
        { prompt: "Asha has 30 coins, some of ₹ 10 and the rest of ₹ 5, worth ₹ 220 in all. How many of each does she have?", answer: "\\(x + y = 30\\), \\(10x + 5y = 220\\): 14 coins of ₹ 10 and 16 of ₹ 5" },
        { prompt: "4 chairs and 3 tables cost ₹ 2900; 2 chairs and 5 tables cost ₹ 3900. Find the cost of one chair and one table.", answer: "Chair ₹ 200, table ₹ 700" },
      ],
      pyqExampleId: "3a713886-f28e-43da-a6bd-defecc082841",
      traps: [
        {
          title: "Mixing units",
          body: "If the capacity is in tons and the boxes in kg, change tons to kg first: 2 tons = 2000 kg.",
        },
        {
          title: "Leaving an extra cost inside the total",
          body: "If ₹ 40 of a bill is a delivery charge, only the rest is the price of the goods. Subtract it before writing the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-figures",
      name: "Rectangles, triangles and points on lines",
      intuition:
        "A figure gives the conditions: opposite sides of a rectangle are equal, a perimeter adds up the sides, and a common point fits both lines.",
      definition:
        "- **Rectangle:** opposite sides are equal. Its two pairs of opposite sides give two equations.\n" +
        "- **Perimeter:** a rectangle's is \\(2(l + b)\\); an isosceles triangle's is the base plus 2 × each equal side.\n" +
        "- Find \\(x\\) and \\(y\\), then put them back to get the actual lengths, and check that opposite sides come out equal.\n" +
        "- If the point of intersection of two lines is given, it lies on both lines: put its coordinates in each equation to get two equations in the unknown coefficients.",
      formula: {
        label: "Rectangle",
        latex: "\\text{perimeter} = 2(l + b), \\qquad \\text{area} = l \\times b",
      },
      authoredExample: {
        prompt: "One pair of opposite sides of a rectangle is \\(3x - y\\) and \\(x + y + 6\\); the other pair is \\(2y\\) and \\(x + 2\\). Find \\(x\\), \\(y\\), the perimeter and the area.",
        steps: [
          "\\(3x - y = x + y + 6\\), so \\(x - y = 3\\) . . . (I)",
          "\\(2y = x + 2\\), so \\(x - 2y = -2\\) . . . (II)",
          "Subtract (II) from (I): \\(y = 5\\); then \\(x = 8\\).",
          "Sides: \\(3(8) - 5 = 19\\) and \\(2(5) = 10\\).",
          "Perimeter \\(= 2(19 + 10) = 58\\); area \\(= 19 \\times 10 = 190\\).",
        ],
        answer: "\\(x = 8\\), \\(y = 5\\); perimeter 58 units, area 190 square units",
      },
      selfCheckExample: {
        prompt: "The perimeter of a rectangle is 36 cm. Its length is 3 cm more than twice its breadth. Find the length and breadth.",
        steps: [
          "\\(x + y = 18\\) and \\(x = 2y + 3\\).",
          "\\(3y + 3 = 18\\), so \\(y = 5\\) and \\(x = 13\\).",
        ],
        answer: "Length 13 cm, breadth 5 cm",
      },
      practiceSet: [
        { prompt: "The perimeter of an isosceles triangle is 32 cm. Each equal side is 4 cm more than the base. Find the sides.", answer: "Base 8 cm, equal sides 12 cm each" },
        { prompt: "The lines \\(px + qy = 7\\) and \\(qx - py = 4\\) intersect at \\((2, 1)\\). Find \\(p\\) and \\(q\\).", answer: "\\(2p + q = 7\\), \\(2q - p = 4\\): \\(p = 2\\), \\(q = 3\\)" },
      ],
      pyqExampleId: "818eb693-32fb-4470-a775-993bcb743a96",
      traps: [
        {
          title: "Stopping at x and y",
          body: "When the question asks for lengths, put \\(x\\) and \\(y\\) back into the side expressions and give the lengths with the unit.",
        },
        {
          title: "Equating sides that are not opposite",
          body: "Only opposite sides of a rectangle are equal. A length and a breadth are not equal unless the rectangle is a square.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-speed",
      name: "Speed, boats and streams",
      intuition:
        "Time is distance over speed. Each journey gives a time, and the times add up to what the problem states.",
      definition:
        "- Time \\(= \\dfrac{\\text{distance}}{\\text{speed}}\\).\n" +
        "- Speed of the boat in still water \\(x\\), speed of the current \\(y\\): downstream speed \\(x + y\\), upstream speed \\(x - y\\).\n" +
        "- Times added up give equations like \\(\\dfrac{16}{x - y} + \\dfrac{24}{x + y} = 6\\): replace \\(\\dfrac{1}{x - y}\\) by \\(m\\) and \\(\\dfrac{1}{x + y}\\) by \\(n\\), as on the reducible page.\n" +
        "- Two people moving towards each other close the gap at \\(x + y\\); moving in the same direction, the faster gains at \\(x - y\\).\n" +
        "- Change minutes to hours: 20 minutes is \\(\\dfrac{1}{3}\\) hour.",
      formula: {
        label: "Boat speeds",
        latex: "\\text{downstream} = x + y, \\qquad \\text{upstream} = x - y",
      },
      authoredExample: {
        prompt: "A boat goes 12 km upstream and 40 km downstream in 8 hours. It goes 16 km upstream and 32 km downstream in 8 hours too. Find the speed of the boat in still water and the speed of the current.",
        steps: [
          "Put \\(m = \\dfrac{1}{x - y}\\), \\(n = \\dfrac{1}{x + y}\\): \\(12m + 40n = 8\\) and \\(16m + 32n = 8\\).",
          "Divide by 4 and by 8: \\(3m + 10n = 2\\) . . . (I) and \\(2m + 4n = 1\\) . . . (II)",
          "\\(2 \\times\\) (I) \\(- 3 \\times\\) (II): \\(8n = 1\\), so \\(n = \\dfrac{1}{8}\\); then \\(2m = 1 - \\dfrac{1}{2}\\), so \\(m = \\dfrac{1}{4}\\).",
          "\\(x - y = 4\\) and \\(x + y = 8\\), so \\(x = 6\\) and \\(y = 2\\).",
        ],
        answer: "Boat 6 km/hr in still water, current 2 km/hr",
      },
      selfCheckExample: {
        prompt: "Two cyclists start at the same time from places 36 km apart. Riding towards each other they meet after 1 hour; riding in the same direction, the faster catches the slower after 6 hours. Find their speeds.",
        steps: [
          "\\(x + y = 36\\) and \\(6(x - y) = 36\\), so \\(x - y = 6\\).",
          "\\(x = 21\\), \\(y = 15\\).",
        ],
        answer: "21 km/hr and 15 km/hr",
      },
      practiceSet: [
        { prompt: "A boat goes 30 km downstream in 2 hours and 18 km upstream in 2 hours. Find the speed of the boat in still water and of the current.", answer: "\\(x + y = 15\\), \\(x - y = 9\\): boat 12 km/hr, current 3 km/hr" },
        { prompt: "A journey of 400 km takes 7 hours, partly by train at 80 km/hr and the rest by bus at 40 km/hr. How far is the train journey?", answer: "\\(\\dfrac{x}{80} + \\dfrac{400 - x}{40} = 7\\): 240 km" },
      ],
      pyqExampleId: "86f88bd6-43ba-4e57-a5e7-91abc79d1efb",
      traps: [
        {
          title: "Upstream and downstream swapped",
          body: "Going upstream the current slows the boat, so the speed is \\(x - y\\); downstream it helps, so \\(x + y\\).",
        },
        {
          title: "Minutes used as hours",
          body: "With speeds in km/hr, 15 minutes is \\(\\dfrac{1}{4}\\) hour. Putting 15 into the equation gives speeds sixty times too small.",
        },
      ],
    },
  ],
};
