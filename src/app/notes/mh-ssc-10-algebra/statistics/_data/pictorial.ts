import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_ST_PICTORIAL_NOTE: SubtopicNote = {
  subtopicName: "Pictorial Representation of Statistical Data",
  title: "Histogram, Frequency Polygon and Pie Diagram",
  oneLineDefinition:
    "A histogram draws each class as a rectangle whose height is its frequency, a frequency polygon joins the points (class mark, frequency), and a pie diagram shows each component as a sector whose central angle is its share of 360°.",
  whyItMatters:
    "72 questions, twenty-eight of them from board papers. A pie diagram came in every board year in the bank (2016 to 2020 and 2023 to 2026): central angles to find or to complete in an activity table, or amounts to read from a drawn diagram. A histogram was asked in every board year except 2023, twice with a missing frequency to find first (2019, 2025), and a frequency polygon in 2016, 2018, 2023, 2024 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssast-histogram",
      name: "Drawing a histogram",
      intuition:
        "A histogram is a picture of a grouped frequency table. Each class becomes a rectangle standing on the X-axis, and its height shows how many scores are in that class. The rectangles touch, because the classes run on without a break.",
      definition:
        "- If the given classes are **not continuous**, make them continuous. Such classes are called **extended class intervals**: with a gap of 1, subtract 0.5 from each lower limit and add 0.5 to each upper limit (8-9, 10-11 become 7.5-9.5, 9.5-11.5).\n" +
        "- Show the classes on the **X-axis** with a proper scale.\n" +
        "- Show the frequencies on the **Y-axis** with a proper scale.\n" +
        "- Taking each class as the base, draw **rectangles with heights proportional to the frequencies**, side by side with no gaps.\n" +
        "- If the first class does not start at 0, draw the **krink mark** (a small zig-zag) on the X-axis between the origin and the first class: it shows there are no observations up to the first class.\n" +
        "- Write the scale of both axes on the graph. If a frequency is unknown, find it first from the total.",
      formula: {
        label: "Making classes continuous",
        latex: "\\text{new lower limit} = \\text{lower limit} - \\frac{\\text{gap}}{2}, \\qquad \\text{new upper limit} = \\text{upper limit} + \\frac{\\text{gap}}{2}",
      },
      authoredExample: {
        prompt: "Draw a histogram: marks 10-19, 20-29, 30-39, 40-49 obtained by 6, 14, 10 and 4 students.",
        steps: [
          "The classes have a gap of 1, so make them continuous: 9.5-19.5, 19.5-29.5, 29.5-39.5, 39.5-49.5.",
          "X-axis: marks, 1 cm = 10 marks, with a krink mark between 0 and 9.5.",
          "Y-axis: number of students, 1 cm = 2 students.",
          "On each continuous class draw a rectangle of height 6, 14, 10 and 4, the rectangles touching each other.",
        ],
        answer: "Four adjacent rectangles; the tallest (14) stands on 19.5-29.5.",
      },
      selfCheckExample: {
        prompt: "The classes 0-10, 10-20, 20-30, 30-40 have frequencies 12, \\(x\\), 18 and \\(2x\\), and the total frequency is 60. Find \\(x\\) and the heights of the four rectangles of the histogram.",
        steps: [
          "\\(12 + x + 18 + 2x = 60\\), so \\(3x + 30 = 60\\) and \\(x = 10\\).",
          "The frequencies are 12, 10, 18, 20.",
        ],
        answer: "\\(x = 10\\); heights 12, 10, 18 and 20",
      },
      practiceSet: [
        { prompt: "Make the classes 5-9, 10-14, 15-19 continuous.", answer: "4.5-9.5, 9.5-14.5, 14.5-19.5" },
        { prompt: "In a histogram, what does the height of each rectangle show?", answer: "The frequency of that class" },
        { prompt: "Why do the rectangles of a histogram touch each other?", answer: "The classes are continuous: each class ends where the next begins" },
        { prompt: "The first class of a table is 60-80. Where is the krink mark drawn?", answer: "On the X-axis, between the origin and 60" },
      ],
      pyqExampleId: "4626b3b7-f6d6-48a1-a29e-3a57239c3ae2",
      traps: [
        {
          title: "Leaving gaps between the bars",
          body: "Bars with gaps make a bar diagram, not a histogram. In a histogram each rectangle stands on its whole class and touches the next one.",
        },
        {
          title: "Drawing classes with gaps as they are printed",
          body: "Classes like 2-3, 4-5, 6-7 must first become 1.5-3.5, 3.5-5.5, 5.5-7.5; otherwise the rectangles cannot touch.",
        },
        {
          title: "No scale on the graph",
          body: "Write the scale of the X-axis and the Y-axis on the graph paper, and use the krink mark when the X-axis does not start at 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssast-polygon",
      name: "Drawing and reading a frequency polygon",
      intuition:
        "Join the middle of the top of each histogram rectangle and you get a frequency polygon. It is closed at both ends by imagining one empty class before the first class and one after the last.",
      definition:
        "- **With a histogram:** mark the mid-point of the upper side of each rectangle. Assume a rectangle of zero height before the first rectangle and one after the last, and mark their mid-points. Join all the mid-points in order by line segments.\n" +
        "- **Without a histogram:** find the class mark of each class and plot the points (class mark, frequency). Add the class marks of the class before the first and the class after the last, each with frequency 0. Join the points in order.\n" +
        "- Making classes continuous does not change the class marks, so the points stay the same.\n" +
        "- **Reading a polygon:** the x-coordinate of a vertex is a class mark and its y-coordinate is that class's frequency. Where the polygon meets the X-axis, the frequency is 0.\n" +
        "- From a class mark and the class width, get the class: class mark 85 with width 10 is the class 80-90.",
      formula: {
        label: "Points of a frequency polygon",
        latex: "(x_i, f_i), \\qquad x_i = \\frac{\\text{lower limit} + \\text{upper limit}}{2}",
      },
      authoredExample: {
        prompt: "Draw a frequency polygon without drawing a histogram: classes 10-20, 20-30, 30-40, 40-50 with frequencies 5, 12, 9, 4.",
        steps: [
          "Class marks: 15, 25, 35, 45. Points: (15, 5), (25, 12), (35, 9), (45, 4).",
          "The class before the first is 0-10 (class mark 5) and the class after the last is 50-60 (class mark 55), both with frequency 0: points (5, 0) and (55, 0).",
          "Take class marks on the X-axis and frequencies on the Y-axis, plot the six points and join them in order by line segments.",
        ],
        answer: "The closed polygon through (5, 0), (15, 5), (25, 12), (35, 9), (45, 4), (55, 0)",
      },
      selfCheckExample: {
        prompt: "The classes 4-8, 8-12, 12-16 have frequencies 3, 7 and 5. Write every point to be plotted for the frequency polygon.",
        steps: [
          "Class marks: 6, 10, 14.",
          "Closing points: class marks 2 (class 0-4) and 18 (class 16-20), with frequency 0.",
        ],
        answer: "(2, 0), (6, 3), (10, 7), (14, 5), (18, 0)",
      },
      practiceSet: [
        { prompt: "Write the point for the class 11-15 with frequency 9 on a frequency polygon.", answer: "(13, 9)" },
        { prompt: "A frequency polygon has a vertex at (45, 18), and the classes are 10 wide. Which class is it, and what is its frequency?", answer: "Class 40-50, frequency 18" },
        { prompt: "The classes are 100-150, 150-200, 200-250, 250-300, 300-350. At which two points is the frequency polygon closed?", answer: "(75, 0) and (375, 0)" },
        { prompt: "On a frequency polygon of classes 10 wide, the highest vertex is (65, 40). Which class has the maximum frequency?", answer: "60-70" },
      ],
      pyqExampleId: "4bb47b56-dbc6-4336-813c-790f090c457a",
      traps: [
        {
          title: "Plotting a class limit instead of the class mark",
          body: "The x-coordinate of each point is the class mark. For the class 4-6 with frequency 8 the point is (5, 8), not (4, 8).",
        },
        {
          title: "Leaving the polygon open",
          body: "Close it at both ends with the class marks of an imagined class before the first and after the last, each with frequency 0.",
        },
        {
          title: "Joining the corners of the rectangles",
          body: "When the polygon is drawn on a histogram, join the mid-points of the tops of the rectangles, not their corners.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssast-pie-angles",
      name: "Central angles and drawing a pie diagram",
      intuition:
        "The whole circle, 360°, stands for the whole data. Each component gets the same share of 360° as its share of the total, so a component that is half the data gets 180°.",
      definition:
        "- In a pie diagram the data is shown in a circle, and each component by a **sector proportional to it**. The angle of a sector at the centre is its **central angle**.\n" +
        "- Central angle \\(\\theta = \\dfrac{\\text{number of scores in the component}}{\\text{total number of scores}} \\times 360^\\circ\\).\n" +
        "- For percentages the total is 100: \\(\\theta = \\dfrac{\\text{percentage}}{100} \\times 360^\\circ\\), so 1% is \\(3.6^\\circ\\).\n" +
        "- Check that the central angles add up to \\(360^\\circ\\).\n" +
        "- Draw a circle of a suitable radius, draw one radius, and mark the sectors one after another with a protractor. Label each sector.\n" +
        "- If a component is unknown (like \\(a\\) and \\(2a\\)), find it first from the total.",
      formula: {
        label: "Central angle of a sector",
        latex: "\\theta = \\frac{\\text{Number of scores in the component}}{\\text{Total number of scores}} \\times 360^\\circ",
      },
      authoredExample: {
        prompt: "Of 60 students, 22 like cricket, 17 like football, 13 like kabaddi and 8 like chess. Find the central angles for a pie diagram.",
        steps: [
          "Cricket: \\(\\dfrac{22}{60} \\times 360^\\circ = 132^\\circ\\)",
          "Football: \\(\\dfrac{17}{60} \\times 360^\\circ = 102^\\circ\\)",
          "Kabaddi: \\(\\dfrac{13}{60} \\times 360^\\circ = 78^\\circ\\)",
          "Chess: \\(\\dfrac{8}{60} \\times 360^\\circ = 48^\\circ\\)",
          "Check: \\(132 + 102 + 78 + 48 = 360\\). Draw a circle and mark sectors of these angles.",
        ],
        answer: "132°, 102°, 78° and 48°",
      },
      selfCheckExample: {
        prompt: "In a survey, 25% of the people chose tea. What is the central angle of the tea sector?",
        steps: [
          "\\(\\theta = \\dfrac{25}{100} \\times 360^\\circ\\)",
        ],
        answer: "90°",
      },
      practiceSet: [
        { prompt: "A family spends ₹ 4,500 of its monthly expense of ₹ 18,000 on food. Find the central angle for food.", answer: "\\(\\dfrac{4500}{18000} \\times 360^\\circ = 90^\\circ\\)" },
        { prompt: "Four percentages are 45, 25, \\(x\\) and 10. Find \\(x\\) and the central angle of its sector.", answer: "\\(x = 20\\); \\(\\dfrac{20}{100} \\times 360^\\circ = 72^\\circ\\)" },
        { prompt: "Three sectors of a pie diagram have central angles 110°, 95° and 85°. Find the fourth.", answer: "\\(360^\\circ - 290^\\circ = 70^\\circ\\)" },
        { prompt: "What central angle shows 1% of the data?", answer: "\\(3.6^\\circ\\)" },
      ],
      pyqExampleId: "4fad84fc-4ddc-4fe7-a595-fe4f78b1570e",
      traps: [
        {
          title: "Angles that do not add up to 360°",
          body: "Add the central angles before drawing. If they do not total \\(360^\\circ\\), the total or one of the divisions is wrong.",
        },
        {
          title: "Using the wrong total for percentages",
          body: "When the data is in percentages, divide by 100, not by the number of people: 40% of the persons gets \\(\\dfrac{40}{100} \\times 360^\\circ = 144^\\circ\\) (board 2026 MCQ).",
        },
        {
          title: "Leaving boxes empty in the activity",
          body: "In a complete-the-activity table, fill the angle of every row and the total \\(360^\\circ\\); each box carries marks (board 2020, 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssast-pie-reading",
      name: "Reading a pie diagram",
      intuition:
        "Read a pie diagram backwards. If the amount and the angle of one sector are known, the full 360° gives the total, and the total gives the amount of every other sector.",
      definition:
        "- Amount in a sector \\(= \\dfrac{\\theta}{360^\\circ} \\times \\text{total}\\).\n" +
        "- If a sector of angle \\(\\theta\\) stands for a known amount, total \\(= \\dfrac{360^\\circ}{\\theta} \\times\\) that amount.\n" +
        "- Percentage shown by a sector \\(= \\dfrac{\\theta}{360^\\circ} \\times 100\\); if the sectors are labelled in percent, the total is found from the percentage of the known part.\n" +
        "- A missing central angle is \\(360^\\circ\\) minus the sum of the others.\n" +
        "- The largest sector is the largest component: the winner of an election, the game liked most. The difference of two amounts can come from the difference of their angles.",
      formula: {
        label: "Reading a sector",
        latex: "\\text{Amount} = \\frac{\\theta}{360^\\circ} \\times \\text{Total}, \\qquad \\text{Total} = \\frac{360^\\circ}{\\theta} \\times \\text{amount in that sector}",
      },
      authoredExample: {
        prompt: "In a pie diagram of a family's monthly expense, rent is shown by a sector of 72° and is ₹ 6,000. Food is shown by a sector of 135°. Find the total expense and the expense on food.",
        steps: [
          "Total \\(= \\dfrac{360}{72} \\times 6000 = 5 \\times 6000 = 30000\\)",
          "Food \\(= \\dfrac{135}{360} \\times 30000 = 11250\\)",
        ],
        answer: "Total ₹ 30,000; food ₹ 11,250",
      },
      selfCheckExample: {
        prompt: "In a pie diagram of 2,000 students, the hockey sector has a central angle of 54°. How many students like hockey?",
        steps: [
          "\\(\\dfrac{54}{360} \\times 2000 = 300\\)",
        ],
        answer: "300 students",
      },
      practiceSet: [
        { prompt: "A sector has a central angle of 90°. What percentage of the data does it show?", answer: "\\(\\dfrac{90}{360} \\times 100 = 25\\%\\)" },
        { prompt: "In a pie diagram of 1,800 votes, the winner's sector is 150° and the next candidate's is 110°. By how many votes did the winner win?", answer: "\\(\\dfrac{40}{360} \\times 1800 = 200\\) votes" },
        { prompt: "Two-wheelers are 35% of the vehicles at a signal, and there are 700 two-wheelers. How many vehicles are there in all?", answer: "\\(\\dfrac{700 \\times 100}{35} = 2000\\)" },
      ],
      pyqExampleId: "a0a1e579-79d0-404d-95e2-0d6b4de7ce0d",
      traps: [
        {
          title: "Taking the total from the wrong sector",
          body: "Use the angle of the sector whose amount is given. If shares of ₹ 2,000 have a 60° sector, the total is \\(\\dfrac{360}{60} \\times 2000 = 12000\\) (board 2024).",
        },
        {
          title: "Forgetting the unlabelled sector",
          body: "When only some angles are printed, the last sector is \\(360^\\circ\\) minus the rest. Find it before reading its amount (board 2017, the industry sector).",
        },
        {
          title: "Reading a percentage as degrees",
          body: "A sector labelled 30% has a central angle of \\(108^\\circ\\), not \\(30^\\circ\\). Convert before using the angle formula.",
        },
      ],
    },
  ],
};
