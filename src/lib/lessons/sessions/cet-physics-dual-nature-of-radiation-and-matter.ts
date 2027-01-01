import { circle, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { bars, withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

/** An arrow that ends at `to`, in one colour. */
const arrow = (from: Point, to: Point, ink: number, step?: number): Shape[] => {
  const turn = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const back = (side: number): Point => [to[0] - 16 * Math.cos(turn + side), to[1] - 16 * Math.sin(turn + side)];
  return [line(from, to, { ink, step }), line(back(0.45), to, { ink, step }), line(back(-0.45), to, { ink, step })];
};

/** Two metal plates side by side: as many light arrows coming in, and as many electrons leaving. */
function plates(alt: string, ...list: [says: string, photons: number, electrons: number][]): FigurePicture {
  const wide = 560 / list.length;
  return figure(
    alt,
    250,
    list.flatMap(([says, photons, electrons], i) => {
      const left = i * wide;
      const step = i + 1;
      return [
        poly([[left + 40, 190], [left + wide - 40, 190], [left + wide - 40, 208], [left + 40, 208]], { fill: 0, step }),
        ...Array.from({ length: photons }, (_, k) => arrow([left + 45 + k * 22, 60], [left + 75 + k * 22, 180], 1, step)).flat(),
        ...Array.from({ length: electrons }, (_, k) => [
          ...arrow([left + wide - 123 + k * 22, 180], [left + wide - 103 + k * 22, 118], 0, step),
          circle(left + wide - 100 + k * 22, 106, 7, { fill: 0, step }),
        ]).flat(),
        words(left + wide / 2, 232, says, { bold: true, step }),
      ];
    }),
  );
}

/** The same picture with the names of its two axes. */
const named = (p: FigurePicture, up: [x: number, says: string], across: [y: number, says: string]): FigurePicture => ({
  ...p,
  shapes: [...p.shapes, words(up[0], 18, up[1], { bold: true }), words(544, across[0], across[1], { bold: true })],
});

/** Photocurrent against anode potential: [name, stopping potential, saturation current]. */
const iv = (alt: string, ...curves: [says: string, stop: number, top: number][]) =>
  named(graph(alt, {
    from: -4,
    to: 6,
    low: 0,
    high: 7,
    curves: curves.map(([says, stop, top]) => ({ f: (v: number) => (v < -stop ? 0 : top * (1 - Math.exp(-(v + stop) * 0.9))), says, breaks: [-stop] })),
    across: [...new Set(curves.map(([, stop]) => stop))].map((s): [number, string] => [-s, `−${s} V`]),
  }), [212, "I"], [206, "V"]);

/** Stopping potential (or, with `up` "K", kinetic energy) against frequency for metals: [name, threshold], all with one slope. */
const v0nu = (alt: string, metals: [says: string, threshold: number][], up = "V₀") =>
  named(graph(alt, {
    from: 0,
    to: 10,
    low: -4,
    high: 5,
    curves: [
      ...metals.map(([says, n0]) => ({ f: (n: number) => (n < n0 ? NaN : (n - n0) * 0.6), says })),
      // Each line carried back to the potential axis, where it reads −φ/e.
      ...metals.map(([, n0]) => ({ f: (n: number) => (n > n0 ? NaN : (n - n0) * 0.6), dashed: true })),
    ],
    across: metals.map(([, n0], i): [number, string] => [n0, i ? "ν₀′" : "ν₀"]),
  }), [68, up], [116, "ν"]);

/** The photon's energy as one bar: the work function first, what is left is the electron's. */
const budget = (...list: [says: string, phi: number, k: number, names?: [string, string]][]) =>
  bars(...list.map(([says, phi, k, names]): [string, [number, string][]] => [says, [[phi, names?.[0] ?? `φ = ${phi}`], [k, names?.[1] ?? `K = ${k}`]]]));

/** Two readings of one surface: the same φ, a different kinetic energy. Sizes in any one unit. */
const readings = (phi: number, first: [string, number, string], second: [string, number, string]) =>
  bars([first[0], [[phi, "φ"], [first[1], first[2]]]], [second[0], [[phi, "φ"], [second[1], second[2]]]]);

/** Waves of the same stretch, one above the other: [name, how many wavelengths fit]. */
function waves(alt: string, ...list: [says: string, cycles: number][]): FigurePicture {
  return figure(
    alt,
    list.length * 90 + 10,
    list.flatMap(([says, cycles], i) => {
      const mid = 55 + i * 90;
      const at = Array.from({ length: 201 }, (_, k): Point => [180 + (k / 200) * 360, mid - 28 * Math.sin((k / 200) * cycles * 2 * Math.PI)]);
      return [words(10, mid, says, { side: "start", bold: true, step: i + 1 }), { type: "line", at, ink: i % 2, step: i + 1 } as Shape];
    }),
  );
}

/** The electron's wave closing on its own orbit: n whole wavelengths round the circle.
 *  Radii go as n², as Bohr's do, so the higher orbit shows the longer wave. A lone orbit is drawn at one size. */
function orbit(...list: [n: number, says: string][]): FigurePicture {
  const wide = 560 / list.length;
  return figure(
    `electron waves fitted round orbits: ${list.map(([n]) => n).join(" and ")} wavelengths`,
    270,
    list.flatMap(([n, says], i) => {
      const [x, y, R] = [wide * (i + 0.5), 118, list.length > 1 ? 11 * n * n : 90];
      const at = Array.from({ length: 241 }, (_, k): Point => {
        const a = (k / 240) * 2 * Math.PI;
        const out = R + 11 * Math.sin(n * a);
        return [x + out * Math.cos(a), y + out * Math.sin(a)];
      });
      return [
        circle(x, y, R, { dashed: true, step: i + 1 }),
        { type: "line", at, ink: i % 2, step: i + 1 } as Shape,
        circle(x, y, 7, { fill: 1, step: i + 1 }),
        words(x, 244, says, { bold: true, step: i + 1 }),
      ];
    }),
  );
}

/** A beam on a particle of momentum p: λ = h/p, a long wave for a slow one. */
const slowFast = waves("a slow electron has a long wave, a fast one a short wave", ["slow", 2], ["fast", 5]);

/** MHT-CET Physics, Dual Nature of Radiation and Matter. From /notes and the past questions. */
export const CET_PHYSICS_DUAL_NATURE_OF_RADIATION_AND_MATTER = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Dual Nature of Radiation and Matter", slug: "cet-physics-dual-nature-of-radiation-and-matter" },
  [
    {
      title: "Light ejects electrons",
      goal: "Say what intensity changes, what frequency changes, and read the graphs.",
      recall: [
        ask("Energy of one photon", "Light of wavelength 620 nm. Take hc = 1240 eV nm. Energy of one photon?", r`$E = \frac{hc}{\lambda} = \frac{1240}{620} = 2$ eV.`, undefined, after(waves("a longer wave at 620 nm and a shorter wave at 310 nm", ["620 nm", 3], ["310 nm", 6]))),
        ask("Which has more?", "Red light and blue light. Which photon has more energy?", "Blue. Shorter wavelength, higher frequency."),
      ],
      basic: [
        ask("Twice as bright", "Light ejects electrons from a plate. The lamp is made twice as bright, same colour. What doubles?", "The number of electrons each second. Not their energy.", undefined, after(plates("a dim lamp and a bright lamp of one colour: more electrons, same energy", ["dim", 2, 2], ["bright", 4, 4]))),
        idea("Two knobs, two jobs", r`h\nu = \phi + K_{\max}, \qquad K_{\max} = eV_0`, ["One photon gives all its energy to one electron.", r`Frequency decides emission ($\nu \ge \nu_0$) and $K_{\max}$.`, r`Intensity decides HOW MANY electrons: photocurrent.`], budget(["photon hν", 2, 3, ["φ", "K max"]])),
        q("b6d12813-a0ff-481d-9231-2f9833d308df", after(plates("intensity doubled: twice the light, twice the electrons", ["I", 2, 2], ["2I", 4, 4]))),
        q("96a8db6d-98c9-4837-80ab-299ce9b2ff37", { trap: "Less light does not mean slower electrons. Only their number falls, so “decrease” is wrong." }),
        q("a4570d24-8e4f-4cc8-b495-eaf4dc1b6725", after(bars(["3ν₀", [[1, "hν₀"], [2, "K"]]], ["3ν₀/4", [[0.75, "¾ hν₀"]]])), { trap: "Tripled intensity tempts “increase”. First check: 3ν₀ ÷ 4 is below ν₀, so nothing comes out." }),
      ],
      build: [
        ask("Stop the fastest one", "The fastest electron has kinetic energy 2 eV. What reverse voltage just stops it?", "2 V, because $eV_0 = K_{\\max}$."),
        idea("The current against voltage graph", undefined, ["Left end: the stopping potential. It shows frequency.", "Flat top: saturation current. It shows intensity.", "Same left end, different tops: same colour, brighter."], iv("two curves with the same stopping potential and different saturation currents", ["2I", 2, 6], ["I", 2, 3])),
        q("4e16c8f6-9c9d-482b-b29b-5b730ee25610", { faster: "Saturation current goes with intensity. No need to test the others." }),
        q("8973a7c7-af8e-43a0-a587-ae06e820cb49"),
      ],
      exam: [
        idea("Stopping potential against frequency", r`V_0 = \frac{h}{e}\,\nu - \frac{\phi}{e}`, ["A straight line, slope h/e, the SAME for all metals.", "It meets the frequency axis at ν₀ = φ/h.", "Line further right: larger work function.", "Extended back, it cuts the V axis at −φ/e."], v0nu("two parallel lines for two metals with different thresholds", [["A", 2], ["B", 5]])),
        q("bbb5c142-87f0-4962-b275-bee2612eeb6d", after(v0nu("kinetic energy against frequency for two metals: parallel lines, equal slope", [["1", 2], ["2", 5]], "K"))),
        q("493f4930-853b-40b5-a22d-840531e4a5be", { trap: "OB is φ/e, in volts. Work function is an energy: OB × e, in joules." }),
        q("02ed02da-2098-4e14-abc8-4ee13ea6fed7"),
        challenge("b58f72f6-202f-493f-a8e7-580fba5a0ccf", { faster: "Left ends give frequencies, tops give intensities. Test each pair in the options." }),
      ],
      close: [
        wrong("Brightness and stopping", "Brighter light, so electrons come out faster and V₀ rises.", "Brighter light means more photons of the same energy. Only the current rises.", plates("dim and bright light of one colour", ["same V₀", 2, 2], ["more current", 4, 4])),
        recap("Frequency: whether electrons come, and how fast.", "Intensity: how many, so the current.", "V₀ against ν: slope h/e for every metal.", "Line meets the ν axis further right: larger φ."),
        ...homework("20a6ba4e-50d1-42b8-b144-682d09ed91a7", "93c35f5a-67b2-4470-9c8c-b4a5fbba930e", "a1a3caed-4fb4-4728-898f-d133fc676ce2", "0706492c-9dba-499a-8932-0e8a360a8f10", "81bc5dee-35d9-49f5-b657-4efa56c6023f", "b0fca40f-cb7d-4726-9c61-9887184b9ebe"),
      ],
    },
    {
      title: "Einstein's equation",
      goal: "Find kinetic energy and stopping potential, and see what happens when the light changes.",
      recall: [
        ask("Energy left over", r`Work function 2 eV, photon 5 eV. Largest kinetic energy?`, "5 − 2 = 3 eV.", undefined, after(budget(["photon 5 eV", 2, 3]))),
        ask("In volts", "An electron has 3 eV of kinetic energy. Stopping potential?", "3 V."),
      ],
      basic: [
        ask("In electron volts", "Light of wavelength 400 nm. Take hc = 1240 eV nm. Photon energy?", "1240 ÷ 400 = 3.1 eV.", undefined, after(waves("a wave of 400 nm", ["400 nm", 4]))),
        idea("The photon's budget", r`\frac{hc}{\lambda} = \phi + eV_0`, [r`Work in eV: $E = \frac{1240}{\lambda(\text{nm})}$.`, r`Then $V_0$ in volts = $E - \phi$ in eV.`, "To turn eV into joules, multiply by 1.6 × 10⁻¹⁹."], budget(["photon", 2, 3, ["φ", "eV₀"]])),
        q("61d1bb88-7a36-4274-8db1-28fd6734c7dd", { trap: "1.6 × 10⁻¹⁹ J is 1 eV. The electrons have 10 eV." }),
        q("7f50c53b-7f51-44a6-ae24-df66f8deffee", after(budget(["310 nm: 4 eV", 1.13, 2.87]))),
        q("287ffedf-567a-4e3f-8f63-677a144269ee"),
      ],
      build: [
        ask("Double the frequency", "φ = 2 eV. The photon goes from 3 eV to 6 eV. How does K change?", "K goes from 1 eV to 4 eV: four times, not two.", undefined, after(budget(["3 eV", 2, 1], ["6 eV", 2, 4]))),
        idea("Double ν: the extra is hν", r`K' = 2h\nu - \phi = K + h\nu = 2K + \phi`, [r`$K' > 2K$: more than double, always.`, r`So $V_0$ also becomes more than double.`, "Work function belongs to the metal. It never changes."], budget(["ν", 2, 1, ["φ", "K"]], ["2ν", 2, 4, ["φ", "K + hν"]])),
        q("8e967ead-8df0-47ee-806c-51470c4d845a", { trap: "2K forgets φ. The photon grew by hν, and all of it goes to the electron." }),
        q("87a2d9ec-3c5e-4eaa-9848-5ada4f31b552", after(budget(["ν", 2, 1, ["φ", "K"]], ["2ν", 2, 4, ["φ", "2K + φ"]]))),
        q("580be8eb-b7b6-4966-8c57-0db3256d77c9", { trap: "√(4/3) would be right only if φ were zero. φ stays, so K grows by more than 4/3." }),
      ],
      exam: [
        idea("Photon as a multiple of φ", r`E = n\phi \;\Rightarrow\; K = (n-1)\phi, \quad v \propto \sqrt{n-1}`, ["Take φ away from the photon first.", "Speed goes as the square root of what is left.", "Same for frequencies: 6ν₀ leaves 5hν₀."], budget(["2φ", 1, 1, ["φ", "φ"]], ["10φ", 1, 9, ["φ", "9φ"]])),
        q("0b72d4ea-e60f-4510-95e2-194fe11fb7ba", after(budget(["3W", 1, 2, ["W", "2W"]], ["5W", 1, 4, ["W", "4W"]])), { trap: "1 : 2 is the ratio of kinetic energies, 2W and 4W. Speed goes as the square root.", faster: "√(3 − 1) : √(5 − 1) = 1 : √2." }),
        q("8b48362e-fb5c-4d0b-94a0-33373b0555d1", { trap: "√(3hν/m) loses the 2 in ½mv². Left over is 3hν, so v² = 6hν/m.", faster: "Put n = 4: v = √(2 × 3hν/m)." }),
        challenge("17d7b66d-0475-4986-ac73-42ec5dd05d5e", { trap: "λ/2 doubles the photon energy, but then K is more than double." }),
      ],
      close: [
        wrong("Doubling the frequency", "Frequency doubled, so kinetic energy doubles.", "Kinetic energy becomes more than double: 2K + φ.", budget(["ν", 2, 1], ["2ν", 2, 4])),
        recap("1240 ÷ λ in nm gives the photon in eV.", "Subtract φ first, then compare.", "Double ν: K' = K + hν, more than double.", "Speed ratio: square root of the left over energy."),
        ...homework("c6055d2a-af03-4765-96b6-d95257586bd4", "2325a92c-bccf-4256-8e8e-92d0b5052516", "0915e5e4-41f8-46e2-bcee-dc586fd46b66", "29a6c023-5b00-4ba8-a53d-1c1f1d5badc6", "16ac3ff7-c67b-4c2d-81de-08b9c7aefc3f", "343ee157-9a06-46c4-8d57-a1151297928f"),
      ],
    },
    {
      title: "Two readings, one metal",
      goal: "Find the threshold wavelength or work function from two readings on the same surface.",
      recall: [
        ask("Same surface", "Two colours fall on one plate. Which is the same in both: φ or K?", "φ. It belongs to the metal."),
        ask("Write it", r`Stopping potential $V$ at wavelength $\lambda$. Write Einstein's equation.`, r`$eV = \frac{hc}{\lambda} - \phi$.`, undefined, after(budget(["hc/λ", 2, 3, ["φ", "eV"]]))),
      ],
      basic: [
        ask("Two lines", r`4.8 V at $\lambda$, 1.6 V at $2\lambda$. Put $x = \frac{hc}{\lambda}$ and write both lines.`, r`$x - \phi = 4.8$ and $\frac{x}{2} - \phi = 1.6$ (in eV).`, undefined, after(readings(1.6, ["at λ", 4.8, "4.8"], ["at 2λ", 1.6, "1.6"]))),
        idea("The two line method", r`\lambda_0 = \frac{n(k-1)}{k-n}\,\lambda`, [r`Write $x - \phi = eV$ and $\frac{x}{n} - \phi = \frac{eV}{k}$.`, r`Multiply the second by $k$, subtract, and get $\phi$ in terms of $x$.`, r`$\lambda_0 = \frac{hc}{\phi}$. Shortcut: wavelength $n\lambda$, potential $\frac{V}{k}$.`], readings(1, ["at λ", 6, "V"], ["at nλ", 1.2, "V/k"])),
        q("9862fa23-ab4a-4a8d-bebd-dbd247e1431f", after(readings(1.6, ["λ", 4.8, "4.8 V"], ["2λ", 1.6, "1.6 V"])), { faster: "k = 4.8 ÷ 1.6 = 3 and n = 2: λ₀ = 2 × 2 ÷ 1 × λ = 4λ." }),
        q("224c0465-8b76-455e-b988-32d6a13d07d3", { faster: "n = 2, k = 4: λ₀ = 2 × 3 ÷ 2 × λ = 3λ." }),
      ],
      build: [
        idea("The same with frequencies", r`eV = h\nu - h\nu_0`, [r`$\lambda$ becomes $\frac{1}{\nu}$: half the frequency is $n = 2$.`, r`$eV = h(\nu - \nu_0)$: now one line can divide the other.`, r`Then $\nu_0 = \frac{c}{\lambda_0}$.`], v0nu("stopping potential against frequency: one straight line starting at ν₀", [["", 3]])),
        q("6504d828-b08e-437d-b2ce-31d0fc753342", after(readings(1, ["ν", 2, "eV₀"], ["ν/2", 0.5, "eV₀/4"])), { faster: "n = 2, k = 4 in the shortcut: λ₀ = 3λ, so ν₀ is one third of ν." }),
        q("67814957-0029-44a5-bae9-5a24e4be5202", { trap: "3λ is just the second wavelength given. Solve: φ = hc/(9λ).", faster: "n = 3, k = 4: λ₀ = 3 × 3 ÷ 1 × λ = 9λ." }),
        q("fdd944ff-9dd6-4d60-836b-bf1233ea3b1c", { faster: "n = 1.5, k = 4: λ₀ = 1.5 × 3 ÷ 2.5 × λ = 9λ/5." }),
      ],
      exam: [
        idea("When kinetic energies are given", r`K = \frac{hc}{\lambda} - \phi`, ["Write one line for each light, same φ.", "Use the ratio of K, then solve for φ.", "Frequency up: the gain in K is exactly hΔν."], readings(1, ["λ", 1, "K₁"], ["λ/2", 3, "K₂"])),
        q("453a8f92-03ad-45b1-b4db-42a4f4abb9f9", after(readings(1, ["λ", 2, "K"], ["λ/3", 8, "4K"])), { faster: "3x − φ = 4(x − φ) gives φ = x/3 = hc/(3λ)." }),
        q("f9bd7287-2f44-4c29-b952-73e159028991", after(bars(["ν", [[1.1, "φ"], [0.4, "0.4"]]], ["1.2ν", [[1.1, "φ"], [0.7, "0.7"]]])), { faster: "20% of the photon is the 0.3 eV gain, so hν = 1.5 eV and φ = 1.1 eV." }),
        q("3a4e3a05-039d-4098-a257-b27bc641ac63", { faster: "Try ν₀ = 0: then k = ν₂/ν₁, so the top must be kν₁ − ν₂." }),
        challenge("0cf7c46d-7544-42c4-a180-420b573e531b", { trap: "Keep 4 with 1/λ₁ : the fast electron comes from the shorter λ₂.", faster: "If φ were 0, V and 2V need λ₁ = 4λ₂. Only one option is then 0." }),
      ],
      close: [
        wrong("Dividing the equations", r`$\frac{V_1}{V_2} = \frac{hc/\lambda_1}{hc/\lambda_2}$`, r`$\phi$ is in both. Multiply until the left sides match, then subtract.`, readings(1.6, ["λ", 4.8, "4.8 V"], ["2λ", 1.6, "1.6 V"])),
        recap("One φ, two lines.", r`Wavelength $n\lambda$, potential $V/k$: $\lambda_0 = \frac{n(k-1)}{k-n}\lambda$.`, "Longer wavelength gives the slower electron.", "With frequencies, ν takes the place of 1/λ."),
        ...homework("fc5cdb43-d778-4ebe-8d7f-3bae1cef8712", "647b9830-c0d2-46cc-b35c-711b73708600", "1f354a73-2777-494d-bc7c-3ee533ab7078", "394c0c45-5c11-416f-85a0-c89da787bf90", "8615d068-07d9-476e-8713-c6cea0da339e", "17b156bc-95e3-40b3-ac8d-93efa40c98d0"),
      ],
    },
    {
      title: "Matter waves",
      goal: "Find the de Broglie wavelength of a particle, compare it with a photon, and fit it round a Bohr orbit.",
      recall: [
        ask("Electron at 100 V", r`Take $\lambda = \frac{12.27}{\sqrt V}$ Å. Find $\lambda$ for 100 V.`, "1.227 Å.", undefined, after(waves("the electron wave at 100 V and at 400 V", ["100 V", 3], ["400 V", 6]))),
      ],
      basic: [
        ask("Which wave is longer?", "A slow electron and a fast electron. Which has the longer de Broglie wavelength?", "The slow one: less momentum, longer wave.", undefined, after(slowFast)),
        idea("A particle has a wave", r`\lambda = \frac{h}{p} = \frac{h}{\sqrt{2mK}} = \frac{h}{\sqrt{2meV}}`, [r`$\lambda \propto \frac{1}{\sqrt{K}}$ and $\lambda \propto \frac{1}{\sqrt{V}}$.`, "Four times the voltage halves the wavelength.", "For an electron: 12.27/√V Å."], waves("nine times the kinetic energy: one third of the wavelength", ["K", 2], ["9K", 6])),
        q("bc02f005-d3dd-4e3a-a64c-065595d18cbd", after(waves("wavelength at V and at 4V", ["V", 3], ["4V", 6])), { trap: "λ/4 takes λ ∝ 1/V. It is 1/√V." }),
        q("248dffb1-68fa-4c06-ad8b-6341cc7a9cd2", after(waves("wavelength grows by half", ["V₁: λ", 6], ["V₂: 1.5λ", 4])), { trap: "3 : 2 is the ratio of wavelengths. V goes as 1/λ²: 9 : 4." }),
        q("20f6ca15-edf7-4bf7-9ecb-8d48ac3e05b5"),
      ],
      build: [
        idea("Different particles", r`\lambda = \frac{h}{\sqrt{2mqV}}`, [r`Same V: $\lambda \propto \frac{1}{\sqrt{mq}}$.`, r`Same $\lambda$: $V \propto \frac{1}{mq}$.`, "Alpha: 4 times the proton's mass, 2 times its charge."], waves("at the same voltage the alpha particle has the shorter wave", ["proton", 2], ["alpha", 5.66])),
        q("5af0ced9-296d-41fc-9fb2-a341fc73dd8b", { trap: "2 uses only the charge and 4 only the mass. Take both: 4 × 2 = 8." }),
        q("e56021e7-92e4-433e-90dc-d8c2cac963c5", { trap: "1 : 4 forgets the charge. V ∝ 1/(mq), so 1 : 8." }),
        q("a49ca1be-4131-4689-957c-a3194b66d364", after(bars(["λ", [[1, "K"]]], ["λ/2", [[1, "K"], [3, "added 3K"]]])), { faster: "Half the λ needs 4K. You already have K." }),
      ],
      exam: [
        idea("The electron round a Bohr orbit", r`n\lambda = 2\pi r_n, \qquad \lambda_n = 2\pi n\,r_1`, [r`A whole number of waves fits the orbit.`, r`$\lambda_n = \frac{2\pi r_n}{n}$, and $r_n = n^2 r_1$.`, r`So $\lambda \propto n$: higher orbit, longer wave.`], orbit([2, "n = 2"], [3, "n = 3"])),
        q("9f41006b-8527-4747-acc4-9297498a75ea", after(orbit([4, "n = 4: radius 16r, 4 waves"])), { faster: "λ = 2πnr₁ = 2π × 4 × r = 8πr." }),
        idea("Particle against photon", r`\lambda_{\text{photon}} = \frac{hc}{E}, \qquad \lambda_{\text{particle}} = \frac{h}{\sqrt{2mE}}`, ["A photon has no mass: never use √(2mE) for it.", r`Same energy: $\frac{\lambda_{\text{photon}}}{\lambda_e} = c\sqrt{\frac{2m}{E}}$.`, r`Same $\lambda$: $\frac{K_e}{E_{\text{photon}}} = \frac{h}{2\lambda mc}$.`]),
        q("57f0d3c3-4954-410f-a215-27a7680865b8", { faster: "A ratio has no unit: only c√(m/E) and c√(2m/E) pass. The 2 comes from √(2mE)." }),
        q("533732d0-a76f-4813-ad22-bc7f166ec07d", { faster: "K over photon energy is p ÷ 2mc. Put p = h/λ." }),
        challenge("d111ef03-ad07-4582-9583-31c3bbb2b6c2", { faster: "λ = h/(eEt) falls as 1/t, so its rate is −λ/t." }),
      ],
      close: [
        wrong("The wrong power", r`$\lambda \propto \frac{1}{E}$ for an electron.`, r`$\lambda \propto \frac{1}{\sqrt{E}}$. Only a photon has $\lambda = \frac{hc}{E}$.`, waves("energy four times: wavelength halves", ["E", 3], ["4E", 6])),
        recap("λ = h/p, and p = √(2mK).", "Voltage up four times, λ halves.", "Orbit n: λ = 2πnr₁.", "Photon and particle use different formulas."),
        ...homework("17182769-c42b-4fed-b68a-818b97a9c099", "93bf776f-52bb-4c5b-9125-14bd30868178", "6d381188-8df6-4c6b-8e7c-fdd9ca072950", "11f5f588-938a-4769-a8c0-976a6eeaff6a", "9c3b96dd-6eac-4591-bc06-164f57cd7e7b", "071c1177-b31a-482f-87e0-c4f8f1f74216", "2a8cb3e1-cd06-435d-8862-f4623bd3a77e"),
      ],
    },
  ],
);
