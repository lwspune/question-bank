import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EL_HEATING_NOTE: SubtopicNote = {
  subtopicName: "Heating Effect of Electric Current",
  title: "Joule's Law of Heating, the Bulb and the Fuse",
  oneLineDefinition:
    "A current flowing through a resistor produces heat H = I²Rt (Joule's law of heating); the same effect lights a bulb filament and melts a fuse wire when the current is too large.",
  whyItMatters:
    "2 questions. In 2023 the paper asked Joule's law of heating, how a fuse is connected in a circuit, and the metal of a bulb filament with the gas filled in the bulb. A 2024 numerical gave the heat produced each second in a resistor and asked the potential difference across it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsel-joule-law",
      name: "Joule's law of heating",
      intuition:
        "Rub your palms fast and they warm up. Charges pushed through a resistor also lose energy as heat. A bigger current, a bigger resistance or a longer time all mean more heat.",
      definition:
        "- **Joule's law of heating:** the heat produced in a resistor is directly proportional to the **square of the current** (for a given resistance), to the **resistance** (for a given current) and to the **time** for which the current flows.\n" +
        "- Write all three parts in a law answer, then the formula.\n" +
        "- So \\(H = I^2 R t\\). Using \\(V = IR\\), it can also be written \\(H = VIt\\) or \\(H = \\frac{V^2 t}{R}\\).\n" +
        "- Heat is in **joules**. The heat produced **each second** is the power, in watts: \\(P = \\frac{H}{t} = I^2 R = \\frac{V^2}{R}\\).",
      formula: {
        label: "Joule's law of heating",
        latex: "H = I^2 R t",
        symbols: [
          { symbol: "\\(H\\)", meaning: "heat produced, in joule" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
          { symbol: "\\(t\\)", meaning: "time, in second" },
        ],
      },
      authoredExample: {
        prompt: "A current of 3 A flows through a 10 Ω heater coil for 2 minutes. Find the heat produced.",
        steps: [
          "Given: \\(I = 3\\) A, \\(R = 10\\) Ω, \\(t = 2 \\times 60 = 120\\) s.",
          "Formula: \\(H = I^2 R t\\).",
          "Substitution: \\(H = 3^2 \\times 10 \\times 120 = 9 \\times 1200\\).",
          "Answer: \\(H = 10800\\) J.",
        ],
        answer: "10800 joule",
      },
      selfCheckExample: {
        prompt: "A heater coil of resistance 20 Ω is joined to a 100 V supply for 30 s. Find the heat it produces.",
        steps: [
          "Current: \\(I = \\frac{V}{R} = \\frac{100}{20} = 5\\) A.",
          "\\(H = I^2 R t = 25 \\times 20 \\times 30\\).",
          "\\(H = 15000\\) J.",
        ],
        answer: "15000 joule",
      },
      practiceSet: [
        { prompt: "The current through a resistor is doubled, with the same resistance and time. How many times does the heat become?", answer: "Four times", method: "H depends on I squared." },
        { prompt: "Write the heat produced in terms of V, I and t.", answer: "\\(H = VIt\\)" },
        { prompt: "A 3 Ω wire carries 2 A for 10 s. Find the heat produced.", answer: "120 J", method: "4 × 3 × 10" },
      ],
      pyqExampleId: "340117ab-3d36-4f49-988e-1279ad7b2789",
      traps: [
        {
          title: "Heat taken as proportional to current",
          body: "Heat goes with the square of the current. Doubling the current makes four times the heat, not twice.",
        },
        {
          title: "Time left in minutes",
          body: "With H in joules, t must be in seconds. Change minutes to seconds before you substitute.",
        },
        {
          title: "Heat each second not seen as power",
          body: "\"Heat produced each second\" is the power in watts, so P = I²R or P = V²/R can be used straight away with t = 1 s.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsel-heating-uses",
      name: "Uses of heating: the bulb, the fuse and heaters",
      intuition:
        "The same heating that wastes energy in a wire is put to work in a bulb, an iron and a fuse. Each use needs the right material, and the board asks for those names.",
      definition:
        "- In an **electric bulb**, the filament must get very hot and glow without melting. Most of the power still turns into heat; only a small part comes out as light.\n" +
        "- A **fuse** protects a circuit and its appliances from an unduly high current. It is placed **in series** with the device. When the current is too large, the fuse wire heats up, melts and breaks the circuit.\n" +
        "- Domestic fuses are rated 1 A, 2 A, 3 A, 5 A, 10 A and so on. Choose the rating just above the current the appliance draws.\n" +
        "- Heating devices such as the electric iron and the toaster use **alloys** like nichrome.",
      table: {
        columns: ["Use", "Material", "Why"],
        rows: [
          {
            cells: ["Bulb filament", "Tungsten", "A strong metal with a very high melting point (3380 °C), so it glows without melting"],
            noteAmber: "Board 2023 asked the metal of the filament and the gas in the bulb.",
          },
          { cells: ["Gas filled in the bulb", "Nitrogen and argon, chemically inactive gases", "They make the filament last longer"] },
          {
            cells: ["Fuse wire", "A metal or alloy of suitable melting point, such as aluminium, copper, iron or lead", "It melts and breaks the circuit when the current is too high"],
            noteAmber: "Board 2023 asked how a fuse is connected: in series with the device.",
          },
          { cells: ["Heating element of an iron or toaster", "An alloy such as nichrome", "High resistivity, and it does not oxidise (burn) readily when hot"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is a fuse placed in series with an appliance?", answer: "So that the whole current passes through the fuse and the circuit breaks when the fuse wire melts." },
        { prompt: "A 1.5 kW heater works on 220 V. Which fuse should be used, 5 A or 10 A?", answer: "10 A", method: "I = 1500/220 ≈ 6.8 A, more than 5 A" },
        { prompt: "Name the two gases usually filled in an electric bulb.", answer: "Nitrogen and argon" },
      ],
      pyqExampleId: "1b65c268-f119-4dce-896d-48bacda05c06",
      traps: [
        {
          title: "Fuse joined in parallel",
          body: "A fuse in parallel would not carry the device's current and could not protect it. It must be in series.",
        },
        {
          title: "Nichrome named for the filament",
          body: "Nichrome is for heating coils. The bulb filament is tungsten, chosen for its very high melting point.",
        },
        {
          title: "Bulb said to hold air or oxygen",
          body: "Oxygen would burn the hot filament. Bulbs are filled with chemically inactive nitrogen and argon.",
        },
      ],
    },
  ],
};
