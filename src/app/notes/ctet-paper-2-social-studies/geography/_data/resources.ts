import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Natural and Human Resources",
  title: "Natural and Human Resources",
  oneLineDefinition:
    "Anything that has a use is a resource; resources are natural, human made or human, and the papers test their types, how to conserve them, power resources, land and wildlife, and population.",
  whyItMatters:
    "14 questions, all from Paper II, from seven of the eight sittings: two from August 2023, eight from the four 2024 sittings and four from the 2026 sittings. The papers ask what makes a thing a resource, renewable and potential resources, common property, conservation and sustainable development, power resources, soil conservation and why species are endangered, and how to read a population pyramid or a statement about migration.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgere-types",
      name: "Resources, their types and conservation",
      intuition:
        "Water, a rickshaw, a textbook and a skilled farmer have one thing in common: each can be used to meet a need. That use is what makes each a resource.",
      definition:
        "- A **resource** is anything that can be used to satisfy a need. **Utility (usability)** is what makes an object or substance a resource, and its use gives it **value**. **Time and technology** can turn a substance into a resource (hydroelectricity turned fast-flowing water into one).\n" +
        "- **Natural resources** are taken from nature and used without much change: air, water, soil, minerals. They are **renewable** (renewed quickly, such as solar and wind energy) or **non-renewable** (a limited stock, such as coal, petroleum and natural gas).\n" +
        "- **Human made resources** are natural things changed by people: buildings, roads, machines, and technology itself. **People are a human resource**; education and health make them more valuable.\n" +
        "- **Potential resources** are those whose entire quantity may not be known and which are not being used at present, such as the uranium found in Ladakh. **Actual resources** are known in quantity and being used now.\n" +
        "- **Common property resources** (village grazing grounds, ponds, community forests) are open to every member of a community. They are held by the **community** or the **government**, never privately.\n" +
        "- **Resource conservation** is using resources carefully and giving them time to get renewed. **Sustainable development** is balancing the need to use resources with conserving them for the future. Each person helps by **reducing** consumption, **recycling** and **reusing** things.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["What makes a thing a resource", "Utility or usability"],
            pyqExampleId: "e0602bc3-29dd-4dae-a27e-366d80553798",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Resources to use more to save the environment", "Renewable resources"],
            pyqExampleId: "f381a079-ef32-4acf-b3ff-a9e946eec302",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Conservation and sustainable development", "Two separate definitions: both true, neither explains the other"],
            pyqExampleId: "08052ca4-d78a-46ca-bfba-eac676166f0c",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Owners of common property resources", "The community or the government"],
            pyqExampleId: "138c9a60-4a94-409f-804c-97e3ad606ae8",
            noteAmber: "Paper II, 14 December 2024: private companies is the wrong option.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Grandmother's home remedy for a cough has no price today. A company patents it and starts selling it. What has changed about the remedy as a resource?",
        steps: [
          "It was already a resource, because it had a use: it eased a cough.",
          "With time and new use, it has gained economic value as well.",
        ],
        answer: "It has always had utility; now it has economic value too",
      },
      practiceSet: [
        { prompt: "Is technology a natural, a human made or a human resource?", answer: "A human made resource" },
        { prompt: "Give one example of a non-renewable resource.", answer: "Any one of: coal, petroleum, natural gas." },
        { prompt: "What is improving the skills of people so that they can create more resources called?", answer: "Human resource development" },
        { prompt: "Is a village grazing ground a private or a common property resource?", answer: "A common property resource" },
      ],
      pyqExampleId: "a3e41f2f-0785-4fcc-9c9e-0ac8c0d26248",
      traps: [
        {
          title: "Using more is never sustainable",
          body: "Reducing, reusing and recycling support sustainable development. 'Increasing resource use' is the option to drop.",
        },
        {
          title: "Two definitions side by side",
          body: "When an Assertion defines conservation and a Reason defines sustainable development, both are true but the Reason does not explain the Assertion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgere-energy",
      name: "Power resources and an industrial city",
      intuition:
        "Coal and oil were stored up over millions of years and will run out. Sun, wind, water and tides keep coming back.",
      definition:
        "- **Conventional sources** have long been in use: firewood, the **fossil fuels** (coal, petroleum, natural gas) and **hydel power**. Fossil fuels are **non-renewable** and pollute the air when burnt.\n" +
        "- **Hydel power** comes from fast-flowing or falling water turning turbines. About **one-fourth of the world's electricity** is produced by hydel power.\n" +
        "- **Non-conventional sources** are renewable: **solar**, **wind** (non-polluting), **tidal** (from the rise and fall of the sea; inexhaustible), **geothermal**, **nuclear** and **biogas**.\n" +
        "- **Biogas** is made from organic waste such as dung and kitchen waste. It is mostly methane and carbon dioxide, both greenhouse gases.\n" +
        "- **Pittsburgh** was an important steel city of the USA. **Coal** was available **locally**; **iron ore** came from the mines of **Minnesota**, carried cheaply along the **Great Lakes** waterway.",
      table: {
        columns: ["Source or place", "Key fact"],
        rows: [
          {
            cells: ["Tidal energy", "Renewable; it does not run out"],
            pyqExampleId: "89ee2c09-dba5-4506-bf31-a99db1045d2e",
            noteAmber: "Paper II, August 2023: 'tidal energy is exhaustible' is the false statement.",
          },
          { cells: ["Solar and wind energy", "Renewable; wind is non-polluting"] },
          { cells: ["Coal, petroleum, natural gas", "Non-renewable fossil fuels"] },
          {
            cells: ["Pittsburgh steel", "Coal local; iron ore from Minnesota"],
            pyqExampleId: "8ed6b194-c40c-44c7-b158-3eb6b5da328f",
            noteAmber: "Paper II, 15 December 2024: the Reason swapped the two raw materials, so it is false.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A coastal village builds a plant that makes electricity as sea water flows in at high tide and out at low tide. Is this a renewable source? Will it run out?",
        steps: [
          "The plant uses tidal energy, from the regular rise and fall of the sea.",
          "Tides will go on as long as the Moon and Sun pull on the Earth's water.",
        ],
        answer: "Yes, it is renewable tidal energy, and it will not run out",
      },
      practiceSet: [
        { prompt: "Are coal and petroleum renewable or non-renewable?", answer: "Non-renewable" },
        { prompt: "From what is biogas made?", answer: "Organic waste such as dung and kitchen waste." },
        { prompt: "Which waterway carried iron ore to Pittsburgh?", answer: "The Great Lakes waterway" },
        { prompt: "Name two non-conventional sources of energy.", answer: "Any two of: solar, wind, tidal, geothermal, nuclear, biogas." },
      ],
      pyqExampleId: "b044e059-8731-4db6-98b4-683b2a0c99f9",
      traps: [
        {
          title: "Tides never run out",
          body: "Tidal energy is renewable and inexhaustible. An option calling it exhaustible is false.",
        },
        {
          title: "Check which raw material came from where",
          body: "For Pittsburgh, coal was local and iron ore came from Minnesota. A Reason that reverses them is false even if the Assertion is true.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgere-land",
      name: "Land, soil and wildlife",
      intuition:
        "Soil takes hundreds of years to form and can wash away in one season; a species can vanish for ever. Both need protecting.",
      definition:
        "- **Land use** is the use of land for farming, forests, mining, roads and buildings. Growing demands change land use, and **landslides, soil erosion and desertification** threaten the land.\n" +
        "- **Soil erosion and depletion** are the main threats to soil. **Over grazing**, deforestation and too many chemical fertilisers make them worse.\n" +
        "- **Soil conservation methods:** **mulching** (covering bare ground with organic matter), **contour barriers**, **rock dams**, **terrace farming** on slopes, **intercropping** (different crops in alternate rows), **contour ploughing** and **shelter belts** (rows of trees that break the wind).\n" +
        "- Many species have become **vulnerable or endangered**, and some are close to **extinction**. Causes: **deforestation, soil erosion, constructional activities, forest fires, tsunamis and landslides**, and **poaching** for skins, horns, tusks and feathers.\n" +
        "- They are protected in **national parks, wildlife sanctuaries and biosphere reserves**, and by laws against hunting and trade. **Afforestation** (planting trees) protects habitats.",
      table: {
        columns: ["Practice", "Effect on soil"],
        rows: [
          { cells: ["Mulching", "Protects bare soil; conserves it"] },
          { cells: ["Terrace farming", "Slows running water on slopes; conserves it"] },
          {
            cells: ["Intercropping", "Keeps the ground covered; conserves it"],
            pyqExampleId: "f16b5e8e-501b-46d5-b9ac-8cb9b2592acb",
            noteAmber: "Paper II, July 2024: over grazing is the odd one out.",
          },
          { cells: ["Over grazing", "Removes plant cover; causes erosion"] },
          { cells: ["Shelter belts", "Break the wind in dry and coastal areas; conserve soil"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "On a hill farm, rain washes the topsoil down the slope every monsoon. Suggest two methods from the book that would stop it.",
        steps: [
          "Running water on a slope carries soil away, so the water must be slowed.",
          "Terrace farming makes flat steps that hold water; contour ploughing makes furrows across the slope that act as barriers.",
        ],
        answer: "Terrace farming and contour ploughing (contour barriers also help)",
      },
      practiceSet: [
        { prompt: "What is mulching?", answer: "Covering the bare ground between plants with a layer of organic matter such as straw." },
        { prompt: "What are rows of trees planted in dry and coastal areas to break the wind called?", answer: "Shelter belts" },
        { prompt: "Why are animals poached?", answer: "For illegal trade in hides, skins, horns, tusks, nails and feathers." },
        { prompt: "Name two kinds of protected area for wildlife.", answer: "Any two of: national parks, wildlife sanctuaries, biosphere reserves." },
      ],
      pyqExampleId: "aa8d31c0-176f-4fce-8b15-5e4712b29e4b",
      traps: [
        {
          title: "Planting trees is not a threat",
          body: "Afforestation protects species. In a list of reasons for extinction, it is the one to leave out; landslides, construction and poaching stay in.",
        },
        {
          title: "Over grazing causes erosion",
          body: "Over grazing strips the plant cover and exposes the soil, so it is a cause of erosion, never a method to control it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgere-population",
      name: "Population: change, migration and pyramids",
      intuition:
        "A population pyramid is a picture of a country's ages: a wide bottom means many children, a wide top means many old people.",
      definition:
        "- **Population density** is the number of people living in one square kilometre. Population is spread **unevenly**: plains, river valleys and industrial cities are crowded; deserts, high mountains and very cold lands are thin.\n" +
        "- **Birth rate** is the number of live births per 1,000 people; **death rate** is the number of deaths per 1,000 people. Their difference is the **natural growth rate**.\n" +
        "- **Migration** also changes population size. **Emigrants** leave a country; **immigrants** arrive. The USA and Australia have grown by immigration; **Sudan** has lost people by emigration. International migration is mostly **from less developed to more developed nations**; within a country, from rural to urban areas.\n" +
        "- A **population pyramid** (age-sex pyramid) shows the number of males and females in each age group.\n" +
        "- **Kenya:** broad at the base and narrowing rapidly: high birth and death rates; many children are born but many die young and few live to old age.\n" +
        "- **India:** broad in the younger age groups because more infants now survive: many young people.\n" +
        "- **Japan:** **narrow at the base** because of **low birth rates**; **decreased death rates** let many people reach **old age** (longer life expectancy).",
      table: {
        columns: ["Pyramid shape", "Example", "What it shows"],
        rows: [
          { cells: ["Broad base, narrowing fast", "Kenya", "High birth and death rates"] },
          { cells: ["Broad in the young age groups", "India", "Death rates falling; many young people"] },
          { cells: ["Narrow base, wider higher up", "Japan", "Low birth rate, low death rate, long life"] },
          {
            cells: ["Statements on migration", "USA, Australia, Sudan", "Migration changes population size; mostly to more developed nations"],
            pyqExampleId: "59199b58-62e7-4ee2-8319-5b785f3aacf2",
            noteAmber: "Paper II, 1 March 2026: 'migration has no effect on population size' is the wrong statement.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a town of 50,000 people, 1,000 babies are born and 400 people die in a year. What are the birth rate and death rate per 1,000 people, and is the population growing naturally?",
        steps: [
          "Birth rate = 1,000 ÷ 50,000 × 1,000 = 20 per 1,000.",
          "Death rate = 400 ÷ 50,000 × 1,000 = 8 per 1,000.",
          "The birth rate is higher than the death rate, so the natural growth rate is 12 per 1,000 and the population grows.",
        ],
        answer: "Birth rate 20, death rate 8 per 1,000; yes, it grows",
      },
      practiceSet: [
        { prompt: "What do we call a person who leaves his country to live in another?", answer: "An emigrant" },
        { prompt: "Which country is the book's example of losing population by emigration?", answer: "Sudan" },
        { prompt: "What does the difference between birth rate and death rate give?", answer: "The natural growth rate" },
        { prompt: "A pyramid has a very broad base that narrows quickly. Which example country does it fit?", answer: "Kenya" },
      ],
      pyqExampleId: "3c143ce4-aac7-4c40-b7c7-af6853b131ef",
      traps: [
        {
          title: "A narrow base means few births, not many deaths",
          body: "Japan's narrow base comes from a low birth rate, and its wide upper part from falling death rates. High infant deaths belong to a broad-based pyramid like Kenya's.",
        },
        {
          title: "Migration does change numbers",
          body: "'Migration has no effect on population size' is false. Immigration grew the USA and Australia; emigration shrank Sudan.",
        },
      ],
    },
  ],
};
