import { acCurves, circuit, lcr, phasors, resonance } from "../circuitFigures";
import { generator, transformer } from "../fieldFigures";
import { columns } from "../figures";
import { graph, type Graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const PI = Math.PI;

const atPeak = (turns: number, phase: number) => Math.sin(2 * PI * turns + phase) > 0.99;

/** One cycle of sin(ωt + φ), with a dot where the slide's question looks. Times are in parts of a period. */
const cycle = (alt: string, phase: number, dots: [turns: number, says: string][], level?: number): ReturnType<typeof graph> =>
  graph(alt, {
    from: 0,
    to: 2 * PI + 0.45,
    low: -1.25,
    high: 1.35,
    curves: [{ f: (x) => (x <= 2 * PI ? Math.sin(x + phase) : NaN) }],
    dots: dots.map(([t, says]) => [2 * PI * t, Math.sin(2 * PI * t + phase), atPeak(t, phase) ? says : ""]),
    level: level === undefined ? undefined : [level],
    across: [
      [phase ? PI : PI - 0.28, "T/2"],
      [phase ? 2 * PI : 2 * PI + 0.22, "T"],
      ...dots.filter(([t, says]) => says && !atPeak(t, phase)).map(([t, says]): [number, string] => [2 * PI * t, says]),
    ],
  });

/** Reactance against angular frequency: the coil climbs, the capacitor falls, and they meet at one point. */
const reactances = (alt: string, extra: Partial<Graph> = {}) =>
  graph(alt, {
    from: 0,
    to: 3,
    low: 0,
    high: 3.2,
    curves: [
      { f: (w) => w, says: "XL" },
      { f: (w) => (w > 0.31 ? 1 / w : NaN), says: "XC" },
    ],
    across: [[2.7, "f"]],
    ...extra,
  });

/** Voltage, current and their product against time; the product is the power. */
const power = (alt: string, gap: number) =>
  graph(alt, {
    from: 0,
    to: 2 * PI,
    low: -1.15,
    high: 1.3,
    curves: [{ f: Math.sin }, { f: (x) => 0.65 * Math.sin(x - gap) }, { f: (x) => 0.65 * Math.sin(x) * Math.sin(x - gap), dashed: true }],
    dots: [
      [PI / 2, 1, "v"],
      [(3 * PI) / 2 + gap, -0.65, "i"],
      [(3 * PI) / 2 + gap / 2, 0.65 * Math.cos(gap / 2) ** 2, "p"],
    ],
  });

/** Charge on the capacitor and current in the coil through one period of an LC circuit. */
const swing = (alt: string, dots: [number, number, string][] = []) =>
  graph(alt, {
    from: 0,
    to: 2 * PI + 0.45,
    low: -1.25,
    high: 1.35,
    curves: [
      { f: (x) => (x <= 2 * PI ? Math.cos(x) : NaN), says: "q" },
      { f: (x) => (x <= 2 * PI ? Math.sin(x) : NaN) },
    ],
    dots: [...dots, [(3 * PI) / 2, -1, "i"]],
    across: [[PI / 2 - 0.3, "T/4"], [PI - 0.28, "T/2"], [2 * PI + 0.22, "T"]],
  });

/** MHT-CET Physics, AC Circuits. From /notes/mht-cet-physics/ac-circuits and the past questions. */
export const CET_PHYSICS_AC_CIRCUITS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "AC Circuits", slug: "cet-physics-ac-circuits" },
  [
    {
      title: "The alternating wave",
      goal: "Read peak, r.m.s. value and period from an equation, and find the time for any value.",
      recall: [
        ask("How fast?", r`$e = e_0\sin 100\pi t$. Find the frequency and the period.`, r`$\omega = 100\pi$, so $f = 50$ Hz and $T = 20$ ms.`, undefined, after(cycle("One cycle of a 50 Hz wave.", 0, [[0.25, "5 ms"]]))),
        ask("Two sines", r`What is $\sin 30^\circ$? And $\sin 45^\circ$?`, r`$\frac12$ and $\frac{1}{\sqrt2}$.`),
      ],
      basic: [
        ask("What a meter shows", r`$v = 311\sin 100\pi t$. Does an a.c. voltmeter show 311 V?`, r`No. It shows the r.m.s. value, $\frac{311}{\sqrt2} = 220$ V.`, undefined, after(graph("A 311 V peak wave with a dashed level at 220 V, the r.m.s. value.", { from: 0, to: 2 * PI, low: -360, high: 470, curves: [{ f: (x) => 311 * Math.sin(x) }], level: [220], dots: [[PI / 2, 311, "311 V"], [(3 * PI) / 2, 220, "220 V"]] }))),
        idea("Peak and r.m.s.", r`i = I_0\sin(\omega t + \phi), \qquad I_{\text{rms}} = \frac{I_0}{\sqrt2}`, ["The number before sin is the PEAK.", r`$\omega = 2\pi f$.`, "Meters, ratings and power use r.m.s.", r`A resistor: $I_{\text{rms}} = V_{\text{rms}} / R$.`], circuit("ac 220 V", ["R 50 Ω", "A"])),
        q("70c02db0-c59f-4a9a-85fd-7150405d33b4", after(cycle("One cycle crosses zero twice.", 0, [[0.5, ""], [1, ""]])), { trap: "25 is the frequency. The current is zero twice in every cycle." }),
        q("c92cf8ff-94ee-44bf-ad05-6386e9093a6a", circuit("ac 200 sin 50t", ["R 50 Ω"]), { trap: "200 ÷ 50 = 4 A is the peak current. Divide by √2 for the r.m.s. value." }),
        q("42095253-3a68-4506-ab0d-4e737f76198b", circuit("ac 36 V", ["lamp 6 W"])),
      ],
      build: [
        ask("First peak", r`$i = I_0\sin 100\pi t$. When is it greatest for the first time?`, r`$100\pi t = \frac{\pi}{2}$, so $t = \frac{1}{200}$ s.`, undefined, after(cycle("The first peak of a sine is a quarter period after the start.", 0, [[0.25, "T/4"]]))),
        idea("Angle first, then time", r`t = \frac{\text{angle needed} - \phi}{\omega}`, [r`Peak: angle $90^\circ$.`, r`From zero to half peak: $30^\circ$, so $T/12$.`, r`From zero to r.m.s.: $45^\circ$, so $T/8$.`, "A plus starting phase brings the peak earlier."], cycle("Half the peak comes at T/12 and the peak at T/4.", 0, [[1 / 12, "T/12"], [0.25, "T/4"]], 0.5)),
        q("caab6ce9-903e-4aac-b2c6-89b6fa2dc0ca", after(cycle("The wave reaches half its peak at T/12.", 0, [[1 / 12, "T/12"]], 0.5)), { trap: "Half the value is not half the time to the peak. T/8 is wrong: sine is not a straight line." }),
        q("3b576412-2ed9-49ee-8601-cc50e0a563d2", after(cycle("Starting at 60 degrees, the peak comes after T/12.", PI / 3, [[1 / 12, "T/12"]])), { faster: "30° is left to reach 90°. 30° is T/12." }),
        q("a56d9970-53ef-46e4-b1e7-67596da52ecc", { faster: "T = 2π/200π = 0.01 s. No starting phase, so the peak is at T/4." }),
      ],
      exam: [
        ask("How long from peak?", r`A sine falls from its peak to $\frac{1}{\sqrt2}$ of the peak. What part of $T$ passes?`, r`The angle goes from $90^\circ$ to $135^\circ$: $45^\circ$, so $T/8$.`, undefined, after(cycle("From the peak at T/4 to the r.m.s. value at 3T/8.", 0, [[0.25, "peak"], [0.375, ""]], 0.707))),
        q("99b73d3f-d95e-48aa-bea0-400ee02be37a", after(cycle("30 degrees after zero the voltage is half its peak.", 0, [[1 / 12, "T/12"]], 0.5)), { trap: "42.4 V divides 120 V by √2. 120 V is r.m.s., so multiply: the peak is 120√2 V." }),
        q("f0b0a6bb-3ca3-4cff-90ce-db7eda2488ec", { faster: "Peak to r.m.s. is 45°, that is T/8. T = 20 ms, so 2.5 ms." }),
        challenge("c5db7540-614f-459e-9504-ce6c00833363", circuit("ac 200 sin(310t+60°)", ["lamp 1000 W"]), { trap: "Using cos 60° gives 10√2 A. The 60° is only a starting phase: in lamps cos φ = 1." }),
      ],
      close: [
        wrong("Using the peak as r.m.s.", r`$e = 200\sin 50t$ on 50 Ω gives $I_{\text{rms}} = 4$ A.`, r`4 A is the peak. $I_{\text{rms}} = \frac{4}{\sqrt2} = 2.83$ A.`, columns(["peak", [[4, "4 A"]]], ["r.m.s.", [[2.83, "2.83 A"]]])),
        recap("Number before sin: the peak.", "r.m.s. = peak ÷ √2.", "Find the angle needed, then divide by ω.", "Half peak from zero: T/12. Peak: T/4."),
        ...homework("29d420b9-3013-4701-9c17-8aa40ff740df", "40163566-133a-4a64-8983-e1794ecc0cec", "690ff32d-0a0d-46f1-b6f2-3af3fd2f1feb", "e21bb663-3d4e-4e3a-a6ab-2626d6b0b41b", "d23910bd-3975-4a15-b074-d222d54fb820"),
      ],
    },
    {
      title: "Coil and capacitor alone",
      goal: "Find reactance and current for a pure coil or capacitor, and say who leads.",
      recall: [
        ask("Read the supply", r`$v = 200\sqrt2\sin 100t$. Give $V_{\text{rms}}$ and $\omega$.`, r`200 V and 100 rad/s.`),
        ask("Steady current", "What is the frequency of d.c.?", "Zero. It never changes direction.", undefined, after(graph("A steady voltage and an alternating voltage.", { from: 0, to: 2 * PI, low: -1.2, high: 1.3, curves: [{ f: () => 0.7, says: "dc" }, { f: (x) => Math.sin(1.75 * x), says: "ac" }] }))),
      ],
      basic: [
        ask("Faster supply", "A coil is on a.c. The frequency is raised. Does the current rise or fall?", "It falls. The coil opposes a faster change more.", undefined, after(circuit("ac", ["L", "A"]))),
        idea("Reactance", r`X_L = \omega L = 2\pi fL, \qquad X_C = \frac{1}{\omega C}`, ["Reactance limits the current, in ohms.", r`$I_{\text{rms}} = V_{\text{rms}} / X$.`, "Coil: more frequency, more reactance.", "Capacitor: more frequency, less reactance."], reactances("X_L rises as a straight line and X_C falls as the frequency grows.")),
        q("155ec015-0af6-47d0-b3ee-5d6bb579e9a8", { faster: "X_L is proportional to L × f: 3 × 2 = 6 times." }),
        q("1922bda5-4569-49bc-b1d6-1510687e5fb4", after(columns(["before", [[4, "X"]]], ["after", [[1, "X/4"]]])), { trap: "X_C is in the denominator with BOTH f and C. Doubling both gives one fourth, not 4 times." }),
        q("aed5fffa-f91e-45f0-b77c-76a753ed4fcf", after(reactances("When the frequency doubles, X_C is halved.", { dots: [[0.8, 1.25, "f"], [1.6, 0.625, "2f"]] }))),
      ],
      build: [
        ask("Who is first?", "A capacitor is empty. Must current flow first, or voltage appear first?", "Current flows first and fills it. Current leads.", undefined, after(circuit("ac", ["C"]))),
        idea("Who leads", undefined, ["Resistor: V and I in step.", "Coil: V leads I by 90°.", "Capacitor: I leads V by 90°.", "CIVIL: C, I before V. V before I in L."], phasors("L")),
        q("d7dab072-51a4-490a-a5ae-4969c87ace1c", after(acCurves(90, ["E", "I"])), { trap: "E₀/ωC divides by X_C upside down. X_C = 1/ωC, so I₀ = E₀ωC." }),
        q("c9a5bb80-b413-4ff1-ba94-e05714e76329", circuit("ac 200√2 sin 100t", ["C 1 μF", "A"]), { faster: "I = VωC = 200 × 100 × 10⁻⁶ A = 20 mA. The √2 drops out." }),
        q("f8f15787-93f6-4f0e-a970-b9e85dd34baa", { trap: "120 Ω holds at 200 Hz only. At 60 Hz the reactance is 120 × 60/200 = 36 Ω." }),
      ],
      exam: [
        idea("A bulb as a meter", r`I = \frac{V}{\sqrt{R^2 + X^2}}`, ["More reactance: less current, dim bulb.", "Iron rod or more turns: L up, dim.", "Capacitor: more C or more f, bright.", "d.c. through a capacitor: bulb off."], circuit("ac", ["lamp", "L"])),
        q("d54acee3-f2a3-40d8-80b7-893049c6429e", circuit("ac", ["lamp", "L L"]), { faster: "Only the iron rod raises L. A lower f or fewer turns cut X_L, and a capacitor here cancels part of it." }),
        q("3c4ae354-28ea-4287-ad52-cc3d90c0e3ea", circuit("ac", ["lamp", "C C"]), { trap: "The coil rule is the other way round. For a capacitor, smaller C and smaller f both raise X_C." }),
        challenge("2ec99f6b-8a2c-4957-880b-97c2427986ab", { faster: "f = 1/(2πXC): the bottom is 4π × 10⁻⁸, so f = 25/π × 10⁶ Hz." }),
      ],
      close: [
        wrong("Treating X_C like X_L", "Double the frequency and C: the reactance is 4 times.", r`$X_C = \frac{1}{2\pi fC}$, so it becomes one fourth.`, columns(["before", [[4, "X"]]], ["not this", [[16, "4X"]]], ["this", [[1, "X/4"]]])),
        recap("X_L = ωL, X_C = 1/ωC.", "Coil: V leads. Capacitor: I leads.", "I = V/X with r.m.s. values.", "Bulb dims when the reactance rises."),
        ...homework("13f7289a-a2dc-416a-a90d-ed744fa68ee2", "90ddf229-db57-4fc7-9bbe-f07a303129d2", "2a756c3b-7e4c-4a54-84a3-b009d6381f27", "b43149ad-c2b7-4092-8011-30b19e3e7b86", "b519d644-55b6-4d06-b827-6b075598e526", "93e8ea49-6427-45e2-8fe9-500f48cbd221", "dc010905-b8c2-41f2-91df-9b6c5e0f6265", "e1acaad5-f371-4a2b-bfc0-c4f0470b0cad"),
      ],
    },
    {
      title: "Series circuits: impedance and phase",
      goal: "Find impedance, current, voltages and the phase angle when R, L and C are in series.",
      recall: [
        ask("Quick reactance", r`$L = 3$ mH and $\omega = 1000$ rad/s. Find $X_L$.`, r`$\omega L = 3\ \Omega$.`),
        ask("Who leads?", "In a coil, which is ahead: V or I?", "V, by 90°.", undefined, after(acCurves(-90))),
      ],
      basic: [
        ask("3 and 4", r`$R = 4\ \Omega$ and $X_L = 3\ \Omega$ in series. Is the total $7\ \Omega$?`, r`No. The two voltages are at $90^\circ$: $Z = 5\ \Omega$.`, undefined, after(lcr(4, 3, 0, ["R", "XL", "XC", "Z"]))),
        idea("Impedance", r`Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad I = \frac{V}{Z}`, [r`$\tan\phi = \frac{X_L - X_C}{R}$.`, r`$X_L > X_C$: voltage leads.`, r`$X_C > X_L$: current leads.`, "Draw the triangle first."], lcr(6, 10, 2, ["R", "XL", "XC", "Z"])),
        q("bee96802-30c4-43a3-9a2a-54c94d43aab8", after(lcr(4, 3, 0, ["R", "XL", "XC", "Z"])), { trap: "4/7 A comes from adding 4 Ω and 3 Ω. The impedance is 5 Ω." }),
        q("27fa167d-9c60-487a-b50d-faa2a9d2fe9c", circuit("ac 230 V 50 Hz", ["R 40 Ω", "L 0.3/π H"]), { faster: "X_L = 2π × 50 × 0.3/π = 30 Ω. A 30, 40, 50 triangle." }),
        q("aea8f24b-b252-4e03-814f-ded6a2164334", after(lcr(200, 100, 0, ["R", "XL", "XC", "Z"])), { trap: "tan⁻¹(1/4) comes from using 50 Hz. Here f = 100 Hz, so X_L = 100 Ω." }),
      ],
      build: [
        idea("Voltages add as arrows", r`V^2 = V_R^2 + (V_L - V_C)^2`, [r`$V_R$ is in step with the current.`, r`$V_L$ points up, $V_C$ points down.`, r`They cancel in part.`, r`$V_L$ or $V_C$ alone can exceed $V$.`], lcr(40, 90, 60)),
        q("b9ee0bfd-4ecd-4943-bffa-79ae2861d0db", after(lcr(40, 80, 40)), { trap: "80 V + 40 V + 40 V = 160 V adds arrows as numbers." }),
        q("e14825ba-ff9d-4ce1-a0b2-1dbd8dfaa2ad", circuit("ac 50 V", ["R", "L 90 V", "C 60 V"]), { faster: "V_L − V_C = 30 and V = 50, so V_R = 40." }),
        q("7ad62dd5-5197-4207-aa81-0695c7bc72a7", after(lcr(20, 30, 10, ["R", "XL", "XC", "Z"])), { faster: "X_L = 30 Ω, X_C = 10 Ω. The gap 20 Ω equals R, so φ = 45°." }),
        q("1b1176c2-2e8d-4aa1-9c60-c3ecbb51793e", circuit("ac 80 V 50 Hz", ["R", "L", "A 0.4 A"]), { faster: "d.c. gives R = 100 Ω, a.c. gives Z = 200 Ω. Then ωL = 100√3, so L = √3/π ≈ 0.55 H." }),
      ],
      exam: [
        idea("The 45° signal", r`\tan 45^\circ = 1 \;\Rightarrow\; |X_L - X_C| = R`, ["V leads by 45°: X_L − X_C = R.", "I leads by 45°: X_C − X_L = R.", "R and a coil only: X_L = R.", "Then solve for the letter asked."], lcr(5, 5, 0, ["R", "XL", "XC", "Z"])),
        q("9d7b2f73-22f7-44e1-9d22-b3a9f0c99dad", after(lcr(4, 2, 6, ["R", "XL", "XC", "Z"]))),
        q("2b898b64-2284-4d81-b9b8-76c28545af69", circuit("ac 480 Hz", ["R 80 Ω", "L"]), { faster: "X_L = R = 80, so L = 80/(960π) = 1/(12π)." }),
        q("f42fab43-4060-404d-a6e3-513234e91084", { trap: "The option with 1 − 2πfCR is for current leading. Here the voltage leads." }),
        challenge("6cc952f3-3b79-401e-b53f-191fd88ee549", after(lcr(2, 4, 1, ["R", "XL", "XC", "Z"])), { faster: "Take R = 2: X_L = 4, X_C = 1. Then Z = √13 and tan φ = 3/2." }),
      ],
      close: [
        wrong("Adding R and X", r`$R = 30\ \Omega$ and $X_L = 40\ \Omega$ in series make $70\ \Omega$.`, r`They are at right angles: $Z = \sqrt{30^2 + 40^2} = 50\ \Omega$.`, lcr(30, 40, 0, ["R", "XL", "XC", "Z"])),
        recap("Z is the long side of the triangle.", "tan φ = (X_L − X_C)/R.", "Voltages add as arrows.", "45° means the reactance gap equals R."),
        ...homework("53579c52-18bc-44b5-abf0-fb1a4943d9fe", "ce3d8d06-fd01-4e48-b2dd-d69db681063c", "2e2d99cd-8220-4a5e-8d88-5df0ed8cfc32", "5649bf96-5a14-4216-9dd0-fba4083e6013", "43e330f4-ae1a-49a1-ac88-fc8afb76d84d", "373ac079-9b9d-4e73-a97d-2e2f83ea3730"),
      ],
    },
    {
      title: "Power and power factor",
      goal: "Find the average power and the power factor of any series circuit.",
      recall: [
        ask("The triangle", r`$R = 30\ \Omega$ and net reactance $40\ \Omega$. Find $Z$.`, r`$50\ \Omega$.`, undefined, after(lcr(30, 40, 0, ["R", "X", "XC", "Z"]))),
        ask("One cosine", r`What are $\cos 60^\circ$ and $\cos 90^\circ$?`, r`$\frac12$ and 0.`),
      ],
      basic: [
        ask("Current, no power", "A pure coil draws 2 A from 230 V. What is the average power?", "Zero. It takes energy and gives it all back.", undefined, after(power("For a pure coil the power curve goes up and down equally.", PI / 2))),
        idea("Average power", r`P = V_{\text{rms}}I_{\text{rms}}\cos\phi = \frac{V_0I_0}{2}\cos\phi`, [r`$\phi$ is the angle between V and I.`, "Resistor: power is never negative.", r`Pure L or C: $\phi = 90^\circ$, average 0.`, r`Then the current is called wattless.`], power("For a resistor the power curve stays above zero.", 0)),
        q("d394b538-eb4a-4518-93dd-f203e0a2962b", after(power("Current 60 degrees behind the voltage: the power is mostly positive.", PI / 3)), { trap: "5 W forgets the cos 60°. Also change 100 mA to 0.1 A." }),
        q("6d124296-0154-41f4-bbc6-a4481bd84469", after(acCurves(-90, ["e", "i"])), { faster: "Phase gap 90°: the power is zero. Do not multiply." }),
      ],
      build: [
        idea("Power factor", r`\cos\phi = \frac{R}{Z} = \frac{\text{true power}}{\text{apparent power}}`, [r`Apparent power $= V_{\text{rms}}I_{\text{rms}}$.`, r`Apparent over true $= Z/R$.`, "Only R is on top. L and C are inside Z."], lcr(8, 6, 0, ["R", "XL", "XC", "Z"])),
        q("2eea40bd-d514-4db0-92dc-e46417be7079", after(lcr(80, 70, 130, ["R", "XL", "XC", "Z"])), { faster: "Gap 60 and R 80: a 60, 80, 100 triangle." }),
        q("2282fc7b-d94e-4673-b3d0-cb4e6438c027", after(lcr(1, 2, 0, ["R", "XL", "XC", "Z"])), { faster: "1/√2 means X_L = R. Doubled: X_L = 2R, so Z = √5 R." }),
        q("ffa558b9-dd14-4ec7-8e5e-4c251123eada", after(lcr(1, 0, 2, ["R", "XL", "XC", "Z"])), { trap: "For a capacitor, halving f DOUBLES X_C. Do not copy the coil case blindly." }),
        q("15e8813d-f3c0-4995-9458-6b05f767498c", { trap: "Adding X_C = R cuts the reactance to 2R, so the power factor RISES. X₁ is the smaller." }),
      ],
      exam: [
        idea("Power from R and Z", r`P = I_{\text{rms}}^2R = \frac{V_{\text{rms}}^2R}{Z^2}`, [r`With peak $E_0$: $P = \frac{E_0^2R}{2Z^2}$.`, r`$X = R$: $P = E_0^2/4R$.`, r`$X = 2R$: $P = E_0^2/10R$.`, "Only the resistor uses power."], circuit("ac V", ["R", "L", "C"])),
        q("0c6268e1-2675-4cea-9f3f-8da0151ca95f", circuit("ac 220 V", ["R 18 Ω", "L", "C"])),
        q("b50707d5-afd8-49b5-9298-6951b90e700f", after(lcr(1, 2, 0, ["R", "XL", "XC", "Z"])), { trap: "(2R)² is 4R², not 2R². That slip gives E₀²/6R." }),
        q("cd86e11e-5911-4200-9375-3513a776f50c", after(lcr(1, 4, 1, ["R", "XL", "XC", "Z"])), { trap: "E₀²/10R uses E₀ as the r.m.s. value. E₀ is the peak, so there is a 2 below." }),
        challenge("65372dd4-b3fa-46ec-b9ce-adcddbc0d2f0", after(lcr(1, 1.732, 1.732, ["R", "XL", "XC", "Z"])), { faster: "Same angle both ways means X_L = X_C. So the circuit is at resonance." }),
      ],
      close: [
        wrong("Forgetting cos φ", r`$P = V_{\text{rms}}I_{\text{rms}}$ in every circuit.`, r`That is the apparent power. True power has $\cos\phi$ too.`, columns(["apparent", [[5, "5 VA"]]], ["true, 60°", [[2.5, "2.5 W"]]])),
        recap("P = V I cos φ, with r.m.s. values.", "Power factor = R/Z.", "P = I² R.", "Pure L or C: no average power."),
        ...homework("3869ea4f-97d5-4f9d-85ac-8c94befdf3e3", "f0b62e4a-6849-4755-a5f6-5bf11a2a2aab", "dc9350ff-6ead-461c-9c57-8852fee096e4", "2a5753b5-3653-44d2-a7c1-794061aa6054", "c7485305-eed2-4da2-91b1-c1cf502fe527", "7462c4ec-9c85-4d09-ad4c-4ec15bb00c78"),
      ],
    },
    {
      title: "Resonance",
      goal: "Find the resonant frequency, and the current and voltages at resonance.",
      recall: [
        ask("Can they be equal?", r`$X_L$ rises with $f$ and $X_C$ falls. How often are they equal?`, "At exactly one frequency.", undefined, after(reactances("X_L and X_C cross at one frequency.", { dots: [[1, 1, "equal"]] }))),
        ask("Then Z?", r`If $X_L = X_C$, what is $Z$?`, r`$Z = R$.`),
      ],
      basic: [
        ask("Most current", "In a series LCR circuit at a fixed voltage, when is the current largest?", "When the reactances cancel. So a capacitor added to an LR circuit raises the current, if $X_C < 2X_L$.", undefined, after(resonance([["current", 5]]))),
        idea("At resonance", r`f_0 = \frac{1}{2\pi\sqrt{LC}}`, [r`$X_L = X_C$ and $Z = R$, the least.`, r`Current is largest: $I = V/R$.`, "V and I in step, power factor 1.", "R does not change the frequency."], resonance([["small R", 8], ["large R", 2]])),
        q("9940fd2d-a585-4084-a1a9-2ce62993d522", after(acCurves(0))),
        q("fcefbe02-88b1-4d45-ac7e-bb543ebf9bf6", circuit("ac 1000 rad/s", ["R", "L", "C 10 μF"])),
        q("20d1047d-3ff6-47a7-80ce-70d41e1e49cc", circuit("ac 230 V peak", ["R 11.5 Ω", "L 2.5 H", "C"]), { faster: "230/11.5 = 20 A leaves two options. C = 1/(ω²L) = 1/(10⁵ × 2.5) = 4 μF picks one." }),
      ],
      build: [
        idea("Changing L and C", r`f \propto \frac{1}{\sqrt{LC}}`, ["L times a, C times b: f divides by √(ab).", "Same f: L × C must stay the same.", "“Increased BY 3C” makes 4C.", "Capacitor in parallel raises C, lowers f."], graph("The resonant frequency falls as the product LC grows.", { from: 0, to: 13, low: 0, high: 1.5, curves: [{ f: (x) => (x >= 0.99 ? 1 / Math.sqrt(x) : NaN) }], across: [[11.5, "L × C"]], up: [[1.35, "f₀"]], dots: [[1, 1, "LC: f"], [4, 0.5, "4LC: f/2"]] })),
        q("5d52bcab-1df4-4c21-8f28-8fb94b9fdf47", after(columns(["before", [[4.24, "f"]]], ["after", [[1, "f/3√2"]]])), { faster: "√(3 × 6) = √18 = 3√2." }),
        q("12b094c7-1dad-4f76-b2a4-1dffd29b8584", { trap: "f/3 takes the new C as 3C. Increased by 3C makes it 4C." }),
        q("ce25fafe-728b-41ae-a9c0-fdda14721c91", circuit("ac", ["R", "L", "C 3C"]), { faster: "L × C stays the same: C three times, L one third." }),
      ],
      exam: [
        q("ad7c554c-b0bb-45ba-9ee4-dae0545bb19e", after(graph("Impedance against frequency falls to R at f₀ and rises again.", { from: 0.35, to: 2.6, low: 0, high: 3.2, curves: [{ f: (w) => Math.hypot(1, 1.4 * (w - 1 / w)), says: "Z" }], level: [1], dots: [[1, 1, "f₀"]], up: [[1, "R"]], across: [[2.45, "f"]] })), { trap: "“Decreases” is true only up to f₀. Above f₀, Z rises again." }),
        idea("Voltage at resonance", r`V_L = V_C = IX_L, \qquad I = \frac{V}{R}`, [r`$V_L$ and $V_C$ cancel each other.`, r`The whole supply is across R.`, r`$V_L$ can be many times the supply.`, r`$V_L / V_R = X_L / R$.`], lcr(2, 10, 10)),
        q("6469845e-1936-43d9-ac99-3f86ab57df61", circuit("ac 250 rad/s", ["R 800 Ω", "L", "C 2 μF"]), { faster: "I = 200/800 = 0.25 A, X_C = 2000 Ω, so 500 V." }),
        q("d8c91d68-5645-4170-8f18-bba2645b1a3c", { trap: "V_L/(V_R ωR) is upside down. A bigger V_L means a bigger X_C, so a smaller C." }),
        challenge("dabcaec0-6807-4725-a319-ff79a18c2f47", circuit("wire", ["R 10 Ω", "L 1 mH", "C 2 μF"]), { faster: "Greatest current: the coil has no voltage, so V_C = IR. The ratio is L/(CR²)." }),
      ],
      close: [
        wrong("Z is zero at resonance", "The reactances cancel, so the impedance is zero.", "Only L and C cancel. R is still there: Z = R.", lcr(5, 8, 8, ["R", "XL", "XC", "Z"])),
        recap("f₀ = 1/(2π√LC), R has no part.", "Z = R, current largest, V and I in step.", "L × C fixed keeps f the same.", "V_L = V_C, and they can be large."),
        ...homework("1de759b7-c55e-49cd-843d-f259e205bfc3", "b24bcb2f-4117-44cc-b78c-73cc62bae92e", "f79328d8-a419-4fbd-a35c-eb730ff51c7a", "5a16159f-99f3-4542-9d5b-ca03f31e44ba", "448fa9a4-b03b-495f-ba70-e56342a12c22", "e466928d-c797-4385-9ac8-b70870783f71"),
      ],
    },
    {
      title: "LC oscillations, transformer, generator",
      goal: "Follow the energy in an LC circuit, and solve transformer and generator questions.",
      recall: [
        ask("Stored energy", "Write the energy in a charged capacitor and in a coil with current.", r`$\frac12CV^2$ and $\frac12LI^2$.`),
        ask("Up or down?", "A transformer has more turns on the output side. What does it raise?", "The voltage. The current goes down.", undefined, after(transformer(5, 12))),
      ],
      basic: [
        ask("Where does it go?", "A charged capacitor is joined to a coil. Does its energy stay in it?", "No. It moves into the coil's field and back.", undefined, after(circuit("wire", ["C", "L"]))),
        idea("LC oscillation", r`\frac12CV^2 = \frac12LI_0^2 \;\Rightarrow\; I_0 = V\sqrt{\frac{C}{L}}`, ["Energy moves from C to L and back.", "Capacitor empty: current greatest.", r`$\omega = \frac{1}{\sqrt{LC}}$.`, "Current at any instant: from 0 to I₀."], swing("Charge is greatest when current is zero, and current is greatest when charge is zero.")),
        q("ecacfaa5-0700-40b5-b935-11f71e0ca57a", circuit("wire", ["C 1 μF", "L 10 mH"])),
        q("14d43656-685d-4242-9416-02e7b1796b63", after(columns(["in C at start", [[2, "2 mJ"]]], ["in L at most", [[2, "2 mJ"]]])), { trap: "Change μF and mH to F and H before the square root." }),
        q("0f23daeb-1a5a-4e8b-80f8-ec463649c124", after(columns(["full", [[2, "q²/2C all"]]], ["shared", [[1, "C half"], [1, "L half"]]])), { trap: "Half the energy is not half the charge. Energy goes as q²." }),
      ],
      build: [
        idea("Quarter periods", r`T = 2\pi\sqrt{LC}`, ["Full capacitor to greatest current: T/4.", "Greatest current to full again: T/4.", "Energy in L: maximum to zero in T/4."], swing("From a full capacitor the current is greatest after T/4.", [[PI / 2, 1, "T/4"]])),
        q("586e9340-2eec-4344-904f-52401676f98e", { faster: "Time = T/4 = (π/2)√(LC)." }),
        q("08d6eb6a-da76-4db1-9801-bdd7a8223cf1", after(graph("Current i, and the magnetic energy U dashed: U goes from its most to zero in a quarter of the current's period.", { from: 0, to: 2 * PI + 0.45, low: -1.25, high: 1.35, curves: [{ f: (x) => (x <= 2 * PI ? Math.sin(x) : NaN) }, { f: (x) => (x <= 2 * PI ? Math.sin(x) ** 2 : NaN), dashed: true }], dots: [[PI / 2, 1, "U most"], [PI, 0, ""], [(3 * PI) / 2, -1, "i"]], across: [[PI / 2, "T/4"], [PI - 0.28, "T/2"], [2 * PI + 0.22, "T"]] })), { trap: "5 ms is a quarter of the current's period, not the whole period. 200 Hz takes it as the period." }),
      ],
      exam: [
        idea("The transformer", r`\frac{V_s}{V_p} = \frac{N_s}{N_p}, \qquad \eta = \frac{V_sI_s}{V_pI_p}`, ["Ideal: power in = power out.", r`Then $\frac{I_s}{I_p} = \frac{N_p}{N_s}$.`, "Input current comes from input power.", "It works on a.c. only."], transformer(6, 12, ["Vp", "Vs"])),
        q("42d226db-ea9c-4604-a502-f5a26ac38071", after(transformer(1, 12, ["220 V", "4.4 kV"], { turns: ["1000 turns", "more turns"] })), { faster: "I_s = P/V_s = 6600/4400 = 1.5 A. The turns are not needed." }),
        q("a94a6a6e-e861-4b7d-8318-28d7d32e038c", { trap: "Do not use 2700 W for the primary. It takes the full 3000 W: 15 A." }),
        q("b9838be3-80a6-4359-b83b-477935987775"),
        challenge("2a3f1a26-2458-4424-bcac-fcb635080cde", generator({ peak: "NBAω" }), { trap: "Average power has the 2: peak² / 2R. And e₀ is squared as a whole." }),
      ],
      close: [
        wrong("Full period for the greatest current", r`From a full capacitor, current is greatest after $2\pi\sqrt{LC}$.`, r`After a quarter of it: $\frac{\pi}{2}\sqrt{LC}$.`, swing("The current reaches its first peak a quarter of the way through.", [[PI / 2, 1, "first"]])),
        recap("I₀ = V√(C/L).", "Full C to greatest current: T/4.", "Transformer: V as turns, I the opposite.", "Generator power: e₀²/2R."),
        ...homework("1659c94d-9288-45db-a532-52491a064310", "f4f37a54-6b8c-41ee-b71c-a21d716ef512", "f0d625c6-adbd-4f8b-b67e-e60edad6fd7f", "6b00506f-accc-4bf8-abe8-b8b95ac5b896", "9791f9ae-8f4a-4607-a0ff-bbf4f838af2e", "f6ee0e4d-fabc-4d4b-ad03-824be063a711"),
      ],
    },
  ]
);
