import { coords, dot, line, note, ring, seg, shape, slid, type Item } from "../coordinateFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A plan from x0 to x1 and y0 to y1. */
const on = (alt: string, x: P, y: P, ...items: (Item | Item[])[]) => coords(alt, { x, y }, ...items);
const h = Math.SQRT1_2;

/** NDA Circles. From /notes/nda-maths/circles and the past questions. */
export const NDA_CIRCLES = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Circles", slug: "nda-circles" },
  [
    {
      title: "Centre, radius and diameter",
      goal: "Read the centre and radius, use a diameter, and find a circle through points.",
      recall: [
        ask("Simplest", "Centre and radius of $x^2 + y^2 = 25$?", "(0, 0) and 5.", undefined, on("A circle about the origin", [-7, 7], [-6, 6], ring(0, 0, 5), dot(0, 0, "O"))),
        ask("Complete it", "Write $x^2 - 6x$ as a square minus a number.", r`$(x-3)^2 - 9$.`, undefined, on("A circle with centre on x = 3", [-1, 8], [-4, 4], ring(3, 0, 3), [line(1, 0, -3, { dashed: true }), dot(3, 0, "3")])),
      ],
      basic: [
        ask("Try first", "Find the centre and radius of $(x-2)^2 + (y+1)^2 = 9$.", "(2, −1) and 3.", undefined, after(on("Circle with centre (2, -1) and radius 3", [-3, 7], [-5, 3], ring(2, -1, 3), [dot(2, -1, "(2, −1)"), seg([2, -1], [5, -1], { says: "3" })]))),
        idea("The general equation", r`x^2+y^2+2gx+2fy+c=0`, [r`Centre $(-g, -f)$, radius $\sqrt{g^2+f^2-c}$.`, "First make the numbers on x² and y² equal to 1.", "Radius² = 0: a single point. Less than 0: no circle."], on("A circle with centre (-g, -f)", [-6, 3], [-5, 3], ring(-2, -1, 3), [dot(-2, -1, "(−g, −f)"), seg([-2, -1], [1, -1], { says: "r" })])),
        q("5ae82900-39cb-4d6b-a17c-e87c33d7d167", on("Circle with centre (-1, -3) and radius 3", [-6, 4], [-7, 2], ring(-1, -3, 3), dot(-1, -3, "C")), { trap: "The radius is √(1 + 9 − 1) = 3. Halve 2x and 6y first." }),
        q("94c2e57d-8b72-4598-a282-f98f2245255c", after(on("Circle of radius 3.5", [-3, 8], [-6, 3], ring(2.5, -1.5, 3.5), [dot(2.5, -1.5), seg([2.5, -1.5], [6, -1.5], { says: "3.5" })])), { trap: "Divide by 4 first. 7 is the diameter, not the radius." }),
        q("98c2032c-d378-4a98-b32a-039e6417272a", after(on("Circle cutting the y-axis at 3 and 4", [-6, 3], [1, 6], ring(-2, 3.5, Math.sqrt(4.25)), [dot(0, 3, "3"), dot(0, 4, "4")])), { trap: "3 and 4 are where it cuts. The intercept is the length between: 1.", faster: "Put x = 0: y² − 7y + 12 = 0, roots 3 and 4." }),
      ],
      build: [
        idea("Ends of a diameter", r`(x-x_1)(x-x_2) + (y-y_1)(y-y_2) = 0`, ["The centre is the mid-point of the two ends.", "Every diameter passes through the centre.", "Two diameters meet at the centre."], on("A circle on a diameter AB with a right angle on it", [-4, 8], [-4, 5], ring(2, 0, Math.sqrt(8)), [seg([0, -2], [4, 2]), dot(0, -2, "A"), dot(4, 2, "B")], seg([0, -2], [0, 2], { dashed: true }), seg([0, 2], [4, 2], { dashed: true }))),
        q("ace3e89c-0727-401b-8a3d-1ed031f87f41", after(on("Ends of x roots and y roots", [-1, 8], [-1, 6], ring(3.5, 2.5, Math.hypot(2.5, 1.5)), [dot(1, 1, "(2a, 2c)"), dot(6, 4, "(2b, 2d)")], dot(3.5, 2.5, "centre"))), { faster: "Centre: the average of the two x roots, and of the two y roots." }),
        q("c6e47f3d-3a2b-4350-aee6-c08d9866508d", on("A diameter with its end points", [-2, 6], [-2, 5], ring(2, 1.5, 2.5), [seg([0, 0], [4, 3]), dot(0, 0, "(x₁, y₁)"), dot(4, 3, "(x₂, y₂)")]), { faster: "Put (x₁, y₁): the right option must give 0 = 0 for any numbers." }),
        q("e91b7c86-dfc7-43f9-bc92-4a6f87d2269f", after(on("Circle with two diameters on the corners of a square", [-1, 6], [0, 6], ring(2, 3, Math.SQRT2), [seg([1, 2], [3, 4]), dot(1, 2, "(1, 2)"), dot(3, 4, "(3, 4)")], [seg([1, 4], [3, 2]), dot(1, 4, "(1, 4)"), dot(3, 2, "(3, 2)")])), { trap: "A circle has many diameters, so I and II can both be true." }),
        q("22f71140-e4af-42c6-98b7-6d8a386203c2", on("Two diameters crossing at the centre", [-7, 7], [-6, 6], ring(0, 0, 5), line(1, 1, 0), line(1, -1, 0)), { trap: "10 cm is the diameter. Radius 5, so 25 on the right.", faster: "x + y = 0 and x − y = 0 meet at the origin." }),
      ],
      exam: [
        idea("Through three points", undefined, ["Put each point into x² + y² + 2gx + 2fy + c = 0.", "Right angle in the triangle: the long side is a diameter.", "Through the origin with cuts a, b: centre (a/2, b/2)."], on("Circle through the origin with intercepts 4 and 6", [-3, 7], [-1, 7], ring(2, 3, Math.sqrt(13)), [dot(0, 0, "O"), dot(4, 0, "4"), dot(0, 6, "6")], dot(2, 3, "C"))),
        q("2e1ddd9e-aa79-41a5-9cf2-119d87f70ce4", on("The three points", [-4, 8], [-7, 5], [dot(1, 0, "(1, 0)"), dot(0, -6, "(0, −6)"), dot(3, 4, "(3, 4)")]), { faster: "Put (1, 0) into the options: two remain. (0, −6) leaves one." }),
        q("443e966d-f032-4fdd-a92b-59c11a1655d6", { faster: "The centre is half the intercepts: (2, 3). Test the four lines." }),
        q("d67a570b-7787-48a0-8efb-17dcf03c7c2f", after(on("Right triangle with circumcentre (-1, -1)", [-4, 2], [-3, 1], shape([[-2, -2], [0, -2], [-2, 0]]), ring(-1, -1, Math.SQRT2, { dashed: true }), dot(-1, -1, "(−1, −1)"))), { faster: "x = −2 and y = −2 meet at a right angle: the third side is a diameter." }),
        challenge("5ad1647b-a283-4294-833d-38a7a74ee97a", after(on("Circle through (3, -2) and (-2, 0) with centre on 2x - y = 3", [-10, 8], [-13, 2], ring(-1.5, -6, Math.sqrt(36.25)), [dot(3, -2, "(3, −2)"), dot(-2, 0, "(−2, 0)")], line(2, -1, -3, { dashed: true }))), { faster: "(−2, 0) rules out one option, (3, −2) leaves only one." }),
      ],
      close: [
        wrong("Not divided first", r`$4x^2+4y^2-20x+\ldots$: centre $(10, -6)$`, r`Divide by 4 first, then halve: centre $(\frac52, -\frac32)$.`, on("The circle of radius 3.5", [-3, 8], [-6, 3], ring(2.5, -1.5, 3.5), dot(2.5, -1.5, "C"))),
        recap("Centre (−g, −f), radius √(g² + f² − c).", "Intercept on an axis: put the other letter 0.", "Diameters meet at the centre.", "Test the given points in the options."),
        ...homework("b2372eed-eb94-4260-a559-7d092e7cabc0", "e838df22-6002-4d71-b5fa-7dbd6bafa762", "aeba789b-650d-41e0-a16e-cba825b8889d", "ce1e5f0e-c639-4a4d-9c94-8df2bf29bb7f", "4373dd32-8536-4794-8b2f-36e580972728"),
      ],
    },
    {
      title: "Circles that touch",
      goal: "Use the distance from the centre to a line, an axis or another circle.",
      recall: [
        ask("Distance", "How far is $(3, 4)$ from the x-axis and from the y-axis?", "4 and 3.", undefined, on("Point (3, 4) and its distances to the axes", [-1, 6], [-1, 5], dot(3, 4, "(3, 4)"), [seg([3, 4], [3, 0], { dashed: true }), seg([3, 4], [0, 4], { dashed: true })])),
        ask("To a line", "Distance of $(0, 0)$ from $3x + 4y = 15$?", "3.", undefined, on("A circle of radius 3 touching 3x + 4y = 15", [-4, 7], [-4, 6], line(3, 4, -15), [ring(0, 0, 3, { dashed: true }), seg([0, 0], [1.8, 2.4])])),
      ],
      basic: [
        ask("Try first", "A circle has centre $(4, 5)$ and touches the x-axis. Radius?", "5.", undefined, after(on("Circle with centre (4, 5) touching the x-axis", [-4, 12], [-1, 11], ring(4, 5, 5), [dot(4, 5, "(4, 5)"), seg([4, 5], [4, 0], { says: "5" })]))),
        idea("Touching", r`\text{distance from centre to the line} = r`, ["Touches the x-axis: radius = |k| for centre (h, k).", "Touches the y-axis: radius = |h|.", "Touches both, first quadrant: centre (r, r)."], on("A circle touching both axes", [-1, 8], [-1, 6], ring(2.5, 2.5, 2.5), [seg([2.5, 2.5], [2.5, 0], { says: "r" }), seg([2.5, 2.5], [0, 2.5], { says: "r" })])),
        q("86d0db3b-8168-4fda-8790-83f78b701368", on("Circle about (1, -3) touching 3x - 4y = 5", [-4, 7], [-7, 2], line(3, -4, -5), [ring(1, -3, 2, { dashed: true }), dot(1, -3, "(1, −3)")]), { faster: "Radius = |3 + 12 − 5| ÷ 5." }),
        q("361362d7-c823-4af7-9514-879641e323a2", after(on("Circle with centre (1, 2) touching the x-axis", [-4, 6], [-1, 5], ring(1, 2, 2), [dot(1, 2, "(1, 2)"), seg([1, 2], [1, 0], { says: "2" })])), { trap: "Touching the x-axis gives radius 2, from the y-coordinate." }),
        q("18c66fdc-7dd1-4d52-ac09-dd25faf85793", on("Circle about (3, 4) touching 5x + 12y = 11", [-3, 9], [-1, 9], line(5, 12, -11), dot(3, 4, "(3, 4)"), ring(3, 4, 4, { dashed: true })), { trap: "Use the distance formula as it is: 5x + 12y − 11, over 13." }),
      ],
      build: [
        q("4c0820c6-7be5-4577-ac37-ccdc31632811", after(on("Circle of radius a/2 touching both axes, centre on x + y = a", [-1, 6], [-1, 5], ring(2, 2, 2), [dot(2, 2, "(a/2, a/2)"), line(1, 1, -4, { dashed: true })])), { trap: "The radius is a/2, so the diameter is a, not 2a." }),
        q("c621a004-fe3a-4d98-b597-4ccf335ac54d", after(on("Circle touching the axes at P and Q", [-2, 8], [-1, 7], ring(3, 3, 3), [dot(3, 0, "P"), dot(0, 3, "Q")], seg([3, 0], [0, 3], { says: "PQ" }))), { faster: "Take k = 1: P(1, 0), Q(0, 1), so PQ = √2." }),
        q("ccbae73d-ad0a-4296-94fa-6b9682e0b30c", after(on("Circle in the corner under y = 2", [-1, 5], [-0.5, 3], line(0, 1, -2, { says: "y = 2" }), ring(1, 1, 1), dot(1, 1, "(1, 1)"))), { faster: "Between y = 0 and y = 2 the diameter is 2, so r = 1." }),
        q("b44d701c-e53c-436b-bde9-07af3aeca0aa", after(on("Circle centre (root 2, 0) touching x = y and x = -y", [-1.5, 3.5], [-2, 2], line(1, -1, 0), line(1, 1, 0), [ring(Math.SQRT2, 0, 1), dot(Math.SQRT2, 0, "(√2, 0)")], [dot(h, h), seg([0, 0], [h, h], { says: "1" })])), { trap: "(1, 0) touches at distance 0.7 from the origin, not 1." }),
      ],
      exam: [
        idea("Chords and two circles", r`|r_1 - r_2| < d < r_1 + r_2`, ["The line from the centre to the mid-point of a chord meets it at 90°.", "Two circles cross at two points only in this range of d.", "d = r₁ + r₂: they touch outside."], on("Two circles crossing and the line of centres", [-4, 9], [-4, 4], ring(0, 0, 3), ring(4, 0, 3), [dot(0, 0, "O"), dot(4, 0, "C")], seg([0, 0], [4, 0], { says: "d" }))),
        q("8cf0f8f8-183b-4fea-9b73-c50f3be595b7", after(on("Chord of x^2 + y^2 = 25 with its mid-point", [-8, 8], [-6, 6], ring(0, 0, 5), line(3, 1, -5), [seg([0, 0], [1.5, 0.5], { dashed: true }), dot(1.5, 0.5, "M")])), { faster: "M lies on 3x + y = 5. Only one option does." }),
        q("d8eb9ed6-7a27-4d05-88a1-fc78b31d1a30", on("A circle about (5, 0) of radius 3 and one about the origin", [-9, 9], [-6, 6], ring(5, 0, 3), ring(0, 0, 5, { dashed: true })), { faster: "The fixed circle lies from x = 2 to x = 8: r must be between." }),
        q("a8f8ef73-61c2-448c-bdff-4acb473763da", { trap: "The corner is r/√2 away in x and y, not r." }),
        q("8e269286-e136-4ab4-a351-31729a2a292f", after(on("Circle on the chord x + y = a as diameter", [-6, 9], [-5, 5], ring(0, 0, 4), seg([4, 0], [0, 4]), ring(2, 2, Math.sqrt(8), { dashed: true }))), { faster: "It passes through (a, 0) and its centre is (a/2, a/2). One option does both." }),
        challenge("278343c8-3bcb-49cf-833f-2e94ab729cd0", after(on("Circle touching the y-axis, with its normal", [-6, 2], [-1, 5], ring(-2, 2, 2), [dot(0, 2, "touch"), dot(-4, 2, "other end")], seg([0, 2], [-4, 2], { dashed: true }))), { faster: "The normal is a diameter: it starts on x = 0 and ends at twice the centre, x = −g." }),
      ],
      close: [
        wrong("Radius from the wrong coordinate", r`Centre $(-3,5)$ touches the y-axis: $r = 5$`, r`The y-axis is $x = 0$, so $r = 3$.`, on("Circle about (-3, 5) touching the y-axis", [-8, 4], [1, 9], ring(-3, 5, 3), dot(-3, 5, "(−3, 5)"))),
        recap("Touch: distance from the centre = radius.", "Both axes: centre (±r, ±r).", "Chord mid-point: foot from the centre.", "Two cuts: |r₁ − r₂| < d < r₁ + r₂."),
        ...homework("d56259a0-913a-4550-b5ed-f9293f82e7d8", "90d20f8b-f664-4735-bcd7-ab4326c5f447", "0d5127b5-e973-436e-bb1b-4332d3665982", "06c46cc5-d722-4a91-8c94-f483864f9295", "4bf0a43f-bc9a-4f9e-b77c-729632cae74f", "89dd267c-7fea-4fdc-a3b1-5812fad8c1e3"),
      ],
    },
  ]
);
