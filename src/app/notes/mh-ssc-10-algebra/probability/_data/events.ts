import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_PR_EVENTS_NOTE: SubtopicNote = {
  subtopicName: "Sample Space and Events",
  title: "Random Experiments, Sample Space and Events",
  oneLineDefinition:
    "The sample space S is the set of all possible outcomes of a random experiment, and an event is the set of outcomes that satisfy a given condition, so every event is a subset of S.",
  whyItMatters:
    "36 questions, seventeen of them from board papers. Two coins tossed together came in 2017, 2019, 2022, 2024, 2025 and twice in 2026, asking for S, n(S) and events such as at least one head. The board also set a committee of two in 2023, two-digit numbers from 2, 3 and 5 in 2024, and two dice with an impossible event in 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssapr-sample-space",
      name: "Random experiment, outcome and sample space",
      intuition:
        "Before you toss a coin you know it will show head or tail, but you cannot say which. Writing down every result that can happen, as a set, gives the sample space.",
      definition:
        "- A **random experiment** is one in which all possible results are known in advance, none of them can be predicted with certainty, and each result has an equal possibility.\n" +
        "- The result of a random experiment is an **outcome**. Outcomes are **equally likely** when none occurs in preference to the others; we take coins and dice to be fair (unbiased).\n" +
        "- The set of all possible outcomes is the **sample space**, written \\(S\\) (or \\(\\Omega\\)). Each element of \\(S\\) is a **sample point**, and the number of sample points is \\(n(S)\\).\n" +
        "- Tossing one coin twice gives the same sample space as tossing two coins together; rolling one die twice gives the same sample space as rolling two dice.\n" +
        "- **A pack of playing cards** has 52 cards in 4 sets (heart, diamond, club, spade) of 13 each: King, Queen, Jack, 10, 9, 8, 7, 6, 5, 4, 3, 2 and Ace. Hearts and diamonds are the 26 red cards, clubs and spades the 26 black cards. King, Queen and Jack are **face cards**: 12 in all.",
      table: {
        columns: ["Random experiment", "Sample space S", "n(S)"],
        rows: [
          {
            cells: ["One coin is tossed", "\\(\\{H, T\\}\\)", "2"],
            pyqExampleId: "e850e0e9-d8b3-443c-8f3c-f385ab786bf7",
            noteAmber: "Board 2023 asked this as a one-mark item.",
          },
          {
            cells: ["Two coins are tossed (or one coin twice)", "\\(\\{HH, HT, TH, TT\\}\\)", "4"],
            noteAmber: "HT and TH are different outcomes: the first coin shows head in one and tail in the other.",
          },
          {
            cells: ["Three coins are tossed", "\\(\\{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\\}\\)", "8"],
          },
          {
            cells: ["A die is thrown", "\\(\\{1, 2, 3, 4, 5, 6\\}\\)", "6"],
            pyqExampleId: "e4e6ae3e-127d-4d6c-86c7-830a6a32b7cf",
            noteAmber: "Board 2024 asked for this sample space.",
          },
          {
            cells: ["Two dice are thrown (or one die twice)", "\\(\\{(1, 1), (1, 2), \\ldots, (6, 6)\\}\\)", "36"],
          },
          {
            cells: ["One coin and one die are thrown", "\\(\\{H1, H2, \\ldots, H6, T1, T2, \\ldots, T6\\}\\)", "12"],
          },
          {
            cells: ["A card is drawn from cards numbered 1 to 25", "\\(\\{1, 2, 3, \\ldots, 25\\}\\)", "25"],
          },
          {
            cells: ["A card is drawn from a well shuffled pack of playing cards", "The 52 cards: 13 of each set", "52"],
          },
          {
            cells: ["A day of the week is selected", "\\(\\{\\text{Sunday}, \\text{Monday}, \\ldots, \\text{Saturday}\\}\\)", "7"],
            pyqExampleId: "54892a07-9345-4704-b7ed-4e97823721da",
            noteAmber: "Board 2016 asked for this sample space.",
          },
        ],
        caption: "Write S in braces and then n(S): a board question that asks for both gives a mark to each.",
      },
      selfCheckExample: {
        prompt: "One card is drawn at random from cards numbered 5 to 14. Write the sample space \\(S\\) and \\(n(S)\\).",
        steps: [
          "\\(S = \\{5, 6, 7, 8, 9, 10, 11, 12, 13, 14\\}\\)",
          "Count from 5 to 14, both included: \\(14 - 5 + 1 = 10\\)",
        ],
        answer: "\\(n(S) = 10\\)",
      },
      practiceSet: [
        { prompt: "How many sample points are there when three coins are tossed?", answer: "8" },
        { prompt: "One coin and one die are thrown together. Find \\(n(S)\\).", answer: "\\(6 \\times 2 = 12\\)" },
        { prompt: "How many face cards are there in a pack of 52 playing cards?", answer: "12 (a King, a Queen and a Jack in each of the 4 sets)" },
        { prompt: "Each of the numbers 21 to 40 is written on a card and one card is chosen. How many possibilities are there?", answer: "\\(40 - 21 + 1 = 20\\)" },
        { prompt: "A spinner's disc has 5 equal parts coloured red, white, blue, pink and black. Write \\(S\\) for one spin.", answer: "\\(S = \\{\\text{red}, \\text{white}, \\text{blue}, \\text{pink}, \\text{black}\\}\\), \\(n(S) = 5\\)" },
      ],
      pyqExampleId: "352db2fc-b55d-4a0d-b004-7679a80e88c4",
      traps: [
        {
          title: "Counting a range by subtracting only",
          body: "Cards numbered 10 to 20 give \\(20 - 10 + 1 = 11\\) possibilities, not 10. Both end numbers are on cards, so add 1.",
        },
        {
          title: "Writing HT and TH as one outcome",
          body: "With two coins, head on the first and tail on the second (HT) is not the same as TH. The sample space has 4 points, not 3.",
        },
        {
          title: "Stopping at S",
          body: "When the question says 'write S and n(S)', the count is a separate step. Write \\(n(S)\\) on its own line after the set.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-listing",
      name: "Listing outcomes: two-digit numbers and committees",
      intuition:
        "When the outcomes are numbers or groups of people, build the list in a fixed order so that nothing is missed and nothing is written twice.",
      definition:
        "- **Two-digit numbers from given digits:** fix the tens digit, then write every units digit that may go with it, then move to the next tens digit.\n" +
        "- **Without repetition**, a digit is used at most once in a number (no 33). **With repetition allowed**, numbers such as 11 and 22 are included.\n" +
        "- **0 can never be the tens digit**: 05 is not a two-digit number.\n" +
        "- **Committees:** name the people as the book does (\\(B_1, B_2\\) for boys, \\(G_1, G_2\\) for girls). A committee is decided by who is in it, not by the order, so \\(B_1G_1\\) and \\(G_1B_1\\) are the **same** committee.\n" +
        "- Check the count of a number list: (choices for the tens digit) times (choices for the units digit).",
      formula: {
        label: "Count check for two-digit numbers",
        latex: "n(S) = (\\text{choices for tens digit}) \\times (\\text{choices for units digit})",
      },
      authoredExample: {
        prompt: "Two-digit numbers are formed from the digits 4, 6, 8 and 9 without repeating a digit. Write the sample space \\(S\\) and \\(n(S)\\).",
        steps: [
          "Tens digit 4: 46, 48, 49",
          "Tens digit 6: 64, 68, 69",
          "Tens digit 8: 84, 86, 89",
          "Tens digit 9: 94, 96, 98",
          "\\(S = \\{46, 48, 49, 64, 68, 69, 84, 86, 89, 94, 96, 98\\}\\)",
          "Check: 4 choices for the tens digit and 3 left for the units digit, \\(4 \\times 3 = 12\\)",
        ],
        answer: "\\(n(S) = 12\\)",
      },
      selfCheckExample: {
        prompt: "Two-digit numbers are formed from the digits 0, 3 and 7 without repeating a digit. Write \\(S\\) and \\(n(S)\\).",
        steps: [
          "The tens digit cannot be 0, so it is 3 or 7.",
          "Tens digit 3: 30, 37. Tens digit 7: 70, 73.",
          "\\(S = \\{30, 37, 70, 73\\}\\)",
        ],
        answer: "\\(n(S) = 4\\)",
      },
      practiceSet: [
        { prompt: "A committee of two is chosen from three people P, Q and R. Write \\(S\\).", answer: "\\(S = \\{PQ, PR, QR\\}\\), \\(n(S) = 3\\)" },
        { prompt: "Two-digit numbers are formed from the digits 1 and 6, repetition allowed. Write \\(S\\).", answer: "\\(S = \\{11, 16, 61, 66\\}\\), \\(n(S) = 4\\)" },
        { prompt: "A committee of two is chosen from four boys \\(B_1, B_2, B_3, B_4\\). Find \\(n(S)\\).", answer: "\\(\\{B_1B_2, B_1B_3, B_1B_4, B_2B_3, B_2B_4, B_3B_4\\}\\), so \\(n(S) = 6\\)" },
        { prompt: "How many two-digit numbers can be formed from the digits 1, 3, 5, 7 and 9 without repeating a digit?", answer: "\\(5 \\times 4 = 20\\)" },
      ],
      pyqExampleId: "8e103591-ca10-44d6-bcbe-593c4b81ffed",
      traps: [
        {
          title: "Putting 0 in the tens place",
          body: "From the digits 0, 1, 2, 3, 4, 5 without repetition the tens digit has only 5 choices, so there are \\(5 \\times 5 = 25\\) numbers (Practice Set 5.3), not 30.",
        },
        {
          title: "Writing the same committee twice",
          body: "\\(B_1G_2\\) and \\(G_2B_1\\) are one committee. From 3 boys and 2 girls there are 10 committees of two, not 20.",
        },
        {
          title: "Ignoring 'without repetition'",
          body: "When repetition is not allowed, numbers like 22 or 55 must not appear in \\(S\\). When it is allowed, they must.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-events",
      name: "Events in set form: at least, at most, only, no",
      intuition:
        "An event picks out the outcomes that fit a condition. Read the condition word by word, then tick off the sample points that satisfy it.",
      definition:
        "- Outcomes that satisfy a given condition are **favourable outcomes**. The set of favourable outcomes is an **event**, so an event is a **subset** of the sample space.\n" +
        "- Events are named by capital letters \\(A, B, C, D\\), and \\(n(A)\\) is the number of sample points in event \\(A\\).\n" +
        "- **At least one head:** one head or more. **At most one tail:** no tail or one tail. **Only one head:** exactly one head. **No head:** every coin shows tail.\n" +
        "- If no outcome satisfies the condition, the event is the **empty set**, written \\(\\{\\ \\}\\) or \\(\\phi\\), and its count is 0.\n" +
        "- The book lists the **complement of an event** among types of events: \\(A'\\) is the set of sample points of \\(S\\) that are not in \\(A\\). The board asked for \\(A'\\) only in 2018 (an older syllabus), so give it little time.",
      formula: {
        label: "An event is a subset of S",
        latex: "A \\subseteq S, \\qquad 0 \\le n(A) \\le n(S)",
      },
      authoredExample: {
        prompt: "Three coins are tossed. Write \\(S\\), and the events A: at most one head, and B: all three coins show the same face, with \\(n(A)\\) and \\(n(B)\\).",
        steps: [
          "\\(S = \\{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\\}\\), \\(n(S) = 8\\)",
          "At most one head means no head or exactly one head.",
          "\\(A = \\{HTT, THT, TTH, TTT\\}\\), \\(n(A) = 4\\)",
          "\\(B = \\{HHH, TTT\\}\\), \\(n(B) = 2\\)",
        ],
        answer: "\\(n(A) = 4\\), \\(n(B) = 2\\)",
      },
      selfCheckExample: {
        prompt: "One die is rolled. Write the events A: a number greater than 4, and B: a multiple of 7, with \\(n(A)\\) and \\(n(B)\\).",
        steps: [
          "\\(S = \\{1, 2, 3, 4, 5, 6\\}\\)",
          "\\(A = \\{5, 6\\}\\), so \\(n(A) = 2\\)",
          "No number on a die is a multiple of 7, so \\(B = \\{\\ \\} = \\phi\\).",
        ],
        answer: "\\(n(A) = 2\\), \\(n(B) = 0\\)",
      },
      practiceSet: [
        { prompt: "One coin and one die are thrown. Write the event: tail and a number less than 3.", answer: "\\(\\{T1, T2\\}\\), \\(n = 2\\)" },
        { prompt: "A card is drawn from cards numbered 1 to 20. Write the event: a multiple of 4.", answer: "\\(\\{4, 8, 12, 16, 20\\}\\), \\(n = 5\\)" },
        { prompt: "A card is drawn from cards numbered 1 to 40. Write the event: a complete square.", answer: "\\(\\{1, 4, 9, 16, 25, 36\\}\\), \\(n = 6\\)" },
        { prompt: "\\(S = \\{1, 2, 3, \\ldots, 10\\}\\) and \\(A = \\{2, 4, 6, 8, 10\\}\\). Write \\(A'\\).", answer: "\\(A' = \\{1, 3, 5, 7, 9\\}\\)" },
      ],
      pyqExampleId: "9ccfec8a-6cb5-4bdd-9e64-fc90b6323ad4",
      traps: [
        {
          title: "Reading 'at least one' as 'exactly one'",
          body: "At least one tail with two coins is \\(\\{TT, TH, HT\\}\\), as the book writes it: TT has two tails, which is more than one, so it belongs.",
        },
        {
          title: "Leaving out the 'none' case in 'at most'",
          body: "At most one tail means zero or one tail, so HH is in the event. With two coins the event is \\(\\{HH, HT, TH\\}\\).",
        },
        {
          title: "Taking 1 as a prime number",
          body: "Prime numbers on a die are 2, 3 and 5 only. 1 is not prime, so it is left out of the event.",
        },
        {
          title: "Writing a blank when no outcome fits",
          body: "If nothing satisfies the condition, write the event as \\(\\{\\ \\}\\) or \\(\\phi\\) and its count as 0. Both lines carry marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssapr-two-dice",
      name: "Events with two dice",
      intuition:
        "Two dice give 36 ordered pairs: the first number is the first die, the second number is the second die. Most two-dice events are about the sum of the pair.",
      definition:
        "- The sample space is the 36 pairs \\((1, 1), (1, 2), \\ldots, (6, 6)\\), written in 6 rows of 6.\n" +
        "- \\((1, 4)\\) and \\((4, 1)\\) are **different** outcomes.\n" +
        "- The sum of the two digits is at least 2 and at most 12. A sum outside 2 to 12 is impossible, so that event is \\(\\phi\\).\n" +
        "- For a sum condition, first write which sums qualify (for a multiple of 6: sums 6 and 12), then list the pairs for each sum.\n" +
        "- Pairs for each sum: 2 (1 pair), 3 (2), 4 (3), 5 (4), 6 (5), 7 (6), 8 (5), 9 (4), 10 (3), 11 (2), 12 (1).",
      formula: {
        label: "Two dice",
        latex: "S = \\{(a, b) : a, b = 1, 2, \\ldots, 6\\}, \\qquad n(S) = 6 \\times 6 = 36",
      },
      authoredExample: {
        prompt: "Two dice are rolled. Write the events A: the sum of the digits is 8, and B: the sum is less than 4, with \\(n(A)\\) and \\(n(B)\\).",
        steps: [
          "\\(n(S) = 36\\)",
          "\\(A = \\{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\\}\\), so \\(n(A) = 5\\)",
          "A sum less than 4 means a sum of 2 or 3.",
          "\\(B = \\{(1, 1), (1, 2), (2, 1)\\}\\), so \\(n(B) = 3\\)",
        ],
        answer: "\\(n(A) = 5\\), \\(n(B) = 3\\)",
      },
      selfCheckExample: {
        prompt: "Two dice are rolled. Write the event that the product of the digits is 6, and its number of sample points.",
        steps: [
          "\\(6 = 1 \\times 6 = 2 \\times 3\\), and each can come in either order.",
          "\\(\\{(1, 6), (2, 3), (3, 2), (6, 1)\\}\\)",
        ],
        answer: "4 sample points",
      },
      practiceSet: [
        { prompt: "Two dice are rolled. Write the event: the sum is 11.", answer: "\\(\\{(5, 6), (6, 5)\\}\\), \\(n = 2\\)" },
        { prompt: "Two dice are rolled. How many outcomes have a sum of 7?", answer: "6: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)" },
        { prompt: "Two dice are rolled. How many outcomes show an even digit on both dice?", answer: "\\(3 \\times 3 = 9\\)" },
        { prompt: "Two dice are rolled. How many outcomes show 3 on the first die?", answer: "6: (3, 1) to (3, 6)" },
      ],
      pyqExampleId: "ca02585d-19e1-476e-9794-1d54bc3d7df6",
      traps: [
        {
          title: "Counting (2, 5) and (5, 2) once",
          body: "The two dice are different, so both pairs are written. Sum 7 has 6 pairs, not 3.",
        },
        {
          title: "Adding instead of multiplying",
          body: "Two dice give \\(6 \\times 6 = 36\\) sample points, not \\(6 + 6 = 12\\).",
        },
        {
          title: "Missing the largest sum",
          body: "A sum that is a multiple of 6 can be 6 or 12, so (6, 6) belongs to the event as well (Practice Set 5.3).",
        },
      ],
    },
  ],
};
