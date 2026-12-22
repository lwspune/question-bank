import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ROR_FLOORS_NOTE: SubtopicNote = {
  subtopicName: "Floor Puzzles",
  title: "Floor Puzzles",
  oneLineDefinition:
    "Six people on the six floors of one building, floor 1 at the bottom and floor 6 at the top, placed from clues about who lives above or below whom and about the floor numbers themselves.",
  whyItMatters:
    "Thirty-five questions in the bank, holding 15 of the chapter's 18 EASY questions. Every one is a six-floor building. Most fall in four or five lines once the floor numbers are used as numbers: an odd floor, an even floor, two floors that add up to 7 or multiply to 15.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrorfl-anchors",
      name: "Floors counted from the ground up",
      intuition:
        "A building is a stack with the numbers already printed on it. Floor 1 is the ground and floor 6 the top, so 'only two people live below C' is simply 'C is on floor 3'. Write 1 to 6 down the margin and fill it in.",
      definition:
        "- **Numbers go up:** floor 1 is the lowermost, floor 6 the topmost.\n" +
        "- **Only \\(k\\) below X:** X is on floor \\(k + 1\\). **Only \\(k\\) above X:** X is on floor \\(6 - k\\).\n" +
        "- **Topmost, or no one above:** floor 6. **Lowermost, or no one below:** floor 1.\n" +
        "- **Only \\(k\\) between X and Y:** their floors differ by \\(k + 1\\), on either side of X.\n" +
        "- **Blocks:** 'F lives immediately above A but immediately below E' is three floors in a row: E, F, A from the top. Look for the only free run of three floors.\n" +
        "- **Speed move:** fill the anchors first, then fit each block into the only run of free floors long enough to hold it.",
      formula: {
        label: "Floor from a count",
        latex: "\\text{only } k \\text{ below} \\Rightarrow \\text{floor } k + 1 \\qquad \\text{only } k \\text{ above} \\Rightarrow \\text{floor } 6 - k",
        symbols: [{ symbol: "k", meaning: "people living below, or above, the person" }],
      },
      authoredExample: {
        prompt:
          "J, K, L, M, N and O live on six different floors of a building, floor 1 at the bottom and floor 6 at the top. Only one person lives above K. Only three people live between K and N. No one lives above O. M lives immediately above L. J does not live on floor 4. Who lives immediately below K?",
        steps: [
          "Only one above K: K is on floor 5. No one above O: O is on 6.",
          "Three between K and N: N is on \\(5 - 4 = 1\\) (floor 9 does not exist).",
          "Floors 2, 3 and 4 are left. M directly above L fits as L 2 and M 3, or L 3 and M 4.",
          "L 2 and M 3 would leave floor 4 for J, which is not allowed. So L is on 3, M on 4 and J on 2.",
        ],
        answer: "M",
      },
      selfCheckExample: {
        prompt:
          "A, B, C, D, E and F live on six different floors of a building, floor 1 at the bottom and floor 6 at the top. Only three people live below E. C lives immediately below E. B lives on the lowermost floor. Only two people live between C and F. D lives above A. Who lives immediately above E?",
        steps: [
          "E is on floor 4 and C on 3. B is on 1.",
          "F is on \\(3 + 3 = 6\\) (floor 0 does not exist).",
          "Floors 2 and 5 are left; D is above A, so A is on 2 and D on 5.",
        ],
        answer: "D",
      },
      practiceSet: [
        { prompt: "In a six-floor building numbered 1 (bottom) to 6 (top), only one person lives below R. On which floor does R live?", answer: "2" },
        {
          prompt: "In a six-floor building numbered 1 (bottom) to 6 (top), only two people live above S. On which floor does S live?",
          answer: "4",
          method: "\\(6 - 2 = 4\\).",
        },
        {
          prompt: "In a six-floor building numbered 1 (bottom) to 6 (top), T lives on floor 2 and only two people live between T and U. On which floor does U live?",
          answer: "5",
          method: "\\(2 + 3 = 5\\); \\(2 - 3\\) is below 1.",
        },
        {
          prompt: "In a six-floor building numbered 1 (bottom) to 6 (top), the free floors are 1, 3, 4 and 6. P lives immediately below Q. Which floors do P and Q take?",
          answer: "P on 3 and Q on 4",
        },
      ],
      pyqExampleId: "48de6bf2-27f4-46ca-a05f-8415e221c41c",
      traps: [
        {
          title: "Reading 'only two below' as floor 2",
          body:
            "Only two people below C puts C on floor 3, above those two. Floor 2 has only one person below it.",
        },
        {
          title: "Counting the floors, not the people, between",
          body:
            "Floors 2 and 5 have two people between them (on 3 and 4), not three. The floor numbers differ by one more than the people between.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorfl-numbers",
      name: "Using the floor numbers: odd, even, sums, products and primes",
      intuition:
        "Floor puzzles hide arithmetic in plain sight. Two floors that add up to 3 can only be 1 and 2; two that multiply to 15 can only be 3 and 5. One number fact like that often fixes two people at once, so look for it before anything else.",
      definition:
        "- **Odd floors:** 1, 3, 5. **Even floors:** 2, 4, 6. 'Odd but not 5' leaves 1 or 3; 'even but not 6' leaves 2 or 4.\n" +
        "- **Prime floors:** 2, 3 and 5. Floor 1 is not prime.\n" +
        "- **Sums of two different floors:** 3 is only \\(1 + 2\\); 4 is only \\(1 + 3\\); 5 is \\(1 + 4\\) or \\(2 + 3\\); 7 is \\(1 + 6\\), \\(2 + 5\\) or \\(3 + 4\\); 11 is only \\(5 + 6\\).\n" +
        "- **Products:** 3 is only \\(1 \\times 3\\); 15 is only \\(3 \\times 5\\); 6 is \\(1 \\times 6\\) or \\(2 \\times 3\\); 12 is \\(2 \\times 6\\) or \\(3 \\times 4\\).\n" +
        "- **Order:** use the number clue with only one pair first, then the odd and even clues, then the rest.",
      formula: {
        label: "Floor number facts",
        latex: "\\text{odd: } 1, 3, 5 \\qquad \\text{even: } 2, 4, 6 \\qquad \\text{prime: } 2, 3, 5",
      },
      authoredExample: {
        prompt:
          "P, Q, R, S, T and U live on six different floors of a building, floor 1 at the bottom and floor 6 at the top. The product of the floors of P and S is 12. P lives on an odd floor. The sum of the floors of Q and S is 9. R lives immediately above U. Who lives on floor 1?",
        steps: [
          "A product of 12 is \\(2 \\times 6\\) or \\(3 \\times 4\\). P is odd, so P is on 3 and S on 4.",
          "Q is on \\(9 - 4 = 5\\).",
          "Floors 1, 2 and 6 are left. R directly above U needs two floors next to each other: U on 1 and R on 2. T is on 6.",
        ],
        answer: "U",
      },
      selfCheckExample: {
        prompt:
          "A, B, C, D, E and F live on six different floors of a building, floor 1 at the bottom and floor 6 at the top. B lives on an even floor but not on floor 2. The sum of the floors of B and D is 5. Only one person lives between D and F. E lives on a prime floor immediately above B. C lives above A. On which floor does C live?",
        steps: [
          "B is on 4 or 6; a sum of 5 needs B on 4, so D is on 1.",
          "F is on \\(1 + 2 = 3\\). E, directly above B, is on 5, which is prime.",
          "Floors 2 and 6 are left; C is above A, so A is on 2 and C on 6.",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Two people live on different floors of a building numbered 1 to 6, and their floor numbers add up to 11. Which floors are they on?", answer: "5 and 6" },
        { prompt: "Two different floors of a building numbered 1 to 6 multiply to 10. Which floors are they?", answer: "2 and 5" },
        { prompt: "Which floors of a building numbered 1 to 6 are prime?", answer: "2, 3 and 5" },
        { prompt: "X lives on an odd floor of a building numbered 1 to 6, but not on floor 1 or floor 5. Which floor is it?", answer: "3" },
      ],
      pyqExampleId: "a6c3cbe4-7fdd-4ce0-a32e-fad0bcbc8ba2",
      traps: [
        {
          title: "Counting 1 as a prime floor",
          body:
            "A prime has exactly two factors, so 1 is not prime. 'A prime floor' means 2, 3 or 5 only.",
        },
        {
          title: "Using one floor twice in a sum",
          body:
            "Two people live on different floors, so a sum of 4 is \\(1 + 3\\), never \\(2 + 2\\). Drop any pair that repeats a floor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorfl-cases",
      name: "Two possible floors: test each case",
      intuition:
        "When a clue leaves a person on one of two floors, do not guess. Write both cases side by side and run the other clues down each. The wrong case usually breaks within a line or two: a pair with no room, or a floor needed twice.",
      definition:
        "- **Split on a two-way clue:** 'odd but not floor 5' gives 1 or 3; 'even but not floor 2' gives 4 or 6.\n" +
        "- **Run the other clues down each case.** Stop a case the moment a clue has no free floor left.\n" +
        "- **Common breakers:** an 'immediately above' pair with no two free floors next to each other; a needed odd or even floor already full; a gap that runs below floor 1 or above floor 6.\n" +
        "- **Both survive:** the question can still be fixed if it asks about something that is the same in both. Check that before you mark.\n" +
        "- **Speed move:** split on the person tied to the most clues, so each case fills fast and the wrong one breaks early.",
      authoredExample: {
        prompt:
          "G, H, I, J, K and L live on six different floors of a building, floor 1 at the bottom and floor 6 at the top. H lives on an even floor but not on floor 6. Only one person lives between H and K. J lives immediately above K. L lives on floor 3. I lives above G. Who lives on floor 1?",
        steps: [
          "H is on 2 or 4.",
          "Case H on 4: K is on 2 or 6. K on 2 puts J on 3, which is L's. K on 6 puts J on 7, which does not exist. The case breaks.",
          "Case H on 2: K is on 4 (floor 0 does not exist) and J on 5.",
          "Floors 1 and 6 are left; I is above G, so G is on 1 and I on 6.",
        ],
        answer: "G",
      },
      selfCheckExample: {
        prompt:
          "M, N, O, P, Q and R live on six different floors of a building, floor 1 at the bottom and floor 6 at the top. O lives on an even floor but not on floor 6. Q lives immediately below O. Only two people live between O and N, and N lives above O. R lives on an odd floor. P lives below M. How many people live above R?",
        steps: [
          "O is on 2 or 4. O on 4 puts N on 7, which does not exist, so O is on 2, Q on 1 and N on 5.",
          "Floors 3, 4 and 6 are left. R is odd, so R is on 3.",
          "P below M: P on 4 and M on 6. Above R live P, N and M.",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "In a building numbered 1 (bottom) to 6 (top), K lives on an odd floor but not on floor 3. Which two floors can K be on?", answer: "1 or 5" },
        {
          prompt: "In a building numbered 1 (bottom) to 6 (top), the only free floors are 2, 4 and 5. A lives immediately above B. Which floors do they take?",
          answer: "B on 4 and A on 5",
        },
        {
          prompt: "In a building numbered 1 (bottom) to 6 (top), the only free floors are 1, 3 and 6. Can two people who live on floors next to each other both fit?",
          answer: "No: no two of 1, 3 and 6 are next to each other.",
        },
        {
          prompt: "In a building numbered 1 (bottom) to 6 (top), D lives on floor 2 and only three people live between D and E. On which floor does E live?",
          answer: "6",
        },
      ],
      pyqExampleId: "6351efbf-3cae-46c6-8d5c-ea48b8144b1f",
      traps: [
        {
          title: "Keeping the first case that fits two clues",
          body:
            "A case is right only when every clue fits. A case that survives the first two clues can still break on the fifth, so run it to the end.",
        },
        {
          title: "Dropping a 'not' clue in the second case",
          body:
            "Clues such as 'O does not live on the bottommost floor' apply in every case. They are often the very clue that breaks the wrong one.",
        },
      ],
    },
  ],
};
