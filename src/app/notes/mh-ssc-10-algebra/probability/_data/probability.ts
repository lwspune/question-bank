import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_PR_PROBABILITY_NOTE: SubtopicNote = {
  subtopicName: "Probability of an Event",
  title: "Finding the Probability of an Event",
  oneLineDefinition:
    "The probability of an event A is the number of sample points in A divided by the number of sample points in the sample space; it always lies from 0 to 1, or 0% to 100%.",
  whyItMatters:
    "84 questions, thirty-four of them from board papers, set in every board year in the bank from 2016 to 2026. The board asked which number cannot be a probability in 2022, 2024 and twice in 2025, a card from a pack of 52 in 2020, 2022, 2024 and 2025, and a two-digit number from 2, 3, 5, 7 and 9 in 2020, 2023 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssapr-formula",
      name: "The probability formula and its range",
      intuition:
        "Probability turns 'how likely' into a number. Count the favourable outcomes, count all the outcomes, and divide.",
      definition:
        "- When the possibility of an expected event is expressed as a number, it is called its **probability**. It is written as a **fraction or a percentage**.\n" +
        "- For a random experiment with sample space \\(S\\) and event \\(A\\): \\(P(A) = \\dfrac{n(A)}{n(S)}\\).\n" +
        "- For any event \\(E\\): \\(0 \\le P(E) \\le 1\\), or \\(0\\% \\le P(E) \\le 100\\%\\). For example, a probability of \\(\\dfrac{1}{4}\\) is written as 25%.\n" +
        "- An event that always happens has probability 1; an event that can never happen has probability 0.\n" +
        "- To compare probabilities given in different forms, write them all as decimals.\n" +
        "- \\(n(S)\\) counts sample points, so it is always a whole number. Given \\(P(A)\\) and \\(n(A)\\), find \\(n(S)\\) by cross-multiplying.",
      formula: {
        label: "Probability of an event A",
        latex: "P(A) = \\frac{n(A)}{n(S)}",
        symbols: [
          { symbol: "\\(n(A)\\)", meaning: "number of sample points in event A" },
          { symbol: "\\(n(S)\\)", meaning: "number of sample points in the sample space" },
        ],
      },
      authoredExample: {
        prompt: "A bag contains 4 balls of the same size: 3 are white and 1 is black. One ball is picked at random. Find the probability of getting a white ball and of getting a black ball.",
        steps: [
          "\\(n(S) = 4\\)",
          "Event A: a white ball. \\(n(A) = 3\\), so \\(P(A) = \\dfrac{n(A)}{n(S)} = \\dfrac{3}{4}\\)",
          "Event B: a black ball. \\(n(B) = 1\\), so \\(P(B) = \\dfrac{n(B)}{n(S)} = \\dfrac{1}{4}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{3}{4}\\), \\(P(B) = \\dfrac{1}{4}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(n(S) = 24\\) and \\(P(A) = \\dfrac{1}{6}\\), find \\(n(A)\\).",
        steps: [
          "\\(P(A) = \\dfrac{n(A)}{n(S)}\\), so \\(\\dfrac{1}{6} = \\dfrac{n(A)}{24}\\)",
          "\\(n(A) = \\dfrac{24}{6}\\)",
        ],
        answer: "\\(n(A) = 4\\)",
      },
      practiceSet: [
        { prompt: "Write the probability \\(\\dfrac{3}{4}\\) as a percentage.", answer: "75%" },
        { prompt: "If \\(n(A) = 3\\) and \\(P(A) = \\dfrac{1}{4}\\), find \\(n(S)\\).", answer: "\\(n(S) = 3 \\times 4 = 12\\)" },
        { prompt: "A card is drawn from cards numbered 1 to 6. Find the probability that its number is greater than 6.", answer: "0 (no card qualifies)" },
        { prompt: "Rohan's chance of success is \\(\\dfrac{3}{5}\\) and Sara's is 0.65. Whose chance is greater?", answer: "Sara's: \\(\\dfrac{3}{5} = 0.60 < 0.65\\)" },
      ],
      pyqExampleId: "68f2a043-c653-47d5-8c03-4416084bb3f0",
      traps: [
        {
          title: "Accepting a probability above 1",
          body: "\\(n(A)\\) can never be more than \\(n(S)\\), so a probability above 1, or above 100%, means a counting mistake. Go back and recount.",
        },
        {
          title: "A fraction for n(S)",
          body: "When \\(n(A) = 2\\) and \\(P(A) = \\dfrac{1}{5}\\), the options \\(\\dfrac{5}{2}\\) and \\(\\dfrac{2}{5}\\) cannot be \\(n(S)\\): a number of sample points is a whole number. Here \\(n(S) = 10\\) (board 2020 and 2023 MCQ).",
        },
        {
          title: "Taking 0 as a natural number",
          body: "On cards bearing 0 to 5, a natural number is 1 to 5 (probability \\(\\dfrac{5}{6}\\)), but a whole number is any of them (probability 1). Board 2026 asked both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-coin-die",
      name: "Coins and a die",
      intuition:
        "Write the sample space first, then the event in braces, then the formula. The same three lines win the marks every time.",
      definition:
        "- **One coin:** \\(S = \\{H, T\\}\\). **Two coins:** \\(S = \\{HH, HT, TH, TT\\}\\).\n" +
        "- **One die:** \\(S = \\{1, 2, 3, 4, 5, 6\\}\\). Prime numbers 2, 3, 5; even 2, 4, 6; odd 1, 3, 5; perfect squares 1 and 4.\n" +
        "- **One coin and one die:** \\(S = \\{H1, \\ldots, H6, T1, \\ldots, T6\\}\\), \\(n(S) = 12\\).\n" +
        "- If a die bears letters or numbers other than 1 to 6, the outcomes are its six **faces**: a letter printed on two faces has 2 favourable outcomes.\n" +
        "- Layout of the answer: \\(S\\) and \\(n(S)\\), the event and \\(n(A)\\), then \\(P(A) = \\dfrac{n(A)}{n(S)}\\) with the numbers.",
      formula: {
        label: "Probability of an event A",
        latex: "P(A) = \\frac{n(A)}{n(S)}",
      },
      authoredExample: {
        prompt: "One die is rolled. Find the probability that the number on the upper face is (i) a multiple of 3, (ii) less than 5.",
        steps: [
          "\\(S = \\{1, 2, 3, 4, 5, 6\\}\\), \\(n(S) = 6\\)",
          "(i) \\(A = \\{3, 6\\}\\), \\(n(A) = 2\\), so \\(P(A) = \\dfrac{2}{6} = \\dfrac{1}{3}\\)",
          "(ii) \\(B = \\{1, 2, 3, 4\\}\\), \\(n(B) = 4\\), so \\(P(B) = \\dfrac{4}{6} = \\dfrac{2}{3}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{1}{3}\\), \\(P(B) = \\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Two coins are tossed. Find the probability of getting exactly one head.",
        steps: [
          "\\(S = \\{HH, HT, TH, TT\\}\\), \\(n(S) = 4\\)",
          "\\(A = \\{HT, TH\\}\\), \\(n(A) = 2\\)",
          "\\(P(A) = \\dfrac{2}{4}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "One coin is tossed. Find the probability of getting a head.", answer: "\\(\\dfrac{1}{2}\\)" },
        { prompt: "One die is rolled. Find the probability of an even number.", answer: "\\(\\dfrac{3}{6} = \\dfrac{1}{2}\\)" },
        { prompt: "A die has the numbers 1, 1, 2, 3, 3, 3 on its faces. It is rolled once. Find the probability that 3 appears.", answer: "\\(\\dfrac{3}{6} = \\dfrac{1}{2}\\)" },
        { prompt: "Two coins are tossed. Find the probability of getting no tail.", answer: "\\(\\{HH\\}\\): \\(\\dfrac{1}{4}\\)" },
      ],
      pyqExampleId: "9d069123-2e6e-4ccc-8d8f-47f9ae90c60d",
      traps: [
        {
          title: "Counting letters instead of faces",
          body: "A die with faces A, B, C, D, E, A gives \\(P(\\text{A}) = \\dfrac{2}{6} = \\dfrac{1}{3}\\), not \\(\\dfrac{1}{5}\\). There are six faces, and two of them carry A (Problem Set 5).",
        },
        {
          title: "Leaving 1 out of the perfect squares",
          body: "\\(1 = 1^2\\), so the perfect squares on a die are 1 and 4, and \\(P = \\dfrac{2}{6} = \\dfrac{1}{3}\\) (board 2016 and 2018).",
        },
        {
          title: "Eight outcomes for a coin and a die",
          body: "Each of the 6 numbers pairs with H and with T, so \\(n(S) = 6 \\times 2 = 12\\), not \\(6 + 2 = 8\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-two-dice-probability",
      name: "Probability with two dice",
      intuition:
        "With two dice the bottom of the fraction is always 36. All the work is in counting the pairs that fit.",
      definition:
        "- \\(n(S) = 36\\): the ordered pairs \\((1, 1)\\) to \\((6, 6)\\). A die rolled twice gives the same 36 pairs.\n" +
        "- 'At least 10' means a sum of 10, 11 or 12; 'minimum 10' means the same.\n" +
        "- A sum above 12 is impossible: its probability is 0.\n" +
        "- Of the 36 pairs, 6 have equal digits; the other 30 split equally between 'first digit greater' and 'second digit greater'.\n" +
        "- Reduce the fraction at the end: \\(\\dfrac{6}{36} = \\dfrac{1}{6}\\).",
      formula: {
        label: "Two dice",
        latex: "P(A) = \\frac{n(A)}{36}",
      },
      authoredExample: {
        prompt: "Two dice are rolled. Find the probability that (i) the sum of the digits is 7, (ii) both dice show the same digit.",
        steps: [
          "\\(n(S) = 36\\)",
          "(i) \\(A = \\{(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)\\}\\), \\(n(A) = 6\\), \\(P(A) = \\dfrac{6}{36} = \\dfrac{1}{6}\\)",
          "(ii) \\(B = \\{(1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6)\\}\\), \\(n(B) = 6\\), \\(P(B) = \\dfrac{6}{36} = \\dfrac{1}{6}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{1}{6}\\), \\(P(B) = \\dfrac{1}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Two dice are rolled. Find the probability that the product of the digits is 12.",
        steps: [
          "\\(12 = 2 \\times 6 = 3 \\times 4\\), each in either order.",
          "\\(A = \\{(2, 6), (3, 4), (4, 3), (6, 2)\\}\\), \\(n(A) = 4\\)",
          "\\(P(A) = \\dfrac{4}{36}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{1}{9}\\)",
      },
      practiceSet: [
        { prompt: "Two dice are rolled. Find the probability that the sum is 2.", answer: "\\(\\dfrac{1}{36}\\)" },
        { prompt: "Two dice are rolled. Find the probability that both digits are odd.", answer: "\\(\\dfrac{9}{36} = \\dfrac{1}{4}\\)" },
        { prompt: "Two dice are rolled. Find the probability that the first die shows 5.", answer: "\\(\\dfrac{6}{36} = \\dfrac{1}{6}\\)" },
        { prompt: "Two dice are rolled. Find the probability that the sum is at least 2.", answer: "1 (every pair has a sum of 2 or more)" },
      ],
      pyqExampleId: "9e59ff62-6b5c-402e-8ab3-dd7633177eab",
      traps: [
        {
          title: "'At least 10' without 10",
          body: "At least 10 includes 10: the pairs are (4, 6), (5, 5), (6, 4), (5, 6), (6, 5), (6, 6), so \\(P = \\dfrac{6}{36} = \\dfrac{1}{6}\\) (Practice Set 5.4).",
        },
        {
          title: "Counting (0, 0) twice",
          body: "A die with faces 0 to 5 rolled twice: the product is zero when either roll is 0. 6 pairs start with 0 and 6 end with 0, but (0, 0) is in both, so \\(n(A) = 11\\) and \\(P = \\dfrac{11}{36}\\) (Problem Set 5).",
        },
        {
          title: "An impossible sum given a non-zero answer",
          body: "A sum of 33 on two dice cannot happen, so \\(P = \\dfrac{0}{36} = 0\\). Write the event as \\(\\phi\\) first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssapr-cards",
      name: "A card from a pack of 52 playing cards",
      intuition:
        "Every card question is the same fraction with 52 at the bottom. Know how many cards of each kind the pack holds.",
      definition:
        "- A pack has **52** cards in 4 sets: **hearts and diamonds** (red), **clubs and spades** (black), 13 cards in each set.\n" +
        "- Each set has King, Queen, Jack, 10, 9, 8, 7, 6, 5, 4, 3, 2 and Ace.\n" +
        "- **Face cards** are King, Queen and Jack: 4 of each, 12 in all. An Ace is not a face card.\n" +
        "- 'Well shuffled' and 'at random' tell you every card is equally likely, so \\(n(S) = 52\\).",
      table: {
        columns: ["Card drawn", "n(A)", "P(A)"],
        rows: [
          {
            cells: ["A red card", "26", "\\(\\dfrac{26}{52} = \\dfrac{1}{2}\\)"],
            pyqExampleId: "e38e1d0c-fbf5-43b6-9209-16b3176693be",
            noteAmber: "Board 2020 asked for a red card.",
          },
          { cells: ["A black card", "26", "\\(\\dfrac{1}{2}\\)"] },
          {
            cells: ["A card of one set (a spade, a heart, ...)", "13", "\\(\\dfrac{13}{52} = \\dfrac{1}{4}\\)"],
            pyqExampleId: "189dcb1b-8f37-4231-a689-237594765c82",
            noteAmber: "Board 2022 asked for an ace and a spade.",
          },
          { cells: ["An ace (or a King, or any one name)", "4", "\\(\\dfrac{4}{52} = \\dfrac{1}{13}\\)"] },
          {
            cells: ["A face card", "12", "\\(\\dfrac{12}{52} = \\dfrac{3}{13}\\)"],
            pyqExampleId: "97763d24-c802-434b-b37e-4a6d9255c0ba",
            noteAmber: "Board 2024 asked for a face card.",
          },
          { cells: ["A red face card", "6", "\\(\\dfrac{6}{52} = \\dfrac{3}{26}\\)"] },
          { cells: ["One named card (the ace of spades)", "1", "\\(\\dfrac{1}{52}\\)"] },
        ],
        caption: "Always write \\(n(S) = 52\\) first, then \\(n(A)\\), then the fraction in its lowest terms.",
      },
      selfCheckExample: {
        prompt: "A card is drawn from a well shuffled pack of 52 playing cards. Find the probability that it is a black king.",
        steps: [
          "\\(n(S) = 52\\)",
          "Black kings: the king of clubs and the king of spades, so \\(n(A) = 2\\).",
          "\\(P(A) = \\dfrac{2}{52}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{1}{26}\\)",
      },
      practiceSet: [
        { prompt: "A card is drawn from a pack of 52. Find the probability that it is a diamond.", answer: "\\(\\dfrac{13}{52} = \\dfrac{1}{4}\\)" },
        { prompt: "A card is drawn from a pack of 52. Find the probability that it is a jack.", answer: "\\(\\dfrac{4}{52} = \\dfrac{1}{13}\\)" },
        { prompt: "A card is drawn from a pack of 52. Find the probability that it is a black face card.", answer: "\\(\\dfrac{6}{52} = \\dfrac{3}{26}\\)" },
        { prompt: "A card is drawn from a pack of 52. Find the probability that it is not a face card.", answer: "\\(\\dfrac{40}{52} = \\dfrac{10}{13}\\)" },
      ],
      pyqExampleId: "bc2ba7fb-8884-488d-9f8d-b600ad918bee",
      traps: [
        {
          title: "Counting the aces as face cards",
          body: "Only King, Queen and Jack are face cards, so a pack has 12 of them, not 16.",
        },
        {
          title: "Mixing up the colours of the sets",
          body: "Hearts and diamonds are red; clubs and spades are black. A 'red card' question counts 13 hearts and 13 diamonds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-counting-objects",
      name: "Balls, pens, tickets, letters and people",
      intuition:
        "When things come in groups, the sample space is everything put together, and the event is the groups that fit the condition.",
      definition:
        "- \\(n(S)\\) is the **total** of all the groups: 2 red, 3 blue and 4 green balloons make \\(n(S) = 9\\).\n" +
        "- 'Not red' is every group except red; 'either red or white' adds those two groups.\n" +
        "- Tickets numbered 1 to \\(N\\): \\(n(S) = N\\); count the multiples, squares or primes carefully. 1 is a complete square but not a prime.\n" +
        "- Cards bearing the letters of a word: one card for each letter, so a repeated letter is counted as often as it appears.\n" +
        "- Out of a group, 'the remaining' members are total minus the given number.",
      formula: {
        label: "Objects in groups",
        latex: "n(S) = \\text{sum of all the groups}, \\qquad P(A) = \\frac{\\text{number in the groups that fit}}{n(S)}",
      },
      authoredExample: {
        prompt: "A box contains 4 mango, 7 orange and 9 lemon toffees. One toffee is taken at random. Find the probability that it is (i) an orange toffee, (ii) not a lemon toffee.",
        steps: [
          "\\(n(S) = 4 + 7 + 9 = 20\\)",
          "(i) \\(n(A) = 7\\), so \\(P(A) = \\dfrac{7}{20}\\)",
          "(ii) Not lemon means mango or orange: \\(n(B) = 4 + 7 = 11\\), so \\(P(B) = \\dfrac{11}{20}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{7}{20}\\), \\(P(B) = \\dfrac{11}{20}\\)",
      },
      selfCheckExample: {
        prompt: "Each card bears one letter of the word 'BANANA'. One card is drawn at random. Find the probability that it bears the letter A.",
        steps: [
          "One card for each letter: B, A, N, A, N, A, so \\(n(S) = 6\\).",
          "A appears 3 times, so \\(n(A) = 3\\).",
          "\\(P(A) = \\dfrac{3}{6}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Tickets numbered 1 to 25 are in a box. Find the probability that a ticket drawn shows a multiple of 4.", answer: "\\(\\{4, 8, 12, 16, 20, 24\\}\\): \\(\\dfrac{6}{25}\\)" },
        { prompt: "Each of 26 cards bears one letter of the English alphabet. Find the probability that a card drawn is a consonant.", answer: "\\(\\dfrac{21}{26}\\)" },
        { prompt: "Out of 60 students, 45 travel by bus and the rest walk. Find the probability that a student chosen at random walks.", answer: "\\(\\dfrac{15}{60} = \\dfrac{1}{4}\\)" },
        { prompt: "A bag has 4 red, 4 white and 4 green balls. Find the probability that a ball drawn is not green.", answer: "\\(\\dfrac{8}{12} = \\dfrac{2}{3}\\)" },
      ],
      pyqExampleId: "5c062112-8549-40f6-be27-3fcd5566b72b",
      traps: [
        {
          title: "Copying a misprinted answer",
          body: "For 2 red, 3 blue and 4 green balloons, a red balloon has \\(P = \\dfrac{2}{9}\\). The answers printed at the back of the book give \\(\\dfrac{4}{9}\\) here, which is a misprint: red, blue and green must add up to 1.",
        },
        {
          title: "Counting a repeated letter once",
          body: "'mathematics' has 11 letters and m appears twice, so \\(P(m) = \\dfrac{2}{11}\\) (Problem Set 5).",
        },
        {
          title: "Taking 1 as prime",
          body: "From 1 to 100 there are 25 primes, so \\(P = \\dfrac{25}{100} = \\dfrac{1}{4}\\). 1 is not prime; 2 is the only even prime.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-numbers-committees",
      name: "Two-digit numbers and committees",
      intuition:
        "First build the full list of numbers or committees as in the sample space page, then pick out the ones that fit and divide.",
      definition:
        "- List the sample space tens digit by tens digit; never put 0 in the tens place.\n" +
        "- **Odd or even** is decided by the units digit alone. A number is a **multiple of 5** when its units digit is 0 or 5.\n" +
        "- A two-digit **multiple of 11** has both digits the same (11, 22, ...), so it needs repetition to be allowed.\n" +
        "- For **prime** numbers, test each listed number: 21 \\(= 3 \\times 7\\) and 33 \\(= 3 \\times 11\\) are not prime.\n" +
        "- For a **committee**, list every pair once (\\(B_1G_1\\) is the same as \\(G_1B_1\\)), then count the pairs that fit the condition.",
      formula: {
        label: "Probability of an event A",
        latex: "P(A) = \\frac{n(A)}{n(S)}",
      },
      authoredExample: {
        prompt: "A two-digit number is formed from the digits 1, 4, 6 and 8 without repetition. Find the probability that the number is (i) even, (ii) greater than 60.",
        steps: [
          "\\(S = \\{14, 16, 18, 41, 46, 48, 61, 64, 68, 81, 84, 86\\}\\), \\(n(S) = 12\\)",
          "(i) Even: units digit 4, 6 or 8. \\(A = \\{14, 16, 18, 46, 48, 64, 68, 84, 86\\}\\), \\(n(A) = 9\\), \\(P(A) = \\dfrac{9}{12} = \\dfrac{3}{4}\\)",
          "(ii) Greater than 60: \\(B = \\{61, 64, 68, 81, 84, 86\\}\\), \\(n(B) = 6\\), \\(P(B) = \\dfrac{6}{12} = \\dfrac{1}{2}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{3}{4}\\), \\(P(B) = \\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "A two-digit number is formed from the digits 1, 2 and 3, repetition allowed. Find the probability that it is a multiple of 3.",
        steps: [
          "\\(S = \\{11, 12, 13, 21, 22, 23, 31, 32, 33\\}\\), \\(n(S) = 9\\)",
          "\\(A = \\{12, 21, 33\\}\\), \\(n(A) = 3\\)",
          "\\(P(A) = \\dfrac{3}{9}\\)",
        ],
        answer: "\\(P(A) = \\dfrac{1}{3}\\)",
      },
      practiceSet: [
        { prompt: "A committee of two is formed from two men \\(M_1, M_2\\) and two women \\(W_1, W_2\\). Find the probability that both members are women.", answer: "\\(n(S) = 6\\), only \\(W_1W_2\\): \\(\\dfrac{1}{6}\\)" },
        { prompt: "A committee of two is formed from 4 boys and 1 girl. Find the probability that the girl is in it.", answer: "\\(n(S) = 10\\), 4 committees have the girl: \\(\\dfrac{4}{10} = \\dfrac{2}{5}\\)" },
        { prompt: "A two-digit number is formed from 1, 2, 3 and 4 without repetition. Find the probability that it is odd.", answer: "\\(n(S) = 12\\), odd ones end in 1 or 3: \\(\\dfrac{6}{12} = \\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "70ebc351-2c6c-4f5b-abdf-54f8d4f9625a",
      traps: [
        {
          title: "Letting 21 or 33 count as prime",
          body: "From the digits 0, 1, 2, 3, 4 with repetition, the primes are 11, 13, 23, 31, 41, 43: six of the 20 numbers, \\(P = \\dfrac{3}{10}\\) (Problem Set 5).",
        },
        {
          title: "Giving a count with no list",
          body: "The book writes out every committee (\\(B_1B_2, B_1G_1, \\ldots\\)) and every number before it counts them. Write the list too: the event is then read straight off it, and a missed or doubled committee shows at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-unknown",
      name: "Unknown counts, races and areas",
      intuition:
        "Sometimes the probability is given and a count is missing, or the outcomes are points of a region rather than a list. The formula still holds: favourable over total.",
      definition:
        "- **A missing count:** call it \\(x\\), write each probability with \\(x\\), and use the condition given. Two events from the same sample space share \\(n(S)\\), so the ratio of their probabilities is the ratio of their counts.\n" +
        "- **A race between three:** the board's 2016 and 2017 questions gave \\(P(A) + P(B) + P(C) = 1\\). Write each probability in terms of the smallest one, add, and solve. The present book has no such problem, so give it little time.\n" +
        "- **Area:** when an object falls anywhere in a region, \\(P = \\dfrac{\\text{area of the favourable part}}{\\text{area of the whole region}}\\) (the garden and lake problem in Problem Set 5).",
      formula: {
        label: "Ratio of probabilities",
        latex: "\\frac{P(A)}{P(B)} = \\frac{n(A)}{n(B)}",
      },
      authoredExample: {
        prompt: "A bag contains 6 green balls and some yellow balls. The probabilities of drawing a green ball and a yellow ball are in the ratio \\(3 : 4\\). Find the number of yellow balls.",
        steps: [
          "Let the number of yellow balls be \\(y\\); \\(n(S) = 6 + y\\).",
          "\\(P(\\text{green}) = \\dfrac{6}{6 + y}\\), \\(P(\\text{yellow}) = \\dfrac{y}{6 + y}\\)",
          "\\(\\dfrac{6}{y} = \\dfrac{3}{4}\\), so \\(3y = 24\\)",
        ],
        answer: "\\(y = 8\\) yellow balls",
      },
      selfCheckExample: {
        prompt: "A square board of side 20 cm has a circle of radius 7 cm painted on it. A dart hits the board at a random point. Find the probability that it lands inside the circle. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Area of the board \\(= 20 \\times 20 = 400\\) sq.cm",
          "Area of the circle \\(= \\dfrac{22}{7} \\times 7 \\times 7 = 154\\) sq.cm",
          "\\(P = \\dfrac{154}{400}\\)",
        ],
        answer: "\\(P = \\dfrac{77}{200}\\)",
      },
      practiceSet: [
        { prompt: "In a race of three runners X, Y and Z, \\(P(X) = 2P(Y)\\), \\(P(Y) = P(Z)\\) and \\(P(X) + P(Y) + P(Z) = 1\\). Find \\(P(X)\\).", answer: "\\(2p + p + p = 1\\), \\(p = \\dfrac{1}{4}\\), so \\(P(X) = \\dfrac{1}{2}\\)" },
        { prompt: "A bag has 10 red balls and some blue balls. The probability of drawing a blue ball is \\(\\dfrac{1}{3}\\). Find the number of blue balls.", answer: "\\(\\dfrac{b}{10 + b} = \\dfrac{1}{3}\\), \\(b = 5\\)" },
        { prompt: "A field 40 m by 25 m has a square pond of side 10 m. A ball falls at a random point of the field. Find the probability that it falls in the pond.", answer: "\\(\\dfrac{100}{1000} = \\dfrac{1}{10}\\)" },
      ],
      pyqExampleId: "395ae064-aacc-48d3-8e36-ee6b7fa1b931",
      traps: [
        {
          title: "Getting the race ratio wrong",
          body: "If A is twice as likely as B and B is twice as likely as C, the ratio is \\(4 : 2 : 1\\), so \\(P(C) = \\dfrac{1}{7}\\), \\(P(B) = \\dfrac{2}{7}\\), \\(P(A) = \\dfrac{4}{7}\\) (board 2016 and 2017).",
        },
        {
          title: "Using the diameter as the radius",
          body: "A lake of diameter 14 m has radius 7 m, area 154 sq.m. In a 77 m by 50 m garden, \\(P = \\dfrac{154}{3850} = \\dfrac{1}{25}\\).",
        },
      ],
    },
  ],
};
