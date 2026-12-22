import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EL_HEATING_NOTE: SubtopicNote = {
  subtopicName: "Heating Effect of Electric Current",
  title: "Heating Effect of Current, Bulbs and Fuses",
  oneLineDefinition:
    "A current through a resistor produces heat H = I²Rt; the same effect makes a bulb filament glow and melts a fuse wire when the current is too large.",
  whyItMatters:
    "3 questions, all from 2025. The written answer asked why a bulb is filled with an inert gas. Two MCQs asked the metal of the bulb filament and how many calories make one joule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsel-joule-heat",
      name: "Joule's law of heating",
      intuition:
        "Electrons pushing through a resistor keep bumping into it, and the work done on them turns into heat. More current, more resistance or a longer time all mean more heat, and the current counts twice over because it is squared.",
      definition:
        "- When a current I flows through a resistor R for a time t, the heat produced is \\(H = I^2 R\\,t\\). This is **Joule's law of heating**.\n" +
        "- Heat is **directly proportional** to the square of the current, to the resistance, and to the time.\n" +
        "- Heat is measured in **joules**. Some papers also use the **calorie**: 1 calorie ≈ 4.18 J, so 1 J ≈ 0.239 calorie.\n" +
        "- The calorie is not used in the present NCERT chapter; Bihar asked it in 2025 as a one-mark MCQ.",
      formula: {
        label: "Heat produced",
        latex: "H = I^2 R\\,t",
        symbols: [
          { symbol: "\\(H\\)", meaning: "heat produced, in joule" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
          { symbol: "\\(t\\)", meaning: "time, in second" },
        ],
      },
      authoredExample: {
        prompt: "A current of 2 A flows through a 50 Ω resistor for 30 s. Find the heat produced.",
        steps: [
          "Given: \\(I = 2\\) A, \\(R = 50\\ \\Omega\\), \\(t = 30\\) s.",
          "Formula: \\(H = I^2 R\\,t\\).",
          "Substitution: \\(H = 2^2 \\times 50 \\times 30 = 4 \\times 50 \\times 30\\).",
          "\\(H = 6000\\) J.",
        ],
        answer: "6000 joule",
      },
      selfCheckExample: {
        prompt: "A heater coil of 40 Ω carries 0.5 A for 5 minutes. How much heat does it produce?",
        steps: [
          "\\(t = 5 \\times 60 = 300\\) s.",
          "\\(H = (0.5)^2 \\times 40 \\times 300 = 0.25 \\times 40 \\times 300\\).",
          "\\(H = 3000\\) J.",
        ],
        answer: "3000 joule",
      },
      practiceSet: [
        { prompt: "The current through a resistor is doubled for the same time. How many times does the heat become?", answer: "Four times, because H depends on the square of the current" },
        { prompt: "About how many joules make one calorie?", answer: "About 4.18 J" },
      ],
      pyqExampleId: "836d7a25-0a73-4d2b-8e1e-fda50f0056e4",
      traps: [
        {
          title: "Using I instead of I²",
          body: "Heat depends on the SQUARE of the current. Square the current before you multiply by R and t.",
        },
        {
          title: "Calorie and joule turned around",
          body: "One calorie is about 4.18 joules, so one joule is less than a calorie, about 0.24. A joule is never 4.18 calories.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsel-filament-and-fuse",
      name: "The bulb filament, heating appliances and the fuse",
      intuition:
        "Some appliances want the heat (an iron, a toaster), a bulb wants the heat to make light, and a fuse uses the heat to cut off a dangerous current. Each needs a different material.",
      definition:
        "- A **bulb filament** must get very hot and glow without melting, so it is made of **tungsten**, a strong metal with a very high melting point, **3380 °C**.\n" +
        "- A bulb is filled with chemically inactive **nitrogen and argon** gases. In air the white-hot filament would burn (oxidise) quickly; these gases do not react with it, so the filament lasts longer.\n" +
        "- Electric iron, toaster, oven, kettle and room heater all use the heating effect.\n" +
        "- A **fuse** is a wire of suitable melting point, joined **in series** with the device. A current larger than its rating heats it until it melts and breaks the circuit.",
      table: {
        columns: ["Device", "Material", "Why"],
        rows: [
          { cells: ["Bulb filament", "Tungsten", "Very high melting point, 3380 °C"], pyqExampleId: "daab277f-0c7f-4134-a451-26767253913d", noteAmber: "Board 2025 asked the metal of the bulb filament." },
          { cells: ["Gas inside a bulb", "Nitrogen and argon", "Do not react with the hot filament"] },
          { cells: ["Iron, toaster coils", "An alloy such as nichrome", "High resistivity; does not oxidise easily when hot"] },
          { cells: ["Fuse wire", "A metal or alloy of suitable melting point", "Melts on too large a current and breaks the circuit"] },
        ],
      },
      practiceSet: [
        { prompt: "How is a fuse joined to the device it protects?", answer: "In series" },
        { prompt: "Name two gases filled in an electric bulb.", answer: "Nitrogen and argon" },
        { prompt: "What happens to a fuse wire when the current becomes too large?", answer: "It heats up, melts and breaks the circuit" },
      ],
      pyqExampleId: "d16f24cb-503f-40d5-840c-62716c1a81da",
      traps: [
        {
          title: "\"The gas helps the bulb glow\"",
          body: "The inert gas does not make the light. It keeps the hot filament from burning away, so the bulb lasts longer.",
        },
        {
          title: "Copper or iron as the filament",
          body: "Copper and iron would melt or burn at the filament's temperature. Only tungsten, with its melting point of 3380 °C, is used.",
        },
        {
          title: "Fuse in parallel",
          body: "A fuse must be in series with the device, so the whole current passes through it and it can cut that current off.",
        },
      ],
    },
  ],
};
