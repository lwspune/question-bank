import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_GE_TECHNOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Green Energy Technologies",
  title: "Green Energy Technologies: Wind Turbines, Solar Cells and Solar Thermal Plants",
  oneLineDefinition:
    "Green energy comes from perpetual, clean sources; a wind turbine turns the kinetic energy of wind into electricity, solar photovoltaic cells turn sunlight directly into DC electricity, and a solar thermal plant uses concentrated sunlight to raise steam for a turbine.",
  whyItMatters:
    "21 questions, seven of them from board papers. The board asked the machine that turns the kinetic energy of wind into electricity (2024, as an MCQ and on a figure), the energy box between wind and electricity (2025), what a solar photovoltaic cell produces (2025) and the energy chain of a solar power plant (2026). On the older syllabus, 2017 asked what recycling is and why eco-friendly technology is needed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2ge-green",
      name: "Green energy and eco-friendly technology",
      intuition:
        "Green energy passes two tests: its source never runs out, and using it does not foul the air or leave dangerous waste. Sunlight and wind pass both; coal and uranium fail.",
      definition:
        "- Electricity from **water reservoirs, wind, sunlight and biofuels** avoids the problems of fossil and nuclear fuels. These sources are **never-ending (perpetual)**, and using them does **not cause environmental problems**.\n" +
        "- So electricity from them is **environment friendly**, and the energy is called **green energy**. Seeing the problems of coal, natural gas and nuclear fuels, the world is now heading **towards green energy**.\n" +
        "- **Eco-friendly technology is needed** because fossil fuels are limited and getting used up, and burning them pollutes the air (global warming, acid rain, respiratory disease), while nuclear fuels leave radioactive waste.\n" +
        "- **Older syllabus (board 2017):** recycling was asked. **Recycling** means collecting used material and processing it into a new, usable product, for example waste paper into new paper. The present book does not teach recycling, so give it little time.",
      table: {
        columns: ["Source of electricity", "Green energy?", "Why"],
        rows: [
          { cells: ["Sunlight", "Yes", "Perpetual; no fuel is burnt, so no air pollution"] },
          { cells: ["Wind", "Yes", "Perpetual and a clean source"] },
          { cells: ["Water reservoir", "Yes", "Perpetual; refilled in the rainy season; no combustion"] },
          { cells: ["Biofuels", "Yes", "The book lists them with the perpetual sources"] },
          { cells: ["Coal and natural gas", "No", "Limited reserves; burning them pollutes the air"] },
          { cells: ["Uranium and plutonium", "No", "Radioactive nuclear waste and risk of accidents"] },
        ],
      },
      selfCheckExample: {
        prompt: "What two conditions must an energy source meet for its energy to be called green energy?",
        steps: [
          "The source must not get used up.",
          "Using it must not cause pollution or the other environmental problems of fossil and nuclear fuels.",
        ],
        answer: "It must be perpetual, and its use must not harm the environment",
      },
      practiceSet: [
        { prompt: "Fill in the blank: Solar energy can be called ____ energy.", answer: "Green" },
        { prompt: "Give two examples of green energy sources.", answer: "Any two: water reservoirs, wind, sunlight, biofuels" },
        { prompt: "What is recycling? Give one example.", answer: "Turning used material into a new usable product, for example waste paper into new paper" },
      ],
      pyqExampleId: "c68c6daa-b9c5-4d91-b1b1-7745307a00bb",
      traps: [
        {
          title: "Green only because it is clean",
          body: "Green energy needs both points: the source is perpetual and its use is not harmful. An answer with one point is half an answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ge-turbine",
      name: "Turbines driven by wind and water",
      intuition:
        "Moving air and falling water both carry kinetic energy. Point either at the blades of a turbine and the turbine spins the generator.",
      definition:
        "- The **kinetic energy of wind** has long been used for **lifting water** and **driving flour mills**. It can also generate electricity.\n" +
        "- The machine that converts the kinetic energy of wind into electrical energy is the **wind turbine**. Its blades rotate when wind strikes them, and the turbine drives the generator.\n" +
        "- Energy chain of a wind generator: **kinetic energy in wind, kinetic energy in turbine, electric energy**.\n" +
        "- Wind is a **clean** source: no fuel is burnt.\n" +
        "- A **hydroelectric** plant works the same way with water: the **potential energy** of water stored in the dam becomes **kinetic energy** of flowing water, which drives the water turbine.",
      table: {
        columns: ["Wind turbine", "Blade length", "Capacity"],
        rows: [
          { cells: ["Home", "1.5 m", "2 kW"] },
          { cells: ["Wind farm", "50 m", "2000 kW"] },
          { cells: ["Offshore", "100 m", "6000 to 7000 kW"] },
        ],
      },
      selfCheckExample: {
        prompt: "How is the capacity of a wind turbine chosen for a site?",
        steps: ["Wind velocity is different at different places.", "A turbine of suitable capacity is selected for the wind velocity at the site."],
        answer: "According to the wind velocity available at the site",
      },
      practiceSet: [
        { prompt: "Which energy of water stored in a dam is used to generate electricity?", answer: "Potential energy" },
        { prompt: "Name two old uses of the kinetic energy of wind.", answer: "Lifting water and driving flour mills" },
        { prompt: "Which of the book's wind turbines has the longest blades?", answer: "The offshore wind turbine, with 100 m blades" },
      ],
      pyqExampleId: "e53b47e7-4017-4a98-a4b0-d14b3e19a0aa",
      traps: [
        {
          title: "Generator for wind turbine",
          body: "A generator alone does not take in wind. The whole machine that converts the kinetic energy of wind into electrical energy is the wind turbine.",
        },
        {
          title: "Kinetic energy of water in a dam",
          body: "Water standing in the dam has potential energy; it becomes kinetic energy only when it flows down to the turbine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2ge-pv",
      name: "Solar photovoltaic cells, panels and arrays",
      intuition:
        "A single solar cell gives a tiny voltage and a small current. Join cells in a line (series) to add voltages; join them side by side (parallel) to add currents. Build up enough and you can run a calculator or a power station.",
      definition:
        "- A **solar photovoltaic cell** converts solar radiation energy **directly into electrical energy**, without a generator and without electromagnetic induction. This is the **photovoltaic effect**. The electricity is **DC**.\n" +
        "- Solar cells are made of a **semiconductor** such as **silicon**. A silicon cell of 1 cm² gives about **30 mA at 0.5 V**; a cell of 100 cm² gives about 3 A at 0.5 V. The **potential difference does not depend on the area**.\n" +
        "- **Series:** potential differences **add**; the current stays that of one cell. **Parallel:** currents **add**; the potential difference stays that of one cell.\n" +
        "- 36 cells of 100 cm² in series make a **panel** of 18 V and 3 A. **Cells form a panel (module); panels in series form a string; strings in parallel form an array.** So any power from milliwatts (a solar calculator) to megawatts (a power station) can be built.\n" +
        "- A good solar cell has an **efficiency of about 15%**: 100 W of sunlight gives 15 W of electrical power.\n" +
        "- DC can run LED lights directly. Since sunlight is there only by day, energy is **stored in batteries**. An **inverter** converts DC into AC for most equipment. In a photovoltaic station: solar array, inverter and transformer, power grid.\n" +
        "- No fuel is burnt, so there is **no air pollution**; but solar cells generate electricity **only in the daytime**.",
      formula: {
        label: "Joining solar cells or panels",
        latex:
          "\\text{Series: } V = V_1 + V_2,\\ I = I_1 = I_2 \\qquad \\text{Parallel: } I = I_1 + I_2,\\ V = V_1 = V_2",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference of the combination, in volt" },
          { symbol: "\\(I\\)", meaning: "current from the combination, in ampere" },
          { symbol: "\\(V_1, V_2\\)", meaning: "potential differences of the single cells or panels" },
          { symbol: "\\(I_1, I_2\\)", meaning: "currents from the single cells or panels" },
        ],
      },
      authoredExample: {
        prompt:
          "Each solar panel gives 12 V and 2 A. How will you join panels to get 36 V and 8 A, and how many panels are needed?",
        steps: [
          "Given: one panel gives 12 V, 2 A. Required: 36 V, 8 A.",
          "Series adds potential difference: panels in one string \\(= \\dfrac{36\\ \\text{V}}{12\\ \\text{V}} = 3\\). The string gives 36 V and 2 A.",
          "Parallel adds current: strings needed \\(= \\dfrac{8\\ \\text{A}}{2\\ \\text{A}} = 4\\). Four strings in parallel give 8 A at 36 V.",
          "Total panels \\(= 3 \\times 4 = 12\\).",
        ],
        answer: "12 panels: 4 strings in parallel, each string of 3 panels in series",
      },
      selfCheckExample: {
        prompt: "A silicon solar cell of 1 cm² gives about 30 mA at 0.5 V. What current and potential difference does a cell of 50 cm² give?",
        steps: [
          "Current grows with area: \\(30\\ \\text{mA/cm}^2 \\times 50\\ \\text{cm}^2 = 1500\\ \\text{mA} = 1.5\\ \\text{A}\\).",
          "Potential difference does not depend on area, so it stays 0.5 V.",
        ],
        answer: "1.5 A at 0.5 V",
      },
      practiceSet: [
        {
          prompt: "A solar panel of 15% efficiency receives 400 W from solar radiation. What electrical power does it give?",
          answer: "\\(0.15 \\times 400\\ \\text{W} = 60\\ \\text{W}\\)",
        },
        {
          prompt: "Ten solar cells, each giving 0.5 V and 3 A, are joined in series. What are the potential difference and current?",
          answer: "5 V and 3 A",
        },
        { prompt: "Which device converts the DC from solar cells into AC?", answer: "An inverter" },
        { prompt: "Panels joined in series form a ____; these joined in parallel form a ____.", answer: "String; array" },
      ],
      pyqExampleId: "249d5313-6b76-4543-bf4b-f723d025e529",
      traps: [
        {
          title: "Bigger cell, bigger voltage",
          body: "A larger cell gives more current, but the potential difference of a solar cell does not depend on its area.",
        },
        {
          title: "Series adds current",
          body: "Series adds potential differences only; parallel adds currents only. Mixing them up gives the wrong number of panels.",
        },
        {
          title: "Solar cells give AC",
          body: "Solar cells give DC. An inverter is needed for equipment that runs on AC.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2ge-solarthermal",
      name: "The solar thermal power plant",
      intuition:
        "Use mirrors the way a magnifying glass focuses sunlight on paper. The focused heat boils water, and from there the plant works like any steam power plant.",
      definition:
        "- Sunlight makes electricity in **two ways**: directly in **photovoltaic cells**, or by first turning solar radiation into **thermal energy** that drives a turbine and generator.\n" +
        "- In a **solar thermal power plant**, many **reflectors (concentrators)** reflect and concentrate solar radiation on **absorbers**. There **solar energy becomes heat energy**.\n" +
        "- This heat raises **steam**, which drives the **steam turbine** and the **electric generator**. As in a coal plant, the steam is condensed and the water is pumped back.\n" +
        "- So the steps are: solar energy, thermal energy, kinetic energy in steam, kinetic energy in turbine, electrical energy.\n" +
        "- Thermal energy for power plants comes from **burning coal**, from **nuclear fission** and from **solar radiation**.",
      formula: {
        label: "Stages in a solar thermal power plant",
        latex:
          "\\text{Concentrators collect sunlight} \\rightarrow \\text{Absorber} \\rightarrow \\text{Steam turbine} \\rightarrow \\text{Electric generator} \\rightarrow \\text{Electric energy}",
      },
      authoredExample: {
        prompt: "How does solar thermal electricity generation differ from thermal electricity generation using coal?",
        steps: [
          "Same: in both, heat raises steam, the steam turns a turbine, and the turbine drives a generator.",
          "Different source of heat: coal burns in a boiler; in the solar plant, reflectors concentrate sunlight on absorbers.",
          "Different effect: burning coal releases gases and soot; sunlight is perpetual and nothing is burnt.",
        ],
        answer: "Only the source of heat differs: burning coal in a boiler, or concentrated sunlight on absorbers, which causes no combustion pollution",
      },
      selfCheckExample: {
        prompt: "In which part of a solar thermal power plant is solar energy converted into heat energy?",
        steps: ["Reflectors concentrate sunlight.", "The concentrated sunlight falls on the absorber, where it becomes heat."],
        answer: "The absorber",
      },
      practiceSet: [
        {
          prompt: "Name the two ways in which sunlight is used to generate electricity.",
          answer: "Directly in solar photovoltaic cells; by raising steam with concentrated sunlight in a solar thermal plant",
        },
        {
          prompt: "Which power plants, other than coal thermal plants, use thermal energy, and where does it come from?",
          answer: "Nuclear power plants (nuclear fission) and solar thermal power plants (solar radiation)",
        },
      ],
      pyqExampleId: "c7c408de-092b-4e93-a657-29caeb618ff8",
      traps: [
        {
          title: "Photovoltaic chain for a solar thermal plant",
          body: "A photovoltaic cell goes straight from solar energy to electrical energy. A solar thermal plant has the longer chain through thermal energy, steam and turbine.",
        },
        {
          title: "No labels on the schematic",
          body: "A schematic of a solar thermal plant earns its marks from labels: reflectors, absorber, steam, turbine, generator, condenser, cooling tower and power grid.",
        },
      ],
    },
  ],
};
