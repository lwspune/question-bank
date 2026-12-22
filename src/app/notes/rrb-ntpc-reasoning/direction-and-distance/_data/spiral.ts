import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_DD_SPIRAL_NOTE: SubtopicNote = {
  subtopicName: "Same-Turn Routes",
  title: "Same-Turn Routes",
  oneLineDefinition:
    "Routes where every turn goes the same way, all left or all right, so the odd legs lie on one line and the even legs on the other, and the answer comes from two short subtractions.",
  whyItMatters:
    "Fifteen questions in the bank, six EASY and nine MODERATE. Thirteen are five-leg drives that ask the way back to the start, nine routes turn only left and six only right. In every one of the fifteen the odd legs cancel exactly, so a student who spots the pattern answers from legs 2 and 4 alone, well inside the roughly 54 seconds a question allows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbddsr-axes",
      name: "Odd legs on one line, even legs on the other",
      intuition:
        "When every turn is a quarter turn the same way, the route keeps swinging between the two lines. Legs 1, 3 and 5 all run North-South (or all East-West), and legs 2 and 4 run along the other line. Leg 3 runs opposite to leg 1, and after four turns the walker faces the way leg 1 went, so leg 5 runs with leg 1. That is enough to skip tracking the points one by one.",
      definition:
        "- Call the legs \\(d_1, d_2, d_3, d_4, d_5\\) in order.\n" +
        "- **Along leg 1's line:** \\(d_1 - d_3 + d_5\\), in leg 1's direction. A minus answer means the opposite way.\n" +
        "- **Along leg 2's line:** \\(d_2 - d_4\\), in leg 2's direction. A minus answer means the opposite way.\n" +
        "- A route with fewer legs simply leaves the missing ones out: three legs give \\(d_1 - d_3\\) and \\(d_2\\).\n" +
        "- **When it is safe:** only when every turn is 90 degrees and every turn goes the same way. One different turn (a right after three lefts) changes every leg after it, so finish that route with the turn table from the first page.\n" +
        "- If both sums are non-zero, the end is off both lines: use Pythagoras for the distance and a corner for the direction.",
      formula: {
        label: "Five legs, every turn the same way",
        latex: "\\text{leg 1's line: } d_1 - d_3 + d_5 \\qquad \\text{leg 2's line: } d_2 - d_4",
        symbols: [
          { symbol: "\\(d_1, \\dots, d_5\\)", meaning: "the lengths of the five legs, in the order driven" },
        ],
      },
      authoredExample: {
        prompt:
          "Sunil walks 15 m East, turns right and walks 9 m, turns right and walks 15 m, then turns right and walks 2 m. How far and in which direction is he from his start?",
        steps: [
          "Every turn is a right, so the shortcut is safe.",
          "Leg 1's line (East-West): \\(15 - 15 = 0\\).",
          "Leg 2 is the right of East, South. Leg 2's line: \\(9 - 2 = 7\\), towards the South.",
        ],
        answer: "7 m to the South of the start",
      },
      selfCheckExample: {
        prompt:
          "Leela walks 12 km North, turns left and walks 9 km, then turns left and walks 24 km. How far (shortest distance) and in which direction is she from her start?",
        steps: [
          "Both turns are lefts. Leg 1's line: \\(12 - 24 = -12\\), so 12 km South.",
          "Leg 2 is the left of North, West: 9 km West.",
          "Both numbers are non-zero: \\(\\sqrt{9^2 + 12^2} = \\sqrt{225} = 15\\).",
        ],
        answer: "15 km to the South-West",
      },
      practiceSet: [
        {
          prompt:
            "In a five-leg route where every turn is a left, legs 1, 3 and 5 are 30 km, 41 km and 11 km long. What is the net distance along leg 1's line?",
          answer: "0 km: the odd legs cancel",
          method: "\\(30 - 41 + 11 = 0\\).",
        },
        {
          prompt:
            "Every turn is a right: 8 km North, then 4 km, then 8 km, then 11 km. How far and in which direction is the end from the start?",
          answer: "7 km to the West",
          method: "North-South: \\(8 - 8 = 0\\). Leg 2 is East: \\(4 - 11 = -7\\), so 7 km West.",
        },
        {
          prompt:
            "In a route where every turn goes the same way, does leg 5 point the same way as leg 1 or the opposite way?",
          answer: "The same way",
          method: "Four quarter turns the same way make a full circle.",
        },
        {
          prompt:
            "A route goes 10 km South, then turns left and goes 5 km, then turns left and goes 10 km. Where is the end from the start?",
          answer: "5 km to the East",
        },
      ],
      pyqExampleId: "01c687d6-7eac-41bf-aa81-94932b47ebda",
      traps: [
        {
          title: "Using the shortcut on a mixed route",
          body:
            "The odd-even sums hold only while every turn goes the same way. A single right turn among lefts points every later leg somewhere else, so a route with one different turn needs the turn table from that turn on.",
        },
        {
          title: "Reading leg 5 as opposite to leg 1",
          body:
            "Four quarter turns the same way are a full circle, so leg 5 runs in the same direction as leg 1 and is added with it. Only leg 3 runs against leg 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbddsr-left",
      name: "All-left routes go round anticlockwise",
      intuition:
        "Four left turns carry a walker round the directions in the order North, West, South, East, the opposite way to a clock's hands. So the first leg's direction fixes every other leg at once: leg 2 is the next direction anticlockwise, leg 3 the one after, and so on. No turn has to be worked out separately.",
      definition:
        "- **Anticlockwise order:** North, West, South, East, then North again.\n" +
        "- Leg 2 is the direction after leg 1 in this order; leg 4 is opposite to leg 2.\n" +
        "- Leg 1 East makes the legs East, North, West, South, East. Leg 1 South makes them South, East, North, West, South.\n" +
        "- **Quick check that the odd legs cancel:** \\(d_1 + d_5 = d_3\\). If it holds, the end point lies on leg 2's line and only \\(d_2 - d_4\\) is left to find.\n" +
        "- If the check fails, the end is off leg 2's line: find both numbers before answering.",
      authoredExample: {
        prompt:
          "Gopal drives 40 km North, turns left and drives 18 km, turns left and drives 47 km, turns left and drives 25 km, then turns left and drives 7 km and stops. How far and in which direction is he from his start?",
        steps: [
          "All lefts from North: the legs run North, West, South, East, North.",
          "Odd legs: \\(40 + 7 = 47\\), which equals leg 3, so they cancel.",
          "Even legs: West 18 and East 25. \\(18 - 25 = -7\\) along West, so 7 km East.",
        ],
        answer: "7 km to the East of the start",
      },
      selfCheckExample: {
        prompt:
          "Isha drives 16 km West, turns left and drives 30 km, turns left and drives 20 km, turns left and drives 24 km, then turns left and drives 4 km and stops. How far and in which direction should she drive to reach her start again?",
        steps: [
          "All lefts from West: the legs run West, South, East, North, West.",
          "Odd legs: \\(16 + 4 = 20\\), equal to leg 3, so they cancel.",
          "Even legs: South 30 and North 24, so the end is 6 km South of the start.",
          "The way back is the opposite of South.",
        ],
        answer: "6 km to the North",
      },
      practiceSet: [
        {
          prompt:
            "The first leg of an all-left route points East. Which way do legs 2, 3 and 4 point?",
          answer: "North, West, South",
        },
        {
          prompt: "The first leg of an all-left route points South. Which way does leg 2 point?",
          answer: "East",
        },
        {
          prompt:
            "Every turn is a left: 12 km North, then 5 km, 20 km, 9 km and 8 km. Where is the end from the start?",
          answer: "4 km to the East",
          method: "Legs N, W, S, E, N. Odd: \\(12 + 8 = 20\\), they cancel. Even: \\(5 - 9 = -4\\) along West.",
        },
        {
          prompt:
            "In an all-left route, legs 1, 3 and 5 are 25 km, 33 km and 8 km. Do the odd legs cancel?",
          answer: "Yes",
          method: "\\(25 + 8 = 33\\).",
        },
      ],
      pyqExampleId: "1bf0dda6-c450-4827-8ea9-f0e7e0a64b40",
      traps: [
        {
          title: "Going round the wrong way",
          body:
            "Left turns go North, West, South, East. Writing North, East, South, West for an all-left route swaps every even leg, and the answer lands on the opposite side of the start.",
        },
        {
          title: "Skipping the odd-leg check",
          body:
            "The odd legs cancel in every same-turn route in this bank, but that is a feature of these papers, not a rule. Check that leg 1 plus leg 5 equals leg 3; if it does not, the end point is off the line and Pythagoras is needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbddsr-right",
      name: "All-right routes go round clockwise, and the way back follows the shorter even leg",
      intuition:
        "Right turns carry a walker round the clock: North, East, South, West. Once the odd legs have cancelled, the end point sits on leg 2's line on the side of the longer of legs 2 and 4. The way back is the opposite side, which is exactly the direction the shorter of those two legs went. So the whole answer is one subtraction and one look at which even leg is shorter.",
      definition:
        "- **Clockwise order:** North, East, South, West, then North again.\n" +
        "- Leg 2 is the direction after leg 1 in this order: leg 1 West makes leg 2 North; leg 1 South makes leg 2 West.\n" +
        "- **Distance back:** the difference of legs 2 and 4, once the odd legs cancel.\n" +
        "- **Direction back:** the direction of the shorter of legs 2 and 4. The rule holds for all-left routes too, because in any same-turn route legs 2 and 4 run opposite ways.\n" +
        "- **Where the end lies** (not the way back) is the direction of the longer of legs 2 and 4.",
      authoredExample: {
        prompt:
          "Pooja drives 28 km South, turns right and drives 14 km, turns right and drives 36 km, turns right and drives 23 km, then turns right and drives 8 km and stops. How far and in which direction should she drive to reach her start again?",
        steps: [
          "All rights from South: the legs run South, West, North, East, South.",
          "Odd legs: \\(28 + 8 = 36\\), equal to leg 3, so they cancel.",
          "Even legs: West 14 and East 23. Distance back \\(23 - 14 = 9\\) km.",
          "The shorter even leg went West, so the way back is West.",
        ],
        answer: "9 km to the West",
      },
      selfCheckExample: {
        prompt:
          "Manav drives 19 km East, turns right and drives 11 km, turns right and drives 25 km, turns right and drives 15 km, then turns right and drives 6 km and stops. How far and in which direction should he drive to reach his start again?",
        steps: [
          "All rights from East: the legs run East, South, West, North, East.",
          "Odd legs: \\(19 + 6 = 25\\), so they cancel.",
          "Even legs: South 11 and North 15. Distance back \\(15 - 11 = 4\\) km, in the shorter leg's direction.",
        ],
        answer: "4 km to the South",
      },
      practiceSet: [
        {
          prompt: "The first leg of an all-right route points West. Which way does leg 2 point?",
          answer: "North",
        },
        {
          prompt:
            "A route's odd legs cancel, and its even legs are 20 km East and 26 km West. In which direction is the way back to the start?",
          answer: "East",
          method: "The shorter even leg went East.",
        },
        {
          prompt:
            "Every turn is a right: 33 km North, then 12 km, 40 km, 17 km and 7 km. How far and in which direction must the driver go to return to the start?",
          answer: "5 km to the East",
          method: "Legs N, E, S, W, N. Odd: \\(33 + 7 = 40\\). Even: East 12 and West 17, difference 5, shorter leg East.",
        },
        {
          prompt:
            "Every turn is a right: 9 km North, then 6 km, then 9 km, then 2 km. Where is the end from the start?",
          answer: "4 km to the East",
          method: "Odd legs cancel; East 6 and West 2, and the end lies on the side of the longer leg.",
        },
      ],
      pyqExampleId: "f54767a2-5613-4f65-8e70-e54a21b9b988",
      traps: [
        {
          title: "Taking the longer even leg's direction for the way back",
          body:
            "The longer of legs 2 and 4 tells you where the end point lies. The way back goes the other way, in the direction of the shorter even leg.",
        },
        {
          title: "Writing the clockwise order for a left turn",
          body:
            "Clockwise (North, East, South, West) belongs to right turns only. Check the first turn word in the question before writing the five letters over the legs.",
        },
      ],
    },
  ],
};
