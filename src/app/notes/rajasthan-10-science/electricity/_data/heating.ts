import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EL_HEATING_NOTE: SubtopicNote = {
  subtopicName: "Heating Effect of Electric Current",
  title: "Heating Effect of Current: Joule's Law and Its Uses",
  oneLineDefinition:
    "A current through a resistor turns part of the electrical energy into heat; Joule's law gives that heat as H = I²Rt, and irons, toasters, bulbs and fuses all use it.",
  whyItMatters:
    "3 questions. A 2024 written numerical asked the heat made when a current flows through a resistor for a few seconds. The 2025 OR asked what the heating effect is, the factors the heat depends on, and the Ohm's law circuit. In 2023 a written answer asked for two devices based on Joule's law of heating, together with the definition of potential difference.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsel-i-squared-rt",
      name: "Joule's law of heating",
      intuition:
        "Rub your palms together fast and they warm up. Charges pushed through a resistor keep bumping into it, and the work done on them ends up as heat in the resistor.",
      definition:
        "- **Heating effect of current:** when a current flows through a purely resistive conductor, the electrical energy spent is turned into **heat**.\n" +
        "- Work done in moving charge Q through potential difference V in time t: \\(W = VQ = VIt\\). This energy appears as heat H.\n" +
        "- Using Ohm's law \\(V = IR\\): \\(H = I^2Rt\\). This is **Joule's law of heating**.\n" +
        "- The heat produced is directly proportional to (1) the **square of the current**, (2) the **resistance**, and (3) the **time** for which the current flows.\n" +
        "- Double the current and the heat becomes **four times**; double the time or the resistance and the heat doubles.",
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
        prompt: "A current of 0.5 A flows through a 48 Ω coil for 50 s. Find the heat produced.",
        steps: [
          "Given: \\(I = 0.5\\) A, \\(R = 48\\) Ω, \\(t = 50\\) s.",
          "Formula: \\(H = I^2Rt\\).",
          "Substitution: \\(H = (0.5)^2 \\times 48 \\times 50 = 0.25 \\times 48 \\times 50\\).",
          "Answer: \\(H = 600\\) J.",
        ],
        answer: "600 J",
      },
      selfCheckExample: {
        prompt: "How much heat does a 25 Ω resistor give out when a current of 4 A flows through it for 5 s?",
        steps: [
          "\\(H = I^2Rt = 4^2 \\times 25 \\times 5\\).",
          "\\(H = 16 \\times 25 \\times 5 = 2000\\) J.",
        ],
        answer: "2000 J",
      },
      practiceSet: [
        { prompt: "If the current through a heater coil is doubled, how many times does the heat produced become?", answer: "Four times", method: "Heat depends on the square of the current." },
        { prompt: "Name the three factors on which the heat produced in a resistor depends.", answer: "The current (as its square), the resistance and the time" },
        { prompt: "A current of 1 A flows through a 50 Ω resistor for 1 minute. Find the heat produced.", answer: "3000 J", method: "\\(H = 1^2 \\times 50 \\times 60\\)" },
      ],
      pyqExampleId: "cfb59d7e-964e-4710-a3e1-2e3ab897251f",
      traps: [
        {
          title: "Current not squared",
          body: "In \\(H = I^2Rt\\) the current is SQUARED. Writing \\(H = IRt\\) gives a wrong answer even though every number is right.",
        },
        {
          title: "Time left in minutes",
          body: "Put t in seconds to get H in joule. A time given in minutes must be multiplied by 60 first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsel-heat-at-work",
      name: "Devices that use the heating effect",
      intuition:
        "The heating effect is a waste in a computer or a fan, where it only warms things up. In an iron, a toaster or a bulb, the heat is exactly what we want.",
      definition:
        "- **Heating appliances:** electric laundry iron, toaster, oven, kettle and heater all work by Joule heating. Their elements are made of alloys such as nichrome, which do not burn easily when hot.\n" +
        "- **Electric bulb:** the filament gets so hot that it gives out light. It is made of **tungsten**, a strong metal with a very high melting point (3380 °C). The bulb is filled with inactive **nitrogen and argon** to make the filament last longer.\n" +
        "- **Fuse:** a wire of suitable melting point placed in **series** with the device. Too large a current heats it until it **melts and breaks the circuit**, which protects the appliance.\n" +
        "- Heating is unwanted where it wastes useful energy and warms up the parts of a circuit.",
      table: {
        columns: ["Device", "How it uses the heating effect"],
        rows: [
          { cells: ["Electric iron, toaster, kettle, heater", "The heating element gets hot and heats the object"] },
          { cells: ["Electric bulb", "The tungsten filament gets so hot that it glows"] },
          { cells: ["Fuse", "The fuse wire melts on too large a current and breaks the circuit"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is tungsten used for bulb filaments?", answer: "It is strong and has a very high melting point (3380 °C), so it glows without melting" },
        { prompt: "How is a fuse joined to the device it protects?", answer: "In series" },
        { prompt: "Which gases are filled in an electric bulb?", answer: "Nitrogen and argon, which are chemically inactive" },
      ],
      pyqExampleId: "f3485c5a-4061-4833-b1c5-9948287f4b68",
      traps: [
        {
          title: "Fuse joined in parallel",
          body: "A fuse must carry the same current as the device, so it is joined in SERIES. In parallel it would protect nothing.",
        },
        {
          title: "A fan named as a heating device",
          body: "A fan, a mixer or a motor uses the MAGNETIC effect of current; the heat in them is waste. For \"devices based on Joule heating\" give an iron, a toaster, a heater, a bulb or a fuse.",
        },
      ],
    },
  ],
};
