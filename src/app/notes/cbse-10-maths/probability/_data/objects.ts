import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PR_OBJECTS_NOTE: SubtopicNote = {
  subtopicName: "Probability from a Collection of Objects",
  title: "Balls, Numbered Cards and Finding a Count",
  oneLineDefinition:
    "When one object is drawn at random from a collection, each object is an equally likely outcome, so the probability is the share of objects that fit the event.",
  whyItMatters:
    "64 questions, forty-five of them from the board papers. Every year from 2023 to 2026 the board set numbered cards or discs and a count found from a given probability; balls, marbles and defective items came every year from 2023 to 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpr-objects",
      name: "Balls, marbles and defective items",
      intuition:
        "Each object in the bag is one outcome. Add up the objects that fit the event and divide by everything in the bag.",
      definition:
        "- P(colour) \\(= \\dfrac{\\text{balls of that colour}}{\\text{all balls}}\\).\n" +
        "- 'Neither A nor B' means the rest of the objects.\n" +
        "- Objects in the ratio \\(a : b\\): \\(P(\\text{first}) = \\dfrac{a}{a + b}\\).\n" +
        "- Drawn and not replaced: reduce both counts before the next draw.\n" +
        "- Read each buyer's rule carefully: 'accepts only good' and 'rejects only major defects' give different counts.",
      formula: {
        label: "Ratio a : b",
        latex: "P(\\text{first kind}) = \\frac{a}{a + b}",
      },
      authoredExample: {
        prompt: "A bag has 6 red, 4 white and 5 green balls. One is drawn at random. Find the probability that it is not white.",
        steps: [
          "15 balls, 11 of them not white.",
          "\\(P = \\dfrac{11}{15}\\).",
        ],
        answer: "11/15",
      },
      selfCheckExample: {
        prompt: "Red and blue balls are in the ratio 2 : 5. Find P(blue).",
        steps: [
          "\\(\\dfrac{5}{2 + 5}\\).",
        ],
        answer: "5/7",
      },
      practiceSet: [
        { prompt: "10 bulbs include 3 defective ones. Find P(good).", answer: "7/10" },
        { prompt: "In the last question, a good bulb is taken out and kept aside. Find P(defective) for the next draw.", answer: "3/9 = 1/3" },
        { prompt: "A piggy bank has thirty ₹1, twenty ₹2 and ten ₹5 coins. One falls out. Find P(₹5).", answer: "10/60 = 1/6" },
      ],
      pyqExampleId: "d75c94ea-d684-4d22-95e4-04056a7c5e22",
      traps: [
        {
          title: "Taking the ratio as the probability",
          body: "Red to black 3 : 7 gives P(black) = 7/10 = 0.7, not 3/7 (board 2025 MCQ).",
        },
        {
          title: "Using the wrong buyer's rule",
          body: "Anmol rejects only the 8 shirts with major defects, so he accepts 52 of 60, not just the 48 good ones (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpr-numbered",
      name: "Numbered cards, discs and tickets",
      intuition:
        "First count how many numbers are in the range, then count those that fit: multiples, squares, primes or a range of digits. Both counts need care at the ends.",
      definition:
        "- Numbers from \\(a\\) to \\(b\\): there are \\(b - a + 1\\) of them.\n" +
        "- Multiples of \\(k\\) up to \\(N\\): the whole part of \\(\\dfrac{N}{k}\\), less those below the start.\n" +
        "- Perfect squares and primes: list them.\n" +
        "- Two-digit numbers: 10 to 99.\n" +
        "- 'Divisible by 5 and greater than 50': both conditions together.",
      formula: {
        label: "Numbers in a range",
        latex: "n = b - a + 1",
      },
      authoredExample: {
        prompt: "Cards numbered 11 to 60 are in a box. One is drawn. Find the probability that it is (i) a multiple of 7, (ii) a perfect square.",
        steps: [
          "\\(60 - 11 + 1 = 50\\) cards.",
          "(i) 14, 21, 28, 35, 42, 49, 56: \\(\\dfrac{7}{50}\\).",
          "(ii) 16, 25, 36, 49: \\(\\dfrac{4}{50} = \\dfrac{2}{25}\\).",
        ],
        answer: "7/50 and 2/25",
      },
      selfCheckExample: {
        prompt: "Tickets numbered 1 to 50 are in a bag. Find the probability of drawing a prime.",
        steps: [
          "There are 15 primes up to 50.",
        ],
        answer: "15/50 = 3/10",
      },
      practiceSet: [
        { prompt: "A number is chosen from 1 to 30. Find P(multiple of both 2 and 3).", answer: "6, 12, 18, 24, 30: 1/6" },
        { prompt: "Discs are numbered 1 to 100. Find P(two-digit number).", answer: "90/100 = 9/10" },
        { prompt: "How many cards are numbered 5 to 24?", answer: "20" },
      ],
      pyqExampleId: "b86f2b2f-4f22-4172-8d6c-a106e36bfff6",
      traps: [
        {
          title: "Getting the total wrong by one",
          body: "Cards 3 to 20 are 20 − 3 + 1 = 18 cards, 9 of them even, so P(even) = 1/2 (board 2023 MCQ).",
        },
        {
          title: "Missing squares in a range",
          body: "Cards 6 to 55 are 50 cards and hold the squares 9, 16, 25, 36, 49: P = 5/50 = 1/10 (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpr-find-count",
      name: "Finding a count from a probability",
      intuition:
        "Turn the formula round. A probability times the total gives a count; when the total itself is unknown, write it in terms of the unknown and solve the equation.",
      definition:
        "- Count \\(= P \\times\\) total.\n" +
        "- The probabilities of all the kinds of object add to 1, so the last kind's share is 1 minus the others.\n" +
        "- If one count is given in terms of another (10 more red than black), write the total with the unknown and set up \\(P = \\dfrac{\\text{count}}{\\text{total}}\\).\n" +
        "- Check that every count comes out a whole number.",
      formula: {
        label: "Count from probability",
        latex: "\\text{count} = P(E) \\times \\text{total}",
      },
      authoredExample: {
        prompt: "A bag has red and black balls, with 6 more red than black. P(red) \\(= \\dfrac{2}{3}\\). How many balls are there?",
        steps: [
          "Let black \\(= b\\); red \\(= b + 6\\); total \\(= 2b + 6\\).",
          "\\(\\dfrac{b + 6}{2b + 6} = \\dfrac{2}{3}\\), so \\(3b + 18 = 4b + 12\\) and \\(b = 6\\).",
          "Total \\(= 18\\).",
        ],
        answer: "18 balls",
      },
      selfCheckExample: {
        prompt: "A jar of 36 marbles has blue, green and white ones. P(blue) \\(= \\dfrac{1}{4}\\) and P(green) \\(= \\dfrac{1}{3}\\). How many are white?",
        steps: [
          "P(white) \\(= 1 - \\dfrac{1}{4} - \\dfrac{1}{3} = \\dfrac{5}{12}\\).",
        ],
        answer: "15",
      },
      practiceSet: [
        { prompt: "A bag has 5 red and n green balls; P(green) is twice P(red). Find n.", answer: "10" },
        { prompt: "P(prize) = 0.05 and 600 tickets are sold. How many prizes are there?", answer: "30" },
        { prompt: "A bag of 20 balls gives P(yellow) = 2/5. How many are yellow?", answer: "8" },
      ],
      pyqExampleId: "228ef9a6-8fdf-461f-bd78-33fe231fc247",
      traps: [
        {
          title: "Forgetting the third colour",
          body: "With P(blue) = 1/3 and P(green) = 4/9, white is 1 − 1/3 − 4/9 = 2/9 of the 54 marbles: 12 (board 2024).",
        },
        {
          title: "Leaving the unknown out of the total",
          body: "With 10 more red balls than black and P(red) = 3/5, the total is 2b + 10: b = 20 and 50 balls in all (board 2025 MCQ).",
        },
      ],
    },
  ],
};
