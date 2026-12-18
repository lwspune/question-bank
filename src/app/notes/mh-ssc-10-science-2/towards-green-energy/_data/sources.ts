import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_GE_SOURCES_NOTE: SubtopicNote = {
  subtopicName: "Energy Sources",
  title: "Generating Electricity: Thermal, Nuclear and Natural Gas Power Plants",
  oneLineDefinition:
    "Most power plants spin a turbine that turns a generator, which makes electricity by electromagnetic induction; the plants differ in the energy source that drives the turbine: burning coal, nuclear fission or burning natural gas.",
  whyItMatters:
    "28 questions, eighteen of them from board papers between 2019 and 2026. The board asked the fuel of a thermal power plant and its problems (2022, 2024, 2025), the thermal flow chart (2025) and the energy chains of the thermal and nuclear plants (2026), nuclear fission (2019) and why it must be controlled (2023), the atomic power plant in Maharashtra (2024), the natural gas power plant (2019, 2022), carbon monoxide from incomplete combustion (2020), a table of forms of energy (2020) and three marked levels of a dam (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss2ge-generator",
      name: "Forms of energy, the turbine and the generator",
      intuition:
        "Energy keeps changing form. A power plant is a chain of such changes: some source pushes the blades of a turbine, the turbine spins a magnet inside a generator, and the generator gives out electricity.",
      definition:
        "- We need energy in different forms: **mechanical, chemical, sound, light and heat** energy. Energy can be **converted from one form to another**, and different sources give us the forms we need.\n" +
        "- Most power plants work on **electromagnetic induction**, found by **Michael Faraday**: whenever the **magnetic field around a conductor changes**, a **potential difference** is generated across the conductor.\n" +
        "- The field can be changed in two ways: the conductor is still and the **magnet rotates**, or the magnet is still and the **conductor moves**. A machine that makes electricity this way is an **electric generator**.\n" +
        "- A **turbine** has blades. When a flow of liquid or gas is directed on the blades, the **kinetic energy of the flow** rotates it. The turbine rotates the magnet in the generator.\n" +
        "- The type of power plant depends on the **energy source that rotates the turbine**, and the **design of the turbine is different** in different power plants (steam, hot gas, flowing water, wind).\n" +
        "- **Energy chains** in the book: thermal plant: chemical energy in coal, thermal energy, kinetic energy in steam, kinetic energy in turbine, electrical energy. Nuclear plant: the same chain but starting from nuclear energy. Natural gas plant: chemical energy in natural gas, kinetic energy from combustion, kinetic energy in turbine, electrical energy. Hydroelectric plant: potential energy in water, kinetic energy in flowing water, kinetic energy in turbine, electrical energy. Wind: kinetic energy in wind, kinetic energy in turbine, electric energy. A **solar photovoltaic cell** turns solar energy straight into electrical energy, with no generator.",
      formula: {
        label: "How a power plant makes electricity",
        latex:
          "\\text{Energy source} \\rightarrow \\text{Turbine} \\rightarrow \\text{Generator} \\rightarrow \\text{Electrical energy}",
      },
      authoredExample: {
        prompt:
          "Write the energy chain of a hydroelectric power plant and count how many energy conversions it has.",
        steps: [
          "Water stored in the dam has potential energy.",
          "Released water flows fast: potential energy becomes kinetic energy in flowing water (conversion 1).",
          "The flowing water rotates the turbine: kinetic energy in turbine (conversion 2).",
          "The turbine drives the generator: electrical energy (conversion 3).",
        ],
        answer:
          "Potential energy in water \\(\\rightarrow\\) Kinetic energy in flowing water \\(\\rightarrow\\) Kinetic energy in turbine \\(\\rightarrow\\) Electrical energy: three conversions",
      },
      selfCheckExample: {
        prompt: "State the principle on which an electric generator works.",
        steps: [
          "The principle is electromagnetic induction.",
          "When the magnetic field around a conductor changes, a potential difference is generated across the conductor.",
        ],
        answer: "Electromagnetic induction: a changing magnetic field around a conductor generates a potential difference across it",
      },
      practiceSet: [
        {
          prompt: "Name the two ways in which the magnetic field around a conductor can be changed.",
          answer: "Keep the conductor still and rotate the magnet, or keep the magnet still and move the conductor",
        },
        { prompt: "In a large power plant, what rotates the magnet of the generator?", answer: "The turbine" },
        {
          prompt: "Which way of generating electricity has the fewest energy conversions?",
          answer: "The solar photovoltaic cell: solar energy is converted directly into electrical energy",
        },
      ],
      pyqExampleId: "274fd769-dafd-45da-85bf-f565d286c97a",
      traps: [
        {
          title: "One turbine for all plants",
          body: "The turbine is driven by steam, hot gas, flowing water or wind, so its design is different in each type of power plant. Write this reason, not just the fact.",
        },
        {
          title: "Counting energy forms instead of conversions",
          body: "A chain of five energy forms has four conversions. Thermal and nuclear plants have the most steps; the solar photovoltaic cell has the fewest.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2ge-thermal",
      name: "The thermal power plant and its problems",
      intuition:
        "A thermal power plant is a giant kettle. Burning coal boils water, the high pressure steam spins a turbine, and the turbine spins the generator. The used steam is cooled back to water and sent round again.",
      definition:
        "- **Fuel: coal.** Coal is burnt and its thermal energy heats water in the **boiler**, making **steam of very high temperature and pressure**. The steam drives the **steam turbine**, which rotates the **generator**.\n" +
        "- The steam leaving the turbine is turned back into water in the **condenser** (cooled by water from the **cooling tower**) and the water is **re-circulated to the boiler**.\n" +
        "- A thermal power station has **two kinds of towers**: a very high **stack** that releases the combustion gases, and **cooling towers** that release heat as vapour and hot air.\n" +
        "- The **chemical energy** in coal becomes electrical energy in steps (figure 5.6 of the book).\n" +
        "- **Problems:** (1) burning coal gives **carbon dioxide, sulphur oxide and nitrogen oxide**, harmful to health; (2) **soot particles** cause serious respiratory problems; (3) the **reserves of coal are limited**, so coal will not always be available.\n" +
        "- Thermal power is the main way of making electricity today: coal gives **60 per cent of India's** electricity (41 per cent of the world's). **Chandrapur** (3340 MW) is a major thermal plant in Maharashtra.",
      formula: {
        label: "Energy transformation in a thermal power plant",
        latex:
          "\\text{Chemical energy in coal} \\rightarrow \\text{Thermal energy} \\rightarrow \\text{Kinetic energy in steam} \\rightarrow \\text{Kinetic energy in turbine} \\rightarrow \\text{Electrical energy}",
      },
      authoredExample: {
        prompt: "Say where in a thermal power plant each energy change takes place.",
        steps: [
          "Boiler: coal burns, so chemical energy becomes thermal energy.",
          "Boiler: the heat turns water into high pressure steam, so thermal energy becomes kinetic energy in steam.",
          "Steam turbine: the steam rotates the blades, giving kinetic energy in turbine.",
          "Generator: the rotating turbine turns the generator, giving electrical energy.",
        ],
        answer: "Boiler (two changes), steam turbine, generator",
      },
      selfCheckExample: {
        prompt: "Name the two kinds of towers seen at a thermal power station and what each releases.",
        steps: [
          "The very high tower is the stack: it releases the gases from burning coal.",
          "The cooling tower releases the heat taken from the steam, as vapour and hot air.",
        ],
        answer: "Stack (combustion gases) and cooling tower (vapour and hot air)",
      },
      practiceSet: [
        { prompt: "Where is the steam from the turbine turned back into water?", answer: "In the condenser" },
        {
          prompt: "Complete the flow chart: Fuel coal, boiler, ____, generator, electrical energy.",
          answer: "Steam turbine",
        },
        {
          prompt: "Which energy source gives the largest share of India's electricity?",
          answer: "Coal (thermal power), about 60 per cent",
        },
      ],
      pyqExampleId: "9cc3483a-a56c-40ac-bb9d-9bd2470c5f98",
      traps: [
        {
          title: "Chain starting from heat",
          body: "The thermal chain starts from chemical energy in coal, then thermal energy. Leaving out the first box loses a mark.",
        },
        {
          title: "Only one problem written",
          body: "When two problems are asked, give two different ones: air pollution by gases, soot and respiratory disease, or limited coal reserves.",
        },
        {
          title: "The condenser box",
          body: "The lower box of the thermal flow chart is the system for converting steam back to water. Its arrows go from the turbine and back to the boiler.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2ge-nuclear",
      name: "Nuclear fission and the nuclear power plant",
      intuition:
        "Splitting one uranium nucleus frees three neutrons, and each can split another nucleus. Left alone, the splitting multiplies like a rumour; in a power plant it is held to a steady, controlled pace.",
      definition:
        "- A nuclear power plant also uses a **steam turbine**, but the steam is raised by the energy released in the **fission of nuclei of Uranium or Plutonium**.\n" +
        "- **Fission:** a neutron strikes **Uranium-235**, which absorbs it and becomes **Uranium-236**. Uranium-236 is extremely unstable and breaks into **Barium and Krypton**, releasing **three neutrons and 200 MeV** of energy.\n" +
        "- The three neutrons split three more Uranium-235 nuclei, releasing more energy, and so on. This continuing fission is the **chain reaction**.\n" +
        "- In a nuclear power plant a **controlled chain reaction** releases thermal energy for making electricity. Each step multiplies the number of fissions, so an uncontrolled reaction would release energy far too fast to use safely.\n" +
        "- **Plus point:** no fossil fuel is burnt, so there is no air pollution.\n" +
        "- **Problems:** (1) the products of fission are **radioactive** and give harmful radiation; disposing of this **nuclear waste** safely is a big challenge; (2) an **accident** in a nuclear plant can be very fatal because harmful radiation may be released.\n" +
        "- Nuclear plants named in the book: Kudankulam, **Tarapur**, Ravatabhata and Kaiga.",
      formula: {
        label: "Fission of Uranium-235",
        latex:
          "\\text{U-235} + \\text{neutron} \\rightarrow \\text{U-236} \\rightarrow \\text{Ba} + \\text{Kr} + 3\\ \\text{neutrons} + 200\\ \\text{MeV}",
        symbols: [
          { symbol: "\\(\\text{U-235}\\)", meaning: "the uranium nucleus used as fuel" },
          { symbol: "\\(\\text{U-236}\\)", meaning: "the extremely unstable nucleus formed when U-235 absorbs a neutron" },
          { symbol: "\\(\\text{MeV}\\)", meaning: "mega electron volt, the unit of energy released in one fission" },
        ],
      },
      authoredExample: {
        prompt:
          "One neutron starts the fission of a Uranium-235 nucleus. Every fission frees three neutrons, and each of them splits one more nucleus. How many nuclei split in the third step, and how much energy do they release?",
        steps: [
          "Step 1: 1 nucleus splits and frees 3 neutrons.",
          "Step 2: these 3 neutrons split 3 nuclei, freeing \\(3 \\times 3 = 9\\) neutrons.",
          "Step 3: these 9 neutrons split 9 nuclei.",
          "Energy in step 3 = \\(9 \\times 200\\ \\text{MeV} = 1800\\ \\text{MeV}\\).",
        ],
        answer: "9 nuclei, releasing 1800 MeV",
      },
      selfCheckExample: {
        prompt: "Into which two elements does Uranium-236 break up during fission?",
        steps: ["Uranium-236 is extremely unstable.", "It splits into two lighter atoms, releasing neutrons and energy."],
        answer: "Barium and Krypton",
      },
      practiceSet: [
        { prompt: "Name the two nuclear fuels named in the book.", answer: "Uranium and Plutonium" },
        {
          prompt: "Write the energy chain of a nuclear power plant.",
          answer: "Nuclear energy \\(\\rightarrow\\) Thermal energy \\(\\rightarrow\\) Kinetic energy in steam \\(\\rightarrow\\) Kinetic energy in turbine \\(\\rightarrow\\) Electrical energy",
        },
        {
          prompt: "Give two problems of nuclear power generation.",
          answer: "Safe disposal of radioactive nuclear waste; a fatal accident can release harmful radiation",
        },
      ],
      pyqExampleId: "d13e5e0e-5e59-4485-a72e-9e7de4d9c195",
      traps: [
        {
          title: "Uranium-235 splits directly",
          body: "It first absorbs the neutron and becomes Uranium-236; Uranium-236 is what breaks into Barium and Krypton.",
        },
        {
          title: "Nuclear power called pollution free",
          body: "It gives no air pollution, but it is still not environment friendly because of radioactive waste and the risk of accidents.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ge-gas",
      name: "The natural gas power plant and pollution from burning fuels",
      intuition:
        "A natural gas plant skips the boiler: the hot gas from burning drives the turbine directly. It burns cleaner than coal, but every fuel that burns still sends something harmful into the air.",
      definition:
        "- In a **natural gas** power plant the turbine is run by **gas at very high temperature and pressure** made by burning natural gas.\n" +
        "- Its three main sections: a **compressor** pushes pressurised air into the **combustion chamber**, natural gas burns there, and the hot gas runs the **gas turbine**, which drives the **generator**.\n" +
        "- Energy chain: chemical energy in natural gas, kinetic energy generated by combustion, kinetic energy in turbine, electrical energy.\n" +
        "- It is better than a coal plant because its **efficiency is higher**, and natural gas **does not contain sulphur**, so burning it causes **less pollution**.\n" +
        "- **Anjanvel** in Maharashtra (2220 MW) is a natural gas power plant.\n" +
        "- Still, burning fossil fuels harms the environment, as the table shows, so coal and natural gas plants are **not environment friendly**.",
      table: {
        columns: ["What burning fuel gives out", "Harm it does"],
        rows: [
          {
            cells: ["Carbon monoxide, from incomplete combustion", "Adversely affects our health"],
            pyqExampleId: "0df6ae9d-db11-4025-8324-d5e2c58ac29d",
            noteAmber: "Board 2020 asked which gas incomplete combustion forms.",
          },
          { cells: ["More carbon dioxide in the air", "Affects the environment severely, for example global warming"] },
          { cells: ["Nitrogen dioxide, from coal, diesel and petrol", "Problems like acid rain"] },
          { cells: ["Sulphur oxide, from burning coal", "Harmful to health"] },
          { cells: ["Soot particles", "Air pollution and respiratory problems like asthma"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the gas from burning coal, diesel and petrol that leads to acid rain.",
        steps: ["Burning these fuels gives oxides of nitrogen.", "Nitrogen dioxide causes acid rain."],
        answer: "Nitrogen dioxide",
      },
      practiceSet: [
        {
          prompt: "Name the three main sections of a natural gas power plant.",
          answer: "Compressor for pressurised air, combustion chamber, gas turbine (which drives the generator)",
        },
        {
          prompt: "Write the energy chain of a natural gas power plant.",
          answer: "Chemical energy in natural gas \\(\\rightarrow\\) Kinetic energy generated by combustion \\(\\rightarrow\\) Kinetic energy in turbine \\(\\rightarrow\\) Electrical energy",
        },
        { prompt: "Which natural gas power plant in the book is in Maharashtra?", answer: "Anjanvel" },
      ],
      pyqExampleId: "565485be-861c-4768-90f0-59478f394137",
      traps: [
        {
          title: "A reason without the principle",
          body: "\"Natural gas is eco-friendly\" earns marks only with why: it has no sulphur, so it pollutes less, and the plant's efficiency is higher than a coal plant's.",
        },
        {
          title: "Carbon dioxide for incomplete combustion",
          body: "Incomplete combustion forms carbon monoxide. Carbon dioxide is linked to global warming.",
        },
      ],
    },
  ],
};
