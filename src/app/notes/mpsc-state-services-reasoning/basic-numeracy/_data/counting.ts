import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BN_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting and Probability",
  title: "Counting and Probability",
  oneLineDefinition:
    "Count choices by multiplying, arrangements and selections by their formulas, probabilities as a ratio of counts, and overlapping groups by taking out what was counted twice.",
  whyItMatters:
    "Sixteen questions in the bank: nine on arrangements and selections, four on drawing balls from a bag, and three on sets, a ring of stones and a shortest round trip.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsbnco-count",
      name: "Arrangements and selections",
      intuition:
        "When order matters you are arranging (क्रमचय); when it does not, you are selecting (संयोग). Choices made one after another multiply.",
      definition:
        "1. **Multiplication rule:** if one step has m ways and the next has n ways, both together have m × n ways.\n" +
        "2. **Arrangements** of r things from n: nPr = n!/(n − r)!.\n" +
        "3. **Selections** of r things from n: nCr = n!/(r!(n − r)!).\n" +
        "4. **From separate groups**, multiply the selections; for **'at least'**, add the separate cases.\n" +
        "- **Digits with a condition:** fill the restricted place first (the last digit for 'even' or 'divisible by 5'), then the rest.\n" +
        "- n items, each with k choices including 'leave it', give kⁿ ways; subtract 1 to leave out doing nothing at all.",
      authoredExample: {
        prompt: "A team of 4 is chosen from 7 boys and 4 girls, with exactly 2 girls. In how many ways can this be done?",
        steps: [
          "2 boys from 7: 7C2 = 21.",
          "2 girls from 4: 4C2 = 6.",
          "The two choices together: 21 × 6.",
        ],
        answer: "126",
      },
      selfCheckExample: {
        prompt: "How many even 3-digit numbers with no repeated digit can be made from 1, 2, 4, 6, 8?",
        steps: ["The last digit is 2, 4, 6 or 8: 4 ways.", "The other two places: 4 × 3 = 12 ways."],
        answer: "48",
      },
      practiceSet: [
        { prompt: "10 trains run between two towns. In how many ways can you go and come back on a different train?", answer: "90", method: "10 × 9." },
        { prompt: "In how many ways can 3 friends be picked from 8?", answer: "56", method: "8C3 = 8 × 7 × 6 ÷ 6." },
      ],
      pyqExampleId: "d128ed78-07b2-400b-abae-a7bc997279e2",
      traps: [
        {
          title: "Arranging when you should select",
          body: "A committee or team has no order. Use nCr; nPr counts each team several times over.",
        },
        {
          title: "Multiplying the 'at least' cases",
          body: "'At least 6' means exactly 6 OR exactly 7. Work out each case and add them; multiplying them counts nonsense.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnco-prob",
      name: "Probability of drawing balls",
      intuition:
        "Probability (संभाव्यता) is the share of all equally likely outcomes that you want. Count both the same way, usually with combinations.",
      definition:
        "1. **P = favourable outcomes ÷ total outcomes.**\n" +
        "2. Drawing r balls at once: total = nCr; favourable = the product of the choices from each colour.\n" +
        "3. **'None of a colour':** draw all r balls from the other colours.\n" +
        "4. **P(not A) = 1 − P(A).**\n" +
        "- A probability always lies between 0 and 1; check the answer against that.",
      authoredExample: {
        prompt: "A bag has 4 red and 5 black balls. Two are drawn at random. What is the probability that both are black?",
        steps: [
          "Total: 9C2 = 36.",
          "Both black: 5C2 = 10.",
          "10/36 in lowest terms.",
        ],
        answer: "5/18",
      },
      selfCheckExample: {
        prompt: "A bag has 3 white and 2 green balls. Two are drawn. What is the probability of one of each colour?",
        steps: ["Total: 5C2 = 10.", "One white and one green: 3 × 2 = 6."],
        answer: "3/5",
      },
      practiceSet: [
        { prompt: "A die is rolled. What is the probability of a number greater than 4?", answer: "1/3", method: "5 or 6: 2 of 6 outcomes." },
        { prompt: "Two coins are tossed. What is the probability of at least one head?", answer: "3/4", method: "1 − P(two tails) = 1 − 1/4." },
      ],
      pyqExampleId: "cdcd1de6-218d-44f0-8b75-224444cef601",
      traps: [
        {
          title: "Order counted on one side only",
          body: "If the total counts unordered draws (nCr), the favourable count must too. Mixing arrangements with selections gives a wrong ratio.",
        },
        {
          title: "Counting balls, not draws",
          body: "With three balls drawn, the total is nC3, not n. Divide by the number of possible draws.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnco-sets",
      name: "Sets, cycles and shortest routes",
      intuition:
        "Overlapping groups are counted once each; positions on a ring repeat after one full round; a short round trip is found by trying each order of stops.",
      definition:
        "1. **Two groups:** at least one = A + B − both; neither = total − at least one.\n" +
        "2. **Only A** = A − both.\n" +
        "3. **A ring of n positions:** moving k places forward from p lands on p + k, minus n each time it passes n.\n" +
        "4. **Shortest round trip** through three stops: list the orders (each order and its reverse are the same trip), add the legs, take the least.\n" +
        "- Draw the two circles of a Venn diagram and fill the overlap first.",
      authoredExample: {
        prompt: "Of 300 people, 140 read paper X, 120 read paper Y and 50 read both. How many read neither?",
        steps: [
          "At least one: 140 + 120 − 50 = 210.",
          "Neither: 300 − 210.",
        ],
        answer: "90",
      },
      selfCheckExample: {
        prompt: "Ten stones in a ring are numbered 1 to 10. A frog starts on stone 3 and jumps 4 stones forward each time. Where is it after three jumps?",
        steps: ["3 + 12 = 15.", "Past 10, take off 10."],
        answer: "Stone 5",
      },
      practiceSet: [
        { prompt: "In a class of 50, 30 play cricket, 25 play football and 10 play both. How many play only football?", answer: "15", method: "25 − 10." },
        {
          prompt: "Roads: H to A 5 km, H to B 7 km, H to C 6 km, A to B 4 km, B to C 3 km, A to C 8 km. What is the shortest trip from H through A, B and C and back to H?",
          answer: "18 km",
          method: "H-A-B-C-H = 5 + 4 + 3 + 6 = 18; the other two orders give 23 and 25.",
        },
      ],
      pyqExampleId: "ed038d51-c556-4ef6-8f11-5d306f153cc2",
      traps: [
        {
          title: "Counting the overlap twice",
          body: "Those in both groups are already inside A and inside B. Subtract them once before you subtract from the total.",
        },
        {
          title: "Trying only the first order",
          body: "The order that looks natural is not always shortest. Add up every distinct order before choosing.",
        },
      ],
    },
  ],
};
