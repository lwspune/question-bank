import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RFC_TRIANGLES_NOTE: SubtopicNote = {
  subtopicName: "Counting Triangles",
  title: "Counting Triangles",
  oneLineDefinition:
    "Find how many triangles a drawing holds by putting a letter on every point, counting fans of lines with a formula, and listing the rest corner by corner.",
  whyItMatters:
    "Fifteen questions in the bank, 11 from the 2025 shifts and 4 from the 2024 shifts, with 2 EASY, 11 MODERATE and 2 HARD. The options are often one apart, so one missed or doubled triangle loses the mark, and a fixed order of counting is what keeps the list complete.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrfctr-fan",
      name: "What counts as a triangle, and lines from one corner",
      intuition:
        "A triangle in these drawings is any three points joined in pairs by drawn lines, not only the small closed pieces you see first. The commonest pattern is a fan: several lines leave one corner and end on one straight line. Any two lines of the fan, with the piece of the straight line between them, make a triangle, so a fan can be counted without listing.",
      definition:
        "Three points make a triangle only when:\n" +
        "1. each pair of them is joined by a drawn line, and\n" +
        "2. the three do not lie on one straight line.\n" +
        "- **A fan:** n lines leave one corner and all end on one straight line (count the two outer sides as lines of the fan too). Choosing any 2 of them gives a triangle, so the fan holds \\(\\frac{n(n-1)}{2}\\) triangles.\n" +
        "- **Lines across the fan:** each straight line drawn across the fan, parallel to the far side, makes another layer with the same count. Multiply the fan's count by the number of layers (the far side is a layer too).\n" +
        "- A piece with four corners is not a triangle, however small it looks.\n" +
        "- **Fast route:** find the corner where most lines meet. If they fan out to one straight line, use the formula; list only the triangles that do not use that corner.",
      formula: {
        label: "Triangles in a fan of lines",
        latex: "\\text{triangles} = \\frac{n(n-1)}{2}",
        symbols: [{ symbol: "n", meaning: "the lines leaving the corner, the two outer sides included" }],
      },
      authoredExample: {
        prompt:
          "In triangle PQR, the points S, T and U lie on QR in the order Q, S, T, U, R, and each of them is joined to P. How many triangles are there?",
        steps: [
          "Lines leaving P: PQ, PS, PT, PU and PR, so \\(n = 5\\).",
          "Every pair of these lines makes one triangle with the piece of QR between them: \\(\\frac{5 \\times 4}{2} = 10\\).",
          "Check by size: 4 one-piece triangles, 3 two-piece, 2 three-piece and 1 four-piece, and \\(4 + 3 + 2 + 1 = 10\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt:
          "A triangle has two lines from its top corner to its base, and one line drawn across it parallel to the base. How many triangles are there?",
        steps: [
          "Lines leaving the top corner: the two sides and the two inner lines, so \\(n = 4\\), giving \\(\\frac{4 \\times 3}{2} = 6\\) in one layer.",
          "The line across and the base make 2 layers, so the total is \\(6 \\times 2 = 12\\).",
        ],
        answer: "12",
      },
      practiceSet: [
        {
          prompt: "Six lines leave the top corner of a triangle and end on its base, the two sides included. How many triangles are there?",
          answer: "15",
          method: "\\(\\frac{6 \\times 5}{2} = 15\\).",
        },
        {
          prompt: "Lines from the top corner of a triangle cut its base into 6 parts. How many triangles are there?",
          answer: "21",
          method: "6 parts need 7 lines: \\(\\frac{7 \\times 6}{2} = 21\\).",
        },
        {
          prompt: "A triangle has one line from its top corner to its base and two lines across it parallel to the base. How many triangles are there?",
          answer: "9",
          method: "3 lines from the top corner give 3 in a layer, and there are 3 layers.",
        },
        {
          prompt: "Three points are joined in pairs by drawn lines, but all three lie on one straight line. How many triangles do they make?",
          answer: "0",
        },
      ],
      pyqExampleId: "29ccd35d-4496-45d3-8b0b-0e5f79143ddb",
      traps: [
        {
          title: "Leaving the outer sides out of the fan",
          body:
            "Three inner lines from a corner, with the two sides, make 5 lines and 10 triangles. Counting only the 3 inner lines gives 3, which is far too few. The sides are lines of the fan.",
        },
        {
          title: "Counting three points on one line",
          body:
            "Three points joined by drawn lines still make no triangle when they sit on one straight line. Check that the three sides of every triangle you list run along three different lines.",
        },
        {
          title: "Taking a four-cornered piece for a triangle",
          body:
            "A small piece of a drawing can have four corners even when it looks pointed. Count its corners before you add it; a triangle has exactly three.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrfctr-corner",
      name: "Counting corner by corner where lines cross",
      intuition:
        "Most CHSL figures are a box with slanting lines that cross inside it, and the pieces are odd shapes with no formula. Give every point a letter and go through the points one at a time: list each triangle that uses the point, then strike the point out so no triangle is listed twice.",
      definition:
        "1. Put a letter on every corner, every end of a line and every point where two lines cross.\n" +
        "2. For each drawn line, write the points on it in order, such as A, P, B.\n" +
        "3. Take the first point. Look at every pair of points joined to it. The pair makes a triangle with it if the two are joined to each other and the three are not on one line.\n" +
        "4. Strike that point out. Repeat with the next point, using only points not yet struck out.\n" +
        "5. Add the lists.\n" +
        "- **Known counts:** a square or rectangle with both diagonals holds 8 triangles; a box with one diagonal holds 2.\n" +
        "- **Fast route:** start with the point on the most lines; it carries the longest list, and striking it out early shortens the rest.\n" +
        "- **Option elimination:** the small closed triangles you can see are a floor. Any option below that number is out.",
      authoredExample: {
        prompt:
          "Square ABCD has A at the top left, B at the top right, C at the bottom right and D at the bottom left. E is the middle of DC. The lines AE, BE and AC are drawn, and AC crosses BE at F. How many triangles are there?",
        steps: [
          "Lines: AB, BC, DA, D-E-C, AE, B-F-E and A-F-C.",
          "Corner A is joined to B, C, D, E and F. Good pairs: ABF, ABE, ABC, ADE, ADC, AEC and AFE, which is 7. (F and C are on one line with A.)",
          "Strike out A. Corner B is joined to C, E and F: BCF and BCE, which is 2.",
          "Strike out B. Corner C is joined to D, E and F: only CEF, which is 1. D and the rest add nothing new.",
          "Total \\(7 + 2 + 1 = 10\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt:
          "In triangle PQR, P is the top corner. S lies on PQ and T lies on PR. The lines QT and RS are drawn and cross at O. How many triangles are there?",
        steps: [
          "Corner P: PSR, PQT and PQR, which is 3.",
          "Strike out P. Corner Q: QSO, QSR, QOR and QTR, which is 4.",
          "Strike out Q. Corner R: ROT, which is 1. S, T and O add nothing new.",
          "Total \\(3 + 4 + 1 = 8\\).",
        ],
        answer: "8",
      },
      practiceSet: [
        {
          prompt: "In triangle ABC, a line from A meets BC at D, and a line from D meets AC at E. How many triangles are there?",
          answer: "5",
          method: "ABD, ADC, ABC, ADE and DEC.",
        },
        {
          prompt: "A square has one diagonal and a line joining the middles of its top and bottom sides. How many triangles are there?",
          answer: "4",
          method: "The two halves cut by the diagonal, and one small triangle on each side of the middle line.",
        },
        {
          prompt: "When you count corner by corner, why do you strike out a corner once its list is done?",
          answer: "So that no triangle is listed again from another of its corners.",
        },
        {
          prompt: "A figure shows 7 small closed triangles. Can the answer to how many triangles it holds be 6?",
          answer: "No. The small closed triangles alone give at least 7.",
        },
      ],
      pyqExampleId: "894b2b86-3034-4311-9e68-7e25d092c267",
      traps: [
        {
          title: "Listing one triangle from two corners",
          body:
            "Triangle ABC uses A, B and C, so it turns up in each of their lists. Strike out each corner when its list is done, and it is counted once.",
        },
        {
          title: "Leaving the crossing points without a letter",
          body:
            "Where two slanting lines cross, the crossing point is a corner of several small triangles. Give it a letter like any other corner, or those triangles are missed.",
        },
        {
          title: "Joining points that no line joins",
          body:
            "Two points can look close without a line between them. A side of a triangle must lie along a drawn line, so check the line list before you write a pair down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrfctr-blocks",
      name: "Counting a joined figure part by part",
      intuition:
        "Some figures are several small drawings fixed onto one large square: a small square with a diamond inside, a box with a V in it, a box with a diagonal. Count each small drawing on its own, add the counts, and then look where the parts meet for triangles that use lines from two of them.",
      definition:
        "1. Mark the parts you can name, such as the top-left square or the middle box.\n" +
        "2. Count each part, with a known count, a fan or the corner method.\n" +
        "3. Add the counts.\n" +
        "4. Walk along every line where two parts meet, and add any triangle that uses lines from both.\n" +
        "- A diamond drawn inside a square, touching the middle of each side, leaves 4 corner triangles. The diamond is a square, so it is not a triangle itself, but each line drawn across it cuts out more.\n" +
        "- **Fast route:** write each part's count beside it on rough paper. If the total is not an option, check the borders between parts first, since that is where most triangles are missed.",
      authoredExample: {
        prompt:
          "A figure has three parts that share no lines: a triangle with three lines from its top corner to its base, a rectangle with one diagonal, and a square with a diamond inside it touching the middle of each side. How many triangles are there?",
        steps: [
          "The triangle: three inner lines and two sides make a fan of 5 lines, so \\(\\frac{5 \\times 4}{2} = 10\\).",
          "The rectangle with one diagonal: 2.",
          "The square with the diamond: the 4 corner pieces.",
          "The parts share no lines, so nothing crosses a border: \\(10 + 2 + 4 = 16\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt:
          "A square ABCD has the diagonal AC drawn. A triangle stands on its top side AB, with its third corner E above the square, and no other line is drawn. How many triangles are there?",
        steps: [
          "The square with one diagonal: 2. The triangle on top: 1.",
          "Border AB: E is joined only to A and B, so no triangle uses E with C or D.",
          "Total \\(2 + 1 = 3\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "The three parts of a figure share no lines and hold 7, 4 and 6 triangles. How many triangles does the figure hold?", answer: "17" },
        {
          prompt: "A square holds a diamond that touches the middle of each side, and a line joins the diamond's top and bottom corners. How many triangles are there?",
          answer: "6",
          method: "4 corner pieces, and the line cuts the diamond into 2 triangles.",
        },
        {
          prompt: "After adding the counts of the parts of a figure, where should you look for triangles you may have missed?",
          answer: "Along the lines where two parts meet.",
        },
        {
          prompt: "A figure has two separate parts: a rectangle with one diagonal and a square with both diagonals. How many triangles are there?",
          answer: "10",
          method: "\\(2 + 8 = 10\\).",
        },
      ],
      pyqExampleId: "24d33e97-3db4-4d8d-bbf9-5ee32dbbaadd",
      traps: [
        {
          title: "Adding the parts and stopping",
          body:
            "A triangle can use a line from one part and a line from the next. After adding the parts, check every border between them before you choose an option.",
        },
        {
          title: "Counting the diamond as a triangle",
          body:
            "A diamond inside a square has four corners, so it is not a triangle. Only the pieces around it, and the pieces cut from it by other lines, can be triangles.",
        },
      ],
    },
  ],
};
