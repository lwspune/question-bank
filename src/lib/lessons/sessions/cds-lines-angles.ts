import { anglesAt, fanCut, intercepts, outsideAngles, parallels } from "../angleFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** CDS Lines, Angles and Polygons. From /notes/cds-maths/lines-angles and the past questions: every one of the 22 is here. */
export const CDS_LINES_ANGLES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Lines, Angles and Polygons", slug: "cds-lines-angles" },
  [
    {
      title: "Lines, angles and parallels",
      goal: "Find a missing angle or length from lines that meet and lines that never meet.",
      recall: [
        ask("Straight line", "Two angles sit on a straight line. One is 40°. The other?", "140°.", undefined, after(anglesAt([40, "40°"], [140, "140°"]))),
        ask("Right angle", "Two angles make a right angle. One is 25°. The other?", "65°.", undefined, after(anglesAt([25, "25°"], [65, "65°"]))),
      ],
      basic: [
        ask("Two lines cross", "Two lines cross and one angle is 30°. Name the other three.", "150°, 30°, 150°.", undefined, after(anglesAt([30, "30°"], [150, "150°"], [30, "30°"], [150, "150°"]))),
        idea("Angles where lines meet", r`90^\circ \quad 180^\circ \quad 360^\circ`, ["Complementary: add to 90°.", "On a straight line: add to 180°.", "Opposite angles are equal.", "Around a point: 360°."], anglesAt([30, "30°"], [150, "150°"], [30, "30°"], [150, "150°"])),
        q("5ed598a4-6e89-4d2d-aecb-78b89f6b4481", after(anglesAt([18, "18°"], [72, "72°"])), { trap: "The other angle is four times as big, so there are 5 parts in 90°, not 4.", faster: r`$90 \div 5 = 18$.` }),
        q("f9ca979f-ca4c-44d8-839e-fd7476a8771c", after(anglesAt([30, "30°"], [150, "150°"], [30, "30°"], [150, "150°"])), { faster: "Only one option has the big angle 5 times the small one." }),
        q("0885ff9b-bdef-4d00-8b3b-2f80758585ff", after(anglesAt([15, "x"], [90, "6x"], [75, "5x"]))),
      ],
      build: [
        ask("Slide it down", "Two lines are parallel. A third line makes 70° with the first. What does it make with the second?", "70° in the same place, and 110° beside it.", undefined, after(parallels(70))),
        idea("Parallel lines", undefined, ["Same place: equal.", "Z shape: equal.", "Inside, same side: add to 180°.", "No angle given at a bend? Draw one more parallel line there."], parallels(70)),
        q("e1017bb3-440a-4682-a06a-bf81d55499e6", { faster: "55° moves up to ∠BAC. Then x, 55° and 40° fill one straight line: 180 − 40 − 55." }),
        q("37d6ce71-a054-46bc-8b92-002640eaee9a", { trap: "110° is outside the triangle. Take away the other inside angle, 85°." }),
        ask("Same steps", "Three parallel lines cut one road into 2 km and 4 km. They cut another road too. Its first piece is 3 km. The next?", "6 km. The pieces keep the same ratio.", undefined, after(intercepts([2, "2", "3"], [4, "4", "6"]))),
        idea("Three parallel lines", r`\frac{AB}{BC} = \frac{DE}{EF}`, ["The pieces on one line and the pieces on the other are in the same ratio.", "Parts to whole works too: AB to AC is DE to DF."], intercepts([2, "2", "3"], [4, "4", "6"])),
        q("69f15f4c-93d7-485b-b4a0-b5dc25403f23", after(intercepts([3, "3", "3.5"], [9, "9", "10.5"])), { trap: "MN = 10.5 lies beside QR = 9. Match the pieces before you divide.", faster: "9 is 3 times 3, so LM is 10.5 ÷ 3." }),
      ],
      exam: [
        q("b2c56479-efa7-48a0-bb60-757d679ffe2a", { faster: "Statement 2 is the ratio rule, multiplied across. Both say the same thing." }),
        q("ea312df4-1b8d-4e00-beb5-5d3a3dae9d25", after(parallels(50)), { trap: "Two lines can make 50° with a third and slope opposite ways. Then they cross." }),
        ask("Count the crossings", "Draw 3 lines so that they cross as often as they can. How many points? And 4 lines?", "3, then 6."),
        idea("Lines that all cross", r`\frac{n(n-1)}{2}`, ["Every pair of lines meets once.", "Each of n lines meets n − 1 others.", "Halve it: each point was counted twice."]),
        q("7ee2d55a-cdcc-4f05-957b-24377338bee4", { trap: r`$8 \times 7 = 56$ counts each point twice.` }),
        q("eee270f0-11ea-48c9-b605-722867dfffff", { trap: "Two crossing lines make two pairs of angles. Each pair has its own bisector." }),
        challenge("bfd40cfd-c95b-464d-afef-0a0c810ee5cf"),
      ],
      close: [
        wrong("Equal is not enough", "Two lines make 50° with a third, so they are parallel", "They must make it on the same side. Otherwise they cross.", parallels(50)),
        recap("Straight line 180°, point 360°.", "Parallel: same place equal, inside same side 180°.", "Three parallels: same ratio on every line.", "n lines cross in n(n − 1) ÷ 2 points."),
        ...homework("ed45efde-5c0a-44c9-bf31-00d5e1f4f53e"),
      ],
    },
    {
      title: "Angles of polygons",
      goal: "Go from an angle to the number of sides, and back, using the outside angle.",
      recall: [
        ask("Triangle", "What do the angles of a triangle add to?", "180°."),
        ask("Straight line", "An inside angle is 150°. How much do you turn at that corner?", "30°.", undefined, after(anglesAt([150, "150°"], [30, "30°"]))),
      ],
      basic: [
        ask("Walk around", "You walk once around a field with 6 equal sides. How much do you turn in all?", "One full turn: 360°.", undefined, after(outsideAngles(6))),
        idea("Outside angles always make 360°", r`\text{outside angle} = \frac{360^\circ}{n}`, ["True for any number of sides.", "Regular: every turn is the same.", "Inside angle = 180° − outside angle.", "Start with the outside angle. It is the easy one."], outsideAngles(6)),
        q("7a97fc18-2fa1-48f1-b717-f214616ac0e5", after(outsideAngles(5)), { trap: r`$\frac{2\pi}{5}$ is the outside angle. Take it from $\pi$.`, faster: r`Outside 72°, so inside 108°, which is $\frac{3\pi}{5}$.` }),
        q("face9e4a-6018-47ad-aabb-f27bc3ccade2", { faster: "360 divides by 4, 5, 6 and 8. All of them work." }),
        worked("From angle to sides", "Each inside angle of a regular shape is 140°. How many sides?", ["Outside: 180 − 140 = 40°.", r`$360 \div 40 = 9$.`], "9 sides", outsideAngles(9)),
      ],
      build: [
        ask("Cut it up", "Cut a shape with 6 sides into triangles from one corner. How many?", "4. So its angles add to 4 × 180° = 720°.", undefined, after(fanCut(6))),
        idea("Inside angles", r`\text{sum} = (n-2) \times 180^\circ`, ["Two triangles fewer than sides.", "True even if the sides are not equal.", r`Inside to outside, regular: $n - 2$ to $2$.`], fanCut(6)),
        q("0985b41a-0af4-4289-ae02-8512984f11b0", after(fanCut(6)), { faster: "Take 30 from 720, then divide by 6." }),
        q("0789b00c-cd93-4b41-9624-05ee1e2d2d22", { faster: "Try a square: 90 to 90 is 1. Only one option gives 1 for n = 4." }),
      ],
      exam: [
        q("7ebfce72-4780-4ffc-820a-68efc9465959", after(outsideAngles(9)), { trap: "7 to 2 is the ratio of the sums. The question asks for one angle." }),
        q("8d0488ae-1bc9-4ecc-acec-9aa316f65a3a", { trap: "120° is the difference, not the inside angle.", faster: r`Outside = $(180 - 120) \div 2 = 30$, so 12 sides.` }),
        q("d6b92b45-25b9-4609-848a-404ada202e51", { trap: "3n − 8 gives 4 for n = 4. One value that fits does not make a rule." }),
        challenge("07007523-39b3-42ec-9133-ae00406ecf0d", { trap: "Two shapes together have outside angles of 360 + 360 = 720°." }),
      ],
      close: [
        wrong("Which angle?", r`Inside angle 150°, so $360 \div 150$ sides`, r`Outside is 30°, so $360 \div 30 = 12$ sides.`, outsideAngles(12)),
        recap("Outside angles make 360°.", "Sides = 360 ÷ outside angle.", "Inside sum = (n − 2) × 180°.", "Given inside − outside = d: outside = (180 − d) ÷ 2."),
        ...homework("7fb70ba7-2231-4125-9b6a-fd4f3d87b4ec", "81f6d08c-136c-446a-8a0f-a6151bf9ad28"),
      ],
    },
  ],
);
