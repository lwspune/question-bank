import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HD_PAIR_NOTE: SubtopicNote = {
  subtopicName: "Two Angles of Elevation or Depression",
  title: "Two Angles of Elevation or Depression",
  oneLineDefinition:
    "Two angles mean two right triangles that share a side, either the height or the ground distance, so write each unknown length in terms of that shared side and use the one length the question gives.",
  whyItMatters:
    "Eleven questions in the bank, all of them MODERATE. Six put two points of observation on the same side of a tower, a cliff or a lighthouse (a walk towards it, a shadow that grows, two ships); two put the points on opposite sides or between two poles; and three read two angles on one vertical line, such as a pole on a building. Each needs only the 30°, 45° and 60° values from the previous page, and the shortcuts below save most of the surd work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruhdpa-same",
      name: "Two points on the same side",
      intuition:
        "Walk towards a tower and the angle to its top grows. The two points share the tower's height, so each ground distance is that height times a cot, and the gap between the points is the difference of the two. The nearer point always has the larger angle. A lengthening shadow, or two ships seen from one lighthouse, is the same picture.",
      definition:
        "- **Full method:** call the height \\(h\\). The far point is \\(h\\cot\\alpha\\) from the foot and the near point is \\(h\\cot\\beta\\), with \\(\\alpha\\) the smaller angle. Gap \\(= h(\\cot\\alpha - \\cot\\beta)\\). Use \\(\\cot 30^\\circ = \\sqrt{3}\\), \\(\\cot 45^\\circ = 1\\), \\(\\cot 60^\\circ = \\frac{1}{\\sqrt{3}}\\).\n" +
        "- **Fast route for 30° and 60°:** gap \\(= \\frac{2h}{\\sqrt{3}}\\), so \\(h = \\frac{\\sqrt{3}}{2} \\times \\text{gap}\\). The triangle between the two points is isosceles, so the line of sight from the near point equals the gap.\n" +
        "- **Fast route for 30° and 45°:** gap \\(= h(\\sqrt{3} - 1)\\), so \\(h = \\frac{\\text{gap}(\\sqrt{3} + 1)}{2}\\).\n" +
        "- **Fast route for 45° and 60°:** gap \\(= \\frac{h(\\sqrt{3} - 1)}{\\sqrt{3}}\\), so \\(h = \\frac{\\text{gap}(3 + \\sqrt{3})}{2}\\).\n" +
        "- **When the shortcuts hold:** both points on level ground, on the same side and in a straight line with the foot. Points on opposite sides use the next concept.\n" +
        "- **Matching options:** \\(\\frac{1}{\\sqrt{3} - 1} = \\frac{\\sqrt{3} + 1}{2}\\). Rationalise before you compare, since an option may print either form.",
      formula: {
        label: "Two points on the same side",
        latex:
          "\\text{gap} = h(\\cot\\alpha - \\cot\\beta) \\qquad h = \\frac{\\text{gap}}{\\cot\\alpha - \\cot\\beta} \\qquad (30^\\circ, 60^\\circ):\\ h = \\frac{\\sqrt{3}}{2}\\,\\text{gap}",
        symbols: [
          { symbol: "\\(h\\)", meaning: "the height of the tower, cliff or lighthouse" },
          { symbol: "\\(\\alpha\\)", meaning: "the smaller angle, seen from the farther point" },
          { symbol: "\\(\\beta\\)", meaning: "the larger angle, seen from the nearer point" },
        ],
      },
      authoredExample: {
        prompt:
          "From two points on level ground, on the same side of a tower and in line with its foot, the angles of elevation of its top are \\(45^\\circ\\) and \\(60^\\circ\\). The points are 24 m apart. Find the height of the tower.",
        steps: [
          "The far point (\\(45^\\circ\\)) is \\(h\\) from the foot; the near point (\\(60^\\circ\\)) is \\(\\frac{h}{\\sqrt{3}}\\).",
          "\\(h - \\frac{h}{\\sqrt{3}} = 24\\), so \\(h \\cdot \\frac{\\sqrt{3} - 1}{\\sqrt{3}} = 24\\).",
          "\\(h = \\frac{24\\sqrt{3}}{\\sqrt{3} - 1} = \\frac{24\\sqrt{3}(\\sqrt{3} + 1)}{2} = 12(3 + \\sqrt{3}) = 36 + 12\\sqrt{3}\\) m.",
          "Check with \\(\\sqrt{3} \\approx 1.732\\): \\(h \\approx 56.8\\), and \\(56.8 - 56.8 \\div 1.732 \\approx 56.8 - 32.8 = 24\\).",
        ],
        answer: "\\(36 + 12\\sqrt{3}\\) m (about 56.8 m)",
      },
      selfCheckExample: {
        prompt:
          "A boy walks 60 m straight towards a pole on level ground. The angle of elevation of its top changes from \\(30^\\circ\\) to \\(60^\\circ\\). How tall is the pole?",
        steps: [
          "For \\(30^\\circ\\) and \\(60^\\circ\\), \\(h = \\frac{\\sqrt{3}}{2} \\times \\text{gap}\\).",
          "\\(h = \\frac{\\sqrt{3}}{2} \\times 60 = 30\\sqrt{3}\\) m.",
          "Check: the distances are \\(30\\sqrt{3} \\times \\sqrt{3} = 90\\) and \\(\\frac{30\\sqrt{3}}{\\sqrt{3}} = 30\\), and \\(90 - 30 = 60\\).",
        ],
        answer: "\\(30\\sqrt{3}\\) m",
      },
      practiceSet: [
        {
          prompt:
            "From the top of a hill 120 m high, the angles of depression of two cars on the same side, in line with the foot of the hill, are \\(30^\\circ\\) and \\(60^\\circ\\). How far apart are the cars?",
          answer: "\\(80\\sqrt{3}\\) m",
        },
        {
          prompt:
            "The shadow of a pole on level ground is 16 m longer when the sun's elevation is \\(30^\\circ\\) than when it is \\(60^\\circ\\). How tall is the pole?",
          answer: "\\(8\\sqrt{3}\\) m",
        },
        {
          prompt:
            "Two points on the same side of a tower, in line with its foot, are 40 m apart. The angles of elevation of the top from them are \\(30^\\circ\\) and \\(45^\\circ\\). Find the height of the tower.",
          answer: "\\(20(\\sqrt{3} + 1)\\) m",
        },
        {
          prompt:
            "A tower is 30 m tall. From two points on the same side, in line with its foot, the angles of elevation of its top are \\(45^\\circ\\) and \\(60^\\circ\\). How far apart are the points?",
          answer: "\\(30 - 10\\sqrt{3}\\) m",
        },
      ],
      pyqExampleId: "5d7d6f98-89dc-454d-8b77-f85fd2fd6cd6",
      traps: [
        {
          title: "Putting the steeper angle at the far point",
          body:
            "The point nearer the tower sees the top at the larger angle. With \\(30^\\circ\\) and \\(60^\\circ\\) and a 30 m tower, the \\(60^\\circ\\) point is \\(10\\sqrt{3}\\) m away and the \\(30^\\circ\\) point \\(30\\sqrt{3}\\) m away. Swapped, the gap comes out negative.",
        },
        {
          title: "Adding the two distances on the same side",
          body:
            "When both points are on one side of the tower, the gap between them is the far distance minus the near one. Adding them is the rule for points on opposite sides.",
        },
        {
          title: "Missing a correct option printed in another form",
          body:
            "\\(\\frac{40}{\\sqrt{3} - 1}\\), \\(20(\\sqrt{3} + 1)\\) and about 54.6 are the same height. Rationalise, or turn every option into a decimal, before you decide none of them fits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruhdpa-opposite",
      name: "Points on opposite sides, or between two poles",
      intuition:
        "When the object stands between the two observers, the two ground distances lie end to end, so the gap is their sum. Turn the picture round and you get one observer between two poles: again two distances added, but now each comes from its own pole's height.",
      definition:
        "- **Full method, one object:** gap \\(= h\\cot\\alpha + h\\cot\\beta\\), so \\(h = \\frac{\\text{gap}}{\\cot\\alpha + \\cot\\beta}\\).\n" +
        "- **Fast route for 30° and 60°:** \\(\\sqrt{3} + \\frac{1}{\\sqrt{3}} = \\frac{4}{\\sqrt{3}}\\), so \\(h = \\frac{\\sqrt{3}}{4} \\times \\text{gap}\\).\n" +
        "- **Fast route for 45° and 30°:** \\(1 + \\sqrt{3}\\), so \\(h = \\frac{\\text{gap}}{\\sqrt{3} + 1} = \\frac{\\text{gap}(\\sqrt{3} - 1)}{2}\\).\n" +
        "- **One point between two poles:** each pole gives its own distance, \\(\\frac{\\text{its height}}{\\tan(\\text{its angle})}\\). Add the two for the distance between the poles.\n" +
        "- **Read the stem for the word that decides it:** \"opposite sides\", \"between\" or \"on either side\" means add; \"same side\" or \"moves towards\" means subtract.",
      formula: {
        label: "Opposite sides",
        latex:
          "\\text{gap} = h(\\cot\\alpha + \\cot\\beta) \\qquad (30^\\circ, 60^\\circ):\\ h = \\frac{\\sqrt{3}}{4}\\,\\text{gap} \\qquad d = \\frac{h_1}{\\tan\\alpha} + \\frac{h_2}{\\tan\\beta}",
        symbols: [
          { symbol: "\\(h\\)", meaning: "the height of the object between the two points" },
          { symbol: "\\(h_1, h_2\\)", meaning: "the heights of two poles" },
          { symbol: "\\(\\alpha, \\beta\\)", meaning: "the two angles of elevation" },
        ],
      },
      authoredExample: {
        prompt:
          "A tower stands on level ground between two points that are in line with its foot and 60 m apart. From the points, the angles of elevation of its top are \\(45^\\circ\\) and \\(30^\\circ\\). Find the height of the tower.",
        steps: [
          "The \\(45^\\circ\\) point is \\(h\\) from the foot and the \\(30^\\circ\\) point is \\(h\\sqrt{3}\\), on the other side.",
          "\\(h + h\\sqrt{3} = 60\\), so \\(h = \\frac{60}{\\sqrt{3} + 1} = \\frac{60(\\sqrt{3} - 1)}{2} = 30(\\sqrt{3} - 1)\\) m.",
          "Check with \\(\\sqrt{3} \\approx 1.732\\): \\(h \\approx 21.96\\), and \\(21.96 + 38.04 = 60\\).",
        ],
        answer: "\\(30(\\sqrt{3} - 1)\\) m (about 22 m)",
      },
      selfCheckExample: {
        prompt:
          "Two poles 8 m and 24 m tall stand on level ground. From a point between them, on the line joining their feet, the angle of elevation of the top of the shorter pole is \\(45^\\circ\\) and of the taller pole is \\(60^\\circ\\). How far apart are the poles?",
        steps: [
          "Distance to the shorter pole \\(= \\frac{8}{\\tan 45^\\circ} = 8\\) m.",
          "Distance to the taller pole \\(= \\frac{24}{\\tan 60^\\circ} = \\frac{24}{\\sqrt{3}} = 8\\sqrt{3}\\) m.",
          "The point is between them, so the poles are \\(8 + 8\\sqrt{3}\\) m apart.",
        ],
        answer: "\\(8 + 8\\sqrt{3}\\) m (about 21.9 m)",
      },
      practiceSet: [
        {
          prompt:
            "A balloon hangs still above a straight road. From two points on the road on opposite sides of it, 200 m apart, its angles of elevation are \\(60^\\circ\\) and \\(30^\\circ\\). How high is the balloon?",
          answer: "\\(50\\sqrt{3}\\) m",
        },
        {
          prompt:
            "A pole 15 m tall stands on level ground. From a point on each side of it, in line with its foot, the angles of elevation of its top are \\(45^\\circ\\) and \\(60^\\circ\\). How far apart are the two points?",
          answer: "\\(15 + 5\\sqrt{3}\\) m",
        },
        {
          prompt:
            "Two towers, each \\(30\\sqrt{3}\\) m tall, stand on level ground. From a point on the line joining their feet, between them, the angles of elevation of their tops are \\(30^\\circ\\) and \\(60^\\circ\\). How far apart are the towers?",
          answer: "120 m",
        },
      ],
      pyqExampleId: "ff451a7e-77c9-49c0-9761-4bdf7e18824d",
      traps: [
        {
          title: "Taking the difference when the points are on both sides",
          body:
            "With the object between the observers, the two ground distances run in opposite directions from its foot and add up to the gap. Subtracting them gives a height far too large for the options.",
        },
        {
          title: "Using one height for two poles of different heights",
          body:
            "Between a 10 m pole and a 25 m pole, each distance comes from its own height: \\(\\frac{10}{\\tan\\alpha}\\) and \\(\\frac{25}{\\tan\\beta}\\). Using one height for both answers a different question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruhdpa-vertical",
      name: "Two angles on one vertical line",
      intuition:
        "Sometimes one observer reads two angles to two points on the same vertical line: the top of a building and the top of a flagpole on it, or the top and foot of a shorter tower seen from a roof. Now the two triangles share the ground distance, not the height, so find that distance from one angle and use it in the other.",
      definition:
        "- **From the ground (a pole on a building):** with ground distance \\(d\\), the building is \\(d\\tan\\alpha\\) and the top of the pole is \\(d\\tan\\beta\\) above the ground, \\(\\beta\\) the larger angle. Pole \\(= d(\\tan\\beta - \\tan\\alpha)\\).\n" +
        "- **From a roof (a shorter tower):** with the observer at height \\(H\\), the foot of the tower fixes the distance: \\(d = \\frac{H}{\\tan(\\text{depression of the foot})}\\). The roof stands \\(d \\tan(\\text{depression of the top})\\) above the tower's top, so tower \\(= H - d\\tan(\\text{depression of the top})\\).\n" +
        "- **Fast route for 30° and 60° from the ground:** \\(\\tan 60^\\circ\\) is three times \\(\\tan 30^\\circ\\), so the top of the pole is three times as high as the building and the pole is twice the building.\n" +
        "- **Fast route for 30° and 60° from a roof:** the tower is \\(\\frac{2}{3}\\) of the building's height (the drop is a third).\n" +
        "- **The higher point always has the larger angle of elevation** from the same ground point. Both fast routes hold only for 30° and 60°.\n" +
        "- **Rough values of \\(\\sqrt{3}\\):** work in surds to the end and substitute once. With \\(\\sqrt{3} = 1.7\\), \\(\\frac{40}{\\sqrt{3}}\\) gives 23.5 but \\(\\frac{40\\sqrt{3}}{3}\\) gives 22.7, while the true value is 23.1, so pick the option nearest your answer.",
      formula: {
        label: "Two angles on one vertical line",
        latex:
          "\\text{pole} = d(\\tan\\beta - \\tan\\alpha) \\qquad \\text{tower} = H - d\\tan\\alpha,\\ d = \\frac{H}{\\tan\\beta}",
        symbols: [
          { symbol: "\\(d\\)", meaning: "the shared ground distance" },
          { symbol: "\\(H\\)", meaning: "the height of the observer's building" },
          { symbol: "\\(\\alpha\\)", meaning: "the smaller angle (to the building top, or depression of the tower top)" },
          { symbol: "\\(\\beta\\)", meaning: "the larger angle (to the pole top, or depression of the tower foot)" },
        ],
      },
      authoredExample: {
        prompt:
          "A statue stands on a pedestal. From a point on level ground 18 m from the foot of the pedestal, the angles of elevation of the top of the pedestal and the top of the statue are \\(30^\\circ\\) and \\(45^\\circ\\). How tall is the statue?",
        steps: [
          "Top of the pedestal: \\(18\\tan 30^\\circ = \\frac{18}{\\sqrt{3}} = 6\\sqrt{3}\\) m.",
          "Top of the statue: \\(18\\tan 45^\\circ = 18\\) m.",
          "Statue \\(= 18 - 6\\sqrt{3} \\approx 18 - 10.39 = 7.61\\) m.",
        ],
        answer: "\\(18 - 6\\sqrt{3}\\) m (about 7.6 m)",
      },
      selfCheckExample: {
        prompt:
          "From the top of a building 36 m high, the angles of depression of the top and the foot of a lamp post on the same level ground are \\(30^\\circ\\) and \\(60^\\circ\\). How tall is the lamp post?",
        steps: [
          "The foot fixes the distance: \\(d = \\frac{36}{\\tan 60^\\circ} = \\frac{36}{\\sqrt{3}} = 12\\sqrt{3}\\) m.",
          "The roof is \\(12\\sqrt{3} \\times \\tan 30^\\circ = 12\\) m above the top of the lamp post.",
          "Lamp post \\(= 36 - 12 = 24\\) m, which is \\(\\frac{2}{3}\\) of 36, as the fast route says.",
        ],
        answer: "24 m",
      },
      practiceSet: [
        {
          prompt:
            "A flagstaff stands on a tower 7 m tall. From a point on level ground, the angles of elevation of the bottom and the top of the flagstaff are \\(30^\\circ\\) and \\(60^\\circ\\). How long is the flagstaff?",
          answer: "14 m",
        },
        {
          prompt:
            "From a point 40 m from the foot of a building, the angle of elevation of its top is \\(45^\\circ\\) and of the top of an antenna on it is \\(60^\\circ\\). How tall is the antenna?",
          answer: "\\(40(\\sqrt{3} - 1)\\) m",
        },
        {
          prompt:
            "From the top of a cliff 60 m high, the angles of depression of the top and the bottom of a tower on the level ground below are \\(45^\\circ\\) and \\(60^\\circ\\). How tall is the tower?",
          answer: "\\(60 - 20\\sqrt{3}\\) m",
        },
      ],
      pyqExampleId: "c6b8397f-68c4-40ab-b7c9-a7e003e2d365",
      traps: [
        {
          title: "Giving the higher point the smaller angle",
          body:
            "From one point on the ground, the top of a flagpole is seen at a larger angle than the top of the building it stands on. If you pair the angles the other way, the pole's height comes out negative.",
        },
        {
          title: "Answering with the drop instead of the tower",
          body:
            "From a 45 m roof, \\(d\\tan\\alpha\\) is how much higher the roof is than the tower's top. The tower is 45 m minus that drop, so a drop of 15 m means a tower of 30 m.",
        },
        {
          title: "Substituting a rough root too early",
          body:
            "When a question says take \\(\\sqrt{3} = 1.7\\), two routes to the same surd can round to different decimals. Keep the surd to the last line, substitute once, and choose the nearest option.",
        },
      ],
    },
  ],
};
