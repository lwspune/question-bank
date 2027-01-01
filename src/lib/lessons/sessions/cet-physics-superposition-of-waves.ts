import { circle, figure, line, numberLine, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { bars, withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

type Point = [number, number];
const path = (at: Point[], look: { ink?: number; dashed?: boolean; step?: number } = {}): Shape => ({ type: "line", at, ...look });
/** A curve from x = a to x = b on the drawing. */
const curve = (a: number, b: number, f: (u: number) => number, look: { ink?: number; dashed?: boolean; step?: number } = {}) =>
  path(Array.from({ length: 161 }, (_, i): Point => [a + ((b - a) * i) / 160, f(i / 160)]), look);
const dot = (x: number, y: number, step?: number) => circle(x, y, 6, { fill: 1, step });
/** A thin arrow with its head at `to`. */
const arrow = (from: Point, to: Point, look: { ink?: number; dashed?: boolean; step?: number } = {}): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const back = (turn: number): Point => [to[0] - 14 * Math.cos(a + turn), to[1] - 14 * Math.sin(a + turn)];
  return [path([from, to], look), path([back(0.45), to, back(-0.45)], { ...look, dashed: false })];
};
/** A length marked between x = a and x = b. */
const span = (a: number, b: number, y: number, says: string, step?: number): Shape[] => [
  line([a, y], [b, y], { step }),
  line([a, y - 8], [a, y + 8], { step }),
  line([b, y - 8], [b, y + 8], { step }),
  words((a + b) / 2, y + 24, says, { bold: true, step }),
];

/** `n` whole waves, with marks (in wavelengths from the left) under it. `second` is a wave that lags by that part of a wave. */
function wave(alt: string, n: number, marks: [from: number, to: number, says: string][] = [], second?: number, names?: [string, string]): FigurePicture {
  const x = (waves: number) => 40 + (480 * waves) / n;
  return figure(
    alt,
    150 + 46 * marks.length,
    line([30, 80], [530, 80]),
    // The names sit above a crest of the first wave and a crest of the second.
    ...(names ? [words(x(0.25), 12, names[0], { bold: true }), words(x(1), 12, names[1], { bold: true, step: 1 })] : []),
    curve(40, 520, (u) => 80 - 55 * Math.sin(2 * Math.PI * n * u), { ink: 0 }),
    ...(second === undefined ? [] : [curve(40, 520, (u) => 80 - 55 * Math.sin(2 * Math.PI * (n * u - second)), { ink: 1, step: 1 })]),
    ...marks.flatMap(([a, b, says], i) => [dot(x(a), 80 - 55 * Math.sin(2 * Math.PI * a), i + 1), dot(x(b), 80 - 55 * Math.sin(2 * Math.PI * b), i + 1), ...span(x(a), x(b), 158 + 46 * i, says, i + 1)])
  );
}

/** A particle bobs up and down while the wave goes along. */
function bobbing(alt: string, says: string): FigurePicture {
  const y = (u: number) => 100 - 55 * Math.sin(4 * Math.PI * u);
  return figure(
    alt,
    210,
    line([30, 100], [530, 100]),
    curve(40, 520, y, { ink: 0 }),
    dot(100, 45),
    ...arrow([76, 55], [76, 145], { step: 1 }),
    ...arrow([76, 145], [76, 55], { step: 1 }),
    ...arrow([250, 180], [420, 180], { ink: 1, step: 2 }),
    words(235, 180, says, { side: "end", bold: true, step: 2 })
  );
}

/** Two sources of equal energy: a quick small wave and a slow tall one. */
const equalEnergy = figure(
  "a quick small wave above a slow wave four times as tall",
  300,
  words(40, 18, "P: n", { side: "start", bold: true }),
  line([30, 60], [530, 60]),
  curve(40, 520, (u) => 60 - 20 * Math.sin(16 * Math.PI * u), { ink: 0 }),
  words(40, 108, "Q: n/4", { side: "start", bold: true, step: 1 }),
  line([30, 205], [530, 205]),
  curve(40, 520, (u) => 205 - 80 * Math.sin(4 * Math.PI * u), { ink: 1, step: 1 })
);

/** A sine squared wave never goes below zero. */
const squared = figure(
  "a sine squared wave: humps all above the line, two for each turn of the sine",
  200,
  line([30, 130], [530, 130]),
  line([30, 70], [530, 70], { dashed: true }),
  curve(40, 520, (u) => 130 - 120 * Math.sin(3 * Math.PI * u) ** 2, { ink: 0 }),
  ...span(120, 280, 156, "π/k")
);

/** Waves in step and what they add up to. */
const inStep = figure(
  "two waves of height 3 in step, and their sum of height 6",
  230,
  line([30, 110], [530, 110]),
  curve(40, 520, (u) => 110 - 45 * Math.sin(4 * Math.PI * u), { ink: 0 }),
  curve(40, 520, (u) => 110 - 90 * Math.sin(4 * Math.PI * u), { ink: 1, step: 1 }),
  words(160, 40, "6", { bold: true, step: 1 }),
  words(100, 100, "3", { bold: true })
);

/** Strings one under another, each with its length and loops. */
function strings(alt: string, ...list: [long: number, loops: number, says: string][]): FigurePicture {
  return figure(
    alt,
    list.length * 130,
    ...list.flatMap(([long, p, says], i) => {
      const mid = 50 + 130 * i;
      const b = 40 + 480 * long;
      const y = (u: number) => 35 * Math.sin(p * Math.PI * u);
      return [
        line([40, mid - 40], [40, mid + 40]),
        line([b, mid - 40], [b, mid + 40]),
        curve(40, b, (u) => mid - y(u), { ink: i % 2, step: i + 1 }),
        curve(40, b, (u) => mid + y(u), { ink: i % 2, step: i + 1 }),
        words(40, mid + 62, says, { side: "start", bold: true, step: i + 1 }),
      ];
    })
  );
}

/** A wire from end A with two bridges. */
const bridges = figure(
  "a 110 cm wire with bridges 60 cm and 90 cm from end A",
  170,
  line([40, 60], [520, 60], { ink: 0 }),
  ...[60, 90].map((x) => poly([[40 + (480 * x) / 110, 62], [28 + (480 * x) / 110, 92], [52 + (480 * x) / 110, 92]], { step: 1 })),
  words(40, 30, "A", { bold: true }),
  words(520, 30, "B", { bold: true }),
  ...span(40, 40 + (480 * 60) / 110, 110, "60 cm", 1),
  ...span(40 + (480 * 60) / 110, 40 + (480 * 90) / 110, 110, "30 cm", 2),
  ...span(40 + (480 * 90) / 110, 520, 110, "20 cm", 3)
);

/** Two wires joined end to end, drawn to their lengths. */
const joined = figure(
  "a thin wire 4.8 m long joined to a thick wire 2.56 m long, with a pulse at end P",
  150,
  line([40, 60], [353, 60], { ink: 0 }),
  line([353, 55], [520, 55], { ink: 1 }),
  line([353, 60], [520, 60], { ink: 1 }),
  line([353, 65], [520, 65], { ink: 1 }),
  ...arrow([60, 28], [160, 28], { step: 1 }),
  words(40, 90, "P", { bold: true }),
  words(353, 90, "Q", { bold: true }),
  words(520, 90, "R", { bold: true }),
  words(196, 124, "4.8 m", { bold: true }),
  words(436, 124, "2.56 m", { bold: true })
);

/** A string held at both ends in `p` loops. */
function stand(alt: string, p: number, says: string, under?: string): FigurePicture {
  const y = (u: number) => 55 * Math.sin(p * Math.PI * u);
  return figure(
    alt,
    under ? 220 : 192,
    line([40, 30], [40, 130]),
    line([520, 30], [520, 130]),
    curve(40, 520, (u) => 80 - y(u), { ink: 0 }),
    curve(40, 520, (u) => 80 + y(u), { ink: 0, step: 1 }),
    ...Array.from({ length: p + 1 }, (_, i) => dot(40 + (480 * i) / p, 80, 2)),
    ...span(40, 520, 152, says),
    ...(under ? [words(280, 206, under, { bold: true, step: 2 })] : [])
  );
}

type Pipe = { closed: boolean; /** Quarter waves in the air column. */ quarters: number; says: string; /** Length of the air, as a part of the longest. */ long?: number; /** Part of the whole tube under water. */ water?: number };
/** Pipes one under another, each with the swing of the air drawn in it. A closed end is on the left. */
function pipes(alt: string, ...list: Pipe[]): FigurePicture {
  return figure(
    alt,
    list.length * 128 + 8,
    ...list.flatMap((p, i) => {
      const top = 40 + 128 * i;
      const mid = top + 40;
      const whole = 480 * (p.long ?? 1);
      const wet = whole * (p.water ?? 0);
      const [a, b] = [40 + wet, 40 + whole];
      const swing = (u: number) => 32 * Math.abs(p.closed ? Math.sin((p.quarters * Math.PI * u) / 2) : Math.cos((p.quarters * Math.PI * u) / 2));
      return [
        words(40, top - 18, p.says, { side: "start", bold: true }),
        ...(wet ? [poly([[40, top], [a, top], [a, top + 80], [40, top + 80]], { fill: 0, step: 1 })] : []),
        line([40, top], [b, top]),
        line([40, top + 80], [b, top + 80]),
        ...(p.closed ? [line([a, top], [a, top + 80])] : []),
        curve(a, b, (u) => mid - swing(u), { ink: i % 2, step: i + 1 }),
        curve(a, b, (u) => mid + swing(u), { ink: i % 2, step: i + 1 }),
      ];
    })
  );
}

/** Two amplitudes at an angle, and their sum. */
function phasors(alt: string, a: number, b: number, degrees: number, names: [string, string, string]): FigurePicture {
  const t = (degrees * Math.PI) / 180;
  const raw: Point[] = [[0, 0], [a, 0], [b * Math.cos(t), b * Math.sin(t)], [a + b * Math.cos(t), b * Math.sin(t)]];
  const xs = raw.map((p) => p[0]);
  const k = Math.min(300 / (Math.max(...xs) - Math.min(...xs)), 170 / (Math.max(...raw.map((p) => p[1])) || 1));
  const [O, A, B, R] = raw.map(([x, y]): Point => [130 + (x - Math.min(...xs)) * k, 210 - y * k]);
  return figure(
    alt,
    260,
    ...arrow(O, A, { ink: 0 }),
    ...arrow(O, B, { ink: 1, step: 1 }),
    line(A, R, { dashed: true, step: 2 }),
    line(B, R, { dashed: true, step: 2 }),
    ...arrow(O, R, { step: 3 }),
    words((O[0] + A[0]) / 2, 236, names[0], { bold: true }),
    words((O[0] + B[0]) / 2 - 18, (O[1] + B[1]) / 2 - 8, names[1], { side: "end", bold: true, step: 1 }),
    words(R[0] + 14, R[1], names[2], { side: "start", bold: true, step: 3 })
  );
}

/** One second of two notes that differ by `n` hertz: the loudness swells `n` times. */
function beatWave(alt: string, n: number, says: string, [a, b]: [number, number] = [1, 1]): FigurePicture {
  const env = (u: number) => (60 * Math.sqrt(Math.max(0, a * a + b * b + 2 * a * b * Math.cos(2 * Math.PI * n * u)))) / (a + b);
  return figure(
    alt,
    220,
    line([30, 85], [530, 85]),
    curve(40, 520, (u) => 85 - env(u) * Math.sin(2 * Math.PI * Math.min(9 * n, 27) * u), { ink: 0 }),
    curve(40, 520, (u) => 85 - env(u), { ink: 1, step: 1 }),
    curve(40, 520, (u) => 85 + env(u), { ink: 1, step: 1 }),
    ...span(40, 40 + 480 / n, 170, says, 2)
  );
}

/** A wire over two bridges, pulled by a hanging load over a pulley. */
function sono(alt: string, loops: number, load: string, water = false, long?: string): FigurePicture {
  const y = (u: number) => 26 * Math.sin(loops * Math.PI * u);
  return figure(
    alt,
    250,
    line([30, 70], [80, 70]),
    curve(80, 400, (u) => 70 - y(u), { ink: 0 }),
    curve(80, 400, (u) => 70 + y(u), { ink: 0, step: 1 }),
    line([400, 70], [452, 70]),
    circle(452, 84, 14),
    line([466, 84], [466, 150]),
    poly([[80, 72], [68, 100], [92, 100]]),
    poly([[400, 72], [388, 100], [412, 100]]),
    poly([[436, 150], [496, 150], [496, 190], [436, 190]], { fill: 1 }),
    ...(water ? [poly([[410, 140], [522, 140], [522, 214], [410, 214]], { fill: 0, step: 1 }), words(466, 234, "water", { step: 1 })] : []),
    words(water ? 400 : 420, 170, load, { side: "end", bold: true }),
    ...(long ? span(80, 400, 120, long) : [])
  );
}

/** A source and a listener on one line, each with its speed. */
function movers(alt: string, source: string, listener: string, towards: { source?: boolean; listener?: boolean }): FigurePicture {
  return figure(
    alt,
    170,
    line([30, 110], [530, 110]),
    circle(110, 88, 20, { fill: 0 }),
    circle(450, 88, 20, { fill: 1 }),
    words(110, 140, source, { bold: true }),
    words(450, 140, listener, { bold: true }),
    ...(towards.source ? arrow([140, 60], [220, 60], { ink: 0, step: 1 }) : []),
    ...(towards.listener ? arrow([420, 60], [340, 60], { ink: 1, step: 1 }) : []),
    ...[44, 66, 88].map((rad, i) => path(Array.from({ length: 21 }, (_, k): Point => [110 + rad * Math.cos((k - 10) / 14), 88 + rad * Math.sin((k - 10) / 14)]), { step: i + 1, dashed: true }))
  );
}

/** MHT-CET Physics, Superposition of Waves. From the notes and the past questions. */
export const CET_PHYSICS_SUPERPOSITION_OF_WAVES = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Superposition of Waves", slug: "cet-physics-superposition-of-waves" },
  [
    {
      title: "Reading a progressive wave",
      goal: "Read frequency, wavelength and speed from a wave equation, and keep wave speed and particle speed apart.",
      recall: [
        ask("Count the waves", "A source makes 5 waves in a second, each 2 m long. How far does the wave go in that second?", "10 m, so the speed is 10 m/s.", r`$v = n\lambda$`, after(wave("five waves, one marked as a wavelength", 5, [[0, 1, "2 m"]]))),
        ask("Angle in the sine", r`In $y = A\sin\omega t$, what is the time for one cycle?`, r`$T = \frac{2\pi}{\omega}$.`),
      ],
      basic: [
        ask("Two speeds", "A floating cork sits on water as waves pass. Does the cork travel with the wave?", "No. It moves up and down. The wave moves along.", undefined, bobbing("a cork moves up and down as the wave goes along", "wave")),
        idea("The wave equation", r`y = A\sin(\omega t - kx), \qquad n = \frac{\omega}{2\pi},\ \lambda = \frac{2\pi}{k},\ v = \frac{\omega}{k}`, ["Speed: number with $t$ over number with $x$.", "Opposite signs: along $+x$. Same signs: along $-x$.", "The source fixes $n$. The medium fixes $v$."], wave("two waves with one wavelength marked", 2, [[0.25, 1.25, "λ = 2π/k"]])),
        q("626953d1-3351-447c-8b7a-653ffa72d29e", wave("four waves, one wavelength of 5 m marked", 4, [[0.25, 1.25, "5 m"]]), { trap: "54 waves are counted in a minute, not in a second. Divide by 60 first." }),
        q("8a621bab-afd0-43e3-80df-89808397ae93", after(wave("a wave with its wavelength of 100 m marked", 2, [[0.25, 1.25, "100 m"]])), { faster: r`$v = \frac{12\pi}{0.02\pi} = 600$. The $\pi$ cancels and the phase $\frac{\pi}{3}$ does not matter.` }),
        q("6cbff9dc-a923-40e7-be8a-9908a265fc75", { trap: "x is in cm, so the speed comes in cm/s. Turn it into m/s before you find the length." }),
      ],
      build: [
        ask("Which is bigger?", r`Wave: $y = 2\sin(3t - x)$ in metres. Wave speed? Largest particle speed?`, "3 m/s and 6 m/s.", r`$v = \frac{\omega}{k}$, $v_p = A\omega$.`),
        idea("Particle speed against wave speed", r`\frac{v_{p,\max}}{v} = Ak = \frac{2\pi A}{\lambda}`, [r`Particle: $v_{p,\max} = A\omega$, largest acceleration $A\omega^2$.`, "Wave speed stays the same. Particle speed keeps changing.", r`Energy of a wave $\propto n^2A^2$.`], bobbing("a particle moves up and down while the wave runs along", "v")),
        q("83b092d5-b353-4d21-b70f-54b599567a34", { faster: r`The ratio is just $Ak = 60 \times 10^{-6} \times 6$.`, trap: r`y is in micron. $Ak$ with $A = 60$ gives 360. Use $A = 60 \times 10^{-6}$ m.` }),
        q("9bf156a0-cfaf-46a9-abf5-81adefcc337e", { faster: r`$Ak = 2\pi ac = \frac12$, so $c = \frac{1}{4\pi a}$. The $b$ plays no part.` }),
        q("9f811263-1ebc-4dd6-99a8-f780830ac90c", after(equalEnergy), { trap: r`Energy goes as $n^2A^2$, so $nA$ stays the same. Quarter frequency needs four times the amplitude.` }),
      ],
      exam: [
        ask("Check one line", r`For $y = 3\sin\left(\frac{\pi t}{3} - \frac{\pi x}{5}\right)$, x in m, what is $\lambda$?`, "10 m.", r`$k = \frac{\pi}{5}$, $\lambda = \frac{2\pi}{k} = 10$.`),
        q("19659e85-6461-4bea-b5c7-9c12b496f154", after(wave("two waves with a wavelength of 10 m marked", 2, [[0.25, 1.25, "10 m"]])), { trap: "Amplitude = 3 looks right, but the option says cm. The equation is in metres." }),
        q("528f7a19-171f-48dd-9a6c-d2d130e2aaa6", { faster: r`$\lambda = 2\pi$ m means $k = 1$. Only one option has $1 \times x$.` }),
        q("42bdae79-d4de-4cb1-8993-0762e60c7486", { trap: "8 is with x and 4 is with t. The speed is 4 over 8, not 8 over 4." }),
        challenge("311b5e36-5926-4f1d-8d2c-005782849d97", after(squared), { trap: r`$A\sin^2\theta = \frac A2(1 - \cos 2\theta)$: swing $\frac A2$, beats at $2\omega$, so $\lambda = \frac{\pi}{k}$, not $\frac{2\pi}{k}$.` }),
      ],
      close: [
        wrong("Losing the π", r`In $12\pi t - 0.02\pi x$, taking $k = 0.02$.`, r`$k = 0.02\pi$. Then $v = \frac{12\pi}{0.02\pi} = 600$ m/s.`, wave("three waves with one of 100 m marked", 3, [[1.25, 2.25, "100 m"]])),
        recap(r`$v = n\lambda = \frac{\omega}{k}$.`, "Read the units of y and x first.", r`$\frac{v_p}{v} = Ak$.`, r`Energy $\propto n^2A^2$.`),
        ...homework("910fd989-d7a6-405c-a2da-44c9e24da4d2", "a4fa70d5-cb2c-47f0-912d-cfbd648a155b", "22c52bf6-dce7-4d43-ab19-65634b6cda4c", "cb14d935-d9b8-453c-ad85-ad0da58d386e", "ee4a9174-3de6-4ef2-9a1e-260609d24f32", "d45885e1-1578-42e1-b8e2-1c04e8200640"),
      ],
    },
    {
      title: "Phase, path and adding two waves",
      goal: "Turn phase difference into path difference and back, and add two waves at a point.",
      recall: [
        ask("Degrees to radians", r`What is $60^\circ$ in radians? What part of a full turn is it?`, r`$\frac{\pi}{3}$, one sixth of a turn.`),
        ask("Wavelength first", "Speed 300 m/s, frequency 500 Hz. Wavelength?", "0.6 m.", r`$\lambda = \frac{v}{n}$`, after(wave("two waves with a wavelength of 0.6 m", 2, [[0.25, 1.25, "0.6 m"]]))),
      ],
      basic: [
        ask("Part of a wave", "Two points are a quarter wavelength apart. What is their phase difference?", r`$\frac{\pi}{2}$.`, undefined, after(wave("two points a quarter wave apart", 2, [[0.25, 0.5, "λ/4"]]))),
        idea("Phase and path", r`\Delta\phi = \frac{2\pi}{\lambda}\,\Delta x`, [r`One full wave $\lambda$ is a phase of $2\pi$.`, r`$60^\circ$ is $\frac{\lambda}{6}$. $90^\circ$ is $\frac{\lambda}{4}$.`, r`Find $\lambda = \frac{v}{n}$ first.`], wave("one wavelength and one sixth of it marked", 2, [[0.25, 1.25, "λ = 2π"], [0.25, 0.4167, "λ/6 = 60°"]])),
        q("665f3e1c-ed31-4b7d-b029-deafb2a453f5", wave("two points a sixth of a wave apart", 2, [[0.25, 0.4167, "60°"]]), { faster: r`$60^\circ$ means $\frac{\lambda}{6} = \frac{336}{6 \times 400}$.` }),
        q("3f487029-5e21-4833-b0c8-11a861c90186", after(wave("two points five sixths of a wave apart", 2, [[0.25, 1.0833, "10 cm"]])), { faster: r`$\lambda = 12$ cm, and 10 cm is $\frac56$ of it. So $\frac56 \times 2\pi$.` }),
        q("65329e7b-e66f-49d7-a7a2-225a28cc916b", { trap: r`$x$ is only one sixth of the wave. Take $\lambda = 6x$, not $x$.` }),
      ],
      build: [
        ask("In step or not", "Two waves of amplitude 3 meet fully in step. What is the total? Fully opposite?", "6, and 0.", undefined, inStep),
        idea("Adding two waves", r`R^2 = a_1^2 + a_2^2 + 2a_1a_2\cos\phi`, [r`$\phi = 0$: add. $\phi = \pi$: subtract.`, r`$\phi = 90^\circ$: $\sqrt{a_1^2 + a_2^2}$.`, r`Intensity goes the same way: $I = I_1 + I_2 + 2\sqrt{I_1I_2}\cos\phi$.`], phasors("two amplitudes at an angle and their sum", 3, 2, 60, ["a₁", "a₂", "R"])),
        q("203b4751-8410-4c0f-8f0b-662c6063e684", phasors("equal amplitudes at a right angle", 1, 1, 90, ["A", "A", "R"]), { trap: r`$2A$ is for waves in step. At $90^\circ$ the sum is $\sqrt2\,A$.` }),
        q("226eee37-734d-4670-83be-537ca08fc183", phasors("equal amplitudes at 120 degrees", 1, 1, 120, ["A", "A", "R"]), { faster: r`Equal amplitudes: $R = 2A\cos\frac{\phi}{2} = 2A\cos 60^\circ$.` }),
        q("062ec64a-d67f-4f1e-aa11-20a41418e622", wave("two points a quarter wave apart", 2, [[0.25, 0.5, "90°"]]), { faster: r`$\Delta x = \frac{\Delta\phi}{k} = \frac{\pi/2}{4}$. The 5 and the 12 are not needed.` }),
      ],
      exam: [
        ask("Sine and cosine", r`By how much is $\cos\theta$ ahead of $\sin\theta$?`, r`By $\frac{\pi}{2}$, since $\cos\theta = \sin\left(\theta + \frac{\pi}{2}\right)$.`, undefined, after(wave("a sine wave and a cosine wave", 2, [], -0.25, ["sin θ", "cos θ"]))),
        idea("A mixed pair", r`a\cos(\theta + \phi) = a\sin\left(\theta + \phi + \frac{\pi}{2}\right)`, ["Turn the cosine into a sine first.", r`Then the phase difference is $\phi + \frac{\pi}{2}$.`, r`Path difference: times $\frac{\lambda}{2\pi}$.`], wave("the cosine peaks a quarter wave before the sine", 2, [[1, 1.25, "λ/4"]], -0.25, ["sin θ", "cos θ"])),
        q("1f2f1a47-4d51-41ad-be76-7a7cc3629384", after(wave("two waves one third of a wave apart", 2, [], -0.3333)), { trap: r`$\frac{\pi}{2}$ alone gives $\frac{\lambda}{4}$. Add the $\frac{\pi}{6}$ too.` }),
        q("135ed068-b1e5-4cfe-a038-7988ce2c7fe0", { faster: r`Put $\Phi = \frac{\pi}{2}$: the waves are exactly opposite, so the path is $\frac{\lambda}{2}$. Only one option gives that.` }),
        q("549a2fdf-ee1d-45bf-91e0-6371459a0c96", after(wave("two waves one third of a wave apart", 2, [], -0.3333)), { trap: r`Do not stop at $\frac{\pi}{6}$. The cosine is already $\frac{\pi}{2}$ ahead.` }),
        challenge("8da2c689-6aa4-4012-a277-3a811cb76474", wave("40 cm is four fifths of a wave", 2, [[0.25, 1.05, "40 cm"]]), { faster: r`$1.6\pi$ is 0.8 of a wave, so $\lambda = 50$ cm.` }),
      ],
      close: [
        wrong("Adding at 90°", r`Two waves of amplitude $A$, $90^\circ$ apart, give $2A$.`, r`They give $\sqrt2\,A$. Only waves in step add directly.`, phasors("equal amplitudes at a right angle", 1, 1, 90, ["A", "A", "√2 A"])),
        recap(r`$\lambda = \frac{v}{n}$, then $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$.`, "Turn cosine into sine before you compare.", r`$R^2 = a_1^2 + a_2^2 + 2a_1a_2\cos\phi$.`),
        ...homework("4a03be85-d7f6-4dd6-961e-2d5141010089", "b9ad0011-7ac7-46a8-ab15-d43ffd5161f2", "a08313e7-5812-487b-8248-40b23858ae31", "3ee64a2c-837c-41ba-a2e6-7dcca219f3db", "13451384-6aad-42e0-babf-ec01ea6131d2", "ad94a88d-59ce-4b4b-8ed4-6bd7726c5d52", "8afd711f-02b2-46ec-b781-f900719a4e31"),
      ],
    },
    {
      title: "Waves on a stretched string",
      goal: "Find the speed of a wave on a string, and see how length, thickness, tension and density change the note.",
      recall: [
        ask("Root of the ratio", "If a number becomes 1.44 times, what happens to its square root?", "It becomes 1.2 times."),
        ask("Mass per metre", "A string of 2 m has a mass of 0.2 kg. Mass per metre?", "0.1 kg/m."),
      ],
      basic: [
        ask("Tighter string", "You tighten a guitar string. Does the note go up or down?", "Up: the wave runs faster on it.", undefined, sono("a wire stretched by a hanging load", 1, "T")),
        idea("Speed on a string", r`v = \sqrt{\frac{T}{\mu}}, \qquad n_p = \frac{p}{2L}\sqrt{\frac{T}{\mu}}`, [r`$\mu$ is mass per metre, $= \pi r^2\rho$.`, r`So $v \propto \sqrt{T}$, not $T$.`, "First the speed, then the time or the frequency."], graph("wave speed against tension grows as its square root", { from: 0, to: 9.6, low: 0, high: 3.4, curves: [{ f: Math.sqrt, says: "v" }], dots: [[1, 1, ""], [4, 2, ""], [9, 3, ""]], across: [[1, "T"], [4, "4T"], [9, "9T"]] })),
        q("c7eaffad-e902-48b6-8874-e70dc4862209", bars(["speed", [[150, "150"]]], ["new speed", [[180, "180 m/s"]]]), { trap: "A 20% rise in speed needs more than 20% in tension. It goes as the square." }),
        q("3aad3bfb-6bed-451b-9bd2-762aec4eb041", wave("a wave on a string", 2, [[0.25, 1.25, "2π m"]]), { faster: r`$v = 15$ from $x + 15t$, then $T = \mu v^2 = 10^{-3} \times 225$.` }),
        q("dc6a411f-b701-4b51-8caa-281b770cf6b2", { faster: r`$t = \sqrt{\frac{mL}{T}} = \sqrt{\frac{0.2 \times 2}{2.5}} = 0.4$ s.` }),
      ],
      build: [
        ask("Double everything", "A string's length doubles, tension and thickness stay. What happens to the note?", "It halves.", r`$n \propto \frac1L$`, after(strings("a string of length L and one of length 2L", [0.5, 1, "L"], [1, 1, "2L"]))),
        idea("What the note depends on", r`n \propto \frac{1}{L d}\sqrt{\frac{T}{\rho}}`, [r`Twice the length: half the note.`, r`Twice the diameter: half the note.`, r`Twice the tension: $\sqrt2$ times.`], graph("the note falls as the length grows", { from: 0, to: 4.4, low: 0, high: 2.2, curves: [{ f: (x) => 1 / x, says: "n" }], dots: [[1, 1, ""], [2, 0.5, ""]], across: [[1, "L"], [2, "2L"]] })),
        q("7301a7ce-2239-4cf2-908c-ea476e5ac8c7", { faster: r`$n \propto \frac{1}{Lr}$, and both double: one quarter.` }),
        q("475d3614-628f-49e1-821a-92e9a23ea469", sono("a shorter wire under more tension", 1, "1.44 T"), { trap: "Take the root of 1.44 and divide by 0.6, the length left. Do not use 0.4, the part cut." }),
        q("f760ceb8-c81b-4a06-902b-f304f5a2a58c", after(bars(["A: L, d", [[6, "nA"]]], ["B: 2L, 3d", [[1, "nB"]]])), { faster: r`Length $\times 2$ and diameter $\times 3$ give $\frac16$. $T$ and $\rho$ both double and cancel.` }),
      ],
      exam: [
        ask("Which force?", "A metal bob hangs on the wire. You dip it in water. Does the tension rise or fall?", "It falls: water pushes the bob up.", undefined, sono("the load hanging in water", 1, "bob", true)),
        idea("Bob in water", r`\frac{n_1}{n_2} = \sqrt{\frac{T_{\text{air}}}{T_{\text{water}}}} = \sqrt{\frac{d}{d-1}}`, [r`$d$ is the specific gravity of the bob.`, "In water the pull is less by the weight of water pushed aside.", "Less pull, lower note."], bars(["pull in air", [[8, "d"]]], ["pull in water", [[7, "d − 1"]]])),
        q("4a40e26f-c1b7-47fa-922c-26ecbf17f14e", sono("the load in water lowers the note", 1, "bob", true), { faster: r`$n_2 = 0$ means $d = 1$. $n_2$ close to $n_1$ means a huge $d$. Only $\frac{n_1^2}{n_1^2 - n_2^2}$ does both.` }),
        q("9359db04-48d7-494a-9c8c-ad8eac52622e", sono("more load, faster wave", 1, "2 kg wt"), { trap: "Three times the speed needs 9 times the tension, 18 kg wt. The question asks only the increase." }),
        challenge("c21c468f-227d-4cbe-98d6-89b8ec646b1f", joined, { faster: "Find the two times apart, 0.06 s and 0.08 s, then add." }),
      ],
      close: [
        wrong("Tension itself", r`$n \propto T$, so 44% more tension is 44% more frequency.`, r`$n \propto \sqrt{T}$: $\sqrt{1.44} = 1.2$, only 20% more.`, bars(["tension", [[144, "1.44"]]], ["frequency", [[120, "1.2"]]])),
        recap(r`$v = \sqrt{\frac{T}{\mu}}$.`, r`$n \propto \frac{1}{Ld}\sqrt{\frac{T}{\rho}}$.`, r`Bob in water: $\sqrt{\frac{d}{d-1}}$.`),
        ...homework("8fb1a3c4-9654-4d26-af5b-64093d0c1668", "c9c0ac81-2373-47a9-8c45-367484e79697", "48f3d633-8a5d-43ff-b988-ddd311ddd2e9", "f202324a-5d25-492f-a932-a41ccc5b4d13", "754a3b09-ea43-41c0-8612-f72af3014b09", "34131594-3c9d-44d9-9628-ccdd61c7bc6c"),
      ],
    },
    {
      title: "Standing waves: nodes and loops",
      goal: "Count nodes and loops on a string, and use the loops to find wavelength, frequency and load.",
      recall: [
        ask("Two same waves", "Two equal waves run in opposite ways. Do the crests travel?", "No. The pattern stands still.", undefined, stand("a standing wave in two loops", 2, "one λ")),
        ask("Half a wave", "One loop of a standing wave is what part of a wavelength?", r`Half: $\frac{\lambda}{2}$.`, undefined, after(stand("one loop", 1, "λ/2"))),
      ],
      basic: [
        ask("Count them", "A string makes 3 loops. How many nodes, counting the ends?", "4 nodes.", undefined, after(stand("three loops with four nodes", 3, "3 loops"))),
        idea("Nodes and antinodes", r`y = 2A\sin kx\cos\omega t`, [r`Node to node: $\frac{\lambda}{2}$. Node to next antinode: $\frac{\lambda}{4}$.`, r`$p$ loops: $p + 1$ nodes, $L = p\frac{\lambda}{2}$.`, "The first overtone has 2 loops, the second has 3."], stand("two loops, three nodes", 2, "L = 2 × λ/2")),
        q("7354eb9b-a266-45f6-8b09-d88c5e82e574", after(stand("two loops make one wavelength of 20 cm", 2, "λ = 20 cm")), { trap: r`$\lambda = 20$ cm, but node to antinode is only a quarter of it.` }),
        q("b5a678cd-7f5e-4719-9df1-8133f5b777db", after(stand("second overtone: three loops", 3, "L")), { trap: r`Second overtone is 3 loops, not 2. Antinodes sit in the middle of each loop.` }),
        q("fb0135f3-488e-4c0d-a27a-9bdb4dc2f9c8", after(stand("four nodes give three loops", 3, "L", "x = 4")), { faster: r`Try 2 nodes: one loop, $L = \frac{\lambda}{2}$. Only $\frac{(x-1)\lambda}{2}$ gives that.` }),
      ],
      build: [
        ask("Next one up", "A string resonates at 100 Hz as its first note. Name the next two.", "200 Hz and 300 Hz.", undefined, after(stand("two loops", 2, "200 Hz"))),
        idea("Neighbouring notes", r`n_p = \frac{p\,v}{2L}`, ["All whole multiples of the first note are there.", "Two neighbouring resonances differ by the first note.", r`Wires in unison: $\frac{p_1}{L_1 r_1} = \frac{p_2}{L_2 r_2}$ for same tension and material.`], stand("five loops on a string", 5, "L")),
        q("3386b630-f1d4-466a-ba87-f13e71cc72f9", after(stand("three loops at the lower frequency", 3, "75 cm", "315 Hz")), { faster: "The difference 420 − 315 = 105 is the answer." }),
        q("a5fc4d8e-5e0c-446d-8761-9098218e8698", after(stand("four loops", 4, "L", "320 Hz")), { faster: r`$p = \frac{320}{400 - 320} = 4$.` }),
        q("975d6907-f3a8-4f3f-8dbf-62635ee8148d", after(strings("first overtone of one wire and second overtone of another", [1 / 3, 2, "wire 1, radius 2r"], [1, 3, "wire 2, radius r"])), { trap: "First overtone is 2 loops, second overtone is 3 loops. Thicker wire also means a lower speed." }),
      ],
      exam: [
        ask("Same fork, less pull", "Less load on the wire, same fork. More loops or fewer?", "More: the wave is slower, so each loop is shorter.", undefined, after(sono("more loops under less load", 3, "load"))),
        idea("Fork fixed, load changed", r`p\sqrt{T} = \text{constant}`, [r`Same fork, same bridges: $\frac{p}{2L}\sqrt{\frac{T}{\mu}}$ stays the same.`, r`So $M \propto \frac{1}{p^2}$.`, r`One wire in parts: $\frac1n = \frac1{n_1} + \frac1{n_2} + \frac1{n_3}$.`], sono("two loops under four times a load", 2, "4M")),
        q("1e27576c-ae6a-40a0-a61d-d63206536e65", sono("five loops under 9 kg", 5, "9 kg"), { faster: r`Fewer loops need more load, $M = 9 \times \left(\frac53\right)^2 = 25$.` }),
        q("bd202c6a-ff04-44a3-a286-980fd08229d9", after(bars(["wire 110 cm", [[60, "n"], [30, "2n"], [20, "3n"]]])), { faster: r`Length goes as $\frac1n$: $6 : 3 : 2$. Share 110 cm.` }),
        challenge("c23a06e4-8a61-46d8-8b8e-745791e25c46", after(bridges), { trap: "Bridges are marked from end A: 60 cm, then 60 + 30 = 90 cm. Not the lengths 60 and 30." }),
      ],
      close: [
        wrong("Node spacing", r`From $\sin\frac{\pi x}{4}$: nodes are 8 cm apart.`, r`$\lambda = 8$ cm, but nodes are $\frac{\lambda}{2} = 4$ cm apart.`, stand("two loops of 4 cm each", 2, "λ = 8 cm")),
        recap(r`Loops $p$: $L = p\frac{\lambda}{2}$.`, "Overtone number plus one is the loops.", r`Same fork: $M \propto \frac1{p^2}$.`),
        ...homework("6b58f8d5-5056-483b-aaff-9565e40f03d0", "c64f8075-4546-4530-8b4e-823257de48eb", "4fcd465f-17c5-4ad7-bd23-16718fa205fc", "af023fde-00d3-49db-914a-753389231c6e", "67b3b38c-f56b-4f04-9e32-02c44790b77e", "206e4c68-e684-4d16-8d11-889a1415448e"),
      ],
    },
    {
      title: "Organ pipes",
      goal: "List the notes of open and closed pipes, match them, and use the end correction.",
      recall: [
        ask("Open end", "At the open end of a pipe, does the air swing a lot or stay still?", "It swings a lot: an antinode.", undefined, after(pipes("an open pipe", { closed: false, quarters: 2, says: "open" }))),
        ask("Closed end", "At a closed end, what happens to the air?", "It cannot move: a node.", undefined, after(pipes("a closed pipe", { closed: true, quarters: 1, says: "closed" }))),
      ],
      basic: [
        ask("Which is lower?", "Open and closed pipes of the same length. Which gives the lower note?", "The closed one, half the open one.", undefined, after(pipes("open and closed, same length", { closed: false, quarters: 2, says: "open: λ/2" }, { closed: true, quarters: 1, says: "closed: λ/4" }))),
        idea("The notes of a pipe", r`n_{\text{open}} = \frac{pv}{2L}, \qquad n_{\text{closed}} = \frac{(2p-1)v}{4L}`, ["Open: all harmonics, 1, 2, 3, …", "Closed: odd harmonics only, 1, 3, 5, …", r`$m$th overtone: open $m + 1$, closed $2m + 1$.`], pipes("first overtone of each", { closed: false, quarters: 4, says: "open, 2nd harmonic" }, { closed: true, quarters: 3, says: "closed, 3rd harmonic" })),
        q("3c8cb748-931f-414d-bdb6-79bedae1e301", pipes("same length pipes", { closed: false, quarters: 2, says: "n₁" }, { closed: true, quarters: 1, says: "n₂" })),
        q("a473bd12-5ffb-4d23-951b-9f4eb7f50b4b", { trap: "844 Hz is not a whole multiple of 288. The others are 1, 2 and 3 times." }),
        q("c329d5bb-02cb-4ccf-bf65-e818cf743382", { faster: r`Put $n = 1$: closed $3 \times \frac{v}{4L}$, open $2 \times \frac{v}{2L}$, ratio $\frac34$. Only one option is $\frac34$.` }),
      ],
      build: [
        ask("Harmonic number", "What harmonic is the third overtone of a closed pipe?", "The 7th.", r`$2 \times 3 + 1 = 7$`, after(pipes("closed pipe, third overtone", { closed: true, quarters: 7, says: "7th harmonic" }))),
        idea("Two pipes in unison", r`\frac{(2m+1)v}{4L_c} = \frac{(k+1)v}{2L_o}`, ["Write each frequency, then set them equal.", "Closed: twice the overtone plus one, over 4L.", "Open: overtone plus one, over 2L."], pipes("closed and open pipe, second overtones in unison", { closed: true, quarters: 5, says: "closed, 2nd overtone", long: 0.8333 }, { closed: false, quarters: 6, says: "open, 2nd overtone" })),
        q("4dbe5ab5-14f1-48cf-bf78-8ef77d0bfe9e", after(pipes("closed first overtone and open third overtone", { closed: true, quarters: 3, says: "P₁", long: 0.375 }, { closed: false, quarters: 8, says: "P₂" })), { trap: "Third overtone of an open pipe is the 4th harmonic, not the 3rd." }),
        q("a02402ec-82b3-49f2-93cf-eb4758ebd1f6", after(pipes("open pipe twice as long", { closed: true, quarters: 3, says: "closed: L", long: 0.5 }, { closed: false, quarters: 6, says: "open: ?" }))),
        q("7c7a2c1f-0755-41d9-9d4f-63e4c1d9e4b3", { faster: r`Closed over open: $\frac{2m+1}{2(m+1)} = \frac78$ for $m = 3$.` }),
      ],
      exam: [
        ask("Just outside", "The swing of air is largest a little outside the open end. Is the pipe longer or shorter than it looks?", "Longer, by the end correction.", undefined, pipes("an open pipe with antinodes at the ends", { closed: false, quarters: 2, says: "open pipe" })),
        idea("End correction", r`e = 0.6r`, [r`Closed pipe: length $l + e$, one open end.`, r`Open pipe: length $l + 2e$, two open ends.`, "A wider pipe acts longer, so its note is lower."], pipes("a closed and an open pipe", { closed: true, quarters: 1, says: "closed: l + e" }, { closed: false, quarters: 2, says: "open: l + 2e" })),
        q("abecbe6f-7251-4dc1-98e9-6a04a9159950", { trap: r`$l + 0.6r$ is for one open end. An open pipe has two: $l + 1.2r$.` }),
        q("7f03e563-5542-47a2-a86c-31630ba82901", after(pipes("two closed pipes", { closed: true, quarters: 1, says: "A, wide: acts longer", long: 1 }, { closed: true, quarters: 1, says: "B, narrow: acts shorter", long: 0.9 })), { trap: "Same length does not mean same note. The wider pipe has the bigger end correction." }),
        q("c9f572f2-0175-4b94-b4f0-7cca1194dae4", pipes("fifth overtone of each", { closed: true, quarters: 11, says: "closed" }, { closed: false, quarters: 12, says: "open" }), { faster: r`Same length: $\frac{2m+1}{2(m+1)} = \frac{11}{12}$. The 17 cm and 340 m/s are not needed.` }),
        challenge("5d905b19-e4b0-4333-b39f-f56a86511cba", after(pipes("two pipes in first overtone, same gas", { closed: true, quarters: 3, says: "gas 1", long: 0.75 }, { closed: false, quarters: 4, says: "gas 2" })), { faster: r`With $\rho_1 = \rho_2$ it must give $\frac{4L_1}{3}$. Denser gas in the open pipe means slower sound, so a shorter pipe.` }),
      ],
      close: [
        wrong("Counting overtones", "A closed pipe's first overtone is its 2nd harmonic.", "A closed pipe has no even harmonics. First overtone is the 3rd.", pipes("closed pipe, first overtone", { closed: true, quarters: 3, says: "3rd harmonic" })),
        recap(r`Open: $\frac{pv}{2L}$. Closed: $\frac{(2p-1)v}{4L}$.`, "Overtone to harmonic, then set equal.", r`$e = 0.6r$, once for each open end.`),
        ...homework("c24585c6-23fd-4a96-8546-4eb1bfeea4c8", "a1bd28f9-261c-4d2e-9ec0-5a092ab4d5c3", "c68a3580-aa1c-42da-b27a-f8ad73f7f59a", "422a4a98-2568-493f-8cc8-f3339dddd1b0"),
      ],
    },
    {
      title: "Pipes in water and the resonance tube",
      goal: "Treat a pipe in water as a closed pipe, work the resonance tube, and find beats between two pipes.",
      recall: [
        ask("Closed pipe note", "First note of a closed pipe of length L, speed of sound v?", r`$\frac{v}{4L}$.`, undefined, after(pipes("closed pipe", { closed: true, quarters: 1, says: "λ/4" }))),
        ask("Next closed note", "Its next note is how many times the first?", "3 times.", undefined, after(pipes("closed pipe, next note", { closed: true, quarters: 3, says: "3λ/4" }))),
      ],
      basic: [
        ask("Water closes it", "You dip an open pipe in water. Which end is closed now?", "The water end: a node forms at the surface.", undefined, after(pipes("open pipe, part in water", { closed: true, quarters: 1, says: "water on the left", water: 0.5 }))),
        idea("A pipe in water", r`n = \frac{v}{4 L_{\text{air}}}`, ["It becomes a closed pipe.", "Only the air above the water counts.", "Read whether they give the part in water or in air."], pipes("open pipe, then a third in water", { closed: false, quarters: 2, says: "open: L" }, { closed: true, quarters: 1, says: "air: 2L/3", water: 0.3333 })),
        q("0da40da4-211f-4703-b78d-f00767b2ea9b", pipes("one third in water", { closed: false, quarters: 2, says: "f" }, { closed: true, quarters: 1, says: "xf", water: 0.3333 }), { trap: "Use the 2/3 left in air, not the 1/3 in water." }),
        q("e522e3a7-9210-4ee2-87c4-3857ead700c3", pipes("80 percent in water", { closed: false, quarters: 2, says: "f₁" }, { closed: true, quarters: 1, says: "f₂", water: 0.8 }), { trap: "80% is in water. Only 20% of the length holds air." }),
        q("41a699e9-1e9c-4d8f-9f98-4e223c6b245e", pipes("one third filled: third harmonic", { closed: true, quarters: 3, says: "3rd harmonic", water: 0.3333 }), { faster: r`Air is $\frac23$, so the first note is $400 \times \frac32 = 600$. Then three times.` }),
      ],
      build: [
        ask("Two lengths", "A tube over water resonates at air lengths 17 cm and 51 cm, no end correction. How long is half a wave?", "34 cm.", r`$l_2 - l_1 = \frac{\lambda}{2}$`, after(pipes("two resonance lengths", { closed: true, quarters: 1, says: "17 cm", water: 0.6667 }, { closed: true, quarters: 3, says: "51 cm" }))),
        idea("Resonance tube", r`v = 2n(l_2 - l_1), \qquad l_2 = 3l_1 + 2e`, [r`$l_1 + e = \frac{\lambda}{4}$, $l_2 + e = \frac{3\lambda}{4}$.`, "Taking the difference removes the end correction.", r`Without $e$: $l_2 = 3l_1$.`], pipes("first and second resonance", { closed: true, quarters: 1, says: "l₁ + e = λ/4", water: 0.6667 }, { closed: true, quarters: 3, says: "l₂ + e = 3λ/4" })),
        q("0b16e8a6-8a60-49d4-bd20-abd581969fb4", pipes("first and second resonance", { closed: true, quarters: 1, says: "l₁", water: 0.6667 }, { closed: true, quarters: 3, says: "l₂" })),
        q("385d71b9-fba0-423e-817e-9e4df564e187", pipes("18 cm, then the next length", { closed: true, quarters: 1, says: "18 cm", water: 0.68 }, { closed: true, quarters: 3, says: "?", water: 0 }), { trap: r`$3 \times 18 = 54$ forgets the end correction. $l_2 = 3 \times 18 + 2 \times 1.1$.` }),
        q("d81c3815-1615-4042-8881-d4c85afdd5a6", after(pipes("third resonance in a dipped pipe", { closed: true, quarters: 5, says: "5λ/4", water: 0.1667 })), { trap: "1.25 m is the air left. The question asks the part in water." }),
      ],
      exam: [
        ask("Small difference", "Notes of 200 Hz and 202 Hz sound together. How many beats a second?", "2.", undefined, after(beatWave("two beats in a second", 2, "0.5 s"))),
        idea("Two nearly equal pipes", r`\Delta n = \frac{v}{2L} - \frac{v}{2(L + L_1)}`, ["Beats are the difference of the two notes.", r`Exact: $\frac{vL_1}{2L(L + L_1)}$.`, r`If $L_1 \ll L$: $\frac{vL_1}{2L^2}$.`], pipes("the longer pipe has the longer wave", { closed: false, quarters: 2, says: "higher note", long: 0.8 }, { closed: false, quarters: 2, says: "lower note" })),
        q("b6b5aa57-c97f-4ac7-bb69-8bf6fadb1605", pipes("two open pipes", { closed: false, quarters: 2, says: "L", long: 0.8 }, { closed: false, quarters: 2, says: "L + L₁" }), { faster: r`Put $L_1 = L$: beats $= \frac{v}{2L} - \frac{v}{4L} = \frac{v}{4L}$. Only one option gives it.` }),
        q("793283b1-7975-470b-a3fd-ab531dcd7b7f", pipes("one fifth filled", { closed: true, quarters: 1, says: "before" }, { closed: true, quarters: 1, says: "after", water: 0.2 }), { trap: "Length falls by 20%, but frequency rises by 25%: it goes as 1 over 0.8." }),
        challenge("cfbf2bed-e9a7-4993-a6f8-77c082d627a4", pipes("fundamental and first overtone", { closed: true, quarters: 1, says: "T" }, { closed: true, quarters: 3, says: "T + 8" }), { faster: r`Frequency 3 times, so tension 9 times: $8T = 8$.` }),
      ],
      close: [
        wrong("Using the whole length", "A pipe 80% in water still has length L.", r`Only the air counts: $0.2L$, and it is now closed.`, pipes("80 percent in water", { closed: true, quarters: 1, says: "air 0.2L", water: 0.8 })),
        recap("In water: closed pipe of the air length.", r`$v = 2n(l_2 - l_1)$.`, "Pipe beats: subtract the two notes."),
        ...homework("d17260e3-d44a-41b4-8d3b-c2250c257889", "543d345f-99fe-4c09-91d2-9e3020f20518", "8323be98-6abe-4b68-a1d6-87420c576ce1", "f52f291c-e687-4a76-8872-0fe353165593", "7c30f991-5f35-41d2-8eb4-86ae2ff3dba0"),
      ],
    },
    {
      title: "Beats and the Doppler effect",
      goal: "Count beats, use them to find an unknown frequency, and work out the pitch heard when things move.",
      recall: [
        ask("From the equation", r`In $y = \sin 316t$, is 316 the frequency?`, r`No, it is $\omega$. The frequency is $\frac{316}{2\pi}$.`),
        ask("Beats", "300 Hz and 303 Hz together: how many beats a second?", "3.", undefined, after(beatWave("three beats in one second", 3, "1/3 s"))),
      ],
      basic: [
        ask("Loud to loud", "There are 5 beats in one second. How long from one loud sound to the next?", "0.2 s.", undefined, after(beatWave("five beats in one second", 5, "0.2 s"))),
        idea("Beats", r`\text{beats} = |n_1 - n_2|, \qquad T = \frac{1}{|n_1 - n_2|}`, [r`Loud to next quiet: half of $T$.`, r`Waxing to waning intensity: $\left(\frac{a_1 + a_2}{a_1 - a_2}\right)^2$.`, r`From $\sin\omega t$: $n = \frac{\omega}{2\pi}$.`], beatWave("four beats in one second", 4, "T")),
        q("6d27a08a-136e-48cf-abf1-48fda902575b", after(beatWave("about one beat in a second", 1, "π/3 s")), { trap: "6 is the difference of ω, not of frequency. Divide by 2π." }),
        q("75da5fc8-58d4-4873-965c-1acc7110e4f2", after(beatWave("four beats in a second, never quite silent", 4, "1/4 s", [4, 3])), { faster: r`$\frac{710 - 702}{2} = 4$ beats, and $\left(\frac{7}{1}\right)^2 = 49$.` }),
        q("42b9479a-db0f-4f34-997c-c04e7bfedf5a", after(beatWave("six beats a second", 6, "1/6 s")), { trap: r`$\frac16$ s is loud to the next loud. The question asks loud to quiet.` }),
      ],
      build: [
        ask("Which is higher?", "A fork of 300 Hz gives 4 beats with a string. What can the string be?", "296 Hz or 304 Hz.", undefined, after(numberLine(292, 308, [296, "296"], [300, "fork"], [304, "304"]))),
        idea("Settle the sign", undefined, [r`Tighten a string: its frequency goes up.`, "Beats fall: it was below the other note.", "Beats rise: it was above."], sono("tighten the string and listen to the beats", 1, "tighter")),
        q("ba265b34-9bc3-42cf-aafe-a27cd1166274", beatWave("beats of x per second", 3, "1/x s"), { faster: "Fewer beats when the string goes up means it was below: n − x." }),
        q("e02fa517-5305-4f9b-9986-b403c6a8349a", after(numberLine(292, 308, [294, "Y: 294"], [300, "X: 300"])), { trap: "306 is also 6 away from 300, but tightening it would add beats." }),
        q("b9dad1fc-11e5-4431-b726-57962347ad7f", sono("a 50 cm wire against a fork", 1, "load", false, "50 cm"), { faster: r`$n = 3 \times \frac{50 + 49}{50 - 49} = 297$ Hz.` }),
      ],
      exam: [
        ask("Coming closer", "A horn comes towards you. Is the pitch higher or lower?", "Higher.", undefined, movers("a source moving to a listener", "horn", "you", { source: true })),
        idea("The Doppler effect", r`n = n_0\,\frac{v \pm v_L}{v \mp v_S}`, ["Listener's speed on top, source's below.", "Coming closer: pick signs that raise the pitch.", r`Echo from a wall, moving at $u$: $n_0\frac{v + u}{v - u}$.`], movers("a listener moving to a source", "source", "listener", { listener: true })),
        q("0c06c3f2-c92c-48ff-ac2c-546079b19370", movers("approaching each other", "Vs", "VL", { source: true, listener: true })),
        q("8e0aad40-9433-4db2-ae79-5b8cc66c5a7b", movers("a whistle moving to the observer", "v/3", "rest", { source: true }), { trap: r`$256 \times \frac43$ is for a moving observer. A moving source goes in the bottom: $\frac{1}{1 - \frac13}$.` }),
        q("f5857bac-98b5-45f6-b004-a3c6abb070f6", movers("a car moving to a wall hears its echo", "car", "wall", { source: true }), { faster: "The echo must be higher than n, and rise with V₁. Only one option does." }),
        challenge("de4a1df5-0b08-4a53-bbf8-c072aea34c61", sono("49 cm wire in unison, then shorter", 1, "load", false, "49 then 48 cm"), { faster: r`$49n = 48(n + 6)$, so $n = 48 \times 6 = 288$.` }),
      ],
      close: [
        wrong("Reading ω as n", r`$\sin 316t$ and $\sin 310t$ give 6 beats a second.`, r`They give $\frac{6}{2\pi} = \frac{3}{\pi}$ beats a second.`),
        recap("Beats: difference of frequencies.", "Tighten and watch the beats to fix the sign.", "Doppler: listener on top, source below."),
        ...homework("7890ef30-7749-4d03-b1be-f8046fd7f865", "53335e07-6251-4e53-9c4d-61972ebc60bd", "c9c84d68-1c66-4ae2-b136-1f1ea1397f88", "834678e6-e4d4-4b54-a547-1670f8068c97", "5788720f-a69c-44ca-8248-c0604629731a", "d57b1c31-7694-4096-b831-82a1eed2d73e", "664e95f6-9ef1-4029-ad01-eb8e94621f35", "52831131-a3bc-47d2-9766-e72264cf553d"),
      ],
    },
  ]
);
