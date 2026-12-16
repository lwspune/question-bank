import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_IG_COORDINATES_NOTE: SubtopicNote = {
  subtopicName: "Coordinates and Graphs",
  title: "Coordinates and Graphs",
  oneLineDefinition:
    "A point on a graph is named by its coordinates (x, y): x tells how far it is from the y-axis and y tells how far it is from the x-axis.",
  whyItMatters:
    "All seven questions of the chapter are on this page. Three test coordinates and the axes (the abscissa, a point on the y-axis, points with the same x), three find a distance or an area from coordinates, and one asks which line graph cannot show temperature against time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9igco-axes",
      name: "Coordinates and the axes",
      intuition:
        "A graph is a grid with two number lines: the x-axis across and the y-axis up. To reach the point (3, 2), start at the origin, walk 3 steps across, then 2 steps up. The first number is always the step across.",
      definition:
        "- A point is written **(x, y)**. The **x-coordinate** is the **abscissa**; the **y-coordinate** is the **ordinate**.\n" +
        "- The abscissa is the point's distance from the **y-axis**; the ordinate is its distance from the **x-axis**.\n" +
        "- The **origin** is (0, 0). Every point **on the x-axis** has y = 0, like (5, 0); every point **on the y-axis** has x = 0, like (0, −2).\n" +
        "- Points with the **same x** lie on a line **parallel to the y-axis** (a vertical line). Points with the **same y** lie on a line **parallel to the x-axis**.\n" +
        "- Signs by quadrant: I (+, +), II (−, +), III (−, −), IV (+, −).",
      formula: {
        label: "Points on the axes",
        latex: "\\text{on the x-axis: } (a, 0), \\qquad \\text{on the y-axis: } (0, b), \\qquad \\text{origin: } (0, 0)",
        symbols: [{ symbol: "a, b", meaning: "any numbers" }],
      },
      authoredExample: {
        prompt: "The points (2, −1), (5, −1) and (−3, −1) are joined. What do they form?",
        steps: [
          "All three points have the same y-coordinate, \\(-1\\).",
          "So they all lie on the line \\(y = -1\\), one unit below the x-axis.",
          "That is a straight line parallel to the x-axis.",
        ],
        answer: "A straight line parallel to the x-axis",
      },
      selfCheckExample: {
        prompt: "Find the ordinate of the point (−6, 9), and say how far the point is from the x-axis.",
        steps: ["The ordinate is the y-coordinate; it is also the distance from the x-axis."],
        answer: "9; 9 units",
      },
      practiceSet: [
        { prompt: "Write the point on the x-axis that is 5 units from the origin on the negative side.", answer: "(−5, 0)" },
        { prompt: "In which quadrant does the point (−4, −7) lie?", answer: "The third quadrant" },
        { prompt: "How far is the point (8, −3) from the y-axis?", answer: "8 units" },
        { prompt: "The points (1, 6), (1, 0) and (1, −2) are joined. What do they form?", answer: "A line parallel to the y-axis (x = 1)" },
      ],
      pyqExampleId: "a5ba611f-ce32-43de-8e8d-33625b563e86",
      traps: [
        {
          title: "Mixing up which axis the abscissa measures from",
          body: "The abscissa (x) is the distance from the y-axis, not from the x-axis. The point (7, 2) is 7 units from the y-axis.",
        },
        {
          title: "Writing a point on the y-axis with y = 0",
          body: "On the y-axis it is x that is 0: a point there is (0, b). A point with y = 0 sits on the x-axis.",
        },
        {
          title: "Calling a line of equal x-coordinates horizontal",
          body: "Points that share the same x go straight up and down, so the line is parallel to the y-axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9igco-area",
      name: "Distance and area on the grid",
      intuition:
        "Two points on the same grid line are easy: count the steps between them. For the straight distance from the origin to (x, y), the steps across and the steps up make the two short sides of a right triangle, so Pythagoras gives the long side.",
      definition:
        "- Distance of **(x, y) from the origin** = \\(\\sqrt{x^2 + y^2}\\) (Pythagoras' theorem).\n" +
        "- Two points with the same y: distance = the difference of their x values. With the same x: the difference of their y values.\n" +
        "- A line joining **(a, 0)** and **(0, b)** cuts off a **right triangle** with the axes: area = \\(\\frac{1}{2} \\times a \\times b\\).\n" +
        "- The points (0, 0), (a, 0), (a, b), (0, b) make a **rectangle**: area = \\(a \\times b\\).\n" +
        "- Plot the points roughly first; the shape is then easy to see.",
      formula: {
        label: "Distance and area",
        latex: "d = \\sqrt{x^2 + y^2}, \\qquad \\text{triangle} = \\frac{1}{2} a b, \\qquad \\text{rectangle} = a b",
        symbols: [
          { symbol: "d", meaning: "distance of (x, y) from the origin" },
          { symbol: "a, b", meaning: "the lengths along the x-axis and the y-axis" },
        ],
      },
      authoredExample: {
        prompt: "The points P(6, 0) and Q(0, 8) are joined. Find the area of the triangle formed by PQ and the axes, and the length of PQ.",
        steps: [
          "The triangle has corners O(0, 0), P(6, 0), Q(0, 8): a right triangle with legs 6 and 8.",
          "Area \\(= \\frac{1}{2} \\times 6 \\times 8 = 24\\) square units.",
          "\\(PQ = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\) units.",
        ],
        answer: "Area 24 square units; PQ = 10 units",
      },
      selfCheckExample: {
        prompt: "How far is the point (8, 15) from the origin?",
        steps: ["\\(\\sqrt{64 + 225} = \\sqrt{289}\\)."],
        answer: "17 units",
      },
      practiceSet: [
        { prompt: "How far is the point (9, 12) from the origin?", answer: "√225 = 15" },
        { prompt: "Find the area of the rectangle with corners (0, 0), (5, 0), (5, 2) and (0, 2).", answer: "10 square units" },
        { prompt: "The points (4, 0) and (0, 5) are joined. Find the area of the triangle formed with the axes.", answer: "½ × 4 × 5 = 10 square units" },
        { prompt: "Find the distance between the points (2, 7) and (2, −3).", answer: "7 − (−3) = 10 units" },
      ],
      pyqExampleId: "903d969c-8f5a-4454-a96c-2b9366c2d2d6",
      traps: [
        {
          title: "Adding the coordinates for a distance",
          body: "The distance of (12, 5) from the origin is not 12 + 5 = 17. Square, add, then take the square root: 13.",
        },
        {
          title: "Forgetting the half for a triangle",
          body: "A triangle cut off by the axes has area ½ × a × b. Leaving out the half gives the area of a rectangle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9igco-graphs",
      name: "Reading a line graph",
      intuition:
        "A time graph tells a story from left to right. A rising line means the quantity is growing, a flat part means it stays the same, and a falling line means it is getting smaller. But time cannot stand still while the quantity jumps, so a line going straight up is impossible.",
      definition:
        "- Time always goes on the **x-axis** (across); the quantity that changes goes on the **y-axis**.\n" +
        "- Line going **up**: the quantity is increasing. **Flat**: it stays the same. Going **down**: it is decreasing.\n" +
        "- A **steeper** line means a faster change.\n" +
        "- A **vertical** line on a time graph would give many values at one instant, so it **cannot** be a time graph.\n" +
        "- In a **linear graph** all the points lie on one straight line; for a graph through the origin, y ÷ x is the same everywhere.",
      formula: {
        label: "Reading a time graph",
        latex: "\\text{rate of change} = \\frac{\\text{change in the quantity}}{\\text{change in time}}",
        symbols: [],
      },
      authoredExample: {
        prompt: "A distance-time graph rises from 0 km at 9 am to 30 km at 10 am, stays flat until 11 am, then rises to 50 km at 12 noon. Describe the journey and find the speed in each part.",
        steps: [
          "9 am to 10 am: 30 km in 1 hour, so 30 km/h.",
          "10 am to 11 am: the line is flat, so the traveller stopped.",
          "11 am to 12 noon: \\(50 - 30 = 20\\) km in 1 hour, so 20 km/h. The first part is steeper, so it was faster.",
        ],
        answer: "30 km/h, a stop, then 20 km/h",
      },
      selfCheckExample: {
        prompt: "On a time-temperature graph, a part of the line is flat for two hours. What happened to the temperature then?",
        steps: ["A flat line means no change."],
        answer: "It stayed the same",
      },
      practiceSet: [
        { prompt: "On a time graph, which axis is used for time?", answer: "The x-axis (horizontal)" },
        { prompt: "On a distance-time graph, what does a line falling to the right mean?", answer: "The distance from the start is getting smaller" },
        { prompt: "Can a vertical line appear on a time-temperature graph?", answer: "No, it would give many temperatures at one moment" },
        { prompt: "On one graph, line A rises 40 units in 2 hours and line B rises 30 units in 2 hours. Which is steeper?", answer: "Line A" },
      ],
      pyqExampleId: "3f8fff7e-56a2-44a0-a676-5ce3cb89fffd",
      traps: [
        {
          title: "Rejecting a graph because it goes down or stays flat",
          body: "A temperature can fall or stay the same, so falling and flat parts are fine. Only a vertical part is impossible.",
        },
        {
          title: "Putting time on the y-axis",
          body: "Time goes across, on the x-axis. Read the other quantity up the y-axis.",
        },
      ],
    },
  ],
};
