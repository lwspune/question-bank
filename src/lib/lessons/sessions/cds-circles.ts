import { inCircle, twoCircles } from "../circleFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const deg = (x: number) => (x * 180) / Math.PI;

/** A chord of a circle with the perpendicular from the centre. `half` and `d` are in units of the radius. */
const chord = (half: number, says: [chord: string, dist: string, radius: string]) => {
  const a = deg(Math.asin(half));
  const d = Math.sqrt(1 - half * half);
  return inCircle({ A: 270 - a, B: 270 + a, M: [0, -d] }, ["AB", "OM", "OA"], { right: ["OMB"], hide: "M", says: [["AB", says[0]], ["MO", says[1]], ["OA", says[2]]].filter(([, t]) => t) as [string, string][] });
};

/** Two parallel chords: half lengths in units of the radius, on one side of the centre or on both. */
const chords = (top: number, low: number, says: [string, string], side: "same" | "opposite") => {
  const a = deg(Math.asin(top));
  const b = deg(Math.asin(low));
  const up = side === "opposite";
  return inCircle(
    { A: up ? 90 + a : 270 - a, B: up ? 90 - a : 270 + a, C: 270 - b, D: 270 + b, P: [0, (up ? 1 : -1) * Math.sqrt(1 - top * top)], Q: [0, -Math.sqrt(1 - low * low)] },
    ["AB", "CD"],
    { dashed: ["OP", "OQ"], hide: up ? "PQ" : "PQO", inward: up ? [] : ["CD"], says: ([["AB", says[0], 0.75], ["CD", says[1], 0.75]] as [string, string, number][]).filter(([, t]) => t) },
  );
};

/** Two tangents from P, with `between` degrees between them. */
const tangents = (between: number, extra: { at?: string; centre?: string; side?: string; radius?: string } = {}) => {
  const half = between / 2;
  return inCircle({ P: [1 / Math.sin((half * Math.PI) / 180), 0], A: 90 - half, B: 270 + half }, ["PA", "PB", "OA", "OB"], {
    right: ["OAP", "OBP"],
    angles: [...(extra.at ? [["APB", extra.at] as [string, string]] : []), ...(extra.centre ? [["AOB", extra.centre] as [string, string]] : [])],
    says: [...(extra.side ? [["PA", extra.side] as [string, string]] : []), ...(extra.radius ? [["OA", extra.radius] as [string, string]] : [])],
  });
};

/** Four sides touching one circle, from the tangent length at each corner A, B, C, D. */
const around = (ends: number[], says: string[]) => {
  let [small, big] = [0.01, 1000];
  for (let i = 0; i < 60; i++) {
    const r = (small + big) / 2;
    if (ends.reduce((sum, t) => sum + Math.atan(t / r), 0) > Math.PI) small = r;
    else big = r;
  }
  const half = ends.map((t) => Math.atan(t / small));
  let turn = Math.PI - half[0];
  const corners = ends.map((t, i): [number, number] => {
    if (i) turn -= half[i - 1] + half[i];
    const far = Math.hypot(1, t / small);
    return [far * Math.cos(turn), far * Math.sin(turn)];
  });
  const [A, B, C, D] = corners;
  return inCircle({ A, B, C, D }, ["AB", "BC", "CD", "DA"], { says: ["AB", "BC", "CD", "DA"].map((s, i) => [s, says[i]] as [string, string]) });
};

/** CDS Circles. From /notes/cds-maths/circles and the past questions. */
export const CDS_CIRCLES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Circles", slug: "cds-circles" },
  [
    {
      title: "Chords and the distance from the centre",
      goal: "Use half the chord, the distance and the radius in one right triangle.",
      recall: [
        ask("Triples", "A right triangle has short sides 5 and 12. Its long side?", "13.", undefined, after(chord(12 / 13, ["24", "5", "13"]))),
        ask("Diameter", "A circle has radius 9 cm. What is its longest chord?", "18 cm.", "The diameter.", after(inCircle({ A: 180, B: 0 }, ["AB"], { says: [["AB", "18"]] }))),
      ],
      basic: [
        ask("Half a chord", "A chord is 16 cm long in a circle of radius 10 cm. How far is it from the centre?", "6 cm.", r`$10^2 - 8^2 = 36$.`, after(chord(0.8, ["16", "6", "10"]))),
        idea("One right triangle", r`r^2 = d^2 + \left(\frac{c}{2}\right)^2`, ["The line from the centre at 90° cuts the chord in half.", "d is the distance, c the chord.", "Longer chord, nearer the centre."], chord(0.8, ["c", "d", "r"])),
        q("4158b9fc-66fb-4502-b64e-2a1ee946ffd8", after(chord(24 / 25, ["48", "?", "25"])), { faster: "7, 24, 25 is a right triangle." }),
        q("c975428d-0c92-4a70-ad33-7b9ae9885c98", after(chord(0.8, ["20", "r − 5", "r"])), { trap: "The leg is r − 5, not 5. The height is outside the triangle." }),
        q("3c7c7bec-2e31-40e0-9aec-8d2fb9253d63", after(chord(20 / 29, ["40", "r − 8", "r"]))),
        q("fcd77cd0-9658-4a13-a913-2f350dbac572", after(inCircle({ A: 210, B: 330, P: 270, C: [0, -0.5] }, ["AB", "AP", "OP", "OA"], { says: [["OA", "14"]] })), { faster: "C is half way, so triangle OAP has three equal sides." }),
      ],
      build: [
        ask("Two chords", "Two parallel chords are 3 cm and 4 cm from the centre. How far apart can they be?", "1 cm or 7 cm.", "Same side: take away. Opposite sides: add.", after(chords(0.8, 0.6, ["", ""], "opposite"))),
        idea("Same side or opposite?", r`\text{gap} = d_1 - d_2 \quad \text{or} \quad d_1 + d_2`, ["Same side of the centre: take away.", "Opposite sides: add.", "If the side is not told, find both."], chords(12 / 13, 5 / 13, ["", ""], "same")),
        q("47b4cfa2-1b85-46e5-8726-fbc9eaae47b9", after(chords(5 / 13, 12 / 13, ["5", "12"], "same")), { trap: "Same side of the diameter: take away, 6 − 2.5." }),
        q("5b2673c0-5f66-44e9-9d1a-5bdb953bc095", after(chords(0.6, 0.8, ["12", "16"], "opposite")), { faster: "6, 8, 10 twice: the distances are 8 and 6." }),
        q("8a0c4669-7917-4d46-8040-30daa6154afb", after(chords(2 / Math.sqrt(29), 5 / Math.sqrt(29), ["4", "10"], "same"))),
        q("1203c71a-c7ff-4638-b0a8-700c0266013e", after(inCircle({ A: 180, B: 0, C: deg(Math.asin(1 / 3)), D: -deg(Math.asin(1 / 3)), P: [Math.sqrt(8) / 3, 0] }, ["AB", "CD"], { hide: "P" }))),
      ],
      exam: [
        q("27472f08-27ae-4906-b0bb-deefd76204a8", after(chords(0.6, 0.8, ["60", "80"], "same")), { faster: "30, 40, 50: the distances 40 and 30 are 10 apart." }),
        q("0b60f4b2-45b7-40b0-ab08-413619fac2b4", after(chords(0.6, 0.8, ["60", "80"], "same")), { trap: "Half the angle goes with half the chord: 30 and 40." }),
        q("80093bb2-6127-49e5-80c9-9e730626491c", after(inCircle({ A: 90, B: 90 + 2 * deg(Math.asin(0.8)), C: 90 - 2 * deg(Math.asin(0.8)) }, ["AB", "AC", "BC"], { says: [["AB", "8"], ["AC", "8"]] }))),
        challenge("c00005b3-f375-4308-b023-688ac96e5e62", after(chords(5 / 13, 12 / 13, ["10", "24"], "opposite"))),
      ],
      close: [
        wrong("Half the chord", r`Chord 10, radius 13: $d^2 = 13^2 - 10^2$`, r`Use half: $d^2 = 13^2 - 5^2$, so $d = 12$.`, chord(5 / 13, ["10", "12", "13"])),
        recap("The line from the centre at 90° halves the chord.", r`$r^2 = d^2 + (c/2)^2$.`, "Same side: take away. Opposite sides: add.", "Learn 3-4-5 and 5-12-13."),
        ...homework("2be7f183-492a-480d-a673-c27ff7af9968", "83762202-146b-4b1b-b8fc-08e30ac56d8e"),
      ],
    },
    {
      title: "Angles in a circle",
      goal: "Use the angle at the centre, the semicircle and the circle through three points.",
      recall: [
        ask("Triangle", "Two angles of a triangle are 50° and 60°. The third?", "70°.", undefined, after(inCircle({ A: 210, B: 330, C: 90 }, ["AB", "BC", "CA"]))),
        ask("Two radii", "O is the centre. A and B are on the circle. What kind of triangle is OAB?", "Two sides are equal.", "Both are radii.", after(inCircle({ A: 200, B: 340 }, ["OA", "OB", "AB"]))),
      ],
      basic: [
        ask("Centre and edge", "A chord makes 80° at the centre. What angle does it make on the big arc?", "40°.", "Half.", after(inCircle({ A: 230, B: 310, C: 90 }, ["OA", "OB", "CA", "CB"], { angles: [["AOB", "80°"], ["ACB", "40°"]] }))),
        idea("Angle at the centre", r`\angle AOB = 2\,\angle ACB`, ["Same arc: the centre gets double.", "Angles on the same side of a chord are equal.", "On a diameter the angle is 90°."], inCircle({ A: 220, B: 320, C: 100 }, ["OA", "OB", "CA", "CB"])),
        q("4fb2efce-25fa-4e6e-a030-8189afacb578", after(inCircle({ A: 117, C: 63, B: 90 }, ["AB", "BC", "OA", "OC"], { angles: [["ABC", "153°"]] })), { trap: "Double of 153° is the outer angle 306°. Take it from 360°." }),
        q("423c1533-811a-42f1-a2d2-1602e84745f3", after(inCircle({ A: 90, B: 210, C: 330, D: 45 }, ["AB", "AC", "BC", "DB", "DC"])), { faster: "Same chord BC, same side: angle BDC = angle BAC." }),
        q("9044fc8b-2148-4602-9c96-0799028fbec2", after(inCircle({ A: 180, B: 0, P: 90, Q: 40 }, ["AB", "OP", "QA", "QP"], { right: ["POB"] })), { faster: "The angle at Q is half of angle AOP, which is 90°." }),
        q("9e422408-d94f-42c8-9a57-9b5f3af622cd", after(inCircle({ A: 180, B: 0, P: deg(Math.atan2(120, 119)) }, ["AB", "PA", "PB"], { right: ["APB"], says: [["AB", "13"]] }))),
      ],
      build: [
        ask("Circle on three points", "A triangle has sides 6, 8 and 10. Where is the centre of the circle through its corners?", "At the middle of the side 10.", "It is a right triangle.", after(inCircle({ A: 180, B: 0, C: deg(Math.atan2(24, -7)) }, ["AB", "AC", "BC"], { right: ["ACB"], says: [["AB", "10"]] }))),
        idea("Circle through the corners", r`R = \frac{\text{long side}}{2}`, ["This is for a right triangle only.", "Three points on a line have no circle.", "Three other points have exactly one."], inCircle({ A: 180, B: 0, C: 70 }, ["AB", "AC", "BC"], { right: ["ACB"] })),
        q("32407f42-c871-4508-8953-45572aa17254", after(inCircle({ A: 180, B: 0, C: 300, D: 120, P: [-0.0001, 0.0001] }, ["AB", "CD", "AD", "AC", "CB", "BD"], { angles: [["PAD", "60°"]], hide: "O" })), { trap: "Angle APD is 60°. The question wants angle BPD." }),
        q("7d9db3ca-97d4-48ca-9f26-2d20ab8b0c0e", after(inCircle({ A: 210, B: 330, C: 90, D: 270 }, ["AB", "CA", "CB", "DA", "DB"], { angles: [["ACB", "60°"], ["ADB", "120°"]] })), { trap: "The small arc gives 120°, the big arc 60°. Read which is asked first." }),
        q("815de069-154d-4de2-8496-117fe3d39262", after(inCircle({ A: 180, B: 0, C: deg(Math.atan2(24, -7)) }, ["AB", "AC", "BC"], { says: [["AB", "15"]] })), { trap: "15 is the diameter. The radius is half of it." }),
        q("5e9120b1-eb29-4cef-8583-496424e114a5", after(inCircle({ A: 210, B: 330, C: 270 }, ["AB", "CA", "CB"]))),
      ],
      exam: [
        q("ac0c48cf-84e1-4f22-9ebc-3dc21e473a53", after(inCircle({ A: 180, C: 0, P: 60 }, ["AC", "PA", "PC"], { right: ["APC"] }))),
        q("a62c62ad-3f80-4b89-bb5d-a7749eb11601", after(inCircle({ A: 180, B: 0, C: 60, D: 120, M: [0, Math.sqrt(3) / 2] }, ["AB", "BC", "CD", "DA", "OM"], { right: ["OMC"] }))),
        challenge("63dead92-1b0d-4015-882d-08d5858cef77", after(inCircle({ A: 90, B: 225.2, C: 314.8 }, ["AB", "AC", "BC", "OA", "OB"], { says: [["OB", "13"]] }))),
      ],
      close: [
        wrong("Obtuse angle", r`$\angle ABC = 130^\circ$, so $\angle AOC = 260^\circ$`, r`260° is the outer angle. $\angle AOC = 360^\circ - 260^\circ = 100^\circ$.`, inCircle({ A: 140, C: 40, B: 90 }, ["AB", "BC", "OA", "OC"], { angles: [["ABC", "130°"], ["AOC", "100°"]] })),
        recap("Centre angle is double the edge angle.", "Angle on a diameter: 90°.", "Right triangle: radius is half the long side.", "Obtuse angle: use the outer angle at the centre."),
        ...homework("f8d57c74-e8c9-44a9-81ea-9ecd61463188"),
        ...homework("b8e657e5-fcf5-484a-82e4-660312d12855"),
        ...homework("c0fd8d8f-2010-4dd3-bb8d-6a82323bca6b", "1b13fa90-2503-4079-84a3-417a3cf3e324"),
        ...homework("f6333d0e-02b8-4cbe-a4c7-e47c58f5f98d"),
      ],
    },
    {
      title: "Tangents and secants",
      goal: "Find tangent lengths and angles, and use the product rule for crossing lines.",
      recall: [
        ask("At the touch point", "What angle is between a tangent and the radius at the touch point?", "90°.", undefined, after(inCircle({ T: 270, A: [-1, -1], B: [1, -1] }, ["AB", "OT"], { right: ["OTB"] }))),
        ask("Four angles", "Three angles of a four-sided figure are 90°, 90° and 60°. The fourth?", "120°.", "They add to 360°.", after(tangents(60, { at: "60°", centre: "120°" }))),
      ],
      basic: [
        ask("Tangent length", "A point is 13 cm from the centre of a circle of radius 5 cm. How long is the tangent?", "12 cm.", r`$13^2 - 5^2 = 144$.`, after(tangents(2 * deg(Math.asin(5 / 13)), { side: "12", radius: "5" }))),
        idea("Two tangents from a point", r`PT = \sqrt{OP^2 - r^2}`, ["Both tangents are equal.", "OP cuts the angle between them in half.", "Angle between tangents + centre angle = 180°."], tangents(60)),
        q("22044f2d-ae39-4203-abc5-dd55f75bd373", after(tangents(60, { at: "60°", radius: "3" })), { trap: "OP halves the 60°. Use 30°, not 60°." }),
        q("d1e83edb-a49a-41c9-a157-d4f125e13e7a", after(inCircle({ P: 270, Q: 342, R: 130, S: [-1, -1], T: [1.1, -1] }, ["ST", "PQ", "OP", "OQ", "RP", "RQ"], { angles: [["TPQ", "36°"]] })), { trap: "90° − 36° = 54° is the angle OPQ. The question wants POQ." }),
        q("fa94d6f6-7839-4ce1-a104-97348cf19434", after(inCircle({ A: [1 / Math.sin((35 * Math.PI) / 180), 0], M: 55, N: 305 }, ["AM", "AN", "OM", "ON"], { right: ["OMA", "ONA"], angles: [["MAN", "70°"], ["MON", "?"]] })), { faster: "Angle MON = 180° − angle A." }),
        q("ca02842f-937b-4641-af4c-19dd43604459", after(around([5, 4, 4, 8], ["9", "8", "12", "13"])), { faster: "9 + 12 = 8 + DA." }),
      ],
      build: [
        ask("Line that cuts", "From P, a line cuts a circle at A and then B. PA is 4 and PB is 9. How long is the tangent?", "6.", r`$PT^2 = 4 \times 9$.`, after(inCircle({ P: [-1.5, 0], A: 180, B: 0, T: deg(Math.acos(-1 / 1.5)) }, ["PB", "PT"]))),
        idea("The product rule", r`PA \times PB = PC \times PD = PT^2`, ["Both lengths start at P.", "PB goes to the far point.", "Inside the circle too: the two parts multiply."], inCircle({ A: 160, B: 340, C: 60, D: 250 }, ["AB", "CD"])),
        q("22f6100d-ece1-4724-86f1-f8f478834eb4", after(inCircle({ M: 233.13, N: 306.87, Q: [0, -0.6] }, ["MN", "OQ", "OM", "ON"], { right: ["OQN"] }))),
        q("d5134fd8-0682-47ec-9fbe-71885b473e7b", after(inCircle({ M: 233.13, N: 306.87, Q: [0, -0.6] }, ["MN", "OQ", "OM", "ON"], { right: ["OQN"], says: [["QO", "6"], ["OM", "10"]] }))),
        q("f39dea31-aa97-4615-ab5b-fb6ded3f5d69", after(inCircle({ M: 233.13, N: 306.87, Q: [0, -0.6], P: [0, -5 / 3] }, ["MN", "PM", "PN", "OM", "OP"], { right: ["OMP"] })), { faster: r`Triangles $PMO$ and $MQO$ have the same shape: $PM = 10 \times 8 \div 6$.` }),
        q("2e842463-4a0f-4981-a255-d6b63bd9af19", after(inCircle({ P: [-1.5, 0], A: 180, B: 0, T: deg(Math.acos(-1 / 1.5)) }, ["PB", "PT"])), { trap: "PB is the whole line from P. Take away PA to get AB." }),
      ],
      exam: [
        q("6da186ef-b547-4f96-bc3d-4035308d0adf", after(inCircle({ A: 233.13, B: 306.87, E: [-0.25, -0.6], C: [-0.0001, 0.0001] }, ["AB", "CE", "CA"], { says: [["EC", "13"], ["CA", "20"]], hide: "O" })), { faster: r`For a point inside: $AE \times EB = r^2 - CE^2$. Here $400 - 169$.` }),
        q("8cd09ce0-7e8e-4f3f-be5c-b6561f9e6d4e"),
        challenge("d02e8f9c-8d3b-4a51-bf2c-f87b6c26403b", after(inCircle({ A: 90, B: 225.2, C: 314.8 }, ["AB", "AC", "BC", "OA", "OB"], { says: [["OB", "13"]] }))),
      ],
      close: [
        wrong("Whole line", r`$PA = 4$, $AB = 5$, so $PT^2 = 4 \times 5$`, r`PB is from P: $4 + 5 = 9$. So $PT^2 = 36$.`, inCircle({ P: [-1.5, 0], A: 180, B: 0, T: deg(Math.acos(-1 / 1.5)) }, ["PB", "PT"])),
        recap("Tangent meets radius at 90°.", "Two tangents from one point are equal.", r`$PA \times PB = PT^2$.`, "Circle inside four sides: opposite sides add the same."),
        ...homework("80e1c0f9-4e46-49a5-a3fd-2a685fcc8f46"),
        ...homework("cfb0e951-7a0d-4eac-974f-05994d95f20a"),
        ...homework("31949398-754a-4b12-8360-4632271bb584"),
      ],
    },
    {
      title: "Two circles",
      goal: "Use touching circles, common tangents and the circles in an angle.",
      recall: [
        ask("Touching outside", "Two circles of radius 5 cm and 3 cm touch outside. How far apart are the centres?", "8 cm.", "Add.", after(twoCircles(5, 3, 8, { says: ["5", "3"] }))),
        ask("Touching inside", "Now the small one touches from inside. How far apart are the centres?", "2 cm.", "Take away.", after(twoCircles(5, 3, 2, { says: ["5", "3"] }))),
      ],
      basic: [
        ask("Three circles", "Three circles touch each other outside. Their radii are 2, 3 and 4. What is the perimeter of the triangle of centres?", "18.", "Each side is the sum of two radii.", after(twoCircles(4, 3, 7, { says: ["4", "3", "7"] }))),
        idea("Radii and centres", r`d = r_1 + r_2 \quad \text{or} \quad r_1 - r_2`, ["Touch outside: add.", "Touch inside: take away.", "Three circles: the radii add to half the perimeter."], twoCircles(6, 3, 9, { says: ["", "", "d"] })),
        q("d06878e0-5c69-403c-8501-be2199f68615", { trap: "The three radii add to half the perimeter, not all of it." }),
        q("206aa3e0-3d32-45dc-8256-f757287bb1ba", after(twoCircles(8, 5, 13, { says: ["8", "5"] })), { faster: "8 + 5 = 13 and 64 + 25 = 89." }),
        q("5639c1c0-3719-4a99-aa5f-b26e6743b7b3", after(twoCircles(9, 4, 13, { tangent: "direct", says: ["9", "4", "13", "?"] })), { faster: "Legs 5 and ?, long side 13: a 5-12-13 triangle." }),
      ],
      build: [
        ask("Which tangent?", "Two circles are apart. Which common tangent goes between the centres?", "The crossing one.", "It is called transverse.", after(twoCircles(3, 2, 8, { tangent: "transverse" }))),
        idea("Common tangents", r`\sqrt{d^2 - (r_1 - r_2)^2} \qquad \sqrt{d^2 - (r_1 + r_2)^2}`, ["Same side of both circles: take the radii away.", "Crossing between them: add the radii.", "d is the distance of the centres."], twoCircles(4, 2, 9, { tangent: "direct" })),
        q("67aac5c0-c9e1-4f91-8cb5-c3dc00aaaf4a", after(twoCircles(5, 4, 9, { says: ["5", "4"] })), { trap: "1 cm is the difference of radii. The question asks diameters." }),
        q("eaed60a7-7c32-4ad3-92ae-b26cafbc358a", after(twoCircles(10, 6, 4, { says: ["10", "6"] })), { faster: "Only 10 and 6 give 100 + 36 = 136." }),
        q("8d42a64f-5673-40a6-b69c-2247a08e68eb", after(twoCircles(4.5, 3.5, 10, { tangent: "transverse", says: ["4.5", "3.5", "10", "?"] })), { trap: "Crossing tangent: add the radii, 8." }),
        q("53bbc551-02eb-4936-9a9e-b5981a274120", after(twoCircles(8, 16, 24, { tangent: "direct", says: ["8", "16", "", "?"] }))),
      ],
      exam: [
        q("e80dd1c3-cd6c-4723-8d33-a0ecc392b223", after(twoCircles(8, 16, 24, { tangent: "direct", says: ["8", "16"] }))),
        q("7c12fb0b-b882-4c66-bfa4-6b7274870ce6", { trap: r`$4(3 - 2\sqrt2)$ is the small radius. Double it.` }),
        challenge("5cdf03da-6c38-464f-9152-e6de12c33998"),
      ],
      close: [
        wrong("Add or take away?", r`Direct tangent: $\sqrt{13^2 - (9+4)^2}$`, r`Direct uses $9 - 4$: $\sqrt{13^2 - 5^2} = 12$.`, twoCircles(9, 4, 13, { tangent: "direct", says: ["9", "4", "13", "12"] })),
        recap("Touch outside: add radii. Inside: take away.", "Direct tangent: difference of radii.", "Transverse tangent: sum of radii.", "Equal circles through each other: chord r√3."),
        ...homework("ca489b98-dd70-4914-9a7c-30205a19b6b6", "8b15ac0b-c165-4d92-bbbf-1f51eef34c78"),
        ...homework("494e86cf-e93a-4999-a516-504bf10dd50c", "721b8e3e-052b-4291-9f8b-db531284cce0"),
        ...homework("ab6d4af0-bfa6-4a0a-9acd-b32c9eb6630d"),
      ],
    },
  ],
);
