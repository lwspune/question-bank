import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_QE_FACTORISATION_NOTE: SubtopicNote = {
  subtopicName: "Solving a Quadratic Equation by Factorisation",
  title: "Solving Quadratics, and the Word Problems",
  oneLineDefinition:
    "Split the middle term into two parts whose product is ac and whose sum is b, factorise, and set each factor to zero; the word problems turn a story into such an equation and keep only the roots the story allows.",
  whyItMatters:
    "119 questions, one hundred and five of them from the board papers, nearly half the chapter. Every year from 2022 to 2026 the board set word problems that end in a quadratic: numbers and digits, ages, marks, areas and right triangles. Trains, flights, pipes and tour budgets came every year from 2023, eight of them in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmqe-factorise",
      name: "Solving by factorisation and by the formula",
      intuition:
        "If a product is zero, one of its factors is zero. Factorising turns one quadratic into two simple linear equations.",
      definition:
        "- **Splitting the middle term:** for \\(ax^2 + bx + c\\), find two numbers whose **product is \\(ac\\)** and whose **sum is \\(b\\)**; split \\(bx\\) into them and factorise by grouping.\n" +
        "- Set each factor to zero to get the two **roots**.\n" +
        "- **Quadratic formula**, which always works when \\(b^2 - 4ac \\geq 0\\): \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\).\n" +
        "- \\(x^2 = k\\) (\\(k > 0\\)) gives **two** roots, \\(\\pm\\sqrt{k}\\); likewise \\((x - 1)^2 = 16\\) gives \\(x - 1 = \\pm 4\\).\n" +
        "- With fractions, multiply by the common denominator, and note the values \\(x\\) cannot take (a denominator cannot be zero).\n" +
        "- Never divide both sides by \\(x\\): it throws away the root \\(x = 0\\).",
      formula: {
        label: "Quadratic formula",
        latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      },
      authoredExample: {
        prompt: "Solve \\(3x^2 - 5x - 2 = 0\\) by factorisation.",
        steps: [
          "\\(ac = -6\\); two numbers with product \\(-6\\) and sum \\(-5\\): \\(-6\\) and \\(1\\).",
          "\\(3x^2 - 6x + x - 2 = 3x(x - 2) + 1(x - 2) = (3x + 1)(x - 2)\\).",
          "\\(x - 2 = 0\\) or \\(3x + 1 = 0\\).",
        ],
        answer: "x = 2 or x = −1/3",
      },
      selfCheckExample: {
        prompt: "Solve \\(x^2 - 2\\sqrt{3}x - 9 = 0\\).",
        steps: [
          "Product \\(-9\\), sum \\(-2\\sqrt{3}\\): the parts are \\(-3\\sqrt{3}\\) and \\(\\sqrt{3}\\).",
          "\\(x^2 - 3\\sqrt{3}x + \\sqrt{3}x - 9 = x(x - 3\\sqrt{3}) + \\sqrt{3}(x - 3\\sqrt{3}) = (x + \\sqrt{3})(x - 3\\sqrt{3})\\).",
        ],
        answer: "x = 3√3 or x = −√3",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 - 5x + 6 = 0\\).", answer: "x = 2 or 3" },
        { prompt: "Solve \\(2x^2 + 7x + 6 = 0\\).", answer: "(2x + 3)(x + 2) = 0: x = −3/2 or −2" },
        { prompt: "Solve \\(4x^2 - 4x + 1 = 0\\).", answer: "(2x − 1)² = 0: x = 1/2 (twice)" },
        { prompt: "Solve \\((x + 2)^2 = 25\\).", answer: "x + 2 = ±5: x = 3 or −7" },
        { prompt: "Solve \\(x^2 - 4x - 1 = 0\\) by the formula.", answer: "x = 2 ± √5" },
      ],
      pyqExampleId: "330fb7d2-b46d-402b-a8d8-242ccb8decba",
      traps: [
        {
          title: "Taking only the positive square root",
          body: "(x − 1)² = 16 gives x − 1 = 4 or −4, so x = 5 or −3 (board 2026 MCQ); x/12 − 3/x = 0 gives x² = 36 and x = ±6 (board 2025 MCQ).",
        },
        {
          title: "Forgetting what x cannot be",
          body: "When an equation has (x − 3) and (x − 5) in denominators, state x ≠ 3, 5 and reject such a root if it appears (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmqe-numbers",
      name: "Numbers, digits, ages and money",
      intuition:
        "One unknown, one sentence with a number in it, one equation. The story then tells you which root to keep.",
      definition:
        "- **Consecutive integers:** \\(x, x + 1\\); consecutive **even** or **odd**: \\(x, x + 2\\).\n" +
        "- **A number and its reciprocal:** \\(x + \\dfrac{1}{x}\\).\n" +
        "- **Two-digit number** with tens digit \\(t\\) and units digit \\(u\\): \\(10t + u\\); reversed, \\(10u + t\\).\n" +
        "- **Ages:** '\\(n\\) years ago' is \\(x - n\\), '\\(n\\) years hence' is \\(x + n\\).\n" +
        "- **Gain or loss of \\(x\\%\\) on cost price \\(x\\):** the gain or loss is \\(\\dfrac{x^2}{100}\\).\n" +
        "- Keep the roots the story allows: positive for ages and lengths, whole numbers for counts and digits. But if it asks for **negative** integers, keep the negative ones.",
      formula: {
        label: "Two-digit number",
        latex: "\\text{number} = 10t + u, \\qquad \\text{reversed} = 10u + t",
      },
      authoredExample: {
        prompt: "The product of two consecutive positive even integers is 168. Find them.",
        steps: [
          "Let them be \\(x\\) and \\(x + 2\\): \\(x(x + 2) = 168\\).",
          "\\(x^2 + 2x - 168 = 0\\), so \\((x + 14)(x - 12) = 0\\).",
          "\\(x = 12\\) (positive), so the integers are 12 and 14.",
        ],
        answer: "12 and 14",
      },
      selfCheckExample: {
        prompt: "A number added to its reciprocal gives \\(\\dfrac{10}{3}\\). Find the number.",
        steps: [
          "\\(x + \\dfrac{1}{x} = \\dfrac{10}{3}\\), so \\(3x^2 - 10x + 3 = 0\\).",
          "\\((3x - 1)(x - 3) = 0\\), so \\(x = 3\\) or \\(\\dfrac{1}{3}\\).",
        ],
        answer: "3 or 1/3",
      },
      practiceSet: [
        { prompt: "The digits of a two-digit number multiply to 15. Adding 18 reverses the digits. Find the number.", answer: "35" },
        { prompt: "The product of a girl's age 3 years ago and 3 years from now is 72. Find her age.", answer: "(x − 3)(x + 3) = 72, so x = 9 years" },
        { prompt: "An article sold for ₹24 makes a loss of as many percent as its cost price in rupees. Find the cost price.", answer: "x − x²/100 = 24: ₹40 or ₹60 (both work)" },
        { prompt: "Find two consecutive positive integers whose squares add up to 181.", answer: "9 and 10" },
      ],
      pyqExampleId: "1a17aa1c-ae4e-45f0-bf03-cc21bcb6b971",
      traps: [
        {
          title: "Rejecting negative roots by habit",
          body: "'Two consecutive negative integers whose squares add to 481' wants −16 and −15; here the positive roots are the ones to drop (board 2026).",
        },
        {
          title: "Writing the number as tu",
          body: "A two-digit number is 10t + u. The digit problems with a given product of digits all turn on this (board 2022, 2024 and 2025).",
        },
        {
          title: "Gain taken as x instead of x²/100",
          body: "A gain of x% on a cost price of ₹x is x × x/100 rupees (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmqe-speed-work",
      name: "Speed, time, work and rate problems",
      intuition:
        "Write each time (or each day's share) as total divided by rate. The story gives the difference between two such times, and clearing the fractions gives a quadratic.",
      definition:
        "- **Time** \\(= \\dfrac{\\text{distance}}{\\text{speed}}\\). 'Takes 1 hour less at a higher speed': \\(\\dfrac{d}{x} - \\dfrac{d}{x + k} = 1\\).\n" +
        "- Convert **minutes to hours**: 30 minutes \\(= \\dfrac{1}{2}\\) h, 48 minutes \\(= \\dfrac{4}{5}\\) h.\n" +
        "- **Boats:** upstream speed \\(= u - v\\), downstream \\(= u + v\\), for still-water speed \\(u\\) and stream speed \\(v\\).\n" +
        "- **Pipes or taps:** a pipe that fills a tank in \\(x\\) hours fills \\(\\dfrac{1}{x}\\) of it in an hour; rates **add** when they work together.\n" +
        "- **Budgets:** daily spending \\(= \\dfrac{\\text{total}}{\\text{days}}\\); same structure as speed.\n" +
        "- Reject a root that makes any speed or time zero or negative.",
      formula: {
        label: "Two pipes together",
        latex: "\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T}",
      },
      authoredExample: {
        prompt: "A train covers 300 km at a uniform speed. If its speed were 10 km/h more, it would take 1 hour less. Find its speed.",
        steps: [
          "\\(\\dfrac{300}{x} - \\dfrac{300}{x + 10} = 1\\).",
          "\\(300(x + 10) - 300x = x(x + 10)\\), so \\(x^2 + 10x - 3000 = 0\\).",
          "\\((x + 60)(x - 50) = 0\\), so \\(x = 50\\) (speed is positive).",
          "Check: 6 hours at 50 km/h, 5 hours at 60 km/h.",
        ],
        answer: "50 km/h",
      },
      selfCheckExample: {
        prompt: "Two taps together fill a tank in 6 hours. One alone takes 5 hours less than the other. How long does each take alone?",
        steps: [
          "\\(\\dfrac{1}{x} + \\dfrac{1}{x - 5} = \\dfrac{1}{6}\\), so \\(6(2x - 5) = x(x - 5)\\), giving \\(x^2 - 17x + 30 = 0\\).",
          "\\((x - 15)(x - 2) = 0\\). \\(x = 2\\) would make the other tap's time negative, so \\(x = 15\\).",
        ],
        answer: "15 hours and 10 hours",
      },
      practiceSet: [
        { prompt: "A tourist has ₹3,600. Staying 4 days longer, she must spend ₹30 less a day. How long was the planned tour?", answer: "x² + 4x − 480 = 0: 20 days" },
        { prompt: "A boat goes 21 km upstream and back in 5 hours; its speed in still water is 10 km/h. Find the stream's speed.", answer: "21/(10 − s) + 21/(10 + s) = 5: s = 4 km/h" },
        { prompt: "On a 1200 km flight, the speed fell by 200 km/h and the time rose by 1 hour. Find the usual speed.", answer: "x² − 200x − 240000 = 0: 600 km/h" },
      ],
      pyqExampleId: "385225e3-86b3-464c-befe-940280a5e68a",
      traps: [
        {
          title: "Minutes left as minutes",
          body: "'30 minutes less' is 1/2 hour and '48 minutes less' is 4/5 hour when speeds are in km/h (board 2024 and 2025 trains, and the 2024 flight).",
        },
        {
          title: "Keeping a root that makes the other pipe's time negative",
          body: "For taps that differ by 4 hours, a root below 4 would give the second tap a negative time; reject it (board 2023 and 2026 pipe questions).",
        },
        {
          title: "Adding the stream's speed upstream",
          body: "Going upstream the stream slows the boat: speed u − v. Downstream it is u + v (board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmqe-areas",
      name: "Areas, squares and right triangles",
      intuition:
        "Geometry gives the equation for free: area, perimeter or Pythagoras' theorem, written with one unknown side.",
      definition:
        "- **Right triangle:** \\((\\text{leg}_1)^2 + (\\text{leg}_2)^2 = (\\text{hypotenuse})^2\\); area \\(= \\dfrac{1}{2} \\times \\text{base} \\times \\text{altitude}\\).\n" +
        "- **Two squares:** if their perimeters differ by \\(p\\), their sides differ by \\(\\dfrac{p}{4}\\).\n" +
        "- **Rectangle:** area \\(= lb\\), perimeter \\(= 2(l + b)\\), diagonal\\(^2 = l^2 + b^2\\).\n" +
        "- **Point on a circle** with diameter \\(AB\\): the angle \\(APB\\) is \\(90°\\), so \\(PA^2 + PB^2 = AB^2\\).\n" +
        "- A border of width \\(w\\) adds \\(2w\\) to each side.\n" +
        "- A length must be positive: reject the negative root and say why.",
      formula: {
        label: "Pythagoras' theorem",
        latex: "a^2 + b^2 = c^2",
      },
      authoredExample: {
        prompt: "The hypotenuse of a right triangle is 29 cm, and one leg is 1 cm longer than the other. Find the legs.",
        steps: [
          "\\(x^2 + (x + 1)^2 = 29^2 = 841\\).",
          "\\(2x^2 + 2x - 840 = 0\\), so \\(x^2 + x - 420 = 0\\).",
          "\\((x + 21)(x - 20) = 0\\), so \\(x = 20\\) (a length is positive).",
        ],
        answer: "20 cm and 21 cm",
      },
      selfCheckExample: {
        prompt: "A rectangle has perimeter 34 cm and diagonal 13 cm. Find its sides.",
        steps: [
          "\\(l + b = 17\\) and \\(l^2 + b^2 = 169\\).",
          "With \\(l = 17 - b\\): \\(b^2 - 17b + 60 = 0\\), so \\(b = 5\\) or \\(12\\).",
        ],
        answer: "12 cm and 5 cm",
      },
      practiceSet: [
        { prompt: "Two squares have total area 468 m² and perimeters differing by 24 m. Find their sides.", answer: "12 m and 18 m" },
        { prompt: "A right triangle has area 150 cm², and its base is 5 cm more than its altitude. Find all three sides.", answer: "15 cm, 20 cm, hypotenuse 25 cm" },
        { prompt: "A garden 20 m by 15 m has a path of uniform width all round; garden and path cover 456 m². Find the width.", answer: "(20 + 2w)(15 + 2w) = 456: w = 2 m" },
      ],
      pyqExampleId: "e2922c10-23d7-429f-912f-b7c4da416b56",
      traps: [
        {
          title: "Perimeter difference used as the side difference",
          body: "Perimeters differing by 64 m means sides differing by 16 m, a quarter of it (board 2025 and 2026 squares).",
        },
        {
          title: "Missing the right angle at a point on the circle",
          body: "A gate P on a circular park with diameter AB makes angle APB = 90°, so PA² + PB² = AB² gives the equation (board 2025).",
        },
      ],
    },
  ],
};
