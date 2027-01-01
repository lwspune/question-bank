import { circle, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { bars, withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];
const round = (n: number) => Number(n.toFixed(1));

/** A line with a pointed end. */
function arrow(from: Point, to: Point, look: { step?: number; ink?: number; fill?: number } = {}): Shape[] {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const end = (turn: number): Point => [round(to[0] - 13 * Math.cos(a + turn)), round(to[1] - 13 * Math.sin(a + turn))];
  return [line(from, to, { step: look.step, ink: look.ink ?? 1 }), poly([to, end(0.45), end(-0.45)], { step: look.step, fill: look.fill ?? 1 })];
}
const dot = (x: number, y: number, step?: number, fill = 1): Shape => circle(round(x), round(y), 9, { fill, step });
/** Lines of words down the right, one after another. */
const notes = (x: number, says: string[], top = 50, gap = 42): Shape[] => says.map((s, i) => words(x, top + i * gap, s, { side: "start", step: i + 1 }));

/** The earth, and a body `at` radii from its centre, to scale. */
function far(at: number, high: string, surface: string, there: string) {
  const [cx, cy] = [100, 120];
  const k = Math.min(80, 440 / at);
  const close = at < 1.3;
  const [edge, body] = [cx + k, cx + at * k];
  return figure(
    close ? "A planet and a body just above it. The height is not to scale." : `A planet and a body ${Number(at.toFixed(2))} radii from its centre, to scale.`,
    215,
    circle(cx, cy, k, {}),
    dot(cx, cy, undefined, 0),
    line([cx, cy], [edge, cy], { ink: 0 }),
    words(round(cx + k / (k < 50 ? 4 : 2)), cy - 20, "R"),
    line([edge, cy], [round(body), cy], { dashed: true, step: 1 }),
    words(edge + 8, cy - 26, high, { side: "start", step: 1 }),
    dot(body, cy, 2),
    words(close ? edge + 20 : Math.min(body, 470), cy + 34, there, { step: 2, side: close ? "start" : undefined }),
    words(cx, 16, surface),
  );
}

/** A body `deep` (a share of R) below the surface: only the shaded ball pulls it. */
function mine(deep: number, says: string[]) {
  const [cx, cy, k] = [110, 115, 95];
  const in_ = (1 - deep) * k;
  return figure(
    `A body ${round(deep * 100)} percent of the way to the centre. Only the ball inside it pulls.`,
    225,
    circle(cx, cy, k, {}),
    circle(cx, cy, round(in_), { fill: 0, step: 1 }),
    line([cx, cy], [round(cx + in_), cy], { ink: 0, step: 1 }),
    line([round(cx + in_), cy], [cx + k, cy], { ink: 1, step: 2 }),
    dot(cx + in_, cy, 2),
    notes(240, says),
  );
}

/** g against distance from the centre: a straight line inside, inverse square outside. */
const field = (alt: string, dots: [number, string][], to = 3.4) => {
  const f = (x: number) => (x <= 1 ? x : 1 / (x * x));
  return graph(alt, {
    from: 0,
    to,
    low: 0,
    high: 1.25,
    curves: [{ f }],
    upright: [1],
    dots: dots.map(([x, says]) => [x, f(x), says]),
    across: ([[1, "R"], [2, "2R"], [3, "3R"]] as [number, string][]).filter(([x]) => x <= to),
    up: [[1, "g"]],
  });
};

/** Two planets side by side, their radii to scale. */
function planets(alt: string, a: [number, string, string], b: [number, string, string]) {
  const k = 75 / Math.max(a[0], b[0]);
  return figure(
    alt,
    238,
    [a, b].flatMap(([rad, top, under], i) => {
      const x = 150 + i * 260;
      return [
        circle(x, round(165 - rad * k), round(rad * k), { fill: i, step: i + 1 }),
        words(x, 190, top, { step: i + 1, bold: true }),
        words(x, 220, under, { step: i + 1 }),
      ];
    }),
  );
}

/** The spinning earth, with a body on the equator and, if asked, one at 30° latitude. */
function spin(says: string[], latitude?: number) {
  const [cx, cy, k] = [120, 130, 85];
  const up = latitude === undefined ? 0 : k * Math.sin((latitude * Math.PI) / 180);
  const out = latitude === undefined ? k : k * Math.cos((latitude * Math.PI) / 180);
  return figure(
    "The earth turning on its axis. A body on the surface goes round a circle about the axis.",
    240,
    circle(cx, cy, k, {}),
    line([cx, 30], [cx, 228], { dashed: true }),
    words(cx + 14, 22, "ω", { side: "start" }),
    arrow([cx - 30, 30], [cx + 6, 30], { step: 1 }),
    line([cx, cy], [cx + k, cy], { ink: 0 }),
    dot(cx + k, cy, 1),
    latitude === undefined ? [] : [line([cx, round(cy - up)], [round(cx + out), round(cy - up)], { ink: 1, step: 2 }), line([cx, cy], [round(cx + out), round(cy - up)], { dashed: true, step: 2 }), dot(cx + out, cy - up, 2)],
    notes(245, says),
  );
}

/** Water standing higher in the same tube down the mine. */
const capillary = figure(
  "The same tube at the surface and down a mine: the water stands higher in the mine, where g is smaller.",
  232,
  [150, 400].flatMap((x, i): Shape[] => {
    const high = i ? 110 : 75;
    return [
      line([x - 70, 165], [x + 70, 165], { ink: 0 }),
      { ...poly([[x - 7, 165 - high], [x + 7, 165 - high], [x + 7, 165], [x - 7, 165]], { fill: 0, step: i + 1 }), grow: true } as Shape,
      line([x - 8, 30], [x - 8, 185]),
      line([x + 8, 30], [x + 8, 185]),
      words(x + 24, 165 - high, i ? "Y" : "X", { side: "start", step: i + 1, bold: true }),
      words(x, 210, i ? "down the mine" : "at the surface"),
    ];
  }),
);

/** Orbits round one centre, radii to scale; each speed arrow is to scale too (as 1/√r). Two orbits are named at the side. */
function orbits(alt: string, list: [radius: number, says: string][], side: string[], speeds = true) {
  const [cx, cy] = [120, 128];
  const most = Math.max(...list.map(([rad]) => rad));
  const k = 100 / most;
  const least = Math.min(...list.map(([rad]) => rad));
  const one = list.length === 1;
  const named = one ? side : [...list.map(([rad, says]) => `${rad === least ? "inner" : "outer"}: ${says}`), ...side];
  const lone = one ? list[0][1] : "";
  return figure(
    alt,
    252,
    circle(cx, cy, 10, { fill: 0 }),
    list.flatMap(([rad], i): Shape[] => {
      const p = round(rad * k);
      const long = 55 * Math.sqrt(least / rad);
      return [
        circle(cx, cy, p, { dashed: true, step: i + 1 }),
        ...(one ? [line([cx + 10, cy], [cx + p, cy], { ink: 0 }), words(cx + p / 2, cy - 20, lone)] : []),
        dot(cx + p, cy, i + 1),
        ...(speeds ? arrow([cx + p, cy - 10], [cx + p, round(cy - 10 - long)], { step: i + 1 }) : []),
      ];
    }),
    notes(250, named),
  );
}

/** A satellite just above a planet's surface. */
const skim = (says: string[]) => figure(
  "A planet of radius R and density ρ with a satellite in an orbit just above its surface.",
  240,
  circle(130, 120, 85, { fill: 0 }),
  circle(130, 120, 97, { dashed: true, step: 1 }),
  dot(227, 120, 1),
  line([130, 120], [215, 120], { ink: 0 }),
  words(172, 100, "R"),
  words(130, 155, "density ρ"),
  notes(260, says, 90),
);

/** Kinetic, potential and total energy of a satellite, drawn from zero. */
const energies = figure(
  "Bars from zero: kinetic energy one part up, potential energy two parts down, total energy one part down.",
  232,
  line([20, 80], [540, 80]),
  words(30, 58, "0", { side: "start" }),
  ([["K", 1], ["U", -2], ["E", -1]] as const).flatMap(([name, n], i): Shape[] => {
    const x = 110 + i * 150;
    const y = 80 - n * 55;
    return [
      poly([[x - 40, 80], [x + 40, 80], [x + 40, y], [x - 40, y]], { fill: i, step: i + 1 }),
      words(x + 52, (80 + y) / 2, n > 0 ? "+1" : `−${-n}`, { side: "start", step: i + 1 }),
      words(x, 215, name, { bold: true }),
    ];
  }),
);

/** A body thrown straight up from the surface, reaching `h` radii, to scale. */
function rise(h: number, says: string[], high: string) {
  const cx = 110;
  const k = round(Math.min(75, 110 / h));
  const surface = 140;
  const top = round(surface - h * k);
  const ball = (y: number, step?: number): Shape => circle(cx, y, h < 0.2 ? 4 : 9, { fill: 1, step });
  return figure(
    `A body rising ${Number(h.toFixed(2))} radii above the surface, to scale.`,
    surface + 2 * k + 6,
    circle(cx, surface + k, k, {}),
    words(cx, surface + k, "earth"),
    line([cx, surface], [cx, top], { dashed: true, step: 1 }),
    ball(surface),
    { ...ball(top, 2), away: [0, round(surface - top)] } as Shape,
    words(cx + 20, (surface + top) / 2 - (h < 0.2 ? 8 : 0), high, { side: "start", step: 2 }),
    notes(245, says),
  );
}

/** Two bodies a distance d apart, and a point `at` (share of d) from the first. */
function between(at: number, left: string, right: string, first: string, second: string) {
  const [a, b, y] = [90, 470, 105];
  const x = round(a + at * (b - a));
  return figure(
    `Two bodies and a point ${round(at * 100)} percent of the way from the first to the second, to scale.`,
    190,
    circle(a, y, 44, { fill: 0 }),
    circle(b, y, 24, { fill: 2 }),
    words(a, y, first, { bold: true }),
    words(b, y - 44, second, { bold: true }),
    line([a + 44, y], [b - 24, y], { dashed: true }),
    dot(x, y, 1),
    words((a + x) / 2 + 20, y + 40, left, { step: 2 }),
    words((x + b) / 2, y + 40, right, { step: 2 }),
    words(x, y - 40, "m", { step: 1 }),
  );
}

/** A solid ball of radius r inside a shell of radius 2r, and a point 2.5r out. */
const shellAndBall = figure(
  "A solid ball of radius r inside a thin shell of radius 2r, with a point 2.5r from the centre.",
  240,
  circle(130, 120, 100, {}),
  circle(130, 120, 40, { fill: 0 }),
  line([130, 120], [255, 120], { dashed: true, step: 1 }),
  dot(255, 120, 1),
  words(262, 98, "2.5r", { side: "start", step: 1 }),
  notes(330, ["ball: m, r", "shell: m, 2r"], 160, 34),
);

export const CET_PHYSICS_GRAVITATION = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Gravitation", slug: "cet-physics-gravitation" },
  [
    {
      title: "g above and below the surface",
      goal: "Find g or a weight at any height or depth.",
      recall: [
        ask("Twice as far", "Two masses pull with force $F$. The distance between them is doubled. New force?", r`$\frac{F}{4}$, as $F = \frac{Gm_1m_2}{r^2}$.`, undefined, after(bars(["r", [[4, "F"]]], ["2r", [[1, "F/4"]]]))),
        ask("From the centre", "A body is at height $h = \\frac{R}{2}$. How far is it from the earth's centre?", r`$R + \frac{R}{2} = \frac{3R}{2}$.`, undefined, after(far(1.5, "R/2", "earth", "1.5R"))),
      ],
      basic: [
        q("121f21b5-b4f0-4486-b321-67e94e8e8e1f", far(1.5, "R/2", "45 N", "? N"), { trap: r`30 N comes from $45 \times \frac{R}{r}$. The distance must be squared.` }),
        idea("Above the surface", r`g_h = g\,\frac{R^2}{(R+h)^2}`, ["The distance is always from the centre.", "Weight is $mg$, so it falls in the same way.", "$n$ times as far: $g$ becomes $\\frac{g}{n^2}$."], field("g falls as the inverse square outside the earth: g at R, g/4 at 2R, g/9 at 3R.", [[1, ""], [2, "g/4"], [3, "g/9"]])),
        q("5d65db31-8c46-4096-9155-256c9c24a632", after(far(3, "h = 2R", "W", "W/9")), { faster: r`$\frac19$ of the weight means $\sqrt{9} = 3$ times as far: $h = 3R - R$.`, trap: "$3R$ is the distance from the centre, not the height." }),
        q("4b9b76d7-de1a-4986-b98b-87dcb3cbb9c7", after(far(5 / 3, "h", "g", "0.36g")), { trap: "Reduced by 64% means 36% is left, not 64%.", faster: r`$\sqrt{0.36} = 0.6$: distance $\frac{R}{0.6} = \frac{5R}{3}$, so $h = \frac{2R}{3}$.` }),
      ],
      build: [
        idea("Below the surface", r`g_d = g\left(1 - \frac{d}{R}\right)`, ["Take the earth as uniform. Only the ball below you pulls.", "So $g$ falls in a straight line to zero at the centre.", "Inside a uniform sphere the field is $\\frac{GMr}{R^3}$."], mine(0.4, ["depth d", "distance r = R − d", "shaded ball pulls"])),
        q("87b45f00-598f-4654-85c6-e7ddb77633e0", mine(0.5, ["d = R/2", "r = R/2", "weight = ?"]), { faster: "Half way down, half the weight." }),
        q("dd2c6d7f-b7ff-4bb2-9664-0419669867e3", after(field("Inside the earth g is a straight line: at half the radius it is half.", [[0.5, "g/2"], [1, ""]], 1.6)), { faster: r`Put $n = 1$: the depth must be 0. Then $n = 2$: it must be $\frac{R}{2}$.` }),
        q("12854451-6c3f-4880-9017-018a21069013", far(1.08, "48 km", "R = 6400 km", "weight?"), { faster: r`For a small height the fall is $\frac{2h}{R}$, as a percentage.`, trap: r`$\frac{h}{R}$ alone is half the answer.` }),
      ],
      exam: [
        q("f7d2286c-4c8f-4ba7-b30a-4e12a3c76f24", after(field("The same g at a small depth d and at a height h: h is about half of d. Depths are drawn much larger than real.", [[0.8, "d"], [1, ""], [1.118, "h"]], 1.6)), { trap: "180 km puts the 2 on the wrong side. Height acts twice as fast, so $h$ is smaller." }),
        q("32ae40a0-b0f3-4209-8bd0-4ae0d0ce3b81", field("One point inside the sphere and one outside it, on the graph of the field.", [[0.6, "I₂"], [2, "I₁"]]), { trap: r`$\frac{R^3}{r_1r_2^2}$ swaps the two. The square goes with $r_1$, which is outside.` }),
        q("8f62370c-6054-4214-993b-278f98ae042a", after(field("g at depth R/2 (d) on the straight line, and at height R/2 (h) on the curve.", [[0.5, "d"], [1.5, "h"]], 2.4))),
        challenge("613a8a72-959a-4dbc-aba2-e8770b46ec5d", shellAndBall, { faster: "Outside both, treat all the mass $2m$ as a point at the centre." }),
      ],
      close: [
        wrong("Height is not distance", r`At height $2R$: $g_h = \frac{g}{(2)^2} = \frac{g}{4}$.`, r`The distance is $R + 2R = 3R$, so $g_h = \frac{g}{9}$.`, far(3, "h = 2R", "g", "g/9")),
        recap("Outside: $g_h = g\\frac{R^2}{(R+h)^2}$.", "Small height: $g_h = g\\left(1 - \\frac{2h}{R}\\right)$.", "Depth: $g_d = g\\left(1 - \\frac{d}{R}\\right)$.", "Field of a sphere: $\\frac{GMr}{R^3}$ inside, $\\frac{GM}{r^2}$ outside."),
        ...homework("679a87a3-93ce-490e-8dd4-148718d0ebd8", "9a8915cf-c928-4c87-a8db-1384978f4203", "cbfd5d5b-1a50-45e1-93a8-e016d3112b28", "f2f05622-22cc-4b9e-bbbe-14ba6759431f", "881772c1-880e-489e-9843-0da38a6a0c92", "bf15ddf0-caae-40b4-9758-2702f0ecc088"),
      ],
    },
    {
      title: "Planets, pendulums and the spinning earth",
      goal: "Compare g on planets, time a pendulum anywhere, and allow for the spin.",
      recall: [
        ask("Same mass, bigger ball", "A planet keeps its mass and doubles its radius. What happens to $g$?", r`$g = \frac{GM}{R^2}$ becomes $\frac{g}{4}$.`, undefined, after(planets("The same mass in a ball of twice the radius.", [1, "R", "g"], [2, "2R", "g/4"]))),
        ask("Pendulum", "$g$ falls to $\\frac{g}{4}$. What happens to a pendulum's period?", r`$T = 2\pi\sqrt{\frac{l}{g}}$ doubles.`, undefined, after(bars(["g", [[1, "T"]]], ["g/4", [[2, "2T"]]]))),
      ],
      basic: [
        q("912379d8-d715-4561-9ef9-aaa5b2d5ae12", planets("A planet 2.5 times as wide as the earth and three times as dense.", [1, "earth", "R, ρ"], [2.5, "planet", "2.5R, 3ρ"]), { faster: r`$g \propto \rho R$: just multiply $3 \times 2.5$.`, trap: r`$\frac{1}{R^2}$ holds only when the mass stays the same. Here the density is given.` }),
        idea("g from density", r`g = \frac{GM}{R^2} = \frac{4}{3}\pi G\rho R`, ["Put $M = \\rho \\times \\frac43\\pi R^3$.", "For the same density, $g \\propto R$.", "Comparing planets: multiply the ratios of $\\rho$ and $R$."], planets("Same density, twice the radius, twice the g.", [1, "R, ρ", "g"], [2, "2R, ρ", "2g"])),
        q("f0c1e8e1-4223-47cc-8e4e-e951aa493e15", after(planets("A planet twice as dense as the earth with the same g has half the radius.", [1, "earth", "R, ρ"], [0.5, "planet", "R/2, 2ρ"])), { faster: r`Same $g$ means $\rho R$ is the same.` }),
        q("1af2cb47-eae9-47b4-8b1e-c2dba82fcd8d", { faster: "Check units: only one option gives kg per cubic metre." }),
      ],
      build: [
        idea("Pendulum, new g", r`T = 2\pi\sqrt{\frac{l}{g}}, \qquad \frac{T_2}{T_1} = \sqrt{\frac{g_1}{g_2}}`, ["Smaller $g$, slower swing.", "Frequency goes the other way: $n \\propto \\sqrt g$.", "Above the earth, $T$ grows like the distance from the centre.", "A second's pendulum has $T = 2$ s."], bars(["g", [[2, "T"]]], ["g/4", [[4, "2T"]]], ["g/9", [[6, "3T"]]])),
        q("4232e62c-c6dd-4baf-8c6f-4da173e6f294", far(2, "h = R", "T₁", "T₂ = ?"), { faster: r`Distance from the centre doubles, so $T$ doubles.` }),
        q("9ddeafa9-dfdd-4b60-90f6-9be035782eb3", mine(1 / 3, ["d = R/3", "frequency F", "becomes ?"]), { trap: r`$\frac{2F}{3}$ forgets the square root: $n \propto \sqrt g$.` }),
        q("6964ad88-8d49-4696-a543-3f20c99b0620", planets("A planet with twice the mass and twice the radius of the earth.", [1, "earth", "M, R"], [2, "planet", "2M, 2R"]), { trap: r`2 s keeps $g$ the same. Here $g \propto \frac{M}{R^2}$ is halved, and $T$ was 2 s.` }),
      ],
      exam: [
        idea("The earth spins", r`g_\lambda = g - R\omega^2\cos^2\lambda`, ["At the equator the spin takes away $R\\omega^2$.", "At the poles it takes away nothing.", "Weightless at the equator: $\\omega = \\sqrt{g/R}$."], spin(["equator: λ = 0", "poles: λ = 90°", "g is greatest at poles"])),
        q("0a22cd44-ac1c-4bd6-91c7-4d4420c87265", spin(["at the equator", "weight left: 3/5", "ω = ?"]), { faster: r`$\omega^2 = \frac{g}{R} \times$ (part of the weight lost).` }),
        q("1a50ee07-7df2-4575-bf38-03de780b96b4", spin(["R = 6400 km", "g = 10 m s⁻²", "weight → 0"]), { faster: r`$\frac{R}{g} = 640000 = 800^2$. The 5 kg is not needed.` }),
        q("fb3c6c1c-ebe7-4cbd-bed6-871a6d5f75a9", spin(["equator", "and latitude 30°", "difference = ?"], 30), { trap: r`$\frac34\omega^2R$ is what the spin takes at $30^\circ$. The question asks for the difference from the equator.` }),
        challenge("fda25736-6840-493d-9bad-ae605ce21565", after(capillary), { trap: r`$1 - \frac{d}{R}$ is the ratio of $g$. The rise goes as $\frac1g$, so turn it over.` }),
      ],
      close: [
        wrong("Root it for a pendulum", r`$g$ becomes $\frac g9$, so $T$ becomes $9T$.`, r`$T \propto \frac{1}{\sqrt g}$, so $T$ becomes $3T$.`, bars(["g", [[2, "T"]]], ["g/9", [[6, "3T"]]])),
        recap("Same density: $g \\propto R$. In general $g \\propto \\rho R$.", "Pendulum: $T \\propto \\frac{1}{\\sqrt g}$, $n \\propto \\sqrt g$.", "Spin: $g_\\lambda = g - R\\omega^2\\cos^2\\lambda$.", "Capillary rise $\\propto \\frac1g$."),
        ...homework("70a6ac32-8668-47e2-9a31-4d22a143e658", "a906d545-4c7f-4950-a8ed-f6bd9532f327", "81c36e6d-1f52-48ab-9328-1d8beb63bb55", "ca672d99-19b1-4d4f-89dc-18ad263b892d", "a6bdf873-7308-4fe8-ae6f-f8a0ca31fb4d", "2e11cc64-2b5e-4a31-92a9-00854d82a3cb"),
      ],
    },
    {
      title: "Satellites: speed, period and energy",
      goal: "Find the speed, period and energy of a satellite from its orbit radius.",
      recall: [
        ask("What keeps it turning", "Which force keeps a satellite in its circle?", r`The earth's pull: $\frac{GMm}{r^2} = \frac{mv^2}{r}$.`, undefined, after(orbits("A satellite going round the earth.", [[1, "r"]], ["pull: to centre", "speed: along"]))),
        ask("Orbit radius", "A satellite is at height $3R$. What is its orbit radius?", "$4R$, from the centre.", undefined, after(far(4, "3R", "earth", "4R"))),
      ],
      basic: [
        q("dac376ff-408e-420e-a381-f17e4ab11ea6", orbits("Two planets round the sun, the second 100 times as far (not drawn to that scale).", [[1, "A"], [3, "B"]], ["B: 100 times as far", "not to scale"], false), { faster: r`100 times as far, $\sqrt{100} = 10$ times as slow.`, trap: "$10v$ turns the ratio over. The farther planet is slower." }),
        idea("Speed in orbit", r`v = \sqrt{\frac{GM}{r}}`, ["It comes from pull = $\\frac{mv^2}{r}$.", "Farther out, slower: $v \\propto \\frac{1}{\\sqrt r}$.", "The satellite's own mass does not matter."], orbits("Orbits of radius R and 4R: the outer speed is half.", [[1, "r, v"], [4, "4r, v/2"]], ["4 times as far,", "half as fast"])),
        q("c9c74aab-2e7d-47f5-845c-4ad9ff82347b", orbits("Satellites at radius R and 3R round a planet.", [[1, "Q, radius R"], [3, "P, radius 3R"]], ["speed of P = 2V", "speed of Q = ?"], false), { trap: r`$\frac{2V}{\sqrt3}$ makes the inner satellite slower. It must be faster than $2V$.` }),
        idea("Kepler's third law", r`T^2 = \frac{4\pi^2}{GM}\,r^3`, ["$T^2 \\propto r^3$ for the same central body.", "$r$ four times: $T$ eight times.", "A geostationary satellite has $T = 24$ h."], bars(["r", [[1, "T"]]], ["4r", [[8, "8T"]]])),
        q("53c7cb51-1e01-4172-87d5-797a5583730a", orbits("The orbit radius cut to one fourth.", [[1, "r/4"], [4, "r"]], ["T at r: 24 h", "T at r/4: ?"], false), { trap: "6 h comes from $T \\propto r$. The power is $\\frac32$.", faster: r`$4^{3/2} = 8$, so divide 24 by 8.` }),
        q("92e45648-4d3d-48ab-a7e7-cb81f055e282", after(orbits("Orbits of radius 5R and 2.5R.", [[2.5, "2.5R"], [5, "5R"]], ["outer: 24 h", "inner: T = 6√2 h"], false)), { trap: "Add $R$ to both heights first: the radii are $5R$ and $2.5R$." }),
      ],
      build: [
        idea("Just above the surface", r`T = 2\pi\sqrt{\frac{R}{g}} = \sqrt{\frac{3\pi}{G\rho}}`, ["Here $r = R$.", "Only the density of the planet is left.", "At height $h$ use $r = R + h$ and $GM = gR^2$."], skim(["orbit radius ≈ R", "T²ρ = 3π/G"])),
        q("14309396-bf73-4677-b407-843bb07500bd", skim(["orbit radius ≈ R", "period T = ?"]), { faster: r`$\rho T^2 = \frac{3\pi}{G}$ for every planet.` }),
        q("81a50834-a79d-4d6e-ac90-bf772d1bab77", far(2, "h = R", "g, R", "T = ?"), { trap: r`$2\pi\sqrt{\frac{2R}{g}}$ puts $2R$ into $2\pi\sqrt{r/g}$ and keeps the surface $g$.` }),
      ],
      exam: [
        idea("A satellite's energy", r`K = \frac{GMm}{2r}, \quad U = -\frac{GMm}{r}, \quad E = -\frac{GMm}{2r}`, ["$E = -K = \\frac U2$.", "$U$ is twice as big as $K$, and negative.", "$|E| \\propto \\frac{m}{r}$."], energies),
        q("2c28ea38-ac44-45cf-9255-0532d6a0ce93", orbits("Orbits of radius r and 4r.", [[1, "A, mass 3m"], [4, "B, mass m"]], ["radii r and 4r", "energy A : B = ?"], false), { faster: r`$|E| \propto \frac mr$: $3 \times 4 = 12$.` }),
        q("3739efc3-2cb1-45f6-994a-904561181ef7", far(4, "3R", "g, m", "K = ?"), { trap: r`$\frac{mgR}{4}$ forgets the half in $K = \frac{GMm}{2r}$.` }),
        challenge("7b3fd347-99a3-4356-b9fa-1df6b3a275a1", orbits("A planet in a circle of radius r round a massive star.", [[1, "r"]], ["F ∝ r to the −7/2", "T² ∝ ?"], false), { faster: r`If $F \propto r^{-k}$, then $T^2 \propto r^{k+1}$.` }),
      ],
      close: [
        wrong("Radius, not height", r`At height $R$, $T = 2\pi\sqrt{\frac{R^3}{GM}}$.`, r`$r = R + h = 2R$, so $T = 2\pi\sqrt{\frac{(2R)^3}{GM}}$.`, far(2, "h = R", "earth", "r = 2R")),
        recap("$v = \\sqrt{GM/r}$: farther is slower.", "$T^2 \\propto r^3$.", "Close to a planet: $T = \\sqrt{\\frac{3\\pi}{G\\rho}}$.", "$E = -K = \\frac U2 = -\\frac{GMm}{2r}$."),
        ...homework("3b2c4284-1897-44df-a6a5-eeb8e27a6122", "ff0187f5-5f2d-4239-98a1-c883c78ce0db", "ad30e756-424c-4202-9a88-de4ecbd4c743", "090b14dd-d6ac-4ece-9921-87a3e22cadc6", "14126d3e-82c8-49d0-8993-1a7d682177dc", "cb7677b9-2fa1-4c01-a6e6-d7973b11a2ba"),
      ],
    },
    {
      title: "Energy, escape and how high",
      goal: "Use energy to find launch energy, escape speed and the height reached.",
      recall: [
        ask("Potential energy", "What is the potential energy of mass $m$ at distance $r$ from the earth's centre?", r`$U = -\frac{GMm}{r}$. It is zero far away.`, undefined, far(3, "h", "earth", "U = ?")),
        ask("Surface shorthand", "Write $GM$ in terms of $g$ and $R$.", r`$GM = gR^2$.`),
      ],
      basic: [
        q("84a80e06-17fa-4744-99fe-e48b331dfcb9", rise(2, ["from r = R", "to r = 3R", "ΔU = ?"], "h = 2R"), { trap: "$mgh = 2mgR$ is too big: $g$ gets weaker on the way up.", faster: r`$\frac{mgh}{1 + h/R}$ with $h = 2R$.` }),
        idea("Moving far: use energy", r`\tfrac12 mv^2 = GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right)`, ["This is for a body falling from rest, from $r_1$ to $r_2$.", "$mgh$ is only for small heights.", "Raising from the surface to $h$ needs $\\frac{mgh}{1 + h/R}$.", "Always measure $r$ from the centre."], rise(1, ["surface: r = R", "top: r = 2R", "needs mgR/2"], "h = R")),
        q("460cf475-88f5-4987-848f-76a4df438aa4", far(4, "3R", "earth", "start"), { trap: r`$\frac23\frac{GMm}{R}$ uses $3R$ and $R$. From the centre they are $4R$ and $2R$.` }),
        q("d4fc0816-d651-4803-bc8a-3683ebe0ca1e", far(11, "10R", "v = ?", "rest"), { trap: r`$\sqrt{\frac{10gR}{11}}$ loses the 2 of $v^2 = 2 \times$ energy per kg.` }),
      ],
      build: [
        idea("Escape velocity", r`v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR} = R\sqrt{\frac{8\pi G\rho}{3}}`, ["It does not depend on the body thrown.", "$v_e \\propto \\sqrt{M/R}$.", "Same density: $v_e \\propto R$."], planets("Same density, twice the radius: twice the escape speed.", [1, "R, ρ", "v"], [2, "2R, ρ", "2v"])),
        q("561d7d40-925c-48e5-a068-43cfa1ca7996", planets("A planet with twice the earth's radius and the same density.", [1, "earth", "11 km/s"], [2, "planet", "? km/s"]), { trap: r`15.5 is $11\sqrt2$. At the same density $v_e \propto R$, not $\sqrt R$.` }),
        q("7c56f1da-9f99-45d8-80e9-47ebd4e2eb5d", planets("The earth and a planet with one ninth of its mass and half its radius.", [2, "earth", "M, R"], [1, "planet P", "M/9, R/2"]), { faster: r`$v_e \propto \sqrt{M/R}$: $\sqrt{\tfrac19 \div \tfrac12} = \frac{\sqrt2}{3}$.` }),
        idea("Thrown at $n v_e$", r`h = \frac{n^2R}{1 - n^2}`, ["From: kinetic energy lost = potential energy gained.", "$n = \\frac12$ gives $\\frac R3$.", "$n = \\frac13$ gives $\\frac R8$."], rise(1 / 3, ["start: half of vₑ", "top: at rest", "h = R/3"], "R/3")),
        q("36651b7e-07c2-4baa-8acb-752ee71273cb", after(rise(1 / 8, ["start: a third of vₑ", "n = 1/3", "h = R/8"], "h = R/8")), { trap: r`$\frac R9$ comes from $h = \frac{v^2}{2g}$, which keeps $g$ fixed.` }),
        q("95875b56-d725-48a4-8d5a-419e695b5f94", after(rise(1, ["KE: half of", "escape energy", "h = R"], "h = R")), { trap: r`Half the energy, not half the speed. Half the speed gives $\frac R3$.` }),
      ],
      exam: [
        q("1c93c049-35f1-4e9d-8c90-446fcb236d39", far(4, "3R", "planet M, R", "in orbit"), { trap: r`$\frac{3GMm}{4R}$ only lifts it. The orbit also needs kinetic energy.`, faster: "Final $E$ in orbit minus $U$ on the ground." }),
        q("ecb799c4-f27b-44c6-a3de-a1b6231fcfb3", rise(1, ["E₁: lift to h", "E₂: orbit there", "E₁ : E₂ = ?"], "h"), { faster: r`Put $h = R$: $E_1 : E_2 = 2$. Only one option gives 2.` }),
        q("2f11d104-9c81-4e4f-9784-db0950123536", between(0.5, "d/2", "d/2", "M₂", "M₁"), { faster: r`A speed must look like $\sqrt{GM/d}$. Check the units of each option.` }),
        challenge("409a32f4-d54d-4a10-b5a7-0af849dd18e6", between(2 / 3, "2d/3", "d/3", "M₁", "M₂"), { faster: r`Set $M_2 = 0$: $v^2$ must be $\frac{3GM_1}{d}$. Only one option gives it.` }),
      ],
      close: [
        wrong("Far from the earth", r`Thrown at $\frac{v_e}{3}$: $h = \frac{v^2}{2g} = \frac R9$.`, r`$g$ falls as it rises. Use energy: $h = \frac R8$.`, rise(1 / 8, ["v²/2g: R/9", "true: R/8"], "R/8")),
        recap("Work and speed far out: use $-\\frac{GMm}{r}$.", "$v_e = \\sqrt{2gR}$.", "Thrown at $nv_e$: $h = \\frac{n^2R}{1 - n^2}$.", "Launch to orbit: $E_{\\text{orbit}} - U_{\\text{ground}}$."),
        ...homework("79f12f69-32ca-4314-820b-4c61efa30016", "1dc132fe-807c-43d7-8e2f-7a094184b543", "5962c347-201a-4b6c-9ea2-b74071c7b620", "03f7ab91-5ed9-44a9-a873-666d05ffa222", "ea1ed0f7-6674-422a-80f7-3b6dbb0f1e72", "1bf77b24-5a20-4153-9e09-9e11a4bf52bc"),
      ],
    },
  ],
);
