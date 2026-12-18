import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_TR_HEIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Heights and Distances",
  title: "Heights and Distances: Angles of Elevation and Depression",
  oneLineDefinition:
    "The angle of elevation is measured up from the horizontal line to an object above the observer, and the angle of depression down to an object below; draw the right angled triangle and one ratio gives the unknown height or distance.",
  whyItMatters:
    "27 questions, ten of them from the board papers, which asked one in 2016 to 2020 and again in 2023 to 2026: a church or temple seen at 45° (2020, 2023, 2026), a tree seen at 60° (2019, 2025), a ship seen from a lighthouse (2017), a tree broken by the wind (2018), and a height seen at two angles (2016, 2024, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgtr-elevation",
      name: "Angle of elevation: one right triangle",
      intuition:
        "Trees, towers and buildings stand straight up, so each one is a vertical segment on the ground and the picture is a right angled triangle. Pick the ratio that joins the side you know to the side you want.",
      definition:
        "- **Line of vision:** the line from the observer's eye to the object.\n" +
        "- **Angle of elevation:** the object is above the horizontal line through the observer. If the observer at \\(A\\) looks at \\(B\\) and \\(AM\\) is horizontal, \\(\\angle BAM\\) is the angle of elevation.\n" +
        "- The book ignores the observer's own height and takes the line of vision from ground level.\n" +
        "- **Height and ground distance:** \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{distance}}\\).\n" +
        "- **Height and a slanting length** (kite string, ladder, wire): \\(\\sin\\theta = \\dfrac{\\text{height}}{\\text{length}}\\).\n" +
        "- **Two buildings or poles:** draw a perpendicular from the lower top to the taller one. This makes a rectangle; the triangle holds only the extra height, so add the lower height at the end.\n" +
        "- Keep \\(\\sqrt{3}\\) exact until the last line, then use the value the question gives.",
      formula: {
        label: "Height from one angle",
        latex: "\\tan\\theta = \\frac{\\text{height}}{\\text{distance}}, \\qquad \\sin\\theta = \\frac{\\text{height}}{\\text{length}}",
      },
      authoredExample: {
        prompt: "A boy standing 30 m from the foot of a tower sees its top at an angle of elevation of \\(30^\\circ\\). Find the height of the tower. \\((\\sqrt{3} = 1.73)\\)",
        steps: [
          "Let \\(AB = h\\) be the tower and \\(C\\) the boy, so \\(BC = 30\\) m and \\(\\angle ACB = 30^\\circ\\).",
          "\\(\\tan 30^\\circ = \\dfrac{AB}{BC}\\)",
          "\\(\\therefore \\dfrac{1}{\\sqrt{3}} = \\dfrac{h}{30}\\)",
          "\\(\\therefore h = \\dfrac{30}{\\sqrt{3}} = 10\\sqrt{3} = 10 \\times 1.73 = 17.3\\)",
        ],
        answer: "The tower is 17.3 m high",
      },
      selfCheckExample: {
        prompt: "A kite string 50 m long makes an angle of \\(30^\\circ\\) with the ground. Taking the string as straight, how high is the kite?",
        steps: [
          "The string is the hypotenuse, so use sin: \\(\\sin 30^\\circ = \\dfrac{h}{50}\\).",
          "\\(h = 50 \\times \\dfrac{1}{2} = 25\\).",
        ],
        answer: "25 m",
      },
      practiceSet: [
        { prompt: "A ladder 10 m long leans against a wall and makes an angle of \\(30^\\circ\\) with the ground. How high up the wall does it reach?", answer: "\\(10\\sin 30^\\circ = 5\\) m" },
        { prompt: "Two poles 15 m and 5 m high stand on level ground. A wire joining their tops makes \\(30^\\circ\\) with the horizontal. Find the length of the wire.", answer: "Extra height 10 m, so the wire is \\(\\dfrac{10}{\\sin 30^\\circ} = 20\\) m" },
        { prompt: "From the top of a building 8 m high, the angle of elevation of the top of a tower 20 m away is \\(45^\\circ\\). Find the height of the tower.", answer: "\\(8 + 20\\tan 45^\\circ = 28\\) m" },
        { prompt: "The top of a tower \\(20\\sqrt{3}\\) m high is seen at an angle of elevation of \\(60^\\circ\\). How far is the observer from its foot?", answer: "\\(\\dfrac{20\\sqrt{3}}{\\sqrt{3}} = 20\\) m" },
      ],
      pyqExampleId: "874e2ce2-3bf5-4c18-91c0-1bda204fd60a",
      traps: [
        {
          title: "Using tan when the slanting length is given",
          body: "A kite string, ladder or wire is the hypotenuse. With the height and that length, use \\(\\sin\\theta\\); \\(\\tan\\theta\\) joins the height to the ground distance only.",
        },
        {
          title: "Forgetting the lower building",
          body: "Seen from the top of a 10 m building across a 12 m road, the triangle gives only \\(12\\sqrt{3}\\) m; the second building is \\((10 + 12\\sqrt{3})\\) m high (Practice set 6.2).",
        },
        {
          title: "Using tan 60° for a 30° angle",
          body: "With a road 15 m wide and an elevation of \\(30^\\circ\\), the rise is \\(15\\tan 30^\\circ = 5\\sqrt{3}\\) m, so the second building is \\((12 + 5\\sqrt{3})\\) m above a 12 m first building. A rise of \\(15\\sqrt{3}\\) m would need \\(60^\\circ\\) (Problem set 6).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgtr-depression",
      name: "Angle of depression and alternate angles",
      intuition:
        "Looking down from a lighthouse, the angle is measured from the horizontal line at the top, outside the triangle. That horizontal line is parallel to the ground, so the same angle sits inside the triangle at the ship.",
      definition:
        "- **Angle of depression:** the object is below the horizontal line through the observer. If the observer at \\(A\\) looks at \\(C\\) and \\(AM\\) is horizontal, \\(\\angle MAC\\) is the angle of depression.\n" +
        "- \\(AM\\) is parallel to the ground \\(BC\\), so \\(\\angle MAC\\) and \\(\\angle ACB\\) are **alternate angles** and are equal.\n" +
        "- Put the angle at the object on the ground, then use \\(\\tan\\angle ACB = \\dfrac{AB}{BC}\\) with the height \\(AB\\).\n" +
        "- **Moving objects:** distance \\(=\\) speed \\(\\times\\) time. Change km/hr into m/s by multiplying by \\(\\dfrac{1000}{3600}\\) before using seconds.\n" +
        "- A path travelled along the line of vision is the hypotenuse: the height is that length \\(\\times \\sin\\theta\\).",
      formula: {
        label: "Alternate angles",
        latex: "\\angle MAC = \\angle ACB, \\qquad \\tan\\angle ACB = \\frac{AB}{BC}",
      },
      authoredExample: {
        prompt: "From the top of a building, the angle of depression of a car 40 m from the foot of the building is \\(30^\\circ\\). Find the height of the building. \\((\\sqrt{3} = 1.73)\\)",
        steps: [
          "Let \\(AB = h\\) be the building and \\(C\\) the car, with \\(BC = 40\\) m.",
          "\\(\\angle MAC = 30^\\circ\\) and \\(\\angle ACB = \\angle MAC = 30^\\circ\\) (alternate angles).",
          "\\(\\tan 30^\\circ = \\dfrac{AB}{BC}\\), so \\(\\dfrac{1}{\\sqrt{3}} = \\dfrac{h}{40}\\).",
          "\\(h = \\dfrac{40}{\\sqrt{3}} = \\dfrac{40\\sqrt{3}}{3} = \\dfrac{40 \\times 1.73}{3} \\approx 23.07\\)",
        ],
        answer: "About 23.07 m",
      },
      selfCheckExample: {
        prompt: "From the top of a tower 30 m high, a car on the road is 30 m from the foot of the tower. Find the angle of depression of the car.",
        steps: [
          "\\(\\tan\\theta = \\dfrac{30}{30} = 1\\).",
          "\\(\\tan 45^\\circ = 1\\), so \\(\\theta = 45^\\circ\\).",
        ],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "From the top of a cliff, the angle of depression of a boat \\(100\\sqrt{3}\\) m from the foot of the cliff is \\(30^\\circ\\). Find the height of the cliff.", answer: "\\(100\\sqrt{3} \\times \\tan 30^\\circ = 100\\) m" },
        { prompt: "A bird sits 20 m above the ground and its line of vision to a worm on the ground is 40 m long. Find the angle of depression.", answer: "\\(\\sin\\theta = \\dfrac{20}{40} = \\dfrac{1}{2}\\), so \\(30^\\circ\\)" },
        { prompt: "Change 180 km/hr into metres per second.", answer: "\\(180 \\times \\dfrac{1000}{3600} = 50\\) m/s" },
        { prompt: "A plane comes down along a straight line at an angle of depression of \\(30^\\circ\\) and covers 2000 m along that line before landing. At what height did it start?", answer: "\\(2000\\sin 30^\\circ = 1000\\) m" },
      ],
      pyqExampleId: "32060a8f-91fa-4daa-9f5c-f1db0c958754",
      traps: [
        {
          title: "Putting the depression angle at the top of the triangle",
          body: "The angle of depression lies between the horizontal line and the line of vision, outside the triangle. Move it to the object on the ground as an alternate angle; the angle inside the triangle at the top is \\(90^\\circ\\) minus it.",
        },
        {
          title: "Multiplying km/hr by seconds",
          body: "Change 200 km/hr into \\(\\dfrac{500}{9}\\) m/s first; then 54 seconds gives 3000 m along the line of vision (Problem set 6, the landing plane).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgtr-two-angles",
      name: "Two angles: two triangles that share a side",
      intuition:
        "When the same top is seen at two angles, there are two right angled triangles with the same height. Write the height from each triangle and set the two expressions equal.",
      definition:
        "- **Observer moves back:** the near triangle has base \\(x\\); after moving back \\(d\\), the far triangle has base \\(x + d\\). Both have the same height \\(h\\).\n" +
        "- From each triangle, \\(h = x\\tan\\alpha\\) and \\(h = (x + d)\\tan\\beta\\); equate and solve for \\(x\\), then find \\(h\\).\n" +
        "- With \\(60^\\circ\\) and \\(30^\\circ\\): \\(h = \\sqrt{3}\\,x\\) and \\(x + d = \\sqrt{3}\\,h = 3x\\), so \\(x = \\dfrac{d}{2}\\).\n" +
        "- When \\(\\tan 61^\\circ = 1.8\\) and \\(\\tan 35^\\circ = 0.7\\) are given, multiply by 10 to clear the decimals before equating.\n" +
        "- **Two objects at the same height** seen from one point: find each horizontal distance; if they are on the same side, the distance between them is the difference.\n" +
        "- **Observer on a terrace:** draw a perpendicular from the terrace to the tree. It makes a rectangle, so the tree splits into the terrace height and the part above it.",
      formula: {
        label: "Same height, two angles",
        latex: "h = x\\tan\\alpha = (x + d)\\tan\\beta",
      },
      authoredExample: {
        prompt: "A man on a river bank sees the top of a tower on the opposite bank at an angle of elevation of \\(60^\\circ\\). He walks 30 m back from the bank and sees it at \\(30^\\circ\\). Find the width of the river and the height of the tower. \\((\\sqrt{3} = 1.73)\\)",
        steps: [
          "Let the width be \\(x\\) m and the height \\(h\\) m.",
          "\\(\\tan 60^\\circ = \\dfrac{h}{x}\\), so \\(h = \\sqrt{3}\\,x\\) ...(I)",
          "\\(\\tan 30^\\circ = \\dfrac{h}{x + 30}\\), so \\(x + 30 = \\sqrt{3}\\,h\\) ...(II)",
          "Put (I) in (II): \\(x + 30 = 3x\\), so \\(x = 15\\).",
          "\\(h = 15\\sqrt{3} = 15 \\times 1.73 = 25.95\\)",
        ],
        answer: "Width 15 m, height 25.95 m",
      },
      selfCheckExample: {
        prompt: "From the top of a building 20 m high, the angle of depression of the foot of a tower is \\(45^\\circ\\) and the angle of elevation of its top is \\(45^\\circ\\). Find the height of the tower.",
        steps: [
          "Depression \\(45^\\circ\\): the distance between them is \\(20 \\div \\tan 45^\\circ = 20\\) m.",
          "Elevation \\(45^\\circ\\): the tower rises \\(20\\tan 45^\\circ = 20\\) m above the building's top.",
          "Height \\(= 20 + 20\\).",
        ],
        answer: "40 m",
      },
      practiceSet: [
        { prompt: "The top of a tower is seen at an angle whose tangent is 1.5. From a point 20 m farther back on the same line, the tangent is 0.5. Find the height of the tower.", answer: "\\(1.5x = 0.5(x + 20)\\), so \\(x = 10\\) and the height is 15 m" },
        { prompt: "A man sees the top of a tree at \\(45^\\circ\\). After walking 20 m towards the tree he sees it at \\(60^\\circ\\). Find the height of the tree. \\((\\sqrt{3} = 1.73)\\)", answer: "\\(\\sqrt{3}\\,x = x + 20\\), \\(x = 10(\\sqrt{3} + 1)\\), height \\(= 10(3 + \\sqrt{3}) \\approx 47.3\\) m" },
      ],
      pyqExampleId: "07242a97-617f-4793-a863-48d85d0726f5",
      traps: [
        {
          title: "Subtracting the distance moved",
          body: "Moving back from the bank makes the far base \\(x + d\\), not \\(x - d\\). Mark both positions on the figure before writing the ratios.",
        },
        {
          title: "Adding distances for objects on the same side",
          body: "Two objects at the same height on the same side of the observer are as far apart as the difference of their horizontal distances. Add the distances only when they are on opposite sides.",
        },
        {
          title: "Taking tan of the wrong angle at the top",
          body: "In the terrace problem the book uses the angle at the eagle, \\(90^\\circ - 61^\\circ = 29^\\circ\\), with the side opposite it. If you use the angle at the observer instead, put the height on top of the fraction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgtr-broken-tree",
      name: "A tree broken by the wind",
      intuition:
        "The broken top does not disappear: it leans over and touches the ground. The standing part and the fallen part together make the whole tree.",
      definition:
        "- Tree \\(AB\\) breaks at \\(C\\) and its top touches the ground at \\(D\\). The broken part \\(CA\\) becomes \\(CD\\), so \\(CA = CD\\).\n" +
        "- **Height of the tree** \\(= BC + CD\\).\n" +
        "- In right angled \\(\\triangle CBD\\): \\(\\tan\\theta = \\dfrac{BC}{BD}\\) gives the standing part, and \\(\\cos\\theta = \\dfrac{BD}{CD}\\) or \\(\\sin\\theta = \\dfrac{BC}{CD}\\) gives the fallen part.\n" +
        "- Here \\(\\theta = \\angle CDB\\), the angle the fallen part makes with the ground.",
      formula: {
        label: "Height of a broken tree",
        latex: "\\text{height} = BC + CD, \\qquad BC = BD\\tan\\theta, \\qquad CD = \\frac{BD}{\\cos\\theta}",
      },
      authoredExample: {
        prompt: "A tree broke at a point 5 m above the ground, and its top touched the ground making an angle of \\(30^\\circ\\) with the ground. Find the height of the tree, and how far the top fell from the foot. \\((\\sqrt{3} = 1.73)\\)",
        steps: [
          "\\(BC = 5\\) m, \\(\\angle CDB = 30^\\circ\\).",
          "\\(\\sin 30^\\circ = \\dfrac{BC}{CD}\\), so \\(\\dfrac{1}{2} = \\dfrac{5}{CD}\\) and \\(CD = 10\\) m.",
          "Height \\(= BC + CD = 5 + 10 = 15\\) m.",
          "\\(\\tan 30^\\circ = \\dfrac{BC}{BD}\\), so \\(BD = 5\\sqrt{3} = 5 \\times 1.73 = 8.65\\) m.",
        ],
        answer: "Height 15 m; the top fell 8.65 m from the foot",
      },
      selfCheckExample: {
        prompt: "A tree broke 6 m above the ground and its top touched the ground 8 m from the foot. Find the height of the tree.",
        steps: [
          "\\(CD^2 = 6^2 + 8^2 = 100\\), so \\(CD = 10\\) m.",
          "Height \\(= 6 + 10\\).",
        ],
        answer: "16 m",
      },
      practiceSet: [
        { prompt: "The broken part of a tree is 12 m long and makes \\(60^\\circ\\) with the ground. At what height did the tree break, and how far from the foot is the top?", answer: "\\(12\\sin 60^\\circ = 6\\sqrt{3}\\) m up; \\(12\\cos 60^\\circ = 6\\) m from the foot" },
        { prompt: "A tree 18 m tall breaks so that its top touches the ground making \\(30^\\circ\\) with the ground. At what height did it break?", answer: "\\(BC = \\dfrac{CD}{2}\\) and \\(BC + CD = 18\\), so \\(CD = 12\\) and \\(BC = 6\\) m" },
        { prompt: "The top of a broken tree touches the ground \\(4\\sqrt{3}\\) m from its foot, and the broken part makes \\(30^\\circ\\) with the ground. Find the length of the broken part.", answer: "\\(\\dfrac{4\\sqrt{3}}{\\cos 30^\\circ} = 8\\) m" },
      ],
      pyqExampleId: "0f9d4253-183a-491e-918f-f3e400057bd9",
      traps: [
        {
          title: "Giving the standing part as the height",
          body: "\\(BC\\) is only the part still standing. The fallen part \\(CD\\) was once on top of it, so the height of the tree is \\(BC + CD\\) (board 2018).",
        },
        {
          title: "Using tan for the fallen part",
          body: "The fallen part \\(CD\\) is the hypotenuse of \\(\\triangle CBD\\). Find it with \\(\\cos\\theta\\) or \\(\\sin\\theta\\), never with \\(\\tan\\theta\\).",
        },
      ],
    },
  ],
};
