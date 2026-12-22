import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_NR_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Natural Resources",
  title: "Soil, fuels, water and pollution",
  oneLineDefinition:
    "Natural resources are what nature gives us, such as soil, coal, petroleum and water; these notes cover how soil is built and what each type holds, what coal and petroleum give us, how wastewater is cleaned and rainwater saved, and how waste and chemicals pollute air, water and land.",
  whyItMatters:
    "15 questions, all from Paper II, from all eight sittings: three from August 2023, seven from the four 2024 sittings and five from the three 2026 sittings. The papers ask how sandy, clayey and loamy soils differ in water holding, air and drainage, what the A, B and C horizons are like, how coal forms and what coal and petroleum give for roads, what happens at each stage of wastewater treatment, why sewage must be treated and rainwater harvested, and what acid rain, nitrogen fixation, eutrophication and biomagnification mean.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2snrre-soil",
      name: "Soil types and soil horizons",
      intuition:
        "Big grains leave big gaps: air gets in and water runs straight through. Fine grains pack tight: water stays, air does not. Loam sits between the two and adds humus.",
      definition:
        "- **Sandy soil** has a greater proportion of **big particles**. They fit loosely, leaving large spaces: the soil is **well aerated**, light and dry, holds **little water** and lets water pass through (**percolate**) **fast**.\n" +
        "- **Clayey soil** has a greater proportion of **very fine particles**. They pack tightly, leaving little room for air: it is **poorly aerated**, heavy, **holds much water** and has the **lowest percolation** rate.\n" +
        "- **Loamy soil** is a mixture of **sand, clay and silt**, and it contains **humus**. Its water holding and drainage lie between the two, and it is the best soil for growing most plants.\n" +
        "- A vertical section through the soil shows layers called **horizons**:\n" +
        "- **A-horizon (topsoil)**: dark, **rich in humus** and minerals, **soft, porous** and holds more water; small plant roots and many living things are found here.\n" +
        "- **B-horizon**: **less humus** but **more minerals**; harder and **more compact**. Roots of bigger plants reach down into it.\n" +
        "- **C-horizon**: made of **small lumps of rock with cracks and crevices**. Below it lies the **bedrock**.",
      table: {
        columns: ["Soil", "Particles", "Water holding", "Air and drainage"],
        rows: [
          {
            cells: ["Sandy", "Mostly big particles, loosely packed", "Low", "Good aeration, fast percolation"],
            pyqExampleId: "98ba82e8-5eae-48a4-85e1-ccb7c8403565",
            noteAmber: "Paper II, 14 December 2024: low water holding goes with good aeration and a high percolation rate.",
          },
          { cells: ["Clayey", "Mostly very fine particles, tightly packed", "High", "Poor aeration, slowest percolation"] },
          { cells: ["Loamy", "Sand, clay and silt mixed, with humus", "Medium", "Between sandy and clayey"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Water is poured into two funnels of soil. In funnel P it drains through in a few seconds; in funnel Q it drips very slowly and the soil stays sticky. Which funnel has sandy soil and which clayey, and which soil has more air in it?",
        steps: [
          "Fast drainage means large spaces between big particles: P is sandy.",
          "Slow drainage and stickiness mean fine, tightly packed particles: Q is clayey.",
          "Large spaces also hold air, so the sandy soil in P is better aerated.",
        ],
        answer: "P sandy, Q clayey; the sandy soil has more air",
      },
      practiceSet: [
        { prompt: "Which soil is a mixture of sand, clay and silt and contains humus?", answer: "Loamy soil" },
        { prompt: "In which soil is the percolation rate lowest?", answer: "Clayey soil" },
        { prompt: "Which soil horizon is richest in humus?", answer: "The A-horizon (topsoil)" },
        { prompt: "What lies just below the C-horizon?", answer: "The bedrock" },
      ],
      pyqExampleId: "96081699-8fee-464c-b1b2-b62fd67619fc",
      traps: [
        {
          title: "Humus is in the topsoil",
          body: "Humus, which makes soil soft and porous, is in the A-horizon. The C-horizon is broken rock with little or no humus.",
        },
        {
          title: "Clay holds water but not air",
          body: "Clayey soil holds water well but is poorly aerated. A statement that clayey soil is better aerated than loam is false.",
        },
        {
          title: "Low water holding, high drainage",
          body: "A soil that holds little water is sandy: good aeration AND fast percolation. Do not pair low water holding with poor aeration.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2snrre-fuels",
      name: "Coal, petroleum and their products",
      intuition:
        "Coal is ancient forest pressed and baked underground; petroleum is ancient sea life cooked the same way. Both took millions of years, so what we burn now will not come back.",
      definition:
        "- **Coal** formed from **dead vegetation** buried deep under the earth millions of years ago. Under **high pressure and high temperature** it slowly turned into coal. This slow change of dead vegetation into coal is called **carbonisation**.\n" +
        "- **Petroleum** and **natural gas** formed from **organisms living in the sea**, which settled at the bottom and were covered with sand and clay.\n" +
        "- Coal, petroleum and natural gas are **fossil fuels**. They are **exhaustible**: limited in nature and used up by human use. Sunlight and air are inexhaustible.\n" +
        "- Processing coal gives **coke, coal tar and coal gas**. Refining petroleum gives LPG, petrol, kerosene, diesel, lubricating oil, paraffin wax and **bitumen**.\n" +
        "- **Coal tar** (from coal) was used for **metalling roads**; today **bitumen** (from petroleum) is used in its place. Both are thick, black liquids.",
      table: {
        columns: ["Product", "Obtained from", "Used for"],
        rows: [
          { cells: ["Coke", "Coal", "Making steel; extracting metals"] },
          { cells: ["Coal tar", "Coal", "Synthetic dyes, drugs, explosives, naphthalene balls; earlier, metalling roads"] },
          { cells: ["Coal gas", "Coal", "Fuel in industries"] },
          { cells: ["LPG", "Petroleum", "Cooking fuel"] },
          { cells: ["Diesel", "Petroleum", "Heavy motor vehicles, generators"] },
          { cells: ["Paraffin wax", "Petroleum", "Candles, ointments, vaseline"] },
          {
            cells: ["Bitumen", "Petroleum", "Road surfacing, paints"],
            pyqExampleId: "fb603313-80c5-4fa7-8cb6-9b834e99f54e",
            noteAmber: "Paper II, January 2024: bitumen from petroleum, coal tar from coal, in that order.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A factory needs an almost pure form of carbon to make steel, and a town needs a fuel for its gas stoves at home. Which product of coal and which product of petroleum suit them?",
        steps: [
          "The almost pure carbon obtained by processing coal is coke, used in making steel.",
          "The cooking gas obtained from petroleum is LPG.",
        ],
        answer: "Coke for the steel factory; LPG for the gas stoves",
      },
      practiceSet: [
        { prompt: "From what did petroleum form?", answer: "Organisms living in the sea, buried millions of years ago" },
        { prompt: "Name the three products obtained by processing coal.", answer: "Coke, coal tar and coal gas" },
        { prompt: "Which petroleum product is used to make candles?", answer: "Paraffin wax" },
        { prompt: "Is coal an exhaustible or an inexhaustible resource?", answer: "Exhaustible" },
      ],
      pyqExampleId: "1f02c0f8-859d-40d7-8d44-53ee51372ba2",
      traps: [
        {
          title: "Carbonisation, not oxidation",
          body: "The slow change of dead vegetation into coal is carbonisation, at high pressure AND high temperature. Oxidation is burning, a different process.",
        },
        {
          title: "Coal from plants, petroleum from the sea",
          body: "Petroleum and natural gas formed from sea organisms; coal formed from buried forests. Do not swap them.",
        },
        {
          title: "Charcoal is not a road material",
          body: "Charcoal is a solid made from wood. The two thick black liquids for roads are bitumen (petroleum) and coal tar (coal).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2snrre-water",
      name: "Wastewater, sewage and saving water",
      intuition:
        "Dirty water is cleaned in steps, from the biggest dirt to the smallest germs: first a screen, then settling, then air and bacteria, last a disinfectant. Rain that soaks into the ground is water saved for later.",
      definition:
        "- **Sewage** is wastewater from homes, industries, hospitals and offices, carrying dissolved and suspended impurities. It is a **liquid waste**. Untreated sewage spreads diseases such as cholera and typhoid, so it must be treated.\n" +
        "- At a **wastewater treatment plant** the water passes through these stages in order:\n" +
        "- **Bar screens** remove large objects such as rags, sticks, cans and plastic packets.\n" +
        "- A **grit and sand removal tank**: the speed of the incoming water is **decreased**, so sand, grit and pebbles settle down.\n" +
        "- A large tank (**clarifier**): solids such as faeces settle at the bottom as **sludge**, removed with a **scraper**; a **skimmer** removes floating oil and **grease**.\n" +
        "- **Air is pumped** into the clarified water so that aerobic bacteria grow and eat the remaining waste.\n" +
        "- The water is **disinfected** with chemicals such as **chlorine** and ozone, which kill germs. Chlorination does **not** remove nitrates and phosphates.\n" +
        "- **Rainwater harvesting** collects rainwater and lets it soak into the ground. It **recharges groundwater**, **reduces local flooding**, and the stored water can be used for irrigation.\n" +
        "- **Trees** let rainwater soak in. When forests are cut, **less water infiltrates**, more runs off the surface and **floods** follow.",
      table: {
        columns: ["Stage or practice", "What it does"],
        rows: [
          { cells: ["Bar screens", "Remove large objects"] },
          { cells: ["Grit and sand removal tank", "Slow the water so sand, grit and pebbles settle"] },
          { cells: ["Clarifier", "Sludge settles and is scraped out; a skimmer removes grease"] },
          { cells: ["Chlorination", "Kills germs (disinfection)"] },
          {
            cells: ["Treating sewage", "Prevents water-borne diseases; sewage is a liquid waste, not a solid one"],
            pyqExampleId: "f498f561-dce9-47b4-96e3-8ec4fb8fbebe",
            noteAmber: "Paper II, 7 February 2026: the Assertion is true, the Reason (sewage is a solid waste) false.",
          },
          {
            cells: ["Rainwater harvesting", "Recharges groundwater, reduces local flooding, water for irrigation"],
            pyqExampleId: "708784c9-d063-48d8-9a89-ff99d1c8e085",
            noteAmber: "Paper II, July 2024: it eases drainage problems, it does not create them.",
          },
          {
            cells: ["Keeping forests", "More rain soaks in, so less runoff and fewer floods"],
            pyqExampleId: "15f02e75-7c1a-403b-ae79-355d1d2aa9b2",
            noteAmber: "Paper II, 15 December 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "At a treatment plant, the water leaving the bar screens still carries fine sand and small stones. Which stage comes next, and how does it remove them?",
        steps: [
          "After the bar screens comes the grit and sand removal tank.",
          "There the speed of the water is lowered, so the heavier sand, grit and pebbles sink and settle.",
        ],
        answer: "The grit and sand removal tank, which slows the water so the sand and stones settle",
      },
      practiceSet: [
        { prompt: "What removes oil and grease floating in the clarifier?", answer: "A skimmer" },
        { prompt: "What is the settled solid waste in the clarifier called?", answer: "Sludge" },
        { prompt: "Why is chlorine added at the last stage of treatment?", answer: "To kill germs (disinfect the water)" },
        { prompt: "How does rainwater harvesting help the water table?", answer: "It recharges the groundwater." },
      ],
      pyqExampleId: "82bb95d8-912e-4f5f-ae19-c5c291fedb4b",
      traps: [
        {
          title: "Chlorine kills germs only",
          body: "Chlorination disinfects. It does not remove nitrates, phosphates or other dissolved salts.",
        },
        {
          title: "Sewage is a liquid waste",
          body: "Sewage is wastewater. A Reason calling it a solid waste is false even when the Assertion about treating it is true.",
        },
        {
          title: "Harvesting prevents problems",
          body: "Rainwater harvesting reduces flooding and recharges groundwater. 'It creates drainage problems' is the false statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2snrre-pollution",
      name: "Nitrogen, chemicals and pollution",
      intuition:
        "Air is full of nitrogen that plants cannot use until microbes or lightning fix it. Add too much of it back as fertiliser, or burn fuels, or spray pesticides, and the excess ends up in lakes, rain and food chains.",
      definition:
        "- **Nitrogen fixation**: changing **atmospheric nitrogen** into compounds plants can use. It is done by bacteria such as **Rhizobium** in the root nodules of pulses (legumes), by blue-green algae and by **lightning**.\n" +
        "- Other steps of the nitrogen cycle: **nitrification** (ammonia to nitrates by soil bacteria), **denitrification** (nitrogen compounds back to nitrogen gas) and the release of nitrogen from dead matter by decomposers.\n" +
        "- **Acid rain**: **sulphur dioxide** and **nitrogen oxides** (such as nitric oxide) from burning fuels dissolve in rain to form acids. Nitrogen and oxygen of the air do not cause it.\n" +
        "- **Excess fertilisers** washed into lakes feed a heavy growth of algae (**eutrophication**), which uses up the oxygen in the water. **Pesticides** that do not break down build up at each level of a food chain (**biomagnification**). **Soil erosion** is caused by cutting trees, overgrazing and bare land, not by fertilisers.\n" +
        "- **Biodegradable** waste (peels, paper, cotton) is broken down by microbes, quickly or in months; **non-biodegradable** waste such as plastic lasts for many years.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          {
            cells: ["Nitrogen fixation", "Atmospheric nitrogen changed into a form living things can use"],
            pyqExampleId: "3b94feab-89e4-4deb-ad98-ca50b8555dc6",
            noteAmber: "Paper II, August 2023: the other options describe denitrification, nitrification and decomposition.",
          },
          { cells: ["Nitrification", "Ammonia changed into nitrates by soil bacteria"] },
          {
            cells: ["Acid rain", "Sulphur dioxide and nitrogen oxides dissolved in rain"],
            pyqExampleId: "da0b203c-c724-404a-8d57-23ee31277ec8",
            noteAmber: "Paper II, January 2024.",
          },
          { cells: ["Eutrophication", "Excess nutrients in a lake cause heavy algal growth and loss of oxygen"] },
          { cells: ["Biomagnification", "A non-degradable pesticide builds up along a food chain"] },
          {
            cells: ["Decomposition order", "Banana peel fastest, then paper, cotton, silk; plastic takes several years"],
            pyqExampleId: "34456eec-95f2-4235-a22a-214546b86727",
            noteAmber: "Paper II, August 2023: match the slowest material to the longest time first.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Farmers grow gram (a pulse) in a field one season and need less nitrogen fertiliser for wheat in the next. Which process explains this, and who carries it out?",
        steps: [
          "Pulses carry bacteria in their root nodules.",
          "These bacteria (Rhizobium) change nitrogen from the air into compounds plants can use, enriching the soil.",
        ],
        answer: "Nitrogen fixation, by Rhizobium bacteria in the root nodules of the pulse",
      },
      practiceSet: [
        { prompt: "Name two gases that cause acid rain.", answer: "Sulphur dioxide and nitrogen oxides" },
        { prompt: "What is the change of ammonia into nitrates by soil bacteria called?", answer: "Nitrification" },
        { prompt: "Is a plastic bottle biodegradable?", answer: "No. It is non-biodegradable and lasts for many years." },
        { prompt: "Name a natural event that fixes atmospheric nitrogen.", answer: "Lightning" },
      ],
      pyqExampleId: "1f2b292d-fd55-4613-a125-8a58b83c65ee",
      traps: [
        {
          title: "Fixation starts from the air",
          body: "Nitrogen fixation begins with nitrogen gas of the atmosphere. Turning compounds back into gas is denitrification; ammonia to nitrates is nitrification.",
        },
        {
          title: "Fertilisers do not cause soil erosion",
          body: "Excess fertilisers and pesticides cause eutrophication and biomagnification. Soil erosion comes from losing plant cover.",
        },
        {
          title: "Ozone and oxygen are not acid-rain gases",
          body: "Only sulphur dioxide and the oxides of nitrogen make acid rain. Plain nitrogen and oxygen are the normal air.",
        },
      ],
    },
  ],
};
