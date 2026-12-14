import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EL_HEATING_NOTE: SubtopicNote = {
  subtopicName: "Heating Effect of Electric Current",
  title: "Heating Effect of Electric Current",
  oneLineDefinition:
    "A current through a resistor turns electrical energy into heat, H = I²Rt (Joule's law of heating); the same effect runs heaters, irons, bulbs and the fuse that protects a circuit.",
  whyItMatters:
    "31 questions, twenty-three of them from the board papers. Joule's law was asked every year from 2022 to 2026: state it, find the heat or the potential difference from H = I²Rt, and say what doubling the current or halving the resistance does. The fuse, the choice of its rating, and why heating elements are alloys make up the rest.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsel-joule-heating",
      name: "Joule's law of heating",
      intuition:
        "Electrons pushed through a resistor keep bumping into its atoms and hand over energy each time, which shows up as heat. More current means more bumps, and the heat grows with the square of the current.",
      definition:
        "- In a purely resistive circuit the energy taken from the source is **entirely turned into heat**.\n" +
        "- **Joule's law of heating:** the heat produced in a resistor is (1) **directly proportional to the square of the current**, (2) **directly proportional to the resistance**, and (3) **directly proportional to the time**: \\(H = I^2Rt\\).\n" +
        "- Using Ohm's law: \\(H = VIt = \\dfrac{V^2}{R}t\\).\n" +
        "- **Double the current** (same R and t): heat becomes **four times**, an increase of **300%**.\n" +
        "- At a **fixed voltage**, halving R **doubles** the heat, because \\(H = \\dfrac{V^2}{R}t\\).\n" +
        "- Two equal resistors across the same voltage give **four times as much heat in parallel** as in series (series 2R, parallel R/2): series : parallel = 1 : 4.",
      formula: {
        label: "Joule's law of heating",
        latex: "H = I^2 R t = VIt = \\dfrac{V^2}{R}\\,t",
      },
      authoredExample: {
        prompt: "An electric heater of resistance 50 Ω draws 4 A from the mains for 1 hour. At what rate is heat produced, and how much heat is produced in all?",
        steps: [
          "Rate of heating \\(= I^2R = 4^2 \\times 50 = 800\\) W (J/s).",
          "\\(t = 3600\\) s.",
          "\\(H = 800 \\times 3600 = 2.88 \\times 10^6\\) J.",
        ],
        answer: "800 W; 2.88 × 10⁶ J",
      },
      selfCheckExample: {
        prompt: "100 J of heat is produced each second in a 9 Ω resistor. Find the potential difference across it.",
        steps: [
          "\\(\\dfrac{H}{t} = \\dfrac{V^2}{R}\\), so \\(V^2 = 100 \\times 9 = 900\\).",
          "\\(V = 30\\) V.",
        ],
        answer: "30 V",
      },
      practiceSet: [
        { prompt: "An iron of 20 Ω draws 5 A. Find the heat produced in 30 s.", answer: "15000 J" },
        { prompt: "Compute the heat when 96000 C is transferred in one hour through 50 V.", answer: "4.8 × 10⁶ J" },
        { prompt: "The current in a resistor is doubled. By what percentage does the heat increase?", answer: "300%" },
        { prompt: "A 2 A current flows through 40 Ω for 5 minutes. Find the energy supplied.", answer: "48000 J" },
      ],
      pyqExampleId: "dbf7ead7-f8bd-4db2-92e4-27e49cbcb7eb",
      traps: [
        {
          title: "Doubling I doubles the heat",
          body: "Heat goes as I², so it becomes four times: a 300% increase, not 100% or 200% (board 2023).",
        },
        {
          title: "Halving R at a fixed voltage halves the heat",
          body: "With the same source, H = V²t/R, so halving R doubles the heat (board 2023).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsel-heating-uses",
      name: "Fuses, heating elements and bulbs",
      intuition:
        "The heating effect is a nuisance in a computer and a blessing in a toaster. A fuse turns it into a guard: a thin wire that melts before a dangerous current can reach your appliance.",
      definition:
        "- **Uses:** electric iron, toaster, oven, kettle, heater (a high-resistance element gets hot); the **electric bulb**; the **fuse**.\n" +
        "- **Fuse:** a safety device connected **in series** with the appliance. Its wire has a **low melting point** (an alloy such as aluminium, copper, iron or lead). An unduly high current heats it, it **melts and breaks the circuit**, protecting the appliance.\n" +
        "- **Choosing a fuse:** find the normal current, \\(I = \\dfrac{P}{V}\\), and use a fuse rated **just above** it. A 1 kW kettle at 220 V draws about 4.5 A, so a 5 A fuse.\n" +
        "- **Heating elements** are made of an **alloy** such as nichrome: **high resistivity** and it **does not oxidise** readily at high temperature.\n" +
        "- **Bulb filament:** **tungsten**, with a very **high melting point** (3380°C); the bulb is filled with inert nitrogen and argon to make the filament last longer.\n" +
        "- The **cord** of a heater does not glow while the element does: the cord is copper of **low resistance**, so it produces little heat.",
      table: {
        columns: ["Device", "Material", "Why"],
        rows: [
          {
            cells: ["Fuse wire", "Low-melting alloy", "Melts and breaks the circuit on overload"],
            noteAmber: "Board 2023: a 1 kW kettle at 220 V draws about 4.5 A, so the fuse must be at least 5 A.",
            pyqExampleId: "bb0491ba-482b-4ac2-babc-8201c6416fca",
          },
          { cells: ["Heating element", "Nichrome (alloy)", "High resistivity, does not oxidise when hot"] },
          { cells: ["Bulb filament", "Tungsten", "Very high melting point"] },
          { cells: ["Connecting cord", "Copper", "Low resistance, stays cool"] },
        ],
      },
      practiceSet: [
        { prompt: "How is a fuse connected in a circuit, and why?", answer: "In series with the appliance, so that it breaks the circuit when the current is too high" },
        { prompt: "Can a 4 A fuse be used with a 2 kW, 200 V heater?", answer: "No; the heater draws 10 A, which would melt the fuse" },
        { prompt: "Why is tungsten used for bulb filaments?", answer: "Its melting point is very high (3380°C)" },
        { prompt: "Why does the cord of a heater not glow while the element does?", answer: "The cord has very low resistance, so little heat is produced in it" },
      ],
      pyqExampleId: "16e077a4-77e0-4579-a444-1845bbe1b367",
      traps: [
        {
          title: "Fuse in parallel",
          body: "A fuse is in series; in parallel it would not stop the current to the appliance.",
        },
        {
          title: "Nichrome's resistance falls as it heats",
          body: "Nichrome is used because its resistivity is high and it does not oxidise; the 2025 assertion-reason reason that says its resistance decreases with temperature is false.",
        },
        {
          title: "Rating a fuse below the working current",
          body: "Add up the appliances' currents: a 1500 W iron and a 500 W light on 200 V draw 10 A, so a 10 A fuse (board 2023).",
        },
      ],
    },
  ],
};
