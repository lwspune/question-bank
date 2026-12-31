import { anglesAt } from "../angleFigures";
import { withAnswer as after } from "../pictures";
import { angleTriangle, crossedPoles, smallTriangles, triangleABC, triangleCircle } from "../triangleFigures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
/** The right triangle 3, 4, 5 standing on its longest side, with the height drop. */
const drop = (m = "m", n = "n", p = "p") => triangleABC({ sides: [25, 20, 15], foot: "altitude", footSays: [m, n, p], right: true });

/** CDS Triangles. From /notes/cds-maths/triangles and the past questions. */
export const CDS_TRIANGLES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Triangles", slug: "cds-triangles" },
  [
    {
      title: "Angles and bisectors",
      goal: "Find any angle of a triangle, and the angle where two bisectors meet.",
      recall: [
        ask("Third angle", "Two angles of a triangle are 60° and 40°. The third?", "80°.", undefined, after(angleTriangle(60, 40, { says: ["80°", "60°", "40°"] }))),
        ask("Straight line", "An angle on a straight line is 130°. The one beside it?", "50°.", undefined, after(anglesAt([130, "130°"], [50, "50°"]))),
      ],
      basic: [
        ask("Run the side on", "Angles A and B are 80° and 60°. BC runs on to D. How big is angle ACD?", "140°. C is 40°, and 180 − 40 = 140.", undefined, after(angleTriangle(60, 40, { extend: "140°" }))),
        idea("The two rules", r`A + B + C = 180^\circ \qquad \angle ACD = A + B`, ["All three angles make a straight line.", "The outside angle is the two far angles together."], angleTriangle(60, 40, { extend: "A + B" })),
        q("e8a328c4-9d32-4caf-86d6-efc12e33057d", after(angleTriangle(80, 60, { says: ["40°", "80°", "60°"] })), { trap: "20° is one part. The smallest angle is 2 parts." }),
        q("6ab6b36f-a92a-4d47-8b0c-f5209a0e2543", { trap: r`$2A = 3B$ makes A the bigger one. So $A : B : C = 3 : 2 : 1$.`, faster: "A and C are 4 parts out of 6. That is 120°." }),
      ],
      build: [
        ask("Two equal sides", "AB = AC and angle A is 40°. How big are B and C?", "70° each. They share 180 − 40 = 140.", undefined, after(angleTriangle(70, 70, { says: ["40°", "70°", "70°"] }))),
        q("5324d4fe-3855-49fd-83c4-99c5564b1493", after(angleTriangle(70, 70, { extend: "x" })), { faster: r`Try $x = 110$: C is 70°, so A is 40°. Only $2x - 180$ gives 40.` }),
        ask("Cut two angles in half", "B is 60° and C is 40°. Cut both in half. What angle do the cuts make inside?", "30 and 20 are used up. 180 − 50 = 130°.", undefined, after(angleTriangle(60, 40, { meet: "inside", meetSays: "130°" }))),
        idea("Bisectors inside", r`\angle BIC = 90^\circ + \frac{A}{2}`, ["Half of B and half of C make 90 − A/2.", "The rest of 180 is 90 + A/2.", "Always more than 90°."], angleTriangle(60, 40, { meet: "inside", meetSays: "130°" })),
        q("5152ddc5-aaa6-4b41-979b-d1bc38708a3f", { trap: "65° is half of 130°. Take away 90 first, then double.", faster: r`$2 \times (130 - 90) = 80$.` }),
      ],
      exam: [
        idea("Bisectors outside", r`\angle BDC = 90^\circ - \frac{A}{2}`, ["Run AB and AC on, and cut the outside angles in half.", "Inside and outside answers add to 180°."], angleTriangle(60, 70, { meet: "outside", meetSays: "65°" })),
        q("0d3f77c6-b899-4b30-813d-5b4207d31291", after(angleTriangle(60, 70, { meet: "outside", meetSays: "65°" })), { trap: "115° is for the bisectors inside. These are outside." }),
        q("3ddbaa0d-52a2-4dba-8ce7-8300c9c3320f", { faster: "y = 90 + 40 = 130. C is 40°, so x is half of it." }),
        q("8bdb7ec2-8a50-4f51-a153-a418a3b58a67", { trap: "Look at the question before the statements. A = B − C already makes B = 90°." }),
        q("c4dfea0b-e0e9-441a-8610-17b3fb2539ed", after(angleTriangle(90, 60, { says: ["x", "", "2x"] })), { faster: "The longest side is double the shortest: angles 30°, 60°, 90°." }),
        challenge("41bdca3f-0e79-4ad5-8075-e78310891e83", after(triangleCircle([12, 12, 12], "inside")), { faster: "Try equal sides: A = 60° and angle EDF = 60°. Only 90 − A/2 gives 60." }),
      ],
      close: [
        wrong("Halve too soon", r`Bisectors meet at 130°, so $B = 130 \div 2 = 65^\circ$`, r`$B = 2 \times (130 - 90) = 80^\circ$.`, angleTriangle(60, 40, { meet: "inside", meetSays: "130°" })),
        recap("Three angles make 180°.", "Outside angle = the two far angles together.", "Bisectors inside: 90 + A/2.", "Bisectors outside: 90 − A/2."),
        ...homework("56601f0b-ab33-4b3f-b7fc-e1a0ba1585d4", "12f5039f-fd88-42a1-b12d-4817aaedee69"),
      ],
    },
    {
      title: "Pythagoras and number triples",
      goal: "See the right triangle in a question and know its sides by heart.",
      recall: [
        ask("Squares", "What are 12², 13² and 25²?", "144, 169, 625."),
        ask("Two short sides", "The short sides are 3 and 4. The longest?", "5, because 9 + 16 = 25.", undefined, after(triangleABC({ sides: [4, 5, 3], says: ["4", "5", "3"], right: true }))),
      ],
      basic: [
        ask("Will it fit?", "A door is 2.4 m high and 1 m wide. Can a 2.5 m board go through leaning?", "Yes. Corner to corner is 2.6 m.", undefined, after(triangleABC({ sides: [1, 2.6, 2.4], says: ["1", "2.6", "2.4"], right: true }))),
        idea("Pythagoras", r`c^2 = a^2 + b^2`, ["c faces the right angle. It is the longest side.", "It works backwards too: if the squares fit, the angle is 90°."], triangleABC({ sides: [4, 5, 3], says: ["a", "c", "b"], right: true })),
        q("22dec582-a49d-4a3b-9e93-955de4a33ea7", after(triangleABC({ sides: [24, 26, 10], says: ["24", "26", "10"], right: true })), { trap: "You do not need the two heights. Their difference is enough." }),
        q("60c91128-b9ef-405c-965e-e7bc9a509af4", { trap: "All three squares are added. The two small ones equal the big one, so halve the total.", faster: r`$4225 = 65^2$.` }),
        q("04114d55-3416-49a7-80af-cd7d17b403db", after(triangleABC({ sides: [10, 10, 10], says: ["", "2", "2"], foot: "median", footSays: ["1", "1", "√3"] })), { faster: r`Take the side as 2. Then $AD = 1$ and $BD^2 = 4 - 1 = 3$.` }),
      ],
      build: [
        ask("Finish the triple", "5, 12, ? and 8, 15, ? and 7, 24, ?", "13, 17, 25."),
        idea("Learn these", r`3,4,5 \quad 5,12,13 \quad 8,15,17 \quad 7,24,25`, ["Multiples work too: 6, 8, 10 and 9, 12, 15.", "Halves work: 2.5, 6, 6.5.", "Also 20, 21, 29 and 9, 40, 41."], triangleABC({ sides: [12, 13, 5], says: ["12", "13", "5"], right: true })),
        q("fb9f9baf-ebb7-47cc-8f3a-786da6686ddd", after(triangleABC({ sides: [8, 10, 6], says: ["8", "10", "6"], right: true })), { trap: "60 is 3 × 4 × 5. Those are not all even." }),
        q("7d94427f-4da8-4186-80c8-b8579845c4c2", { trap: "The ratio is meant as the sides themselves. x = 13 makes one side negative.", faster: "Two sides differ by 1 and the third is 7 for x = 25: that is 7, 24, 25." }),
        q("6ef00d33-ae53-4b35-a1a4-f5d75db5e2e3", after(triangleABC({ sides: [12, 15, 9], says: ["12", "15", "9"], right: true })), { faster: "36 is 3 × 12, so try 3 × (3, 4, 5) = 9, 12, 15. Area 54 fits." }),
      ],
      exam: [
        q("8651b5d4-3ba7-422b-8b2d-23f220a2e33b", after(triangleABC({ sides: [2.5, 6.5, 6], says: ["2.5", "6.5", "6"], right: true })), { trap: "The ladder keeps its length. Only the foot and the top move.", faster: "2.5, 6, 6.5 is half of 5, 12, 13. After the slip: 3.9, 5.2, 6.5." }),
        q("06e4e3a9-3901-4763-a461-e3e2a7ba5162", { trap: "The room is both distances added: 1.4 + 4.8.", faster: "Both are 7, 24, 25 divided by 5." }),
        q("c835739c-d328-4f97-9767-d7b4fb4dc9b5", after(triangleABC({ sides: [20, 25, 15], says: ["20", "25", "15"], right: true })), { trap: "10 is a + b − c, not a side.", faster: "a + b + c = 60 and a + b − c = 10, so c = 25: sides 15, 20, 25." }),
        q("864cef07-0cc3-49f3-afa4-b3252ed76ab7", { trap: "112 and 113 are the other two sides. The question asks for all three added.", faster: r`$15^2 = 225 = 112 + 113$.` }),
        challenge("6d618b06-58df-458d-9dc8-d38f1360b9cb", { faster: r`Third side $2uv$, perimeter $2u(u + v)$. Area 2016 fits $u = 9, v = 7$.` }),
      ],
      close: [
        wrong("Which side is longest?", r`Sides 12 and 13, so the third is $\sqrt{144 + 169}$`, "If 13 faces the right angle, the third side is 5.", triangleABC({ sides: [12, 13, 5], says: ["12", "13", "5"], right: true })),
        recap("Long side squared = the other two squares added.", "Know 3-4-5, 5-12-13, 8-15-17, 7-24-25.", "Ladder: the length never changes.", "Perimeter and area given: test a triple first."),
        ...homework("34475941-ac59-4786-80da-06bee141dd15", "212f24ae-9fba-4db2-bd34-06b43965112e", "386d2cbc-eb70-496b-a129-11d3dc52f865", "1425b399-f127-4265-bb58-79b42f806e90"),
      ],
    },
    {
      title: "The height to the longest side",
      goal: "Drop a line from the right angle and use the three triangles it makes.",
      recall: [
        ask("Area", "Short sides 6 and 8, with a right angle between them. The area?", "24.", undefined, after(triangleABC({ sides: [8, 10, 6], says: ["8", "10", "6"], right: true }))),
        ask("Longest side", "What is its longest side?", "10."),
      ],
      basic: [
        ask("Same area, new base", "Area 24, longest side 10. How high is the triangle standing on that side?", "4.8, because half of 10 × h is 24.", undefined, after(triangleABC({ sides: [10, 8, 6], foot: "altitude", footSays: ["", "", "h"], right: true }))),
        idea("Height to the longest side", r`p = \frac{ab}{c}`, ["Two ways to write the same area.", "First find the right angle. The side facing it is c."], triangleABC({ sides: [25, 20, 15], says: ["", "b", "a"], foot: "altitude", footSays: ["", "", "p"], right: true })),
        q("2b64b02d-8425-4926-bee1-1ab5565bd594", { trap: "Halve nothing: both areas carry the same half.", faster: r`$6 \times 8 \div 10$.` }),
        q("92668e68-f5ce-494e-ac71-2a84ec903043", { faster: "13p is just the short sides multiplied: 5 × 12." }),
        q("ea8b7410-25a1-4729-b47b-ac2900657eca", { trap: "12 is the longest side here. The missing side is √(144 − 100), not √(144 + 100)." }),
      ],
      build: [
        ask("Three triangles", "The height cuts the longest side into 9 and 16. The small triangles have the same shape. How high?", "12, because h to 9 is 16 to h, so h² = 144.", undefined, after(drop("9", "16", "12"))),
        idea("Same shape, three times", r`p^2 = mn \quad AB^2 = m(m+n) \quad AC^2 = n(m+n)`, ["The height uses both pieces.", "A side uses its own piece and the whole."], drop()),
        q("158c36c6-cfa3-4110-a913-0c5bc6ff25c9", { faster: r`$7.5 \times 10 = 75 = 25 \times 3$.` }),
        q("cc715eb8-f90d-4bde-bdf9-a8350b1bb370", { trap: "60° is angle CAD, a part of the right angle. So C is 30°.", faster: "The side facing 30° is half the longest side." }),
        q("08eae8f4-df34-4200-8858-4335491d8f59", after(triangleABC({ sides: [10, 6, 8], says: ["", "6", "8"], foot: "altitude", right: true })), { trap: "The areas go as the squares of 6 and 8, not as 6 and 8.", faster: r`$6^2 : 8^2 = 9 : 16$.` }),
      ],
      exam: [
        q("3711898c-783d-4c86-890f-98f1bee7b0d2", after(triangleCircle([20, 16, 12], "around", "10")), { trap: "80 is the area. The question asks for xy.", faster: r`The longest side is the diameter, 20. So $xy = 20 \times 8$.` }),
        q("399b468f-ad9b-40f5-b8e6-638899b73942", { trap: "Both statements are true and useful, but AD² = BD × CD needs neither." }),
        q("8fec7ca1-1286-4f64-8ddf-bbf569560d0b", after(drop("9", "16", "")), { faster: r`The pieces are 9 and 16 parts of 25. The gap is 7 parts of 150: 42.` }),
        worked("Heights and sides", "Heights AD, BE, CF are in the ratio 2 : 3 : 4. What is BC : CA : AB?", ["Side × its height is the same each time.", r`So the sides go as $\frac12 : \frac13 : \frac14$.`, "Multiply by 12."], "6 : 4 : 3"),
        q("6d0b9f4c-61c6-44c7-88fd-56b3ca164569", after(triangleABC({ sides: [15, 14, 13], says: ["", "14", "13"], foot: "altitude", footSays: ["", "", "h"] })), { trap: "The smallest height stands on the longest side, 15. The 12 stands on 14.", faster: r`Area 84, so $168 \div 15$.` }),
        challenge("a92d3fa7-63f0-44a8-8f36-fc6dece18cd5", { trap: "3 : 5 : 6 is the heights. The sides go the other way: 1/3 : 1/5 : 1/6.", faster: "BC has the smallest height, so BC is the biggest side. Only 5 : 10 : 6 has that." }),
      ],
      close: [
        wrong("The wrong piece", r`$AB^2 = BD \times DC$`, r`That is $AD^2$. For the side: $AB^2 = BD \times BC$.`, drop()),
        recap("Height to the longest side = ab ÷ c.", "Height squared = piece × piece.", "Side squared = its own piece × the whole.", "Sides go as 1 ÷ heights."),
        ...homework("31f35fe1-3ca0-4a1e-b48d-449888110c1c", "ff1aa446-11a1-4332-9c03-77952819a8ad", "cf9d0968-0e5b-461c-b22a-871fe466815f", "dc0bdc81-2b7e-45aa-9646-0c912563ed7f"),
      ],
    },
    {
      title: "Parallel lines, midpoints and the bisector",
      goal: "Find a piece of a side from a line drawn inside the triangle.",
      recall: [
        ask("Share it", "Share 22 in the ratio 6 : 5.", "12 and 10."),
        ask("Part of the whole", "AD : DB = 1 : 4. What part of AB is AD?", "One fifth."),
      ],
      basic: [
        ask("Slide a line down", "DE is parallel to BC. AD is 40% of AB. What part of AC is AE? And DE of BC?", "Both 40%.", undefined, after(triangleABC({ sides: [10, 9, 8], cut: 0.4 }))),
        idea("A line parallel to a side", r`\frac{AD}{DB} = \frac{AE}{EC} \qquad \frac{DE}{BC} = \frac{AD}{AB}`, ["Both sides are cut in the same ratio.", "DE to BC is part to WHOLE.", "Backwards too: same ratio means parallel."], triangleABC({ sides: [10, 9, 8], cut: 0.4 })),
        q("999ca294-e02d-4655-b06a-23b61caf47e5", after(triangleABC({ sides: [10, 9, 8], cut: 0.2 })), { trap: "BC = 5 DE makes AD one fifth of AB, not a quarter.", faster: r`$1.6 \times 6.4$.` }),
        q("11c1c554-0abc-49e1-975a-eabec5ba8028", { faster: "4 out of 10 and 2 out of 5 are the same share, so the line is parallel." }),
      ],
      build: [
        ask("Join the midpoints", "D and E are the midpoints of AB and AC. BC is 10. DE?", "5, and it is parallel to BC.", undefined, after(triangleABC({ sides: [10, 9, 8], cut: 0.5, cutSays: "5" }))),
        idea("Midpoint rule", r`DE \parallel BC \qquad DE = \tfrac12 BC`, ["Join all three midpoints: four equal triangles.", "Each has half the perimeter.", "Each has a quarter of the area."], triangleABC({ sides: [10, 9, 8], medial: true })),
        q("1c0be054-8fdc-459d-89ca-e64fca9b47ad", after(triangleABC({ sides: [10, 9, 8], medial: true })), { trap: "The new triangle is the BIG one. Double, do not halve." }),
        q("ec6f47c0-ffe2-41e5-baf6-4f8efb3562ce", { trap: "4.5 is CE, up to the midpoint of AC. F is the midpoint of CE." }),
        idea("The bisector rule", r`\frac{BD}{DC} = \frac{AB}{AC}`, ["AD cuts angle A in half.", "Each piece goes with the side it touches."], triangleABC({ sides: [15, 12, 18], says: ["", "12", "18"], foot: "bisector", footSays: ["9", "6", ""] })),
      ],
      exam: [
        q("9b382c76-c23f-423b-974b-de3ba3e6a6cf", { faster: "16 : 12 is 4 : 3, and BD is 4." }),
        q("906db145-1854-46ed-a36b-8732326b8bef", { trap: "7.5 is AB. AC goes with the smaller piece, DC." }),
        q("511a1bc8-2117-46ab-9b94-0820686e33b1", after(triangleABC({ sides: [15, 6, 12], says: ["", "6", "12"], foot: "bisector", footSays: ["10", "5", ""] })), { faster: "BD is double DC, so AC is half of 12." }),
        q("6d552e35-9688-4c27-9230-79c53c1fac06", { trap: "121 is 11 × 11. The bisector does not cut BC in half.", faster: "18 : 15 is 6 : 5, and 6 + 5 = 11. Pieces 12 and 10." }),
        q("e7e9acce-10e5-427e-9607-1d31ba367ccf", { trap: "Do not add all four. The middle triangle's sides are not on the outside.", faster: r`$16 + 4 + 12 - 12$.` }),
        challenge("4f2aaa5c-cc3e-457a-a51a-2a338ef6f0ab", { faster: r`In triangle ABD the bisector from B gives $AE : ED = AB : BD$, and BD is $\frac25$ of 4.` }),
      ],
      close: [
        wrong("Part to part", "AD : DB = 1 : 4, so DE is a quarter of BC", "AD is one fifth of AB, so DE is one fifth of BC.", triangleABC({ sides: [10, 9, 8], cut: 0.2 })),
        recap("Parallel line: both sides cut in the same ratio.", "DE to BC is AD to the whole AB.", "Midpoints: half the length, parallel.", "Bisector: BD to DC is AB to AC."),
        ...homework("caeccca6-dda1-4a9b-8a2f-b7ff8fc4dd46", "1644eddd-c76d-4bba-b9c6-8d354e9b5bed", "a78e1c8f-0f81-4025-b99d-095443ca1908", "a77fd3a2-c3e3-49be-a0f1-0998228a70f0", "43075306-47c0-47f3-b4ec-3028e99df9d6"),
      ],
    },
    {
      title: "Equal triangles and same-shape triangles",
      goal: "Match the right corners, then find a side by ratio.",
      recall: [
        ask("Scale", "A photo is made 1.5 times as big. A 20 cm side becomes?", "30 cm."),
        ask("Two angles", "Two triangles both have 50° and 60°. What about the third angle?", "Both 70°. So they have the same shape.", undefined, after(angleTriangle(50, 60, { says: ["70°", "50°", "60°"] }))),
      ],
      basic: [
        ask("Enough to copy it?", "I tell you all three angles of my triangle. Can you draw exactly mine?", "No. You get the shape but not the size.", undefined, after(smallTriangles(2, 4))),
        idea("When are triangles equal?", undefined, ["Three sides (SSS).", "Two sides and the angle BETWEEN them (SAS).", "Two angles and a side (ASA, AAS).", "Right angle, longest side, one more side (RHS)."]),
        q("b028c005-9b99-4e80-89e0-19629b1bbc84", { trap: "Statement 1 gives the same shape, not the same size.", faster: "Statement 1 is false, and only one option leaves it out." }),
        q("4743d28f-deb5-4c51-8aed-e466de081fa3", { trap: "AAA is never a rule for equal triangles." }),
      ],
      build: [
        idea("Same shape", r`\frac{AB}{PQ} = \frac{BC}{QR} = \frac{CA}{RP} = k`, ["Two equal angles are enough.", "Every length goes by k: sides, heights, perimeters.", "Match by the order of the letters."], triangleABC({ sides: [10, 9, 8], cut: 0.5 })),
        q("02bc6d71-6f45-4f2a-ba9a-0de9d1b49f65", after(triangleABC({ sides: [10, 9, 8], cut: 2 / 3, cutSays: "20" })), { faster: "75 to 50 is 3 to 2, so 20 becomes 30." }),
        q("ef51b363-9811-4711-89e0-808f6424257d", { trap: "No need for the sides. Any pair of lengths has the ratio of the perimeters." }),
        q("a4e7ae2a-2ce7-4fe9-9dd9-55759a2e5720", { trap: "BR goes with QR, and AR with PR. Write the pairs first.", faster: "AB is double PQ. Halve 8.2 and double 5.2." }),
        ask("Two poles", "Poles 10 m and 15 m. A string from each top to the other foot. Is the crossing higher than 10 m?", "No. It is always lower than the shorter pole.", undefined, after(crossedPoles(10, 15))),
      ],
      exam: [
        idea("Crossing height", r`h = \frac{ab}{a+b}`, ["Two pairs of same-shape triangles.", r`$\frac ha + \frac hb = 1$.`, "The gap between the poles does not matter."], crossedPoles(12, 24)),
        q("5a19e35d-f9cb-4497-9220-47bb900f1df0", after(crossedPoles(10, 15)), { trap: "25 m apart is extra. It cancels.", faster: r`$150 \div 25 = 6$.` }),
        q("bea06596-16db-4489-90d2-361f00e9f07e", after(triangleABC({ sides: [12, 6, 8], says: ["", "6", ""], foot: 0.75, footSays: ["9", "3", ""] })), { trap: "Use DC = 12 − 9 = 3, not BD.", faster: r`The shared angle C gives $AC^2 = DC \times BC = 3 \times 12$.` }),
        q("6bc4e429-b85b-4563-9895-8b845f06ae71", { faster: "ADX is BAY turned by 90°, so DX and AY cross at 90°. 3 and 4 are false." }),
        q("9a87b985-fa1e-4c7d-aab4-6ebdc4107d46", { trap: "Same shape alone is not equal. But same area too makes the scale 1." }),
        challenge("b3e6a2e2-c9f6-4d78-9649-b87aaf8b26e6", { faster: r`$PA \times PC = PB \times PD$, so $PD = \frac{xy}{z}$. Add $x + y + z$.` }),
      ],
      close: [
        wrong("The wrong pair", "Triangle ABR matches PQR, so AR goes with QR", "First and last letters: AR goes with PR.", triangleABC({ sides: [10, 9, 8], names: ["R", "A", "B"] })),
        recap("SSS, SAS, ASA, RHS make equal triangles.", "Two equal angles make the same shape.", "All lengths go by the same scale.", "Two poles: ab ÷ (a + b)."),
        ...homework("05a6af90-a7ed-47a8-a2e2-6736ee6a7c32", "129114ce-69ee-48ea-99e0-e3d15e1e0a4c"),
      ],
    },
    {
      title: "Areas of triangles",
      goal: "Compare areas by base, by midpoint and by scale.",
      recall: [
        ask("Area", "Base 7, height 6. Area?", "21."),
        ask("Same height", "Two triangles have the same height. Bases 5 and 7. Areas?", "5 : 7.", undefined, after(triangleABC({ sides: [12, 10, 9], foot: 5 / 12, footSays: ["5", "7", ""] }))),
      ],
      basic: [
        ask("Move the top", "The top of a triangle slides along a line parallel to the base. Does the area change?", "No. Same base, same height.", undefined, after(triangleABC({ sides: [10, 8, 7], foot: "altitude", footSays: ["", "", "h"] }))),
        idea("Same height", r`\frac{[ABD]}{[ADC]} = \frac{BD}{DC}`, ["Compare the bases. They must lie on one line.", "A line to the midpoint cuts the area in half."], triangleABC({ sides: [12, 10, 9], foot: 5 / 12, footSays: ["5", "7", ""] })),
        q("1fff82f4-45c1-499f-8efa-080c094a8de1", after(triangleABC({ sides: [12, 10, 9], foot: "median" })), { faster: "Let P slide to A: both areas are half. Let it slide to D: both are 0." }),
        q("a84c82ef-87fc-485b-9b95-616c5ad73ebb", { trap: "ABDE has two triangles of base 5, so it counts 10." }),
        q("1fb48f8b-abd0-46a4-9e44-ee0149a06553", after(triangleABC({ sides: [10, 9, 8], medial: true })), { trap: "Half the sides, but a quarter of the area." }),
      ],
      build: [
        ask("Count the small ones", "Sides 2 and 3 times as long. How many small triangles fit in each?", "4 and 9.", undefined, after(smallTriangles(2, 3))),
        idea("Same shape: square the scale", r`\frac{\text{area}_1}{\text{area}_2} = \left(\frac{\text{side}_1}{\text{side}_2}\right)^2`, ["Sides to areas: square.", "Areas to sides: square root.", "Heights and medians work like sides."], smallTriangles(2, 3)),
        q("bfa85f13-a260-425b-9a16-9af786f32204", { trap: "4 : 9 is the sides. Square it.", faster: r`$4^2 : 9^2$.` }),
        q("00c28b51-fb97-4666-98d2-91bb327f9a18", { trap: "484 : 529 is still the areas. Take the root.", faster: r`$22^2 = 484$ and $23^2 = 529$.` }),
        q("202c7b84-b9d2-43a9-9e6c-7d6a94f56493", after(triangleABC({ sides: [10, 9, 8], cut: 1 / Math.sqrt(5), cutSays: "2√5" })), { trap: "One fifth of the area is not one fifth of the side.", faster: r`$10 \div \sqrt5 = 2\sqrt5$.` }),
      ],
      exam: [
        q("718de072-c166-4c52-878b-f4c3fc7a5e51", after(triangleABC({ sides: [10, 9, 8], medial: true })), { trap: "The midpoints are joined twice: divide by 4 twice." }),
        q("7a6f43f5-c455-4afe-bcaa-d7dd0bc23685", after(triangleABC({ sides: [10, 10, 10], medial: true })), { trap: "From the 4th to the 7th is 3 steps, not 4.", faster: r`$4^3 = 64$.` }),
        q("9c2a75d6-ea94-4be3-b246-3893e672954f", { faster: r`Half-sum 42: $\sqrt{42 \times 1 \times 14 \times 27} = 126$. A quarter is 31.5.` }),
        q("9b61dde3-3157-4e5c-8561-9d9375a44667", { trap: r`$\frac{1}{\sqrt2}$ is AD. The question asks for BD.`, faster: r`$1 - 0.707 = 0.293$, and only $\frac{\sqrt2 - 1}{\sqrt2}$ is that size.` }),
        challenge("ab3ea6ab-8b26-4917-8f08-1639a132171b", { faster: r`The two areas multiply to 1. So the root of their ratio is the first one itself.` }),
      ],
      close: [
        wrong("Forgot to square", "Sides 2 : 3, so areas 2 : 3", "Areas 4 : 9.", smallTriangles(2, 3)),
        recap("Same height: areas go as the bases.", "Midpoints: a quarter, every time.", "Same shape: areas go as sides squared.", "Areas to sides: take the root."),
        ...homework("e46362d1-d9cf-4e30-bb7f-a7dc5db41b55", "f235941d-736c-4315-bf4d-201cc9828ee5"),
      ],
    },
    {
      title: "Side rules and medians",
      goal: "Know when three sides can make a triangle, and find a median's length.",
      recall: [
        ask("Can it close?", "Sticks of 2, 3 and 6. Can they make a triangle?", "No. 2 + 3 is less than 6."),
        ask("Midpoint", "D is the midpoint of BC, and BC is 16. BD?", "8.", undefined, after(triangleABC({ sides: [16, 12, 13], foot: "median", footSays: ["8", "8", ""] }))),
      ],
      basic: [
        ask("How long can it be?", "Two sides are 7 and 6. Can the third be 13? Can it be 10?", "13 no: it lies flat. 10 yes.", undefined, after(triangleABC({ sides: [10, 7, 6], says: ["10", "7", "6"] }))),
        idea("The side rule", r`|b - c| < a < b + c`, ["Add the two short ones. They must beat the long one.", "Equal is not enough: it lies flat.", "The bigger side faces the bigger angle."], triangleABC({ sides: [10, 7, 6], says: ["a", "b", "c"] })),
        q("1f4dfbfe-7b03-44fb-a8ea-f7d482e49ada", { faster: "Only add the two small ones: 2 + 3 < 6." }),
        q("fdb6da78-a951-4091-90a9-072001b061c1", { faster: "Move the minus across: each one says two sides beat the third." }),
        q("e98b79cb-cb10-49be-863f-a68ed7d9f443", { trap: "Do not stop at one bracket. There are three, and each is negative.", faster: "Put 3, 4, 5: (−6)(−4)(−2) = −48." }),
      ],
      build: [
        ask("Half the longest", "The right angle is at A. D is the midpoint of BC = 10. How long is AD?", "5. The circle around the triangle has its middle at D.", undefined, after(triangleCircle([10, 8, 6], "around", "5"))),
        q("63fa8ac7-486b-49e1-b292-4a1f4eeb76a9", after(triangleCircle([13, 12, 5], "around", "6.5")), { trap: "6.5 is half of AC. Double it before you square.", faster: r`$AB^2 + BC^2 = AC^2 = 13^2$.` }),
        idea("Length of a median", r`AB^2 + AC^2 = 2(AD^2 + BD^2)`, ["D is the midpoint, so BD is HALF of BC.", "Three medians squared = ¾ of the three sides squared.", "Three medians together are less than the perimeter."], triangleABC({ sides: [14, 11, 9], says: ["", "b", "c"], foot: "median", footSays: ["½a", "½a", "m"] })),
        q("84e2a092-f4bb-4cfb-8158-0fa46724a32c", after(triangleABC({ sides: [10, 10, 10], says: ["", "2", "2"], foot: "median", footSays: ["1", "1", "√3"] })), { faster: "Equal sides of 2: medians 3 × 1.73 = 5.2, perimeter 6." }),
        q("4e114854-4561-437d-b6a3-4a951df76fb5", after(triangleABC({ sides: [16, 20, 12], says: ["", "20", "12"], names: ["A", "C", "B"], foot: "median", footSays: ["8", "8", ""], footName: "P", right: true })), { trap: "PC is half of BC. Subtract the two Pythagoras lines.", faster: "20 is the longest side: try 12, 16, 20. Then 12² + 8² = 208 fits." }),
      ],
      exam: [
        q("ee4ed766-6920-4f74-8372-20d48d9f786c", after(triangleABC({ sides: [14, 11, 9], says: ["", "b", "c"], foot: "median", footSays: ["", "", "m"] })), { trap: "Statement 1 prints the true rule backwards. Two sides are MORE than twice the median." }),
        q("069f75de-60d0-4617-976d-cc66c25e48b2", after(triangleABC({ sides: [3 * Math.sqrt(15), Math.sqrt(156), Math.sqrt(21)], right: true, foot: 1 / 3, footName: "M", footSays: ["t", "2t", ""] })), { trap: "BM is one third of BC and BN is two thirds.", faster: r`Take $BM = t$: $81 - 36 = 3t^2$, so $t^2 = 15$ and $AC^2 = 36 + 8t^2$.` }),
        q("125bd746-da94-4db9-8300-0f285fc0be05", { trap: "Statement 2 is true only when P and Q are midpoints. Here they are any points." }),
        q("e9839217-b0fd-4897-a93a-9bf1292c514d", { faster: r`$\frac34(1 + \frac94 + \frac{81}{16})$: the top is $3 \times 133 = 399$.` }),
        q("46d36cda-94ff-460b-a46f-d8085d393247", after(triangleABC({ sides: [16, 10, Math.sqrt(228)], foot: "altitude" })), { faster: r`Take $BC = 4$: $AB^2 - AC^2 = 9 - 1 = 8$, which is half of 16.` }),
        challenge("b9e9dbab-93e9-41e1-b1a2-9ddd1db7df2c", { faster: r`$AB^2 - AC^2 = BD^2 - CD^2$ becomes $pq = BC \times r$.` }),
      ],
      close: [
        wrong("Whole base in the rule", r`$AB^2 + AC^2 = 2(AD^2 + BC^2)$`, "Use BD, half of BC.", triangleABC({ sides: [14, 11, 9], says: ["", "b", "c"], foot: "median", footSays: ["½a", "½a", "m"] })),
        recap("Two short sides must beat the long one.", "Right triangle: middle line is half the longest side.", "Median: AB² + AC² = 2(AD² + BD²).", "Height: AB² − AC² = BD² − DC²."),
        ...homework("9f9dcef6-419f-4653-8d8f-fc4656d99fc3", "25d3f4f8-ed6b-40eb-87e2-26d023e0a0d4", "9ddbb67f-da98-4ab3-83f2-0fa71b8a1480", "34d777d2-3e38-41a9-bdc6-a5c344a48b38"),
      ],
    },
    {
      title: "Centres, circles, sine and cosine",
      goal: "Know the four centres, the two circles, and find a side from an angle.",
      recall: [
        ask("Known sines", "sin 30°, sin 60°, cos 60°?", r`$\frac12, \frac{\sqrt3}{2}, \frac12$.`),
        ask("Circle around", "Right triangle, longest side 20. Radius of the circle around it?", "10. The longest side is the diameter.", undefined, after(triangleCircle([20, 16, 12], "around", "10"))),
      ],
      basic: [
        ask("Same distance", "Three houses make a triangle. Where do you put a tower the same distance from all three?", "At the middle of the circle through the three houses.", undefined, after(triangleCircle([14, 13, 11], "around", "R"))),
        idea("Four centres", undefined, ["Centroid: medians meet, cut 2 : 1. Always inside.", "Incentre: angle bisectors meet. Always inside.", "Circumcentre: middle of the circle around. Can be outside.", "Orthocentre: heights meet. Can be outside."], triangleCircle([14, 13, 11], "around", "R")),
        q("379f6964-190f-4a3c-9554-901cb0556266", after(triangleABC({ sides: [4, 5, 3], right: true })), { trap: "Two of the heights are the short sides. They meet at the right angle, ON the triangle." }),
        q("8aebfbe5-eb73-4af6-977c-b39216606e28", { faster: "Statement 1 is false for a wide triangle. That leaves two options, and 4 is false." }),
        q("4305f0f3-f358-41de-96f8-a7e7adba4609", { trap: "The statements look needed, but AC = 20 is already the diameter." }),
      ],
      build: [
        ask("Circle inside", "Right triangle 5, 12, 13. From the right angle the circle takes r off each short side. Find r.", "(5 − r) + (12 − r) = 13, so r = 2.", undefined, after(triangleCircle([12, 13, 5], "inside", "r"))),
        idea("Two radii", r`r = \frac{a + b - c}{2} \qquad R = \frac{c}{2}`, ["Right triangle only, c the longest.", "Equal sides: R = 2r.", "Any triangle: r = area ÷ half the perimeter."], triangleCircle([12, 13, 5], "inside", "r")),
        q("391c6535-7afa-4f53-a79e-42abd38ac897", after(triangleCircle([12, 13, 5], "inside", "2")), { trap: "5 + 12 − 13 = 4 is the diameter. Halve it." }),
        q("819651b0-7499-47fd-a8f8-af3ba2ceec8e", after(triangleCircle([12, 12, 12], "around", "R")), { trap: "For equal sides the centroid is the middle of the circle, so d is the radius." }),
        idea("Sine rule", r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`, ["Sides go as the sines, not as the angles.", "30°, 60°, 90°: sides 1 : √3 : 2."], triangleCircle([14, 13, 11], "around", "R")),
      ],
      exam: [
        q("9ba93115-33cd-4cfa-957c-0311a0437af9", { trap: "The rule has 2R = 20, not 10.", faster: r`$20 \times \frac12$.` }),
        q("355f7dbf-8e56-455d-9afb-8a922fff0a47", { trap: "Angles 1 : 1 : 4 do not give sides 1 : 1 : 4.", faster: r`Angles 30, 30, 120: sides $1 : 1 : \sqrt3$. So $k = \frac{2 + \sqrt3}{\sqrt3}$.` }),
        idea("Cosine rule", r`a^2 = b^2 + c^2 - 2bc\cos A`, ["A = 60°: take away bc.", "A = 120°: add bc.", "A = 90°: Pythagoras."], triangleABC({ sides: [7, 8, 5], says: ["a", "b", "c"] })),
        q("072819de-211d-420a-8b20-d2c92a585333", { trap: "cos 60° is a half, so 2bc becomes bc.", faster: "Equal sides of 1: 1 + 1 − 1 = 1. That removes the double." }),
        q("e5c21bb0-d1f1-4002-942d-a36373ef1dce", after(triangleABC({ sides: [3, 3, 3], says: ["", "3", "3"], foot: 1 / 3, footSays: ["1", "2", "√7"] })), { faster: r`Side 3, BD 1, angle 60°: $9 + 1 - 3 = 7$.` }),
        challenge("82476d69-d735-4b76-8105-02e2faa4c111", { faster: r`The two small areas add to 30: $\frac12 CD(5 \sin 30^\circ + 12 \sin 60^\circ) = 30$.` }),
      ],
      close: [
        wrong("Angles are not sides", "Angles 1 : 2 : 3, so sides 1 : 2 : 3", "Angles 30°, 60°, 90°, so sides 1 : √3 : 2.", triangleABC({ sides: [2, Math.sqrt(3), 1], says: ["2", "√3", "1"], right: true })),
        recap("Centroid and incentre are always inside.", "Right triangle: R = c/2, r = (a + b − c)/2.", "Sides go as sines.", "60°: take away bc. 120°: add bc."),
        ...homework("702b91cd-3289-4c7e-b5e1-ae983b13a6df", "32e236ee-e135-4eab-a24b-8252eec78ea1", "c26beb6f-7a2c-43b2-b0ee-4c40c2bc4c18", "2570ea12-74ab-4bc4-9c4d-66cc7dd62c63"),
      ],
    },
  ],
);
