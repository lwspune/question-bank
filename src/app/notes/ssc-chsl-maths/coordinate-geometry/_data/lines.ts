import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_CG_LINES_NOTE: SubtopicNote = {
  subtopicName: "Lines, Distance and Area",
  title: "Lines, Distance and Area",
  oneLineDefinition:
    "A straight line on the grid is fixed by its slope and one point on it, and every length or area on the grid comes straight from the coordinates of the ends or corners.",
  whyItMatters:
    "Nine questions in the bank, all EASY, two from the 2024 shifts and seven from the 2025 shifts. Six of them ask about lines (a slope, an intercept, an equation, where two lines meet, a parallel line) and three ask for a length or an area. Each one is a single formula used once, so the marks go to the student who knows the formula without thinking and keeps the minus signs straight.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslcgli-slope",
      name: "Slope and intercepts read off an equation",
      intuition:
        "Slope is how steep a road is: how many steps you climb for every step you walk forward. A climb is a positive slope, a fall is a negative one, and a flat road has slope zero. The intercepts are the two places where the road crosses the two axes.",
      definition:
        "- **Slope from two points**: rise over run, \\(m = \\frac{y_2 - y_1}{x_2 - x_1}\\). Take both differences in the same order.\n" +
        "- **Slope from \\(y = mx + c\\)**: the number in front of \\(x\\) once \\(y\\) stands alone; \\(c\\) is where the line cuts the y-axis.\n" +
        "- **Fast route for \\(ax + by + c = 0\\)**: slope \\(= -\\frac{a}{b}\\), read straight off without rearranging. It is safe only when the x term, the y term and the constant are all on one side, equal to zero.\n" +
        "- **Intercepts**: put \\(y = 0\\) to find where the line cuts the x-axis, and \\(x = 0\\) for the y-axis. For \\(ax + by = k\\) they are \\(\\frac{k}{a}\\) and \\(\\frac{k}{b}\\), which is the intercept form \\(\\frac{x}{p} + \\frac{y}{q} = 1\\).\n" +
        "- **Special lines**: \\(y = 4\\) is flat, slope 0. \\(x = 4\\) stands straight up and has no slope at all (it is undefined, not zero).",
      formula: {
        label: "Slope from two points, slope of a general line, intercept form",
        latex: "m = \\frac{y_2 - y_1}{x_2 - x_1} \\qquad ax + by + c = 0 \\;\\Rightarrow\\; m = -\\frac{a}{b} \\qquad \\frac{x}{p} + \\frac{y}{q} = 1",
        symbols: [
          { symbol: "m", meaning: "the slope" },
          { symbol: "p", meaning: "where the line cuts the x-axis" },
          { symbol: "q", meaning: "where the line cuts the y-axis" },
        ],
      },
      authoredExample: {
        prompt: "For the line \\(5x + 4y = 20\\), find the slope and the points where it cuts the two axes.",
        steps: [
          "Slope \\(= -\\frac{a}{b} = -\\frac{5}{4}\\).",
          "Put \\(y = 0\\): \\(5x = 20\\), so it cuts the x-axis at \\((4, 0)\\).",
          "Put \\(x = 0\\): \\(4y = 20\\), so it cuts the y-axis at \\((0, 5)\\).",
          "Check the slope from these two points: \\(\\frac{5 - 0}{0 - 4} = -\\frac{5}{4}\\).",
        ],
        answer: "Slope \\(-\\frac{5}{4}\\); it cuts the axes at \\((4, 0)\\) and \\((0, 5)\\)",
      },
      selfCheckExample: {
        prompt: "Find the slope of the line through \\((-1, 4)\\) and \\((3, -8)\\).",
        steps: ["Rise \\(= -8 - 4 = -12\\). Run \\(= 3 - (-1) = 4\\).", "Slope \\(= \\frac{-12}{4} = -3\\)."],
        answer: "\\(-3\\)",
      },
      practiceSet: [
        { prompt: "Find the slope of the line \\(7x - 2y + 5 = 0\\).", answer: "\\(\\frac{7}{2}\\) (\\(-\\frac{7}{-2}\\))" },
        { prompt: "Where does the line \\(3x + 4y = 24\\) cut the y-axis?", answer: "At \\((0, 6)\\), so the y-intercept is 6" },
        { prompt: "Find the x-intercept of the line \\(6x - 5y = 30\\).", answer: "5" },
        { prompt: "Find the slope of the line through \\((2, 1)\\) and \\((6, 9)\\).", answer: "2 (\\(\\frac{8}{4}\\))" },
        { prompt: "What is the slope of the line \\(y = 4\\)?", answer: "0 (the line is flat)" },
      ],
      pyqExampleId: "e732b41c-43c2-4016-9094-e89f664bf09f",
      traps: [
        {
          title: "Dropping the minus sign in minus a over b",
          body:
            "For \\(3x + 2y = 7\\) the slope is \\(-\\frac{3}{2}\\), not \\(\\frac{3}{2}\\). The minus belongs to the rule itself, and a minus inside a or b then changes the sign again.",
        },
        {
          title: "Reading the slope before y stands alone",
          body:
            "In \\(3y = 6x + 9\\) the slope is not 6. Divide by 3 first: \\(y = 2x + 3\\), so the slope is 2 and the y-intercept is 3.",
        },
        {
          title: "Giving the y-intercept when the x-intercept is asked",
          body:
            "The x-intercept is found by putting \\(y = 0\\), and it lies on the x-axis. Both intercepts usually sit among the options, so check which axis the question names.",
        },
        {
          title: "Calling the slope of a standing line zero",
          body:
            "A flat line such as \\(y = 4\\) has slope 0. A line that stands straight up, such as \\(x = 4\\), has no slope: its run is zero and you cannot divide by zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcgli-equation",
      name: "Writing a line from a point and its slope",
      intuition:
        "Knowing one spot on a road and how steep the road is tells you the whole road. The point-slope form simply says that from your known point, every step across changes the height by the slope.",
      definition:
        "- **Point-slope form**: through \\((x_1, y_1)\\) with slope \\(m\\), the line is \\(y - y_1 = m(x - x_1)\\). Open the bracket and tidy up.\n" +
        "- **Slope-intercept form**: \\(y = mx + c\\), where \\(c\\) is the y-intercept. Use it straight away only when the given point is on the y-axis, that is \\((0, c)\\).\n" +
        "- **Two points given**: find the slope from them first, then use either point in the point-slope form.\n" +
        "- **Fast route (test the options)**: keep only the options with the right slope, then put the given point into each one left. This is always safe, but never stop at the slope: two options can share a slope and differ only in the constant.",
      formula: {
        label: "Point-slope form and slope-intercept form",
        latex: "y - y_1 = m(x - x_1) \\qquad y = mx + c",
        symbols: [
          { symbol: "\\((x_1, y_1)\\)", meaning: "a point the line passes through" },
          { symbol: "m", meaning: "the slope" },
          { symbol: "c", meaning: "the y-intercept" },
        ],
      },
      authoredExample: {
        prompt: "Find the equation of the line through \\((-2, 7)\\) with slope 4.",
        steps: [
          "Point-slope form: \\(y - 7 = 4(x - (-2)) = 4(x + 2)\\).",
          "Open the bracket: \\(y - 7 = 4x + 8\\), so \\(y = 4x + 15\\).",
          "Check with the point: at \\(x = -2\\), \\(y = -8 + 15 = 7\\).",
        ],
        answer: "\\(y = 4x + 15\\)",
      },
      selfCheckExample: {
        prompt: "Find the equation of the line through \\((1, 2)\\) and \\((4, 11)\\).",
        steps: [
          "Slope \\(= \\frac{11 - 2}{4 - 1} = \\frac{9}{3} = 3\\).",
          "\\(y - 2 = 3(x - 1)\\), so \\(y = 3x - 1\\).",
          "Check the second point: \\(3 \\times 4 - 1 = 11\\).",
        ],
        answer: "\\(y = 3x - 1\\)",
      },
      practiceSet: [
        { prompt: "Write the equation of the line with slope 5 and y-intercept \\(-3\\).", answer: "\\(y = 5x - 3\\)" },
        {
          prompt: "Find the equation of the line through \\((0, 6)\\) with slope \\(-\\frac{1}{2}\\).",
          answer: "\\(y = -\\frac{1}{2}x + 6\\), that is \\(x + 2y = 12\\)",
        },
        { prompt: "Find the equation of the line through \\((2, -1)\\) with slope \\(-3\\).", answer: "\\(y = -3x + 5\\)" },
        { prompt: "Find the equation of the line through \\((-1, -4)\\) and \\((3, 4)\\).", answer: "\\(y = 2x - 2\\) (slope 2)" },
      ],
      pyqExampleId: "4fbd8891-38ea-420a-be20-6d5dc1f34a7a",
      traps: [
        {
          title: "Getting the sign wrong inside the bracket",
          body:
            "Through \\((-2, 7)\\) the bracket is \\(x + 2\\), because \\(x - (-2) = x + 2\\). Writing \\(x - 2\\) moves the line to the point \\((2, 7)\\) instead.",
        },
        {
          title: "Using the point's y as the intercept",
          body:
            "The c in \\(y = mx + c\\) is the y-intercept only when the point is \\((0, c)\\). Through \\((3, 4)\\) with slope 2 the line is \\(y = 2x - 2\\), not \\(y = 2x + 4\\).",
        },
        {
          title: "Stopping after the slope matches",
          body:
            "Options are often built with the right slope and the wrong constant. After the slope check, put the given point into the option you pick.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcgli-pair",
      name: "Two lines: where they meet, parallel or perpendicular",
      intuition:
        "Two roads with the same steepness run side by side and never meet: they are parallel. Two roads that cross at a right angle are perpendicular. Any other pair crosses at exactly one point, and that point lies on both roads at once.",
      definition:
        "- **Meeting point**: solve the two equations together. If both are written as \\(y = \\dots\\), set the right sides equal; otherwise add or subtract to remove one letter.\n" +
        "- **Fast route for the meeting point**: put each option into BOTH equations. A point that fits only one line is a trap option.\n" +
        "- **Parallel lines** have equal slopes. A line parallel to \\(ax + by + c = 0\\) is \\(ax + by + k = 0\\): the same a and b, a new constant. The same constant gives the same line, not a parallel one. Multiples count too: \\(6x + 4y = 1\\) is parallel to \\(3x + 2y = 5\\), since a to b is the same ratio.\n" +
        "- **Perpendicular lines** have slopes that multiply to \\(-1\\), so one slope is the negative reciprocal of the other. Fast form: swap a and b and change one sign, \\(bx - ay + k = 0\\).\n" +
        "- The product rule fails for a flat line and a standing line (\\(y = 2\\) and \\(x = 3\\)): they are perpendicular, but the standing line has no slope to multiply.",
      formula: {
        label: "Parallel and perpendicular lines",
        latex: "m_1 = m_2 \\text{ (parallel)} \\qquad m_1 m_2 = -1 \\text{ (perpendicular)} \\qquad ax + by + c = 0 \\perp bx - ay + k = 0",
        symbols: [
          { symbol: "\\(m_1, m_2\\)", meaning: "the slopes of the two lines" },
          { symbol: "k", meaning: "a new constant, found from a point the line must pass through" },
        ],
      },
      authoredExample: {
        prompt: "Find the point where the lines \\(2x + y = 11\\) and \\(x - y = 1\\) meet.",
        steps: [
          "Add the two equations: the y terms cancel and \\(3x = 12\\), so \\(x = 4\\).",
          "From \\(x - y = 1\\): \\(y = 4 - 1 = 3\\).",
          "Check in the first line: \\(2 \\times 4 + 3 = 11\\).",
        ],
        answer: "\\((4, 3)\\)",
      },
      selfCheckExample: {
        prompt: "Find the line through \\((1, 2)\\) perpendicular to \\(3x + 4y = 5\\).",
        steps: [
          "Swap a and b and change one sign: \\(4x - 3y + k = 0\\).",
          "Put in \\((1, 2)\\): \\(4 - 6 + k = 0\\), so \\(k = 2\\).",
          "Check: the slopes are \\(-\\frac{3}{4}\\) and \\(\\frac{4}{3}\\), and their product is \\(-1\\).",
        ],
        answer: "\\(4x - 3y + 2 = 0\\)",
      },
      practiceSet: [
        { prompt: "Are the lines \\(4x + 6y = 9\\) and \\(2x + 3y = 1\\) parallel?", answer: "Yes: both slopes are \\(-\\frac{2}{3}\\)" },
        { prompt: "Find the slope of a line perpendicular to \\(y = 5x - 2\\).", answer: "\\(-\\frac{1}{5}\\)" },
        { prompt: "Where do the lines \\(y = 2x + 1\\) and \\(y = -x + 7\\) meet?", answer: "\\((2, 5)\\)" },
        { prompt: "Find k if the line \\(kx + 2y = 3\\) is parallel to \\(3x + y = 4\\).", answer: "6 (\\(-\\frac{k}{2} = -3\\))" },
        { prompt: "Find the line through \\((2, -1)\\) parallel to \\(x + 3y = 7\\).", answer: "\\(x + 3y + 1 = 0\\)" },
      ],
      pyqExampleId: "ac0a0234-affe-471c-b474-928d97796070",
      traps: [
        {
          title: "Taking only the negative for a perpendicular slope",
          body:
            "A line perpendicular to one of slope 2 has slope \\(-\\frac{1}{2}\\), not \\(-2\\). Flip the fraction and change the sign; then the product is \\(-1\\).",
        },
        {
          title: "Judging parallel by the x term alone",
          body:
            "\\(y = 3x + 1\\) and \\(3x + y = 4\\) both show a 3, but their slopes are 3 and \\(-3\\). Find each slope properly before you compare.",
        },
        {
          title: "Keeping the old constant",
          body:
            "\\(ax + by + c = 0\\) with the same constant c is the very same line. A parallel line needs a different constant, fixed by a point or by the options.",
        },
        {
          title: "Testing a meeting point in one line only",
          body:
            "For \\(2x + y = 11\\) and \\(x - y = 1\\), the point \\((5, 1)\\) fits the first line but gives \\(5 - 1 = 4\\) in the second. The meeting point must fit both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcgli-length",
      name: "Lengths and areas from coordinates",
      intuition:
        "The gap between two points is the long side of a right triangle whose other two sides run along the grid lines. An area is easiest when one side lies flat along a grid line, because then you can read the base and the height by counting.",
      definition:
        "- **Distance between two points**: \\(d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\). This is Pythagoras on the grid, so the triples 3-4-5, 5-12-13, 8-15-17 and 7-24-25 give the answer at a glance.\n" +
        "- **The piece of a line between the axes**: for \\(ax + by = k\\) its ends are the two intercepts \\(p\\) and \\(q\\), so its length is \\(\\sqrt{p^2 + q^2}\\).\n" +
        "- **Distance from a point to a line**: write the line as \\(ax + by + c = 0\\) first, then use \\(\\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}\\). A circle that touches a line has this distance from its centre as its radius.\n" +
        "- **Area of a triangle from its corners**: \\(\\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|\\).\n" +
        "- **Fast route**: if a side lies on an axis or on a line like \\(y = 3\\), take base \\(\\times\\) height (halved for a triangle). The height must be the straight up gap at right angles to that base, never a slanted side.",
      formula: {
        label: "Distance between points, distance to a line, area of a triangle",
        latex:
          "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \\qquad \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}} \\qquad \\text{Area} = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|",
        symbols: [
          { symbol: "d", meaning: "the distance between the two points" },
          { symbol: "\\((x_1, y_1)\\)", meaning: "the point whose distance from the line is wanted" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of the triangle with corners \\((1, 2)\\), \\((5, 2)\\) and \\((3, 7)\\).",
        steps: [
          "Two corners lie on \\(y = 2\\), so the base is \\(5 - 1 = 4\\).",
          "The third corner is at height 7, so the height is \\(7 - 2 = 5\\).",
          "Area \\(= \\frac{1}{2} \\times 4 \\times 5 = 10\\).",
          "Check with the formula: \\(\\frac{1}{2}|1(2 - 7) + 5(7 - 2) + 3(2 - 2)| = \\frac{1}{2}|-5 + 25 + 0| = 10\\).",
        ],
        answer: "10 square units",
      },
      selfCheckExample: {
        prompt: "Find the distance between the points \\((-2, 3)\\) and \\((4, -5)\\).",
        steps: [
          "Across: \\(4 - (-2) = 6\\). Up and down: \\(-5 - 3 = -8\\).",
          "\\(d = \\sqrt{36 + 64} = \\sqrt{100} = 10\\) (the 6-8-10 triple).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Find the length of the part of the line \\(8x + 15y = 120\\) that lies between the two axes.", answer: "17 (ends at \\((15, 0)\\) and \\((0, 8)\\))" },
        { prompt: "Find the distance of the point \\((1, -2)\\) from the line \\(3x - 4y + 4 = 0\\).", answer: "3 (\\(\\frac{15}{5}\\))" },
        { prompt: "A circle with centre \\((0, 0)\\) touches the line \\(5x + 12y = 39\\). Find its radius.", answer: "3 (\\(\\frac{39}{13}\\))" },
        { prompt: "Find the area of the triangle with corners \\((0, 0)\\), \\((6, 0)\\) and \\((2, 5)\\).", answer: "15 square units" },
      ],
      pyqExampleId: "3ae1eb1a-cafc-4388-a061-75890a5969c7",
      traps: [
        {
          title: "Subtracting a negative coordinate wrongly",
          body:
            "From \\(x = -2\\) to \\(x = 4\\) the gap is \\(4 - (-2) = 6\\), not 2. Put every negative coordinate in brackets before you subtract.",
        },
        {
          title: "Using the line before moving every term to one side",
          body:
            "For \\(3x - 4y = -4\\) the c in the distance formula is \\(+4\\), from \\(3x - 4y + 4 = 0\\). Putting in \\(-4\\) changes the top of the fraction and the answer.",
        },
        {
          title: "Forgetting the half or the absolute value",
          body:
            "The corner formula gives twice the triangle's area until you halve it, and it can come out negative when the corners are taken the other way round. Area is never negative: drop the sign.",
        },
        {
          title: "Taking a slanted side as the height",
          body:
            "For the parallelogram with corners \\((0, 0)\\), \\((6, 0)\\), \\((8, 3)\\) and \\((2, 3)\\), the slanted side is \\(\\sqrt{13}\\) but the height is 3, so the area is \\(6 \\times 3 = 18\\).",
        },
      ],
    },
  ],
};
