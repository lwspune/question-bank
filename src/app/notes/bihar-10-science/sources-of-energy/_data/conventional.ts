import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_SE_CONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conventional Sources of Energy",
  title: "Conventional Sources: Fossil Fuels, Hydro Power and Biogas",
  oneLineDefinition:
    "Conventional sources are the ones we have used for a long time: coal, petroleum and natural gas (fossil fuels, which cannot be replaced), flowing water in dams, and biomass such as wood and cow dung, which can.",
  whyItMatters:
    "10 questions: two from 2024, six from 2025 and two from 2026. The MCQs ask for a clean fuel (2024), two non-renewable sources (2025), the type of source hydroelectricity is (2025), the main gas in biogas (2025), the main source of energy on earth (2026) and an example of a fossil fuel (2026). The written answers want non-renewable sources with examples (2024), a good source of energy and fossil fuels (2025), and the structure and working of a biogas plant (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsse-good-source",
      name: "What makes a good source of energy",
      intuition:
        "Think of choosing a fuel for a village kitchen. You want one that gives plenty of heat from a small amount, is easy to buy and carry, costs little and does not fill the house with smoke. Those four wishes are the test of a good source of energy.",
      definition:
        "- A **source of energy** is anything that can give us energy in a usable form, as heat, light or electricity.\n" +
        "- A **good source of energy** does a **large amount of work** for each unit of its mass or volume.\n" +
        "- It is **easily available**, and easy to **store and transport**.\n" +
        "- It is **economical** (cheap).\n" +
        "- It causes **little pollution** when used.\n" +
        "- The **sun** is the main source of energy on the earth. Plants store its energy as food; coal and petroleum are plants and animals of long ago; wind and the water cycle are driven by the sun's heat.\n" +
        "- A **clean fuel** burns almost fully and leaves little smoke or ash. **Natural gas** and **LPG** are clean; coal and wood give smoke and ash.",
      table: {
        columns: ["Quality", "Why it matters"],
        rows: [
          { cells: ["Large work per unit mass", "A small amount gives a lot of energy"] },
          { cells: ["Easy to store and carry", "It can be kept and taken where it is needed"] },
          { cells: ["Cheap and easily available", "Ordinary families can use it every day"] },
          { cells: ["Little pollution", "It does not harm health or the air"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is the cleaner fuel for a kitchen, wood or natural gas?", answer: "Natural gas" },
        { prompt: "Why is LPG called a clean fuel?", answer: "It burns almost completely and leaves very little smoke or ash" },
        { prompt: "From where do wind and flowing water get their energy in the end?", answer: "From the sun" },
      ],
      pyqExampleId: "0fce0bbc-aba0-47bb-92f5-5abeb97d1eaa",
      traps: [
        {
          title: "Coal or water as the main source",
          body: "Coal, water and air all get their energy from the sun in the end. When asked for the main source of energy on the earth, the answer is the sun (sunlight).",
        },
        {
          title: "Only one quality written",
          body: "\"Cheap\" alone is a thin answer. A good source of energy needs all four points: much work per unit mass, easy to store and carry, cheap, and little pollution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsse-renewable",
      name: "Renewable and non-renewable sources",
      intuition:
        "Rain fills a river again every monsoon, so a dam on it can keep making electricity. A coal mine, once emptied, stays empty: nature took millions of years to make that coal. That is the whole difference between renewable and non-renewable.",
      definition:
        "- A **renewable source** is replaced by nature in a short time and will not run out: **sunlight, wind, flowing water (hydro), biomass, biogas, tidal energy**.\n" +
        "- A **non-renewable source** took **millions of years** to form, its stock is **limited**, and it **cannot be replaced** once used: **coal, petroleum, natural gas**, and the uranium used for nuclear power.\n" +
        "- **Hydroelectricity:** water stored behind a high dam falls through pipes onto turbines at the bottom, which run generators. The **potential energy** of the stored water becomes **electrical energy**. Rain refills the dam, so hydroelectricity is **renewable**.\n" +
        "- Big dams have a cost: **land and villages are drowned**, people must be moved, and large forests are lost under the water.",
      table: {
        columns: ["Renewable", "Non-renewable"],
        rows: [
          { cells: ["Replaced by nature in a short time", "Takes millions of years to form"] },
          { cells: ["Will not run out", "Its stock is limited and is being used up"] },
          { cells: ["Sun, wind, flowing water, biogas", "Coal, petroleum, natural gas"] },
        ],
      },
      practiceSet: [
        { prompt: "Is wind energy renewable or non-renewable?", answer: "Renewable" },
        { prompt: "Name the form of energy stored in the water behind a dam.", answer: "Potential energy" },
        { prompt: "Give one problem caused by building a big dam.", answer: "Any one of: land and villages are drowned, people have to move, forests are lost" },
      ],
      pyqExampleId: "090042ad-a940-4295-ac38-a3649adb0a31",
      traps: [
        {
          title: "Biomass called non-renewable",
          body: "Gobar gas and biomass come from plants and animal waste, which are made again every year. They are renewable. Coal and petroleum are the non-renewable pair.",
        },
        {
          title: "Hydro power marked non-renewable",
          body: "A dam uses water that the rain brings back every year, so hydroelectricity is renewable, even though it is a conventional source.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsse-fossil-fuels",
      name: "Fossil fuels and the thermal power plant",
      intuition:
        "The coal in a mine was once a forest. The trees fell, were buried deep under mud and rock, and the heat and pressure there slowly changed them over millions of years. That is why coal is called a fossil fuel.",
      definition:
        "- **Fossil fuels** were formed over **millions of years** from the remains of **plants and animals** buried deep under the earth, by **heat and pressure**.\n" +
        "- Examples: **coal, petroleum** (and products from it, such as petrol, diesel and kerosene) and **natural gas**.\n" +
        "- They are **non-renewable**, and burning them gives **smoke**, **carbon dioxide** and oxides of **sulphur and nitrogen**.\n" +
        "- **Thermal power plant:** coal or oil is burnt to boil water into **steam**, and the steam turns a **turbine** that runs a **generator**. Many plants are built near coal or oil fields, because carrying electricity over wires is easier than carrying coal over the same distance.",
      table: {
        columns: ["Fossil fuel", "Its state", "A use"],
        rows: [
          { cells: ["Coal", "Solid", "Burnt in thermal power plants"] },
          { cells: ["Petroleum", "Liquid", "Petrol and diesel for vehicles"] },
          { cells: ["Natural gas", "Gas", "CNG for buses and cooking gas"] },
        ],
      },
      practiceSet: [
        { prompt: "Name a fossil fuel that is a gas.", answer: "Natural gas" },
        { prompt: "In a thermal power plant, what turns the turbine?", answer: "Steam, made by boiling water with the heat of burning coal or oil" },
        { prompt: "Why are many thermal power plants built near coal fields?", answer: "Sending electricity over wires is easier than carrying coal over a long distance" },
      ],
      pyqExampleId: "fd3a34ae-baca-42db-8de7-7ec4196ed586",
      traps: [
        {
          title: "\"Both\" missed in the options",
          body: "Coal and petroleum products are both fossil fuels. When an option reads \"both (A) and (B)\" and each part is a fossil fuel, that option is the answer.",
        },
        {
          title: "Fossil fuel defined without how it formed",
          body: "Say what it came from (buried plants and animals), how (heat and pressure deep in the earth) and how long it took (millions of years), then give examples.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsse-biogas",
      name: "Biogas and the biogas plant",
      intuition:
        "In a closed tank with no air, tiny bacteria slowly break down cow dung and give off a gas that burns with a blue flame. The village gets a cooking fuel and, as a bonus, good manure from what is left.",
      definition:
        "- **Biogas** (gobar gas) is made from **cow dung**, plant waste and other organic matter.\n" +
        "- It is made by **anaerobic** bacteria, which work **without oxygen**, inside a sealed tank.\n" +
        "- **Composition:** mainly **methane** (up to **75 per cent**), with **carbon dioxide**, **hydrogen** and **hydrogen sulphide**.\n" +
        "- **Parts of the plant:** a **mixing tank** where dung and water make a **slurry**; a dome-shaped **digester** of bricks below the ground; a **gas outlet with a valve** at the top of the dome; an **outlet tank** for the spent slurry.\n" +
        "- **Why it is a good fuel:** it burns **without smoke**, leaves **no residue**, gives much heat, and the spent slurry is a rich **manure** with nitrogen and phosphorus.",
      authoredExample: {
        prompt: "Write three advantages of a biogas plant for a village, and say why the digester is kept sealed.",
        steps: [
          "Advantage 1: biogas burns without smoke, so the kitchen stays clean and the cook's eyes and lungs are not harmed.",
          "Advantage 2: it leaves no ash or residue and gives much heat, so it is a good cooking and lighting fuel.",
          "Advantage 3: the slurry that comes out is a rich manure, and village waste is disposed of safely.",
          "Reason for the seal: the bacteria that make biogas are anaerobic, so they work only when there is no oxygen inside.",
        ],
        answer: "Smokeless fuel, no residue with good heat, manure from the slurry; sealed because the bacteria work without oxygen",
      },
      practiceSet: [
        { prompt: "Which gas makes up most of biogas?", answer: "Methane" },
        { prompt: "What is the mixture of cow dung and water fed into a biogas plant called?", answer: "Slurry" },
        { prompt: "What is the spent slurry of a biogas plant used for?", answer: "As manure in the fields" },
      ],
      pyqExampleId: "2d76f066-54a4-4d72-b64c-a4bf57c01717",
      traps: [
        {
          title: "Carbon dioxide picked as the main gas",
          body: "Biogas does contain carbon dioxide, but methane is the main component, up to 75 per cent. Methane is what burns.",
        },
        {
          title: "Working written with no structure",
          body: "\"Describe the structure and working\" has two parts. Name the parts first (mixing tank, digester, gas outlet with valve, outlet tank), then the working step by step, and draw a labelled diagram if you can.",
        },
      ],
    },
  ],
};
