import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HD_SINGLE_NOTE: SubtopicNote = {
  subtopicName: "One Line of Sight",
  title: "One Line of Sight",
  oneLineDefinition:
    "One angle and one length fix a single right triangle, so one trigonometric ratio of 30°, 45° or 60° gives the missing height, distance or slant length.",
  whyItMatters:
    "Six questions in the bank, all of them EASY. Three link a height and a ground distance through one angle of elevation (one of them gives the ratio and asks for the angle), one reads an angle of depression from the top of a building, and two put a ladder against a wall. Each is one line of working once the triangle is drawn, and the next page is two of these triangles side by side.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruhdsi-tan",
      name: "Tan links the height and the ground distance",
      intuition:
        "Stand on level ground and look up at the top of a tower. The tower, the ground and your line of sight make a right triangle with the right angle at the foot of the tower. The height is the side opposite your angle and the ground distance is the side next to it, so tan of the angle is height divided by distance. A steep angle means a tall object close by; a shallow angle means a short object or a long way off.",
      definition:
        "- **Angle of elevation:** the angle between the horizontal ground and your line of sight when you look up.\n" +
        "- **Full method:** draw the right triangle, mark the angle at your eye, then \\(\\tan\\theta = \\frac{\\text{height}}{\\text{ground distance}}\\). Multiply or divide to get the missing side.\n" +
        "- **Shadows work the same way:** the sun's elevation is the angle at the tip of the shadow, so \\(\\tan\\theta = \\frac{\\text{height}}{\\text{shadow}}\\).\n" +
        "- **Learn three values:** \\(\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3}\\).\n" +
        "- **Fast route:** at \\(45^\\circ\\) the height equals the distance. At \\(60^\\circ\\) the height is the distance times \\(\\sqrt{3}\\); at \\(30^\\circ\\) it is the distance divided by \\(\\sqrt{3}\\). So the bigger of the two sides always sits opposite the bigger angle.\n" +
        "- **Angle from a ratio:** height : distance of \\(\\sqrt{3} : 1\\) means \\(60^\\circ\\), \\(1 : 1\\) means \\(45^\\circ\\), and \\(1 : \\sqrt{3}\\) means \\(30^\\circ\\).\n" +
        "- **Where the shortcut stops:** these values hold only for 30°, 45° and 60°. Any other angle needs the value the question gives.",
      formula: {
        label: "One angle of elevation",
        latex:
          "\\tan\\theta = \\frac{h}{d} \\qquad h = d\\tan\\theta \\qquad d = \\frac{h}{\\tan\\theta} \\qquad \\tan 30^\\circ = \\frac{1}{\\sqrt{3}},\\ \\tan 45^\\circ = 1,\\ \\tan 60^\\circ = \\sqrt{3}",
        symbols: [
          { symbol: "\\(h\\)", meaning: "the height of the object" },
          { symbol: "\\(d\\)", meaning: "the ground distance from the observer to its foot" },
          { symbol: "\\(\\theta\\)", meaning: "the angle of elevation" },
        ],
      },
      authoredExample: {
        prompt:
          "A pole casts a shadow \\(9\\sqrt{3}\\) m long when the sun's angle of elevation is \\(30^\\circ\\). How tall is the pole?",
        steps: [
          "The shadow is the ground side and the pole is the side opposite the \\(30^\\circ\\) angle.",
          "\\(h = 9\\sqrt{3} \\times \\tan 30^\\circ = 9\\sqrt{3} \\times \\frac{1}{\\sqrt{3}} = 9\\) m.",
          "Check: a \\(30^\\circ\\) sun is low, so the pole should be shorter than its shadow, and 9 is less than \\(9\\sqrt{3} \\approx 15.6\\).",
        ],
        answer: "9 m",
      },
      selfCheckExample: {
        prompt:
          "From a point on level ground 35 m from the foot of a chimney, the angle of elevation of its top is \\(60^\\circ\\). Find the height of the chimney.",
        steps: [
          "\\(h = 35 \\tan 60^\\circ = 35\\sqrt{3}\\) m.",
          "With \\(\\sqrt{3} \\approx 1.732\\), that is about 60.6 m, taller than the 35 m distance, as a \\(60^\\circ\\) angle should give.",
        ],
        answer: "\\(35\\sqrt{3}\\) m (about 60.6 m)",
      },
      practiceSet: [
        {
          prompt:
            "The top of a tree 22 m tall is seen from a point on level ground at an angle of elevation of \\(45^\\circ\\). How far is the point from the foot of the tree?",
          answer: "22 m",
        },
        {
          prompt: "The height of a mast and the length of its shadow are in the ratio \\(1 : \\sqrt{3}\\). What is the angle of elevation of the sun?",
          answer: "\\(30^\\circ\\)",
        },
        {
          prompt:
            "The angle of elevation of the top of a tower 27 m tall from a point P on level ground is \\(60^\\circ\\). How far is P from the foot of the tower?",
          answer: "\\(9\\sqrt{3}\\) m",
        },
        {
          prompt: "A pole 12 m tall casts a shadow 12 m long. What is the angle of elevation of the sun?",
          answer: "\\(45^\\circ\\)",
        },
        {
          prompt:
            "From a point 60 m from the foot of a temple, the angle of elevation of the top of its spire is \\(30^\\circ\\). How high above the ground is the top of the spire?",
          answer: "\\(20\\sqrt{3}\\) m",
        },
      ],
      pyqExampleId: "bcfb07a2-0408-4b42-96ec-e435f306207a",
      traps: [
        {
          title: "Using tan 60° where tan 30° belongs",
          body:
            "\\(\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}\\) and \\(\\tan 60^\\circ = \\sqrt{3}\\). A tower 24 m tall seen at \\(60^\\circ\\) is \\(\\frac{24}{\\sqrt{3}} = 8\\sqrt{3}\\) m away, not \\(24\\sqrt{3}\\) m. A steep angle means you are close, so the distance must come out smaller than the height.",
        },
        {
          title: "Reading the ratio the wrong way round",
          body:
            "Height : shadow \\(= \\sqrt{3} : 1\\) gives \\(\\tan\\theta = \\sqrt{3}\\), so \\(60^\\circ\\). Shadow : height \\(= \\sqrt{3} : 1\\) gives \\(\\tan\\theta = \\frac{1}{\\sqrt{3}}\\), so \\(30^\\circ\\). Check which length is named first before you divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruhdsi-depress",
      name: "An angle of depression from a roof or cliff",
      intuition:
        "When you stand on a roof and look down at a car, the angle of depression is how far your eye drops below the horizontal. The horizontal line at your eye and the flat ground are parallel, so the same angle appears at the car, looking up at you. That turns every depression question into an ordinary elevation question.",
      definition:
        "- **Angle of depression:** the angle between the horizontal line at the observer's eye and the line of sight down to the object.\n" +
        "- **The key fact:** the angle of depression from the top equals the angle of elevation from the object on the ground (alternate angles between the two horizontals).\n" +
        "- **Full method:** put that angle at the object's corner of the triangle, then use \\(\\tan\\theta = \\frac{\\text{height of the observer}}{\\text{ground distance}}\\) exactly as on level ground.\n" +
        "- **Fast route:** ground distance \\(= h \\times \\sqrt{3}\\) at \\(30^\\circ\\), \\(= h\\) at \\(45^\\circ\\), \\(= \\frac{h}{\\sqrt{3}}\\) at \\(60^\\circ\\). A shallow look down means the object is far away.\n" +
        "- **Surd heights:** a height like \\(40\\sqrt{3}\\) is chosen so the \\(\\sqrt{3}\\) cancels. Multiply or divide before you reach for a decimal.",
      formula: {
        label: "Depression from a height",
        latex: "d = \\frac{h}{\\tan\\theta} \\qquad \\text{depression from the top} = \\text{elevation from the ground}",
        symbols: [
          { symbol: "\\(h\\)", meaning: "the height of the observer above the ground" },
          { symbol: "\\(d\\)", meaning: "the ground distance to the object" },
          { symbol: "\\(\\theta\\)", meaning: "the angle of depression" },
        ],
      },
      authoredExample: {
        prompt:
          "From the top of a cliff 45 m high, the angle of depression of a boat is \\(60^\\circ\\). How far is the boat from the foot of the cliff?",
        steps: [
          "The angle of elevation of the cliff top from the boat is also \\(60^\\circ\\).",
          "\\(\\tan 60^\\circ = \\frac{45}{d}\\), so \\(d = \\frac{45}{\\sqrt{3}} = 15\\sqrt{3}\\) m.",
          "Check: \\(15\\sqrt{3} \\times \\sqrt{3} = 45\\). The boat is closer than the cliff is tall, as a steep \\(60^\\circ\\) look down should give.",
        ],
        answer: "\\(15\\sqrt{3}\\) m (about 26 m)",
      },
      selfCheckExample: {
        prompt:
          "A car stands \\(24\\sqrt{3}\\) m from the foot of a tower on level ground. From the top of the tower, the angle of depression of the car is \\(30^\\circ\\). Find the height of the tower.",
        steps: [
          "The elevation of the tower top from the car is \\(30^\\circ\\).",
          "\\(h = 24\\sqrt{3} \\times \\tan 30^\\circ = 24\\sqrt{3} \\times \\frac{1}{\\sqrt{3}} = 24\\) m.",
        ],
        answer: "24 m",
      },
      practiceSet: [
        {
          prompt:
            "From a balcony 16 m above level ground, the angle of depression of a gate is \\(30^\\circ\\). How far is the gate from the foot of the building?",
          answer: "\\(16\\sqrt{3}\\) m",
        },
        {
          prompt:
            "From the top of a lighthouse \\(50\\sqrt{3}\\) m high, the angle of depression of a buoy is \\(60^\\circ\\). How far is the buoy from the foot of the lighthouse?",
          answer: "50 m",
        },
        {
          prompt:
            "A man on a roof 30 m above the ground sees a dog on the ground at an angle of depression of \\(45^\\circ\\). How far is the dog from the foot of the building?",
          answer: "30 m",
        },
        {
          prompt:
            "A well is 90 m from the foot of a hill on level ground. From the hilltop, the angle of depression of the well is \\(30^\\circ\\). How high is the hill?",
          answer: "\\(30\\sqrt{3}\\) m",
        },
      ],
      pyqExampleId: "ab91e85d-1732-423f-8d69-6c70caf723e8",
      traps: [
        {
          title: "Taking the angle from the wall instead of the horizontal",
          body:
            "The angle of depression is measured down from a level line at the eye, not out from the side of the building. If the line of sight makes \\(60^\\circ\\) with the wall, the angle of depression is \\(30^\\circ\\).",
        },
        {
          title: "Placing the angle at the top corner of the triangle",
          body:
            "Inside the right triangle, the angle at the top of the building is \\(90^\\circ\\) minus the depression. The depression itself reappears at the object on the ground. Putting it at the top swaps tan for cot: a \\(30^\\circ\\) depression from 20 m gives \\(20\\sqrt{3}\\) m, not \\(\\frac{20}{\\sqrt{3}}\\) m.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruhdsi-slant",
      name: "A ladder or wire as the slant side",
      intuition:
        "A ladder against a wall, a taut kite string or a wire from a pole top to the ground is the long side of the right triangle. When that length is known, the height comes from sin and the distance along the ground from cos, both of the angle the slant makes with the ground.",
      definition:
        "- **Full method:** the slant length is the hypotenuse. With \\(\\theta\\) the angle with the ground, height \\(= L\\sin\\theta\\) and foot distance \\(= L\\cos\\theta\\).\n" +
        "- **Learn these values:** \\(\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}\\), \\(\\sin 45^\\circ = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}}\\), \\(\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}\\).\n" +
        "- **Fast route (side ratios):** in a 30-60-90 triangle the sides are \\(1 : \\sqrt{3} : 2\\), the shortest side opposite \\(30^\\circ\\). In a 45-45-90 triangle they are \\(1 : 1 : \\sqrt{2}\\). So a ladder at \\(60^\\circ\\) to the ground has its foot at half its length from the wall.\n" +
        "- **Angle with the wall:** it is \\(90^\\circ\\) minus the angle with the ground. Convert first.\n" +
        "- **Check:** height\\(^2\\) \\(+\\) foot distance\\(^2\\) must equal length\\(^2\\).",
      formula: {
        label: "Slant length, height and foot distance",
        latex: "h = L\\sin\\theta \\qquad d = L\\cos\\theta \\qquad h^2 + d^2 = L^2",
        symbols: [
          { symbol: "\\(L\\)", meaning: "the length of the ladder, rope or wire" },
          { symbol: "\\(\\theta\\)", meaning: "the angle it makes with the ground" },
          { symbol: "\\(h\\)", meaning: "the height it reaches" },
          { symbol: "\\(d\\)", meaning: "the distance of its foot from the wall or pole" },
        ],
      },
      authoredExample: {
        prompt:
          "A kite is flying on a straight, taut string 120 m long that makes an angle of \\(30^\\circ\\) with the level ground. How high is the kite?",
        steps: [
          "The string is the slant side, so use sin: \\(h = 120 \\sin 30^\\circ\\).",
          "\\(h = 120 \\times \\frac{1}{2} = 60\\) m.",
          "Check by side ratios: the side opposite \\(30^\\circ\\) is half the long side.",
        ],
        answer: "60 m",
      },
      selfCheckExample: {
        prompt:
          "A ladder reaches \\(6\\sqrt{3}\\) m up a vertical wall and makes an angle of \\(60^\\circ\\) with the ground. How long is the ladder?",
        steps: [
          "\\(6\\sqrt{3} = L\\sin 60^\\circ = L \\times \\frac{\\sqrt{3}}{2}\\), so \\(L = 12\\) m.",
          "Check: the foot is \\(12\\cos 60^\\circ = 6\\) m out, and \\(36 + 108 = 144 = 12^2\\).",
        ],
        answer: "12 m",
      },
      practiceSet: [
        {
          prompt: "A ladder 14 m long leans against a wall and makes an angle of \\(60^\\circ\\) with the ground. How far is its foot from the wall?",
          answer: "7 m",
        },
        {
          prompt:
            "A wire runs from the top of a 9 m pole to the ground and makes an angle of \\(30^\\circ\\) with the ground. How long is the wire?",
          answer: "18 m",
        },
        {
          prompt: "A ladder 10 m long makes an angle of \\(45^\\circ\\) with the ground. How high up the wall does it reach?",
          answer: "\\(5\\sqrt{2}\\) m",
        },
        {
          prompt:
            "A ladder makes an angle of \\(30^\\circ\\) with a vertical wall, and its foot is 4 m from the wall. How long is the ladder?",
          answer: "8 m",
        },
      ],
      pyqExampleId: "7870eeb1-3030-4721-a9e6-119bd886b649",
      traps: [
        {
          title: "Using tan when the ladder's length is given",
          body:
            "The ladder is the hypotenuse, and tan never uses the hypotenuse. A 20 m ladder at \\(60^\\circ\\) reaches \\(20\\sin 60^\\circ = 10\\sqrt{3}\\) m up the wall, not \\(20\\sqrt{3}\\) m.",
        },
        {
          title: "Mixing up the wall angle and the ground angle",
          body:
            "A ladder at \\(30^\\circ\\) to the wall is at \\(60^\\circ\\) to the ground. Change to the ground angle first, or the height and the foot distance come out swapped.",
        },
      ],
    },
  ],
};
