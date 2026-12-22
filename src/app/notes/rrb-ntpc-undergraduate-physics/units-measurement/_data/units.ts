import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_FUN_UNITS_NOTE: SubtopicNote = {
  subtopicName: "Units and Dimensions",
  title: "Units and Dimensions",
  oneLineDefinition:
    "Seven base quantities have their own SI units; every other unit, and every dimensional formula, is built from those seven through the quantity's defining formula.",
  whyItMatters:
    "Twelve questions in the bank, all EASY, one each from 12 of the 32 shifts (three in May, nine in June). Each names a quantity and asks for its SI unit, its base units or its dimensional formula, so one build-up method answers all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrufunun-base",
      name: "The seven base quantities and their SI units",
      intuition:
        "Physics picks seven quantities that cannot be made from one another and gives each its own unit. Everything else, from speed to voltage, is a mix of these seven.",
      definition:
        "- The **seven base (fundamental) quantities**: length, mass, time, electric current, thermodynamic temperature, amount of substance, luminous intensity.\n" +
        "- Any quantity you can write as one quantity **per** or **times** another is **derived**: speed, velocity, area, volume, force, energy, charge.\n" +
        "- The SI unit of temperature is the **kelvin** (K). Celsius and Fahrenheit are scales in daily use, not SI units.\n" +
        "- Current is the electrical base quantity. Charge is derived from it (current times time).\n" +
        "- The dimension symbols in the last column are the letters used when writing a dimensional formula.",
      table: {
        columns: ["Base quantity", "SI unit", "Unit symbol", "Dimension symbol"],
        rows: [
          { cells: ["Length", "metre", "m", "L"] },
          { cells: ["Mass", "kilogram", "kg", "M"] },
          { cells: ["Time", "second", "s", "T"] },
          { cells: ["Electric current", "ampere", "A", "A"] },
          { cells: ["Thermodynamic temperature", "kelvin", "K", "K"], pyqExampleId: "db31707d-20f5-4e85-ace1-70b71fc2b462" },
          { cells: ["Amount of substance", "mole", "mol", "mol"] },
          { cells: ["Luminous intensity", "candela", "cd", "cd"] },
        ],
        caption: "Any quantity not in this list is derived.",
      },
      pyqExampleId: "34df3092-8921-4ee3-a963-4047cbd7c1b1",
      selfCheckExample: {
        prompt: "Which one of these is a base quantity: area, pressure, amount of substance, speed?",
        steps: [
          "Area is length times length, so it is derived.",
          "Pressure is force per area and speed is distance per time, so both are derived.",
          "Amount of substance is one of the seven, measured in moles.",
        ],
        answer: "Amount of substance (unit: mole).",
      },
      practiceSet: [
        { prompt: "What is the SI unit of luminous intensity?", answer: "The candela (cd)" },
        { prompt: "What is the SI unit of amount of substance?", answer: "The mole (mol)" },
        { prompt: "Is force a base quantity or a derived quantity?", answer: "Derived: mass times acceleration" },
        { prompt: "How many base quantities does the SI system have?", answer: "Seven" },
      ],
      tricks: [
        {
          title: "The 'per' test",
          body:
            "If the quantity's name or unit has a 'per' or a 'times' in it (metres per second, newton metre), it is derived. Strike those options first; the base quantity is the one left.",
        },
      ],
      traps: [
        {
          title: "Velocity looks basic but is derived",
          body:
            "Velocity appears in so many formulas that it feels fundamental. It is displacement divided by time, so it is **derived**. Time, current and luminous intensity are the base ones.",
        },
        {
          title: "Celsius is not the SI unit of temperature",
          body:
            "The SI unit is the **kelvin**, written K with no degree sign. A temperature in Celsius becomes kelvin by adding 273.15.",
        },
        {
          title: "Charge is not a base quantity",
          body:
            "The electrical base quantity is **current** (ampere). Charge is current times time, so the coulomb is a derived unit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufunun-prefixes",
      name: "SI prefixes and mass conversions",
      intuition:
        "A prefix is a shorthand for a power of ten placed in front of a unit. Kilo always means a thousand of something; micro always means a millionth.",
      definition:
        "- A prefix multiplies the unit by its factor: 5 km is \\(5 \\times 10^{3}\\) m; 7 ms is \\(7 \\times 10^{-3}\\) s.\n" +
        "- Going **down** to a smaller unit makes the number **bigger**: 2.5 kg is 2500 g.\n" +
        "- Mass units outside the prefix system: **1 quintal = 100 kg**, **1 tonne (metric ton) = 1000 kg = \\(10^{3}\\) kg**.\n" +
        "- The **kilogram**, not the gram, is the SI base unit of mass: the only base unit that already carries a prefix.",
      table: {
        columns: ["Prefix", "Symbol", "Factor"],
        rows: [
          { cells: ["giga", "G", "\\(10^{9}\\)"] },
          { cells: ["mega", "M", "\\(10^{6}\\)"] },
          { cells: ["kilo", "k", "\\(10^{3}\\)"] },
          { cells: ["centi", "c", "\\(10^{-2}\\)"] },
          { cells: ["milli", "m", "\\(10^{-3}\\)"] },
          { cells: ["micro", "μ", "\\(10^{-6}\\)"] },
          { cells: ["nano", "n", "\\(10^{-9}\\)"] },
          { cells: ["pico", "p", "\\(10^{-12}\\)"] },
        ],
        caption: "Centi, \\(10^{-2}\\), is the only prefix in this table that is not a step of three powers from its neighbour.",
      },
      pyqExampleId: "7ec822a6-287f-432d-932c-21afcf36ea8f",
      selfCheckExample: {
        prompt: "Write 4.8 mm in metres, as a power of ten.",
        steps: [
          "Milli means \\(10^{-3}\\).",
          "So 4.8 mm is \\(4.8 \\times 10^{-3}\\) m, that is 0.0048 m.",
        ],
        answer: "\\(4.8 \\times 10^{-3}\\) m",
      },
      practiceSet: [
        { prompt: "What factor does the prefix mega stand for?", answer: "\\(10^{6}\\)" },
        { prompt: "What factor does the prefix pico stand for?", answer: "\\(10^{-12}\\)" },
        { prompt: "How many grams make 2.5 kg?", answer: "2500 g" },
        { prompt: "How many kilograms make one quintal?", answer: "100 kg" },
      ],
      tricks: [
        {
          title: "Count in threes",
          body:
            "Kilo, mega, giga climb by three powers each; milli, micro, nano, pico fall by three each. If you know milli is \\(10^{-3}\\), the next two are \\(10^{-6}\\) and \\(10^{-9}\\) without memorising them.",
        },
      ],
      traps: [
        {
          title: "Micro and milli are three powers apart",
          body:
            "Milli is \\(10^{-3}\\) and micro is \\(10^{-6}\\). Both start with 'mi', so slow down for a second and check which one the option names.",
        },
        {
          title: "A tonne is not a quintal",
          body: "One **tonne** is 1000 kg. One **quintal** is 100 kg. The option \\(10^{2}\\) kg is the quintal.",
        },
        {
          title: "The gram is not the SI base unit of mass",
          body:
            "The SI base unit is the **kilogram**. An answer in grams, milligrams or litres is not in SI base units even when the quantity is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufunun-derived",
      name: "Derived units and their base units",
      intuition:
        "A derived unit is just the defining formula with units dropped in. Force is mass times acceleration, so its unit is kilogram times metre per second squared, and that product is given the name newton.",
      definition:
        "To break a derived unit into base units:\n" +
        "1. Write the quantity's defining formula (force = mass × acceleration).\n" +
        "2. Put the unit of each part in its place (\\(\\text{kg} \\times \\text{m/s}^{2}\\)).\n" +
        "3. Collect the powers.\n\n" +
        "- **Density** = mass ÷ volume, so \\(\\text{kg/m}^{3}\\). Also \\(1\\ \\text{g/cm}^{3} = 1000\\ \\text{kg/m}^{3}\\).\n" +
        "- **Charge** = current × time, so 1 coulomb = 1 ampere second. Read the other way, 1 ampere = 1 coulomb per second.\n" +
        "- A unit can name its quantity: m/s is a velocity, \\(\\text{m/s}^{2}\\) an acceleration.",
      table: {
        columns: ["Quantity", "Built as", "SI unit", "In base units"],
        rows: [
          { cells: ["Velocity", "displacement ÷ time", "m/s", "\\(\\text{m s}^{-1}\\)"] },
          { cells: ["Acceleration", "velocity ÷ time", "\\(\\text{m/s}^{2}\\)", "\\(\\text{m s}^{-2}\\)"], pyqExampleId: "ed72c3c1-6268-4a5c-90fe-b1730be14708" },
          { cells: ["Density", "mass ÷ volume", "\\(\\text{kg/m}^{3}\\)", "\\(\\text{kg m}^{-3}\\)"], pyqExampleId: "04c7e30b-b5db-4c2a-9adb-9482c3df6031" },
          { cells: ["Momentum", "mass × velocity", "kg m/s", "\\(\\text{kg m s}^{-1}\\)"] },
          { cells: ["Force", "mass × acceleration", "newton (N)", "\\(\\text{kg m s}^{-2}\\)"] },
          { cells: ["Pressure", "force ÷ area", "pascal (Pa)", "\\(\\text{kg m}^{-1}\\text{s}^{-2}\\)"] },
          { cells: ["Work, energy", "force × distance", "joule (J)", "\\(\\text{kg m}^{2}\\text{s}^{-2}\\)"] },
          { cells: ["Power", "work ÷ time", "watt (W)", "\\(\\text{kg m}^{2}\\text{s}^{-3}\\)"] },
          { cells: ["Charge", "current × time", "coulomb (C)", "\\(\\text{A s}\\)"], pyqExampleId: "b081e5f4-125a-4a70-a3dd-e2d2d66a98da" },
          { cells: ["Potential difference", "work ÷ charge", "volt (V)", "\\(\\text{kg m}^{2}\\text{s}^{-3}\\text{A}^{-1}\\)"] },
          { cells: ["Resistance", "voltage ÷ current", "ohm (Ω)", "\\(\\text{kg m}^{2}\\text{s}^{-3}\\text{A}^{-2}\\)"] },
        ],
      },
      pyqExampleId: "90d6a116-3ea5-43de-a684-44f58524093f",
      selfCheckExample: {
        prompt: "Write the pascal, the SI unit of pressure, in SI base units.",
        steps: [
          "Pressure = force ÷ area, so \\(1\\ \\text{Pa} = 1\\ \\text{N/m}^{2}\\).",
          "\\(1\\ \\text{N} = 1\\ \\text{kg m/s}^{2}\\), so 1 Pa = \\(\\frac{\\text{kg m s}^{-2}}{\\text{m}^{2}}\\).",
          "Collect the metres: \\(\\text{kg m}^{-1}\\text{s}^{-2}\\).",
        ],
        answer: "\\(\\text{kg m}^{-1}\\text{s}^{-2}\\)",
      },
      practiceSet: [
        { prompt: "What is the SI unit of power?", answer: "The watt (W), one joule per second" },
        { prompt: "One ampere is how many coulombs per second?", answer: "One" },
        { prompt: "Which quantity has the SI unit kg m/s?", answer: "Momentum" },
        { prompt: "What is a density of \\(1\\ \\text{g/cm}^{3}\\) in \\(\\text{kg/m}^{3}\\)?", answer: "\\(1000\\ \\text{kg/m}^{3}\\)" },
        { prompt: "What is the SI unit of resistance?", answer: "The ohm (Ω)" },
      ],
      tricks: [
        {
          title: "Count the 'per seconds'",
          body:
            "m/s is velocity, \\(\\text{m/s}^{2}\\) is acceleration. With kg in front, kg m/s is momentum and \\(\\text{kg m/s}^{2}\\) is force. One extra 'per second' moves you one step along that chain.",
        },
      ],
      traps: [
        {
          title: "Momentum's unit offered as the newton",
          body:
            "kg m/s is **momentum**; the newton is \\(\\text{kg m/s}^{2}\\). A wrong option often drops the square, so check the power of the second.",
        },
        {
          title: "Ampere and coulomb swapped",
          body:
            "The **coulomb** measures **charge**. The **ampere** measures **current**, the rate at which charge flows. The volt and the ohm measure potential difference and resistance.",
        },
        {
          title: "A density option in non-SI units",
          body:
            "Gram per litre and kilogram per litre are real density units but not SI. The SI unit is **kilogram per cubic metre**, \\(\\text{kg/m}^{3}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrufunun-dimensions",
      name: "Writing a dimensional formula",
      intuition:
        "A dimensional formula is a unit with the names taken off: only the powers of mass, length and time (and current, when it is electrical) remain. Build it the same way as the unit.",
      definition:
        "1. Start from the defining formula of the quantity.\n" +
        "2. Replace each part by its dimensions: mass [M], length [L], time [T], current [A].\n" +
        "3. Add the powers of each letter.\n\n" +
        "- Velocity \\([\\text{L}\\,\\text{T}^{-1}]\\), acceleration \\([\\text{L}\\,\\text{T}^{-2}]\\), force \\([\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]\\).\n" +
        "- Work and energy \\([\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-2}]\\): force times a length.\n" +
        "- Power \\([\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-3}]\\): energy per second, one more \\(\\text{T}^{-1}\\).\n" +
        "- Charge \\([\\text{A}\\,\\text{T}]\\): current times time.\n" +
        "- A pure number (an angle in radians, a ratio such as refractive index) has no dimensions: \\([\\text{M}^{0}\\,\\text{L}^{0}\\,\\text{T}^{0}]\\).",
      formula: {
        label: "Dimensions of the common mechanical quantities",
        latex:
          "[F] = [\\text{M}\\,\\text{L}\\,\\text{T}^{-2}], \\quad [E] = [W] = [\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-2}], \\quad [P] = [\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-3}], \\quad [q] = [\\text{A}\\,\\text{T}]",
        symbols: [
          { symbol: "\\(F\\)", meaning: "force" },
          { symbol: "\\(E\\), \\(W\\)", meaning: "energy and work" },
          { symbol: "\\(P\\)", meaning: "power" },
          { symbol: "\\(q\\)", meaning: "electric charge" },
          { symbol: "M, L, T, A", meaning: "mass, length, time, current" },
        ],
      },
      authoredExample: {
        prompt: "Impulse is force multiplied by the time for which the force acts. Find the dimensional formula of impulse.",
        steps: [
          "Impulse = force × time.",
          "Force is \\([\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]\\) and time is \\([\\text{T}]\\).",
          "Multiply and add the powers of T: \\([\\text{M}\\,\\text{L}\\,\\text{T}^{-2+1}] = [\\text{M}\\,\\text{L}\\,\\text{T}^{-1}]\\).",
        ],
        answer: "\\([\\text{M}\\,\\text{L}\\,\\text{T}^{-1}]\\)",
      },
      selfCheckExample: {
        prompt: "Find the dimensional formula of power.",
        steps: [
          "Power = work ÷ time.",
          "Work is \\([\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-2}]\\); dividing by time adds \\(\\text{T}^{-1}\\).",
          "So power is \\([\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-3}]\\).",
        ],
        answer: "\\([\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-3}]\\)",
      },
      practiceSet: [
        { prompt: "What is the dimensional formula of pressure (force ÷ area)?", answer: "\\([\\text{M}\\,\\text{L}^{-1}\\,\\text{T}^{-2}]\\)" },
        { prompt: "What is the dimensional formula of velocity?", answer: "\\([\\text{L}\\,\\text{T}^{-1}]\\)" },
        { prompt: "What is the dimensional formula of density (mass ÷ volume)?", answer: "\\([\\text{M}\\,\\text{L}^{-3}]\\)" },
        { prompt: "Which two base quantities make up the dimensions of electric charge?", answer: "Current and time: \\([\\text{A}\\,\\text{T}]\\)" },
      ],
      pyqExampleId: "44f36140-6921-4162-817a-5e821fab8005",
      tricks: [
        {
          title: "Eliminate by one letter",
          body:
            "Force and energy both contain mass, so an option with no M is out. Then compare the power of L: force has \\(\\text{L}^{1}\\), energy \\(\\text{L}^{2}\\). Two checks usually leave one option.",
        },
      ],
      traps: [
        {
          title: "Force and energy differ by one length",
          body:
            "Force is \\([\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]\\); energy is force times a distance, \\([\\text{M}\\,\\text{L}^{2}\\,\\text{T}^{-2}]\\). Options often print one for the other.",
        },
        {
          title: "Power is not energy",
          body:
            "Power is energy per second, so its time power is \\(-3\\), not \\(-2\\). A watt is not a joule.",
        },
        {
          title: "The time power must be negative",
          body:
            "Acceleration is length per second per second, so time carries \\(-2\\). An option with time to the power \\(+2\\) or \\(+1\\) has the time on the wrong side of the fraction.",
        },
      ],
    },
  ],
};
