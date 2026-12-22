import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RDC_OPPOSITE_NOTE: SubtopicNote = {
  subtopicName: "Opposite Faces of a Dice",
  title: "Opposite Faces of a Dice",
  oneLineDefinition:
    "Finding the face on the far side of a cube, either from a flat net that folds into it or from two views of the same dice, using one fact: every face touches four faces and is opposite exactly one.",
  whyItMatters:
    "All 12 questions of the chapter sit on this page, and every one asks which face is opposite a given face. Nine give a flat net (five with a line of four faces, four with a stepped net) and three give two views of a dice. Each fits well inside Tier I's 36 seconds a question once you know which rule to reach for.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrdcop-line-four",
      name: "A line of four and its two flaps",
      intuition:
        "Fold a strip of four squares and it wraps round the cube like a belt: each square touches the next, and the last touches the first. The two squares that stick out from the sides of the strip close the two open ends of the belt, so they end up facing each other. Inside the belt, a face is opposite the face two steps away from it.",
      definition:
        "1. Find the four faces that lie in one straight line, down the page or across it.\n" +
        "2. In that line, skip one: the 1st face is opposite the 3rd, and the 2nd is opposite the 4th.\n" +
        "3. The two faces off the line, one on each side of it, are opposite each other. It does not matter which faces of the line they hang from.\n" +
        "4. Two faces that share an edge in the net always touch on the cube, so they can never be opposite.\n" +
        "- **Fast route:** first strike every option that shares an edge with the asked face in the net. That often leaves one option; if two are left, skip one along the line.\n" +
        "- **Limit:** skip-one works only along a straight line of faces. When the line bends, the count stops there.",
      authoredExample: {
        prompt:
          "A cube net is a column of four faces, K, L, M and N from top to bottom. G is joined to the left side of L, and H is joined to the right side of N. Find all three pairs of opposite faces.",
        steps: [
          "The column K, L, M, N is a straight line of four. Skip one: K is opposite M, and L is opposite N.",
          "G and H are the two faces off the line, one on the left and one on the right, so G is opposite H.",
          "Check: every face has been used once, and no pair shares an edge in the net.",
        ],
        answer: "K and M, L and N, G and H",
      },
      selfCheckExample: {
        prompt:
          "A cube net is a row of four faces, 2, 4, 6 and 8 from left to right. Face 1 is joined above 2, and face 9 is joined below 8. Which number is opposite 9?",
        steps: [
          "In the row, skip one: 2 is opposite 6 and 4 is opposite 8.",
          "1 sits above the row and 9 sits below it, so these two faces off the line are opposite each other.",
        ],
        answer: "1",
      },
      practiceSet: [
        {
          prompt:
            "A cube net is a column of four faces, A, B, C and D from top to bottom, with E joined to the left of A and F joined to the right of C. Which face is opposite B?",
          answer: "D",
        },
        {
          prompt:
            "A cube net is a row of four faces, P, Q, R and S from left to right, with T joined above Q and U joined below Q. Which face is opposite T?",
          answer: "U",
        },
        {
          prompt:
            "A cube net is a column of four faces coloured red, blue, green and white from top to bottom, with yellow joined to the left of green and black joined to the right of white. Which colour is opposite red?",
          answer: "Green",
        },
        {
          prompt:
            "In a cube net, the faces marked 5 and 7 share an edge. Can 5 and 7 be opposite faces of the folded cube?",
          answer: "No. Faces that share an edge in a net always touch on the cube.",
        },
      ],
      pyqExampleId: "858aef29-0386-4218-9fc0-12571874b640",
      traps: [
        {
          title: "Pairing faces that sit side by side",
          body:
            "Two faces next to each other in the line share an edge, so they touch on the cube. In a line of four the opposite pairs are one face apart: 1st with 3rd, 2nd with 4th.",
        },
        {
          title: "Doubting flaps that hang at different heights",
          body:
            "The two faces off the line are opposite whether they hang from the same face of the line or from faces far apart. All that matters is that one is on each side of the line.",
        },
        {
          title: "Pairing a flap with a face of the line",
          body:
            "A face that sticks out from the line touches all four faces of the line once the net is folded. Its opposite is always the other face that sticks out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrdcop-runs-three",
      name: "Straight runs of three in a stepped net",
      intuition:
        "Many nets have no line of four. They come in steps: a short column, a jump sideways, then another short column. You never need to fold the whole thing. Take any three faces in a straight line: the middle one is a floor, and the two ends fold up as walls on opposite sides of it, so the two ends face each other.",
      definition:
        "1. Look for every straight run of three faces, down the page or across it.\n" +
        "2. In each run, the 1st face is opposite the 3rd.\n" +
        "3. Once two pairs are found, the two faces left over make the third pair.\n" +
        "4. Three faces that turn a corner (an L shape) are not a straight run: the two ends of an L touch on the cube.\n" +
        "- **Fast route:** start with the run that holds the asked face. If the asked face is the middle of every run it sits in, find the other two pairs and take what is left.\n" +
        "- **Limit:** the rule needs two straight runs. A net with fewer has to be folded face by face from one base face; every stepped net in this chapter has two.",
      authoredExample: {
        prompt:
          "A cube net has a row of three faces, P, Q and R from left to right. Below R starts a second row of three faces, S, T and U from left to right, so that S sits directly under R. Find all three pairs of opposite faces.",
        steps: [
          "P, Q, R is a straight run of three, so P is opposite R.",
          "S, T, U is another straight run of three, so S is opposite U.",
          "The faces left over are Q and T, so Q is opposite T.",
          "R and S, where the two rows meet, share an edge, so they touch. That agrees: they are in different pairs.",
        ],
        answer: "P and R, S and U, Q and T",
      },
      selfCheckExample: {
        prompt:
          "A cube net has a column of three faces, 3, 6 and 9 from top to bottom. Face 12 is joined to the left of 9, and below 12 is a column of two more faces, 15 then 18. Which number is opposite 6?",
        steps: [
          "3, 6, 9 is a straight run, so 3 is opposite 9.",
          "12, 15, 18 is a straight run, so 12 is opposite 18.",
          "The two faces left are 6 and 15.",
        ],
        answer: "15",
      },
      practiceSet: [
        {
          prompt:
            "In a cube net, the faces A, B and C lie in one straight line, with B in the middle. Which face is opposite A?",
          answer: "C",
        },
        {
          prompt:
            "A cube net has a column of three faces, M, N and O from top to bottom. P is joined to the right of O, and below P is a column of two faces, Q then R. Which face is opposite N?",
          answer: "Q",
        },
        {
          prompt:
            "In a cube net, G is joined below F and H is joined to the right of G, so F, G and H make an L shape. Can F and H be opposite faces?",
          answer: "No. The two ends of an L of three touch on the cube.",
        },
        {
          prompt:
            "The six faces of a cube are A, B, C, D, E and F. A is opposite D and B is opposite F. Which face is opposite C?",
          answer: "E",
        },
      ],
      pyqExampleId: "841c7de7-52a9-40c3-84b5-9f9c0b32ba9c",
      traps: [
        {
          title: "Reading the ends of an L as a pair",
          body:
            "Only a straight run of three gives an opposite pair. When three faces turn a corner, the first and the last touch along an edge of the cube.",
        },
        {
          title: "Pairing the two faces at the step",
          body:
            "Where one column of a stepped net meets the next, the two faces beside each other share an edge. They touch on the cube, so they always belong to different pairs.",
        },
        {
          title: "Folding the whole net in your head",
          body:
            "After two pairs are known, the last pair is simply the two faces not yet used. Picturing every fold wastes the time the question was meant to take.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrdcop-beside",
      name: "The face never seen beside it",
      intuition:
        "A view of a dice shows one corner, and the three faces at a corner all touch each other. So a face and its opposite are never in the same view. Each face has exactly four neighbours, so once four different faces have been seen beside a face, the one face still missing must be on its far side.",
      definition:
        "1. Write down the six faces the question names.\n" +
        "2. Find the face that appears in both views, or the face the question asks about.\n" +
        "3. List every face seen in a view together with it.\n" +
        "4. If the list holds four different faces, the sixth face (not in the list, and not the face itself) is its opposite.\n" +
        "- **Fast route:** check the options against the views. Any option shown in the same view as the asked face touches it and is struck at once.\n" +
        "- **Limit:** with only three faces seen beside it, two faces are still possible. This rule then cannot decide; try the next concept's rule.\n" +
        "- Opposite faces of a standard dice add to 7, but only a dice the question calls standard follows that. SSC's dice carry any six numbers, letters or symbols.",
      authoredExample: {
        prompt:
          "The numbers 2, 4, 5, 7, 9 and 11 are on the six faces of a dice. One view shows 4 on top, 9 on the left front face and 2 on the right front face. A second view shows 7 on top, 2 on the left front face and 5 on the right front face. Which number is opposite 2?",
        steps: [
          "2 is the face seen in both views.",
          "Beside 2, the first view shows 4 and 9, and the second shows 7 and 5.",
          "That is four different neighbours: 4, 9, 7 and 5.",
          "Of the six numbers, only 11 is neither 2 nor one of its neighbours.",
        ],
        answer: "11",
      },
      selfCheckExample: {
        prompt:
          "A cube has its six faces painted red, blue, green, yellow, white and black. One view shows red, blue and green. A second view shows red, yellow and white. Which colour is opposite red?",
        steps: [
          "Red is in both views, so its neighbours are blue, green, yellow and white.",
          "Four neighbours are found; the colour left is black.",
        ],
        answer: "Black",
      },
      practiceSet: [
        {
          prompt:
            "The faces of a dice carry the numbers 1 to 6. One view shows 1, 4 and 6; another view shows 1, 2 and 5. Which number is opposite 1?",
          answer: "3",
        },
        {
          prompt:
            "In one view of a dice, the faces P, Q and R are seen together. Can P be the face opposite R?",
          answer: "No. Faces seen in one view all touch each other.",
        },
        {
          prompt:
            "A dice has the faces K, L, M, N, O and S. Across its views, the faces seen beside L are K, N, O and S. Which face is opposite L?",
          answer: "M",
        },
        {
          prompt:
            "The numbers 3, 8, 10, 12, 15 and 20 are on the faces of a dice. One view shows 3, 8 and 10; another shows 8, 12 and 15. Which number is opposite 8?",
          answer: "20",
        },
      ],
      pyqExampleId: "abb8517f-3f1d-4298-8354-1ba5fed2aefb",
      traps: [
        {
          title: "Choosing an option from the same view",
          body:
            "Faces shown together in one view meet at a corner, so they touch. The face opposite the asked face never appears in a view with it.",
        },
        {
          title: "Deciding with only three faces seen beside it",
          body:
            "Three neighbours leave two faces that could still be opposite. The face is certain only when four different faces have been seen beside the asked face.",
        },
        {
          title: "Trusting the add-to-7 rule",
          body:
            "Opposite faces add to 7 only on a standard dice, and the question says so when it means one. On a dice marked 1 to 6 with no such word, use the views: 1 may well be opposite 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrdcop-same-place",
      name: "Same face in the same place",
      intuition:
        "Sometimes the asked face is seen beside only two others, so the neighbour list cannot settle it. Look for a face that sits in exactly the same spot in both views. With that face held still, the dice can only spin round it. A quarter turn would keep one of the first view's other faces in sight; if both have changed, the dice has made a half turn, and a half turn puts every face where its opposite was.",
      definition:
        "1. Find the face common to both views and check it is in the same place (top, left front or right front) in each.\n" +
        "2. Check that the other two faces of the second view are both new, not seen in the first view.\n" +
        "3. Then the faces in matching places are opposite: top with top, left with left, right with right.\n" +
        "4. If the common face has moved to a different place, this rule does not apply: go back to the neighbour list.\n" +
        "- **Fast route:** when both checks pass, read the answer straight off the two pictures, matching place for place. No turning in your head.",
      authoredExample: {
        prompt:
          "Six letters are on the faces of a dice. One view shows G on top, H on the left front face and J on the right front face. A second view shows N on top, H on the left front face and Q on the right front face. Which letter is opposite J?",
        steps: [
          "H is in both views, and in the same place: the left front face.",
          "The other faces of the second view, N and Q, are both new.",
          "So the dice made a half turn about H, and faces in matching places are opposite: G with N on top, J with Q on the right.",
        ],
        answer: "Q",
      },
      selfCheckExample: {
        prompt:
          "One view of a dice shows 10 on top, 30 on the left front face and 40 on the right front face. A second view shows 10 on top, 50 on the left front face and 60 on the right front face. Which number is opposite 30?",
        steps: [
          "10 is on top in both views, and 50 and 60 are both new.",
          "Match the places: left with left gives 30 and 50.",
        ],
        answer: "50",
      },
      practiceSet: [
        {
          prompt:
            "Two views of a dice both show D on top. The first has E on the left front face and F on the right front face; the second has K on the left front face and M on the right front face. Which face is opposite F?",
          answer: "M",
        },
        {
          prompt:
            "Two views of a dice both show 7 on the right front face. The first has 2 on top and 4 on the left front face; the second has 9 on top and 11 on the left front face. Which number is opposite 4?",
          answer: "11",
        },
        {
          prompt:
            "Two views of a dice both show the face R, but R is on top in the first view and on the right front face in the second. Can the faces in matching places be paired as opposites?",
          answer: "No. The rule needs the common face in the same place in both views.",
        },
      ],
      pyqExampleId: "fcb12b62-259d-4731-9a83-d7679bdc306c",
      traps: [
        {
          title: "Using the rule after the common face has moved",
          body:
            "Matching places give opposite faces only when the shared face sits in the same spot in both views. If it has moved from the top to a side, the dice has turned another way and the pairs are different.",
        },
        {
          title: "Pairing the common face with a face it sits beside",
          body:
            "Every other face in both views touches the shared face. Its opposite is the one face shown in neither view.",
        },
        {
          title: "Pairing a top face with a side face",
          body:
            "Only like places pair up: the first view's top with the second view's top, and so on. Crossing a top with a side gives two faces that may well touch.",
        },
      ],
    },
  ],
};
