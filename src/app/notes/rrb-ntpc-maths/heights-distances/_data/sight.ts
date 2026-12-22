import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HD_SIGHT_NOTE: SubtopicNote = {
  subtopicName: "One Line of Sight",
  title: "One Line of Sight",
  oneLineDefinition:
    "One right triangle with one known angle: tan links the height to the ground distance, while sin and cos link either of them to a slant side such as a ladder or a kite string.",
  whyItMatters:
    "Six questions in the bank, all EASY. Two give the ground distance and ask for a height, and four put a ladder or a kite string on the slant side, one of them giving the angle with the wall instead of the ground. Each is one ratio and one multiplication, so the only real risk is picking the wrong ratio or the wrong angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbhdsi-elevation",
      name: "Height from an angle of elevation",
      intuition:
        "Picture yourself on flat ground looking up at the top of a tower. Your line of sight, the ground and the tower make a right triangle, with the right angle at the tower's foot. The two sides you can measure without climbing are the ground distance and the height, and the ratio that joins those two is the tangent. Raise the angle and the tower must be taller for the same distance.",
      definition:
        "- **Angle of elevation:** the angle between the horizontal and your line of sight when you look UP at an object.\n" +
        "- **Angle of depression:** the angle between the horizontal and your line of sight when you look DOWN from a height. It is measured from the horizontal at your eye, and it equals the angle of elevation from the object back up to you.\n" +
        "- Height \\(h\\) and ground distance \\(d\\) are the two shorter sides, so \\(\\tan\\theta = \\frac{h}{d}\\).\n" +
        "- **Values to know cold:** \\(\\tan 30^\\circ = \\frac{1}{\\sqrt{3}} \\approx 0.577\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3} \\approx 1.732\\).\n" +
        "- **Speed move:** at \\(45^\\circ\\) the height equals the distance; at \\(30^\\circ\\) divide the distance by \\(\\sqrt{3}\\); at \\(60^\\circ\\) multiply it by \\(\\sqrt{3}\\). So at \\(30^\\circ\\) the height must be SHORTER than the distance and at \\(60^\\circ\\) LONGER: strike every option on the wrong side first.\n" +
        "- **When it breaks:** the speed move needs the angle at the observer's point on the ground. If the given angle sits at the top of the tower, the two sides swap roles.",
      formula: {
        label: "Height and ground distance from one angle",
        latex:
          "\\tan\\theta = \\frac{h}{d} \\qquad h = d\\tan\\theta \\qquad d = \\frac{h}{\\tan\\theta}",
      },
      authoredExample: {
        prompt:
          "From a point on the ground 42 m from the foot of a building, the angle of elevation of the top of the building is \\(60^\\circ\\). Find the height of the building.",
        steps: [
          "The ground distance is known and the height is wanted, so use tan: \\(\\tan 60^\\circ = \\frac{h}{42}\\).",
          "\\(h = 42 \\times \\sqrt{3} = 42\\sqrt{3}\\) m.",
          "Sense check: at \\(60^\\circ\\) the height must be more than 42 m, and \\(42 \\times 1.732 \\approx 72.7\\) m is.",
        ],
        answer: "\\(42\\sqrt{3}\\) m (about 72.7 m)",
      },
      selfCheckExample: {
        prompt:
          "The top of a tree is seen at an angle of elevation of \\(30^\\circ\\) from a point 27 m from its foot. How tall is the tree?",
        steps: ["\\(h = 27 \\times \\frac{1}{\\sqrt{3}} = \\frac{27}{\\sqrt{3}} = 9\\sqrt{3}\\) m."],
        answer: "\\(9\\sqrt{3}\\) m",
      },
      practiceSet: [
        {
          prompt:
            "A pillar is 17 m tall. From a point on the ground the angle of elevation of its top is \\(45^\\circ\\). How far is the point from the foot of the pillar?",
          answer: "17 m, since at \\(45^\\circ\\) the distance equals the height",
        },
        {
          prompt:
            "From the top of a lighthouse 21 m high, the angle of depression of a ship is \\(60^\\circ\\). How far is the ship from the foot of the lighthouse?",
          answer: "\\(\\frac{21}{\\sqrt{3}} = 7\\sqrt{3}\\) m",
        },
        {
          prompt:
            "A mast casts a shadow \\(14\\sqrt{3}\\) m long when the sun's angle of elevation is \\(30^\\circ\\). How tall is the mast?",
          answer: "\\(14\\sqrt{3} \\times \\frac{1}{\\sqrt{3}} = 14\\) m",
        },
        {
          prompt:
            "Taking \\(\\sqrt{3} = 1.73\\), find the height of a tower whose top is seen at an angle of elevation of \\(60^\\circ\\) from a point 33 m from its foot.",
          answer: "\\(33 \\times 1.73 = 57.09\\) m",
        },
        {
          prompt: "A pole 15 m tall casts a shadow \\(15\\sqrt{3}\\) m long. Find the angle of elevation of the sun.",
          answer: "\\(\\tan\\theta = \\frac{1}{\\sqrt{3}}\\), so \\(30^\\circ\\)",
        },
      ],
      pyqExampleId: "861d0ad6-d761-4469-a668-e80178f40203",
      traps: [
        {
          title: "Swapping tan 30° and tan 60°",
          body:
            "At 30° the height is the distance divided by √3, so it is shorter than the distance. Multiplying by √3 instead gives a height longer than the distance, the answer for 60°, and that wrong value is usually among the options.",
        },
        {
          title: "Reading a depression angle against the tower",
          body:
            "An angle of depression is measured down from the horizontal line at the observer's eye, not from the side of the tower. It equals the angle of elevation from the object back up to the observer, so the same tan works.",
        },
        {
          title: "Reaching for sin when the ground distance is given",
          body:
            "The height and the ground distance are the two shorter sides of the triangle, and the ratio that joins them is tan. Sin and cos are needed only when a slant length is given or asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbhdsi-slant",
      name: "A ladder or string as the slant side",
      intuition:
        "A ladder against a wall, a kite string, a wire from the top of a pole: each runs from the ground up to a point, so it is the longest side of the right triangle. Once the slant length is in the question, tan is no longer the useful ratio. The height is the side opposite the ground angle, so it comes from sin, and the distance along the ground is the side next to that angle, so it comes from cos.",
      definition:
        "- For a slant side of length \\(L\\) making angle \\(\\theta\\) with the ground: height \\(= L\\sin\\theta\\), ground distance \\(= L\\cos\\theta\\).\n" +
        "- Going the other way: \\(L = \\frac{h}{\\sin\\theta}\\) or \\(L = \\frac{d}{\\cos\\theta}\\).\n" +
        "- **Values:** \\(\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}\\), \\(\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}\\), \\(\\sin 45^\\circ = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}}\\).\n" +
        "- **Speed move:** in a \\(30^\\circ\\), \\(60^\\circ\\), \\(90^\\circ\\) triangle the sides are in the ratio \\(1 : \\sqrt{3} : 2\\) (opposite \\(30^\\circ\\), opposite \\(60^\\circ\\), slant side). In a \\(45^\\circ\\) triangle they are \\(1 : 1 : \\sqrt{2}\\). So a slant side at \\(30^\\circ\\) to the ground reaches half its length up; at \\(60^\\circ\\) its foot sits half its length out.\n" +
        "- **When it breaks:** the ratios are only for these three angles. For any other angle use the sin or cos value the question gives.\n" +
        "- If the question fixes \\(\\sqrt{3}\\) at a value (1.73, 1.74), use that value: the options are worked out with it.",
      formula: {
        label: "Slant side L at angle θ to the ground",
        latex:
          "h = L\\sin\\theta \\qquad d = L\\cos\\theta \\qquad 30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ:\\ 1 : \\sqrt{3} : 2 \\qquad 45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ:\\ 1 : 1 : \\sqrt{2}",
      },
      authoredExample: {
        prompt:
          "A wire 26 m long runs from the top of a vertical pole to a peg on the ground and makes an angle of \\(60^\\circ\\) with the ground. Find the height of the pole and the distance of the peg from its foot.",
        steps: [
          "The wire is the slant side, so use sin for the height: \\(h = 26 \\sin 60^\\circ = 26 \\times \\frac{\\sqrt{3}}{2} = 13\\sqrt{3}\\) m.",
          "Use cos for the ground distance: \\(d = 26 \\cos 60^\\circ = 26 \\times \\frac{1}{2} = 13\\) m.",
          "Check with the ratio \\(1 : \\sqrt{3} : 2\\): half of 26 is 13 (the side opposite \\(30^\\circ\\)), and \\(13\\sqrt{3}\\) is opposite \\(60^\\circ\\).",
        ],
        answer: "Height \\(13\\sqrt{3}\\) m, peg 13 m from the foot",
      },
      selfCheckExample: {
        prompt:
          "A ladder reaches 9 m up a wall and makes an angle of \\(30^\\circ\\) with the ground. How long is the ladder?",
        steps: ["\\(\\sin 30^\\circ = \\frac{9}{L}\\), so \\(L = 9 \\div \\frac{1}{2} = 18\\) m."],
        answer: "18 m",
      },
      practiceSet: [
        {
          prompt:
            "A balloon is tied to a string 38 m long that makes an angle of \\(30^\\circ\\) with the ground. How high is the balloon?",
          answer: "\\(38 \\times \\frac{1}{2} = 19\\) m",
        },
        {
          prompt:
            "A ladder 20 m long leans against a wall and makes an angle of \\(45^\\circ\\) with the ground. How far is its foot from the wall?",
          answer: "\\(\\frac{20}{\\sqrt{2}} = 10\\sqrt{2}\\) m",
        },
        {
          prompt:
            "The foot of a ladder is 7.5 m from a wall, and the ladder makes an angle of \\(60^\\circ\\) with the ground. How long is the ladder?",
          answer: "\\(7.5 \\div \\frac{1}{2} = 15\\) m",
        },
        {
          prompt:
            "A slide 9.6 m long makes an angle of \\(60^\\circ\\) with the ground. Taking \\(\\sqrt{3} = 1.73\\), find the height of its top.",
          answer: "\\(4.8 \\times 1.73 = 8.304\\) m",
        },
      ],
      pyqExampleId: "c9469db1-8e29-452d-99f9-4b3f24026a66",
      traps: [
        {
          title: "Treating a ladder's length as a ground distance",
          body:
            "A ladder, string, wire or rope is the slant side of the triangle. Its height comes from sin and its ground distance from cos; dividing or multiplying it by tan gives a number that belongs to no side.",
        },
        {
          title: "Giving the height when the length is asked",
          body:
            "When the foot distance is known and the ladder's length is asked, the height up the wall is a different side. Options often print that height next to the length, so read the last line of the question again before you mark.",
        },
        {
          title: "Using your own value of √3",
          body:
            "If the question says to take √3 as 1.74, work with 1.74. Using 1.732 instead gives a slightly different number that matches none of the options.",
        },
        {
          title: "Missing the unit in the options",
          body:
            "RRB sometimes prints the right number with the wrong unit, such as centimetres for a ladder measured in metres. Check the unit as well as the number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbhdsi-wall",
      name: "Angle with the wall or with the ground",
      intuition:
        "A ladder makes two angles at once: one with the ground at its foot and one with the wall at its top. The right angle sits where the wall meets the ground, so these two angles always add up to 90°. A question that gives the angle with the wall is the same triangle seen from the top, and the safest first step is to turn it into the angle with the ground.",
      definition:
        "- Angle with the wall \\(+\\) angle with the ground \\(= 90^\\circ\\).\n" +
        "- **Convert first:** a ladder at \\(30^\\circ\\) to the wall is at \\(60^\\circ\\) to the ground, and then the slant side rules apply as usual.\n" +
        "- Or work from the top: the distance of the foot from the wall is the side opposite the wall angle, \\(L\\sin(\\text{wall angle})\\), and the height up the wall is \\(L\\cos(\\text{wall angle})\\).\n" +
        "- \"The angle of elevation of the ladder\" means its angle with the GROUND, even when the sentence adds \"against a wall\".",
      formula: {
        label: "Converting the wall angle",
        latex:
          "\\text{ground angle} = 90^\\circ - \\text{wall angle} \\qquad \\text{foot distance} = L\\sin(\\text{wall angle}) \\qquad \\text{height} = L\\cos(\\text{wall angle})",
      },
      authoredExample: {
        prompt:
          "A ladder 34 m long rests against a wall and makes an angle of \\(60^\\circ\\) with the wall. How high up the wall does it reach, and how far is its foot from the wall?",
        steps: [
          "Angle with the ground \\(= 90^\\circ - 60^\\circ = 30^\\circ\\).",
          "Height \\(= 34 \\sin 30^\\circ = 17\\) m.",
          "Foot distance \\(= 34 \\cos 30^\\circ = 34 \\times \\frac{\\sqrt{3}}{2} = 17\\sqrt{3}\\) m.",
          "Check from the top: the foot distance is opposite the wall angle, \\(34 \\sin 60^\\circ = 17\\sqrt{3}\\) m.",
        ],
        answer: "17 m up the wall, foot \\(17\\sqrt{3}\\) m from the wall",
      },
      selfCheckExample: {
        prompt:
          "A rope 22 m long is tied to the top of a vertical pole and pegged to the ground. It makes an angle of \\(60^\\circ\\) with the pole. How far is the peg from the foot of the pole?",
        steps: ["The peg distance is opposite the \\(60^\\circ\\) angle at the top: \\(22 \\sin 60^\\circ = 11\\sqrt{3}\\) m."],
        answer: "\\(11\\sqrt{3}\\) m",
      },
      practiceSet: [
        {
          prompt:
            "A ladder makes an angle of \\(30^\\circ\\) with a wall and reaches \\(15\\sqrt{3}\\) m up the wall. How long is the ladder?",
          answer: "\\(15\\sqrt{3} \\div \\frac{\\sqrt{3}}{2} = 30\\) m",
        },
        {
          prompt:
            "A ladder 16 m long makes an angle of \\(45^\\circ\\) with a wall. How far is its foot from the wall?",
          answer: "\\(\\frac{16}{\\sqrt{2}} = 8\\sqrt{2}\\) m",
        },
        {
          prompt: "A ladder makes an angle of \\(25^\\circ\\) with a wall. What angle does it make with the ground?",
          answer: "\\(65^\\circ\\)",
        },
        {
          prompt:
            "A ladder 40 m long makes an angle of \\(60^\\circ\\) with a wall. How far is its foot from the wall?",
          answer: "\\(40 \\sin 60^\\circ = 20\\sqrt{3}\\) m",
        },
      ],
      pyqExampleId: "086f2d4c-3422-4d1f-8c32-df528106b6d3",
      traps: [
        {
          title: "Using the wall angle as the ground angle",
          body:
            "The angle with the wall and the angle with the ground add to 90°. Putting a 30° wall angle into the ground formulas swaps the height and the foot distance, and that swapped value is a common wrong option.",
        },
        {
          title: "Misreading the angle of elevation of a ladder",
          body:
            "The angle of elevation of a ladder is always its angle with the ground. The words \"against a wall\" only say where it leans, not which angle is given.",
        },
      ],
    },
  ],
};
