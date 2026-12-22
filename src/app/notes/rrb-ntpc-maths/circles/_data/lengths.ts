import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_CI_LENGTHS_NOTE: SubtopicNote = {
  subtopicName: "Chord and Tangent Lengths",
  title: "Chord and Tangent Lengths",
  oneLineDefinition:
    "Every length in a circle question is found on a right angle: the line from the centre to the middle of a chord, or the radius to the point where a tangent touches.",
  whyItMatters:
    "Five questions in the bank ask for a length: three EASY, one MODERATE and one HARD. Three are a half-chord and a radius on one right triangle, one finds a radius from two tangents and the chord joining their points of contact, and one is a row of circles squeezed between two lines. Once you see the right angle, each is a single Pythagoras step or a single ratio.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbcile-halfchord",
      name: "Half-chord, distance from the centre and radius",
      intuition:
        "Drop a line from the centre straight down onto a chord. It meets the chord at a right angle and cuts it exactly in half. Now the radius, the distance from the centre and half the chord make a right triangle, with the radius as the longest side.",
      definition:
        "- The perpendicular from the centre to a chord **bisects** the chord. So work with half the chord, never the whole.\n" +
        "- In that right triangle: **radius² = distance² + (half-chord)²**.\n" +
        "- The **longest chord** of a circle is its diameter, and it passes through the centre (distance 0).\n" +
        "- Chords at the same distance from the centre are equal, and a chord closer to the centre is longer.\n" +
        "- **Speed move:** know the common Pythagorean triples and their multiples: 3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25 · 20, 21, 29 · 9, 40, 41. When two sides fit a triple, the third side is read off with no square root.\n" +
        "- **When the speed move breaks:** a triple is only a match if the right sides are in the right places. The radius is always the LONGEST side; if a given number is put in the wrong slot, the triple gives a wrong answer.",
      formula: {
        label: "Radius, distance and half-chord",
        latex: "r^2 = d^2 + \\left(\\frac{c}{2}\\right)^2 \\qquad c = 2\\sqrt{r^2 - d^2}",
      },
      authoredExample: {
        prompt: "A chord of length 24 cm is drawn in a circle of radius 13 cm. How far is the chord from the centre?",
        steps: [
          "The perpendicular from the centre halves the chord, so the half-chord is 12 cm.",
          "Radius is the longest side: \\(d^2 = 13^2 - 12^2 = 169 - 144 = 25\\), so \\(d = 5\\) cm.",
          "Quick way: 5, 12, 13 is a triple, and 13 and 12 are already in it, so the distance is 5 cm.",
        ],
        answer: "5 cm",
      },
      selfCheckExample: {
        prompt: "A chord of a circle of radius 25 cm is 7 cm from the centre. Find the length of the chord.",
        steps: [
          "Half-chord \\(= \\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24\\) cm.",
          "Chord \\(= 2 \\times 24 = 48\\) cm.",
        ],
        answer: "48 cm",
      },
      practiceSet: [
        {
          prompt: "A chord 16 cm long is 6 cm away from the centre of a circle. Find the radius.",
          answer: "Half-chord 8, so \\(r = \\sqrt{64 + 36} = 10\\) cm",
        },
        {
          prompt: "A circle has radius 41 cm. How far from the centre is a chord of length 80 cm?",
          answer: "Half-chord 40, so \\(d = \\sqrt{41^2 - 40^2} = 9\\) cm",
        },
        {
          prompt: "A circle has diameter 58 cm. Find the length of a chord that is 20 cm from the centre.",
          answer: "Radius 29, half-chord 21, chord 42 cm",
        },
        {
          prompt: "What is the length of the longest chord of a circle of radius 7.5 cm?",
          answer: "The diameter, 15 cm",
        },
      ],
      pyqExampleId: "0f595bb7-b238-48a3-9ad1-c0f98a335af7",
      traps: [
        {
          title: "Using the whole chord in Pythagoras",
          body:
            "The right triangle holds HALF the chord. Squaring the full chord length gives a radius that is far too big, and that wrong value is usually among the options.",
        },
        {
          title: "Stopping at the radius when the diameter is asked",
          body:
            "Pythagoras gives the radius. If the question asks for the diameter, double it before you mark an answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcile-concentric",
      name: "A chord of the larger circle that touches the smaller",
      intuition:
        "Two circles share one centre. A chord of the big circle just grazes the small one. The radius of the small circle, drawn to that touching point, meets the chord at a right angle, so it is exactly the perpendicular from the centre. That puts the touching point at the middle of the chord.",
      definition:
        "- The chord is a **tangent** to the smaller circle, so the smaller radius is perpendicular to it at the point of contact P.\n" +
        "- A perpendicular from the centre bisects a chord of the larger circle, so **P is the midpoint**: AP = PB.\n" +
        "- The right triangle has the larger radius R as its longest side, the smaller radius r as the distance, and half the chord as the third side.\n" +
        "- Relations such as OP = AP or OP = AB are not true in general: they depend on the two radii.\n" +
        "- **Speed move:** the same triples work here. Put R in the longest slot and r beside it.",
      formula: {
        label: "Chord of the larger circle touching the smaller",
        latex: "\\text{Chord} = 2\\sqrt{R^2 - r^2}",
      },
      authoredExample: {
        prompt:
          "Two circles with the same centre have radii 8 cm and 10 cm. Find the length of the chord of the larger circle that touches the smaller circle.",
        steps: [
          "The smaller radius (8 cm) meets the chord at right angles at its midpoint.",
          "Half-chord \\(= \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6\\) cm (the triple 6, 8, 10).",
          "Chord \\(= 2 \\times 6 = 12\\) cm.",
        ],
        answer: "12 cm",
      },
      selfCheckExample: {
        prompt:
          "In two circles with one centre, a chord of the larger circle is 40 cm long and touches the smaller circle. The larger radius is 29 cm. Find the smaller radius.",
        steps: [
          "Half-chord \\(= 20\\) cm.",
          "\\(r = \\sqrt{29^2 - 20^2} = \\sqrt{841 - 400} = \\sqrt{441} = 21\\) cm.",
        ],
        answer: "21 cm",
      },
      practiceSet: [
        {
          prompt:
            "Two circles with one centre have radii 7 cm and 25 cm. Find the length of the chord of the larger circle that touches the smaller one.",
          answer: "\\(2\\sqrt{625 - 49} = 2 \\times 24 = 48\\) cm",
        },
        {
          prompt:
            "A chord of length 18 cm of the larger of two circles with one centre touches the smaller circle, whose radius is 12 cm. Find the larger radius.",
          answer: "\\(\\sqrt{9^2 + 12^2} = 15\\) cm",
        },
        {
          prompt:
            "Chord AB of the larger of two circles with one centre touches the smaller circle at P. If AB = 14 cm, find AP.",
          answer: "P is the midpoint, so AP = 7 cm",
        },
        {
          prompt:
            "Two circles with one centre have radii 2.5 cm and 6.5 cm. Find the length of the chord of the larger circle that touches the smaller one.",
          answer: "\\(2\\sqrt{42.25 - 6.25} = 2 \\times 6 = 12\\) cm",
        },
      ],
      pyqExampleId: "d53178e1-eb1b-44e3-907a-44fc6152e236",
      traps: [
        {
          title: "Adding or subtracting the radii",
          body:
            "The chord is not R + r or R − r. The two radii sit on a right triangle, so the half-chord is the square root of R² − r², and the chord is twice that.",
        },
        {
          title: "Forgetting that the touching point is the midpoint",
          body:
            "Because the smaller radius is perpendicular to the chord, the point of contact splits the chord into two equal parts. Any other split is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcile-tangent",
      name: "Tangent length, and the radius from two tangents",
      intuition:
        "A tangent touches the circle at one point, and the radius to that point stands at a right angle to it. So the tangent, the radius and the line from the outside point to the centre form a right triangle. When two tangents are drawn from one outside point, the picture is the same on both sides, like a mirror along the line to the centre.",
      definition:
        "- A tangent is **perpendicular to the radius** at the point of contact.\n" +
        "- Tangent length from a point at distance d from the centre: **t² = d² − r²**.\n" +
        "- The two tangents from one outside point are **equal**: AB = AC.\n" +
        "- The line from that point to the centre (OA) cuts the chord BC, which joins the two points of contact, **in half and at a right angle** (at M).\n" +
        "- In the right triangle OBA, BM is the height onto OA. That gives three short rules: **OB × AB = OA × BM**, **AB² = AM × OA**, and **BM² = OM × MA**.\n" +
        "- So, given the tangent length AB and the chord BC: BM = BC ÷ 2, then AM = √(AB² − BM²), then **r = AB × BM ÷ AM**.\n" +
        "- **When the numbers are not a triple:** AM may be a square root (the question then asks for a rounded answer). Round only at the last step.",
      formula: {
        label: "Tangent length and the radius from two tangents",
        latex: "t^2 = d^2 - r^2 \\qquad r = \\frac{AB \\times BM}{AM}",
      },
      authoredExample: {
        prompt:
          "From an outside point A, tangents AB and AC are drawn to a circle with centre O. AB = 40 cm and the chord BC = 48 cm. Find the radius and the distance OA.",
        steps: [
          "OA cuts BC in half at right angles at M, so BM = 24 cm.",
          "\\(AM = \\sqrt{40^2 - 24^2} = \\sqrt{1024} = 32\\) cm.",
          "\\(r = \\frac{AB \\times BM}{AM} = \\frac{40 \\times 24}{32} = 30\\) cm, and \\(OA = \\frac{AB^2}{AM} = \\frac{1600}{32} = 50\\) cm.",
          "Check on triangle OBA: \\(30^2 + 40^2 = 2500 = 50^2\\).",
        ],
        answer: "Radius 30 cm, OA = 50 cm",
      },
      selfCheckExample: {
        prompt: "A point is 17 cm from the centre of a circle of radius 8 cm. Find the length of the tangent from that point.",
        steps: ["\\(t = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\) cm."],
        answer: "15 cm",
      },
      practiceSet: [
        {
          prompt: "Find the length of the tangent to a circle of radius 10 cm from a point 26 cm from its centre.",
          answer: "\\(\\sqrt{676 - 100} = 24\\) cm",
        },
        {
          prompt: "The tangent from a point 13 cm from the centre of a circle is 12 cm long. Find the radius.",
          answer: "\\(\\sqrt{169 - 144} = 5\\) cm",
        },
        {
          prompt:
            "Tangents AB and AC from a point A touch a circle at B and C. AB = 15 cm and BC = 18 cm. Find the radius.",
          answer: "BM = 9, AM = 12, so \\(r = \\frac{15 \\times 9}{12} = 11.25\\) cm",
        },
        {
          prompt: "Tangents PA and PB are drawn to a circle from an outside point P. If PA = 9 cm, what is PB?",
          answer: "9 cm, since the two tangents from one point are equal",
        },
      ],
      pyqExampleId: "0355ddfa-cd76-43a7-8237-ad9f19dd2412",
      traps: [
        {
          title: "Taking AM for the distance to the centre",
          body:
            "M is the middle of the chord BC, not the centre. AM is shorter than OA, and the radius comes from AB × BM ÷ AM, not from Pythagoras on AM.",
        },
        {
          title: "Using the whole chord of contact",
          body:
            "OA halves the chord BC. Work with BM = BC ÷ 2 in every step.",
        },
        {
          title: "Adding instead of subtracting under the root",
          body:
            "The line to the centre is the longest side of the right triangle, so tangent² = distance² − radius². The tangent is always shorter than the distance to the centre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcile-chain",
      name: "A row of touching circles between two lines",
      intuition:
        "Picture two straight lines that meet at a point, opening like a funnel, with circles stacked inside it, each touching both lines and its neighbours. Every circle is a scaled copy of the one before, enlarged from the point where the lines meet. Scaling by the same factor each time makes the radii a geometric progression.",
      definition:
        "- Circles that touch both common tangents and touch each other in a row have radii in a **geometric progression**: each radius is the previous one times the same ratio k.\n" +
        "- With n circles, smallest radius a and largest radius L: \\(L = a k^{n-1}\\).\n" +
        "- In an odd number of circles, the **middle radius is the geometric mean** of the two end radii: √(a × L). You never need k.\n" +
        "- Any circle's radius squared equals the product of its two neighbours' radii.\n" +
        "- **When it breaks:** the rule needs every circle to touch BOTH lines and its neighbours. Circles in a row on one straight line (one common tangent only) do not follow it.",
      formula: {
        label: "Touching circles between two lines",
        latex: "r_{\\text{middle}} = \\sqrt{a \\times L} \\qquad L = a k^{n-1}",
      },
      authoredExample: {
        prompt:
          "Five circles sit in a row, each touching the next, and all touch the same two straight lines. The smallest radius is 2 cm and the largest is 32 cm. Find all five radii.",
        steps: [
          "The radii are \\(2, 2k, 2k^2, 2k^3, 2k^4\\), with \\(2k^4 = 32\\), so \\(k^4 = 16\\) and \\(k = 2\\).",
          "The radii are 2, 4, 8, 16 and 32 cm.",
          "Quick check on the middle one: \\(\\sqrt{2 \\times 32} = \\sqrt{64} = 8\\) cm.",
        ],
        answer: "2, 4, 8, 16 and 32 cm",
      },
      selfCheckExample: {
        prompt:
          "Three circles touch each other in a row and all touch the same two lines. The smallest radius is 9 cm and the largest 16 cm. Find the radius of the middle circle.",
        steps: ["Middle radius \\(= \\sqrt{9 \\times 16} = \\sqrt{144} = 12\\) cm."],
        answer: "12 cm",
      },
      practiceSet: [
        {
          prompt:
            "Three circles in a row touch each other and the same two lines. The end radii are 3 cm and 27 cm. Find the middle radius.",
          answer: "\\(\\sqrt{81} = 9\\) cm",
        },
        {
          prompt:
            "Four circles in a row touch each other and the same two lines. The smallest radius is 2 cm and the largest 54 cm. Find the radius of the second circle.",
          answer: "\\(k^3 = 27\\), so \\(k = 3\\) and the second radius is 6 cm",
        },
        {
          prompt:
            "Five circles in a row touch each other and the same two lines. The smallest radius is 5 cm and the middle one is 10 cm. Find the largest radius.",
          answer: "\\(10^2 = 5 \\times L\\), so L = 20 cm",
        },
        {
          prompt:
            "Three circles in a row touch each other and the same two lines. The end radii are 1 cm and 4 cm. Find the middle radius.",
          answer: "\\(\\sqrt{4} = 2\\) cm",
        },
      ],
      pyqExampleId: "7c86ea75-86b2-4269-9b7d-0609e8753d0e",
      traps: [
        {
          title: "Taking the ordinary average of the end radii",
          body:
            "The radii grow by a ratio, not by a fixed step. For end radii 2 and 32, half their sum is 17, but the middle radius is the square root of 2 × 32, which is 8.",
        },
        {
          title: "Using the rule for circles on one line",
          body:
            "The geometric progression holds only when every circle touches both lines. Equal-sized circles in a row on a single line are a different problem.",
        },
      ],
    },
  ],
};
