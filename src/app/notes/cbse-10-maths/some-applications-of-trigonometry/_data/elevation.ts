import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AT_ELEVATION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Elevation Problems",
  title: "Angles of Elevation: Heights and Distances",
  oneLineDefinition:
    "The angle of elevation is the angle between the horizontal and the line of sight to an object above the eye; with one side of the right triangle known, one ratio gives the rest.",
  whyItMatters:
    "153 questions, one hundred and thirty-six of them from the board papers. Every year from 2022 to 2026 the board asked for a height or length from one angle and for a figure with two heights; case studies on radio towers, the Statue of Unity, a lighthouse and a water tank added a diagram to draw.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmat-one-triangle",
      name: "One right triangle: heights, shadows, ropes and ladders",
      intuition:
        "Draw the right triangle first: the vertical side is the height, the horizontal side is the ground, and the slanting side is the line of sight, rope or ladder. Then choose the one ratio that links the side you know to the side you want.",
      definition:
        "- **Height and ground distance:** use \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{distance}}\\).\n" +
        "- **Height and a slanting length** (rope, wire, kite string, ladder, stairs): use \\(\\sin\\theta = \\dfrac{\\text{height}}{\\text{length}}\\).\n" +
        "- **Ground distance and a slanting length:** use \\(\\cos\\theta\\).\n" +
        "- **Shadows:** the Sun's altitude \\(\\theta\\) has \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{shadow}}\\). A longer shadow means a lower Sun.\n" +
        "- **An observer's eye height:** the triangle starts at the eyes, so add the eye height to get the height above the ground.\n" +
        "- Keep \\(\\sqrt{3}\\) exact until the last line, then use the value the question gives.",
      formula: {
        label: "Height from distance",
        latex: "h = d\\tan\\theta, \\qquad h = l\\sin\\theta",
      },
      authoredExample: {
        prompt: "From a point 40 m from the foot of a tower, the angle of elevation of its top from a boy's eyes is \\(30^\\circ\\). His eyes are 1.5 m above the ground. Find the height of the tower. (Use \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "Above the eyes: \\(40\\tan 30^\\circ = \\dfrac{40}{\\sqrt{3}} = \\dfrac{40\\sqrt{3}}{3} \\approx 23.07\\) m.",
          "Add the eye height: \\(23.07 + 1.5 = 24.57\\) m.",
        ],
        answer: "About 24.57 m",
      },
      selfCheckExample: {
        prompt: "A pole 9 m high casts a shadow \\(3\\sqrt{3}\\) m long. Find the Sun's altitude.",
        steps: [
          "\\(\\tan\\theta = \\dfrac{9}{3\\sqrt{3}} = \\sqrt{3}\\).",
        ],
        answer: "60°",
      },
      practiceSet: [
        { prompt: "A kite string 120 m long makes \\(60^\\circ\\) with the ground. How high is the kite?", answer: "120 sin 60° = 60√3 m" },
        { prompt: "A 10 m ladder reaches 5 m up a wall. What angle does it make with the ground?", answer: "sin θ = 1/2: 30°" },
        { prompt: "A tower's shadow is \\(\\dfrac{1}{\\sqrt{3}}\\) times its height. Find the Sun's altitude.", answer: "tan θ = √3: 60°" },
      ],
      pyqExampleId: "8e121514-ac02-410a-9401-bdf92158cee1",
      traps: [
        {
          title: "Forgetting the eye height",
          body: "An observer 1.8 m tall, 38.2 m from a chimney, sees its top at 45°: the chimney is 38.2 + 1.8 = 40 m. The option 38.2 m is the height above the eyes only (board 2025 MCQ).",
        },
        {
          title: "Shadow and height swapped",
          body: "A shadow √3 times the height gives tan θ = 1/√3, so the Sun's altitude is 30°, not 60° (board 2024 and 2026 MCQs).",
        },
        {
          title: "Assuming a standard angle",
          body: "A ladder 6 m from a wall reaching 8 m up is 10 m long, but its angle has tan θ = 4/3, which is not 60° (board 2025 assertion-reason).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmat-two-positions",
      name: "Two angles from two points on one line",
      intuition:
        "The observer (or the plane, or the shadow's tip) moves along one line, so the same height appears in two right triangles. Write one equation for each triangle and solve the pair.",
      definition:
        "- Let the height be \\(h\\) and the nearer distance \\(x\\). If the second point is \\(d\\) further away, the far distance is \\(x + d\\).\n" +
        "- \\(\\tan(\\text{larger angle}) = \\dfrac{h}{x}\\) and \\(\\tan(\\text{smaller angle}) = \\dfrac{h}{x + d}\\).\n" +
        "- For \\(60^\\circ\\) and \\(30^\\circ\\): the far distance is 3 times the near one, so \\(x = \\dfrac{d}{2}\\) and \\(h = \\dfrac{\\sqrt{3}}{2}d\\).\n" +
        "- A plane at a fixed height: the height is known, and the distance flown is the difference of the two ground distances. Speed = distance ÷ time.\n" +
        "- If the observer's eyes are above the ground, subtract the eye height from the object's height first.",
      formula: {
        label: "30° and 60° from points d apart",
        latex: "h = \\frac{\\sqrt{3}}{2}\\,d, \\qquad x = \\frac{d}{2}",
      },
      authoredExample: {
        prompt: "The angle of elevation of the top of a tower is \\(45^\\circ\\) from a point, and \\(60^\\circ\\) from a point 20 m nearer the tower. Find its height.",
        steps: [
          "Near point: \\(h = x\\sqrt{3}\\). Far point: \\(h = x + 20\\) (since \\(\\tan 45^\\circ = 1\\)).",
          "\\(x\\sqrt{3} = x + 20\\), so \\(x = \\dfrac{20}{\\sqrt{3} - 1} = 10(\\sqrt{3} + 1)\\).",
          "\\(h = 10\\sqrt{3}(\\sqrt{3} + 1) = 30 + 10\\sqrt{3} \\approx 47.3\\) m.",
        ],
        answer: "(30 + 10√3) m, about 47.3 m",
      },
      selfCheckExample: {
        prompt: "The angles of elevation of the top of a tower from two points 50 m apart, on one side of it in a line with its foot, are \\(30^\\circ\\) and \\(60^\\circ\\). Find its height.",
        steps: [
          "\\(h = \\dfrac{\\sqrt{3}}{2} \\times 50\\).",
        ],
        answer: "25√3 m",
      },
      practiceSet: [
        { prompt: "A plane flies at \\(1500\\sqrt{3}\\) m. Its angle of elevation changes from \\(60^\\circ\\) to \\(30^\\circ\\) in 15 s. Find its speed.", answer: "Distance 1500√3(√3 − 1/√3) = 3000 m: 200 m/s = 720 km/h" },
        { prompt: "A boy whose eyes are 1.5 m high walks towards a 31.5 m building; the elevation of its top rises from \\(30^\\circ\\) to \\(60^\\circ\\). How far did he walk?", answer: "30 m above the eyes: 30√3 − 10√3 = 20√3 m" },
        { prompt: "From the near point (\\(60^\\circ\\)) the tower is 12 m away. How far is the \\(30^\\circ\\) point?", answer: "3 × 12 = 36 m" },
      ],
      pyqExampleId: "2864a99a-8bb3-495c-b60c-fdf254f0ad73",
      traps: [
        {
          title: "Using the distance walked as the full distance",
          body: "Moving 30 m back from the river bank makes the far distance (width + 30), not 30: the river is 15 m wide and the tower 15√3 m high (board 2024).",
        },
        {
          title: "Leaving the speed half-done",
          body: "For a plane at 3500√3 m, the elevation changing from 60° to 30° means 7000 m flown in 30 s. Give the speed, not the distance, and in the units asked (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmat-two-heights",
      name: "Two heights in one figure",
      intuition:
        "A tower on a building, a statue on a pedestal, two poles, or an observer on a roof: draw a horizontal line through the lower top. It cuts the figure into right triangles that share a horizontal side.",
      definition:
        "- **Object on top of another** (tower on a building, flagstaff, statue): the angle to the bottom of the upper object gives the ground distance; the angle to its top gives the total height; subtract.\n" +
        "- **Observer above the ground** (roof, deck, window): draw the horizontal through the eyes; the part of the height above that line is the total height minus the observer's height.\n" +
        "- **Two poles joined by a wire:** the wire's triangle has height = difference of the pole heights.\n" +
        "- **Two towers seen from each other's foot:** they share the same ground distance.\n" +
        "- In a case study, label the figure with the letters the question uses before calculating.",
      formula: {
        label: "Object on a building",
        latex: "d = \\frac{b}{\\tan\\alpha}, \\qquad b + h = d\\tan\\beta",
      },
      authoredExample: {
        prompt: "A flagstaff stands on a 25 m building. From a point on the ground, the angles of elevation of the top of the building and of the flagstaff are \\(45^\\circ\\) and \\(60^\\circ\\). Find the flagstaff's length.",
        steps: [
          "To the building's top: \\(\\tan 45^\\circ = \\dfrac{25}{d}\\), so \\(d = 25\\) m.",
          "To the flagstaff's top: \\(25 + h = 25\\tan 60^\\circ = 25\\sqrt{3}\\).",
          "\\(h = 25(\\sqrt{3} - 1) \\approx 18.3\\) m.",
        ],
        answer: "25(√3 − 1) m, about 18.3 m",
      },
      selfCheckExample: {
        prompt: "The tops of poles 15 m and 25 m high are joined by a wire at \\(45^\\circ\\) to the horizontal. Find the wire's length and the distance between the poles.",
        steps: [
          "Height of the wire's triangle: \\(25 - 15 = 10\\) m.",
        ],
        answer: "10√2 m long; poles 10 m apart",
      },
      practiceSet: [
        { prompt: "A 2 m statue stands on a pedestal. From a point, the elevation of the statue's top is \\(60^\\circ\\) and of the pedestal's top is \\(45^\\circ\\). Find the pedestal's height.", answer: "h√3 = h + 2: h = √3 + 1 ≈ 2.73 m" },
        { prompt: "From the foot of a 40 m tower, the elevation of a building's top is \\(30^\\circ\\); from the building's foot, the tower's top is at \\(60^\\circ\\). Find the building's height.", answer: "Distance 40/√3: height 40/3 ≈ 13.3 m" },
        { prompt: "From the top of a 30 m tower, the elevation of the top of a taller tower \\(30\\sqrt{3}\\) m away is \\(30^\\circ\\). Find the taller tower's height.", answer: "30 + 30√3 × (1/√3) = 60 m" },
      ],
      pyqExampleId: "059a5c48-d227-47b8-950f-0dc78b3134ce",
      traps: [
        {
          title: "Giving the total height as the answer",
          body: "With a 30 m building and angles of 30° and 60°, the total height is 90 m, but the transmission tower on top is 90 − 30 = 60 m (board 2023).",
        },
        {
          title: "Measuring from the ground, not the observer",
          body: "From a platform 40 m high, the Statue of Unity's 240 m top is only 200 m above the line of sight: tan 30° = 200/distance (board 2025 case study). A boy on a 20 m roof sees a kite above his own level, not above the ground (board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmat-up-and-down",
      name: "Elevation and depression from above the ground",
      intuition:
        "From a roof or a window, looking down at the foot of a tower and up at its top makes two triangles on one horizontal line. The building's height fixes the distance; the distance then fixes the rest of the tower.",
      definition:
        "- From a height \\(b\\): depression \\(\\alpha\\) of the foot gives the distance \\(d = \\dfrac{b}{\\tan\\alpha}\\).\n" +
        "- Elevation \\(\\beta\\) of the top gives the part above the eye: \\(d\\tan\\beta\\).\n" +
        "- Total height \\(= b + d\\tan\\beta\\).\n" +
        "- **Reflection in water:** the image is as far below the surface as the object is above it. From a point \\(h\\) above the water, the top is \\((H - h)\\) above the eye and the image is \\((H + h)\\) below it.",
      formula: {
        label: "Tower seen from a roof",
        latex: "H = b + \\frac{b}{\\tan\\alpha}\\tan\\beta",
      },
      authoredExample: {
        prompt: "From the top of a 10 m building, the angle of elevation of the top of a tower is \\(45^\\circ\\) and the angle of depression of its foot is \\(30^\\circ\\). Find the tower's height.",
        steps: [
          "Distance: \\(\\tan 30^\\circ = \\dfrac{10}{d}\\), so \\(d = 10\\sqrt{3}\\) m.",
          "Above the roof: \\(d\\tan 45^\\circ = 10\\sqrt{3}\\) m.",
          "Height \\(= 10 + 10\\sqrt{3} \\approx 27.3\\) m.",
        ],
        answer: "10(1 + √3) m, about 27.3 m",
      },
      selfCheckExample: {
        prompt: "From a window 12 m above the street, the elevation of the top of the house opposite is \\(60^\\circ\\) and the depression of its foot is \\(45^\\circ\\). Find the house's height.",
        steps: [
          "Distance 12 m; above the window \\(12\\sqrt{3}\\) m.",
        ],
        answer: "12(1 + √3) m, about 32.8 m",
      },
      practiceSet: [
        { prompt: "From a point 10 m above a lake, the elevation of a cloud is \\(30^\\circ\\) and the depression of its reflection is \\(60^\\circ\\). Find the cloud's height above the lake.", answer: "H + 10 = 3(H − 10): H = 20 m" },
        { prompt: "From the top of a 20 m building, the depression of a tower's foot is \\(45^\\circ\\) and the elevation of its top is \\(30^\\circ\\). Find the tower's height.", answer: "20 + 20/√3 ≈ 31.5 m" },
        { prompt: "In the first example, how far is the building from the tower?", answer: "10√3 ≈ 17.3 m" },
      ],
      pyqExampleId: "2290928d-236c-4608-9baa-0958eb0d2aa3",
      traps: [
        {
          title: "Using the tower for the depression triangle",
          body: "The depression of the foot uses the building's height: from a 7 m roof at 30°, the distance is 7√3 m, and the tower is 7 + 21 = 28 m (board 2023).",
        },
        {
          title: "Measuring the reflection from the eye",
          body: "In the Gadisar Lake case study the reflection is 10 m below the water, so from a point h above the water it is (10 + h) below the eye, while the top is (10 − h) above it (board 2022).",
        },
      ],
    },
  ],
};
