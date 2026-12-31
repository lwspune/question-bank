import { box, circle, figure, line, poly, rightAngle, squares, words } from "../figures";
import { glide, sight, triangle } from "../geometry";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
/** The three angles whose ratios are asked, side by side; the ones that are known are filled in. */
const table = (mark?: (a: number, d: number) => boolean) =>
  squares({ across: ["0°", "30°", "45°", "60°", "90°"], down: ["sin", "cos", "tan"], shade: mark, inside: (a, d) => [["0", "1/2", "1/√2", "√3/2", "1"], ["1", "√3/2", "1/√2", "1/2", "0"], ["0", "1/√3", "1", "√3", "none"]][d][a] });
/** Two upright things a known way apart, and the line between their tops. */
const pair = (short: number, tall: number, apart: number, rise: string) => {
  const k = Math.min(170 / tall, 340 / apart);
  const [x0, x1, ground] = [60, 60 + apart * k, 192];
  const top0 = ground - short * k;
  const top1 = ground - tall * k;
  return figure(
    `Two upright things ${short} and ${tall} high, ${apart} apart, with a line between their tops.`,
    222,
    line([10, ground], [550, ground]),
    { ...box(x0 - 6, top0, 12, short * k, { fill: 0, step: 1 }), grow: true } as Shape,
    { ...box(x1 - 6, top1, 12, tall * k, { fill: 0, step: 1 }), grow: true } as Shape,
    line([x0, top0], [x1, top0], { dashed: true, step: 2 }),
    line([x0, top0], [x1, top1], { step: 3 }),
    words(x0 - 12, Math.min((ground + top0) / 2, ground - 14), `${short}`, { side: "end", bold: true }),
    words(x1 + 14, Math.min(ground - (short * k) / 2, ground - 14), `${tall}`, { side: "start", bold: true }),
    words((x0 + x1) / 2, 208, `${apart}`, { bold: true }),
    rise ? words(x1 + 14, Math.min((top0 + top1) / 2, ground - (short * k) / 2 - 24), rise, { side: "start", step: 3 }) : [],
  );
};
/** A pole on top of a building, both seen from one point. */
const flag = (low: number, high: number, says: [building: string, pole: string, away: string]) => {
  const tan = (d: number) => Math.tan((d * Math.PI) / 180);
  const away = Math.min(300, 176 / tan(high));
  const [x, ground] = [90, 192];
  const [mid, top] = [ground - away * tan(low), ground - away * tan(high)];
  return figure(
    `A ${says[1]} on a ${says[0]}, seen from one point at ${low} and ${high} degrees.`,
    222,
    line([10, ground], [550, ground]),
    { ...box(x + away, mid, 60, ground - mid, { fill: 0, step: 1 }), grow: true } as Shape,
    { ...box(x + away, top, 10, mid - top, { fill: 1, step: 2 }), grow: true } as Shape,
    line([x, ground], [x + away, mid], { step: 3 }),
    line([x, ground], [x + away, top], { step: 4 }),
    words(x + away + 74, (mid + ground) / 2, says[0], { side: "start", bold: true, step: 1 }),
    words(x + away + 24, (mid + top) / 2, says[1], { side: "start", bold: true, step: 2 }),
    words(x - 10, ground - 40, `${low}°`, { side: "end", step: 3 }),
    words(x - 10, ground - 66, `${high}°`, { side: "end", step: 4 }),
    says[2] ? words(x + away / 2, 208, says[2], { bold: true }) : [],
  );
};
/** A cloud and its reflection, seen from a point above a lake. */
const lake = figure(
  "A cloud H above a lake and its reflection as far below it, seen from a point h above the water.",
  234,
  line([10, 120], [550, 120]),
  words(540, 136, "water", { side: "end" }),
  line([60, 92], [60, 120], { step: 1 }),
  words(48, 106, "h", { side: "end", bold: true, step: 1 }),
  line([60, 92], [300, 92], { dashed: true, step: 1 }),
  circle(300, 26, 12, { fill: 1, step: 2 }),
  line([60, 92], [300, 26], { step: 2 }),
  circle(300, 214, 12, { fill: 2, step: 3 }),
  line([60, 92], [300, 214], { dashed: true, step: 3 }),
  line([300, 38], [300, 202], { step: 3 }),
  words(322, 60, "H − h", { side: "start", bold: true, step: 2 }),
  words(322, 176, "H + h", { side: "start", bold: true, step: 3 }),
);
/** An aeroplane flying level, seen at two angles. */
const plane = figure(
  "An aeroplane flies level from where it is seen at 60 degrees to where it is seen at 30 degrees.",
  196,
  line([10, 166], [550, 166]),
  line([40, 166], [121, 26], { step: 1 }),
  words(110, 150, "60°", { side: "start", step: 1 }),
  line([40, 166], [282.5, 26], { step: 3 }),
  words(200, 104, "30°", { side: "start", step: 3 }),
  glide([-161.5, 0], poly([[296, 26], [262, 16], [268, 26], [262, 36]], { fill: 0, step: 2 })),
  line([121, 26], [262, 26], { dashed: true, step: 3 }),
  words(330, 90, "1 km up", { side: "start", bold: true }),
);
const slant = (deg: number, across: string, up: string, long: string, says?: string) => triangle(deg, [across, up, long], says);

/** AFCAT Heights and Distances. From /notes/afcat-maths/heights-and-distances, shortened. */
export const AFCAT_HEIGHTS = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Heights and Distances", slug: "afcat-heights" },
  [
    {
      title: "Sine, cosine and tangent",
      goal: "Name the three ratios and know their values at 30, 45 and 60.",
      recall: [
        ask("Pythagoras", "Sides 5 and 12 at a right angle. The long side?", "13.", undefined, after(slant(22.62, "12", "5", "13", ""))),
        ask("Third angle", "A right triangle has a 30° angle. The other one?", "60°.", undefined, slant(30, "", "", "")),
      ],
      basic: [
        ask("Same shape", "Two ramps at 30°, one twice as long. Is height ÷ length the same?", "Yes, both are half.", "The angle fixes the ratio.", slant(30, "", "1", "2")),
        idea("Three ratios", r`\sin\theta = \frac{\text{up}}{\text{slant}} \quad \cos\theta = \frac{\text{across}}{\text{slant}} \quad \tan\theta = \frac{\text{up}}{\text{across}}`, ["Up: opposite the angle.", "Slant: opposite the right angle.", "tan = sin ÷ cos."], slant(35, "across", "up", "slant", "θ")),
        idea("Values", undefined, ["sin goes up, cos is the same list backwards.", "45°: across = up, so tan is 1.", "tan 30° and tan 60° multiply to 1."], table()),
        q("b307870d-37aa-468e-83c9-8e015c20875e", slant(60, "1", "√3", "2")),
        q("359e3229-c480-40a4-844e-438c15847097", slant(45, "1", "1", "√2")),
        q("6f9c6db5-5151-4c69-9653-01a2b2e2c6d8", slant(60, "1", "√3", "2")),
        q("65faa3bb-b179-4f24-aa4e-c6d13b026bc0", after(slant(45, "1", "1", "√2"))),
        q("202d12af-6e4b-4163-ab13-a58746412ad8", after(slant(60, "1", "√3", "2"))),
      ],
      build: [
        ask("Turn over", "sin 30° is ½. What is 1 ÷ sin 30°?", "2.", "It has its own name: cosec 30°.", slant(30, "√3", "1", "2")),
        idea("Turned over", r`\operatorname{cosec} = \frac1{\sin} \quad \sec = \frac1{\cos} \quad \cot = \frac1{\tan}`, ["Find the first ratio, then turn it over.", "cosec goes with sin, sec goes with cos."], table()),
        q("ff5c3ebb-4038-4fbc-9bb8-f34fcc89c71d"),
        q("4897a8d7-a6ec-4feb-8183-1d76074d5e81"),
        q("243ff0fa-0827-46b6-9821-d7093d30ec2f"),
        q("73d1b601-00ad-4201-82c1-8859e5532446", after(slant(22.62, "12", "5", "13", "θ"))),
        q("ca377077-7664-4290-bbe1-9f7690a8dd0b", table((a, d) => d === 2 && (a === 1 || a === 3))),
        q("bc2b7aae-ae5c-49bd-ac78-02870fc9ab0d"),
      ],
      exam: [
        ask("Other corner", "For the 30° corner the up side is 1. Seen from the 60° corner, what is that side?", "The across side.", "So sin 30° = cos 60°.", slant(30, "√3", "1", "2")),
        idea("The two corners", r`\sin(90^\circ - \theta) = \cos\theta \qquad \sin^2\theta + \cos^2\theta = 1`, ["The corners add to 90°.", "One ratio given? Draw the triangle, find all.", "Know 3-4-5, 5-12-13, 8-15-17."], slant(35, "across", "up", "slant", "θ")),
        q("9103c483-0c5d-42d9-b6cb-04c1ebe88273"),
        q("4aa7c82a-ebd5-44d9-bd2b-7009d0af3b13", slant(60, "1", "√3", "2")),
        q("8f102e55-5326-4e7b-956f-b9b822b04437", after(slant(45, "1", "1", "√2"))),
        worked("One gives all", r`$\tan\theta = \frac{8}{15}$. Find $\sin\theta + \cos\theta$.`, ["Up 8, across 15, so slant 17.", r`$\frac{8}{17} + \frac{15}{17}$`], r`$\frac{23}{17}$`, slant(28.07, "15", "8", "17", "θ")),
        q("fed8caf9-789c-4f0a-9aee-32df0aa6815c"),
        challenge("7491ef70-835b-4492-911f-53a1b209540c"),
      ],
      close: [
        wrong("30 or 60?", "sin 30° = √3/2", "30° is the low ramp: sin 30° = 1/2", slant(30, "√3", "1", "2")),
        recap("sin: up ÷ slant. cos: across ÷ slant.", "tan: up ÷ across.", "Turned over: cosec, sec, cot.", "One ratio: draw the triangle."),
        ...homework("49162c99-9a26-4b61-83ee-13f46b6e85f1", "6da29ff0-a232-48f9-a88f-853259278d74", "eeee7d48-311c-4587-9fe6-a206f24a646e"),
      ],
    },
    {
      title: "Looking up: one angle",
      goal: "Find a height, a shadow or a slanting length from one angle.",
      recall: [
        ask("tan", "tan 45° and tan 60°?", "1 and √3.", undefined, after(table((a, d) => d === 2 && (a === 2 || a === 3)))),
        ask("sin", "sin 30° and sin 60°?", "½ and √3/2.", undefined, after(table((a, d) => d === 0 && (a === 1 || a === 3)))),
      ],
      basic: [
        ask("Your shadow", "At what sun angle is your shadow as long as you?", "45°.", "Up = across, so tan is 1.", after(sight("you", [[45, "left", "shadow"]]))),
        idea("Height from the ground", r`\text{height} = \text{distance} \times \tan\theta`, ["Draw it first. Mark the right angle.", "Known across, want up: use tan.", "Shadow: the across side."], sight("height", [[45, "left", "distance"]])),
        q("7c28a2ac-06e9-4d54-aaea-b488964db862"),
        q("5b4a840a-a5f7-4c83-b1da-cfae021f1d7a", sight("h", [[45, "left", "12"]])),
        q("6b696ab2-4992-4618-8a59-a722f45dacb7", sight("h", [[60, "left", "16"]])),
        q("976f2be8-ef92-4ca0-9255-d7a6fd10cbe2", sight("h", [[60, "left", "30"]])),
        q("7b2b06de-842c-4329-bf36-a930abbe0f86", sight("h", [[30, "left", "48"]])),
      ],
      build: [
        ask("Ladder", "A 20 m ladder at 30° to the ground. How high does it reach?", "10 m: half its length.", undefined, slant(30, "", "?", "20")),
        idea("Slanting length known", r`\text{up} = L \sin\theta \qquad \text{across} = L \cos\theta`, ["Ladder, rope, kite string, ramp: the slant side.", "No across side given? Then not tan."], slant(50, "L cos θ", "L sin θ", "L", "θ")),
        q("9b88f574-9b51-415e-b513-244dc0063d4c", slant(60, "", "h", "20")),
        q("443d1c71-e684-44ee-a85a-0659000770a6", slant(60, "", "h", "25")),
        q("4309a39c-8aaf-45dd-9605-98f6ae9d76eb", slant(30, "", "5", "?")),
        q("c1f53cda-a0fb-4ca2-9f28-8f7c89336e6a", slant(45, "", "100", "?")),
      ],
      exam: [
        ask("Broken post", "A post breaks and its top touches the ground. How tall was it?", "Standing part + fallen part.", undefined, slant(30, "", "standing", "fallen")),
        worked("Post", "The top touches the ground 15 m away at 30°. Standing part?", [r`$15 \tan 30^\circ = \frac{15}{\sqrt 3}$`], r`$5\sqrt3$ m, and the fallen part is twice that`, slant(30, "15", "5√3", "10√3")),
        q("a1c13852-3083-421b-a91b-c4176ddf2389", slant(30, "20", "?", "?")),
        q("fbfb99b3-f059-45a8-91e2-5c50fc6d615d", slant(36.87, "20", "h", "", "θ")),
        q("94129b65-bc9d-42a4-ac49-2d956fd8b3ed", sight("1000", [[60, "left", "?"]])),
        challenge("250eaaad-f51a-4270-aeae-38e5bfe1eb98"),
      ],
      close: [
        wrong("Which side?", "20 m ladder at 60°: height 20 × tan 60°", "20 is the slant: 20 × sin 60° = 10√3", slant(60, "", "h", "20")),
        recap("Draw, then name the sides.", "Across known: tan.", "Slant known: sin for up, cos for across.", "Broken post: add both parts."),
        ...homework("3ed2c322-e52c-4d17-b142-37191de3d324"),
      ],
    },
    {
      title: "Looking down, and finding the angle",
      goal: "Use the angle of depression, and work back to an angle.",
      recall: [
        ask("Tower", "30 m away, angle 45°. Height?", "30 m.", undefined, sight("h", [[45, "left", "30"]])),
        ask("Ramp", "Up 1, slant 2. The angle?", "30°.", undefined, after(slant(30, "", "1", "2"))),
      ],
      basic: [
        ask("Two people", "You look down at a boat by 30°. By how much does the boatman look up at you?", "30° too.", "Your level line and the water are parallel.", sight("you", [[30, "right", ""]], "top")),
        idea("Angle of depression", r`\text{depression} = \text{elevation}`, ["It is measured from the level line, not from the wall.", "So put the same angle at the boat.", "Then it is the same as looking up."], sight("cliff", [[30, "right", "distance"]], "top")),
        q("0347da57-844a-4502-885f-4b064e550ae9", sight("100", [[30, "right", "?"]], "top")),
        q("3f40ad74-676b-4d0b-a575-86f730b7111b", sight("h", [[45, "right", "100"]], "top")),
        q("b9095a09-d2c1-4eff-a8a2-b1553357b6ef", sight("h", [[60, "right", "100"]], "top")),
      ],
      build: [
        ask("Two poles", "Poles of 9 m and 16 m. How much higher is one top?", "7 m.", undefined, pair(9, 16, 12, "")),
        idea("From top to top", r`\tan\theta = \frac{\text{rise}}{\text{run}}`, ["Rise: the difference of the heights.", "Run: how far apart they stand.", r`Not a known value? Write $\tan^{-1}$.`], pair(9, 16, 12, "7 more")),
        q("8cd1b6af-a0af-4e83-878c-f4f584a773ee", pair(9, 16, 12, "7 more")),
        q("de36f578-3a2a-43dd-ae45-fdf8e399cfe6"),
        q("970a5c88-5df3-45d9-997d-3103e65439be"),
      ],
      exam: [
        worked("Eye above ground", "A boy 1.5 m tall sees a tower top at 45° from 20 m. Tower height?", ["Above his eye: 20 × tan 45° = 20.", "Add his own height."], "21.5 m", pair(1.5, 21.5, 20, "20 more")),
        ask("Across the street", "From a window 10 m up, the foot of the house opposite is 45° down. How wide is the street?", "10 m.", undefined, sight("10", [[45, "right", "?"]], "top")),
        worked("Down and up", "From that window the top of the house opposite is 60° up. Its height?", [r`Street 10, so above the window: $10\sqrt 3$.`, "Add the 10 below the window."], r`$10(1 + \sqrt 3)$ m`, pair(10, 27.3, 10, "10√3")),
        worked("Speed of a boat", "From a cliff 60 m up, a boat is at 30° and 10 s later at 45°. Speed?", [r`Distances: $60\sqrt3 = 104$ and $60$.`, r`$\frac{104 - 60}{10}$`], "4.4 m/s", sight("60", [[30, "right", "104"], [45, "right", "60"]], "top")),
      ],
      close: [
        wrong("From the level line", "30° down: angle with the cliff is 30°", "30° is from the level line. With the cliff it is 60°", sight("cliff", [[30, "right", ""]], "top")),
        recap("Down angle = up angle.", "Top to top: difference of heights.", "Add the height of the eye."),
        ...homework("e6396c9a-09aa-42d6-ac0e-0b0a0d508687"),
      ],
    },
    {
      title: "Two angles",
      goal: "Two points, two times, a flagstaff, and a cloud in a lake.",
      recall: [
        ask("cot", "Tower h, angle 60°. How far away, in h?", r`$\frac{h}{\sqrt 3}$`, undefined, sight("h", [[60, "left", "?"]])),
        ask("And 30°?", "Same tower at 30°. How far?", r`$h\sqrt 3$: three times as far.`, undefined, after(sight("h", [[30, "left", "√3 h"], [60, "left", "h/√3"]]))),
      ],
      basic: [
        ask("Walk closer", "You walk towards a tower. Does the angle grow or shrink?", "It grows.", undefined, sight("h", [[30, "left", ""], [45, "left", ""], [60, "left", ""]])),
        idea("Same side: subtract", r`d = h(\cot\alpha - \cot\beta)`, ["Write each distance from the foot with h.", "The walk is the difference.", "Two shadows of one pole: the same picture."], sight("h", [[30, "left", "h cot α"], [60, "left", "h cot β"]])),
        q("afe49ab0-2f34-4c61-9fca-b498ff69ace0", sight("h", [[30, "left", "15"], [60, "left", "?"]])),
        q("796a05e8-0c53-431c-9125-8873c8ae2810", sight("h", [[30, "left", ""], [45, "left", ""]])),
        q("84158af8-0a6f-489a-aeae-562895c3109a", sight("h", [[45, "left", "d"], [60, "left", ""]])),
        q("1255ca0f-7d7f-439e-9fcf-72a3b4c532be"),
      ],
      build: [
        ask("Both sides", "A ship on each side of a lighthouse. Add or subtract the distances?", "Add.", undefined, sight("h", [[30, "left", "far"], [45, "right", "near"]], "top")),
        idea("Two sides: add", r`D = h(\cot\alpha + \cot\beta)`, ["The tower stands between the points.", "From the top, the down angles go to the points."], sight("h", [[30, "left", "h cot α"], [45, "right", "h cot β"]])),
        q("94753102-c99a-4ecc-b9b8-309eb24011cc", sight("h", [[30, "left", ""], [45, "right", ""]], "top")),
        q("4c909de7-9711-4e51-bac0-dbe28840be25", sight("50", [[30, "left", ""], [60, "right", ""]])),
        q("c313e96c-73b5-4143-a6c7-6de89c100ebb", sight("45", [[45, "left", ""], [60, "right", ""]], "top")),
        q("dc0eca58-9c26-449d-9fed-729a510c390a", plane),
      ],
      exam: [
        ask("Pole on a roof", "One point, two angles: 45° to the roof, 60° to the tip. What do the two triangles share?", "The distance on the ground.", undefined, flag(45, 60, ["house", "pole", "?"])),
        idea("One distance, two heights", r`H = d \tan\alpha \qquad H + p = d \tan\beta`, ["Subtract to find d, then H.", "Cloud and lake: H − h up, H + h down."], flag(45, 60, ["H", "p", "d"])),
        q("730f2719-dd7f-43fa-89b3-55ca2a3c16c7", flag(45, 60, ["H", "100", ""])),
        worked("Cloud", "From 60 m above a lake a cloud is 30° up, its reflection 60° down. Cloud height?", [r`$\frac{H + 60}{H - 60} = \frac{\sqrt 3}{1/\sqrt 3} = 3$`, r`$H + 60 = 3H - 180$`], "120 m", lake),
        q("a4f6b6d1-b1e0-47f5-b21c-fb1b73dcf539", lake),
        q("bca37c27-872e-4986-8684-97579fbd390d", figure("A balloon of radius r seen from a point on the ground.", 214, line([10, 194], [550, 194]), circle(330, 64, 50, { fill: 1, step: 1 }), line([60, 194], [330, 64], { step: 1 }), line([60, 194], [330 - 50 * Math.sin(0.4487 + 0.1678), 64 - 50 * Math.cos(0.4487 + 0.1678)], { step: 2 }), line([60, 194], [330 + 50 * Math.sin(0.4487 - 0.1678), 64 + 50 * Math.cos(0.4487 - 0.1678)], { step: 2 }), line([330, 64], [330, 14], { step: 1 }), words(394, 64, "radius r", { side: "start", bold: true, step: 1 }), line([330, 114], [330, 194], { dashed: true, step: 3 }), rightAngle([330, 194], [60, 194], [330, 64], { step: 3 }))),
        challenge("9972132d-b4e1-4c43-b88f-eed2cddcf3eb"),
      ],
      close: [
        wrong("Add or subtract?", "Ships on both sides: h cot 30° − h cot 45°", "Both sides: add them", sight("h", [[30, "left", ""], [45, "right", ""]], "top")),
        recap("Same side: subtract.", "Both sides: add.", "Pole on a roof: same distance.", "Reflection: H − h and H + h."),
        ...homework("86abed80-a34c-4860-9f38-b2f945422b3f", "e75c21db-11c9-423f-8adf-933161ee33f9"),
      ],
    },
  ],
);
