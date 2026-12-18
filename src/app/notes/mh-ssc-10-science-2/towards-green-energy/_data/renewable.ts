import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_GE_RENEWABLE_NOTE: SubtopicNote = {
  subtopicName: "Renewable and Non-Renewable Energy",
  title: "Renewable Energy, Hydroelectricity and Wind",
  oneLineDefinition:
    "Coal, natural gas and nuclear fuels are limited and harm the environment, while water reservoirs, wind, sunlight and biofuels are perpetual and clean; hydroelectric and wind power are the two big renewable plants the book describes first.",
  whyItMatters:
    "15 questions, ten of them from board papers between 2019 and 2026. The board asked why hydroelectric, solar and wind energy are renewable (2024) and why nuclear energy is not environment friendly (2025), the advantages of hydroelectric power (2019, 2026), the capacity of Koyna (2023), Maharashtra's major hydroelectric plant and Srishailam (2026), the thermal plant's fuel and problems (2026), and the stages and limitations of a wind energy generator (2022).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2ge-reasons",
      name: "Renewable or not: the scientific reasons",
      intuition:
        "Coal took millions of years to form and is gone once burnt. Sunlight, wind and rain come back every day or every season. That one difference, plus the smoke and the radioactive waste, decides which energy is green.",
      definition:
        "- **Fossil fuels** (coal, crude oil, natural gas such as LPG and CNG) took **millions of years** to form, and their **reserves are limited**. At the present rate of use, the world's coal may last about **200 years** and natural gas about **200 to 300 years**.\n" +
        "- Electricity from **fossil fuels and nuclear fuels** (uranium, plutonium) is **not environment friendly**: burning fuels pollutes the air, and nuclear plants leave **radioactive waste** and carry the risk of **accidents**.\n" +
        "- **Water reservoirs, wind, sunlight and biofuels** are **never-ending (perpetual)** and do not cause these problems. Electricity from them is **environment friendly**, called **green energy**.\n" +
        "- The book calls the kinetic energy of flowing water or the potential energy in a water reservoir a **conventional** source of energy.\n" +
        "- Use of energy cannot be avoided, but it must be used **carefully and only in the required amount**.\n" +
        "- A scientific reason is answered as: the statement, the principle from the book, then the conclusion.",
      table: {
        columns: ["Statement", "Scientific reason"],
        rows: [
          {
            cells: [
              "Hydroelectric, solar and wind energy are called renewable",
              "Water reservoirs, sunlight and wind are perpetual: they are not used up, and the reservoir is refilled in the rainy season. So these sources can be used again and again",
            ],
            pyqExampleId: "5fcf2367-9aa8-47f0-9551-6aaeab8d399a",
            noteAmber: "Board 2024 asked this reason.",
          },
          {
            cells: [
              "Energy from nuclear fuels is not environment friendly",
              "Fission products are radioactive and give harmful radiation; safe disposal of this nuclear waste is a big challenge, and an accident can release harmful radiation",
            ],
            noteAmber: "Board 2025 asked this reason.",
          },
          {
            cells: [
              "Energy from fossil fuels is not green energy",
              "Burning them gives carbon dioxide, nitrogen dioxide, carbon monoxide and soot, causing global warming, acid rain and respiratory problems; and their reserves are limited",
            ],
          },
          {
            cells: [
              "Saving energy is the need of the hour",
              "Most electricity still comes from limited fossil fuels that pollute the air, so energy must be used carefully and only in the required amount",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "About how long will the world's coal reserves last at the present rate of use?",
        steps: ["Fossil fuel reserves are limited.", "The book gives an estimate for coal and for natural gas."],
        answer: "About 200 years",
      },
      practiceSet: [
        { prompt: "Name four sources the book calls perpetual.", answer: "Water reservoirs, wind, sunlight and biofuels" },
        { prompt: "What is energy generated from perpetual, non-polluting sources called?", answer: "Green energy" },
        { prompt: "Name two fuels used in plants that are not environment friendly.", answer: "Any two: coal, natural gas, uranium, plutonium" },
      ],
      pyqExampleId: "5d82e278-1160-4eee-a135-7cc96eed38bb",
      traps: [
        {
          title: "Renewable means cheap",
          body: "Renewable means the source is never-ending and not used up. Say that, then add that it does not pollute.",
        },
        {
          title: "Natural gas counted as green",
          body: "A natural gas plant pollutes less than a coal plant, but natural gas is a limited fossil fuel, so its energy is not green energy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ge-hydro",
      name: "Hydroelectric power: advantages, problems and plants",
      intuition:
        "Water held high behind a dam is stored energy. Let it rush down a pipe and it spins a turbine at the bottom. No fuel burns, but the lake behind the dam can drown villages and forests.",
      definition:
        "- In a **hydroelectric power plant** the **potential energy** of water stored in a dam becomes **kinetic energy** of flowing water. Fast flowing water is brought through the **penstock** to the **turbine at the bottom of the dam**, and the turbine drives the generator.\n" +
        "- Water is taken from **about the middle of the dam's height** (point B in the book's figure). Only the water above the intake can flow out to the turbine.\n" +
        "- Energy chain: potential energy in water, kinetic energy in flowing water, kinetic energy in turbine, electrical energy.\n" +
        "- **Advantages:** (1) no fuel is burnt, so there is **no pollution from combustion**; (2) with enough water stored, electricity can be made **as and when necessary**; (3) the reservoir is **replenished in the rainy season**, so generation is **uninterrupted**.\n" +
        "- **Problems:** (1) **back-water** of the dam may **submerge villages or towns**, forcing people to move and needing rehabilitation, and may submerge **forests and fertile land**; (2) blocking the river may harm the **living world in the river**.\n" +
        "- So it has always been **debated** whether hydroelectricity is environment friendly. Give both sides in an opinion answer.",
      table: {
        columns: ["Hydroelectric plant", "State", "Capacity (MW)"],
        rows: [
          { cells: ["Tehri", "Uttarakhand", "2400"] },
          {
            cells: ["Koyana", "Maharashtra", "1960"],
            pyqExampleId: "e29ef241-970e-44f8-9912-3fb9c3207551",
            noteAmber: "Board 2023 asked Koyna's capacity; board 2026 asked where Maharashtra's major hydroelectric plant is.",
          },
          {
            cells: ["Srishailam", "Andhra Pradesh", "1670"],
            pyqExampleId: "b5eb060e-97ee-45bf-ab67-c9f47c5259be",
            noteAmber: "Board 2026 asked which kind of plant Srishailam has.",
          },
          { cells: ["Nathpa Zakri", "Himachal Pradesh", "1500"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why has it always been debated whether hydroelectricity is environment friendly?",
        steps: [
          "For: no fuel is burnt, so there is no air pollution from combustion.",
          "Against: people are forced to move, forests and fertile land are submerged, and life in the river is harmed.",
        ],
        answer: "It causes no combustion pollution, but it displaces people, drowns forests and land, and harms river life",
      },
      practiceSet: [
        {
          prompt: "Write the energy chain of a hydroelectric power plant.",
          answer: "Potential energy in water \\(\\rightarrow\\) Kinetic energy in flowing water \\(\\rightarrow\\) Kinetic energy in turbine \\(\\rightarrow\\) Electrical energy",
        },
        {
          prompt: "Write two problems associated with hydroelectric power plants.",
          answer: "Back-water submerges villages, towns, forests and fertile land, causing rehabilitation problems; blocking the river harms living things in it",
        },
        { prompt: "Which is the largest hydroelectric plant in the book's table, and where is it?", answer: "Tehri, Uttarakhand (2400 MW)" },
      ],
      pyqExampleId: "3bd93756-b665-40f5-b178-a61424a65d13",
      traps: [
        {
          title: "Koyana and Tarapur mixed up",
          body: "Koyana is Maharashtra's major hydroelectric plant (1960 MW); Tarapur is a nuclear plant and Chandrapur a thermal plant.",
        },
        {
          title: "The whole reservoir at point B",
          body: "With the intake at point B, only the water above B can flow to the turbine, so only its potential energy becomes kinetic energy.",
        },
        {
          title: "A one-sided opinion",
          body: "An opinion on whether hydroelectricity is environment friendly needs both the advantage (no combustion) and the problems (displacement, submerged land, river life).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2ge-windstages",
      name: "Wind energy generator: stages and limitation",
      intuition:
        "A windmill's big blades turn slowly; a gear box makes the generator's shaft spin fast. It is clean power, but only where the wind blows strongly enough.",
      definition:
        "- The machine that converts the **kinetic energy of wind** into electrical energy is the **wind turbine**. The wind strikes the **blades** and rotates them.\n" +
        "- The axle of the turbine is connected to the **generator through a gear box**. The gear box **increases the rotations per unit time**.\n" +
        "- Wind turbines from **less than 1 kW to about 7 MW** are available; the capacity is chosen to suit the **wind velocity** at the site, which depends on geographical factors.\n" +
        "- Wind velocity is usually high on **sea shores**, so sea shores suit wind turbines.\n" +
        "- **Wind energy is a clean source**, but the wind velocity needed is **not available everywhere**. So the use of wind energy is **limited**.",
      formula: {
        label: "Stages in an electric generator using wind energy",
        latex:
          "\\text{Wind with required velocity} \\rightarrow \\text{Wind turbine with large fins} \\rightarrow \\text{Generator} \\rightarrow \\text{Electrical energy}",
      },
      authoredExample: {
        prompt: "What is the function of the gear box in a wind turbine?",
        steps: [
          "The blades of a wind turbine turn the axle of the turbine.",
          "The axle is connected to the generator through the gear box.",
          "The gear box increases the number of rotations per unit time given to the generator.",
        ],
        answer: "It increases the rotations per unit time of the generator",
      },
      selfCheckExample: {
        prompt: "Where is wind velocity usually high enough for wind turbines?",
        steps: ["Wind velocity depends on geographical factors.", "The book names the sites where it is usually high."],
        answer: "On sea shores",
      },
      practiceSet: [
        {
          prompt: "Complete the stages: Wind with required velocity, ____, Generator, Electrical energy.",
          answer: "Wind turbine with large fins",
        },
        { prompt: "What range of wind turbine capacities is commercially available?", answer: "From less than 1 kW to about 7 MW" },
      ],
      pyqExampleId: "7eece8ef-f2b2-4f7b-bd2b-97efa3788aad",
      traps: [
        {
          title: "Stages chart filled with energy forms",
          body: "The stages chart has the parts: wind with required velocity, wind turbine with large fins, generator, electrical energy. The energy chart is a different one: kinetic energy in wind, kinetic energy in turbine, electric energy.",
        },
        {
          title: "Wind called unlimited",
          body: "Wind never runs out, but the needed wind velocity is not available everywhere; that is the book's limitation of wind energy.",
        },
      ],
    },
  ],
};
