import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SO_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Colligative Properties and Determination of Molar Mass",
  title: "Osmosis, Reverse Osmosis and the Kb and Kf Constants",
  oneLineDefinition:
    "Colligative properties depend only on the number of solute particles, not on what they are: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure.",
  whyItMatters:
    "6 questions, the biggest page of the chapter. Osmosis was defined in 2020 and again in 2023 (with the method that desalinates sea water), 2025 asked for a diagram of reverse osmosis, 2020 set the osmotic pressure of a urea solution, and the units of the two constants were fill in the blanks: Kf in 2025 and Kb in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcso-pi-crt",
      name: "Osmosis and osmotic pressure",
      intuition:
        "Picture a membrane with holes too small for sugar but big enough for water. Water molecules cross both ways, but more cross from the side with more water. The flow into the solution goes on until a push on the solution side stops it, and the size of that push is the osmotic pressure.",
      definition:
        "- **Semipermeable membrane (SPM):** a membrane that lets solvent molecules pass but holds back the bigger solute molecules, such as pig's bladder, parchment or a synthetic cellophane film.\n" +
        "- **Osmosis:** the flow of solvent molecules through a semipermeable membrane from the pure solvent (or a dilute solution) into the solution (or a more concentrated solution).\n" +
        "- **Osmotic pressure (π):** the extra pressure that must be applied on the solution side to just stop osmosis.\n" +
        "- For a dilute solution, \\(\\pi = CRT\\), where C is the molarity, so \\(\\pi = \\dfrac{n_2}{V}RT\\) and \\(M_2 = \\dfrac{w_2 RT}{\\pi V}\\).\n" +
        "- Osmotic pressure is the method of choice for the molar mass of proteins and polymers: it is measured at room temperature and gives a large reading even for a dilute solution.\n" +
        "- **Isotonic solutions** have the same osmotic pressure at a given temperature; the fluid inside blood cells is isotonic with 0.9% (mass/volume) sodium chloride solution, called normal saline.",
      formula: {
        label: "Osmotic pressure of a dilute solution",
        latex: "\\pi = CRT = \\frac{n_2}{V}RT",
        symbols: [
          { symbol: "\\(\\pi\\)", meaning: "osmotic pressure" },
          { symbol: "\\(C\\)", meaning: "molar concentration (mol L⁻¹)" },
          { symbol: "\\(R\\)", meaning: "gas constant, 0.083 L bar mol⁻¹ K⁻¹" },
          { symbol: "\\(T\\)", meaning: "temperature in kelvin" },
        ],
      },
      authoredExample: {
        prompt: "Find the osmotic pressure of a 0.05 M glucose solution at 37 °C. (R = 0.083 L bar mol⁻¹ K⁻¹)",
        steps: [
          "Given: \\(C = 0.05\\) mol L⁻¹, \\(T = 37 + 273 = 310\\) K, \\(R = 0.083\\) L bar mol⁻¹ K⁻¹.",
          "Formula: \\(\\pi = CRT\\).",
          "Substitution: \\(\\pi = 0.05 \\times 0.083 \\times 310\\).",
          "\\(\\pi = 1.29\\) bar.",
        ],
        answer: "About 1.29 bar",
      },
      selfCheckExample: {
        prompt: "A glucose solution has an osmotic pressure of 2.407 bar at 290 K. Find its molar concentration. (R = 0.083 L bar mol⁻¹ K⁻¹)",
        steps: ["\\(C = \\dfrac{\\pi}{RT} = \\dfrac{2.407}{0.083 \\times 290} = \\dfrac{2.407}{24.07}\\)."],
        answer: "0.1 mol L⁻¹",
      },
      practiceSet: [
        { prompt: "Define osmotic pressure.", answer: "The extra pressure that must be applied on the solution side to just stop the flow of solvent into it through a semipermeable membrane" },
        { prompt: "What are isotonic solutions?", answer: "Solutions with the same osmotic pressure at a given temperature" },
        { prompt: "Why is osmotic pressure preferred for finding the molar mass of a protein?", answer: "It is measured at room temperature, so heat does not spoil the protein, and the reading is large even for a very dilute solution" },
      ],
      pyqExampleId: "3a82a9bb-a443-4e56-b763-27c12423d890",
      traps: [
        {
          title: "Temperature in degrees Celsius",
          body: "T in \\(\\pi = CRT\\) is in kelvin. Add 273 to the Celsius value first; using the Celsius number gives a value many times too small.",
        },
        {
          title: "The unit of R decides the unit of π",
          body: "With R in L bar mol⁻¹ K⁻¹ the answer is in bar; with R in L atm mol⁻¹ K⁻¹ it is in atm. Write the unit that matches the R the question gives.",
        },
        {
          title: "Solute moving through the membrane",
          body: "In osmosis only the SOLVENT crosses the membrane, from the side with less solute to the side with more. A definition that says the solute moves is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcso-reverse-flow",
      name: "Reverse osmosis and the desalination of sea water",
      intuition:
        "Osmosis pulls water INTO salty water. Press hard enough on the salty side, harder than its osmotic pressure, and the flow turns round: pure water is squeezed OUT through the membrane, and the salt is left behind.",
      definition:
        "- **Reverse osmosis:** push on the solution side with more than its osmotic pressure and the solvent moves the other way, leaving the solution through the semipermeable membrane as pure solvent.\n" +
        "- **Use:** desalination of sea water, giving drinking water.\n" +
        "- **The membrane:** a film of cellulose acetate on a suitable support. It lets water through but holds back the impurities and ions of sea water.\n" +
        "- The pressure needed is quite high.\n" +
        "- **The diagram (draw and label):** a vessel split by a semipermeable membrane; sea water on one side under a piston, fresh water on the other side; label the piston, 'pressure larger than π', sea water, the membrane and fresh water, with an arrow showing water moving from the sea water to the fresh water side.",
      table: {
        columns: ["Point", "Osmosis", "Reverse osmosis"],
        rows: [
          { cells: ["Direction of solvent flow", "From pure solvent into the solution", "From the solution into the pure solvent"], pyqExampleId: "7de09fb7-f812-49d7-b46d-d53cc8ea281b", noteAmber: "Board 2025 asked for a diagram of reverse osmosis." },
          { cells: ["Outside pressure on the solution", "None needed; it happens on its own", "More than the osmotic pressure"] },
          { cells: ["Membrane", "Any semipermeable membrane", "Cellulose acetate film on a support"] },
          { cells: ["Where it is used or seen", "A raw mango shrivelling in brine; water moving from soil into plant roots", "Desalination plants giving drinking water"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the method used to get drinking water from sea water.", answer: "Reverse osmosis" },
        { prompt: "Which membrane is used in reverse osmosis, and why?", answer: "A film of cellulose acetate, because it lets water pass but not the ions and impurities of sea water" },
        { prompt: "How large must the pressure on sea water be for reverse osmosis to happen?", answer: "Larger than the osmotic pressure of the sea water" },
      ],
      pyqExampleId: "7de09fb7-f812-49d7-b46d-d53cc8ea281b",
      traps: [
        {
          title: "An unlabelled diagram",
          body: "The marks for a diagram are in its labels. Name the piston, the pressure, the sea water, the membrane and the fresh water, and draw the arrow for the direction of flow.",
        },
        {
          title: "Pressure equal to π",
          body: "A pressure EQUAL to the osmotic pressure only stops osmosis. Reverse osmosis needs a pressure GREATER than it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcso-kb-unit",
      name: "Elevation of boiling point and the unit of Kb",
      intuition:
        "Water boils when its vapour pressure reaches the air pressure. A dissolved solute lowers the vapour pressure, so the solution has to be heated a little more before it can boil. Twice the particles, twice the extra heating.",
      definition:
        "- **Elevation of boiling point:** \\(\\Delta T_b = T_b - T_b^0\\), how far the boiling point goes up once a non-volatile solute is added.\n" +
        "- For a dilute solution \\(\\Delta T_b = K_b m\\), where m is the molality.\n" +
        "- \\(K_b\\) is the **boiling point elevation constant, molal elevation constant or ebullioscopic constant**. Water 0.52, benzene 2.53 K kg mol⁻¹.\n" +
        "- **Its unit:** \\(K_b = \\dfrac{\\Delta T_b}{m} = \\dfrac{\\text{K}}{\\text{mol kg}^{-1}} = \\text{K kg mol}^{-1}\\).\n" +
        "- **Molar mass:** \\(M_2 = \\dfrac{1000 \\times K_b \\times w_2}{\\Delta T_b \\times w_1}\\), with \\(w_1\\) in grams.",
      formula: {
        label: "Elevation of boiling point",
        latex: "\\Delta T_b = K_b\\,m, \\qquad K_b\\ \\text{in K kg mol}^{-1}",
        symbols: [
          { symbol: "\\(\\Delta T_b\\)", meaning: "rise in boiling point, in K" },
          { symbol: "\\(m\\)", meaning: "molality of the solution, mol kg⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "3.6 g of glucose (molar mass 180 g mol⁻¹) is dissolved in 100 g of water. At what temperature will this solution boil? Take \\(K_b\\) of water as 0.52 K kg mol⁻¹ and its normal boiling point as 373.15 K.",
        steps: [
          "Given: \\(w_2 = 3.6\\) g, \\(M_2 = 180\\) g mol⁻¹, \\(w_1 = 100\\) g \\(= 0.100\\) kg.",
          "Moles of glucose \\(= \\dfrac{3.6}{180} = 0.02\\) mol; \\(m = \\dfrac{0.02}{0.100} = 0.2\\) mol kg⁻¹.",
          "\\(\\Delta T_b = K_b m = 0.52 \\times 0.2 = 0.104\\) K.",
          "Boiling point \\(= 373.15 + 0.104 = 373.254\\) K.",
        ],
        answer: "About 373.25 K",
      },
      selfCheckExample: {
        prompt: "A 0.1 molal solution of a non-volatile solute in benzene boils 0.253 K above pure benzene. Find \\(K_b\\) for benzene.",
        steps: ["\\(K_b = \\dfrac{\\Delta T_b}{m} = \\dfrac{0.253\\ \\text{K}}{0.1\\ \\text{mol kg}^{-1}}\\)."],
        answer: "2.53 K kg mol⁻¹",
      },
      practiceSet: [
        { prompt: "Define the molal elevation constant.", answer: "The elevation of boiling point when one mole of a non-volatile solute is dissolved in one kilogram of solvent" },
        { prompt: "1.2 g of a non-volatile solute in 50 g of water raises the boiling point by 0.208 K. Find its molar mass. (\\(K_b\\) = 0.52 K kg mol⁻¹)", answer: "\\(M_2 = \\dfrac{1000 \\times 0.52 \\times 1.2}{0.208 \\times 50} = 60\\) g mol⁻¹" },
        { prompt: "Give another name for the molal elevation constant.", answer: "Ebullioscopic constant (also the boiling point elevation constant)" },
      ],
      pyqExampleId: "07934a71-8a5f-477d-9798-491659e44947",
      traps: [
        {
          title: "Writing K mol kg⁻¹",
          body: "The molality is in the denominator, so its mol kg⁻¹ turns over: the unit of \\(K_b\\) is K kg mol⁻¹, with kg on top and mol below.",
        },
        {
          title: "The rise given as the boiling point",
          body: "\\(\\Delta T_b\\) is only the RISE. If the question asks where the solution boils, add it to the boiling point of the pure solvent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcso-kf-unit",
      name: "Depression of freezing point and the unit of Kf",
      intuition:
        "A liquid freezes when its vapour pressure matches that of its solid. A solution starts with a lower vapour pressure, so it has to be cooled further before the two match. This is why ethylene glycol in a car radiator stops the water freezing in winter.",
      definition:
        "- **Depression of freezing point:** \\(\\Delta T_f = T_f^0 - T_f\\), how far the freezing point drops once a non-volatile solute is added.\n" +
        "- For a dilute solution \\(\\Delta T_f = K_f m\\).\n" +
        "- \\(K_f\\) is the **freezing point depression constant, molal depression constant or cryoscopic constant**. Water 1.86, benzene 5.12 K kg mol⁻¹.\n" +
        "- **Its unit:** \\(K_f = \\dfrac{\\Delta T_f}{m}\\), so K kg mol⁻¹, the same as \\(K_b\\).\n" +
        "- **Molar mass:** \\(M_2 = \\dfrac{1000 \\times K_f \\times w_2}{\\Delta T_f \\times w_1}\\).",
      formula: {
        label: "Depression of freezing point",
        latex: "\\Delta T_f = K_f\\,m, \\qquad M_2 = \\frac{1000 \\times K_f \\times w_2}{\\Delta T_f \\times w_1}",
        symbols: [
          { symbol: "\\(T_f^0, T_f\\)", meaning: "freezing points of the pure solvent and of the solution" },
          { symbol: "\\(K_f\\)", meaning: "cryoscopic constant of the solvent, K kg mol⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "9.3 g of ethylene glycol (molar mass 62 g mol⁻¹) is dissolved in 300 g of water. At what temperature will this solution freeze? Take \\(K_f\\) of water as 1.86 K kg mol⁻¹ and its normal freezing point as 273.15 K.",
        steps: [
          "Given: \\(w_2 = 9.3\\) g, \\(M_2 = 62\\) g mol⁻¹, \\(w_1 = 300\\) g \\(= 0.300\\) kg.",
          "Moles of glycol \\(= \\dfrac{9.3}{62} = 0.15\\) mol; \\(m = \\dfrac{0.15}{0.300} = 0.5\\) mol kg⁻¹.",
          "\\(\\Delta T_f = K_f m = 1.86 \\times 0.5 = 0.93\\) K.",
          "Freezing point \\(= 273.15 - 0.93 = 272.22\\) K.",
        ],
        answer: "272.22 K",
      },
      selfCheckExample: {
        prompt: "2.56 g of a non-volatile solute in 80 g of benzene lowers its freezing point by 1.28 K. Find the molar mass of the solute. (\\(K_f\\) for benzene = 5.12 K kg mol⁻¹)",
        steps: ["\\(M_2 = \\dfrac{1000 \\times 5.12 \\times 2.56}{1.28 \\times 80} = \\dfrac{13107.2}{102.4}\\)."],
        answer: "128 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "Give another name for the molal depression constant.", answer: "Cryoscopic constant (also the freezing point depression constant)" },
        { prompt: "Why is ethylene glycol added to the water in a car radiator in cold places?", answer: "It lowers the freezing point of the water, so the water does not freeze" },
        { prompt: "For water, which is larger, \\(K_f\\) or \\(K_b\\)?", answer: "\\(K_f\\): 1.86 against 0.52 K kg mol⁻¹" },
      ],
      pyqExampleId: "fc7a49e0-485b-4f9c-81d2-a9b0c5496cb8",
      traps: [
        {
          title: "Ebullioscopic and cryoscopic swapped",
          body: "Cryoscopic goes with FREEZING (\\(K_f\\)); ebullioscopic goes with BOILING (\\(K_b\\)). Both constants have the same unit, K kg mol⁻¹.",
        },
        {
          title: "The 1000 dropped",
          body: "With the solvent's mass in grams, the molar mass formula needs the factor 1000. Leave it out and the answer is a thousand times too small.",
        },
      ],
    },
  ],
};
