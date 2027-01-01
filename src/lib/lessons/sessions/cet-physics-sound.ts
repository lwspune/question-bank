import { box, circle, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { beatsWave, doppler, pipeWave, resonanceTube, stringWave, travellingWave } from "../waveFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

/* ---------- pictures for this chapter ---------- */

/** A line with a head at `to`. */
const arrow = (from: Point, to: Point, ink = 1, step?: number): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (s: number): Point => [to[0] - 11 * Math.cos(a + s), to[1] - 11 * Math.sin(a + s)];
  return [line(from, to, { ink, step }), { type: "line", at: [wing(0.45), to, wing(-0.45)], ink, step }];
};
const text = (x: number, y: number, t: string, step?: number): Shape => words(x, y, t, { side: "middle", step });
const wave = (left: number, wide: number, mid: number, amp: number, cycles: number, ink = 0, step?: number): Shape => ({
  type: "line",
  at: Array.from({ length: 241 }, (_, i): Point => [left + (wide * i) / 240, mid - amp * Math.sin((2 * Math.PI * cycles * i) / 240)]),
  ink,
  step,
});

/** Two waves drawn over the same length, one under the other. [how many waves, how tall, name] */
function wavePair(top: [number, number, string], low: [number, number, string]): FigurePicture {
  return figure(
    `Two waves over the same length. ${top[2]}: ${top[0]} waves. ${low[2]}: ${low[0]} waves.`,
    300,
    text(280, 18, top[2], 1),
    wave(30, 500, 80, top[1], top[0], 0, 1),
    text(280, 154, low[2], 2),
    wave(30, 500, 228, low[1], low[0], 1, 2),
  );
}

/** Two closed boxes of gas. Each: dot size, arrow length, name, what is said under it. */
function gasPair(a: [number, number, string, string], b: [number, number, string, string]): FigurePicture {
  const spots: Point[] = [[40, 40], [120, 34], [180, 70], [70, 100], [150, 125], [50, 160], [120, 175]];
  const turn = [20, 140, 250, 320, 60, 190, 290];
  const side = (x: number, [size, long, name, says]: [number, number, string, string], step: number): Shape[] => [
    text(x + 110, 18, name, step),
    box(x, 36, 220, 200, { step }),
    ...spots.flatMap(([dx, dy], i): Shape[] => {
      const from: Point = [x + dx, 36 + dy];
      const t = (turn[i] * Math.PI) / 180;
      return [...arrow(from, [from[0] + long * Math.cos(t), from[1] + long * Math.sin(t)], 1, step), circle(from[0], from[1], size, { fill: step - 1, step })];
    }),
    text(x + 110, 262, says, step),
  ];
  return figure(`Two boxes of gas. ${a[2]}: ${a[3]}. ${b[2]}: ${b[3]}. The arrows show how fast the molecules move.`, 282, side(30, a, 1), side(310, b, 2));
}

/** A person between two cliffs, placed to scale from the two echo times. */
function cliffs(t1: number, t2: number, width: string): FigurePicture {
  const [left, right] = [50, 510];
  const man = left + ((right - left) * t1) / (t1 + t2);
  return figure(
    `A person between two cliffs ${width} apart. One echo comes back after ${t1} s and the other after ${t2} s.`,
    240,
    box(left - 36, 30, 36, 150, { fill: 2 }),
    box(right, 30, 36, 150, { fill: 2 }),
    line([left - 36, 180], [right + 36, 180]),
    circle(man, 120, 12, { fill: 0 }),
    line([man, 132], [man, 180]),
    arrow([man - 20, 80], [left + 6, 80], 0, 1),
    arrow([left + 6, 98], [man - 20, 98], 1, 2),
    text((left + man) / 2, 54, `echo ${t1} s`, 2),
    arrow([man + 20, 80], [right - 6, 80], 0, 3),
    arrow([right - 6, 98], [man + 20, 98], 1, 4),
    text((right + man) / 2, 54, `echo ${t2} s`, 4),
    text(280, 214, width, 4),
  );
}

/** Loudness levels 10 dB apart: each step is 10 times the intensity. [level, intensity] */
function loudness(columns: [string, string][]): FigurePicture {
  return figure(
    `Columns for ${columns.map(([name]) => name).join(", ")}. Each step of 10 dB multiplies the intensity by 10.`,
    250,
    columns.map(([name, times], i) => [
      box(40 + i * 132, 180 - 36 * (i + 1), 84, 36 * (i + 1), { fill: 0, step: i + 1 }),
      text(82 + i * 132, 204, name, i + 1),
      text(82 + i * 132, 234, times, i + 1),
    ]).flat(),
  );
}

type Pipe = { kind: "open" | "closed"; harmonic: number; long: number; says: string };
/** Two pipes with their standing waves, lengths to scale. */
function pipePair(a: Pipe, b: Pipe): FigurePicture {
  const most = Math.max(a.long, b.long);
  const one = ({ kind, harmonic, long, says }: Pipe, mid: number, step: number): Shape[] => {
    const wide = (500 * long) / most;
    const shape = (u: number) => (kind === "closed" ? Math.sin((harmonic * Math.PI * u) / 2) : Math.cos(harmonic * Math.PI * u));
    const side = (s: number): Shape => ({
      type: "line",
      at: Array.from({ length: 121 }, (_, i): Point => [40 + (wide * i) / 120, mid - s * 28 * shape(i / 120)]),
      ink: 0,
      dashed: s < 0,
      step,
    });
    return [
      words(40, mid - 58, says, { side: "start", step }),
      line([40, mid - 34], [40 + wide, mid - 34]),
      line([40, mid + 34], [40 + wide, mid + 34]),
      ...(kind === "closed" ? [box(28, mid - 34, 12, 68, { fill: 2 })] : []),
      side(1),
      side(-1),
    ];
  };
  return figure(`Two pipes drawn to scale. ${a.says}. ${b.says}.`, 270, one(a, 74, 1), one(b, 210, 2));
}

/** An open pipe, then the same pipe standing in water with `part` of it under. */
function dipped(part: number, under: string, airLeft: string): FigurePicture {
  const [top, long] = [40, 210];
  const level = top + long * (1 - part);
  return figure(
    `A pipe open at both ends in air, and the same pipe with ${under} of its length under water. The air column left is ${airLeft}.`,
    300,
    [120, 190].map((x) => line([x, top], [x, top + long], { step: 1 })),
    text(155, 278, "in air: L", 1),
    box(320, level, 190, top + long + 10 - level, { fill: 0, step: 2 }),
    [360, 430].map((x) => line([x, top], [x, top + long], { step: 2 })),
    text(395, 278, `${under} in water`, 2),
    arrow([455, (top + level) / 2], [455, top], 1, 3),
    arrow([455, (top + level) / 2], [455, level], 1, 3),
    words(470, (top + level) / 2, airLeft, { side: "start", step: 3 }),
  );
}

/** Two wires under one tension, the thick one first: loops and lengths to scale. */
function wires(): FigurePicture {
  const one = (mid: number, wide: number, loops: number, thick: number, says: string, step: number): Shape[] => {
    const side = (s: number, lift: number): Shape => ({
      type: "line",
      at: Array.from({ length: 121 }, (_, i): Point => [30 + (wide * i) / 120, mid + lift - s * 30 * Math.sin((loops * Math.PI * i) / 120)]),
      ink: step - 1,
      step,
    });
    return [words(30, mid - 52, says, { side: "start", step }), ...Array.from({ length: thick }, (_, i) => [side(1, i * 2), side(-1, i * 2)]).flat()];
  };
  return figure(
    "A thick wire in two loops and a thinner wire, three times as long, in three loops, both at the same frequency.",
    250,
    one(72, 167, 2, 3, "radius 2r, length L", 1),
    one(188, 500, 3, 1, "radius r, length 3L", 2),
  );
}

/** A source coming to a listener, then the same source going away. */
function passing(speed: string, says: string): FigurePicture {
  const man = (x: number): Shape[] => [circle(x, 102, 11, { fill: 1 }), line([x, 113], [x, 150])];
  return figure(
    `A source of ${says} moving at ${speed}: on the left it comes towards the listener, on the right it has passed and moves away.`,
    232,
    line([20, 150], [540, 150]),
    man(280),
    box(50, 112, 80, 34, { fill: 0, step: 1 }),
    arrow([140, 128], [230, 128], 1, 1),
    text(140, 80, speed, 1),
    text(140, 180, "coming: higher", 1),
    box(360, 112, 80, 34, { fill: 0, step: 2 }),
    arrow([450, 128], [540, 128], 1, 2),
    text(430, 80, speed, 2),
    text(430, 180, "going: lower", 2),
    text(280, 214, says),
  );
}

/** A source at rest; a listener walking to it on the left and away from it on the right. */
function walking(speed: string): FigurePicture {
  const man = (x: number, step: number): Shape[] => [circle(x, 102, 11, { fill: 1, step }), line([x, 113], [x, 150], { step })];
  return figure(
    `A source at rest. A listener moving at ${speed} walks towards it on the left, and away from it on the right.`,
    232,
    line([20, 150], [540, 150]),
    poly([[260, 150], [280, 85], [300, 150]], { fill: 2 }),
    man(60, 1),
    arrow([90, 128], [190, 128], 1, 1),
    text(125, 70, speed, 1),
    text(125, 180, "towards: F₁", 1),
    man(360, 2),
    arrow([390, 128], [490, 128], 1, 2),
    text(440, 70, speed, 2),
    text(430, 180, "away: F₂", 2),
    text(280, 214, "source at rest"),
  );
}

/** A car sounding its horn at a wall, and the echo coming back. */
function wall(): FigurePicture {
  return figure(
    "A car moving towards a wall sounds a siren. The sound goes to the wall and the echo comes back to the driver.",
    232,
    box(470, 20, 40, 160, { fill: 2 }),
    line([20, 180], [510, 180]),
    box(40, 132, 100, 34, { fill: 0 }),
    circle(62, 170, 10),
    circle(118, 170, 10),
    arrow([150, 150], [220, 150], 1, 1),
    text(190, 120, "V₁", 1),
    arrow([160, 50], [460, 50], 0, 2),
    text(300, 30, "sound out", 2),
    arrow([460, 90], [160, 90], 1, 3),
    text(300, 112, "echo back", 3),
    text(280, 210, "wall at rest"),
  );
}

/** A car leaving a siren, faster and faster. */
function leaving(): FigurePicture {
  const car = (x: number, step: number): Shape[] => [box(x, 112, 70, 30, { fill: 0, step }), circle(x + 16, 146, 8, { step }), circle(x + 54, 146, 8, { step })];
  return figure(
    "A car starts at a siren at rest and speeds up along a straight road. It is shown at the start and after a distance s.",
    232,
    line([20, 155], [540, 155]),
    poly([[30, 155], [50, 90], [70, 155]], { fill: 2 }),
    text(50, 66, "siren"),
    car(90, 1),
    text(125, 88, "rest", 1),
    car(420, 2),
    arrow([498, 127], [545, 127], 1, 2),
    text(440, 88, "speed v₀", 2),
    line([50, 185], [455, 185], { step: 3 }),
    line([50, 175], [50, 195], { step: 3 }),
    line([455, 175], [455, 195], { step: 3 }),
    text(252, 210, "s = ?", 3),
  );
}

/** MHT-CET Physics, Sound. From the notes and the past questions. */
export const CET_PHYSICS_SOUND = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Sound", slug: "cet-physics-sound" },
  [
    {
      title: "Speed, loudness and beats",
      goal: "Use v = fλ, find the speed of sound in a gas, and handle energy, decibels and beats.",
      recall: [
        ask("Three letters", r`A note of $200$ Hz has wavelength $1.5$ m. What is its speed?`, r`$v = f\lambda = 300$ m/s.`, undefined, after(travellingWave({ wavelength: "λ = 1.5 m" }))),
        ask("Powers of ten", r`What is $\log_{10} 1000$?`, "3, because 1000 = 10³."),
      ],
      basic: [
        ask("Bell in a jar", "A bell rings in a jar. The air is pumped out. What do you hear?", "The sound dies away. Sound needs a medium."),
        idea("The sound wave", r`v = f\lambda`, ["The source fixes the frequency.", "The medium fixes the speed.", "Pitch comes from frequency. Loudness comes from intensity.", r`$n$ vibrations cover a length $n\lambda$.`], travellingWave({ wavelength: "λ = one wave", amplitude: "A" })),
        q("c29dfb95-0eaf-44d4-ae24-b5709f6acffc", { faster: r`Time for 180 vibrations is $\frac{180}{480}$ s. Then distance is $320 \times \frac38 = 120$ m.` }),
        q("81cde333-3a52-447e-aa89-63a41edb2d12", after(wavePair([10, 24, "warm air: 350 m/s"], [1, 40, "brass: 3500 m/s"])), { faster: r`$f$ does not change, so $\lambda$ grows as $v$ does: 10 times.` }),
      ],
      build: [
        ask("Light or heavy", "Two gases at the same temperature: helium and nitrogen. In which is sound faster?", "Helium. Lighter molecules move faster.", undefined, after(gasPair([6, 40, "helium", "light, fast"], [11, 18, "nitrogen", "heavy, slow"]))),
        idea("Speed of sound in a gas", r`v = \sqrt{\dfrac{\gamma P}{\rho}} = \sqrt{\dfrac{\gamma RT}{M}}`, [r`$M$ is in kg for one mole.`, r`Same gas: $v \propto \sqrt{T}$, with $T$ in kelvin.`, "Moist air is lighter, so sound is faster in it."], gasPair([8, 20, "cold", "slow sound"], [8, 44, "hot", "fast sound"])),
        q("49696460-e591-41f5-bf91-cf7cfd06ac5f", gasPair([8, 25, "pressure P₁", "speed v"], [8, 35, "pressure P₂", "speed 1.4 v"]), { trap: r`$1.4$ is the ratio of speeds. Pressure goes as speed squared.` }),
        q("a33f9936-7785-481b-8931-456c7d921cd5", gasPair([6, 40, "helium, M = 4", "γ = 5/3"], [11, 18, "nitrogen, M = 28", "γ = 7/5"]), { faster: "Helium is much lighter, so the ratio is above 1. Only one option is above 1." }),
        q("5c5a26a2-4daf-45c4-9796-7499c8725d81", cliffs(3, 5, "1360 m"), { trap: "Each time is there and back. The total path is twice 1360 m.", faster: r`$v = \frac{2 \times 1360}{3 + 5} = 340$ m/s.` }),
      ],
      exam: [
        idea("Energy and decibels", r`E \propto A^2 f^2, \qquad L = 10\log_{10}\frac{I}{I_0}`, [r`Same energy: $Af$ stays the same.`, "10 dB more means 10 times the intensity.", "Beats a second is the difference of the two frequencies.", r`Point source: $I \propto \dfrac{1}{r^2}$, so $A \propto \dfrac1r$.`], loudness([["0 dB", "I₀"], ["10 dB", "10 I₀"], ["20 dB", "100 I₀"]])),
        q("cbdd3810-b6ab-4422-b408-0656e3c6bd52", after(wavePair([8, 14, "P: frequency n, amplitude A"], [2, 56, "Q: frequency n/4, amplitude 4A"])), { faster: r`Equal energy: $Af$ is the same. Frequency $\div 4$, so amplitude $\times 4$.` }),
        q("0f0f60c0-f243-4dca-ae0b-13d38e44db66", after(loudness([["30 dB", "I"], ["40 dB", "10 I"], ["50 dB", "100 I"], ["60 dB", "1000 I"]])), { trap: "2 treats decibels as a plain scale. 30 dB more is three steps of 10 times." }),
        q("33d93f09-e711-4288-a6c1-33622837dea6", after(beatsWave(606, 600)), { faster: r`$\frac{v}{0.5} - \frac{v}{0.505} = \frac{v}{50.5}$, so $v = 6 \times 50.5 = 303$.` }),
        challenge("0a485510-975e-4e06-b79a-22c2d7e01c41", after(beatsWave(152, 156, "next fork: 4 beats a second")), { faster: r`Octave: $f_1 = 27x$. The 12th fork is $38x = 152$, so $x = 4$.` }),
      ],
      close: [
        wrong("Decibels added like numbers", "60 dB is twice as intense as 30 dB.", r`30 dB more is $10 \times 10 \times 10 = 1000$ times the intensity.`),
        recap(r`$v = f\lambda$, and the source fixes $f$.`, r`In a gas, $v = \sqrt{\gamma RT/M}$.`, r`Same energy: $Af$ is constant.`, "Every 10 dB is a factor of 10."),
        ...homework("311da7a5-9572-487f-ab30-3ae9cdc4c050", "deeb8a73-e773-4cbd-bd26-f7796c6c79eb", "e25a3bc2-24c3-462a-8204-78f2b121a3d9", "2d11661a-db98-4f9c-9a0e-92f23221c0d9", "b85980cd-0dd4-4ae0-aafb-d1fc13893fbd", "f50d2111-40e1-40f2-aa3a-d8113178fc74"),
      ],
    },
    {
      title: "Pipes and strings",
      goal: "Change overtones into harmonics and solve pipe, resonance tube and string questions.",
      recall: [
        ask("Node to antinode", "In a standing wave, how far is a node from the next antinode?", r`$\frac{\lambda}{4}$. Node to node is $\frac{\lambda}{2}$.`, undefined, after(stringWave(2))),
        ask("Speed on a string", r`A string has $T = 100$ N and $\mu = 0.01$ kg/m. Wave speed?`, r`$v = \sqrt{T/\mu} = 100$ m/s.`, undefined, stringWave(1, "T = 100 N, μ = 0.01 kg/m")),
      ],
      basic: [
        ask("Lowest note", r`A pipe $0.5$ m long is closed at one end. $v = 340$ m/s. Lowest frequency?`, r`$L = \frac{\lambda}{4}$, so $\lambda = 2$ m and $f = 170$ Hz.`, undefined, after(pipeWave("closed", 1, "L = λ/4 = 0.5 m"))),
        idea("Two kinds of pipe", r`f_{\text{open}} = \frac{nv}{2L}, \qquad f_{\text{closed}} = \frac{(2n-1)v}{4L}`, ["Open end: antinode. Closed end: node.", "Open pipe: every harmonic.", "Closed pipe: odd harmonics only.", r`Same length: open fundamental is twice the closed one.`], pipePair({ kind: "open", harmonic: 1, long: 1, says: "open: L = λ/2" }, { kind: "closed", harmonic: 1, long: 1, says: "closed: L = λ/4" })),
        q("a3b725cc-1096-408c-9fc2-78387f37b0ea", after(pipeWave("open", 8, "eighth harmonic, 2.2 kHz")), { faster: r`Fundamental is $\frac{330}{1.2} = 275$ Hz. Then $2200 \div 275 = 8$.` }),
        q("25777337-dde9-4357-adcd-dc444cfb6e0a", after(pipeWave("closed", 5, "second overtone = 5th harmonic")), { faster: "In a closed pipe nodes and antinodes are always equal in number. Only one option has them equal." }),
      ],
      build: [
        ask("Which harmonic", "The first overtone of a closed pipe is which harmonic?", "The third. A closed pipe has no second harmonic.", undefined, after(pipeWave("closed", 3, "first overtone = 3rd harmonic"))),
        idea("Overtone to harmonic", undefined, [r`Open pipe, $p$th overtone: harmonic $p + 1$.`, r`Closed pipe, $p$th overtone: harmonic $2p + 1$.`, "Unison means the two frequencies are equal.", "Cancel v, and the ratio of lengths is left."], pipePair({ kind: "open", harmonic: 2, long: 1, says: "open, 1st overtone: 2nd" }, { kind: "closed", harmonic: 3, long: 1, says: "closed, 1st overtone: 3rd" })),
        q("a7ea825f-cd80-44f8-b02c-f48f146949b8", after(pipePair({ kind: "closed", harmonic: 3, long: 3, says: "closed, length 3" }, { kind: "open", harmonic: 2, long: 4, says: "open, length 4" })), { faster: r`Ratio of lengths = closed harmonic : twice the open harmonic = $3 : 4$.` }),
        q("74690b9a-1a8a-412d-b6f8-395ceeb1c1f0", after(pipePair({ kind: "closed", harmonic: 1, long: 1, says: "closed, L" }, { kind: "open", harmonic: 3, long: 6, says: "open, 6L" })), { trap: "Second overtone of an open pipe is the third harmonic. Using 2 gives X = 4." }),
        q("ca1bbeb9-dfb2-4549-9de5-1e922aeb4a6f", dipped(2 / 3, "2/3", "L/3"), { trap: "Water closes the lower end. The column is now a closed pipe, so use 4 times its length." }),
      ],
      exam: [
        idea("Resonance tube and wire", r`l = \frac{(2n-1)\lambda}{4}, \qquad f = \frac{p}{2l}\sqrt{\frac{T}{\mu}}`, ["Air lengths that resonate: 1, 3, 5 quarter waves.", "Least water means the longest air column that fits.", r`Same material and tension: $f \propto \frac{p}{lr}$.`, "End correction: add 0.6r to the length at each open end."], resonanceTube({ l1: 17, l2: 51, says: "a 500 Hz fork, v = 340 m/s" })),
        q("8998c8f3-e3cd-4715-959a-b3b274b46527", after(pipeWave("closed", 5, "air 125 cm, water 25 cm")), { trap: "75 cm is the water at the second resonance. A longer air column, 125 cm, still fits." }),
        q("98bb87a4-c27b-4344-9cc5-8e551e49058a", after(wires()), { faster: r`$\frac{2}{l_1 (2r)} = \frac{3}{l_2\, r}$, so $l_1 : l_2 = 1 : 3$.` }),
        q("e2625ae5-b065-43ba-8d7c-2c1cf634d9cf", stringWave(1, "225 N, then 256 N"), { faster: "The wire goes from 15 parts to 16. The fork is 6 Hz from both, so one part is 12 Hz. The wire goes 180 to 192, the fork is 186." }),
        challenge("52bfb380-9ebf-42b8-af39-b39a0bf1b06c", after(pipePair({ kind: "open", harmonic: 2, long: 1, says: "open: 2 × 200 = 400 Hz" }, { kind: "closed", harmonic: 5, long: 1, says: "closed: 5 × 100 = 500 Hz" }))),
      ],
      close: [
        wrong("Overtone taken as harmonic", "The first overtone of a closed pipe is 2 times the fundamental.", "It is 3 times. A closed pipe has only odd harmonics.", pipeWave("closed", 3, "first overtone = 3rd harmonic")),
        recap("Change every overtone into a harmonic first.", r`Open: $\frac{v}{2L}$. Closed: $\frac{v}{4L}$.`, "Dipped in water: it becomes a closed pipe.", r`Same material and tension: $f \propto \frac{p}{lr}$.`),
        ...homework("98ec6f72-3440-4a5d-9b52-18e8813e14cd", "c8022e83-b22f-480b-a307-c0be6013306e", "926b3022-528c-4972-81d8-383676c4f1b4", "a73377ab-00b6-4463-896e-95decf779cf0", "89435687-6d67-4c4c-9f60-f72e24b440b2", "e68a7892-b593-44f7-86d2-791b2361e367"),
      ],
    },
    {
      title: "Doppler effect",
      goal: "Put the speeds in the right place, with the right signs, including passing sources and echoes.",
      recall: [
        ask("Change the unit", "A train moves at 72 km/h. What is this in m/s?", r`$72 \times \frac{5}{18} = 20$ m/s.`),
        ask("One wave", r`A $300$ Hz note travels at $330$ m/s. Find its wavelength.`, r`$\lambda = \frac{v}{f} = 1.1$ m.`, undefined, after(travellingWave({ wavelength: "λ = 1.1 m" }))),
      ],
      basic: [
        ask("Ambulance", "An ambulance comes towards you. Is the siren higher or lower than when it stands?", "Higher. The waves reach you closer together.", undefined, after(doppler(1, 0, { source: "coming", observer: "you" }))),
        idea("One formula", r`f' = f\,\frac{v \pm v_o}{v \mp v_s}`, ["Observer on top, source below.", "Upper signs when moving towards.", "Coming closer raises the pitch.", "A moving source also changes the wavelength."], doppler(1, 0, { source: "vₛ", observer: "at rest" })),
        q("2d56478f-b798-42e4-bf27-e76bad630e44", doppler(1, 0, { source: "34 m/s", observer: "at rest" }), { faster: r`The source comes at one tenth of $v$, so $f' = 400 \times \frac{10}{9} \approx 444$.` }),
        q("b130709e-a182-454e-99f8-f0e98ab9ef65", doppler(0, 1, { source: "at rest", observer: "v/5" }), { trap: "25% belongs to a SOURCE coming at v/5. A moving observer gives exactly one fifth more." }),
      ],
      build: [
        ask("Who moves?", "Same speed: is it the same if you walk to the horn, or the horn comes to you?", "No. The moving source changes the pitch more.", undefined, doppler(0, 1, { source: "horn", observer: "you walk" })),
        idea("Passing and coming back", r`\frac{f_{\text{before}}}{f_{\text{after}}} = \frac{v + v_s}{v - v_s}`, [r`Source passing: $v - v_s$ first, then $v + v_s$.`, r`Observer: $v + v_o$ going to it, $v - v_o$ going away.`, "Write both, then divide. f cancels."], passing("vₛ", "frequency f")),
        q("6930e25b-6924-428c-9755-c8b578670051", { faster: r`The source comes at one tenth of $v$, so $f' = 450 \times \frac{10}{9} = 500$.` }),
        q("3902be19-ece2-4e45-b0b3-007e8f711cc6", passing("20 m/s", "510 Hz"), { faster: r`Approaching must be above 510 and receding below. Then $510 \times \frac{320}{300} = 544$.` }),
        q("c02f301f-b287-4f1c-a0ab-9272f08d9284", passing("vₛ", "1000 Hz"), { faster: r`$\frac{v_s}{v} = \frac{11 - 9}{11 + 9} = \frac{1}{10}$.` }),
        q("be21d23b-de8a-4752-a5b3-ad756df93f7c", walking("V₁"), { faster: r`$\frac{V}{V_1} = \frac{2 + 1}{2 - 1} = 3$.` }),
      ],
      exam: [
        idea("Both move, and echoes", r`f_{\text{wall}} = f\,\frac{v}{v - v_1}, \qquad f_{\text{heard}} = f_{\text{wall}}\,\frac{v + v_1}{v}`, ["Both moving: one speed on top, one below.", "Wall echo: the driver is first a source.", "On the way back the driver is an observer."], wall()),
        q("a65a57c9-ceaf-49fd-941f-3d7f3d1fa45f", doppler(1, -1, { source: "V/3", observer: "V/5" }), { trap: "Moving away takes a minus on top. The source coming takes a minus below." }),
        q("aa61380d-c036-4363-b82e-47948d5a99a3", wall(), { faster: r`Car going to the wall hears a higher note, so the fraction is above 1: $\frac{V + V_1}{V - V_1}$.` }),
        challenge("379cb06c-74f0-4522-a9b2-e51bb765ef4a", leaving(), { faster: r`Heard $94\%$ means $v_0 = 6\%$ of $330$, about $20$ m/s. Then $s = \frac{20^2}{2 \times 2} = 100$ m.` }),
      ],
      close: [
        wrong("Signs when moving apart", "Put plus on top whenever the observer moves.", r`Moving away lowers the pitch: $v - v_o$ on top, $v + v_s$ below.`, doppler(-1, -1, { source: "going away", observer: "going away" })),
        recap("Observer on top, source below.", "Towards raises, away lowers.", r`Passing source, before ÷ after: $\frac{v + v_s}{v - v_s}$.`, r`Wall echo: $\frac{v + v_1}{v - v_1}$.`),
        ...homework("f6216dbf-1cd7-46e5-90db-681e592e799d", "8f9df23f-2128-4328-9739-374222f4a98a", "7aed8963-246a-4d75-bd28-2de8e6b09498", "c84d70c7-8c08-4c35-be6e-c7a8fe15985b", "20660e8a-a8c5-40eb-ace8-65b651a31686", "3470508b-fadc-4a52-a62e-23d6d26ac5fc"),
      ],
    },
  ]
);
