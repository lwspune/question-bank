import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_AT_ELEVATION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Elevation Problems",
  title: "Angle of Elevation: Two Poles, a Rope and the Distance Between Tops",
  oneLineDefinition:
    "The angle of elevation is the angle between the line of sight and the horizontal when you look up at a point; each height or distance comes from tan, sin or cos of that angle in a right triangle.",
  whyItMatters:
    "5 questions, one long sum in every paper from 2023 to 2026, plus the OR choice of 2026. 2023 and 2026 set the same sum: a rope from the top of a pole to a peg, then the top of a second pole seen from the top of the first. 2024 had two poles seen from a point between them at complementary angles. 2025 had a pole and a tower, and the 2026 OR a tower and a building. Three of them also asked the distance between the two tops.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmat-basics",
      name: "Line of sight, elevation and choosing the ratio",
      intuition:
        "Stand on level ground and look up at the top of a pole. The straight line from your eye to the top is the line of sight. The angle it makes with the level ground is what the question gives you. The pole, the ground and the line of sight make a right triangle, and one ratio links the side you know to the side you want.",
      definition:
        "- **Line of sight:** the line drawn from the eye of the observer to the point in the object being viewed.\n" +
        "- **Angle of elevation:** the angle the line of sight makes with the horizontal when the point is above the horizontal level (you raise your head).\n" +
        "- **Angle of depression:** the same angle when the point is below the horizontal level (you lower your head).\n" +
        "- **Pick the ratio** from the two sides in play: height and ground distance, use tan; height and a slanting length, use sin; ground distance and a slanting length, use cos.\n" +
        "- **Values:** \\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3}\\); \\(\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}\\); \\(\\sin 60^\\circ = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}\\).\n" +
        "- Draw and label the figure first, with the right angle at the foot of the pole.",
      formula: {
        label: "Height and ground distance",
        latex: "\\tan\\theta = \\frac{\\text{height}}{\\text{ground distance}}",
      },
      authoredExample: {
        prompt: "From a point on level ground 16 m from the foot of a tree, the angle of elevation of the top of the tree is \\(45^\\circ\\). Find the height of the tree.",
        steps: [
          "Let the height be \\(h\\) m. The height and the ground distance are involved, so use tan.",
          "\\(\\tan 45^\\circ = \\dfrac{h}{16}\\), so \\(1 = \\dfrac{h}{16}\\).",
          "\\(h = 16\\).",
        ],
        answer: "16 m",
      },
      selfCheckExample: {
        prompt: "A tower is \\(15\\sqrt{3}\\) m high. From a point on the ground its top is seen at an angle of elevation of \\(60^\\circ\\). How far is the point from the foot of the tower?",
        steps: [
          "\\(\\tan 60^\\circ = \\dfrac{15\\sqrt{3}}{d}\\), so \\(\\sqrt{3} = \\dfrac{15\\sqrt{3}}{d}\\).",
          "\\(d = 15\\).",
        ],
        answer: "15 m",
      },
      practiceSet: [
        { prompt: "You look up at a kite in the sky. Is the angle you see it at an angle of elevation or of depression?", answer: "Elevation, because the kite is above the horizontal level of your eye." },
        { prompt: "The shadow of a pole is exactly as long as the pole. What is the Sun's angle of elevation?", answer: "\\(\\tan\\theta = 1\\), so \\(\\theta = 45^\\circ\\)" },
        { prompt: "Find the value of \\(\\sin 60^\\circ \\times \\cos 30^\\circ\\).", answer: "\\(\\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3}{4}\\)" },
      ],
      traps: [
        {
          title: "Measuring from the vertical",
          body: "The angle of elevation is between the line of sight and the HORIZONTAL. The angle at the top of the pole is a different angle of the triangle.",
        },
        {
          title: "tan 30° and tan 60° swapped",
          body: "\\(\\tan 60^\\circ = \\sqrt{3}\\), more than 1, so at \\(60^\\circ\\) the height is longer than the ground distance. If your height comes out shorter, you used \\(\\tan 30^\\circ\\).",
        },
        {
          title: "A different value of √3",
          body: "Some Karnataka papers print \"Take \\(\\sqrt{3} = 1.73\\)\" rather than 1.732. Use the value printed in the question, and only in the last line; keep \\(\\sqrt{3}\\) exact until then.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmat-slant",
      name: "A rope or a ladder: the slanting side",
      intuition:
        "A rope pulled tight from the top of a pole to a peg is a straight slanting line. It is the hypotenuse of the triangle, so tan cannot use it. Sin gives the pole's height from the rope, and cos gives how far the peg is from the foot of the pole. Those two lengths are often the start of a bigger sum.",
      definition:
        "- **Height from a slanting length:** \\(h = l\\sin\\theta\\).\n" +
        "- **Ground distance from a slanting length:** \\(d = l\\cos\\theta\\).\n" +
        "- \"Tightly stretched\" or \"no slack\" means the rope is straight, so it is the hypotenuse.\n" +
        "- In a two-pole sum, the peg's distance from the second pole is given. Take away the first pole's ground distance to get the gap between the two poles: gap = (peg to second pole) minus (peg to first pole).\n" +
        "- That gap and the first pole's height are then used from the top of the first pole (next concept).",
      formula: {
        label: "Height and ground distance from a slanting length",
        latex: "h = l\\sin\\theta, \\qquad d = l\\cos\\theta",
        symbols: [
          { symbol: "\\(l\\)", meaning: "the slanting length: rope, ladder, wire or string" },
          { symbol: "\\(\\theta\\)", meaning: "angle the slanting length makes with the ground" },
        ],
      },
      authoredExample: {
        prompt: "A rope 12 m long is stretched tight from the top of a vertical pole to a peg on the ground and makes \\(60^\\circ\\) with the ground. Find the height of the pole and the distance of the peg from its foot. (Take \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "The rope is the hypotenuse: \\(l = 12\\) m, \\(\\theta = 60^\\circ\\).",
          "Height \\(= 12\\sin 60^\\circ = 12 \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3} = 6 \\times 1.73 = 10.38\\) m.",
          "Peg to foot \\(= 12\\cos 60^\\circ = 12 \\times \\dfrac{1}{2} = 6\\) m.",
        ],
        answer: "Height \\(6\\sqrt{3}\\) m, about 10.38 m; peg 6 m from the foot",
      },
      selfCheckExample: {
        prompt: "A kite flies on a straight string 50 m long that makes \\(30^\\circ\\) with the ground. How high is the kite?",
        steps: [
          "The string is the hypotenuse, and the height is wanted, so use sin.",
          "\\(h = 50\\sin 30^\\circ = 50 \\times \\dfrac{1}{2}\\).",
        ],
        answer: "25 m",
      },
      practiceSet: [
        { prompt: "A ladder 6 m long leans on a wall and makes \\(60^\\circ\\) with the ground. How far is its foot from the wall?", answer: "\\(6\\cos 60^\\circ = 3\\) m" },
        { prompt: "A ramp 10 m long makes \\(30^\\circ\\) with the ground. How high does it rise?", answer: "\\(10\\sin 30^\\circ = 5\\) m" },
        { prompt: "A wire runs from the top of a 9 m pole to a peg on the ground and makes \\(30^\\circ\\) with the ground. How long is the wire?", answer: "\\(9 = l\\sin 30^\\circ\\), so \\(l = 18\\) m" },
      ],
      pyqExampleId: "22936f25-5b8c-4633-8fd9-d6246c5008d1",
      traps: [
        {
          title: "tan used with the rope",
          body: "tan joins the height and the ground distance only. The rope is the slanting side, so the first step needs sin (for the height) or cos (for the ground distance).",
        },
        {
          title: "Taking the peg's distance as the gap",
          body: "The distance from the peg to the second pole is NOT the gap between the poles. Take away the first pole's own ground distance from the peg before using it in the second triangle.",
        },
        {
          title: "sin and cos of 30° swapped",
          body: "\\(\\sin 30^\\circ = \\dfrac{1}{2}\\) and \\(\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}\\). At a small angle the rope is nearly flat, so the height must be the SHORTER of the two answers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmat-from-top",
      name: "Seen from the top of the shorter pole: the horizontal line",
      intuition:
        "When the second angle is seen from the top of a shorter pole or building, draw a level line from that top across to the taller one. It cuts the taller one into two parts: the lower part equals the shorter pole, and the upper part comes from tan. Add the two parts.",
      definition:
        "- Let AB be the shorter pole and CD the taller one. Draw AE parallel to the ground, meeting CD at E. Then ABDE is a rectangle, so **ED = AB** and **AE = BD**.\n" +
        "- In right \\(\\triangle AEC\\): \\(CE = AE\\tan\\theta\\), where \\(\\theta\\) is the angle of elevation of C from A.\n" +
        "- **Height of the taller pole:** CD = CE + ED.\n" +
        "- If the gap BD is not given, find it first from another triangle (an angle seen from the foot of the taller pole, or a rope).\n" +
        "- **Distance between the tops** AC is the slanting side of \\(\\triangle AEC\\): \\(AC = \\dfrac{AE}{\\cos\\theta}\\), or \\(AC^2 = AE^2 + CE^2\\).",
      formula: {
        label: "Taller pole seen from the top of the shorter one",
        latex: "CD = AE\\tan\\theta + AB",
        symbols: [
          { symbol: "\\(AB\\)", meaning: "height of the shorter pole, equal to ED" },
          { symbol: "\\(AE\\)", meaning: "the level line from the top A, equal to the gap BD" },
          { symbol: "\\(\\theta\\)", meaning: "angle of elevation of the taller top, seen from A" },
        ],
      },
      authoredExample: {
        prompt: "A lamp post AB is 5 m high and stands \\(15\\sqrt{3}\\) m from a tower CD on level ground. From the top A, the angle of elevation of the top C of the tower is \\(30^\\circ\\). Find the height of the tower and the distance AC between the two tops.",
        steps: [
          "Draw AE parallel to the ground to meet CD at E. Then \\(AE = BD = 15\\sqrt{3}\\) m and \\(ED = AB = 5\\) m.",
          "In right \\(\\triangle AEC\\): \\(CE = AE\\tan 30^\\circ = 15\\sqrt{3} \\times \\dfrac{1}{\\sqrt{3}} = 15\\) m.",
          "Height of the tower \\(CD = CE + ED = 15 + 5 = 20\\) m.",
          "\\(AC = \\dfrac{AE}{\\cos 30^\\circ} = \\dfrac{15\\sqrt{3}}{\\sqrt{3}/2} = 30\\) m.",
        ],
        answer: "Tower 20 m; the tops are 30 m apart",
      },
      selfCheckExample: {
        prompt: "From the top of a wall 4 m high, the top of a tree 9 m away is seen at an angle of elevation of \\(45^\\circ\\). Find the height of the tree.",
        steps: [
          "The level line from the top of the wall is 9 m long.",
          "The part of the tree above that line \\(= 9\\tan 45^\\circ = 9\\) m.",
          "Tree \\(= 9 + 4\\).",
        ],
        answer: "13 m",
      },
      practiceSet: [
        { prompt: "From the top of an 8 m pole, the top of a tower 10 m away is seen at \\(60^\\circ\\). Find the height of the tower. (Take \\(\\sqrt{3} = 1.73\\).)", answer: "\\(10\\sqrt{3} + 8 = 17.3 + 8 = 25.3\\) m" },
        { prompt: "The tops of two poles are at heights that differ by 5 m, and the poles are 12 m apart. How far apart are the tops?", answer: "\\(\\sqrt{12^2 + 5^2} = 13\\) m" },
        { prompt: "In the figure for this concept, why is ED equal to the height of the shorter pole AB?", answer: "AE is drawn parallel to the ground, so ABDE is a rectangle and its opposite sides ED and AB are equal." },
      ],
      pyqExampleId: "1f726dc1-81ce-4bd1-9508-519558859384",
      traps: [
        {
          title: "Forgetting to add the lower part",
          body: "tan in the upper triangle gives only CE, the part above the level line. The full height is CE + ED. Stopping at CE loses the last mark and gives too small a height.",
        },
        {
          title: "The full height in the upper triangle",
          body: "Seen from the top of the shorter pole, the line of sight rises only by CE. Putting the whole height CD over AE in tan is wrong; that would be the angle seen from the ground.",
        },
        {
          title: "tan for the distance between tops",
          body: "AC, from one top to the other, is the slanting side of triangle AEC. Use \\(AC = \\dfrac{AE}{\\cos\\theta}\\) or Pythagoras, not tan.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmat-tops",
      name: "Complementary angles of elevation and the distance between tops",
      intuition:
        "Two angles are complementary when they add up to 90°. If you stand between two poles and the two angles you look up at are complementary, the third angle at your feet, between the two lines of sight, must be 90°. That right angle lets Pythagoras give the distance between the tops.",
      definition:
        "- **Complementary:** \\(\\alpha + \\beta = 90^\\circ\\). Then \\(\\tan\\alpha \\times \\tan\\beta = 1\\).\n" +
        "- **Point P between two poles AB and CD** on the line BD: \\(\\angle APB + \\angle APC + \\angle CPD = 180^\\circ\\). If \\(\\angle APB + \\angle CPD = 90^\\circ\\), then \\(\\angle APC = 90^\\circ\\).\n" +
        "- Find each line of sight: \\(PA = \\dfrac{BP}{\\cos\\angle APB}\\) and \\(PC = \\dfrac{PD}{\\cos\\angle CPD}\\). Then \\(AC^2 = PA^2 + PC^2\\).\n" +
        "- **Two points on the same side** of one pole, at distances \\(a\\) and \\(b\\) from its foot, with complementary angles: \\(\\dfrac{h}{a} \\times \\dfrac{h}{b} = 1\\), so \\(h^2 = ab\\).\n" +
        "- Clear a root from the bottom: \\(\\dfrac{9}{\\sqrt{3}} = \\dfrac{9\\sqrt{3}}{3} = 3\\sqrt{3}\\).",
      formula: {
        label: "Distance between the tops when the angle at P is a right angle",
        latex: "AC = \\sqrt{PA^2 + PC^2}",
      },
      authoredExample: {
        prompt: "Two poles AB and CD stand on level ground, and P is a point on BD between them with BP = 9 m and PD = 4 m. The angles of elevation of A and C from P are \\(30^\\circ\\) and \\(60^\\circ\\). Find the heights of the poles and the distance AC between their tops.",
        steps: [
          "\\(AB = 9\\tan 30^\\circ = \\dfrac{9}{\\sqrt{3}} = 3\\sqrt{3}\\) m and \\(CD = 4\\tan 60^\\circ = 4\\sqrt{3}\\) m.",
          "\\(PA = \\dfrac{9}{\\cos 30^\\circ} = \\dfrac{18}{\\sqrt{3}} = 6\\sqrt{3}\\) m and \\(PC = \\dfrac{4}{\\cos 60^\\circ} = 8\\) m.",
          "\\(30^\\circ + 60^\\circ = 90^\\circ\\), so \\(\\angle APC = 180^\\circ - 90^\\circ = 90^\\circ\\).",
          "\\(AC = \\sqrt{(6\\sqrt{3})^2 + 8^2} = \\sqrt{108 + 64} = \\sqrt{172} = 2\\sqrt{43}\\) m.",
        ],
        answer: "\\(AB = 3\\sqrt{3}\\) m, \\(CD = 4\\sqrt{3}\\) m, \\(AC = 2\\sqrt{43}\\) m, about 13.11 m",
      },
      selfCheckExample: {
        prompt: "The angles of elevation of the top of a tower from two points 2 m and 8 m from its foot, on the same side and in a line with the foot, are complementary. Find the height of the tower.",
        steps: [
          "Let the angles be \\(\\theta\\) and \\(90^\\circ - \\theta\\). Then \\(\\tan\\theta = \\dfrac{h}{2}\\) and \\(\\tan(90^\\circ - \\theta) = \\dfrac{h}{8}\\).",
          "The two tans multiply to 1: \\(\\dfrac{h}{2} \\times \\dfrac{h}{8} = 1\\), so \\(h^2 = 16\\).",
        ],
        answer: "4 m",
      },
      practiceSet: [
        { prompt: "One angle of elevation is \\(37^\\circ\\). What angle is complementary to it?", answer: "\\(90^\\circ - 37^\\circ = 53^\\circ\\)" },
        { prompt: "Find \\(\\tan 25^\\circ \\times \\tan 65^\\circ\\).", answer: "1, because the angles are complementary" },
        { prompt: "From points 3 m and 27 m from the foot of a pole, on the same side, the angles of elevation of its top are complementary. Find its height.", answer: "\\(h^2 = 3 \\times 27 = 81\\), so \\(h = 9\\) m" },
        { prompt: "The lines of sight PA and PC are 6 m and 8 m long and meet at a right angle at P. How far apart are A and C?", answer: "\\(\\sqrt{36 + 64} = 10\\) m" },
      ],
      pyqExampleId: "37046c0c-ce4f-4425-aae7-957fdc1d3b85",
      traps: [
        {
          title: "A right angle at P with no reason",
          body: "Write the step: the three angles at P lie on a straight line and add to \\(180^\\circ\\); two of them add to \\(90^\\circ\\), so the third is \\(90^\\circ\\). Only then use Pythagoras.",
        },
        {
          title: "Ground distance as the distance between tops",
          body: "The tops are not as far apart as the feet unless the poles are equally tall. Use the lines of sight and the right angle at P, or the gap and the difference in heights.",
        },
        {
          title: "Leaving a root at the bottom",
          body: "Write \\(\\dfrac{12}{\\sqrt{3}}\\) as \\(4\\sqrt{3}\\) before you put in 1.73. Dividing by 1.73 directly is slower and easy to get wrong.",
        },
      ],
    },
  ],
};
