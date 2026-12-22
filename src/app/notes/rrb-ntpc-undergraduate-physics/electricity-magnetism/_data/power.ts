import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_FEM_POWER_NOTE: SubtopicNote = {
  subtopicName: "Current, Resistance and Electric Power",
  title: "Current, Resistance and Electric Power",
  oneLineDefinition:
    "Ohm's law and the units that come out of it, what resistivity says about a material, how power and the kilowatt hour measure electric energy, and how much heat a current makes.",
  whyItMatters:
    "Eight questions in the bank, all EASY. One asks a unit from Ohm's law, one asks about conductors, three ask about electric energy and the kilowatt hour, and three ask about Joule's heating, so the last two ideas carry six of the eight.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrufempo-ohm",
      name: "Ohm's law and electrical units",
      intuition:
        "A battery pushes charge round a circuit. The push is the voltage, the flow is the current, and whatever slows the flow is the resistance. Ohm's law ties the three together, and most electrical units are just these three multiplied or divided.",
      definition:
        "- **Current (I)** is the charge passing a point each second, \\(I = \\frac{Q}{t}\\). Unit: **ampere (A)**, one coulomb per second.\n" +
        "- **Charge (Q)** is measured in **coulombs (C)**. One coulomb is one **ampere second**.\n" +
        "- **Potential difference (V)** is the work done to move each coulomb of charge. Unit: **volt (V)**, one joule per coulomb. It is measured with a **voltmeter** joined in **parallel**; current is measured with an **ammeter** joined in **series**.\n" +
        "- **Ohm's law**: at a fixed temperature, the current in a metal wire is proportional to the voltage across it, so \\(V = IR\\).\n" +
        "- **Resistance (R)** is \\(\\frac{V}{I}\\). Unit: **ohm (Ω)**, one volt per ampere.\n" +
        "- Resistors in **series** add up. In **parallel** their reciprocals add, so the total is smaller than the smallest one.",
      formula: {
        label: "Ohm's law and combining resistors",
        latex:
          "V = IR \\qquad I = \\frac{Q}{t} \\qquad R_{\\text{series}} = R_1 + R_2 + \\dots \\qquad \\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volts" },
          { symbol: "\\(I\\)", meaning: "current, in amperes" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohms" },
          { symbol: "\\(Q\\)", meaning: "charge, in coulombs" },
          { symbol: "\\(t\\)", meaning: "time, in seconds" },
        ],
      },
      authoredExample: {
        prompt: "A bulb draws a current of 0.5 A from a 220 V supply. What is its resistance?",
        steps: [
          "Ohm's law rearranged: \\(R = \\frac{V}{I}\\).",
          "\\(R = \\frac{220}{0.5} = 440\\).",
        ],
        answer: "440 Ω",
      },
      pyqExampleId: "5c063ddd-4891-4e44-aab8-eebbdef644b4",
      selfCheckExample: {
        prompt: "A 12 V battery is joined across a 4 Ω resistor. How much current flows?",
        steps: ["\\(I = \\frac{V}{R}\\).", "\\(I = \\frac{12}{4} = 3\\)."],
        answer: "3 A",
      },
      practiceSet: [
        { prompt: "A current of 2 A flows through a 10 Ω resistor. What is the voltage across it?", answer: "20 V" },
        { prompt: "A 6 Ω and a 3 Ω resistor are joined in series. What is the total resistance?", answer: "9 Ω" },
        { prompt: "A 6 Ω and a 3 Ω resistor are joined in parallel. What is the total resistance?", answer: "2 Ω" },
        { prompt: "Which electrical quantity is measured in joules per coulomb?", answer: "Potential difference (the volt)" },
        { prompt: "How is an ammeter joined in a circuit: in series or in parallel?", answer: "In series" },
      ],
      tricks: [
        {
          title: "Build a unit from its formula",
          body:
            "When a stem names a unit as a ratio or a product, write the formula and read the unit off it. \\(R = \\frac{V}{I}\\) gives the ohm, \\(P = VI\\) gives the watt, \\(Q = It\\) gives the coulomb. This settles a unit question in a few seconds without memorising a list.",
        },
      ],
      traps: [
        {
          title: "Volt divided by ampere is the ohm, volt times ampere is the watt",
          body:
            "Dividing voltage by current gives **resistance** (ohm). Multiplying them gives **power** (watt). Mixing up the two is the most common slip on unit questions.",
        },
        {
          title: "The coulomb is charge, not current",
          body:
            "Current is measured in **amperes**. A coulomb is an amount of **charge**, one ampere flowing for one second.",
        },
        {
          title: "Parallel resistance is less than the smallest resistor",
          body:
            "Joining resistors in parallel opens more paths for the current, so the total **falls below the smallest** one. A 6 Ω and a 3 Ω in parallel give 2 Ω, not 9 Ω.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrufempo-resistivity",
      name: "Resistivity, conductors and insulators",
      intuition:
        "Two wires of the same size can have very different resistance if they are made of different materials. Resistivity is the number that belongs to the material itself, so it tells you at once whether something is a conductor or an insulator.",
      definition:
        "- The resistance of a wire **grows with its length** and **falls as it gets thicker**: \\(R = \\rho \\frac{L}{A}\\).\n" +
        "- **Resistivity (ρ)** depends only on the **material** and its **temperature**, not on the length or thickness. Unit: **ohm metre (Ω m)**.\n" +
        "- **Conductors** (silver, copper, aluminium) have **very low** resistivity, about 10⁻⁸ Ω m. Silver is the lowest of all metals; copper is used for house wiring because it is nearly as good and far cheaper.\n" +
        "- **Alloys** such as nichrome have a resistivity many times that of copper and do not burn easily when hot, so they make the coils of heaters and irons. **Tungsten** makes bulb filaments because it melts only at a very high temperature.\n" +
        "- **Insulators** (glass, rubber, dry wood) have **very high** resistivity, 10¹⁰ Ω m and more.\n" +
        "- **Semiconductors** (silicon, germanium) lie **in between**.\n" +
        "- **Superconductors** have **zero** resistivity, but only when cooled below a certain very low temperature. An ordinary conductor never reaches zero.\n" +
        "- In a **metal**, resistivity **rises** as it gets hotter. In a semiconductor it falls.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho \\frac{L}{A}",
        symbols: [
          { symbol: "\\(\\rho\\)", meaning: "resistivity of the material, in ohm metres" },
          { symbol: "\\(L\\)", meaning: "length of the wire, in metres" },
          { symbol: "\\(A\\)", meaning: "area of cross-section, in square metres" },
        ],
      },
      authoredExample: {
        prompt:
          "A copper wire is 10 m long and has a cross-section of 1 mm². Copper's resistivity is \\(1.7 \\times 10^{-8}\\) Ω m. What is the wire's resistance?",
        steps: [
          "Convert the area: \\(1\\ \\text{mm}^2 = 10^{-6}\\ \\text{m}^2\\).",
          "\\(R = \\rho \\frac{L}{A} = \\frac{1.7 \\times 10^{-8} \\times 10}{10^{-6}}\\).",
          "\\(R = 1.7 \\times 10^{-1} = 0.17\\).",
        ],
        answer: "0.17 Ω",
      },
      pyqExampleId: "f8c0d6f3-efe1-45c8-90ba-7f5ea38d2ffd",
      selfCheckExample: {
        prompt:
          "A wire is stretched to twice its length while its cross-section stays the same. What happens to its resistance and to its resistivity?",
        steps: [
          "\\(R = \\rho \\frac{L}{A}\\): with A fixed, R is proportional to L, so doubling L doubles R.",
          "Resistivity belongs to the material, which has not changed.",
        ],
        answer: "The resistance doubles; the resistivity stays the same.",
      },
      practiceSet: [
        { prompt: "Which metal has the lowest resistivity?", answer: "Silver" },
        { prompt: "What is the SI unit of resistivity?", answer: "Ohm metre" },
        {
          prompt: "A wire's cross-section is doubled while its length stays the same. What happens to its resistance?",
          answer: "It is halved",
        },
        {
          prompt: "What is a material called whose resistivity drops to zero below a certain very low temperature?",
          answer: "A superconductor",
        },
        { prompt: "Which alloy is used for the heating coil of an electric iron?", answer: "Nichrome" },
      ],
      tricks: [
        {
          title: "Sort the options by class",
          body:
            "Put each option in a class: conductor (low resistivity), insulator (high), semiconductor (in between), superconductor (zero, only when very cold). A stem about ordinary conductors rules out both zero and high at once.",
        },
      ],
      traps: [
        {
          title: "Conductors have low resistivity, not zero",
          body:
            "Copper and silver still resist the current a little. **Zero** resistivity belongs only to **superconductors** below their critical temperature.",
        },
        {
          title: "A longer wire does not change the resistivity",
          body:
            "Stretching or cutting a wire changes its **resistance**. Its **resistivity** stays the same, because the material is the same.",
        },
        {
          title: "A hot metal resists more, not less",
          body:
            "As a metal wire heats up its resistivity **rises**. It is semiconductors whose resistivity falls with temperature.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrufempo-energy",
      name: "Electric power, energy and the kilowatt hour",
      intuition:
        "Power is how fast a device uses energy; energy is the total it has used. A heater and a bulb left on for the same time use very different amounts because their power differs, and the bill counts the total energy in kilowatt hours.",
      definition:
        "- **Power (P)** is energy used each second. Unit: **watt (W)**, one joule per second. For a device, \\(P = VI\\), which with Ohm's law also gives \\(P = I^2R\\) and \\(P = \\frac{V^2}{R}\\).\n" +
        "- **Energy (E)** is power multiplied by time: \\(E = P \\times t\\). Unit: **joule (J)**, which is the same as one **watt second**.\n" +
        "- The **kilowatt hour (kWh)** is the **commercial unit** of electric energy: one kilowatt used for one hour. One **unit** on an electricity bill is one kWh.\n" +
        "- \\(1\\ \\text{kWh} = 1000\\ \\text{W} \\times 3600\\ \\text{s} = 3.6 \\times 10^6\\) J.",
      formula: {
        label: "Power and energy",
        latex:
          "P = VI = I^2R = \\frac{V^2}{R} \\qquad E = P \\times t \\qquad 1\\ \\text{kWh} = 3.6 \\times 10^{6}\\ \\text{J}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power, in watts" },
          { symbol: "\\(E\\)", meaning: "energy, in joules or kilowatt hours" },
          { symbol: "\\(t\\)", meaning: "time (seconds for joules, hours for kWh)" },
        ],
      },
      authoredExample: {
        prompt:
          "A 1500 W room heater runs for 2 hours a day for 30 days. How many units of electricity does it use, and what is the cost at ₹6 a unit?",
        steps: [
          "Power in kilowatts: \\(1500\\ \\text{W} = 1.5\\ \\text{kW}\\).",
          "Hours of use: \\(2 \\times 30 = 60\\) h.",
          "Energy: \\(1.5 \\times 60 = 90\\) kWh, that is 90 units.",
          "Cost: \\(90 \\times 6 = 540\\).",
        ],
        answer: "90 units, costing ₹540",
      },
      pyqExampleId: "5ecace3e-5c67-4dcc-aa3f-b40edbdc6d7c",
      selfCheckExample: {
        prompt: "A 100 W lamp works on a 250 V supply. What current does it draw?",
        steps: ["\\(P = VI\\), so \\(I = \\frac{P}{V}\\).", "\\(I = \\frac{100}{250} = 0.4\\)."],
        answer: "0.4 A",
      },
      practiceSet: [
        { prompt: "A 2 kW geyser runs for 30 minutes. How many units of electricity does it use?", answer: "1 unit (1 kWh)" },
        { prompt: "A 50 Ω resistor carries a current of 2 A. What power does it use?", answer: "200 W" },
        { prompt: "A 110 Ω heater is joined to a 220 V supply. What is its power?", answer: "440 W" },
        { prompt: "Which physical quantity is measured in watts?", answer: "Power" },
        { prompt: "How many joules make one watt second?", answer: "One joule" },
      ],
      tricks: [
        {
          title: "Work in kilowatts and hours for a bill",
          body:
            "For a units or cost question, turn watts into kilowatts and minutes into hours first; the answer is then in kWh with no powers of ten. Switch to joules only when the options are in joules or watt seconds, multiplying kWh by \\(3.6 \\times 10^6\\).",
        },
      ],
      traps: [
        {
          title: "The kWh is energy, the kW is power",
          body:
            "A **kilowatt** measures how fast energy is used. A **kilowatt hour** is power times time, so it measures **energy**.",
        },
        {
          title: "Voltage times current is power, not energy",
          body:
            "\\(VI\\) gives **watts**. To get energy you must also multiply by the **time**: \\(E = VIt\\).",
        },
        {
          title: "Do not drop the kilo in a kWh",
          body:
            "One kWh is 1000 W for 3600 s, which is \\(3.6 \\times 10^6\\) J. Using 1 W instead of 1000 W gives 3600 J, a thousand times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrufempo-heating",
      name: "Joule's law of heating",
      intuition:
        "Current pushing through a resistance warms it, which is why a heater coil glows and a wire gets warm. The heat grows with the resistance and the time, but with the square of the current, so a little more current makes a lot more heat.",
      definition:
        "- **Joule's law of heating**: the heat produced in a resistor is \\(H = I^2Rt\\). Heat is energy, so it is measured in **joules**.\n" +
        "- With the current fixed, heat is proportional to the **resistance** and to the **time**. It is proportional to the **square of the current**: twice the current gives four times the heat.\n" +
        "- On a fixed supply voltage, use \\(H = \\frac{V^2t}{R}\\) instead: a **smaller** resistance then draws more current and gives **more** heat.\n" +
        "- Uses: electric heaters, irons, toasters, the glowing filament of a bulb, and the **fuse**.\n" +
        "- A **fuse** is a wire of **low melting point** joined in **series** with the appliance. Too much current heats it until it melts, which breaks the circuit and protects the appliance.",
      formula: {
        label: "Heat produced by a current",
        latex: "H = I^2Rt = VIt = \\frac{V^2 t}{R}",
        symbols: [
          { symbol: "\\(H\\)", meaning: "heat produced, in joules" },
          { symbol: "\\(I\\)", meaning: "current, in amperes" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohms" },
          { symbol: "\\(t\\)", meaning: "time, in seconds" },
        ],
      },
      authoredExample: {
        prompt: "A 20 Ω coil carries a current of 3 A for one minute. How much heat does it produce?",
        steps: [
          "Time in seconds: \\(t = 60\\) s.",
          "\\(H = I^2Rt = 3^2 \\times 20 \\times 60\\).",
          "\\(H = 9 \\times 1200 = 10800\\).",
        ],
        answer: "10800 J",
      },
      pyqExampleId: "b2c1f14b-0970-4e1e-9cf5-bd6ab3ca90cb",
      selfCheckExample: {
        prompt:
          "A wire carrying 4 A gives out 800 J of heat in a certain time. The current is cut to 2 A in the same wire for the same time. How much heat is produced now?",
        steps: [
          "Heat goes with the square of the current: the current is halved, so the heat is multiplied by \\(\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}\\).",
          "\\(\\frac{800}{4} = 200\\).",
        ],
        answer: "200 J",
      },
      practiceSet: [
        { prompt: "A 10 Ω resistor carries 2 A for 5 seconds. How much heat is produced?", answer: "200 J" },
        {
          prompt: "The current through a resistor stays the same but it runs three times as long. How does the heat change?",
          answer: "It becomes three times as much",
        },
        {
          prompt: "Two heaters of 40 Ω and 80 Ω are each joined alone to the same 220 V supply. Which gives more heat each second?",
          answer: "The 40 Ω heater",
        },
        { prompt: "Is a fuse joined in series or in parallel with the appliance it protects?", answer: "In series" },
        { prompt: "Why does a fuse wire have a low melting point?", answer: "So that it melts and breaks the circuit when the current is too large" },
      ],
      tricks: [
        {
          title: "Scale, do not recompute",
          body:
            "For a change question, multiply by the ratio raised to its power in \\(H = I^2Rt\\): current changes enter squared, resistance and time enter once. A current made three times larger gives nine times the heat. This holds only while R and t stay the same; on a fixed voltage, switch to \\(H = \\frac{V^2t}{R}\\).",
        },
      ],
      traps: [
        {
          title: "Heat goes with the square of the current",
          body:
            "Doubling the current gives **four** times the heat, not twice. Only resistance and time enter Joule's law as a single power.",
        },
        {
          title: "On a fixed voltage, less resistance means more heat",
          body:
            "\\(I^2Rt\\) seems to say a bigger resistance always heats more, but that is true only at the **same current**. On the same supply voltage, \\(\\frac{V^2t}{R}\\) shows the **smaller** resistance gives more heat.",
        },
        {
          title: "Heat is in joules, its rate is in watts",
          body:
            "The heat itself is energy, measured in **joules**. The **watt** measures how fast the heat is made, which is power.",
        },
      ],
    },
  ],
};
