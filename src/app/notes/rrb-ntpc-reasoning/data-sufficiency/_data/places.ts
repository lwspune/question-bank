import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RDS_PLACES_NOTE: SubtopicNote = {
  subtopicName: "Rank and Seat Clues",
  title: "Rank and Seat Clues",
  oneLineDefinition:
    "Turn every \"only\", \"immediately\", \"at an end\" or \"opposite\" clue into a fixed place number first, then fill the other places and see whether the asked place holds one name.",
  whyItMatters:
    "Ten questions in the bank, 2 EASY and 8 MODERATE: six rank five trees through clues such as \"taller than only two\", three seat five people in a row and one seats six at a round table. These are the only rows where statement I alone is ever the key (twice); the other eight split evenly between both together and not sufficient.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrdspl-rank",
      name: "Turning an only clue into a place number",
      intuition:
        "\"Taller than only two\" is not a comparison, it is an address. In a group of five it says exactly two people stand below, so the person stands third from the top. Once a person has an address, every other clue only has to fill the places around it.",
      definition:
        "- In a group of n, **taller than only k** means place n − k from the top (k people below).\n" +
        "- **Shorter than only k** means place k + 1 from the top (k people above).\n" +
        "- **Immediately taller than** means the next place up, with nobody in between.\n" +
        "- **Join a place to a chain**: if X is fourth of five, exactly one person is below X. Any person a chain puts below X must be that one person.\n" +
        "- **Try every case**: a pair such as \"T is immediately taller than N\" can sit in more than one pair of places. Write each case and strike the ones another clue breaks. If two cases survive with different answers, the data is not sufficient.",
      formula: {
        label: "From an only clue to a place",
        latex:
          "\\text{taller than only } k \\Rightarrow \\text{place } n-k \\qquad \\text{shorter than only } k \\Rightarrow \\text{place } k+1",
        symbols: [
          { symbol: "n", meaning: "number of people or things being ranked" },
          { symbol: "k", meaning: "the number in the only clue" },
        ],
      },
      authoredExample: {
        prompt:
          "Six poles, A, B, C, D, E and F, have different heights. Which pole is the shortest? (I) C is taller than only two poles. (II) C is taller than D, and D is taller than F.",
        steps: [
          "Statement I alone: C is at place 6 − 2 = 4 from the top, with two poles below it. Which two is unknown. Not sufficient.",
          "Statement II alone: C > D > F. A, B and E could be anywhere. Not sufficient.",
          "Together: exactly two poles are below C, and D and F are both below C, so they are those two. D is taller than F.",
          "F is at place 6, the shortest.",
        ],
        answer: "Both statements together are needed: F is the shortest",
      },
      selfCheckExample: {
        prompt:
          "Five rooms, P, Q, R, S and T, have different areas. Which room is the largest? (I) Q is smaller than only one room, and S is larger than Q. (II) T is smaller than P.",
        steps: [
          "Statement I alone: Q is at place 2, so exactly one room is larger than Q. S is larger than Q, so S is that room: S is the largest.",
          "Statement II alone compares only T and P. Not sufficient.",
        ],
        answer: "Statement I alone is sufficient, statement II is not",
      },
      practiceSet: [
        {
          prompt: "In a group of 7 people of different heights, X is taller than only 3. What is X's place from the top?",
          answer: "4th",
          method: "7 − 3 = 4.",
        },
        {
          prompt: "In a group of 5 people of different heights, Y is shorter than only one person. What is Y's place from the top?",
          answer: "2nd",
          method: "One person above, so place 1 + 1 = 2.",
        },
        {
          prompt: "In a group of 6 people of different heights, M is shorter than only two people. How many people are shorter than M?",
          answer: "3",
          method: "M is at place 3, so 6 − 3 = 3 people stand below.",
        },
        {
          prompt:
            "Among five trees of different heights, R is taller than only one tree, and S is shorter than R. Which tree is the shortest?",
          answer: "S",
          method: "Only one tree is below R, and S is below R.",
        },
        {
          prompt:
            "Five people are ranked from the tallest. K is 4th, and K is immediately taller than J. What is J's place?",
          answer: "5th",
          method: "Immediately taller means the very next place down.",
        },
      ],
      pyqExampleId: "74ba7604-3cff-49d8-8ff2-5a69459ebf4c",
      traps: [
        {
          title: "Reading taller than only two as taller than two",
          body:
            "\"Taller than two\" leaves room for more people below. \"Taller than only two\" says exactly two are below, which fixes the place. Check for the word only before you fix an address.",
        },
        {
          title: "Counting the person in the only clue",
          body:
            "In a group of five, taller than only two puts the person third, not second. The k in the clue counts the others, never the person the clue is about.",
        },
        {
          title: "Settling on the first case that works",
          body:
            "When a clue fits two pairs of places, test both. A case that breaks another clue is struck out; if two cases survive with different names at the asked place, the data is not sufficient.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrdspl-seats",
      name: "Fixing seats in a row and at a round table",
      intuition:
        "A seating clue fixes a seat only when it ties someone to an end, to a number of seats away, or to a person whose seat is already known. A block of people who sit together can slide along the row, so list every place the block can take before you decide.",
      definition:
        "- **Row facing north**: number the seats 1 to n from left to right as the people see it; their left and right are the same as yours on the page. **Facing south** flips them: their right is your left.\n" +
        "- **At an end, with a neighbour on one side**: \"X is at an end and Y is immediately to the left of X\" puts X at the right end, because the left end has no seat to its left.\n" +
        "- **A block** of b people sitting together in n seats can start at n − b + 1 places. Strike each place another clue rules out.\n" +
        "- **Round table facing the centre**: put a known person at seat 0 and number the seats going to that person's left. Second to the left is seat 2, second to the right is seat n − 2, and opposite (in a table of six) is seat 3.\n" +
        "- **Neighbours give no side**: \"C sits between A and E\" never says which of them is on C's right.\n" +
        "- **The last seat**: when every other seat is fixed, the person no statement names takes the one seat left, so the answer can still be sufficient.",
      formula: {
        label: "Places for a block in a row",
        latex: "\\text{places} = n - b + 1",
        symbols: [
          { symbol: "n", meaning: "seats in the row" },
          { symbol: "b", meaning: "people in the block" },
        ],
      },
      authoredExample: {
        prompt:
          "Six friends, P, Q, R, S, T and U, sit around a round table facing the centre. Who sits to the immediate left of P? (I) Q sits second to the right of P, and R sits opposite P. (II) S sits to the immediate right of R, and T is a neighbour of Q.",
        steps: [
          "Put P at seat 0 and number the seats 1 to 5 going to P's left. Moving right lowers the seat number.",
          "Statement I alone: Q is at seat 6 − 2 = 4 and R at seat 3. Seats 1, 2 and 5 hold S, T and U in an unknown order. Not sufficient.",
          "Statement II alone has no link to P's seat. Not sufficient.",
          "Together: the seat to R's immediate right is 2, so S is at 2. Q's neighbours are seats 3 and 5, and seat 3 is R, so T is at 5. U takes seat 1.",
          "Seat 1, the immediate left of P, is U.",
        ],
        answer: "Both statements together are needed: U sits to P's immediate left",
      },
      selfCheckExample: {
        prompt:
          "Five people, Lata, Manu, Neha, Om and Pari, sit in a row facing north. Who sits in the middle? (I) Lata sits at the left end and Manu at the right end. (II) Neha sits immediately to the right of Lata, and Om sits immediately to the left of Manu.",
        steps: [
          "Statement I alone: seats 1 and 5 are fixed, the middle is unknown.",
          "Statement II alone: the pairs Lata, Neha and Om, Manu can slide to several places. Not sufficient.",
          "Together: Lata 1, Neha 2, Om 4, Manu 5. Pari, named in neither statement, takes the last seat, 3.",
        ],
        answer: "Both statements together are needed: Pari sits in the middle",
      },
      practiceSet: [
        {
          prompt:
            "People sit in a row facing north. X sits at one end, and Y sits immediately to the left of X. At which end is X?",
          answer: "The right end",
          method: "The left end has no seat to its left.",
        },
        {
          prompt: "Three people sit together as a block in a row of 5 seats. At how many places can the block start?",
          answer: "3",
          method: "5 − 3 + 1 = 3 (seats 1, 2 or 3).",
        },
        {
          prompt:
            "Six people sit around a round table facing the centre, and A sits opposite B. How many people sit between A and B on each side?",
          answer: "2",
          method: "Opposite in a table of six is three seats away, so two seats lie between.",
        },
        {
          prompt:
            "Five people sit in a row. Four of them are fixed in seats 1, 2, 4 and 5, and the fifth is named in no statement. Where does the fifth person sit?",
          answer: "Seat 3",
          method: "It is the only seat left.",
        },
        {
          prompt:
            "Around a round table facing the centre, Ravi's two neighbours are Mala and Tia. Does this tell you who sits to Ravi's immediate right?",
          answer: "No",
          method: "The two neighbours can sit either way round.",
        },
      ],
      pyqExampleId: "05a36576-4512-4be6-8531-0aa95155f58f",
      traps: [
        {
          title: "Keeping your own left and right when the row faces south",
          body:
            "For a row facing south, the people's right is your left on the page. Read the facing direction before you place anyone.",
        },
        {
          title: "Taking a pair of neighbours as fixed",
          body:
            "Knowing both neighbours of a person never says which one is on the right. Unless another clue ties one of them to a seat, the pair can swap.",
        },
        {
          title: "Marking not sufficient because one person is never named",
          body:
            "In a seating row, an unnamed person can still be placed: once every other seat is filled, that person takes the last one.",
        },
        {
          title: "Placing a block at the first place it fits",
          body:
            "A block of three in a row of five has three possible places. Write all three and strike the ones a clue breaks; only then read the asked seat.",
        },
      ],
    },
  ],
};
