import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_QU_DIAGONALS_NOTE: SubtopicNote = {
  subtopicName: "Rhombus and Trapezium Diagonals",
  title: "Rhombus and Trapezium Diagonals",
  oneLineDefinition:
    "A rhombus's diagonals cut it into four equal right triangles, which give its side and its area, and in a trapezium the segment joining the midpoints of the diagonals is half the difference of the parallel sides.",
  whyItMatters:
    "Eleven questions in the bank, seven of them MODERATE. Five are rhombus questions: three find a diagonal or the perimeter by Pythagoras on the half-diagonals and two start from the area. Six are one trapezium question set in six different shifts with new numbers each time, and every one of them prints two slant sides that are not needed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruqudi-rhombus",
      name: "Rhombus: half-diagonals and the side",
      intuition:
        "The diagonals of a rhombus cut each other in half and meet at right angles. So the rhombus is four equal right triangles. In each one the two short sides are half-diagonals and the long side is a side of the rhombus.",
      definition:
        "- **Full method:** halve both diagonals, then side\\(^2 =\\) (half of one)\\(^2 +\\) (half of the other)\\(^2\\).\n" +
        "- **Without halving:** \\(d_1^2 + d_2^2 = 4a^2\\). This is the same rule with the halves cleared.\n" +
        "- **Perimeter** \\(= 4a\\). If the perimeter is given, the side is a quarter of it.\n" +
        "- **One diagonal and the side known:** half of the other diagonal \\(= \\sqrt{a^2 - (\\text{half the known one})^2}\\). Double it at the end.\n" +
        "- **Diagonals in a ratio \\(m : n\\):** write them as \\(mk\\) and \\(nk\\); the side is \\(\\frac{k}{2}\\sqrt{m^2 + n^2}\\).\n" +
        "- **Fast route:** take out a common factor, then look for a known triple: 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25; 9, 40, 41. Half-diagonals of 36 and 48 are \\(12 \\times (3, 4)\\), so the side is \\(12 \\times 5 = 60\\).\n" +
        "- **Kite:** its diagonals also meet at right angles, but only the main diagonal is cut in half, and its two pairs of sides differ. Use the two right triangles on each side separately.",
      formula: {
        label: "Side of a rhombus from its diagonals",
        latex:
          "a^2 = \\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2 \\qquad d_1^2 + d_2^2 = 4a^2 \\qquad \\text{perimeter} = 4a",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the side of the rhombus" },
          { symbol: "\\(d_1, d_2\\)", meaning: "the two diagonals" },
        ],
      },
      authoredExample: {
        prompt: "The diagonals of a rhombus are 18 cm and 80 cm. Find its perimeter.",
        steps: [
          "Half-diagonals: 9 cm and 40 cm.",
          "Side \\(= \\sqrt{9^2 + 40^2} = \\sqrt{81 + 1600} = \\sqrt{1681} = 41\\) cm (the 9, 40, 41 triple).",
          "Perimeter \\(= 4 \\times 41 = 164\\) cm.",
        ],
        answer: "164 cm",
      },
      selfCheckExample: {
        prompt: "The perimeter of a rhombus is 52 cm and one of its diagonals is 24 cm. Find the other diagonal.",
        steps: [
          "Side \\(= \\frac{52}{4} = 13\\) cm. Half the known diagonal is 12 cm.",
          "Half the other diagonal \\(= \\sqrt{13^2 - 12^2} = \\sqrt{25} = 5\\) cm.",
          "The other diagonal is \\(2 \\times 5 = 10\\) cm.",
        ],
        answer: "10 cm",
      },
      practiceSet: [
        { prompt: "The diagonals of a rhombus are 30 cm and 16 cm. Find its side.", answer: "17 cm" },
        { prompt: "A rhombus has a side of 29 cm and one diagonal of 40 cm. Find the other diagonal.", answer: "42 cm" },
        {
          prompt: "The diagonals of a rhombus are in the ratio 8 : 15 and its side is 34 cm. Find the longer diagonal.",
          answer: "60 cm",
          method: "Side \\(= \\frac{k}{2} \\times 17 = 34\\), so \\(k = 4\\) and the longer diagonal is \\(15 \\times 4\\).",
        },
        { prompt: "The diagonals of a rhombus are 42 m and 144 m. Find its perimeter.", answer: "300 m" },
        { prompt: "The diagonals of a rhombus are 12 cm and 16 cm. Use \\(d_1^2 + d_2^2 = 4a^2\\) to find its side.", answer: "10 cm" },
      ],
      pyqExampleId: "a97af8cc-4d60-49c8-aa9c-fb81ab920128",
      traps: [
        {
          title: "Putting the full diagonals into Pythagoras",
          body:
            "The right triangles inside a rhombus have the HALF-diagonals as their legs. Diagonals of 18 and 80 give a side of 41; using 18 and 80 themselves gives 82, twice the side.",
        },
        {
          title: "Giving the half as the answer",
          body:
            "Pythagoras gives half of the missing diagonal. With a side of 13 and a known diagonal of 24, the root is 5 and the diagonal is 10. Double the root before you mark.",
        },
        {
          title: "Stopping at the side when the perimeter is asked",
          body:
            "Once the side is found, a perimeter question still needs \\(4 \\times\\) side. The side alone is usually printed as a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruqudi-area",
      name: "Rhombus: area from the diagonals",
      intuition:
        "Draw a rectangle round a rhombus with its sides through the corners. The rectangle measures one diagonal by the other, and the rhombus fills exactly half of it. So the area is half the product of the diagonals.",
      definition:
        "- **Area** \\(= \\frac{1}{2} d_1 d_2\\). This holds for any quadrilateral whose diagonals meet at right angles, so a kite and a square too. A rhombus is also a parallelogram, so its area is also side \\(\\times\\) height.\n" +
        "- **Square:** both diagonals are \\(d\\), so the area is \\(\\frac{d^2}{2}\\).\n" +
        "- **Diagonals in a ratio \\(m : n\\) and the area known:** \\(\\frac{1}{2} \\times mk \\times nk = \\text{area}\\) gives \\(k^2\\). Take the square root as it is, even if it is a surd such as \\(2\\sqrt{3}\\).\n" +
        "- **Diagonals differing by \\(c\\) and the area known:** \\(d(d + c) = 2 \\times \\text{area}\\). Fast route: look for a factor pair of twice the area that differs by \\(c\\), instead of solving the quadratic. A length is never negative, so drop the negative root.\n" +
        "- **Then the side** comes from the half-diagonals, as on the concept above, and the perimeter is 4 times the side.",
      formula: {
        label: "Area of a rhombus",
        latex: "\\text{area} = \\frac{1}{2} d_1 d_2 \\qquad \\text{square: area} = \\frac{d^2}{2}",
      },
      authoredExample: {
        prompt: "The diagonals of a rhombus are in the ratio 3 : 4 and its area is 384 \\(\\text{cm}^2\\). Find its side.",
        steps: [
          "Let the diagonals be \\(3k\\) and \\(4k\\). Area \\(= \\frac{1}{2} \\times 3k \\times 4k = 6k^2 = 384\\), so \\(k^2 = 64\\) and \\(k = 8\\).",
          "The diagonals are 24 cm and 32 cm, and the half-diagonals are 12 cm and 16 cm.",
          "Side \\(= \\sqrt{12^2 + 16^2} = \\sqrt{400} = 20\\) cm.",
          "Check: \\(\\frac{24 \\times 32}{2} = 384\\).",
        ],
        answer: "20 cm",
      },
      selfCheckExample: {
        prompt: "One diagonal of a rhombus is 14 cm longer than the other, and its area is 120 \\(\\text{cm}^2\\). Find its perimeter.",
        steps: [
          "\\(d(d + 14) = 2 \\times 120 = 240\\). The factor pair of 240 that differs by 14 is 10 and 24.",
          "Half-diagonals: 5 cm and 12 cm, so the side is 13 cm (the 5, 12, 13 triple).",
          "Perimeter \\(= 4 \\times 13 = 52\\) cm.",
        ],
        answer: "52 cm",
      },
      practiceSet: [
        { prompt: "The diagonals of a rhombus are 18 cm and 26 cm. Find its area.", answer: "\\(234\\ \\text{cm}^2\\)" },
        { prompt: "A rhombus has an area of 150 \\(\\text{cm}^2\\) and one diagonal of 20 cm. Find the other diagonal.", answer: "15 cm" },
        {
          prompt: "The diagonals of a rhombus are in the ratio 2 : 3 and its area is 108 \\(\\text{cm}^2\\). Find the shorter diagonal.",
          answer: "12 cm",
        },
        { prompt: "The diagonal of a square is 14 cm. Find its area.", answer: "\\(98\\ \\text{cm}^2\\)" },
        {
          prompt: "The diagonals of a rhombus are in the ratio 1 : 2 and its area is 50 \\(\\text{cm}^2\\). Find the longer diagonal.",
          answer: "\\(10\\sqrt{2}\\) cm",
          method: "\\(\\frac{1}{2} \\times k \\times 2k = k^2 = 50\\), so \\(k = 5\\sqrt{2}\\).",
        },
      ],
      pyqExampleId: "5d3ac47a-525b-4e5b-b12f-92d78b38ee05",
      traps: [
        {
          title: "Leaving out the half",
          body:
            "The product of the diagonals is the area of the rectangle round the rhombus, which is twice the rhombus. Diagonals of 18 and 26 give 234, not 468.",
        },
        {
          title: "Forcing k to be a whole number",
          body:
            "If \\(6k^2 = 72\\), then \\(k^2 = 12\\) and \\(k = 2\\sqrt{3}\\). Writing \\(k = 12\\) or \\(k = 3\\) gives diagonals that do not make the area. When the options carry surds, the root is meant to be a surd.",
        },
        {
          title: "Keeping the negative root",
          body:
            "\\(d^2 + 6d - 160 = 0\\) gives \\(d = 10\\) or \\(d = -16\\). A diagonal is a length, so it is 10, and the other diagonal is \\(10 + 6 = 16\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruqudi-trapezium",
      name: "Trapezium: the segment joining the midpoints of the diagonals",
      intuition:
        "Mark the midpoint G of one slant side. In each of two triangles, G and a diagonal's midpoint join two midpoints, so that segment is half the base it faces and runs parallel to the bases. Both pieces start at G and lie on one line, so the segment between the two diagonal midpoints is the gap between them: half the longer base minus half the shorter.",
      definition:
        "- **Midpoint theorem:** in a triangle, the segment joining the midpoints of two sides is parallel to the third side and half as long.\n" +
        "- **Segment joining the midpoints of the diagonals** \\(= \\frac{a - b}{2}\\), where \\(a\\) and \\(b\\) are the parallel sides, longer minus shorter. It lies along the midline, parallel to both bases.\n" +
        "- **Midline** (joining the midpoints of the two slant sides) \\(= \\frac{a + b}{2}\\). It is a different segment: do not mix the two.\n" +
        "- **Find the bases first:** the stem names them with \\(\\parallel\\), for example AB \\(\\parallel\\) DC. The one named first is not always the longer.\n" +
        "- **Speed:** read only the two parallel sides. The slant sides are printed as distractors and are never needed.\n" +
        "- **Check:** midline minus two pieces of half the shorter base: \\(\\frac{a + b}{2} - b = \\frac{a - b}{2}\\).",
      formula: {
        label: "Two segments of a trapezium",
        latex:
          "\\text{joining the diagonals' midpoints} = \\frac{a - b}{2} \\qquad \\text{midline} = \\frac{a + b}{2}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the longer parallel side" },
          { symbol: "\\(b\\)", meaning: "the shorter parallel side" },
        ],
      },
      authoredExample: {
        prompt:
          "PQRS is a trapezium with PQ \\(\\parallel\\) SR, PQ = 50 cm and SR = 18 cm. M and N are the midpoints of the diagonals PR and QS. Find MN.",
        steps: [
          "Let G be the midpoint of PS.",
          "In triangle PSR, G and M are the midpoints of PS and PR, so \\(GM = \\frac{SR}{2} = 9\\) cm, parallel to SR.",
          "In triangle SPQ, G and N are the midpoints of SP and SQ, so \\(GN = \\frac{PQ}{2} = 25\\) cm, parallel to PQ.",
          "Both lie on one line through G, so \\(MN = 25 - 9 = 16\\) cm. Directly: \\(\\frac{50 - 18}{2} = 16\\).",
        ],
        answer: "16 cm",
      },
      selfCheckExample: {
        prompt:
          "The parallel sides of a trapezium are 15 cm and 41 cm. Find the midline and the segment joining the midpoints of the diagonals.",
        steps: [
          "Midline \\(= \\frac{41 + 15}{2} = 28\\) cm.",
          "Segment joining the diagonals' midpoints \\(= \\frac{41 - 15}{2} = 13\\) cm.",
          "Check: \\(28 - 15 = 13\\).",
        ],
        answer: "28 cm and 13 cm",
      },
      practiceSet: [
        {
          prompt: "The parallel sides of a trapezium are 36 cm and 10 cm. Find the length of the segment joining the midpoints of its diagonals.",
          answer: "13 cm",
        },
        {
          prompt: "The parallel sides of a trapezium are 27 cm and 9 cm. Find the segment joining the midpoints of its two slant sides.",
          answer: "18 cm",
        },
        {
          prompt:
            "ABCD is a trapezium with AB \\(\\parallel\\) DC, AB = 8 cm, DC = 30 cm and BC = 13 cm. E and F are the midpoints of the diagonals AC and BD. Find EF.",
          answer: "11 cm",
        },
        {
          prompt:
            "The segment joining the midpoints of the diagonals of a trapezium is 7 cm and the shorter parallel side is 12 cm. Find the longer parallel side.",
          answer: "26 cm",
        },
        {
          prompt:
            "A trapezium's midline is 20 cm and the segment joining the midpoints of its diagonals is 6 cm. Find its two parallel sides.",
          answer: "26 cm and 14 cm",
        },
      ],
      pyqExampleId: "a7185abb-599a-4ea0-81da-afff2cbf46c5",
      traps: [
        {
          title: "Adding the bases",
          body:
            "Half the SUM of the parallel sides is the midline, which joins the midpoints of the slant sides. The segment joining the midpoints of the diagonals is half the DIFFERENCE.",
        },
        {
          title: "Forgetting to halve",
          body:
            "For parallel sides of 40 cm and 16 cm, the segment is \\(\\frac{40 - 16}{2} = 12\\) cm. The bare difference, 24, is twice it.",
        },
        {
          title: "Using the slant sides",
          body:
            "The two slant sides change the trapezium's height, not this segment. They are printed only to slow you down; some printed sets of four sides could not even form a real trapezium.",
        },
        {
          title: "Taking the first-named base as the longer",
          body:
            "In AB \\(\\parallel\\) DC, AB may be the shorter side. Subtract the shorter from the longer, whichever letter comes first.",
        },
      ],
    },
  ],
};
