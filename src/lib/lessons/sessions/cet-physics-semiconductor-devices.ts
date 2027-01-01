import { bands, circuit, diodeCurve, gates, rectified, rectifier, transistor, acCurves } from "../circuitFigures";
import { box, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** p-n junctions one under another: [name, half width of the depletion layer]. */
function junction(...rows: [string, number][]): FigurePicture {
  return figure(
    `p-n junctions: p side on the left, n side on the right. The depletion layer has negative ions on the p side and positive ions on the n side. ${rows.map(([n]) => n).join(", ")}.`,
    40 + rows.length * 72,
    words(240, 16, "p side", { bold: true }),
    words(460, 16, "n side", { bold: true }),
    rows.flatMap(([name, half], i): Shape[] => {
      const y = 38 + i * 72;
      const step = i + 1;
      return [
        words(140, y + 26, name, { side: "end", step }),
        box(160, y, 380, 52, { step }),
        box(350 - half, y, half, 52, { fill: 0, step }),
        box(350, y, half, 52, { fill: 1, step }),
        words(350 - half / 2, y + 26, "−", { bold: true, step }),
        words(350 + half / 2, y + 26, "+", { bold: true, step }),
      ];
    }),
  );
}

/** A Zener regulator: source, series resistor, then the reverse biased Zener beside the load. `now`: the three currents. */
function regulator(source: string, rs: string, vz: string, rl: string, now?: [string, string, string]): FigurePicture {
  const [top, foot] = [60, 240];
  return figure(
    `A Zener regulator: ${source} source, ${rs} in series, then a Zener of ${vz} in reverse bias in parallel with the load ${rl}.`,
    260,
    [line([110, top], [110, 140]), line([88, 140], [132, 140]), line([99, 158], [121, 158]), line([110, 158], [110, foot]), words(76, 149, source, { side: "end" })],
    [line([110, top], [166, top]), box(166, top - 10, 60, 20), line([226, top], [430, top]), words(196, top - 30, rs), line([110, foot], [430, foot])],
    [line([300, top], [300, 138]), poly([[286, 162], [314, 162], [300, 138]]), line([286, 138], [314, 138]), line([314, 138], [314, 130]), line([300, 162], [300, foot]), words(282, 150, vz, { side: "end" })],
    [line([430, top], [430, 120]), box(420, 120, 20, 60), line([430, 180], [430, foot]), words(452, 150, rl, { side: "start" })],
    now
      ? [words(240, top + 24, now[0], { bold: true, step: 1 }), words(316, 205, now[1], { side: "start", bold: true, step: 3 }), words(446, 205, now[2], { side: "start", bold: true, step: 2 })]
      : [],
  );
}

/** The emitter's current splitting, to scale: the part that reaches the collector, and the rest into the base. */
function split(top: string, collector: string, base: string, reach: number): FigurePicture {
  const cut = 340 * reach;
  return figure(`${top}. It splits into ${collector} and ${base}.`, 176, [
    words(280, 18, top, { bold: true }),
    box(110, 36, 340, 40),
    box(110, 100, cut, 40, { fill: 0, step: 1 }),
    box(110 + cut, 100, 340 - cut, 40, { fill: 1, step: 2 }),
    words(110 + cut / 2, 160, collector, { step: 1 }),
    words(470, 160, base, { side: "end", step: 2 }),
  ]);
}

const resistivity = graph("Resistivity against temperature for a semiconductor: it falls steeply, then flattens.", {
  from: 0, to: 10, low: 0, high: 10,
  curves: [{ f: (t) => 9 * Math.exp(-(t - 0.5) / 2.5) }],
  across: [[9, "T"]],
  up: [[9, "ρ"]],
});

export const CET_PHYSICS_SEMICONDUCTOR_DEVICES = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Semiconductor Devices", slug: "cet-physics-semiconductor-devices" },
  [
    {
      title: "Bands and doping",
      goal: "Read an energy band picture, and say what doping does to a semiconductor.",
      recall: [
        ask("Who carries current?", "In a copper wire, what moves to make the current?", "Free electrons."),
        ask("Outer electrons", "How many outer electrons have silicon, phosphorus and boron?", "Silicon 4, phosphorus 5, boron 3."),
      ],
      basic: [
        ask("A bond breaks", "In pure silicon one electron breaks free. What is left behind?", "A hole. So one free electron and one hole are born together.", undefined, after(bands("semiconductor"))),
        idea("Three kinds of solid", r`n_e = n_h = n_i`, ["Valence band below, conduction band above, a gap between.", "Insulator: gap over 3 eV, conduction band empty.", "Semiconductor: gap about 1 eV. A few electrons jump.", "Pure (intrinsic): carriers come only from broken bonds."], bands("conductor", ["semiconductor", "1 eV"], "insulator")),
        q("0c47c454-4309-49b6-a44f-6b0a4204b467", after(bands(["insulator", "> 3 eV"])), { faster: "Insulator means no current: the gap is very high and the conduction band is empty." }),
        q("894b013c-6518-44d2-858b-eef0a10e2256", after(bands(["semiconductor", "1.1 eV"])), { trap: "“Completely filled” is true only at 0 K. At room temperature some electrons have left the valence band." }),
      ],
      build: [
        ask("Five in place of four", "A phosphorus atom sits in silicon. Four electrons make bonds. The fifth?", "It is almost free: one extra electron to carry current.", undefined, after(bands("n-type"))),
        idea("Doping", undefined, ["Five outer electrons (P, As, Sb): donor, n-type, electrons in majority.", "Three outer electrons (B, Al, In): acceptor, p-type, holes in majority.", "Donor level: just below the conduction band. Acceptor level: just above the valence band.", "Fermi level: middle if pure, near the conduction band if n-type, near the valence band if p-type."], bands("n-type", "p-type")),
        q("960932b7-1fb9-4e62-a957-89e87d45307f", after(bands(["n-type", "donor"])), { faster: "Pentavalent gives electrons, so holes are the minority. Read both halves of each option." }),
        q("92737169-4118-43d1-bfbe-66979b1cf9ff", after(bands("n-type")), { trap: "“In the conduction band” looks right, but the donor level itself sits in the gap, just under that band." }),
        q("234d89f4-c1b8-429a-98cc-98abedf6c049", after(bands(["p-type", "acceptor"]))),
      ],
      exam: [
        idea("Heat and doping", r`n_e\,n_h = n_i^2`, ["Heating breaks more bonds: resistivity FALLS.", "Doping adds carriers: resistivity falls too.", "More of one carrier means less of the other. At one temperature the product is fixed."], resistivity),
        q("342ee86a-4acd-4336-808c-ac358c413aee", after(resistivity), { trap: "A metal's resistivity rises with temperature. A semiconductor does the opposite." }),
        q("f7e07339-f3d5-451c-854e-a33047f6cb50", { faster: "Each number is 1 × a power of ten, so work with powers only: 16 + 16 − 21 = 11." }),
        q("87e2904e-afc1-4fc4-98fa-dfc264b59e0c", { faster: "1 ppm is 10⁻⁶, and each antimony atom gives one electron: 28 − 6 = 22." }),
        challenge("05be5008-5986-4218-84ae-47b4dff4875a", { trap: r`$n_i^2$ needs the 2 squared as well: $4 \times 10^{32}$, not $2 \times 10^{32}$.` }),
      ],
      close: [
        wrong("n-type is not negative", "An n-type crystal has extra electrons, so it is negatively charged.", "It is neutral. Every extra electron came with its own atom. n names the carrier.", bands("n-type")),
        recap("Gap: conductor none, semiconductor 1 eV, insulator large.", "n-type: five, donor, near CB. p-type: three, acceptor, near VB.", r`Hot or doped: resistivity falls. $n_e n_h = n_i^2$.`),
        ...homework("b6d061f4-6f65-4114-9782-76e99fd5f70e", "1ef9c7e9-8cbe-455d-84f7-58b19ceb7906", "f86bef6d-0016-4652-b1d7-ec622c6cc75a", "2f9154ce-946e-4427-8fd4-8ea9124332f2", "1c3996f1-62d9-4d63-91c3-760443a53a1d", "6081c676-0b4b-4271-ac58-b0f8c38d7d15"),
      ],
    },
    {
      title: "The p-n junction and diode circuits",
      goal: "Know what bias does to a junction, and find the current in a diode circuit.",
      recall: [
        ask("Majority carriers", "What are the majority carriers on the p side and on the n side?", "Holes on the p side, electrons on the n side."),
        ask("Two in parallel", r`$30\,\Omega$ and $30\,\Omega$ in parallel. What is the resistance?`, r`$15\,\Omega$.`, undefined, after(circuit("cell", [[["R 30 Ω"], ["R 30 Ω"]]]))),
      ],
      basic: [
        ask("Join p to n", "Electrons are crowded on the n side. What do they do at the junction?", "They diffuse into the p side and fill holes. Fixed ions stay behind.", undefined, after(junction(["junction", 60]))),
        idea("Depletion layer", undefined, ["Majority carriers diffuse across and leave fixed ions.", "n side gets positive ions, p side gets negative ions.", "Field inside points from n to p. n is at the higher potential.", "Forward bias: layer thinner. Reverse bias: layer wider."], junction(["forward", 30], ["no bias", 60], ["reverse", 100])),
        q("46731e6e-df77-4c4b-b05c-2442ba0b4d29", after(junction(["junction", 60]))),
        q("241fcd7e-9963-4ddd-b312-8274410c06fb", after(junction(["no bias", 60])), { trap: "p to n feels natural. But the positive ions are on the n side, so the field starts there." }),
        q("e9d9b720-556b-40e5-b996-3bbd492f0c2e", after(junction(["forward", 30])), { faster: "Forward bias lets current flow, so both the barrier and the width must go down." }),
      ],
      build: [
        idea("Forward or reverse?", r`V_p > V_n \Rightarrow \text{forward}`, ["The triangle's flat side is p. The bar is n.", "Forward: an ideal diode is a plain wire.", "Reverse: an ideal diode is a break. Remove that branch."]),
        q("f128df9f-af90-451d-921e-1fd1572c82a9", { trap: "−3 V is higher than −5 V. Compare on the number line, not by the size of the number." }),
        q("0f182f73-b5c7-4c5e-b00c-173d124ea7f9", { faster: "Forward: two equal branches, half of one. Reverse: one branch. Ratio 1 : 2." }),
        q("06d49357-a10c-43ba-8a19-4bd6128fd07c", { trap: "30 mA uses only the 3 V. The other end is at 1 V, so just 2 V is across the resistor." }),
      ],
      exam: [
        idea("A silicon diode", r`I = \frac{V - 0.7}{R}`, ["A forward silicon diode keeps 0.7 V for itself.", "Only the rest is across the resistor.", "A diode with forward resistance: add it to its branch."], circuit("cell 5 V", ["diode 0.7 V", "R 200 Ω", "A"])),
        q("505e5b83-57ee-4e25-b7e7-23c6ded67ada", after(circuit("cell 5 V", ["diode 0.7 V", "R 300 Ω", "A"]))),
        q("dfab6f96-a449-4c82-8178-1ff335a8b47a", { faster: "The two diodes face opposite ways, so exactly one 30 Ω branch works: 3 V over 100 Ω." }),
        challenge("4c9528e8-61b8-4794-b7d5-3e562ad1bc03", after(circuit("battery 5 V", ["R 100 Ω", [["diode 50 Ω", "R 150 Ω"], ["diode 50 Ω", "R 50 Ω"]]]))),
      ],
      close: [
        wrong("Keeping a dead branch", "Both diodes are in the circuit, so put both branches in parallel.", "First mark each diode. A reverse biased branch carries no current: rub it out."),
        recap("p higher than n: forward, thin layer.", "Ideal diode: wire when forward, break when reverse.", "Silicon diode: take away 0.7 V first."),
        ...homework("dbc3a17f-f9cb-42b9-a7af-d5456e2f9466", "d517f874-1e68-4dd3-92ad-9b73d7e037b2", "3d029d17-8428-4a7f-aa74-46b5ec5dc2df", "61eaa0cc-3a6f-4a5b-b755-daf2b0934241", "971fc762-a31c-4a6b-9f5b-f872631bed84", "82c2b137-a0ef-4f9c-b063-236971980b79"),
      ],
    },
    {
      title: "Rectifiers, Zener, LED and photodiode",
      goal: "Use the special diodes, and split the current in a Zener circuit.",
      recall: [
        ask("One way only", "An ideal diode is reverse biased. What current flows?", "Zero."),
        ask("Mains supply", "How many full cycles does a 50 Hz supply make in one second?", "50."),
      ],
      basic: [
        ask("Feed it a.c.", "A diode and a load are fed with a.c. What does the load get?", "Only one half of each cycle.", undefined, after(rectified("half"))),
        idea("Rectifiers", r`f_{\text{half}} = f, \quad f_{\text{full}} = 2f`, ["Half wave: one diode, highest efficiency 40.6%.", "Full wave, centre tap: two diodes, highest efficiency 81.2%.", "Output is pulsating d.c. A filter smooths it."], rectifier("full")),
        q("9f3ba7e9-e740-403c-a88d-36996af7862c", after(rectified("half"))),
        q("2bb303d5-8c9a-4a95-8d7a-244a4d524583", after(rectified("full")), { trap: "Full wave turns both halves into pulses: 100 a second, not 50." }),
        q("139e6765-acf4-4624-bf7a-597f803ff7cc", { faster: "B and C say opposite things. An LED shines in forward bias, so C is the false one." }),
      ],
      build: [
        idea("The Zener regulator", r`I_Z = \frac{V_{in} - V_Z}{R_s} - \frac{V_Z}{R_L}`, ["Used in reverse, in the breakdown region.", "Connected in parallel with the load.", "It holds the load at the Zener voltage."], regulator("input", "Rs", "Vz", "RL")),
        q("03208f85-b8ef-48c3-8611-54db1165d076", after(diodeCurve("zener", "knee", "Vz"))),
        q("b3ae4ef4-30d5-49eb-8867-4798db2235dd", after(regulator("input", "Rs", "Vz", "RL"))),
        q("cf8471ed-abc1-42a1-ab36-11a9a2edd34e", after(regulator("18 V", "800 Ω", "9 V", "1800 Ω", ["11.25 mA", "6.25 mA", "5 mA"])), { trap: "11.25 mA is the whole current through 800 Ω. The load takes 5 mA of it." }),
      ],
      exam: [
        idea("Light and diodes", undefined, ["LED: forward bias, gives light. More current, brighter.", "Photodiode: reverse bias, light makes the current.", "Solar cell: light in, electricity out. Gap 1.0 to 1.8 eV.", r`Zener power limit: $I_{max} = \dfrac{P}{V_Z}$.`]),
        q("27c431d2-0f2c-49f6-9943-45a45eb57877", after(regulator("12 V", "17.5 Ω", "5 V", "RL")), { faster: "Largest current is 2/5 = 0.4 A. The resistor drops 7 V: 7 ÷ 0.4 = 17.5." }),
        q("9097247a-08d0-4eb1-bab3-d7b4c05ffe86"),
        challenge("f62be4ac-3ebe-4e17-b485-3b64e7ea204f", { trap: "(A) has the right symbol, wrong bias. Arrows in: photodiode, wants reverse. Arrows out: LED, wants forward." }),
      ],
      close: [
        wrong("All the current to the Zener", "The current in the series resistor is the Zener current.", "It splits. Zener current = series current − load current.", regulator("18 V", "800 Ω", "9 V", "1800 Ω", ["11.25 mA", "6.25 mA", "5 mA"])),
        recap("Half wave keeps f. Full wave gives 2f.", "Zener and photodiode: reverse. LED: forward.", "Zener current: series minus load."),
        ...homework("6eb2c606-94b6-443c-9ab9-5e26d69453a3", "8ede3a58-4e76-45ca-9187-c5e579db2596", "103d8bca-e1be-4b11-965b-9586f669be87", "8df80bb0-c9dd-4c17-bf7d-0cdb2236e0be", "6b91d031-b817-457a-9795-94825f677255", "2730b251-a283-44b6-a240-6122e10f47e2"),
      ],
    },
    {
      title: "Transistors and amplifiers",
      goal: "Move between α and β, and find the gains of a common emitter amplifier.",
      recall: [
        ask("Current in, current out", "Emitter 10 mA, collector 9 mA. What is the base current?", "1 mA.", undefined, after(transistor())),
        ask("As a fraction", "9 electrons out of every 10 reach the collector. Write the fraction.", "0.9."),
      ],
      basic: [
        ask("How many times?", "Collector 9 mA, base 1 mA. Collector is how many times the base?", "9 times. This number is β.", undefined, after(split("IE = 10 mA", "IC = 9 mA", "IB = 1 mA", 0.9))),
        idea("α and β", r`\beta = \frac{\alpha}{1 - \alpha}, \quad \alpha = \frac{\beta}{1 + \beta}`, [r`$I_E = I_B + I_C$.`, r`$\alpha = \dfrac{I_C}{I_E}$, less than 1.`, r`$\beta = \dfrac{I_C}{I_B}$, more than 1.`, "The emitter is heavily doped, the base lightly."], transistor()),
        q("17057cfb-a81b-49c8-9a53-5d63fd4673b0", after(split("IE = 10 mA", "IC = 8 mA", "IB = 2 mA", 0.8)), { trap: "α = 4.0, β = 0.8 has the two swapped. α can never be more than 1." }),
        q("f468c867-30b8-43f9-8d62-30e6e7530292", after(split("IE = 35 mA", "IC = 28 mA", "IB = 7 mA", 0.8)), { faster: "80% to the collector, 20% to the base. Base is a quarter of 28: 7 mA." }),
        q("c8b1102e-d04f-45af-9f4f-2e2959ec9328", { faster: "Try α = 0.5, β = 1. Only α = β/(1 − β) fails: it divides by zero." }),
      ],
      build: [
        idea("Common emitter amplifier", r`A_V = \beta\,\frac{R_L}{R_i}`, [r`A change works the same way: $\Delta I_C = \beta\,\Delta I_B$.`, "Input between base and emitter, output between collector and emitter.", "Output is out of step with input by π.", r`$V_{out} = A_V \times V_{in}$.`], acCurves(180, ["Vo", "Vi"])),
        q("7373c1af-eaaa-4139-8f98-d045d8f17c83", { trap: "4 mA uses 1/(1 − α) = 10 as the gain. β is α/(1 − α) = 0.9/0.1 = 9." }),
        q("20b79898-df49-409c-a817-b7d2f9c804a2", { faster: "6.5 ÷ 1.3 = 5, and 78 × 5 = 390." }),
        q("5009c3f3-8364-47d1-b98e-7f7c7c21e375", after(acCurves(180, ["Vo", "Vi"])), { trap: "252 with the same angle forgets the flip. Add π: π/3 becomes 4π/3." }),
      ],
      exam: [
        idea("Power gain", r`A_P = \beta\,A_V = \beta^2\,\frac{R_L}{R_i}`, ["Voltage gain has β once.", "Power gain has β twice.", "Power gain ÷ voltage gain = β."]),
        q("779aaa0b-0085-4ed0-be76-1d8ff2216bdb", { faster: "Resistances give 75/25 = 3. Then 8 × 8 × 3 = 192." }),
        q("90b59047-45fa-447e-a038-79377fa0a69e", after(transistor({ rc: "9 kΩ" })), { faster: "9 ÷ 1.8 = 5, gain 70 × 5 = 350, and 350 × 6 mV = 2.1 V." }),
        challenge("33f89f3d-8637-47be-b85d-d4e565694cd9"),
      ],
      close: [
        wrong("80% is not β", "80% of electrons reach the collector, so β = 80.", "That is α = 0.8. Then β = 0.8/0.2 = 4.", split("100 leave E", "80 reach C", "20 to B", 0.8)),
        recap("Reaching the collector: that fraction is α.", "β = α/(1 − α).", "Voltage gain: one β. Power gain: two."),
        ...homework("5be06806-d437-47da-8987-f67f6621d6e4", "9591f510-a1a5-43a3-b741-df69c1931da9", "fddfc485-d2f7-4175-8085-c604243c52f7", "d23b437a-3c57-4376-b4fc-741808440f9e", "b19ad98d-2911-4dc8-a984-f564b892ea86", "fa2c8313-5ab0-48f5-b2a7-e31c230bc510"),
      ],
    },
    {
      title: "Logic gates",
      goal: "Know each gate by its rows, and name the one gate that does the work of several.",
      recall: [
        ask("Two switches", "A lamp lights only when both switches are on. Which word joins them?", "AND."),
        ask("Opposite", "A gate turns 1 into 0 and 0 into 1. Its name?", "NOT.", undefined, after(gates(["NOT", "A"], { A: 1 }))),
      ],
      basic: [
        ask("Either switch", "A lamp lights when A is on, or B is on, or both. Which gate?", "OR.", undefined, after(gates(["OR", "A", "B"], { A: 1, B: 0 }))),
        idea("Three basic gates", r`A \cdot B, \quad A + B, \quad \overline{A}`, ["AND: 1 only when both inputs are 1.", "OR: 0 only when both inputs are 0.", "NOT: flips the input. A small circle also means NOT."], gates(["AND", "A", "B"], { A: 1, B: 1 })),
        q("1ba1ac69-579c-40fe-97a2-49b5153b0743", after(gates(["OR", "A", "B"]))),
        q("3612c80f-6bfd-4d15-8252-eb63e8ae190c", after(gates(["NOT", ["AND", "A", "B"]]))),
      ],
      build: [
        idea("NAND, NOR, XOR", r`\overline{A \cdot B}, \quad \overline{A + B}, \quad A\overline{B} + \overline{A}B`, ["NAND: 0 only for 1, 1.", "NOR: 1 only for 0, 0.", "XOR: 1 only when the inputs differ.", "NAND and NOR can build every gate."], gates(["XOR", "A", "B"], { A: 1, B: 0 })),
        q("ed2c0711-39d7-415c-86ad-beae8b2ee9db", after(gates(["NOR", "A", "B"], { A: 1, B: 0 })), { faster: "1 for 0, 0 leaves NAND or NOR. For 1, 0 the output is 0, so NOR." }),
        q("c05cb5b4-a0d1-4258-897d-c08bb41e761a", after(gates(["XOR", "A", "B"], { A: 1, B: 1 })), { trap: "OR also gives 1 for one HIGH input. But it gives 1 for two as well, and two is even." }),
        q("852e16e7-b54a-4adf-812f-daca9b9ac1cd", after(gates(["NOR", "A", "A"])), { faster: "Joined inputs: put 0 and then 1 into NOR. Out comes 1 and then 0: a NOT." }),
      ],
      exam: [
        idea("Bubbles in and out", r`\overline{\overline{A} \cdot \overline{B}} = A + B`, ["NAND fed by two NOTs is OR.", "NOR fed by two NOTs is AND.", "Not sure? Put 0, 0 then 0, 1 through the gates."], gates(["NOR", ["NOT", "A"], ["NOT", "B"]], { A: 1, B: 1 })),
        q("326bca64-918d-4afd-826f-bba133e14ae1", after(gates(["NAND", ["NOT", "A"], ["NOT", "B"]], { A: 1, B: 0 })), { trap: "The last gate is NAND, but the NOTs before it change the job. Do not name the circuit by its last gate." }),
        q("2160b52b-c6f9-463d-9c1b-06deedba3391", after(gates(["NOT", ["NOT", ["NOR", "A", "B"]]]))),
        q("9410feb4-f9d1-403a-a926-d305820f529f", after(gates(["NOT", ["NOR", ["NOT", "A"], ["NOT", "B"]]], { A: 1, B: 1 })), { faster: "Put A = B = 1: output 0. Then 0, 0 gives 1, and 0, 1 gives 1. NAND." }),
        challenge("a579d8e8-25ef-4a7d-9414-31443b03d8d2", after(gates(["AND", ["NOR", "A", "B"], ["NAND", "A", "B"]], { A: 0, B: 0 }))),
      ],
      close: [
        wrong("Reading one row", "Output is 1 for 0, 0, so the gate is NOR.", "NAND also gives 1 there. Check a second row, 0, 1.", gates(["NAND", "A", "B"], { A: 0, B: 1 })),
        recap("NAND is 0 only for 1, 1.", "NOR is 1 only for 0, 0.", "XOR is 1 when the inputs differ.", "Check two rows before you name a gate."),
        ...homework("fb8b0fb2-d45d-4284-9898-88ff5b872509", "a8022e94-c549-4e6b-9239-1ca6fadaa7b5", "a9144e1d-9d71-4d7a-adc6-04d789f9cc3a", "0cd56641-7a03-4a35-8937-15e0e37512f8", "bd702b8f-6f63-44cb-bf3a-8b0059d2d9de", "a1a8f915-e9f9-4edd-bc0a-5ece1d020db2"),
      ],
    },
    {
      title: "Logic circuits",
      goal: "Trace any circuit gate by gate, write its expression, and work backwards from the output.",
      recall: [
        ask("NAND rows", "NAND of 1 and 1? NAND of 1 and 0?", "0, then 1.", undefined, after(gates(["NAND", "A", "B"], { A: 1, B: 1 }))),
        ask("A bar over a sum", r`What is $\overline{A + B}$ with $A = 0$, $B = 0$?`, "1. This is NOR.", undefined, after(gates(["NOR", "A", "B"], { A: 0, B: 0 }))),
      ],
      basic: [
        ask("One gate at a time", "A and B go into AND. That output and C go into OR. A = 1, B = 0, C = 1. Output?", "AND gives 0. Then 0 OR 1 = 1.", undefined, after(gates(["OR", ["AND", "A", "B"], "C"], { A: 1, B: 0, C: 1 }))),
        idea("Tracing a circuit", undefined, ["Write the input values on the left.", "Write each gate's output on its wire.", "Look for the small circle on every gate.", "The last gate gives Y."], gates(["OR", ["AND", "A", "B"], ["NOT", "C"]], { A: 1, B: 1, C: 1 })),
        q("912707c2-e0a6-48e8-b392-0acc195d9be8", after(gates(["OR", ["AND", "A", "B"], ["NOT", "C"]]))),
        q("92d85f66-8eca-4b3c-b0b8-2b73db5a569a", after(gates(["NAND", ["NAND", "A", "B"], "C"], { A: 1, B: 1, C: 1 })), { trap: "“All zero gives zero” is a guess. NAND turns zeros into ones." }),
        q("c8384dce-8e8d-40c7-a980-7b3749d589cc", after(gates(["OR", ["NOT", "A"], ["NAND", "B", "C"]], { A: 0, B: 0, C: 0 }))),
      ],
      build: [
        idea("Writing the expression", r`A + \overline{A}B = A + B`, ["Write each gate's output as you pass it.", "NAND and NOR put a bar over the whole pair.", "One bar over two letters is not two bars: $\\overline{A + B} \\ne \\overline{A} + \\overline{B}$.", "Handy: $A + \\overline{A}B$ is just $A + B$."], gates(["OR", ["NAND", "A", "B"], ["NOT", "C"]])),
        q("e5840884-8cc8-4724-87b1-782649452806", after(gates(["OR", ["NAND", "A", "B"], ["NOR", "B", "C"]])), { trap: "Option A puts NAND for both gates. But the lower gate has the curved back of OR, so it is NOR." }),
        q("bbf8e6b9-6de2-41a3-b495-8000651c6a56", after(gates(["AND", "A", ["NOR", "B", "C"]], { A: 1, B: 0, C: 0 })), { faster: "The last gate is AND, so A must be 1. NOR is 1 only when B and C are both 0." }),
        q("01135554-fde8-4e42-a93f-dee817b1e15d", after(gates(["AND", ["NOR", "A", "B"], "C"], { A: 0, B: 0, C: 1 })), { faster: "The question says NOT: find the one row that gives 1. It is 0, 0, 1." }),
      ],
      exam: [
        idea("Work backwards", undefined, ["Start at the last gate: what must go into it?", "To find a missing gate, fill its rows from the table.", "Between four tables, work out only the rows that differ."], gates(["AND", ["OR", "A", "B"], "C"], { A: 1, B: 0, C: 1 })),
        q("7678e0af-f7ab-496f-b599-39724966f235", after(gates(["OR", "A", ["NOR", "A", "B"]], { A: 0, B: 1 })), { faster: "Last gate OR: at A = 0, Y is G: 1 for B = 0, 0 for B = 1. NOR and NAND give 1 for B = 0. NAND gives 1 for B = 1 also, so it is NOR." }),
        q("357f2c07-d592-43fd-8a92-89487a6a4781", after(gates(["NAND", ["NAND", "A", ["NAND", "A", "B"]], ["NAND", "B", ["NAND", "A", "B"]]], { A: 1, B: 0 })), { faster: "Four NANDs in this shape make XOR: 0 when the inputs match, 1 when they differ." }),
        challenge("95c61922-fa15-423e-8b0b-cf3dc521736b"),
      ],
      close: [
        wrong("Trusting the look", "It looks like a circuit I know, so it is the same gate.", "One circle changes the answer. Carry 0s and 1s through every gate.", gates(["NAND", ["NOT", "A"], "B"], { A: 0, B: 1 })),
        recap("Trace gate by gate.", "Look for the circles.", "Work back from the last gate.", "Test only the rows where the options differ."),
        ...homework("f4661ddf-088e-433b-b71c-6d221c8c9ab4", "63310988-5a82-4bec-a9ef-f2638a1ddf61", "7607867d-acd1-4f3c-bb2b-37e02d0567ae", "f42e055f-262d-4595-8c76-09469cab49a3", "70e595dd-0a2b-442d-be5f-14752a2815b4", "d95d5fd1-1c3b-4488-bc48-46518db159ac"),
      ],
    },
  ],
);
