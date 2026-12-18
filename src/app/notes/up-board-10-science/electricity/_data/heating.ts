import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EL_HEATING_NOTE: SubtopicNote = {
  subtopicName: "Heating Effect of Electric Current",
  title: "Heating Effect of Electric Current: Joule's Law",
  oneLineDefinition:
    "A current flowing through a resistor turns electrical energy into heat, H = I²Rt, so the heat grows with the square of the current, the resistance and the time.",
  whyItMatters:
    "12 questions, nearly all written numericals: the heat in a heater, the current or voltage from the heat produced per second, and what happens when the current is doubled or halved. One asks why bulb filaments are made of tungsten.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsel-joule",
      name: "Joule's law of heating",
      intuition:
        "Charges pushing through a resistor keep bumping into its atoms, and every bump shakes the atoms a little harder. That shaking is heat. Double the current and there are twice as many charges each bumping twice as hard, so four times the heat.",
      definition:
        "- **Heating effect of current:** when current flows through a resistor, part of the electrical energy is turned into **heat**.\n" +
        "- **Derivation:** charge \\(Q = It\\) moves through potential difference V, so the work done is \\(W = VQ = VIt\\). This appears as heat. With \\(V = IR\\): \\(H = I^2Rt\\).\n" +
        "- **Joule's law:** the heat produced is proportional to (1) the **square of the current**, (2) the **resistance**, (3) the **time** for which current flows.\n" +
        "- Double the current: heat becomes **four times**. Halve it: **one-fourth**.\n" +
        "- Time must be in **seconds** for H in joules.",
      formula: {
        label: "Joule's law of heating",
        latex: "H = VIt = I^2Rt = \\frac{V^2 t}{R}",
      },
      authoredExample: {
        prompt: "A current of 4 A flows through a 25 Ω heater for 5 minutes. Find the heat produced.",
        steps: [
          "\\(t = 5 \\times 60 = 300\\) s.",
          "\\(H = I^2Rt = 4^2 \\times 25 \\times 300\\).",
          "\\(H = 16 \\times 7500 = 120000\\) J \\(= 1.2 \\times 10^5\\) J.",
        ],
        answer: "\\(1.2 \\times 10^5\\) J",
      },
      selfCheckExample: {
        prompt: "The current through a heater is made three times. By what factor does the heat produced change?",
        steps: [
          "\\(H \\propto I^2\\) for the same heater and time.",
          "\\((3I)^2 = 9I^2\\).",
        ],
        answer: "It becomes nine times",
      },
      practiceSet: [
        { prompt: "Write the heat produced per second in a resistance R carrying current I.", answer: "I²R" },
        { prompt: "The current through a fixed resistor is halved. What happens to the heat?", answer: "It becomes one-fourth" },
        { prompt: "How many electrons pass when 2 A flows for 8 s? (e = \\(1.6 \\times 10^{-19}\\) C)", answer: "\\(10^{20}\\)" },
      ],
      pyqExampleId: "546bbd07-e7a9-4c8c-9a65-02ac26d4e559",
      traps: [
        {
          title: "Doubling the current doubles the heat",
          body: "Heat goes as the square of the current. Double I and H becomes four times.",
        },
        {
          title: "Minutes in the formula",
          body: "Convert time to seconds before using H = I²Rt. Thirty minutes is 1800 s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsel-heat-power",
      name: "Heat per second, and which resistor gets hotter",
      intuition:
        "Heat produced each second is just power. So 'heat per second' questions are power questions in disguise: pick whichever form of the power formula has the two quantities you know.",
      definition:
        "- **Heat produced per second = power:** \\(P = \\frac{H}{t}\\). 200 J per second means 200 W.\n" +
        "- Choose the form that fits the data: \\(P = I^2R\\) (current known), \\(P = \\frac{V^2}{R}\\) (voltage known).\n" +
        "- **In series** (same current): heat \\(\\propto R\\), so the **larger** resistance gets hotter.\n" +
        "- **In parallel** (same voltage): heat \\(\\propto \\frac{1}{R}\\), so the **smaller** resistance gets hotter.\n" +
        "- Two equal wires on the same supply: in series 2R, in parallel R/2, so heat in series : heat in parallel = 1 : 4.",
      formula: {
        label: "Heat per second",
        latex: "P = \\frac{H}{t} = I^2R = \\frac{V^2}{R}",
      },
      authoredExample: {
        prompt: "A 10 Ω resistor produces 90 J of heat each second. Find the current through it and the potential difference across it.",
        steps: [
          "Heat per second is power: \\(P = 90\\) W.",
          "\\(I^2 = \\frac{P}{R} = \\frac{90}{10} = 9\\), so \\(I = 3\\) A.",
          "\\(V = IR = 3 \\times 10 = 30\\) V.",
        ],
        answer: "3 A; 30 V",
      },
      practiceSet: [
        { prompt: "4 Ω and 8 Ω are joined in series to a battery. Which gets hotter?", answer: "The 8 Ω (same current, larger R)" },
        { prompt: "4 Ω and 8 Ω are joined in parallel to a battery. Which gets hotter?", answer: "The 4 Ω (same voltage, smaller R)" },
        { prompt: "A resistor gives off 50 J each second. What is its power?", answer: "50 W" },
      ],
      pyqExampleId: "efeac202-bde8-454a-907e-3a12d02de198",
      traps: [
        {
          title: "Bigger resistance always hotter",
          body: "Only in series. In parallel the voltage is the same, so the smaller resistance draws more current and gets hotter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsel-heating-uses",
      name: "Uses of the heating effect",
      intuition:
        "Wherever a gadget gets hot on purpose, the heating effect is at work. The trick in each case is choosing a material that can take the heat, or one that is meant to give way.",
      definition:
        "- **Heaters, irons, toasters, kettles:** a nichrome element heats up.\n" +
        "- **Electric bulb:** the filament gets so hot it glows. It is made of **tungsten** because (1) its **melting point is very high** (3380 °C); (2) its **resistivity is high**; (3) it can be drawn into thin coils. The bulb is filled with **nitrogen or argon**, which stops the filament oxidising and lengthens its life.\n" +
        "- **Fuse:** a wire of **low melting point** joined in series. Too large a current heats it till it melts and breaks the circuit, protecting the appliances.",
      table: {
        columns: ["Device", "Part that heats", "Material chosen for"],
        rows: [
          { cells: ["Electric heater, iron", "Element", "High resistivity, no oxidation (nichrome)"] },
          { cells: ["Electric bulb", "Filament", "Very high melting point (tungsten)"] },
          { cells: ["Electric fuse", "Fuse wire", "Low melting point"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is a bulb filled with argon or nitrogen?", answer: "So the hot filament does not oxidise, which lengthens its life" },
        { prompt: "How is a fuse joined in a circuit?", answer: "In series" },
        { prompt: "What property must a fuse wire have?", answer: "A low melting point" },
      ],
      pyqExampleId: "39da484b-17cb-42e5-a659-9e69093e5c9e",
      traps: [
        {
          title: "Low resistance for a filament",
          body: "A filament needs high resistivity, to heat up, and a very high melting point, to glow without melting. Tungsten has both.",
        },
      ],
    },
  ],
};
