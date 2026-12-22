import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_HT_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Circuits",
  title: "Electric current, resistance, circuits and the effects of current",
  oneLineDefinition:
    "An electric current flows only in a closed circuit; the resistance of a wire depends on its material, length and thickness, resistors can be joined in series or in parallel, and a current produces heat in a wire and chemical changes in a conducting liquid.",
  whyItMatters:
    "8 questions, all from Paper II: one from August 2023, five from the four 2024 sittings and two from the 2026 sittings (7 and 8 February). The papers ask whether current is a scalar or a vector, which wire produces the least heat, the largest and smallest resistance three resistors can give, which arrangement makes bulbs glow brightest, why tungsten, nichrome and a fuse wire are chosen, and how copper is purified by electricity. Three of them are Assertion-Reason items: in two the Reason is false, in one the Assertion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2shtci-resistance",
      name: "Current and the resistance of a wire",
      intuition:
        "A wire is like a pipe for charge. A long, thin pipe lets less flow through than a short, wide one, and some materials let charge through much more easily than others.",
      definition:
        "- An **electric current** is the flow of electric charge. It flows only in a **closed circuit**: a switch in the ON position closes the gap, in the OFF position opens it.\n" +
        "- Current is measured in **ampere (A)** with an **ammeter**, which is joined **in series** in the circuit.\n" +
        "- Current has a direction of flow, but it is a **scalar** quantity: at a junction, currents simply add up as numbers; they do not follow the rule for adding vectors.\n" +
        "- **Ohm's law**: the potential difference across a wire is proportional to the current through it, \\(V = IR\\), where \\(R\\) is the **resistance**, measured in **ohm (Ω)**.\n" +
        "- The resistance of a wire is **more** when it is **longer**, **less** when it is **thicker** (larger area of cross-section), and it depends on the **material** through its **resistivity**. Metals such as copper and aluminium have a low resistivity; alloys such as nichrome have a much higher one.\n" +
        "- A current **heats** a wire: \\(H = I^2 R t\\). When wires are joined **one at a time to the same cell**, the voltage is the same, so \\(H = \\frac{V^2 t}{R}\\) and the wire with the **largest resistance gives the least heat**. When wires are joined **in series**, the current is the same, so the wire with the largest resistance gives the **most** heat.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho \\times \\frac{l}{A}",
        symbols: [
          { symbol: "R", meaning: "resistance of the wire, in ohm" },
          { symbol: "ρ", meaning: "resistivity, fixed by the material" },
          { symbol: "l", meaning: "length of the wire" },
          { symbol: "A", meaning: "area of cross-section (thickness) of the wire" },
        ],
      },
      authoredExample: {
        prompt:
          "Wires P and Q are made of the same metal. P is 20 cm long with an area of cross-section of 4 units; Q is 30 cm long with an area of 2 units. Which has more resistance? Which gives more heat when each is joined alone to the same cell, and which when the two are joined in series?",
        steps: [
          "Same material, so \\(R\\) is proportional to \\(l \\div A\\). For P: \\(20 \\div 4 = 5\\). For Q: \\(30 \\div 2 = 15\\). Q has three times the resistance of P.",
          "Joined alone to the same cell, the voltage is the same, so \\(H = \\frac{V^2 t}{R}\\): the smaller resistance gives more heat. P gives three times the heat of Q.",
          "Joined in series, the same current flows through both, so \\(H = I^2 R t\\): the larger resistance gives more heat. Q gives three times the heat of P.",
        ],
        answer: "Q has more resistance; P heats more on its own across the cell, Q heats more in series",
      },
      selfCheckExample: {
        prompt:
          "Wire X is 50 cm long. Wire Y is made of the same metal, has the same thickness and is 1 m long. Which has more resistance, and how many times more?",
        steps: [
          "Same material and same thickness, so only the length differs.",
          "Resistance is proportional to length, and 1 m is twice 50 cm.",
        ],
        answer: "Y, twice the resistance of X",
      },
      practiceSet: [
        { prompt: "The length of a wire is doubled and its thickness is kept the same. What happens to its resistance?", answer: "It doubles." },
        { prompt: "Which has the smaller resistance: a thick copper wire or a thin copper wire of the same length?", answer: "The thick copper wire" },
        { prompt: "Is electric current a scalar or a vector quantity?", answer: "A scalar" },
        { prompt: "In what unit is current measured, and how is an ammeter joined in a circuit?", answer: "Ampere; in series" },
      ],
      pyqExampleId: "14a491e8-e728-4ecf-b803-0ab2a0804797",
      traps: [
        {
          title: "A direction does not make a vector",
          body: "Current flows in a direction, yet it is a scalar, because currents add as plain numbers at a junction. 'Current has magnitude and direction' can be a true Reason for a false Assertion that current is a vector.",
        },
        {
          title: "Same cell: more resistance, less heat",
          body: "When each wire is joined alone across the same cell, the longest and thinnest wire carries the least current and gives the least heat. Do not pick the wire with the least resistance.",
        },
        {
          title: "Thicker means less resistance",
          body: "A thicker wire of the same length and material has a smaller resistance, not a larger one. Length raises resistance; thickness lowers it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2shtci-series-parallel",
      name: "Resistors and bulbs in series and in parallel",
      intuition:
        "In series the current has one path and must push through every part, one after another. In parallel each part has its own path straight across the cell, so each gets the full push.",
      definition:
        "- In a **series** circuit the parts are joined end to end. The **same current** flows through each, the **voltage is shared**, and the total resistance is the **sum** of the resistances. If one bulb fuses, the circuit breaks and **all** bulbs go off.\n" +
        "- In a **parallel** circuit each part is joined directly across the cell. **Each gets the full voltage**, the total resistance is **less than the smallest** single resistance, and if one bulb fuses the **others keep glowing**.\n" +
        "- For **n equal resistors** of resistance \\(r\\): in series the total is \\(n \\times r\\) (the **largest** possible); in parallel it is \\(r \\div n\\) (the **smallest** possible).\n" +
        "- Identical bulbs **glow brightest in parallel**, where each has the full voltage of the cell, and **dimmest in series**, where they share it.\n" +
        "- The lights and fans of a house are joined **in parallel**, so each gets the full supply and can be switched on and off by itself.",
      formula: {
        label: "Total resistance in series and in parallel",
        latex: "R_s = R_1 + R_2 + R_3 \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}",
        symbols: [
          { symbol: "Rₛ", meaning: "total resistance in series" },
          { symbol: "Rₚ", meaning: "total resistance in parallel" },
          { symbol: "R₁, R₂, R₃", meaning: "the separate resistances" },
        ],
      },
      authoredExample: {
        prompt:
          "Resistors of 2 Ω, 3 Ω and 6 Ω are available. Find the total resistance when all three are joined in series, and when all three are joined in parallel. What is the difference between the two?",
        steps: [
          "Series: \\(R_s = 2 + 3 + 6 = 11\\) Ω. This is the largest value the three can give.",
          "Parallel: \\(\\frac{1}{R_p} = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = \\frac{3 + 2 + 1}{6} = 1\\), so \\(R_p = 1\\) Ω. This is the smallest value, and it is less than 2 Ω, the smallest single resistor.",
          "Difference: \\(11-1 = 10\\) Ω.",
        ],
        answer: "11 Ω in series, 1 Ω in parallel; the difference is 10 Ω",
      },
      selfCheckExample: {
        prompt: "Four identical resistors of 8 Ω each are joined first in series and then in parallel. Find the total resistance each time.",
        steps: [
          "Series: \\(4 \\times 8 = 32\\) Ω.",
          "Parallel: \\(8 \\div 4 = 2\\) Ω.",
        ],
        answer: "32 Ω in series, 2 Ω in parallel",
      },
      practiceSet: [
        {
          prompt: "Resistors of 4 Ω and 12 Ω are joined in parallel. What is the total resistance?",
          answer: "3 Ω",
          method: "\\(\\frac{1}{4} + \\frac{1}{12} = \\frac{3 + 1}{12} = \\frac{1}{3}\\)",
        },
        { prompt: "Five resistors of 10 Ω each are joined in series. What is the total resistance?", answer: "50 Ω" },
        { prompt: "In which arrangement does the same current flow through every part of the circuit?", answer: "In series" },
        {
          prompt: "Why are the lights and fans of a house joined in parallel and not in series?",
          answer: "Each gets the full supply voltage, each can be switched on and off by itself, and one failing does not stop the others.",
        },
      ],
      pyqExampleId: "837fbf94-3e1f-4fb0-ab0e-b4c6e79e8bcc",
      traps: [
        {
          title: "Parallel is below the smallest",
          body: "The total resistance in parallel is always less than the smallest resistor in the group. An answer bigger than the smallest resistor cannot be a parallel total.",
        },
        {
          title: "Maximum is series, minimum is parallel",
          body: "For the largest and smallest resistance from a set of resistors, join all in series for the largest and all in parallel for the smallest. Mixed arrangements give values in between.",
        },
        {
          title: "Series bulbs share the voltage",
          body: "Adding bulbs in series makes every bulb dimmer. In parallel each bulb glows as brightly as it would alone across the cell.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2shtci-heating",
      name: "Heating effect: filament, heating element and fuse",
      intuition:
        "Every wire that carries a current warms up. Engineers pick a material for how much heat they want: a lot and glowing (bulb, toaster), a lot and then melting (fuse), or as little as possible (connecting wires).",
      definition:
        "- When a current flows through a wire, the wire gets **hot**: the **heating effect** of current. The heat depends on the material, the length and the thickness of the wire, and on the current.\n" +
        "- An **electric bulb** glows because its **filament** gets so hot that it gives out light. The filament is made of **tungsten**, a strong metal with a **very high melting point (3380 °C)**, drawn into a thin coil so that its resistance is high. Bulbs are filled with inactive gases such as nitrogen and argon to make the filament last longer.\n" +
        "- Heaters, irons, toasters and geysers use a coil of **nichrome**, an alloy with a **high resistivity** and a high melting point that **does not oxidise (burn) readily** when red hot.\n" +
        "- A **fuse** is a safety device joined **in series** with the circuit. Its wire is **thin**, of **high resistance** and **low melting point**, so it **melts** and breaks the circuit when the current becomes too large. Many buildings now use **miniature circuit breakers (MCBs)**, switches that turn off by themselves when the current is too large.\n" +
        "- **Copper** and **aluminium**, with a low resistivity, are used for connecting wires and transmission lines, so that little heat is wasted in them.",
      table: {
        columns: ["Part", "Material and its properties", "Why it is chosen"],
        rows: [
          {
            cells: ["Bulb filament", "Tungsten: very high melting point, strong, a thin coil of high resistance", "It gets white hot and gives light without melting"],
            pyqExampleId: "42e375ff-bf1d-4eeb-bc53-569bb2e9a18e",
            noteAmber: "Paper II, July 2024: 'tungsten has low resistance' is the false part of the Reason.",
          },
          {
            cells: ["Heating element of a toaster, iron or geyser", "Nichrome: high resistivity, high melting point, does not oxidise readily", "It produces much heat and stays red hot without burning"],
            pyqExampleId: "3771d89e-b428-479f-8f78-f7d173a6ba8e",
            noteAmber: "Paper II, 14 December 2024: nichrome has a HIGH resistivity, so 'low resistivity' makes the Reason false.",
          },
          { cells: ["Fuse wire", "Thin, high resistance, low melting point", "It melts and breaks the circuit when the current is too large"] },
          { cells: ["Connecting wires and transmission lines", "Copper or aluminium: low resistivity", "Little heat is wasted in them"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The coil of a room heater glows red hot every winter for years without melting or burning away. Name a suitable material for it and the properties that let it do this.",
        steps: [
          "A heating coil must produce a lot of heat, so it needs a high resistivity.",
          "It must stay red hot, so it needs a high melting point and must not burn (oxidise) in air.",
        ],
        answer: "Nichrome: high resistivity, high melting point, does not oxidise readily",
      },
      practiceSet: [
        { prompt: "Which metal is used for the filament of an electric bulb?", answer: "Tungsten" },
        { prompt: "Is a fuse joined in series or in parallel with the circuit it protects?", answer: "In series" },
        { prompt: "Why are connecting wires made of copper and not of nichrome?", answer: "Copper has a low resistivity, so little heat is wasted in the wires." },
        { prompt: "What happens to a fuse wire when too large a current flows?", answer: "It gets hot, melts and breaks the circuit." },
      ],
      pyqExampleId: "bc01cdc7-eba7-429c-8004-4bd8e01b9f79",
      traps: [
        {
          title: "Heating elements need HIGH resistivity",
          body: "Nichrome is chosen for its high resistivity, high melting point and resistance to burning. A Reason that says 'low resistivity' is false even when the Assertion is true.",
        },
        {
          title: "Filament: the melting point is the point",
          body: "Tungsten is chosen because it can get white hot without melting. A filament is a thin coil of high resistance, so 'tungsten has low resistance' is false.",
        },
        {
          title: "A fuse must melt easily",
          body: "Thin, high resistance and low melting point. A thick wire, a low resistance or a high melting point would let a dangerous current flow without the fuse melting.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2shtci-chemical",
      name: "Chemical effect: conducting liquids, electroplating and refining copper",
      intuition:
        "A current through a conducting solution does chemistry: bubbles form, colours change and metal moves from one plate to the other. Choose the plates and the solution well and you can coat a key with copper or make impure copper pure.",
      definition:
        "- Some liquids are **good conductors** of electricity and some are **poor conductors**. Most liquids that conduct are **solutions of acids, bases and salts**.\n" +
        "- **Tap water** conducts because it has small amounts of mineral salts dissolved in it. **Distilled water** is free of salts and is a **poor conductor**; adding a pinch of common salt makes it conduct.\n" +
        "- A tester with an **LED** is useful for liquids that conduct only a little, because an LED glows even when a **weak current** flows.\n" +
        "- A current passed through a conducting liquid causes **chemical reactions**: **gas bubbles** on the electrodes, **metal deposited** on an electrode, or a **change in colour** of the solution. These are the **chemical effects** of current.\n" +
        "- **Electroplating** is depositing a layer of a desired metal on another material by electricity. With **copper sulphate solution**, copper from the solution is deposited on the plate joined to the **negative terminal**, and an equal amount of copper dissolves from the plate joined to the **positive terminal**.\n" +
        "- **Purifying copper**: the thick rod of **impure copper** is joined to the **positive terminal**, a thin plate of **pure copper** to the **negative terminal**, and both stand in **copper sulphate solution**. Copper leaves the impure rod and builds up, pure, on the thin plate.",
      table: {
        columns: ["Where it is used", "What is deposited or moved", "Why"],
        rows: [
          { cells: ["Purifying copper", "Copper, from the impure rod (positive terminal) to the pure plate (negative terminal), in copper sulphate solution", "Only copper is carried across, so the plate grows with pure copper"] },
          { cells: ["Car parts, bath taps, bicycle handlebars", "A layer of chromium", "Chromium is shiny, does not corrode and resists scratches, but is costly as a whole object"] },
          { cells: ["Cans for storing food", "Tin on iron", "Tin is less reactive than iron, so the food does not touch the iron"] },
          { cells: ["Iron used in bridges and cars", "Zinc on iron", "It protects the iron from corrosion and rust"] },
          { cells: ["Cheap jewellery", "Silver or gold on a cheaper metal", "It looks like silver or gold at a much lower cost"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Paheli wants to coat an iron key with copper. To which terminal of the battery should she join the key, what should the other electrode be, and in which solution should both stand?",
        steps: [
          "Copper from the solution is deposited on the electrode joined to the negative terminal, so the key goes to the negative terminal.",
          "The copper used up from the solution must be replaced, so the other electrode is a copper plate, joined to the positive terminal.",
          "The solution must contain copper, so it is copper sulphate solution.",
        ],
        answer: "Key to the negative terminal, a copper plate to the positive terminal, both in copper sulphate solution",
      },
      practiceSet: [
        { prompt: "Most liquids that conduct electricity are solutions of which three kinds of substances?", answer: "Acids, bases and salts" },
        { prompt: "Is distilled water a good conductor of electricity?", answer: "No. It is free of salts, so it is a poor conductor." },
        { prompt: "Why is an LED tester used for liquids that conduct only a little?", answer: "An LED glows even when a weak current flows." },
        { prompt: "Which metal is electroplated on iron to make cans for storing food?", answer: "Tin" },
      ],
      pyqExampleId: "ed65eed8-abc3-4cf3-981f-3311cbfce090",
      traps: [
        {
          title: "Copper builds up at the negative terminal",
          body: "The object to be coated, or the pure copper plate, goes to the negative terminal. The copper that is to be used up, the impure rod, goes to the positive terminal. Reversing them puts metal on the wrong plate.",
        },
        {
          title: "The solution must carry copper",
          body: "Plain water carries no copper, and a carbon rod at the positive terminal gives no copper to replace what is deposited. Copper sulphate solution with a copper anode is needed.",
        },
        {
          title: "Not all water conducts",
          body: "Tap water conducts because of dissolved salts; distilled water is a poor conductor. 'All water conducts electricity' is wrong.",
        },
      ],
    },
  ],
};
