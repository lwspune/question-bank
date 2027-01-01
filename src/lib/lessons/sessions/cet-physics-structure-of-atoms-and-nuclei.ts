import { box, circle, columns, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

/** A line with a head at `to`. */
const arrow = (from: Point, to: Point, look: { ink?: number; step?: number; dashed?: boolean } = { ink: 0 }): Shape[] => {
  const d = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [ux, uy] = [(to[0] - from[0]) / d, (to[1] - from[1]) / d];
  const back = (side: number): Point => [to[0] - 14 * ux - side * 7 * uy, to[1] - 14 * uy + side * 7 * ux];
  return [line(from, to, look), poly([to, back(1), back(-1)], { fill: look.ink ?? 0, step: look.step })];
};

/** Bohr orbits with radii to scale (n²). The electron sits on each marked orbit; names stand on the right. */
const orbits = (marks: [n: number, says: string][], alt: string) => {
  const most = Math.max(...marks.map(([n]) => n));
  const [cx, cy, unit] = [170, 140, 120 / (most * most)];
  const shapes: Shape[] = [circle(cx, cy, 5, { fill: "red" })];
  for (let n = 1; n <= most; n++) shapes.push(circle(cx, cy, unit * n * n, { dashed: !marks.some(([m]) => m === n) }));
  marks.forEach(([n, says], i) => {
    const rad = unit * n * n;
    const y = 60 + i * 60;
    const a = -0.6 + i * 0.5;
    const at: Point = [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
    shapes.push(circle(at[0], at[1], 8, { fill: i, step: i + 1 }), line(at, [320, y], { dashed: true, step: i + 1 }), words(330, y, says, { side: "start", step: i + 1 }));
  });
  return figure(alt, 280, shapes);
};

const HEIGHT: Record<string, number> = { "1": 260, "2": 172, "3": 116, "4": 78, "5": 50, "∞": 20, m: 116 };
/** Energy levels (gaps closing upwards) with jumps as arrows, each arrow opening in turn. */
const levels = (alt: string, shown: string[], jumps: [from: string, to: string, says?: string][], ...tags: [n: string, says: string][]) => {
  const shapes: Shape[] = shown.flatMap((n) => [line([90, HEIGHT[n]], [450, HEIGHT[n]], { dashed: n === "∞" }), words(78, HEIGHT[n], n === "m" ? "n" : `n=${n}`, { side: "end" })]);
  jumps.forEach(([from, to, says], i) => {
    const x = 130 + (i * 320) / Math.max(jumps.length, 1);
    shapes.push(...arrow([x, HEIGHT[from]], [x, HEIGHT[to]], { ink: i % 2, step: i + 1 }));
    if (!says) return;
    // In the widest gap the arrow crosses, so the name never sits on a level.
    const ys = shown.map((n) => HEIGHT[n]).filter((y) => y >= Math.min(HEIGHT[from], HEIGHT[to]) && y <= Math.max(HEIGHT[from], HEIGHT[to])).sort((a, b) => a - b);
    const [top, foot] = ys.slice(1).map((y, k): [number, number] => [ys[k], y]).sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0];
    shapes.push(words(x + 12, (top + foot) / 2, says, { side: "start", bold: true, step: i + 1 }));
  });
  shapes.push(...tags.map(([n, says]) => words(460, HEIGHT[n], says, { side: "start", bold: true, step: 1 })));
  return figure(alt, 285, shapes);
};

/** Boxes in a row joined by arrows, one step of a decay chain each. */
const chain = (alt: string, boxes: string[], over: string[]) => {
  const slot = 560 / boxes.length;
  const longest = Math.max(...boxes.map((b) => b.length));
  return figure(
    alt,
    150,
    boxes.flatMap((says, i) => {
      const x = slot * i + slot / 2;
      const half = Math.min(Math.max(44 + (4 - boxes.length) * 10, longest * 7 + 8), slot / 2 - 14);
      return [
        box(x - half, 70, half * 2, 50, { fill: i === 0 ? 0 : undefined, step: i }),
        words(x, 95, says, { bold: true, step: i }),
        ...(i ? [...arrow([x - slot + half + 2, 95], [x - half - 2, 95], { ink: 1, step: i }), words(x - slot / 2, 40, over[i - 1], { bold: true, step: i })] : []),
      ];
    })
  );
};

/** Two atoms of a molecule turning about their middle. */
const rotor = figure(
  "A molecule of two atoms turning about its centre.",
  240,
  circle(280, 120, 100, { dashed: true }),
  line([180, 120], [380, 120]),
  circle(180, 120, 24, { fill: 0 }),
  circle(380, 120, 24, { fill: 0 }),
  circle(280, 120, 5, { fill: "black" }),
  ...arrow([380, 96], [380, 40], { ink: 1, step: 1 }),
  ...arrow([180, 144], [180, 200], { ink: 1, step: 1 }),
  words(280, 95, "I", { bold: true }),
  words(420, 40, "L = Iω", { side: "start", step: 1 })
);

/** A charge going round in a field that points into the board. */
const inField = figure(
  "A charge moving in a circle in a magnetic field into the page.",
  260,
  Array.from({ length: 15 }, (_, i) => {
    const [x, y] = [120 + (i % 5) * 80, 40 + Math.floor(i / 5) * 90];
    return [line([x - 7, y - 7], [x + 7, y + 7]), line([x - 7, y + 7], [x + 7, y - 7])];
  }).flat(),
  circle(280, 130, 90, { ink: 0 }),
  circle(370, 130, 12, { fill: 1, step: 1 }),
  ...arrow([370, 130], [370, 55], { ink: 1, step: 1 }),
  ...arrow([370, 130], [315, 130], { ink: 0, step: 2 }),
  words(382, 65, "v", { side: "start", bold: true, step: 1 }),
  words(325, 108, "qvB", { bold: true, step: 2 }),
  words(70, 130, "B in", { side: "end" })
);

/** The number left after each half-life, as columns. */
const halving = (start: number, n: number, says: (v: number) => string = (v) => `${v}`) =>
  columns(...Array.from({ length: n + 1 }, (_, i): [string, [number, string][]] => [`${i}T`, [[start / 2 ** i, says(start / 2 ** i)]]]));

const decayCurve = graph("The number of nuclei falls to a half in each half-life.", {
  from: 0,
  to: 4,
  low: 0,
  high: 1.1,
  curves: [{ f: (t) => 0.5 ** t }],
  dots: [[1, 0.5, "1/2"], [2, 0.25, "1/4"], [3, 0.125, "1/8"]],
  across: [[1, "T"], [2, "2T"], [3, "3T"]],
  up: [[1, "N₀"]],
});

/** Two samples, each with its own number of nuclei and half-life. */
const twoSamples = figure(
  "Two samples, one with N₁ nuclei and half-life T₁, one with N₂ and T₂.",
  170,
  [150, 410].flatMap((x, i) => [
    circle(x, 70, 55, { fill: i }),
    words(x, 55, i ? "N₂" : "N₁", { bold: true }),
    words(x, 85, i ? "T₂" : "T₁", { bold: true }),
    words(x, 150, i ? "activity A₂" : "activity A₁", { step: 1 }),
  ])
);

/** MHT-CET Physics, Structure of Atoms and Nuclei. From the notes and the past questions. */
export const CET_PHYSICS_STRUCTURE_OF_ATOMS_AND_NUCLEI = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Structure of Atoms and Nuclei", slug: "cet-physics-structure-of-atoms-and-nuclei" },
  [
    {
      title: "Bohr orbits: size, speed, momentum",
      goal: "Get the radius, speed and angular momentum of any orbit from n and Z.",
      recall: [
        ask("Round a circle", "A mass m goes round a circle of radius r at speed v. What force to the centre does it need?", r`$\dfrac{mv^2}{r}$. In an atom the electric pull gives it.`),
        ask("A matter wave", "What is the de Broglie wavelength of a particle of momentum p?", r`$\lambda = \dfrac{h}{p} = \dfrac{h}{mv}$.`),
      ],
      basic: [
        ask("Only some orbits", r`$mvr = \dfrac{nh}{2\pi}$. In orbit 2, r is 4 times and v is half of orbit 1. How many times is $mvr$?`, "4 × ½ = 2 times. It goes as n.", undefined, after(orbits([[1, "n=1: r, v"], [2, "n=2: 4r, v/2"]], "The first two orbits, radii 1 to 4."))),
        idea("Three rules of the orbit", r`r_n \propto \frac{n^2}{Z}, \quad v_n \propto \frac{Z}{n}, \quad mvr = \frac{nh}{2\pi}`, [r`Ground state is $n = 1$. First excited state is $n = 2$.`, r`Hydrogen: $r_1 = 0.53$ Å, $v_1 = 2.2 \times 10^6$ m/s.`, "Bigger orbit: slower electron."], orbits([[1, "0.53 Å"], [2, "4 × 0.53"], [3, "9 × 0.53"]], "Orbits with radii 1, 4 and 9.")),
        q("ef7398be-3883-4d58-ad8b-0e2ab315a7b2", orbits([[3, "n=3: l"], [4, "n=4: ?"]], "The third and fourth orbits.")),
        q("63b929e9-1aa6-49cc-ae96-45be2cfa63a1", after(levels("Hydrogen level with energy −0.544 eV is the fifth.", ["1", "2", "3", "4", "5"], [], ["5", "−0.54"])), { trap: r`The energy gives $n^2 = 25$. Use $n = 5$, and $\dfrac{h}{2\pi}$, not $h$.` }),
        q("4ab0a789-dffc-430f-bd2d-f43bb2534a75", after(orbits([[2, "first excited"], [3, "second excited"]], "Orbits 2 and 3, radii 4 to 9.")), { trap: r`9 : 4 is the ratio of radii. Area is $\pi r^2$, so square it.` }),
      ],
      build: [
        ask("A bigger charge", r`The same orbit number, but the nucleus has $Z = 4$. What happens to the radius?`, "It becomes one quarter.", undefined, after(columns(["Z=1", [[4, "r"]]], ["Z=4", [[1, "r/4"]]]))),
        idea("Hydrogen-like ions", r`r = 0.53\,\frac{n^2}{Z}\ \text{Å}`, [r`One electron only: He⁺, Li²⁺, Be³⁺.`, r`Same radius as hydrogen ground state: $n^2 = Z$.`], columns(["H", [[12, "n²"]]], ["He⁺", [[6, "n²/2"]]], ["Li²⁺", [[4, "n²/3"]]], ["Be³⁺", [[3, "n²/4"]]])),
        q("48795d5a-7ed4-4d32-9b0f-2a557c7756f2", { trap: r`$n = 4$ is Z itself. It is $n^2 = Z$.` }),
        q("7086f636-047a-4c12-9870-2366ab381bc9", after(columns(["r₃", [[9, "9"]]], ["r₄", [[16, "16"]]], ["r₅", [[25, "25"]]])), { faster: "Put n = 4 from the options: 25 − 16 = 9, which is 3². It fits." }),
        q("c74d5e39-4b1c-42f1-8811-192abd5cb984", after(columns(["n=1", [[2, "2v"]]], ["n=2", [[1, "v"]]])), { faster: r`$v \propto \dfrac1n$, so just turn the orbit numbers upside down.` }),
      ],
      exam: [
        idea("Speed from radius", r`r_n \propto n^2 \ \Rightarrow\ v \propto \frac{1}{n} \propto \frac{1}{\sqrt r}`, ["Read n from the radius ratio first.", "Then speed is the other way up."], orbits([[1, "speed v"], [2, "speed v/2"], [3, "speed v/3"]], "Speed falls as the orbit grows.")),
        q("5aa3188b-3860-4bb7-ba86-bf2ff497ce60", after(orbits([[1, "lower: ?"], [2, "higher: V"]], "A jump from orbit 2 to orbit 1.")), { faster: "The lower orbit is always faster. Only 2V is more than V." }),
        q("b94cac03-4483-4f27-8de7-16ff9f123add", after(columns(["n=1", [[1, "λ"]]], ["n=4", [[4, "4λ"]]])), { faster: "A higher orbit of the same atom has a slower electron, so a longer λ." }),
        challenge("73af7e69-18f7-4a5e-898c-325c0f586fb6", after(figure("Three whole waves fit round the third orbit.", 260, circle(280, 130, 90, { dashed: true }), poly(Array.from({ length: 121 }, (_, i): Point => { const a = (i / 120) * 2 * Math.PI; const rr = 90 + 16 * Math.sin(3 * a); return [280 + rr * Math.cos(a), 130 + rr * Math.sin(a)]; }), { step: 1 }), words(430, 130, "3 waves", { side: "start", step: 1 }))), { faster: r`n waves fit on orbit n: $\lambda = \dfrac{2\pi r_n}{n} = 2\pi n a_0$.` }),
      ],
      close: [
        wrong("Counting the excited states", "Third excited state means n = 3.", "Ground state is n = 1, so the third excited state is n = 4.", levels("Levels with ground and excited states.", ["1", "2", "3", "4"], [], ["1", "ground"], ["2", "ex 1"], ["3", "ex 2"], ["4", "ex 3"])),
        recap(r`$mvr = \dfrac{nh}{2\pi}$.`, r`$r \propto \dfrac{n^2}{Z}$.`, r`$v \propto \dfrac{Z}{n}$.`, r`$\lambda \propto n$, and n waves fit on the orbit.`),
        ...homework("e8726926-915f-4e5d-863a-e5f6904b33fe", "0f594d2a-8aa0-4431-a256-a17f59ddea27", "e1f6b25e-c456-48f7-a0f3-b19d23d8c6c0", "16677b23-9e86-4866-9bb2-54c306232a56", "f05bccae-4ec0-4f71-b61a-ac209741966c", "1426de5a-da46-4cd2-a623-e6de25953456"),
      ],
    },
    {
      title: "Everything built from n",
      goal: "Find how any orbit quantity depends on n, and use the Bohr rule outside the atom.",
      recall: [
        ask("Radius and speed", "How do r and v of a Bohr orbit depend on n?", r`$r \propto n^2$, $v \propto \dfrac1n$.`),
        ask("Once round", "An object moves at speed v on a circle of radius r. How long is one round?", r`$T = \dfrac{2\pi r}{v}$.`),
      ],
      basic: [
        ask("Time of one round", r`Use $T = \dfrac{2\pi r}{v}$. How does T depend on n?`, r`$n^2 \div \dfrac1n$, so $T \propto n^3$.`, undefined, after(columns(["n=1", [[1, "T"]]], ["n=2", [[8, "8T"]]], ["n=3", [[27, "27T"]]]))),
        idea("Build it from r and v", r`T \propto n^3, \quad f \propto n^{-3}, \quad a, F \propto n^{-4}`, [r`Acceleration $\dfrac{v^2}{r}$: $n^{-2} \div n^2$.`, r`Force $\propto \dfrac{1}{r^2} \propto n^{-4}$.`, r`Angular momentum $\propto n$.`], orbits([[1, "F"], [2, "F/16"], [3, "F/81"]], "The force falls fast as the orbit grows.")),
        q("9d47dd09-6692-49c7-9b6d-d4494a37c554", { faster: r`$F \propto \dfrac{1}{r^2}$ and $r \propto n^2$.` }),
        q("b559be8b-d28a-422d-9930-487866eb579b", after(columns(["3rd", [[625, "625"]]], ["5th", [[81, "81"]]])), { trap: r`25 : 9 is only the radius ratio upside down. $a \propto n^{-4}$.` }),
        q("f11a5639-dcbb-49de-a25f-98bdbb769283", { trap: r`$n^{-2}$ belongs to energy. Here $f = \dfrac{v}{2\pi r}$: $\dfrac1n \div n^2$.` }),
        q("cb9261a3-5b13-4aef-8e43-b55f0b182f8b", { faster: r`$T \propto n^3$ keeps two options. $r$ brings $\varepsilon_0$ and $v$ brings $\dfrac1{\varepsilon_0}$, so take $\varepsilon_0^2$.` }),
      ],
      build: [
        ask("The electron is a current", r`The electron passes a point f times a second. What current is it?`, r`$I = ef$, so $I \propto n^{-3}$.`, undefined, after(orbits([[2, "I = ef"]], "An electron going round as a current loop."))),
        idea("Field and magnet", r`B = \frac{\mu_0 I}{2r}, \qquad M = \frac{e}{2m}L`, [r`Field at the centre: $n^{-3} \div n^2 = n^{-5}$.`, r`Magnetic moment goes with L, so with $n$.`], orbits([[1, "field B"], [2, "field B/32"]], "The field at the nucleus from orbits 1 and 2.")),
        q("4d4ed09c-7b26-4f3f-b30e-53ea0c21a4ca", { trap: r`$n^{-3}$ is the current. Then divide by r for the field.` }),
        q("db5d0154-02b1-493e-b33e-9172c0efb0e3"),
        q("5996deb6-542d-4a5e-a67e-bb164904b01a", { faster: r`$L \propto n$ and $v \propto \dfrac1n$. Divide.` }),
      ],
      exam: [
        idea("The same rule, another system", r`L = \frac{nh}{2\pi}`, [r`Turning molecule: $E = \dfrac{L^2}{2I}$.`, r`Charge in a field: $qvB = \dfrac{mv^2}{r}$, energy $\tfrac12 mv^2$.`, "Keep the 2π. Square it with care."], rotor),
        q("23548220-8fa0-4b5b-b63b-226f0dddb9ff", { faster: r`Energy needs $\dfrac{h^2}{I}$. Only one option has both to those powers.` }),
        q("c6cb1340-683a-4f6d-95c2-9c2094a5333a", inField, { trap: r`$\dfrac{nhqB}{2\pi m}$ forgets the half in $\tfrac12 mv^2$.` }),
        challenge("95a9ac07-230f-48f5-9fbd-e5cc4182bf80", after(orbits([[2, "I = m r²"]], "The second orbit; its radius is 4 times the first.")), { faster: r`$I = mr^2$ and $r \propto n^2$, so there is $n^4 = 16$ on top.` }),
      ],
      close: [
        wrong("Stopping at the current", r`Field at the nucleus $\propto n^{-3}$.`, r`That is the current. $B = \dfrac{\mu_0 I}{2r}$, so $B \propto n^{-5}$.`, orbits([[2, "B = μ₀I/2r"]], "The field at the centre of a current loop.")),
        recap(r`$T \propto n^3$, $f \propto n^{-3}$.`, r`$F \propto n^{-4}$.`, r`$B \propto n^{-5}$, $M \propto n$.`, r`Outside the atom: start from $L = \dfrac{nh}{2\pi}$.`),
        ...homework("62c6990a-70b3-4cde-8968-60c9a06e23ff", "fb3421d5-a9b3-44b8-91a2-e892e956d515", "6a1f63a2-5cf7-478a-8a78-c14fe8253adb", "95ef52ac-bc18-4187-81f5-e10b30334b70", "0f5d294f-f74f-47c0-a831-d843aebe086f"),
      ],
    },
    {
      title: "Energy levels and photons",
      goal: "Find the energy of any level, and the photon between two levels.",
      recall: [
        ask("A photon", "What is the energy of a photon of frequency ν and wavelength λ?", r`$E = h\nu = \dfrac{hc}{\lambda}$.`),
        ask("A negative number", "Two energies: −3.4 eV and −13.6 eV. Which is higher?", "−3.4 eV. Nearer to zero is higher.", undefined, after(levels("Two levels of hydrogen.", ["1", "2"], []))),
      ],
      basic: [
        ask("Where is the electron held tightest?", r`$E_n = -\dfrac{13.6}{n^2}$ eV. Find $E_1$ and $E_2$.`, "−13.6 eV and −3.4 eV.", undefined, after(levels("The first levels of hydrogen.", ["1", "2", "3", "4", "∞"], []))),
        idea("The level rule", r`E_n = -13.6\,\frac{Z^2}{n^2}\ \text{eV}`, [r`$KE = -E$ and $PE = 2E$.`, r`Photon: $h\nu = E_{high} - E_{low}$.`, r`To pull hydrogen's electron out of $n = 1$: 13.6 eV.`], levels("Hydrogen levels with a jump down giving a photon.", ["1", "2", "3", "4", "∞"], [["3", "1", "photon"]])),
        q("47a2276a-08d9-4c85-b2a7-99362082a54d", levels("First and third levels.", ["1", "2", "3"], [])),
        q("2bb4c644-2230-4f82-8e73-51ddb75ee9b9", after(columns(["H, n=3", [[25, "E"]]], ["He⁺, n=5", [[36, "36E/25"]]])), { trap: r`$\dfrac{25E}{36}$ is upside down. Energy $\propto \dfrac{Z^2}{n^2}$.` }),
        q("7b5d5deb-8124-4948-81dc-1783a27f68f2", levels("A jump up from n=1 to n=2.", ["1", "2", "∞"], [["1", "2", "?"], ["1", "∞", "13.6"]]), { trap: "13.6 eV takes it right out. The next state needs 13.6 − 3.4." }),
      ],
      build: [
        ask("Going down", "The electron falls from n = 3 to n = 1. Which rises: KE or PE?", "KE rises. PE falls, and so does the total.", undefined, after(columns(["n=3 KE", [[1.51, "1.5"]]], ["n=1 KE", [[13.6, "13.6"]]]))),
        idea("Three energies", r`KE = \frac{e^2}{8\pi\varepsilon_0 r}, \quad PE = -2KE`, ["Outward: KE falls, PE rises, total rises.", "Inward: KE rises, PE falls, total falls.", "KE goes as 1/r."], orbits([[1, "KE big"], [3, "KE small"]], "Near and far orbits.")),
        q("a4891b2d-176b-43c1-89ee-b9ef2a7c5093", levels("An electron falls to the ground state.", ["1", "2", "3"], [["3", "1"]]), { trap: "PE is negative. Going in, it becomes more negative, so it falls." }),
        q("d929d811-47b0-4deb-804f-cad1783dfc9f", after(levels("Jumps between levels 2, 3 and 5; only downward jumps give light.", ["2", "3", "5"], [["5", "2", "big"], ["3", "2", "small"]])), { faster: "Upward jumps absorb. Of the downward ones, take the biggest gap in energy, not in n: 5 → 2 contains 3 → 2." }),
        q("5fc273d7-a09d-43c6-a928-5e71e8df00c6", after(levels("Jump 3 to 2 and jump from the top to 3.", ["2", "3", "∞"], [["3", "2", "1.89"], ["∞", "3", "1.51"]])), { trap: r`The highest level is $n = \infty$, where the energy is 0.` }),
      ],
      exam: [
        idea("Lines and kicks", r`N = \frac{n(n-1)}{2}, \qquad mv = \frac{h}{\lambda}`, ["Many atoms at level n give N lines (one atom alone, at most n − 1). Papers mean many.", r`The atom recoils with the photon's momentum $\dfrac{h}{\lambda}$.`, r`$\dfrac1\lambda = R\left(1 - \dfrac{1}{n^2}\right)$ for a fall to $n = 1$.`], levels("All six jumps from level 4.", ["1", "2", "3", "4"], [["4", "3"], ["3", "2"], ["2", "1"], ["4", "2"], ["3", "1"], ["4", "1"]])),
        q("d342a448-49e8-4fcc-8d56-562ad35b324e", after(levels("Three lines from the second excited state.", ["1", "2", "3"], [["3", "2"], ["2", "1"], ["3", "1"]])), { trap: "2 is only n − 1. Count every pair: 3 → 2, 2 → 1 and also 3 → 1." }),
        q("420ffa42-f05d-49bf-8876-bf9cf23aba46", after(figure("The photon goes one way and the atom recoils the other way.", 150, circle(280, 75, 36, { fill: 0 }), ...arrow([320, 75], [480, 75], { ink: 1, step: 1 }), ...arrow([240, 75], [150, 75], { ink: 0, step: 1 }), words(420, 45, "photon", { step: 1 }), words(160, 45, "atom", { step: 1 }))), { faster: r`Only the bracket changes: $1 - \dfrac1{16} = \dfrac{15}{16}$.` }),
        challenge("27043dbe-21c8-4d31-8649-97e96635da66", after(levels("A fall from level n to the ground state.", ["1", "m", "∞"], [["m", "1", "λ"]])), { faster: r`Try $n = 2$: $\lambda R = \dfrac43$. Only $\sqrt{\dfrac{\lambda R}{\lambda R - 1}}$ gives 2.` }),
      ],
      close: [
        wrong("Potential energy", "PE falls as the electron moves out.", "It is negative and grows towards 0: −27.2 eV, then −6.8 eV. It rises.", figure(
          "Potential energy rises from −27.2 eV in orbit 1 to −6.8 eV in orbit 2, towards 0.",
          280,
          line([90, 30], [430, 30], { dashed: true }),
          words(440, 30, "0", { side: "start" }),
          line([90, 82], [430, 82]),
          words(440, 82, "−6.8 eV", { side: "start" }),
          line([90, 240], [430, 240]),
          words(440, 240, "−27.2 eV", { side: "start" }),
          words(78, 82, "n=2", { side: "end" }),
          words(78, 240, "n=1", { side: "end" }),
          ...arrow([220, 240], [220, 82], { ink: 1, step: 1 }),
          words(232, 161, "PE rises", { side: "start", bold: true, step: 1 })
        )),
        recap(r`$E_n \propto \dfrac{Z^2}{n^2}$, negative.`, "KE = −E, PE = 2E.", "Only downward jumps give light.", r`Recoil: $mv = \dfrac{h}{\lambda}$.`),
        ...homework("00cadaab-5b75-4caf-94bd-aef6851040e7", "f7b2286f-3b0f-47e6-a13b-be66d1f83ce1", "926f49df-3023-4f78-ab9c-5a01ca629430", "c0ccbaa2-ef25-44c8-ae3f-1b39998da663", "13914610-e475-4e0e-9e5a-260f0b689169", "36b93ff2-db08-480e-8094-f9b5e6470b42"),
      ],
    },
    {
      title: "Hydrogen spectrum: series and ratios",
      goal: "Find any line or series limit, and the ratio of two lines, in under a minute.",
      recall: [
        ask("The light you can see", "Which hydrogen series lies in the visible region?", "Balmer: jumps that end on n = 2.", undefined, after(levels("Balmer lines end on the second level.", ["1", "2", "3", "4"], [["3", "2"], ["4", "2"]]))),
        ask("Invert", r`If $\dfrac1\lambda = \dfrac{3R}{4}$, what is λ?`, r`$\lambda = \dfrac{4}{3R}$.`),
      ],
      basic: [
        ask("First line or last", "Lines end on n = 1. Which jump gives the longest wavelength?", "The smallest jump, 2 → 1.", undefined, after(levels("Lyman jumps of different sizes.", ["1", "2", "3", "∞"], [["2", "1", "long λ"], ["∞", "1", "short λ"]]))),
        idea("The one formula", r`\frac1\lambda = R\left(\frac1{n_f^2} - \frac1{n_i^2}\right)`, [r`Lyman $n_f = 1$, Balmer 2, Paschen 3, Brackett 4.`, r`First line: $n_f + 1 \to n_f$. Longest λ.`, r`Limit: $\infty \to n_f$. Shortest λ, $\dfrac1\lambda = \dfrac{R}{n_f^2}$.`, r`One electron ion: multiply by $Z^2$.`], levels("The first lines of three series.", ["1", "2", "3", "4"], [["2", "1", "Ly"], ["3", "2", "Ba"], ["4", "3", "Pa"]])),
        q("0d95972e-14d2-4ec3-ac13-eb8eaaed37ec", after(levels("The Balmer series limit.", ["2", "3", "4", "∞"], [["∞", "2", "limit"]])), { trap: "RC is the limit of Lyman. Balmer ends on n = 2." }),
        q("ace8e99b-e45e-42eb-8826-cd449a0d8121", after(levels("Longest and shortest Lyman jumps.", ["1", "2", "∞"], [["2", "1", "max λ"], ["∞", "1", "min λ"]])), { trap: "3 : 4 is minimum to maximum. Read the order asked." }),
        q("d2dcaf49-3d75-42fc-9c46-9836112f5553", { faster: r`Limit wavelength $= \dfrac{n_f^2}{R}$, so the ratio is $4 : 9$.`, trap: "9 : 4 is Paschen to Balmer." }),
      ],
      build: [
        ask("Learn four brackets", r`Find $\dfrac1{n_f^2} - \dfrac1{n_i^2}$ for 2→1, 3→2, 4→2 and 4→3.`, r`$\dfrac34$, $\dfrac5{36}$, $\dfrac3{16}$, $\dfrac7{144}$.`, undefined, after(levels("Four common jumps.", ["1", "2", "3", "4"], [["2", "1"], ["3", "2"], ["4", "2"], ["4", "3"]]))),
        idea("Ratio of two lines", r`\frac{\lambda_1}{\lambda_2} = \frac{\text{bracket}_2}{\text{bracket}_1}`, ["Find each bracket.", "Wavelength ratio is the brackets upside down.", "Frequency ratio is the brackets as they are."], columns(["2→1", [[108, "3/4"]]], ["3→2", [[20, "5/36"]]], ["4→3", [[7, "7/144"]]])),
        q("0c028811-3be3-4beb-ae88-8d9875506843", after(levels("First Lyman and first Paschen lines.", ["1", "2", "3", "4"], [["2", "1", "λ₁"], ["4", "3", "λ₂"]])), { trap: r`It asks $\lambda_2 : \lambda_1$, Paschen first.` }),
        q("7052ea5a-1c5c-46d5-a6b4-862e19e1d8fb", after(levels("Second Balmer line and first Paschen line.", ["2", "3", "4"], [["4", "2", "λ₁"], ["4", "3", "λ₂"]])), { trap: "The second Balmer line starts at n = 4, not n = 3." }),
        q("ab140b34-e6da-4222-b7ac-59041cb6fb4c", after(levels("Jumps 3 to 2 and 4 to 2.", ["2", "3", "4"], [["3", "2", "λ"], ["4", "2", "?"]])), { trap: "Second excited is n = 3. Third excited is n = 4." }),
      ],
      exam: [
        idea("Quick ratios", r`\frac{\lambda_{longest}}{\lambda_{shortest}} = \frac{1}{1 - n_f^2/(n_f+1)^2}`, [r`Both in the same series: R cancels.`, r`Lyman $\dfrac43$, Balmer $\dfrac95$, Paschen $\dfrac{16}{7}$.`], levels("Longest and shortest Paschen jumps.", ["3", "4", "∞"], [["4", "3", "long"], ["∞", "3", "short"]])),
        q("70c30984-ce76-44fa-9f7f-0e480fb5a93c", after(levels("Longest Lyman and longest Balmer jumps.", ["1", "2", "3"], [["2", "1", "Ly"], ["3", "2", "Ba"]])), { trap: "Longest means the smallest jump of each series: 2 to 1, and 3 to 2." }),
        q("1bcd96c9-a044-4178-8c26-c31897f06391", after(levels("Balmer jumps from level m.", ["2", "3", "4", "∞"], [["3", "2"], ["4", "2"], ["∞", "2", "x"]])), { faster: r`Let $m \to \infty$: x is the limit wavelength, $\dfrac4R$.` }),
        challenge("beeb5e4c-a25c-4c83-8869-c502221ee763", after(levels("Lyman limit, first Lyman line and Balmer limit.", ["1", "2", "∞"], [["∞", "1", "λ₁"], ["2", "1", "λ₂"], ["∞", "2", "λ₃"]])), { faster: r`The big jump is the two smaller ones added: $\dfrac1{\lambda_1} = \dfrac1{\lambda_2} + \dfrac1{\lambda_3}$.` }),
      ],
      close: [
        wrong("Limit is not longest", "The series limit is the longest wavelength.", "The limit is the biggest jump: most energy, shortest wavelength.", levels("The limit is the biggest jump.", ["2", "3", "∞"], [["3", "2", "longest"], ["∞", "2", "limit"]])),
        recap("Series name gives the lower level.", r`Limit: $\dfrac1\lambda = \dfrac{R}{n_f^2}$.`, "Wavelength ratio: brackets upside down.", "Second excited state is n = 3."),
        ...homework("746ff24f-8199-4b8e-bc57-5141e296bcea", "26bf0f72-bd9e-4c41-9b30-0725bacbd1de", "e24d213b-26db-402e-b01d-50376a4f2af5", "fb79999e-f265-4ac2-a083-ea3837a114c0", "9391e4ac-d6aa-4ce5-835a-18d4367ac60c", "401f120b-3e6d-491c-9f65-817f87202e70"),
      ],
    },
    {
      title: "Radioactive decay",
      goal: "Find what is left or decayed, the half-life from activity, and the particles given out.",
      recall: [
        ask("Halve it", "What is left of 80 after halving it three times?", "80, 40, 20, 10. So 10.", undefined, after(halving(80, 3))),
        ask("Inside a nucleus", r`In $^{238}_{92}\text{U}$, how many protons and neutrons?`, "92 protons and 146 neutrons."),
      ],
      basic: [
        ask("Left or gone?", "Half-life 1 hour. After 3 hours, what fraction has decayed?", "1/8 is left, so 7/8 has decayed.", undefined, after(halving(8, 3, (v) => `${v}/8`))),
        idea("The decay law", r`N = N_0 e^{-\lambda t}, \qquad T = \frac{\ln 2}{\lambda}`, [r`After n half-lives, $\left(\tfrac12\right)^n$ is left.`, r`Decayed $= 1 - \left(\tfrac12\right)^n$.`, r`Activity $A = \lambda N$ falls the same way.`], decayCurve),
        q("712a2250-74c4-41cf-a941-04241a54b2b5", after(halving(100, 3)), { trap: "12.5% is what is left. The question asks what decayed." }),
        q("63d2ff9b-d9c4-4a3b-8453-e8955e6ae761", after(halving(80, 5, (v) => `${v / 10}`)), { trap: r`$0.25 \times 10^{10}$ is what is left at 5 hours.` }),
        q("7b6ac423-7ea2-4c00-8910-964cda42115d", after(columns(["A: 3 halvings", [[3, "3 h"]]], ["B: 7 halvings", [[9 / 7, "9/7 h"]]])), { trap: r`7 : 3 is $T_A : T_B$. The question asks B to A.` }),
      ],
      build: [
        ask("Two readings", "Activity falls from 800 to 100 in 6 minutes. What is the half-life?", "Three halvings in 6 minutes: 2 minutes.", undefined, after(halving(800, 3))),
        idea("From activity", r`\frac{A}{A_0} = e^{-\lambda t}, \qquad A = \lambda N = \frac{\ln 2}{T}N`, [r`$\lambda = \dfrac{1}{t}\ln\dfrac{A_0}{A}$.`, r`Two samples: $\dfrac{A_1}{A_2} = \dfrac{N_1 T_2}{N_2 T_1}$.`], graph("Activity A₀ has fallen to A after a time t.", { from: 0, to: 4, low: 0, high: 1.15, curves: [{ f: (t) => Math.exp(-t / 2) }], dots: [[0, 1, ""], [3, Math.exp(-1.5), "A"]], across: [[3, "t"]], up: [[1, "A₀"]] })),
        q("4ef9092b-400e-454a-846a-829c3cabf848", { faster: r`$\dfrac{9000}{3000} = 3$ in 2 minutes: $\lambda = \dfrac{\ln 3}{2}$.` }),
        q("8b19bc3d-85a5-458e-9cf3-3651ff34ee60", after(graph("Activity falls to 1/e in 3 minutes.", { from: 0, to: 4, low: 0, high: 1.1, curves: [{ f: (t) => Math.exp(-t / 3) }], dots: [[2.08, 0.5, "1/2"], [3, 0.368, "1/e"]], across: [[3, "3"]] })), { trap: r`$\tfrac13 \ln 2$ uses λ upside down. $\lambda = \tfrac13$, so $T = 3\ln 2$.` }),
        q("baa769e8-c4f8-4089-8d1b-a180e1aadf3b", twoSamples, { trap: "A longer half-life means less activity. T goes below." }),
        q("e8e2fb63-2555-4baf-bb20-8bf60f8a6273", graph("Nuclei of A fall five times as fast as those of B.", { from: 0, to: 1, low: 0, high: 1.1, curves: [{ f: (t) => Math.exp(-5 * t), says: "A" }, { f: (t) => Math.exp(-t), says: "B" }] }), { faster: r`Equal start: $t$ = the power of e ÷ the difference of the decay constants, $\dfrac{2}{4\lambda}$.` }),
      ],
      exam: [
        idea("Counting particles", r`n_\alpha = \frac{\Delta A}{4}, \qquad n_\beta = 2n_\alpha - (Z_i - Z_f)`, [r`α: A falls 4, Z falls 2.`, r`β⁻: Z rises 1. β⁺: Z falls 1.`, "γ: A and Z stay the same.", r`Nuclear radius $R \propto A^{1/3}$, so mass $\propto R^3$.`], chain("An alpha decay then a beta decay.", ["238, 92", "234, 90", "234, 91"], ["α", "β⁻"])),
        q("33330e1b-7d26-4349-92e5-469476e7576a", after(chain("Z falls by 1, then by 2, then rises by 1.", ["A,Z", "A,Z−1", "A−4,Z−3", "A−4,Z−2"], ["β⁺", "α", "β⁻"])), { faster: r`Z falls by 1 first: that is $\beta^+$. Only one option starts with it.` }),
        q("4d13f790-978a-42b2-b7a4-45501b494a15", after(chain("Uranium 238 to lead 206.", ["238, 92", "206, 76", "206, 82"], ["8α", "6β⁻"])), { trap: "Fix α from the mass number first, then β from Z." }),
        challenge("4a790c38-dd08-430c-8396-26df4aab97e3", after(columns(["X left", [[10, "1"]]], ["Y made", [[4, "0.4"]]], ["start", [[14, "1.4"]]])), { trap: r`X and Y add up to the start: $\dfrac{N_0}{N} = 1.4$.` }),
      ],
      close: [
        wrong("Left or decayed", r`Decayed $= \left(\tfrac12\right)^n$.`, r`That is what is left. Decayed $= 1 - \left(\tfrac12\right)^n$.`, halving(16, 4)),
        recap(r`Left: $\left(\tfrac12\right)^n$.`, r`$T = \dfrac{\ln 2}{\lambda}$.`, r`$A = \lambda N$.`, "α from mass number, then β from Z."),
        ...homework("123615ff-60bc-4908-b0e3-644e5b519ec3", "e3127b47-afa9-428d-bb38-b048fd12d711", "3e82a532-709f-4211-823f-71e3119fe040", "ba9536c1-0aa0-48a6-95b1-e961428f326b", "baca9094-8e2c-4a1c-9960-75612a079d47", "0d616028-deea-4984-a2e3-3f525e31f2e1"),
      ],
    },
  ]
);
