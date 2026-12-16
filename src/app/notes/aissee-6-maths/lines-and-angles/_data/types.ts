import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_LI_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Lines and Types of Angles",
  title: "Lines and Types of Angles",
  oneLineDefinition:
    "A line has no end points, a ray one and a line segment two; an angle is named acute, right, obtuse, straight, reflex or complete by its measure.",
  whyItMatters:
    "The biggest page of the chapter: thirteen questions, seven EASY and six MODERATE. Two test lines and points, six work out an angle's measure and name its type (one matches a list), and five find angles in a figure or between the hands of a clock.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6lity-lines",
      name: "Lines, rays and line segments",
      intuition:
        "Think of a line as a perfectly straight road that never ends in either direction. A ray is a torch beam: it starts at the torch and goes on forever one way. A line segment is a piece of string pulled tight: it has two ends, so you can measure it.",
      definition:
        "- A **line** goes on forever both ways: **no end points**.\n" +
        "- A **ray** has **one** end point. A **line segment** has **two** and can be measured.\n" +
        "- Through **two points** there is exactly **one** line.\n" +
        "- Through **one point** you can draw **as many lines as you like**.\n" +
        "- Two different lines can cross at **one point at most**.\n" +
        "- On a flat page, two lines either **intersect** (cross) or are **parallel** (never meet).",
      table: {
        columns: ["Figure", "End points", "Can it be measured?"],
        rows: [
          { cells: ["Line", "None", "No, it never ends"] },
          { cells: ["Ray", "One", "No, it never ends on one side"] },
          { cells: ["Line segment", "Two", "Yes"] },
        ],
        caption: "Only a line segment has a length.",
      },
      selfCheckExample: {
        prompt: "How many end points does a ray have?",
        steps: ["It starts at one point and goes on forever the other way."],
        answer: "One",
      },
      practiceSet: [
        { prompt: "How many lines can pass through two given points?", answer: "Exactly one" },
        { prompt: "Two different straight lines cross each other. At how many points do they meet?", answer: "One" },
        { prompt: "Which of these can be measured with a ruler: a line, a ray or a line segment?", answer: "A line segment" },
        { prompt: "What are two lines on a page called if they never meet, however far they are drawn?", answer: "Parallel lines" },
      ],
      pyqExampleId: "d989f694-88fa-4088-aaab-42bf47800040",
      traps: [
        {
          title: "Giving a line two end points",
          body: "A line has no end points. The figure with two end points is a line segment.",
        },
        {
          title: "Letting two lines cross twice",
          body: "Two different straight lines meet at one point at most. Only curves can cross more than once.",
        },
        {
          title: "Thinking only one line passes through a point",
          body: "Through one point you can draw countless lines. It is through two points that only one line can pass.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6lity-measure",
      name: "Types of angles by measure",
      intuition:
        "Open a book a little and the covers make a sharp, acute angle. Open it to stand like an L and it is a right angle. Open it wider and it is obtuse; flat on the table, it is a straight angle. Bend the covers back past flat and the angle is reflex. To name an angle in a question, first work out its measure, then look it up.",
      definition:
        "- A **right angle** is 90°, so **half a right angle** is 45° and a third of one is 30°.\n" +
        "- A **straight angle** is 180° (two right angles); a **complete angle** is 360° (four right angles).\n" +
        "- **Three right angles** make 270°, a reflex angle.\n" +
        "- In a word question, **work out the measure first**: \"29° more than the difference of 120° and 80°\" is 40° + 29° = 69°, so acute.",
      table: {
        columns: ["Type", "Measure"],
        rows: [
          { cells: ["Acute", "More than 0° and less than 90°"] },
          { cells: ["Right", "Exactly 90°"] },
          { cells: ["Obtuse", "More than 90° and less than 180°"] },
          { cells: ["Straight", "Exactly 180°"] },
          { cells: ["Reflex", "More than 180° and less than 360°"] },
          { cells: ["Complete", "Exactly 360°"] },
        ],
        caption: "90° is right, not acute; 180° is straight, not obtuse.",
      },
      selfCheckExample: {
        prompt: "Name the type of an angle of 175°.",
        steps: ["175° is more than 90° and less than 180°."],
        answer: "Obtuse",
      },
      practiceSet: [
        { prompt: "Name the type of an angle that is 3 times half of a right angle.", answer: "3 × 45° = 135°, obtuse" },
        { prompt: "Name the type of an angle whose measure is 40° more than the difference of 150° and 100°.", answer: "50° + 40° = 90°, a right angle" },
        { prompt: "How many degrees are there in two right angles, and what is that angle called?", answer: "180°, a straight angle" },
        { prompt: "Name the type of an angle of 360° − 100°.", answer: "260°, reflex" },
      ],
      pyqExampleId: "92dfe9f8-e6d8-41ff-a129-7f884e6171fc",
      traps: [
        {
          title: "Calling 90° acute",
          body: "Acute means less than 90°. An angle of exactly 90° is a right angle.",
        },
        {
          title: "Calling a straight angle obtuse",
          body: "Obtuse angles are less than 180°. An angle of exactly 180° is a straight angle.",
        },
        {
          title: "Mixing up obtuse and reflex",
          body: "Obtuse is between 90° and 180°; reflex is between 180° and 360°. An angle of 225° is reflex.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6lity-figures",
      name: "Angles in figures and on a clock",
      intuition:
        "A clock face is a full turn of 360° cut into 12 equal spaces, so each space between two numbers is 30°. Count the spaces between the hands and multiply by 30. In a drawn figure, look at each corner: is it sharper than a square corner, a square corner, or wider?",
      definition:
        "- On a clock, each space between two numbers is **30°**.\n" +
        "- At **half past** an hour, the minute hand is at 6 and the hour hand is **halfway** between two numbers.\n" +
        "- The angle round the **outside** of a corner is **360° − the inside angle**. Round a square corner it is 270°, three right angles.\n" +
        "- A corner of a shape that points **inwards** has a reflex angle inside the shape.\n" +
        "- To count angles in a figure, count each closed shape's corners one shape at a time.",
      formula: {
        label: "Angle between clock hands",
        latex: "\\text{angle} = \\text{number of spaces between the hands} \\times 30^\\circ",
        symbols: [{ symbol: "spaces", meaning: "the gaps between neighbouring numbers on the clock face (12 in all)" }],
      },
      authoredExample: {
        prompt: "Find the angle between the hands of a clock at 3:30, and name its type.",
        steps: [
          "At half past, the minute hand points to 6.",
          "The hour hand is halfway between 3 and 4, so it is \\(2\\frac{1}{2}\\) spaces from 6.",
          "Angle: \\(2\\frac{1}{2} \\times 30^\\circ = 75^\\circ\\), which is less than 90°.",
        ],
        answer: "75°, an acute angle",
      },
      selfCheckExample: {
        prompt: "What angle do the hands of a clock make at 9 o'clock?",
        steps: ["From 9 to 12 is 3 spaces: 3 × 30°."],
        answer: "90°, a right angle",
      },
      practiceSet: [
        { prompt: "What angle do the hands of a clock make at 4 o'clock? Name its type.", answer: "4 × 30° = 120°, obtuse" },
        { prompt: "At 12:30 the hour hand is halfway between 12 and 1 and the minute hand points to 6. What angle do the hands make?", answer: "\\(5\\frac{1}{2} \\times 30^\\circ = 165^\\circ\\)" },
        { prompt: "An angle is drawn round the outside of a square's corner. How many degrees is it?", answer: "360° − 90° = 270°" },
        { prompt: "The angle inside a corner is 100°. What is the angle round the outside of the same corner?", answer: "360° − 100° = 260°, reflex" },
      ],
      pyqExampleId: "946832ab-edf2-4982-923b-cdf63995a091",
      traps: [
        {
          title: "Putting the hour hand on the number at half past",
          body: "At 2:30 the hour hand is halfway between 2 and 3, not on the 2. Count half a space for it.",
        },
        {
          title: "Taking the inside angle for the outside one",
          body: "An arc drawn round the outside of a square corner marks 270°, not 90°.",
        },
        {
          title: "Counting angles outside the shapes",
          body: "When a question asks for angles inside a figure, count only the corners of the closed shapes, not the gaps between them.",
        },
      ],
    },
  ],
};
