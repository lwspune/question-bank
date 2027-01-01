import { box, circle, columns, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

type Pt = [number, number];
const arrow = (from: Pt, to: Pt, step?: number, ink?: number): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (turn: number): Pt => [to[0] - 14 * Math.cos(a + turn), to[1] - 14 * Math.sin(a + turn)];
  return [line(from, to, { step, ink }), line(wing(0.45), to, { step, ink }), line(wing(-0.45), to, { step, ink })];
};

/** Thermometers side by side, each filled to the same level between its ice and steam marks. */
function thermometers(alt: string, list: [name: string, ice: number, steam: number, at: number, says: string][]) {
  return figure(
    alt,
    262,
    list.flatMap(([name, ice, steam, at, says], i): Shape[] => {
      const x = 560 * ((i + 0.5) / list.length);
      const y = (t: number) => 200 - ((t - ice) / (steam - ice)) * 160;
      return [
        { ...box(x - 8, y(at), 16, 212 - y(at), { fill: 0, step: i + 1 }), grow: true } as Shape,
        box(x - 8, 28, 16, 184),
        circle(x, 222, 14, { fill: 0 }),
        line([x - 20, y(ice)], [x - 8, y(ice)]),
        line([x - 20, y(steam)], [x - 8, y(steam)]),
        words(x - 26, y(ice), `${ice}`, { side: "end" }),
        words(x - 26, y(steam), `${steam}`, { side: "end" }),
        words(x + 22, y(at), says, { side: "start", bold: true, step: i + 1 }),
        words(x, 250, name, { bold: true }),
      ];
    }),
  );
}

/** Rods from one wall, lengths to scale; the part gained on heating is drawn much larger than true. */
function rods(alt: string, list: [name: string, length: number, says: string, gain: number, gainSays: string][]) {
  const most = Math.max(...list.map(([, l]) => l));
  return figure(
    alt,
    list.length * 74 + 12,
    line([80, 4], [80, list.length * 74]),
    list.flatMap(([name, l, says, gain, gainSays], i): Shape[] => {
      const y = 34 + i * 74;
      const w = (l / most) * 320;
      return [
        words(68, y, name, { side: "end", bold: true }),
        box(80, y - 14, w, 28, { fill: 0 }),
        words(80 + w / 2, y + 32, says),
        { ...box(80 + w, y - 14, gain, 28, { fill: 1, step: i + 1 }), away: [-gain, 0] } as Shape,
        words(80 + w + gain + 10, y, gainSays, { side: "start", step: i + 1 }),
      ];
    }),
  );
}

/** A square (or the face of a cube) growing on heating; the gain is drawn much larger than true. */
function grows(alt: string, side: string, strip: string, cube = false) {
  const [x, y, s, g] = [150, 60, 150, 34];
  const deep = cube ? 40 : 0;
  return figure(
    alt,
    280,
    box(x, y, s, s, { fill: 0 }),
    cube
      ? [
          poly([[x, y], [x + deep, y - deep], [x + s + deep, y - deep], [x + s, y]]),
          poly([[x + s, y], [x + s + deep, y - deep], [x + s + deep, y + s - deep], [x + s, y + s]]),
        ]
      : [],
    words(x + s / 2, y + s / 2, side, { bold: true }),
    box(x - 0, y + s, s + g, g, { fill: 1, step: 1 }),
    box(x + s + deep, y - deep, g, s + deep, { fill: 1, step: 2 }),
    cube ? poly([[x + deep, y - deep], [x + deep + 18, y - deep - 18], [x + s + deep + 18, y - deep - 18], [x + s + deep, y - deep]], { fill: 1, step: 2 }) : [],
    words(x + s + deep + g + 14, y + s / 2, strip, { side: "start", step: 2 }),
    words(x + s / 2, y + s + g + 22, "gain on heating", { step: 1 }),
  );
}

/** A ball growing on heating; the gain is drawn much larger than true. */
const sphere = figure(
  "An iron sphere of 400 cubic cm growing by 0.72 cubic cm",
  230,
  circle(220, 115, 100, { step: 1, ink: 1 }),
  circle(220, 115, 78, { fill: 0 }),
  words(220, 115, "400 cm³", { bold: true }),
  words(340, 115, "+0.72 cm³", { side: "start", step: 1 }),
);

/** A 40 cm by 5 cm sheet, sides to scale; the gain is drawn much larger than true. */
const sheet = figure(
  "A 40 cm by 5 cm steel sheet gaining 1.4 square cm",
  170,
  box(80, 60, 320, 40, { fill: 0 }),
  words(240, 36, "40 cm"),
  words(66, 80, "5 cm", { side: "end" }),
  box(80, 100, 340, 18, { fill: 1, step: 1 }),
  box(400, 60, 20, 40, { fill: 1, step: 1 }),
  words(240, 146, "gain: 1.4 cm²", { step: 1 }),
);

/** Layers of a wall in series, widths to scale. `temps` stand at the faces, from left to right. */
function slabs(alt: string, layers: [across: number, says: string, under: string][], temps: string[]) {
  const total = layers.reduce((a, [w]) => a + w, 0);
  let x = 70;
  const faces = [x];
  const body = layers.flatMap(([w, says, under], i): Shape[] => {
    const wide = (w / total) * 420;
    const left = x;
    x += wide;
    faces.push(x);
    return [box(left, 50, wide, 100, { fill: i % 2, step: i + 1 }), words(left + wide / 2, 100, says, { bold: true, step: i + 1 }), words(left + wide / 2, 172, under, { step: i + 1 })];
  });
  return figure(
    alt,
    240,
    body,
    temps.map((t, i) => words(faces[i], 30, t, { bold: true })),
    arrow([90, 210], [470, 210], layers.length + 1, 1),
    words(280, 228, "same heat each second", { step: layers.length + 1 }),
  );
}

/** Rods side by side or end to end between a hot and a cold block. */
const twoWays = figure(
  "Two equal rods joined end to end, and then side by side, between the same hot and cold blocks.",
  250,
  box(20, 30, 30, 50, { fill: "red" }),
  box(90 + 360, 30, 30, 50, { fill: "blue" }),
  box(50, 44, 200, 22, { fill: 0, step: 1 }),
  box(250, 44, 200, 22, { fill: 1, step: 1 }),
  words(250, 102, "end to end: R + R", { step: 1 }),
  box(120, 140, 30, 80, { fill: "red", step: 2 }),
  box(350, 140, 30, 80, { fill: "blue", step: 2 }),
  box(150, 148, 200, 22, { fill: 0, step: 2 }),
  box(150, 190, 200, 22, { fill: 1, step: 2 }),
  words(250, 238, "side by side: R / 2", { step: 2 }),
);

/** One cylinder and another with every length doubled. */
const doubled = figure(
  "A rod, and a second rod with twice the length and twice the radius.",
  232,
  box(30, 80, 150, 30, { fill: 0 }),
  words(105, 132, "L, area A"),
  box(230, 65, 300, 60, { fill: 1, step: 1 }),
  words(380, 148, "2L, area 4A", { step: 1 }),
  arrow([40, 45], [170, 45], undefined, 0),
  words(105, 24, "Q"),
  arrow([240, 35], [520, 35], 2, 1),
  words(380, 16, "?", { step: 2, bold: true }),
);

/** Heat falling on a plate: part goes back, part stays, part goes through. */
function plate(alt: string, falls: string, back: string, stays: string, through: string) {
  return figure(
    alt,
    240,
    box(244, 20, 72, 200, { fill: 0 }),
    arrow([40, 60], [242, 100], undefined, 0),
    words(40, 36, falls, { side: "start", bold: true }),
    arrow([242, 112], [60, 168], 1, 1),
    words(40, 196, back, { side: "start", step: 1 }),
    words(280, 120, stays, { bold: true, step: 2 }),
    arrow([318, 120], [500, 150], 3, 1),
    words(330, 190, through, { side: "start", step: 3 }),
  );
}

/** Black body curves from Planck's shape: each peak sits at its wavelength, and a hotter body's curve is higher everywhere. */
function blackBody(alt: string, peaks: [lambda: number, says: string][], to: number, ticks: [number, string][]) {
  const planck = (peak: number) => (x: number) => (x <= 0 ? 0 : (Math.pow(peaks[0][0] / peak, 5) * Math.pow(peak / x, 5) * (Math.exp(4.965) - 1)) / (Math.exp((4.965 * peak) / x) - 1));
  const top = Math.max(...peaks.map(([p]) => Math.pow(peaks[0][0] / p, 5)));
  return graph(alt, {
    from: 0,
    to,
    low: 0,
    high: top * 1.15,
    curves: peaks.map(([p]) => ({ f: planck(p) })),
    dots: peaks.map(([p, says]) => [p, Math.pow(peaks[0][0] / p, 5), says]),
    across: ticks,
  });
}

/** Round hot bodies, radii to scale, standing on one line. */
function balls(alt: string, list: [radius: number, inside: string, under: string][]) {
  const most = Math.max(...list.map(([rad]) => rad));
  const slot = 560 / list.length;
  const big = Math.min(64, slot * 0.36);
  return figure(
    alt,
    250,
    list.flatMap(([rad, inside, under], i): Shape[] => {
      const x = slot * (i + 0.5);
      const R = (rad / most) * big;
      const y = 200 - R;
      const rays = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
        const a = (k * Math.PI) / 4 + Math.PI / 8;
        return line([x + Math.cos(a) * (R + 5), y + Math.sin(a) * (R + 5)], [x + Math.cos(a) * (R + 20), y + Math.sin(a) * (R + 20)], { step: i + 1, ink: 1 });
      });
      return [circle(x, y, R, { fill: i % 2, step: i + 1 }), ...rays, words(x, 20, inside, { bold: true, step: i + 1 }), words(x, 236, under, { step: i + 1 })];
    }),
  );
}

/** Flat black plates, sides to scale. */
function plates(alt: string, list: [across: number, up: number, above: string, under: string][]) {
  const k = 150 / Math.max(...list.map(([a]) => a));
  return figure(
    alt,
    230,
    list.flatMap(([a, u, above, under], i): Shape[] => {
      const x = 560 * ((i + 0.5) / list.length);
      return [
        box(x - (a * k) / 2, 180 - u * k, a * k, u * k, { fill: i % 2, step: i + 1 }),
        words(x, 180 - u * k - 20, above, { bold: true, step: i + 1 }),
        words(x, 206, under, { step: i + 1 }),
      ];
    }),
  );
}

/** A cooling curve of Newton's law: the excess over the room falls by the same ratio in equal times. */
function cooling(alt: string, room: number, start: number, ratio: number, each: number, dots: [number, string][], ticks: [number, string][], roomSays: string) {
  const f = (t: number) => room + (start - room) * Math.pow(ratio, t / each);
  const end = Math.max(...dots.map(([t]) => t)) * 1.12;
  const low = room - (start - room) * 0.15;
  return graph(alt, {
    from: 0,
    to: end,
    low,
    high: start + (start - room) * 0.2,
    curves: [{ f }, { f: () => room, dashed: true }],
    dots: dots.filter(([t]) => t).map(([t, says]) => [t, f(t), says]),
    across: ticks,
    up: [[room, roomSays], ...dots.filter(([t, says]) => !t && says).map(([, says]): [number, string] => [start, says])],
  });
}

/** MHT-CET Physics, Thermal Properties of Matter. From /notes and the past questions. */
export const CET_PHYSICS_THERMAL_PROPERTIES_OF_MATTER = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Thermal Properties of Matter", slug: "cet-physics-thermal-properties-of-matter" },
  [
    {
      title: "Temperature scales and expansion",
      goal: "Change scales, and find how much a rod, sheet or block grows.",
      recall: [
        ask("Ice and steam", "At what readings does water freeze and boil on the Celsius and Fahrenheit scales?", "Celsius: 0 and 100. Fahrenheit: 32 and 212.", undefined, after(thermometers("Celsius and Fahrenheit thermometers filled to the steam mark", [["°C", 0, 100, 100, "100"], ["°F", 32, 212, 212, "212"]]))),
        ask("A small change", "A 2 m rod grows by 2 mm. What fraction of its length is that?", r`$\frac{2}{2000} = 10^{-3}$.`, undefined, rods("A 2 m rod that grows by 2 mm, the growth drawn large", [["rod", 2, "2 m", 30, "2 mm"]])),
      ],
      basic: [
        ask("A rise of 10 °C", "A room warms by 10 °C. By how many degrees Fahrenheit does it warm?", r`$10 \times \frac{9}{5} = 18$ °F.`, undefined, after(thermometers("A 10 degree rise on the Celsius scale beside the same rise of 18 degrees Fahrenheit", [["°C", 20, 30, 30, "+10"], ["°F", 68, 86, 86, "+18"]]))),
        idea("One rise, two scales", r`\frac{C}{5} = \frac{F - 32}{9} = \frac{K - 273}{5}`, ["100 steps of Celsius = 180 steps of Fahrenheit.", "Subtract 32 first, then multiply by 5/9.", "A difference needs no 32."], thermometers("The same water level on a Celsius and a Fahrenheit thermometer, ice and steam marked", [["°C", 0, 100, 40, "40"], ["°F", 32, 212, 104, "104"]])),
        q("381b776f-d8ea-4cd2-bb98-13c09af6dc9d", after(thermometers("Fahrenheit shows 140; the Celsius thermometer beside it shows 60", [["°F", 32, 212, 140, "140"], ["°C", 0, 100, 60, "60"]])), { faster: "Below boiling: 212 − 140 = 72 °F, that is 72 × 5/9 = 40 °C. So 100 − 40 = 60." }),
        q("2ab98627-6ae0-427f-ac68-65b7357afc42", after(thermometers("574 on the Kelvin scale and on the Fahrenheit scale at one level", [["K", 273, 574, 574, "574"], ["°F", 32, 574, 574, "574"]])), { trap: "313 K is only 40 °C, which is 104 °F. The same NUMBER needs a very hot body." }),
        idea("Longer when hot", r`\Delta L = \alpha L \, \Delta T`, [r`$\alpha$ is the growth of each metre for 1 °C.`, "L is the length before heating.", "A rise of 1 °C equals a rise of 1 K."], rods("Two rods of one metal, one twice as long, gain in the ratio one to two", [["1", 1, "L", 25, "ΔL"], ["2", 2, "2L", 50, "2ΔL"]])),
        q("df5fe33c-239f-4165-8403-bd83a5869092", after(rods("A 0.75 m rod heated from 45 to 65 degrees gains 0.30 mm", [["rod", 0.75, "0.75 m, 45 °C", 34, "0.30 mm"]])), { trap: "3 × 10⁻⁴ m is 0.30 mm, not 3.0 mm. Check the power of ten." }),
      ],
      build: [
        ask("A square gets hot", "Each side of a square grows by 1%. By about how much does its area grow?", r`About 2%: $1.01^2 = 1.0201$.`, undefined, after(grows("A square whose two sides grow, adding two thin strips", "A", "2 strips"))),
        idea("Area and volume", r`\Delta A = 2\alpha A \, \Delta T, \qquad \Delta V = 3\alpha V \, \Delta T`, [r`Area coefficient $\beta = 2\alpha$.`, r`Volume coefficient $\gamma = 3\alpha$.`, "A percentage change needs no size at all."], grows("A cube whose faces move out on heating", "V", "3 ways", true)),
        q("705a4f24-238c-41f4-9a54-9a61572d180c", after(sphere), { faster: r`$3\alpha \, \Delta T = 3 \times 12 \times 10^{-6} \times 50 = 0.0018$. Then $0.0018 \times 400 = 0.72$.` }),
        q("250fe793-2f8e-4b61-bdef-cc55b33b16d2", { trap: r`$7.5 \times 10^{-5}$ is $\gamma$, the volume value. The question wants $\alpha = \gamma / 3$.` }),
        q("2f86ef98-ce50-45bc-9729-1a3504a9e054", after(sheet), { trap: r`$7 \times 10^{-5}$ is $\beta = 2\alpha$. Halve it.` }),
      ],
      exam: [
        idea("A gap that never changes", r`\alpha_A L_A = \alpha_B L_B \;\Rightarrow\; \frac{L_A}{L_B} = \frac{\alpha_B}{\alpha_A}`, ["Both rods must gain the SAME length.", "So the longer rod has the smaller α.", "Two rods joined and growing equally: same rule."], rods("A long rod of small alpha and a short rod of large alpha gain the same length", [["A", 3, "longer, small α", 34, "ΔL"], ["B", 2, "shorter, big α", 34, "ΔL"]])),
        q("36e681b7-150b-4d89-8ed0-94358529433a", after(rods("Rod A of 180 cm and rod B of 120 cm gain equally", [["A", 180, "180 cm", 34, "same"], ["B", 120, "120 cm", 34, "same"]])), { faster: "α is 18 : 27 = 2 : 3, so lengths are 3 : 2. Only 180 and 120 fit." }),
        q("f234f588-bf42-4674-9d7c-3683f0bf072a", after(rods("An aluminium rod and a steel rod, each gaining the same length", [["Al", 2, "L₁", 34, "ΔL"], ["steel", 3, "L₂", 34, "ΔL"]])), { trap: r`$\frac{\alpha_2}{\alpha_1}$ is $\frac{L_1}{L_2}$. The question asks for $\frac{L_1}{L_1 + L_2}$.` }),
        challenge("b676154e-9333-48bf-bd54-f51fd4a267cb", after(rods("Rod A gains 0.075, rod B 0.045 and the rod half of each gains 0.060", [["A", 20, "gains 0.075 cm", 75, ""], ["mix", 20, "10 cm + 10 cm", 60, "0.060"], ["B", 20, "gains 0.045 cm", 45, ""]])), { faster: "0.060 is exactly halfway between 0.075 and 0.045, so it is half and half." }),
      ],
      close: [
        wrong("Using α for everything", r`A volume grows by $\alpha V \Delta T$.`, r`Length α, area 2α, volume 3α.`, grows("A cube growing three ways", "V", "3α", true)),
        recap("Scales: C/5 = (F − 32)/9.", "ΔL = αLΔT, with the rise in temperature.", "Area 2α, volume 3α.", "Constant gap: longer rod, smaller α."),
        ...homework("599786f8-821d-4f0c-a367-4e30f6f26539", "f4d10af6-ded8-4f20-9565-8abbb15006a7", "1daae34b-3044-4a46-adb8-82bf7d26594f", "0a38377a-59a8-4025-82db-0c2fd510f6d0", "9497628a-99e4-448b-9af0-b72dcf972318", "ae803c1e-2b2b-46c8-a1f4-d137b26f489a"),
      ],
    },
    {
      title: "Heat, ice and conduction",
      goal: "Balance heat lost and gained, and find how fast heat flows through rods and slabs.",
      recall: [
        ask("Warm some water", r`How many calories raise 100 g of water by 10 °C?`, r`$Q = mc\Delta T = 100 \times 1 \times 10 = 1000$ cal.`, undefined, after(columns(["100 g, +10 °C", [[1000, "1000 cal"]]], ["100 g, +20 °C", [[2000, "2000 cal"]]]))),
        ask("Units", "How many joules are there in 1 cal?", "About 4.2 J."),
      ],
      basic: [
        ask("Both at 0 °C", "Which cools a drink more: 10 g of ice at 0 °C or 10 g of water at 0 °C?", "The ice. It takes 800 cal just to melt.", undefined, after(columns(["melting: water", [[10, "0 cal"]]], ["melting: ice", [[800, "800 cal"]]]))),
        idea("Heat lost = heat gained", r`Q = mc\,\Delta T, \qquad Q = mL`, ["Heat capacity mc: heat to warm the WHOLE body 1 °C.", "Melting uses mL, with no change in temperature.", "For ice, L = 80 cal/g."], columns(["melt 1 g ice", [[80, "80 cal"]]], ["1 g water, +80 °C", [[80, "80 cal"]]])),
        q("9188322e-4565-423c-a995-7d9150655259", { trap: "Specific heat is for 1 g (or 1 kg). Here it is the whole body." }),
        q("7cea066a-609d-4334-b26d-61031137c21a", after(columns(["metal loses 500 K", [[210000, "210 kJ"]]], ["water gains 50 K", [[210000, "210 kJ"]]])), { trap: "100 is the value in cal/K. The question asks J/K, so multiply by 4.2." }),
        q("72eff41a-f534-407f-bb0b-06438993f464", after(columns(["water gives, 40 → 0", [[2400, "2400 cal"]]], ["melt, then warm", [[1200, "1200"], [1200, "1200"]]])), { trap: "Skip the melting and you get 2400 ÷ 75 = 32 °C. That is far too hot: the ice takes 1200 cal first.", faster: "Take melting heat away first, then share the rest over all 75 g of water." }),
      ],
      build: [
        ask("Where does the motion go?", "A bullet stops in a wall. Where does its kinetic energy go?", "Mostly into heat, so the bullet gets hot.", undefined, figure("A bullet stopping in a wall", 150, box(380, 10, 60, 130, { fill: 0 }), box(90, 62, 70, 26, { fill: 1 }), arrow([175, 75], [370, 75], 1, 0), words(270, 50, "v", { bold: true, step: 1 }))),
        q("dd75a5aa-9529-4057-8e49-07ca697751a2", after(columns(["kinetic energy", [[50, "heat"], [50, "lost"]]])), { faster: "s must be below: more specific heat, less rise. Then half of half v² gives v²/4Js." }),
        idea("Heat through a rod", r`\frac{Q}{t} = \frac{KA \, \Delta T}{L} = \frac{\Delta T}{R}, \qquad R = \frac{L}{KA}`, ["K belongs to the material only.", "Thermal resistance R works like electric resistance.", "Heat goes from the hot end to the cold end."], figure("Heat flowing along a rod from a hot block to a cold block", 170, box(30, 30, 60, 100, { fill: "red" }), box(470, 30, 60, 100, { fill: "blue" }), box(90, 62, 380, 36, { fill: 0 }), arrow([110, 80], [450, 80], 1, 1), words(280, 40, "area A"), words(280, 130, "length L"))),
        q("59af47f1-419f-4cf4-a775-5cc8180ae33a", after(figure("A rod with 40 degrees across it passing 1600 cal each second", 130, box(80, 40, 400, 36, { fill: 0 }), words(280, 20, "ΔT = 40 °C"), arrow([110, 58], [450, 58], 1, 1), words(280, 104, "1600 cal/s"))), { trap: "40 is the temperature difference itself. R is ΔT divided by Q/t." }),
        q("0a1e18ca-6e5f-44ff-bff7-7bae68089eda", after(doubled), { trap: "4Q counts only the four times bigger area. The length doubled too." }),
      ],
      exam: [
        idea("Series and parallel", r`R_s = R_1 + R_2, \qquad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2}`, ["End to end: same heat, resistances add.", "Side by side: same ΔT, flows add.", "Same heat: time goes as R."], twoWays),
        q("ec2ce4c6-4df4-4072-9294-047bce633e34", after(columns(["end to end", [[12, "12 s"]]], ["side by side", [[3, "3 s"]]])), { faster: "Two equal rods: side by side has one fourth of the end to end resistance. 12 ÷ 4 = 3 s." }),
        q("7ba7ab98-5880-4a9b-9458-3d6a2484e256", slabs("Two layers, K of thickness x and 2K of thickness 4x", [[1, "K", "x"], [4, "2K", "4x"]], ["T₂", "", "T₁"]), { trap: "Do not average K. Add the resistances: x/KA + 4x/2KA = 3x/KA." }),
        challenge("89964bf7-e59d-4711-ad0f-a6f4740bf26d", after(slabs("Three equal rods 2K, K, 2K with junctions at 2.5T and 1.5T", [[1, "2K", "R"], [1, "K", "2R"], [1, "2K", "R"]], ["3T", "2.5T", "1.5T", "T"])), { faster: "Drops go as resistance, 1 : 2 : 1. So the drop of 2T splits as T/2, T, T/2." }),
      ],
      close: [
        wrong("Forgetting the melting", "Take the average of the two temperatures.", "First take mL for the ice. Then share what is left.", columns(["ice", [[80, "mL first"]]], ["then", [[40, "warming"]]])),
        recap("Heat lost = heat gained.", "Melting: mL, temperature stays.", "R = L/KA. Series adds R.", "All sizes doubled: flow doubles."),
        ...homework("43b08b76-61b5-4401-966f-37f9c2215e25", "9376149b-1b1f-4c28-9e95-8371838ca728", "ec92c7a4-ceb7-46ea-ac10-1f874c743d27", "c5b5f1d6-7894-4b8e-92c6-422deff9c5fa", "1e5ac05d-884e-4f20-a4c4-4faf557002d1", "7257981a-bf1e-4a05-a954-3bb23e4ca4a9"),
      ],
    },
    {
      title: "Black body, Wien and Stefan",
      goal: "Split the heat falling on a surface, and use Wien's law and the fourth power law.",
      recall: [
        ask("In kelvin", "Write 27 °C and 327 °C in kelvin.", "300 K and 600 K.", undefined, thermometers("Celsius and Kelvin marks for ice and steam", [["°C", 0, 100, 27, "27"], ["K", 273, 373, 300, "?"]])),
        ask("Fourth power", r`What are $2^4$, $3^4$ and $4^4$?`, "16, 81 and 256.", undefined, after(columns(["2⁴", [[16, "16"]]], ["3⁴", [[81, "81"]]], ["4⁴", [[256, "256"]]]))),
      ],
      basic: [
        ask("100 J arrive", "100 J falls on a sheet. 20 J bounces back and 70 J stays in it. Where is the rest?", "10 J goes through.", undefined, after(plate("100 J falling: 20 back, 70 stays, 10 through", "100 J", "20 J", "70", "10 J"))),
        idea("Three things can happen", r`a + r + t = 1`, ["a absorbed, r reflected, t transmitted.", "Opaque body: t = 0.", "Perfect black body: a = 1, and emissivity e = 1."], plate("Heat falling on a plate is partly reflected, absorbed and transmitted", "Q", "rQ", "aQ", "tQ")),
        q("f76717d1-ae7f-4be9-8d8f-692bcf8eb90f", after(plate("250 kcal: 42.5 reflected, 192.5 absorbed, 15 transmitted", "250", "42.5", "192.5", "15")), { faster: "t = 1 − 0.77 − 0.17 = 0.06, and 6% of 250 is 15." }),
        q("c11d0b78-6cca-4f7d-bf0a-457e7c663023", after(plate("120 J: 36 reflected, 72 absorbed, 12 transmitted", "120 J", "36 J", "72", "12 J")), { trap: "The area 3 m² is not needed. Do not divide by it." }),
        q("271b9911-b0f7-4629-92fa-12fe517cf044", plate("x joules fall; y joules leave by reflection and transmission", "x", "part of y", "?", "rest of y"), { faster: "Try x = 10, y = 4. Then 6 stays, a = 0.6. Only (x − y)/x gives 0.6." }),
      ],
      build: [
        idea("The black body curve", r`\lambda_m T = b \approx 2.9 \times 10^{-3} \text{ m K}`, ["All wavelengths come out, but not equally.", "The curve has one peak, at λₘ.", "Hotter: higher curve, peak at a shorter λ."], blackBody("Two black body curves: the hotter one is higher and peaks at a shorter wavelength", [[3, "hot"], [4.5, "cooler"]], 12, [[3, "λ₁"], [4.5, "λ₂"]])),
        q("b1364ad3-b2d6-4a9e-9e34-9ee1d411f933", after(blackBody("A black body curve rising to one peak and falling", [[3, "peak"]], 12, [[3, "λₘ"]])), { trap: "The curve is not flat. That is why “same for all wavelengths” is the false one." }),
        q("c60fe66d-8432-4238-b9a7-a8b2d28d1007", after(blackBody("At 1.5 T the peak moves from lambda to two thirds of lambda", [[2, "1.5T"], [3, "T"]], 9, [[2, "2λ/3"], [3, "λ"]])), { trap: "16λ/81 puts a fourth power into Wien's law. There λ goes as 1/T only." }),
        q("bf30e6db-ab09-439d-b53a-e1366772bed7", after(figure("A wavelength line: A peaks at 2 micrometres and B at 6, 4 apart", 150, line([40, 90], [520, 90]), [0, 2, 4, 6, 8].flatMap((v) => [line([60 + v * 55, 82], [60 + v * 55, 98]), words(60 + v * 55, 120, `${v}`)]), words(530, 120, "μm"), circle(170, 90, 9, { fill: 1, step: 1 }), words(170, 56, "A: λ", { bold: true, step: 1 }), circle(390, 90, 9, { fill: 0, step: 2 }), words(390, 56, "B: 3λ", { bold: true, step: 2 }), words(280, 30, "4 μm apart", { step: 2 }))), { trap: "2 μm is the answer for A. A is hotter, so B has the longer wavelength." }),
      ],
      exam: [
        idea("Stefan's law", r`P = e \sigma A T^4`, ["T must be in kelvin.", "Per unit area: E = eσT⁴.", "Compare two cases by ratios. σ cancels."], columns(["T", [[1, "P"]]], ["1.5T", [[5.06, "5P"]]], ["2T", [[16, "16P"]]])),
        q("54e3cdfe-489c-4ee2-ac34-243084c3f9fc", after(columns(["T", [[100, "100"]]], ["1.5T", [[506, "506"]]])), { trap: "New power is about 500% of the old one. The INCREASE is about 400%." }),
        q("bb530272-3524-4ac4-96d9-8514bc54c15c", after(columns(["e = 1", [[3, "T₁⁴ = 3"]]], ["e = 3", [[1, "T₂⁴ = 1"]]])), { faster: "Turn the emissivity ratio 1 : 3 over, then take the fourth root: 3^(1/4) : 1." }),
        challenge("ad7a29a8-8020-4d10-9de5-12ffecd6ce3c", { trap: r`$x = 2$ turns the ratio upside down. A emits better, so A must be cooler.` }),
      ],
      close: [
        wrong("Celsius inside T⁴", r`$\frac{P_2}{P_1} = \left(\frac{527}{127}\right)^4$`, r`Use kelvin: $\left(\frac{800}{400}\right)^4 = 16$.`, columns(["127 °C = 400 K", [[1, "P"]]], ["527 °C = 800 K", [[16, "16P"]]])),
        recap("a + r + t = 1.", "Black body curve: one peak.", "λₘT is constant.", "P goes as T⁴, in kelvin."),
        ...homework("062b94e9-2a7b-4d4e-9162-b4c9b6dd0e71", "e9569e75-e1cf-4851-9f38-4dc39909e895", "618c55ff-ccc0-47e3-8fb8-f2f6b6fc5f0f", "5f0252fd-6d40-4b51-9f38-29c84cdd4289", "45fed45b-2ed2-4f7d-9aa1-8242ef23210c", "9c180ce2-bd51-4d02-90d4-b301bf7302ec"),
      ],
    },
    {
      title: "Stefan's law with size and peak wavelength",
      goal: "Compare bodies that differ in area, temperature, emissivity or peak wavelength.",
      recall: [
        ask("Area of a ball", "A sphere's radius is doubled. Its area becomes how many times?", "4 times.", r`Area $= 4\pi R^2$.`, balls("Two spheres, radius R and 2R", [[1, "R", "area A"], [2, "2R", "?"]])),
        ask("Peak and temperature", "The peak wavelength becomes half. What happens to T?", "T doubles.", undefined, after(blackBody("The peak moves to half the wavelength", [[2, "2T"], [4, "T"]], 11, [[2, "λ/2"], [4, "λ"]]))),
      ],
      basic: [
        ask("Bigger and hotter", "A ball's radius and kelvin temperature are both doubled. Guess: how many times the power?", r`$4 \times 16 = 64$ times.`, undefined, after(balls("A small ball and one of twice the radius and temperature", [[1, "R, T", "P"], [2, "2R, 2T", "64P"]]))),
        idea("Write the ratio", r`\frac{P_2}{P_1} = \frac{e_2}{e_1} \cdot \frac{A_2}{A_1} \cdot \left(\frac{T_2}{T_1}\right)^4`, ["Sphere: A goes as R².", "Rectangle: both sides halved, area one fourth.", "Per unit area: leave A out."], columns(["area, 2R", [[4, "4 times"]]], ["T⁴, 2T", [[16, "16 times"]]], ["power", [[64, "64 times"]]])),
        q("7e349105-d098-4b9c-a004-9d18ebdfbc1f", after(columns(["T, e = 1", [[1, "R"]]], ["3T, e = 0.2", [[16.2, "16.2R"]]])), { trap: "81R forgets the emissivity 0.2." }),
        q("29f7589d-2c0b-4a7e-b4c4-84742adefb0a", after(plates("A plate and one with both sides halved", [[4, 2, "27 °C", "E"], [2, 1, "327 °C", "4E"]])), { trap: "16E forgets the area, and 8E halves it once. Both sides are halved: one fourth." }),
        q("9373e438-b5bd-4d21-8b3d-f64825ae11f9", after(balls("Radius R at T, and radius R/2 at 3T", [[2, "R, T", "E"], [1, "R/2, 3T", "81E/4"]])), { faster: "Half the radius only divides by 4, so 3⁴ = 81 stays on top. Only one option has 81." }),
      ],
      build: [
        idea("Same power, different size", r`R_1^2 T_1^4 = R_2^2 T_2^4 \;\Rightarrow\; \frac{R_1}{R_2} = \left(\frac{T_2}{T_1}\right)^2`, ["The bigger body is the cooler one.", "Take a square root at the end, not a fourth root."], balls("A small hot sphere and a large cool sphere with equal power", [[1, "hot", "P"], [2.2, "cool", "P"]])),
        q("3217dab6-3124-405f-91a3-410d6f3912f7", { trap: r`$\left(\frac{T_1}{T_2}\right)^2$ says the hotter body is bigger. It is the other way.` }),
        q("4d06f8b6-9a6f-4b19-9dc1-ba24187b6bbe", after(balls("The Sun, small and hot, beside a much larger cooler star (not to scale)", [[1, "Sun 6000 K", "P"], [3, "A 2000 K", "10000 P (not to scale)"]])), { faster: r`A is at one third the temperature, so $(R_A/R_S)^2 = 10^4 \times 81$. Then $R_A/R_S = 900$.` }),
        q("71b6da2f-8665-4e27-937e-b6fa694cd731", { faster: "Put T₁ = T₂: then r₁ : r₂ = 1 : √2. Only one option gives that." }),
      ],
      exam: [
        idea("Wien and Stefan together", r`T \propto \frac{1}{\lambda_m} \;\Rightarrow\; P \propto \frac{R^2}{\lambda_m^{4}}`, ["Shorter peak: hotter, so MORE power.", "Same body: turn the λ ratio over, then fourth power.", "Different sizes: keep R² too."], blackBody("Peak at lambda and at two thirds of lambda: the second curve is much bigger", [[2, "hotter"], [3, "λ"]], 9, [[2, "2λ/3"], [3, "λ"]])),
        q("a3c2085b-b95c-466b-9096-9e79f6c2c938", after(columns(["peak λ", [[1, "P"]]], ["peak λ/4", [[256, "256P"]]])), { trap: "4P is only the change in temperature. Power needs its fourth power." }),
        q("155385b2-323e-4171-ba7a-1564a6cc763e", after(blackBody("Peak moves from lambda to two thirds of lambda", [[2, "81/16"], [3, "1"]], 9, [[2, "2λ/3"], [3, "λ"]])), { faster: "Flip 2/3 to 3/2, then fourth power: 81/16." }),
        q("c6b3fcf9-07e0-4f85-81c1-30d6402cc6c8", after(balls("Spheres with radii 4 and 3", [[4, "P: 4λ", "625"], [3, "Q: 5λ", "144"]])), { trap: r`$\frac{25}{9}$ uses $\lambda^{-2}$. The wavelength ratio needs the fourth power.` }),
        challenge("422b0ba6-13ba-4c18-840b-5e0dd68ceacd", after(balls("Three spheres of radii 4, 5 and 6 metres", [[4, "400 nm", "P: 1/16"], [5, "500 nm", "Q: 1/25"], [6, "600 nm", "R: 1/36"]])), { faster: "Here λ grows with R, so R²/λ⁴ goes as 1/R²." }),
      ],
      close: [
        wrong("Fourth power upside down", r`Peak at $\lambda/2$, so power is $\frac{1}{16}$.`, "A shorter peak means a hotter body: 16 times.", blackBody("The shorter wavelength curve is the taller one", [[2, "16 P"], [4, "P"]], 11, [[2, "λ/2"], [4, "λ"]])),
        recap("P ∝ eAT⁴: write the ratio first.", "Same power: R ∝ 1/T².", "With peaks: P ∝ R²/λ⁴.", "Halve both sides: area one fourth."),
        ...homework("c1ef73ee-0b21-42a8-aa2a-943120d1087d", "c739ded8-a393-498b-92dd-1d3b6558c829", "c2e0cebf-35f2-49a3-b9d6-d7be33ff2080", "243688fe-0969-4898-8758-39e4785c3b68", "5d603dab-d6e2-4e76-aa7a-e5a3d245e7a6", "cc596ace-72c1-4b30-99de-d1648e1c8872"),
      ],
    },
    {
      title: "Cooling",
      goal: "Find rates of cooling by radiation and by Newton's law.",
      recall: [
        ask("Which loses faster?", "Two equal cups at 90 °C and 50 °C stand in a room at 30 °C. Which cools faster?", "The 90 °C cup. It is 60 °C above the room, the other only 20 °C.", undefined, after(columns(["90 °C cup", [[60, "60 °C above"]]], ["50 °C cup", [[20, "20 °C above"]]]))),
        ask("Middle value", "What is the average of 80 °C and 60 °C?", "70 °C.", undefined, thermometers("A thermometer reading 70 between 60 and 80", [["°C", 60, 80, 70, "?"]])),
      ],
      basic: [
        ask("Does the room give heat?", "A hot ball sits in a warm room. Does it receive any heat from the room?", "Yes. It gives out more than it takes in.", undefined, figure("A hot ball and the wall of the room, each sending heat to the other", 200, circle(140, 100, 50, { fill: "red" }), box(460, 20, 30, 160, { fill: 0 }), arrow([200, 80], [450, 80], 1, 1), arrow([450, 130], [200, 130], 2, 0))),
        idea("Giving and taking", r`P_{net} = e\sigma A \left(T^4 - T_0^4\right)`, ["The body also receives heat from the room.", "Rate of cooling goes as T⁴ − T₀⁴.", "Kelvin, and subtract AFTER the fourth power."], figure("A hot ball sends out much heat and gets a little back from the room", 210, circle(280, 105, 55, { fill: "red" }), words(280, 105, "T", { bold: true }), arrow([345, 90], [510, 60], 1, 1), words(440, 36, "out: T⁴", { step: 1 }), arrow([60, 170], [220, 128], 2, 0), words(90, 196, "in: T₀⁴", { step: 2 }))),
        q("14965164-3f44-413e-b086-309e9d5eef79", after(columns(["at 3T", [[80, "80"]]], ["at 2T", [[15, "15"]]])), { trap: r`$\left(\frac{2}{3}\right)^4$ forgets the room. Subtract $T^4$ in both.`, faster: "Temperatures 3, 2, 1 in units of T: (16 − 1) ÷ (81 − 1) = 3/16." }),
        q("32f9624a-4be3-4d95-b222-3d4745b58eb6", after(columns(["600 K", [[1215, "R"]]], ["400 K", [[175, "35R/243"]]])), { faster: "Work in hundreds: (4⁴ − 3⁴) ÷ (6⁴ − 3⁴) = 175 ÷ 1215 = 35/243." }),
      ],
      build: [
        idea("Newton's law of cooling", r`\frac{T_1 - T_2}{t} = K\left(\frac{T_1 + T_2}{2} - T_0\right)`, ["Left: how fast it falls.", "Right: average temperature above the room.", "Find K from the first interval, then use it."], cooling("A hot body cooling fast at first and then slowly towards room temperature", 30, 80, 0.6, 1, [[0, ""], [1, ""], [2, ""], [3, ""]], [[1, "t"], [2, "2t"], [3, "3t"]], "T₀")),
        q("f7b0db0f-3961-42bd-9b2d-277e2997a947", after(cooling("Cooling from 80 to 60 in one minute in a room at 30, then to 50 in 48 seconds", 30, 80, 0.6, 1, [[0, "80"], [1, "60"], [1.794, "50"]], [[1, "60 s"], [1.794, "+48 s"]], "30")), { trap: "The same rate as before gives 30 s. The body is cooler now, so it is slower." }),
        q("8360e2e2-ec18-4413-93c6-3f969854b1e5", after(cooling("80 to 50 in 5 minutes in a room at 20, then to 30 by 12.5 minutes", 20, 80, 0.5, 5, [[0, "80"], [5, "50"], [12.5, "30"]], [[5, "5 min"], [12.5, "12.5"]], "20")), { trap: "7.5 min is only the second part. The question asks from 80 °C." }),
        idea("Equal times, equal ratios", undefined, ["Excess = temperature − room.", "In equal times the excess falls by the same ratio.", "Use it when the next interval is as long as the first.", "In the picture the excess goes 80, 40, 20, 10."], cooling("Excess over the room halves in each equal time", 20, 100, 0.5, 1, [[0, "80"], [1, "40"], [2, "20"], [3, "10"]], [[1, "t"], [2, "2t"], [3, "3t"]], "T₀")),
        q("4cc0edbc-ad5c-40a9-b4b3-3f5cbef5cb46", after(cooling("Temperature falls from 3 theta to 2 theta to 1.5 theta in a room at theta", 10, 30, 0.5, 10, [[0, "3θ"], [10, "2θ"], [20, "1.5θ"]], [[10, "10"], [20, "20 min"]], "θ")), { faster: "Excess 2θ becomes θ, a half. Next it becomes θ/2, so x = 1.5θ." }),
      ],
      exam: [
        q("dbcbfa4a-0111-4e5c-a819-dcec78a1bb31", { faster: "Rates are 4 : 1, so excesses are 4 : 1. At T₀ = 10: 80 and 20. It fits." }),
        q("1cbc0493-f443-45c4-9455-07fa32b85f1f", after(columns(["10 g + W", [[10, "10 g"], [10, "W"]]], ["20 g + W", [[20, "20 g"], [10, "W"]]])), { faster: "Same fall, same surroundings: time goes as the mass with W. (10 + W)/(20 + W) = 10/15." }),
        challenge("396dd039-1078-4348-86da-639f8c0c1a7d", after(figure("A sphere and a cube of the same volume", 200, circle(150, 100, 62, { fill: 0 }), box(340, 50, 100, 100, { fill: 1 }), words(150, 186, "less area"), words(390, 186, "more area"))), { trap: r`$\left(\frac{\pi}{6}\right)^{2/3}$ squares it. Area goes as $V^{2/3}$, and the ratio is $\left(\frac{\pi}{6}\right)^{1/3}$.` }),
      ],
      close: [
        wrong("Starting temperature in Newton's law", r`Use $T_1 - T_0$ for the whole interval.`, "Use the average of the two ends, minus the room.", cooling("The curve falls less steeply as it nears room temperature", 30, 80, 0.6, 1, [[0, "80"], [1, "60"]], [[1, "t"]], "30")),
        recap("Radiation: T⁴ − T₀⁴, in kelvin.", "Newton: average temperature above the room.", "Equal times: excess falls by one ratio.", "Each equal drop takes longer than the last."),
        ...homework("0a4ad228-a120-46e4-81b0-8c894ad85a68", "7f87302e-f5ec-4ecc-a064-a8d076ddc232", "31092e15-d7f7-475b-b070-6cb70e2c12f1", "9edfb4ce-2db2-4b0b-8b57-64572dbeb234", "13cb483a-395f-4e0f-9179-59b291c8fc62", "82860423-6762-4f5e-a6ae-f8fb741e7a1f"),
      ],
    },
  ],
);
