import { box, circle, figure, line, poly, words } from "../figures";
import { contact, depthTank, drag, forces, leak, pipe } from "../mechanicsFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

type Ball = { r: number; says: string; soap?: boolean; step?: number };
/** Drops (one skin) and soap bubbles (two skins), radii to scale. */
function balls(list: Ball[]) {
  const most = Math.max(...list.map((b) => b.r));
  const wide = 560 / list.length;
  const shapes = list.flatMap((b, i) => {
    const x = wide * (i + 0.5);
    const size = Math.max(5, (b.r / most) * Math.min(90, wide / 2 - 14));
    const skin = [circle(x, 110, size, { fill: 0, step: b.step })];
    if (b.soap && size > 12) skin.push(circle(x, 110, size - 7, { step: b.step }));
    return [...skin, words(x, 228, b.says, { step: b.step })];
  });
  return figure(`Round ${list.map((b) => (b.soap ? `soap bubble (${b.says})` : `drop (${b.says})`)).join(", ")}, radii to scale.`, 250, shapes);
}

/** Small drops and the one big drop with the same water, radii to scale. `split` puts the big one first. */
function joined(n: number, small: string, big: string, split = false) {
  const shown = Math.min(n, 64);
  const across = Math.ceil(Math.sqrt(shown));
  const rows = Math.ceil(shown / across);
  // The grid stays above the words, and the big drop keeps the same scale.
  const size = Math.min(90 / Math.cbrt(n), (200 / across - 2) / 2);
  const R = size * Math.cbrt(n);
  const [many, one] = split ? [420, 120] : [130, 420];
  const drops = Array.from({ length: shown }, (_, i) =>
    circle(many + (2 * size + 2) * ((i % across) - (across - 1) / 2), 115 + (2 * size + 2) * (Math.floor(i / across) - (rows - 1) / 2), size, { fill: 0, step: split ? 2 : undefined })
  );
  return figure(
    split ? `One drop (${big}) breaks into small drops (${small}), radii to scale.` : `Small drops (${small}) join into one drop (${big}), radii to scale.`,
    260,
    circle(one, 115, R, { fill: 0, step: split ? undefined : 2 }),
    ...drops,
    line([245, 115], [295, 115], { step: 1, ink: 1 }),
    poly([[308, 115], [292, 107], [292, 123]], { fill: 1, step: 1 }),
    words(many, 235, small, { step: split ? 2 : undefined }),
    words(one, 235, big, { step: split ? undefined : 2 })
  );
}

/** Capillary tubes in one dish: [rise in px, inner width in px, words]. The same tube keeps the same width. */
function tubes(list: [rise: number, width: number, says: string][]) {
  const wide = 480 / list.length;
  const shapes = list.flatMap(([rise, width, says], i) => {
    const x = 40 + wide * i + wide * 0.3;
    const top = 220 - rise;
    const bend = Math.min(8, width / 2);
    // Water wets glass, so the surface is a hollow curve: high at the walls, low in the middle.
    const curve = Array.from({ length: 13 }, (_, k): [number, number] => [x - width / 2 + (width * k) / 12, top - bend + 1.8 * bend * (1 - (k / 6 - 1) ** 2)]);
    return [
      poly([[x - width / 2, 220], ...curve, [x + width / 2, 220]], { fill: 0, step: i + 1 }),
      line([x - width / 2, 30], [x - width / 2, 262], { step: i + 1 }),
      line([x + width / 2, 30], [x + width / 2, 262], { step: i + 1 }),
      ...curve.slice(1).map((point, k) => line(curve[k], point, { step: i + 1, ink: 1 })),
      words(x + width / 2 + 12, top, says, { side: "start", step: i + 1 }),
    ];
  });
  return figure(`Capillary tubes in one liquid: ${list.map((t) => t[2]).join("; ")}.`, 285, box(40, 220, 480, 55, { fill: 0 }), ...shapes);
}

/** A full tank with a hole at the bottom: the total pressure is H at the top and 4H at the bottom. */
function drain() {
  return figure(
    "A full tank of height h with a hole at the bottom. Pressure H at the open top, total pressure 4H at the bottom.",
    260,
    box(180, 40, 180, 180, { fill: 0 }),
    line([120, 220], [500, 220]),
    words(270, 20, "top: H"),
    words(270, 195, "bottom: 4H", { step: 1 }),
    line([150, 40], [150, 220], { dashed: true }),
    words(130, 130, "h"),
    line([360, 210], [430, 210], { step: 2, ink: 1 }),
    poly([[445, 210], [430, 203], [430, 217]], { fill: 1, step: 2 }),
    words(465, 190, "v = ?", { step: 2 })
  );
}

/** A ball that falls h through air and reaches the water already at its terminal speed in water. */
function intoWater() {
  return figure(
    "A ball falls a height h through air and enters a tank of water at its terminal speed in water.",
    290,
    box(140, 180, 280, 95, { fill: 0 }),
    circle(280, 30, 14, { fill: 2 }),
    line([280, 50], [280, 160], { dashed: true, step: 1 }),
    words(300, 105, "h", { side: "start", step: 1 }),
    circle(280, 180, 14, { fill: 2, step: 2 }),
    words(310, 158, "terminal speed", { side: "start", step: 2 }),
    words(280, 245, "water")
  );
}

/** A soap film seen from the side: a front face and a back face. */
function faces() {
  return figure(
    "A soap film on a wire frame seen from the side: it has a front face and a back face.",
    190,
    box(262, 20, 36, 140, { fill: 0 }),
    circle(280, 20, 7, { fill: 2 }),
    circle(280, 160, 7, { fill: 2 }),
    words(160, 90, "face 1", { step: 1 }),
    line([205, 90], [262, 90], { step: 1, ink: 1 }),
    words(400, 90, "face 2", { step: 2 }),
    line([298, 90], [355, 90], { step: 2, ink: 1 })
  );
}

/** A film pulling a wire of length L with both faces. */
function pullLine() {
  return figure(
    "A film on a frame pulls its sliding wire, one pull from each face.",
    230,
    box(90, 40, 220, 150, { fill: 0 }),
    line([80, 40], [420, 40]),
    line([80, 190], [420, 190]),
    line([310, 28], [310, 202], { ink: 0 }),
    line([310, 95], [240, 95], { step: 1, ink: 1 }),
    poly([[230, 95], [245, 88], [245, 102]], { fill: 1, step: 1 }),
    line([310, 140], [240, 140], { step: 2, ink: 1 }),
    poly([[230, 140], [245, 133], [245, 147]], { fill: 1, step: 2 }),
    words(170, 95, "T L", { step: 1 }),
    words(170, 140, "T L", { step: 2 }),
    words(380, 115, "length L")
  );
}

/** A square film: each side is pulled by both faces. */
function squareFrame() {
  const arrow = (from: [number, number], to: [number, number], head: [number, number][], step: number) => [line(from, to, { step, ink: 1 }), poly(head, { fill: 1, step })];
  return figure(
    "A square soap film of side L: the film pulls inward on every side with force 2TL.",
    300,
    box(190, 60, 180, 180, { fill: 0 }),
    ...arrow([280, 60], [280, 105], [[280, 115], [273, 100], [287, 100]], 1),
    ...arrow([370, 150], [325, 150], [[315, 150], [330, 143], [330, 157]], 2),
    ...arrow([280, 240], [280, 195], [[280, 185], [273, 200], [287, 200]], 3),
    ...arrow([190, 150], [235, 150], [[245, 150], [230, 143], [230, 157]], 4),
    words(280, 35, "2TL", { step: 1 }),
    words(420, 150, "2TL", { step: 2 }),
    words(280, 272, "2TL", { step: 3 }),
    words(140, 150, "2TL", { step: 4 })
  );
}

/** A film before and after it is stretched, both to one scale. */
function film(a: [number, number], b: [number, number], says: [string, string]) {
  const k = Math.min(190 / Math.max(a[0], b[0]), 190 / Math.max(a[1], b[1]));
  return figure(
    `A film stretched from ${says[0]} to ${says[1]}, drawn to scale.`,
    260,
    box(140 - (a[0] * k) / 2, 20, a[0] * k, a[1] * k, { fill: 0 }),
    box(410 - (b[0] * k) / 2, 20, b[0] * k, b[1] * k, { fill: 0, step: 1 }),
    words(140, 235, says[0]),
    words(410, 235, says[1], { step: 1 })
  );
}

/** Two long wires with a film between them, then moved 1 mm further apart. */
function wires() {
  return figure(
    "Two wires 10 cm long, 0.5 cm apart, moved 1 mm further apart.",
    230,
    box(60, 50, 340, 80, { fill: 0 }),
    line([60, 50], [400, 50]),
    line([60, 130], [400, 130]),
    box(60, 130, 340, 22, { fill: 1, step: 1 }),
    line([60, 152], [400, 152], { step: 1 }),
    words(230, 25, "10 cm"),
    words(470, 90, "0.5 cm"),
    words(470, 148, "+1 mm", { step: 1 })
  );
}

/** A wire along the middle of a capillary, seen from above: water between two circles. */
function wireInTube() {
  return figure(
    "Looking down the tube: water fills the ring between the tube of radius R and the wire of radius r, and wets both circles.",
    250,
    circle(240, 120, 100, { fill: 0 }),
    circle(240, 120, 34, { fill: 2 }),
    line([240, 120], [340, 120], { step: 1 }),
    line([240, 120], [216, 96], { step: 2 }),
    words(420, 120, "R", { step: 1 }),
    line([345, 120], [405, 120], { dashed: true, step: 1 }),
    words(100, 40, "r", { step: 2 }),
    line([115, 48], [216, 96], { dashed: true, step: 2 })
  );
}

/** A liquid pressed into a thin layer between two glass plates. */
function plates(area: string, force: string) {
  return figure(
    `A thin layer of liquid (${area}) between two glass plates, pulled apart by a force ${force}.`,
    240,
    box(90, 80, 380, 30, { fill: 2 }),
    box(150, 110, 260, 14, { fill: 0 }),
    box(90, 124, 380, 30, { fill: 2 }),
    line([280, 80], [280, 35], { step: 1, ink: 1 }),
    poly([[280, 24], [272, 42], [288, 42]], { fill: 1, step: 1 }),
    line([280, 154], [280, 199], { step: 1, ink: 1 }),
    poly([[280, 210], [272, 192], [288, 192]], { fill: 1, step: 1 }),
    words(330, 36, force, { step: 1 }),
    words(280, 228, area)
  );
}

/** A press: one liquid, a small piston and a large one. */
function press(small: string, large: string) {
  return figure(
    "Two cylinders joined by liquid: a small piston pushed down, a large piston pushed up.",
    260,
    box(100, 110, 60, 110, { fill: 0 }),
    box(330, 110, 160, 110, { fill: 0 }),
    box(160, 190, 170, 30, { fill: 0 }),
    box(100, 96, 60, 14, { fill: 2 }),
    box(330, 96, 160, 14, { fill: 2 }),
    line([130, 40], [130, 90], { step: 1, ink: 1 }),
    poly([[130, 96], [122, 80], [138, 80]], { fill: 1, step: 1 }),
    line([410, 96], [410, 46], { step: 2, ink: 1 }),
    poly([[410, 36], [402, 54], [418, 54]], { fill: 1, step: 2 }),
    words(130, 20, small, { step: 1 }),
    words(410, 16, large, { step: 2 })
  );
}

/** A bubble rising in a lake, its radius doubled at the top. */
function lake(depth: string) {
  return figure(
    "A lake: a bubble of radius r at the bottom grows to radius 2r at the surface.",
    300,
    box(100, 60, 300, 220, { fill: 0 }),
    circle(250, 250, 18, {}),
    circle(250, 96, 36, { step: 1 }),
    words(300, 250, "r"),
    words(320, 96, "2r", { step: 1 }),
    line([440, 60], [440, 280], { dashed: true }),
    words(495, 170, depth)
  );
}

/** Water layers in a river: speed grows with height above the bed. */
function river(low = "slower below", high = "faster above", slow = 100, fast = 240) {
  const head = (x: number, y: number, step: number) => poly([[x, y], [x - 16, y - 8], [x - 16, y + 8]], { fill: 1, step });
  return figure(
    "Layers of a river: the higher layer moves faster than the lower one.",
    250,
    box(40, 30, 480, 190, { fill: 0 }),
    line([40, 220], [520, 220]),
    line([60, 150], [60 + slow, 150], { step: 1, ink: 1 }),
    head(70 + slow, 150, 1),
    line([60, 70], [60 + fast, 70], { step: 2, ink: 1 }),
    head(70 + fast, 70, 2),
    words(160, 180, low, { side: "start", step: 1 }),
    words(160, 105, high, { side: "start", step: 2 }),
    words(280, 238, "river bed")
  );
}

/** MHT-CET Mechanical Properties of Fluids. From the /notes chapter and the past questions. */
export const CET_PHYSICS_MECHANICAL_PROPERTIES_OF_FLUIDS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Mechanical Properties of Fluids", slug: "cet-physics-mechanical-properties-of-fluids" },
  [
    {
      title: "Surface tension: pull and film energy",
      goal: "Use the force along a line, and find the work done on a film or a soap bubble.",
      recall: [
        ask("Force and length", r`A pull of 0.6 N is shared along 3 m of a line. How much on each metre?`, "0.2 N on each metre."),
        ask("Area of a ball", r`What is the surface area of a sphere of radius $R$?`, r`$4\pi R^2$.`),
      ],
      basic: [
        ask("Both sides", "A soap film is stretched on a wire frame. How many surfaces does it have?", "Two: a front face and a back face.", undefined, after(faces())),
        idea("Pull along a line", r`F = T \times L`, [r`$T$ is the force on each metre of the edge, in N/m.`, r`$L$ is the total length of line that touches the liquid.`, "A film has two faces, so count the line twice.", "Surface molecules have more potential energy. In most liquids, T falls on heating."], pullLine()),
        q("8d8875df-727b-4757-901c-7845c18e3b82", after(squareFrame()), { trap: "4TL counts one face only. The frame holds a film with two faces." }),
        q("a7b3bbad-7f8f-430d-9122-76fddb3a198c", tubes([[150, 30, "98 dyne pulls up"]]), { faster: r`Circumference is just $F/T$: $98 \times 10^{-5}$ over $7 \times 10^{-2}$.` }),
        q("9457dee0-4f5b-4a00-b031-ba949b47cbc2", after(forces([[90, 50, "T × 2πR"], [270, 50, "mg"]], { name: "a floating coin" })), { trap: "One water surface meets one rim, 2πR. Counting it twice, as for a film, gives 4T/ρgt." }),
      ],
      build: [
        ask("Make more surface", "A film grows. Where does the work you do go?", "It is stored as surface energy.", undefined, film([3, 2], [6, 3], ["before", "after"])),
        idea("Work on a film", r`W = 2T\,\Delta A`, [r`$\Delta A$ is the growth of one face.`, "Soap film and soap bubble: two faces, so multiply by 2.", "A liquid drop has one face: no 2.", "1 dyne cm = 1 erg."], film([4, 3], [6, 4], ["area A", "area A + ΔA"])),
        q("cf5da82d-f9ea-467f-b04d-e6a2530bbad8", film([5, 4], [7, 8], ["5 cm × 4 cm", "7 cm × 8 cm"])),
        q("a2e1efef-ed31-44a6-b28d-f0296efec6eb", wires(), { faster: r`New area on one face is $0.1 \times 0.001 = 10^{-4}$. Then $W = 2 \times 0.65 \times 10^{-4}$.` }),
      ],
      exam: [
        ask("A bubble from zero", r`How much work is needed to blow a soap bubble of radius $R$?`, r`$8\pi R^2 T$: two faces of $4\pi R^2$ each.`, undefined, balls([{ r: 2, says: "nothing", soap: true }, { r: 60, says: "radius R", soap: true, step: 1 }])),
        idea("Work on a bubble", r`W = 8\pi T\,(R_2^2 - R_1^2)`, [r`$W \propto R^2$ when you start from zero.`, r`Volume $\propto R^3$, so $W \propto V^{2/3}$.`, "Heating usually lowers T, so the work is then a little less."]),
        q("bdb2b601-1ff4-40ff-ac88-233e02fd9c93", balls([{ r: 1, says: "r: 450 erg", soap: true }, { r: 3, says: "3r", soap: true, step: 1 }]), { faster: "Radius ×3 means work ×9. Extra is 8 × 450." }),
        q("ea9329d1-6538-4591-aacb-fbc0c519cfa2", balls([{ r: 1, says: "volume V", soap: true }, { r: 1.26, says: "volume 2V", soap: true, step: 1 }]), { trap: "Work follows area, not volume. Doubling the volume does not double the work.", faster: r`$W \propto V^{2/3}$, so $2^{2/3} = 4^{1/3}$.` }),
        q("b2624de3-ce9b-4009-839a-7f2956da16c4", { trap: "4 times is for the same T. The heated solution has a smaller T." }),
        challenge("742ccd61-4f89-4943-a153-f1c3457f256f", balls([{ r: 1, says: "R² = 1/π", soap: true }, { r: 3, says: "R² = 9/π", soap: true, step: 1 }]), { faster: r`$W = 8\pi T(R_2^2 - R_1^2)$: $\pi R^2$ is 1 then 9.` }),
      ],
      close: [
        wrong("Counting one face", r`$W = 4\pi R^2 T$ for a soap bubble.`, r`A soap bubble has two faces: $W = 8\pi R^2 T$.`, balls([{ r: 5, says: "drop: one face" }, { r: 5, says: "bubble: two", soap: true, step: 1 }])),
        recap("Force is T times the length of line.", "A film or bubble has two faces.", r`Bubble work grows as $R^2$.`, "Heating usually lowers surface tension."),
        ...homework("9cd477a6-5554-4d3b-b531-668e2d949884", "84217925-3a01-4bd9-ba07-0e2ca9181a6d", "cbbf4089-7edd-4d11-938f-5c310e5e9bb0", "1579a759-462f-4fea-8e2e-e786561f59c1", "e369f996-8dac-4642-ae35-11ffd27c2524", "7db7ca5a-e200-4540-9193-3d81c8764ad7"),
      ],
    },
    {
      title: "Drops that split and join",
      goal: "Find the radius, surface energy and work when a drop splits or drops join.",
      recall: [
        ask("Volume of a ball", r`What is the volume of a sphere of radius $R$?`, r`$\frac43\pi R^3$.`),
        ask("A cube root", r`What is $\sqrt[3]{1000}$, and $\sqrt[3]{64}$?`, "10 and 4."),
      ],
      basic: [
        ask("Same water", r`8 small drops of radius $r$ join into one. What is its radius?`, r`$R = 2r$, because $R^3 = 8r^3$.`, undefined, after(joined(8, "8 drops of r", "R = 2r"))),
        idea("Volume stays the same", r`R^3 = R_1^3 + R_2^3 + \cdots, \qquad R = n^{1/3} r`, ["No liquid is lost, so add the volumes.", "Surface area changes. Volume does not."], joined(27, "27 drops of r", "R = 3r")),
        q("1a9204ff-edca-4333-bcb2-1bfdec4db39e", joined(512, "512 drops", "energy E", true), { faster: r`Splitting into $n$ drops multiplies energy by $n^{1/3}$. $512^{1/3} = 8$.` }),
        q("a164526a-2458-4984-96bc-a5fb1ce2993e", after(balls([{ r: 10, says: "big: 10r" }, { r: 1, says: "one small: r", step: 1 }])), { trap: r`This asks ONE small drop against the big one. It is $n^{2/3} = 100$, not $n^{1/3} = 10$.` }),
      ],
      build: [
        ask("More surface", "One drop breaks into many. Is energy given out or taken in?", "Taken in: the total surface grows.", undefined, joined(8, "many", "one", true)),
        idea("Work to split", r`W = 4\pi R^2 T\,(n^{1/3} - 1)`, [r`All droplets together: area $n^{1/3}$ times the big one.`, r`The same as $4\pi R^2 T\left(\frac{R}{r} - 1\right)$.`, "Joining gives out the same energy.", "A soap bubble needs two faces."], joined(16, "droplets", "one drop", true)),
        q("48af1cf6-684e-4c08-9390-031160d8980d", joined(64, "64 droplets", "radius R", true), { trap: "A water drop has one face. Doubling the area change, as for a bubble, gives 24πTR²." }),
        q("92ceb6fb-68b2-4580-adde-765863cea88c", joined(27, "n of radius r", "radius R", true), { faster: r`Put $r = R$: nothing splits, so $W = 0$. Of the two options left, very tiny droplets must need huge energy: only one of them grows as $r \to 0$.` }),
        q("2feb41bf-d347-47e9-af1a-205fdb44563b", balls([{ r: 4, says: "diameter D", soap: true }, { r: 1, says: "64 of D/4", soap: true, step: 1 }]), { trap: "8πTD² is the energy after breaking. Take away the 2πTD² it had at the start." }),
      ],
      exam: [
        ask("Which is bigger?", r`Joining 2 drops, is the new area $2^{2/3}$ times one drop or 2 times?`, r`$2^{2/3}$ times, which is less than 2.`, undefined, balls([{ r: 1, says: "r" }, { r: 1, says: "r" }, { r: 1.26, says: "one drop", step: 1 }])),
        idea("Energy released", r`E\,(n - n^{2/3})`, [r`$E$ is the energy of one small drop.`, r`Big drop energy is $n^{2/3} E$.`, "Released energy can make the drop move."], joined(27, "E each", "big: 9E")),
        q("e886bfc5-1e7b-4dcb-a8e1-2f449a8aa873", joined(2, "2 drops of r", "R"), { trap: r`$(2 - 2^{1/3})$ is the usual slip. The big drop has area $2^{2/3}$.` }),
        q("fd1c9584-6536-442d-9f23-0ec1e6e2b812", after(balls([{ r: 4, says: "radius R" }, { r: 1, says: "n of radius r", step: 1 }])), { faster: r`Loss $3E$: the small drops had $4E$, so $n^{1/3} = 4$ and $R = 4r$. Then $n = 64$, which is $\frac{4R^2}{r^2}$.` }),
        challenge("db256d1d-bbaf-4b81-9399-b792afcae718", undefined, { faster: r`Energy given out is $3TV\left(\frac1r - \frac1R\right)$. Set it to $\frac12\rho V v^2$: $V$ cancels and the number is 6.` }),
      ],
      close: [
        wrong("Wrong power", r`Total energy of $n$ droplets is $n^{2/3}$ times the big one.`, r`It is $n^{1/3}$ times. $n^{2/3}$ is the big drop counted in small drops.`, balls([{ r: 1, says: "one small: E" }, { r: 3, says: "big of 27: 9E", step: 1 }])),
        recap(r`Volume is kept: $R = n^{1/3} r$.`, r`All droplets: $n^{1/3}$ times the energy.`, "Split takes energy, join gives energy.", "Bubbles need a factor 2."),
        ...homework("1ba09a02-47b4-46ff-9e1e-e389c9bb8f0e", "1014a55d-1373-4a9f-928a-9a84a0580704", "55259faa-e664-4561-97d4-8f5b9ac15beb", "8a20e426-0742-466f-b265-74717b4657e7"),
      ],
    },
    {
      title: "Excess pressure in drops and bubbles",
      goal: "Find the extra pressure inside a drop or bubble, and compare two of them.",
      recall: [
        ask("Inside a balloon", "Is the pressure inside a balloon more or less than outside?", "More: the skin squeezes the air."),
        ask("Cube it", r`If radii are $1 : 3$, what is the ratio of volumes?`, r`$1 : 27$.`),
      ],
      basic: [
        ask("One face or two", "A drop and a soap bubble have the same radius and surface tension. Which has more excess pressure?", "The bubble: it has two faces.", undefined, balls([{ r: 60, says: "drop" }, { r: 60, says: "soap bubble", soap: true }])),
        idea("Excess pressure", r`\Delta P_{\text{drop}} = \frac{2T}{r}, \qquad \Delta P_{\text{bubble}} = \frac{4T}{r}`, ["One face: drop, air bubble in water, meniscus.", "Two faces: soap bubble in air.", "The higher pressure is on the inside of the curve.", "Small radius means large excess pressure."], balls([{ r: 3, says: "drop: 2T/r" }, { r: 3, says: "bubble: 4T/r", soap: true, step: 1 }])),
        q("0da9e93c-eaa1-4fd0-a57b-18e43f1ad591", balls([{ r: 2, says: "r = 2 cm, 50 dyne/cm²", soap: true }]), { trap: "Using 2T/r gives 50 dyne/cm. A soap bubble has two faces." }),
        q("cee2f588-5286-4ac9-b20a-af618c2f55ef", tubes([[140, 30, "meniscus, radius r"]])),
        q("0ad22e58-afb1-446e-8839-011c6ce35fa9", balls([{ r: 3, says: "A: 3", soap: true }, { r: 2, says: "B: 2", soap: true }]), { faster: "Pressure goes as 1/r, so just turn the ratio of radii over." }),
      ],
      build: [
        ask("Turn it round", "Excess pressure of A is 3 times that of B. What is the ratio of radii, A to B?", r`$1 : 3$.`, undefined, after(balls([{ r: 1, says: "A: 3ΔP", soap: true }, { r: 3, says: "B: ΔP", soap: true, step: 1 }]))),
        idea("From pressure to volume", r`r \propto \frac{1}{\Delta P}, \qquad V \propto \frac{1}{(\Delta P)^3}`, ["Mass of a drop goes as volume.", "Given total pressures? First take away the pressure outside."], balls([{ r: 2, says: "r, 2ΔP", soap: true }, { r: 4, says: "2r, ΔP", soap: true, step: 1 }])),
        q("2df9292e-9628-40f4-8c4f-2cdbeed71f5a", after(balls([{ r: 1, says: "excess 3", soap: true }, { r: 3, says: "excess 1", soap: true, step: 1 }])), { faster: "Pressure ×3, so volume ÷ 27." }),
        q("8552904c-193c-4388-ba79-3a4130b17fa5", after(balls([{ r: 2, says: "A: 1.01 atm", soap: true }, { r: 1, says: "B: 1.02 atm", soap: true, step: 1 }])), { trap: "101 : 102 uses total pressure. Only the excess, 0.01 and 0.02, sets the radius." }),
        q("d13b82a0-297e-4e94-974d-0191672fa2e7", joined(27, "27 drops, 9 each", "?"), { faster: "27 drops make radius 3 times, so pressure is a third." }),
        q("fe9b52b4-033b-42fc-a9d3-befb77043cdb", { trap: "The bigger excess goes with the smaller bubble, so the pressure fraction flips." }),
      ],
      exam: [
        ask("Two bubbles in vacuum", "Two bubbles join in vacuum, at the same temperature. What stays the same?", "The total of pressure × volume."),
        idea("Joining bubbles, and plates", r`R^2 = a^2 + b^2 \ (\text{vacuum}), \qquad F = \frac{2TA^2}{V}`, [r`In vacuum $PV \propto r^2$, so squares add.`, "A thin layer between plates: t = V/A, F = 2TA/t.", "With outside pressure P, add it to each excess."], plates("area A", "F")),
        q("67f816e2-4449-48a1-a7a5-161881eb80c7", balls([{ r: 3, says: "r₁", soap: true }, { r: 4, says: "r₂", soap: true }, { r: 5, says: "r", soap: true, step: 1 }]), { trap: "Cubes add for drops, not bubbles. No outside pressure is given, so take it as zero: squares add." }),
        q("2ba39ffc-3cfb-4947-b119-e134049f71ff", plates("10 cm²", "F"), { faster: r`$F = \frac{2TA^2}{V} = \frac{2 \times 70 \times 100}{0.01}$ dyne, then ÷ $10^5$ for newton.` }),
        challenge("97184d14-eb96-44dc-a02d-131e1ea82830"),
      ],
      close: [
        wrong("Total pressure ratio", "1.01 atm and 1.02 atm give radii 102 : 101.", "Take away 1 atm first: 0.01 and 0.02, so radii 2 : 1.", balls([{ r: 2, says: "excess 0.01", soap: true }, { r: 1, says: "excess 0.02", soap: true }])),
        recap(r`Drop $2T/r$, soap bubble $4T/r$.`, "Radius goes as 1 over excess pressure.", "Bubbles in vacuum: squares add.", "Plates: F = 2TA²/V."),
        ...homework("130e4e65-d68b-4207-b9ac-c62f6396aafb", "a861acca-dfae-4028-a66d-22e8fa21ee6c", "c1748b40-6e44-4e16-9a14-ddd4aeebaf51", "e3d507a6-5eef-45ac-bfd6-4e28356e7b0f", "1adcefec-8838-4e21-9f3d-8043b3dc1c0f", "44285c7a-2ba0-4488-8028-0feb928cdff8"),
      ],
    },
    {
      title: "Rise of liquid in a capillary",
      goal: "Work out the height, the mass raised, and the angle of contact.",
      recall: [
        ask("Which way", "Water in a thin glass tube: does it rise or fall?", "It rises. The meniscus curves up."),
        ask("Cosine values", r`What are $\cos 0^\circ$ and $\cos 60^\circ$?`, "1 and 0.5."),
      ],
      basic: [
        ask("Thin and thick", "Two glass tubes, one thin and one wide, stand in water. Where is the water higher?", "In the thin tube.", undefined, after(tubes([[60, 44, "wide"], [150, 18, "thin"]]))),
        idea("Height of rise", r`h = \frac{2T\cos\theta}{r\rho g}`, [r`Pull upward: $T\cos\theta \times 2\pi r$.`, r`Same liquid: $h r$ = constant.`, r`$\theta < 90^\circ$ rises, $\theta = 90^\circ$ stays level, $\theta > 90^\circ$ falls.`, r`A detergent lowers $T$ and makes $\theta$ smaller.`], contact(40, "θ")),
        q("00014117-4bbf-4fd1-850c-78ede7f991ce", after(tubes([[150, 20, "area a: h"], [75, 40, "area 4a: ?"]])), { trap: "4 times the area is only 2 times the radius, so h/2, not h/4." }),
        q("952fc1e6-0c29-4b77-a0c8-c9310c02e0c0", after(tubes([[120, 30, "P: 2.4 cm"], [150, 24, "Q: 3 cm"]])), { faster: r`$h \propto 1/d$, so $h = 2.4 \div 0.8 = 3$ cm.` }),
      ],
      build: [
        ask("Same tube, new liquid", "If T and ρ both double, what happens to h?", "Nothing. They cancel.", undefined, after(tubes([[140, 20, "T, ρ"], [140, 20, "2T, 2ρ"]]))),
        idea("Liquid and gravity", r`h \propto \frac{T\cos\theta}{\rho\,g}`, ["Change only what the question changes.", r`$h \propto 1/g$: less gravity, more rise.`, "Free fall: the liquid fills the whole tube.", "Mass raised goes as r, not as h."], tubes([[75, 24, "g"], [150, 24, "g/2"]])),
        q("1352f75b-01ad-4ef8-a7a8-400e5a578647", after(tubes([[135, 24, "A: 9"], [150, 24, "B: 10"]])), { trap: "10 : 9 is B to A. Density divides, so A to B is 6/5 × 3/4." }),
        q("37d26c56-da94-46e4-9039-4ef55ace5f2e", after(tubes([[150, 24, "water 6 cm"], [75, 24, "liquid 3 cm"]])), { faster: "Factors on 6 cm: T ×2, cos ×0.5, ρ ×2 below. Answer 6 × 2 × 0.5 ÷ 2." }),
        q("4ab7ba26-d5a5-47b2-93ff-f7f1b1f0d381", after(tubes([[50, 48, "r: h"], [150, 16, "r/3: 3h"]])), { trap: "The thin tube lifts higher but holds less. Mass goes as r." }),
        q("da7611bd-0b77-41b0-b973-ff272294e525", after(tubes([[75, 24, "8 cm"], [188, 24, "free: 20 cm"]])), { trap: "Without gravity h would be huge. The tube is only 20 cm, so it stops there." }),
      ],
      exam: [
        idea("Angle and other shapes", r`\cos\theta \propto \rho \quad (h,\ r,\ T \text{ same})`, ["Denser liquid needs a larger cos θ, so a smaller angle.", "Wire in the middle: two circles pull.", r`Mine of depth $d$: $g' = g\left(1 - \frac{d}{R}\right)$.`]),
        q("40efbae6-da06-40ef-9be5-dc1799c35edc", tubes([[130, 24, "ρ₁"], [130, 24, "ρ₂"], [130, 24, "ρ₃"]]), { trap: "Bigger density goes with smaller angle: cos θ must be larger." }),
        q("01d364e5-43ec-4d83-8fc9-90c488a2b8fa", after(tubes([[110, 24, "surface: h₁"], [145, 24, "mine: h₂"]])), { faster: r`Inside the Earth $g$ is $g\left(1 - \frac{d}{R}\right)$, and $h$ goes as $1/g$. So just turn that bracket over.` }),
        challenge("97b1c01d-5b99-4a87-869d-ab6015b56e65", wireInTube(), { faster: r`Put $r = 0$: it must give the plain tube, $2T/(R\rho g)$. Only one option does.` }),
      ],
      close: [
        wrong("Mass like height", "Narrow tube: more height, so more water.", "The mass goes as r. A third of the radius lifts a third of the mass.", tubes([[50, 48, "r: h, m"], [150, 16, "r/3: 3h, m/3"]])),
        recap(r`$h = 2T\cos\theta/(r\rho g)$.`, r`$h$ goes as $1/r$, mass as $r$.`, "Weak gravity: higher rise.", r`$\theta = 90^\circ$: no rise.`),
        ...homework("3d51ff4b-8d13-43df-bbce-1b000c164397", "e8110e62-7cc8-499c-9367-bac22968e8a2", "380382da-e4e3-40d3-9e6a-da3d10c672ff", "1a2ac873-2142-48c9-9b1c-6369f7b70510", "aba6fd8c-9513-4365-b4c6-bbaeb6e4e9aa", "61a3b1ed-c71a-4fe7-ae8f-35b807ad8226"),
      ],
    },
    {
      title: "Pressure and flowing liquids",
      goal: "Use pressure with depth, the continuity equation and Bernoulli's theorem.",
      recall: [
        ask("Area of a circle", r`Radius is made 3 times. How many times is the area?`, "9 times."),
        ask("Pressure with depth", "Is water pressure larger near the top or near the bottom of a tank?", "Near the bottom."),
      ],
      basic: [
        ask("Push one end", "A small piston and a large piston hold the same liquid. Which gives the larger force?", "The large one: same pressure on more area.", undefined, after(press("F₁", "F₂"))),
        idea("Pressure in a liquid", r`P = P_0 + \rho g d, \qquad \frac{F_1}{A_1} = \frac{F_2}{A_2}`, [r`Pressure grows with depth $d$.`, "A press passes the pressure on, unchanged.", "Rising bubble, same temperature: PV is constant."], depthTank([[0.3, "P₁"], [0.85, "P₂"]], { h: "d" })),
        q("6422eb7d-d439-43f5-8b0e-edd525a5b4ce", press("F₁, d₁", "F₂, d₂"), { faster: "F₂ is F₁ times a number, and that number is more than 1. Only one option says this." }),
        q("b4c3d2d5-7b55-4c97-8f47-44046aeb2458", lake("d = ?")),
      ],
      build: [
        ask("Squeeze the pipe", "A pipe gets narrow. Does water go faster or slower there?", "Faster: the same water must pass each second.", undefined, after(pipe(3, 1.5))),
        idea("Continuity and Bernoulli", r`A_1 v_1 = A_2 v_2, \qquad P + \tfrac12\rho v^2 + \rho g h = \text{constant}`, ["Rate of flow is Q = Av.", "For a round pipe, use radius squared.", "Level pipe: faster flow has lower pressure."], pipe(3, 1.5, { wide: ["v₁, P₁"], narrow: ["v₂, P₂"] })),
        q("2856ad45-f74a-49c9-b6dc-9332b3348ed6", pipe(3, 1, { wide: ["R, V"], narrow: ["R/3"] }), { trap: "3V scales with radius. The area, so the speed, scales with radius squared." }),
        q("22f481d3-d058-4f13-a569-c0cb3da7735e", { faster: r`$v = Q/(\pi r^2)$ and $\pi$ cancels: $10^{-1} \div 10^{-2}$.` }),
        q("729a1f96-876d-49d7-860c-2ba40d70657d", pipe(3, 1.73, { wide: ["v, P"], narrow: ["3v, ?"] }), { faster: "Speed 3v: v² goes from 1 to 9, change 8. Half of it is 4ρv²." }),
        q("13dd96f4-7ba9-4484-bf34-48091a3bca3c", pipe(1.41, 1, { wide: ["10 cm², 1 m/s"], narrow: ["5 cm²"] })),
      ],
      exam: [
        ask("Hole in a tank", "Water leaves a hole at depth h below the surface. What speed?", r`$\sqrt{2gh}$.`, undefined, leak(10, 5, { height: "H", depth: "h" })),
        idea("Jets from a hole", r`v = \sqrt{2gh} = \sqrt{\frac{2\,\Delta P}{\rho}}`, ["h is measured down from the free surface.", "Use the difference from the outside pressure.", "Deeper hole: faster jet."], leak(10, 2.5, { depth: "h" })),
        q("000b04f2-db2d-45f5-924a-31ac660359ae", drain()),
        q("55e31f3c-e6a9-4fd9-a197-3b15067c492b", { faster: r`Area in = area out: $R^2 v = n r^2 v'$.`, trap: "Turning the areas over gives nr²v/R²: many tiny holes would then slow the water." }),
        challenge("22bef64b-4c2f-4fa2-87f6-9a1c56b76e36", pipe(1.41, 1, { wide: ["10 cm²"], narrow: ["5 cm²"] }), { faster: r`Area halves, so $v_2 = 2v$: $\Delta P = \tfrac32\rho v^2$, so $v = 0.04$ m/s and $Q = 10\ \text{cm}^2 \times v$.`, trap: r`$v = 0.04$ m/s is the speed in the wide end. Times the narrow area gives $2 \times 10^{-5}$.` }),
      ],
      close: [
        wrong("High pressure where narrow", "The pipe squeezes the water, so pressure is high.", "Water speeds up there, so pressure is low.", pipe(3, 1.2, { wide: ["slow, high P"], narrow: ["fast, low P"] })),
        recap(r`$P = P_0 + \rho g d$.`, r`$A v$ is constant.`, "Fast flow, low pressure.", r`Jet speed $\sqrt{2\Delta P/\rho}$.`),
        ...homework("88562106-3ba3-4e8a-bd4a-a90cfcdecca7", "e2f92bbf-2f69-4d25-8298-0cbaa0926f66", "b0afd7d7-b821-4f67-8ed1-428606574927", "47536a34-76b0-4053-9dcf-f04635ed35a9", "d4fa2839-e61c-46c7-b8f3-7ad7c1cc1434", "e9509413-40e2-4b4a-bb2c-613da5f2ba7c"),
      ],
    },
    {
      title: "Viscosity and terminal velocity",
      goal: "Use the viscous force, terminal velocity and Reynolds number.",
      recall: [
        ask("Forces balance", "A body moves at a steady speed. What is the net force on it?", "Zero."),
        ask("Upthrust", "What does upthrust equal?", "The weight of the liquid pushed aside."),
      ],
      basic: [
        ask("Layers", "A river flows faster at the top than at the bed. Does one layer pull the next along the layers or across them?", "Along the layers.", undefined, after(river())),
        idea("Viscosity", r`F = \eta A \frac{dv}{dx}, \qquad R_e = \frac{\rho v d}{\eta}`, ["The force is along the layers: tangential.", "Steady flow from the bed: speed grows with height.", "Critical velocity grows with η, falls with ρ and d."], river("height h: v", "height 2h: 2v", 100, 200)),
        q("22c0e9c2-c4eb-4f87-86f9-66e183ccfff5", after(river("40 cm: 12 cm/s", "90 cm: ?", 100, 225)), { faster: "Speed is proportional to height: 12 × 90/40." }),
        q("761dcdf0-aafd-4ba8-ae01-98e4c45aa766", { trap: "Thick liquids stay smooth longer. Critical velocity rises with η." }),
        q("138e43ad-d2bf-450f-9ff4-a37afb2c0cb6", after(drag({ drag: "viscous", up: "upthrust", weight: "weight", speed: "v constant" })), { trap: "The weight acts down; drag and upthrust act up together." }),
      ],
      build: [
        ask("Steady fall", "A ball falls in glycerine at a steady speed. Is the viscous drag more or less than its weight?", "Less. The upthrust carries part of the weight.", undefined, after(drag({ drag: "drag", up: "upthrust", weight: "weight" }))),
        idea("Terminal velocity", r`v_t = \frac{2r^2(\rho - \sigma) g}{9\eta}`, [r`Drag at this speed: $mg\left(1 - \frac{\sigma}{\rho}\right)$.`, r`$v_t \propto r^2$ for the same material.`, r`$v_t \propto (\rho - \sigma)$ for the same size.`, "A rising ball has drag downward."], drag({ drag: "6πηrv", up: "upthrust" })),
        q("1a102158-fbbc-4fad-889e-9cbc3878daa8", after(drag({ weight: "Mg", drag: "F = ?", up: "Mg/2" })), { faster: r`$mg(1 - \sigma/\rho)$ with $\sigma/\rho = 1/2$.` }),
        q("306d06b3-1488-47dd-a139-a6ca4a3c42d7", after(forces([[90, 60, "upthrust 4W"], [270, 60, "W + drag = 4W"]], { body: "ball" })), { trap: "Drag is upthrust minus weight, 4 − 1 = 3. Not 4." }),
        q("32548bb4-e97a-454c-9483-f262d5cab56a", after(balls([{ r: 2, says: "11.5: radius r₁" }, { r: 2.45, says: "8.5: radius r₂" }])), { trap: "Subtract the liquid's density first: 9 and 6, then take the square root." }),
        q("7feb4bf7-aa4c-4e25-b3d8-dfae8c6c2ab3", after(balls([{ r: 1, says: "M: V" }, { r: 2, says: "8M: nV", step: 1 }])), { trap: "8 times the mass is 2 times the radius, so 4 times the speed, not 8." }),
      ],
      exam: [
        ask("Two drops join", r`Two equal drops join. What is the new radius?`, r`$2^{1/3}$ times the old one.`, undefined, after(joined(2, "2 drops of r", "1.26 r"))),
        idea("Drops that join", r`v = n^{2/3} v_0`, [r`Radius $n^{1/3}$ times, speed goes as radius squared.`, r`In terms of radii: $V\dfrac{R^2}{r^2}$.`, "Given speeds, radius goes as the square root."], joined(8, "8 drops: v₀", "one: 4v₀")),
        q("61ffaba9-db22-4f7f-883d-a9261d47df03", joined(125, "125 drops: 4 cm/s", "?"), { faster: r`125 = 5³, so radius ×5 and speed ×25.` }),
        q("144d2a77-d4af-4e14-9b97-5217ea5fbd8c", after(balls([{ r: 3, says: "speed 9" }, { r: 2, says: "speed 4" }])), { faster: "Radii are √9 : √4 = 3 : 2, so volumes 27 : 8." }),
        challenge("7c6b48f4-b321-41f5-a0a7-917572739c81", intoWater(), { faster: r`$v_t = 20$ m/s first, then $h = v^2/2g$.` }),
      ],
      close: [
        wrong("Speed by volume", "Two drops join, so the speed doubles.", r`Radius is $2^{1/3}$ times and speed is $2^{2/3}$ times.`, joined(2, "2 drops: v", "one: 1.59 v")),
        recap("Viscous drag acts along the layers.", r`$v_t \propto r^2(\rho - \sigma)$.`, r`$n$ drops join: speed $n^{2/3}$ times.`, r`$R_e = \rho v d/\eta$.`),
        ...homework("18cc6ddd-d438-416c-ad2f-3a4083abbb22", "b510345f-7a18-4f1e-a8d2-4b61ac7cf18d", "c43ba272-bd69-4344-bd9d-d645e40fd222", "7be9c204-e2ab-41d8-bc41-47819dc7334e", "52b81081-96e7-4c31-a802-4db6edfd6d85", "1df021d6-ea5e-4b58-bced-dca562d552c8"),
      ],
    },
  ]
);
