import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_ME_CONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conventional Sources of Energy",
  title: "Conventional Sources of Energy",
  oneLineDefinition:
    "Firewood, dung cake, coal, petroleum, natural gas and electricity are the long used sources of energy.",
  whyItMatters:
    "33 questions, the largest page. Board papers of 2022 to 2026 asked energy as a base of development, saving energy, coal, petroleum, natural gas, electricity as an index, power plant matches and map places.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxme-energy-need",
      name: "Energy as the base of development",
      intuition:
        "Cut the power for a day and watch: pumps stop, machines stop, trains stop and the computer at the bank goes dark.",
      definition:
        "- Energy is needed for all activities: cooking, light and heat, vehicles, machines.\n" +
        "- Every sector needs it: **agriculture, industry, transport, commercial and domestic**.\n" +
        "- Development plans since Independence needed more and more of it, so consumption keeps rising.\n" +
        "- In rural homes firewood and dung cakes meet over 70 per cent of energy needs. Forests are shrinking, and burning dung loses manure.",
      formula: {
        label: "Sector by sector",
        latex: "\\text{farm} + \\text{factory} + \\text{transport} + \\text{commerce} + \\text{home}",
      },
      authoredExample: {
        prompt: "Why is the use of firewood and dung cakes in villages being discouraged? (3 marks)",
        steps: [
          "Firewood is getting harder to find as forest area shrinks.",
          "Cutting wood for fuel puts more pressure on the forests that remain.",
          "Dung burnt as cake is valuable manure lost to the fields.",
        ],
        answer: "It harms forests and wastes manure.",
      },
      selfCheckExample: {
        prompt: "About how much of rural household energy comes from firewood and cattle dung cake?",
        steps: ["The book gives one estimate."],
        answer: "More than 70 per cent",
      },
      practiceSet: [
        { prompt: "Name two fuel minerals used to make energy, other than coal.", answer: "Petroleum and natural gas (uranium also counts)" },
        { prompt: "Which sector uses energy to run irrigation pumps?", answer: "Agriculture" },
      ],
      pyqExampleId: "22544fde-6070-4cfa-b478-a7c31d0b3a95",
      traps: [
        {
          title: "Saying energy is needed, with no example",
          body: "These answers ask for examples. Name a sector and say what energy does there in each point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-energy-saving",
      name: "Saving energy and reading a data table",
      intuition:
        "A unit you do not waste is a unit nobody has to make. It costs no coal and gives out no smoke.",
      definition:
        "- **Two planks of sustainable energy:** conservation and more renewable sources.\n" +
        "- India is one of the **least energy efficient** countries in the world.\n" +
        "- **As citizens:** use public transport, switch off electricity when not in use, use power saving devices, use non-conventional sources.\n" +
        "- **Why:** fossil fuels are limited and take millions of years to form, imports of oil and gas are costly, burning them pollutes.\n" +
        "- **For a table question:** test each statement against the figures. Drop any that the table cannot show.",
      formula: {
        label: "The slogan the board quotes",
        latex: "\\text{energy saved} = \\text{energy produced}",
      },
      authoredExample: {
        prompt: "Suggest five ways a school can save energy. (5 marks)",
        steps: [
          "Switch off fans and lights when a room is empty.",
          "Fit LED lamps and efficient appliances.",
          "Ask students to use school buses, cycle or walk rather than come by separate cars.",
          "Put up solar panels for part of the electricity and solar heaters in the hostel.",
          "Run a biogas plant on kitchen waste for cooking.",
        ],
        answer: "Cut waste first, then shift part of the demand to renewable sources.",
      },
      selfCheckExample: {
        prompt: "A table says a country's gas reserve is 600 units and it uses 20 units a year. For how many years will the gas last at this rate?",
        steps: ["Divide the reserve by the yearly use: 600 divided by 20 is 30."],
        answer: "30 years",
      },
      practiceSet: [
        { prompt: "What are the two planks of sustainable energy?", answer: "Energy conservation and increased use of renewable sources" },
        { prompt: "Give one way to save energy while travelling.", answer: "Use public transport or share a vehicle." },
      ],
      pyqExampleId: "9543f39d-2418-4886-aebf-5885085fba13",
      traps: [
        {
          title: "Picking a statement the table cannot prove",
          body: "Advice such as reuse or recycling may sound right but is not a reading of the figures. Crude oil burnt as fuel cannot be recycled.",
        },
        {
          title: "Only daily habits in a justify answer",
          body: "Add the reasons too: limited fuels, costly imports, pollution and future generations.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-coal",
      name: "Coal: types and distribution",
      intuition:
        "Swamp plants get buried. The deeper and longer they are pressed, the harder the coal and the better it burns.",
      definition:
        "- **Most abundant fossil fuel** in India, used for power, industry and homes.\n" +
        "- **Peat:** low carbon, high moisture, low heat. **Lignite:** soft brown coal with much moisture, at Neyveli (Tamil Nadu). **Bituminous:** buried deep, most popular commercially; high grade is metallurgical coal for blast furnaces. **Anthracite:** highest quality hard coal.\n" +
        "- **Gondwana coal** (over 200 million years): Damodar valley (Jharia, Raniganj, Bokaro), Godavari, Mahanadi, Son and Wardha valleys.\n" +
        "- **Tertiary coal** (about 55 million years): Meghalaya, Assam, Arunachal Pradesh, Nagaland.\n" +
        "- Coal is bulky and turns to ash, so heavy industry sits on or near coalfields.",
      formula: {
        label: "Rank by quality",
        latex: "\\text{peat} < \\text{lignite} < \\text{bituminous} < \\text{anthracite}",
      },
      authoredExample: {
        prompt: "Why are thermal power stations usually built close to coalfields? (2 marks)",
        steps: [
          "Coal is a bulky fuel and is costly to carry.",
          "On burning, much of its weight is lost as ash, so it is cheaper to use it near the mine and send the electricity away.",
        ],
        answer: "It is bulky and loses weight on use.",
      },
      selfCheckExample: {
        prompt: "Which type of coal is used for smelting iron in blast furnaces?",
        steps: ["It is a high grade of bituminous coal."],
        answer: "Metallurgical coal",
      },
      practiceSet: [
        { prompt: "Name two river valleys, other than the Damodar, that hold coal.", answer: "Godavari and Son (Mahanadi and Wardha also count)" },
        { prompt: "Which coal has the least heating capacity?", answer: "Peat" },
      ],
      pyqExampleId: "042543d9-6762-40a5-bb31-42f54af93df9",
      traps: [
        {
          title: "Gondwana and tertiary ages swapped",
          body: "Gondwana coal is the older one, a little over 200 million years. Tertiary coal is about 55 million years old.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-oil-gas",
      name: "Petroleum and natural gas",
      intuition:
        "Oil is trapped under an arch of rock that will not let it through. Gas, being lighter, sits above it.",
      definition:
        "- **Petroleum:** next to coal in India. Gives heat and light fuel, lubricants and raw materials; refineries are a **nodal industry** for synthetic textiles, fertiliser and chemicals.\n" +
        "- **Traps:** in tertiary rocks, in anticlines (upfolds) and fault traps between porous and non-porous rock.\n" +
        "- **Areas:** Mumbai High, Gujarat (Ankeleshwar), Assam, the oldest producer (Digboi, Naharkatiya, Moran-Hugrijan).\n" +
        "- **Natural gas:** clean, with low carbon dioxide. Used for power, industrial heat, chemicals and fertiliser, CNG for vehicles and PNG for kitchens.\n" +
        "- **Gas areas:** Mumbai High and allied fields, Cambay basin, Krishna-Godavari basin. The HVJ pipeline (Hazira-Vijaipur-Jagdishpur) was the first 1,700 km cross-country line.",
      formula: {
        label: "Order in the trap",
        latex: "\\text{gas (top)} \\rightarrow \\text{oil} \\rightarrow \\text{held by non-porous rock}",
      },
      authoredExample: {
        prompt: "How is petroleum trapped in a folded region? (3 marks)",
        steps: [
          "The rocks bend upward into an anticline or dome.",
          "Oil moves through a porous layer of limestone or sandstone and collects at the crest of the fold.",
          "Non-porous layers on either side stop it from rising or sinking further.",
        ],
        answer: "It collects at the top of an upfold, sealed by non-porous rock.",
      },
      selfCheckExample: {
        prompt: "Which is the most important oil field of Gujarat?",
        steps: ["The book names one field for Gujarat."],
        answer: "Ankeleshwar",
      },
      practiceSet: [
        { prompt: "What do CNG and PNG stand for in daily use?", answer: "Compressed natural gas for vehicles and piped natural gas for homes" },
        { prompt: "Name the pipeline that linked Mumbai High and Bassein gas with northern India.", answer: "The HVJ (Hazira-Vijaipur-Jagdishpur) pipeline" },
      ],
      pyqExampleId: "ee2a94f1-355f-4d0f-bc96-5be6b9e34652",
      traps: [
        {
          title: "Distribution left out",
          body: "When a question asks role and distribution, give both. Name the areas and at least one oil field.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-electricity",
      name: "Electricity and power plants",
      intuition:
        "Turn a wheel fast enough and you get current. Falling water can turn it, or steam from a coal fire.",
      definition:
        "- Its uses are so wide that **per capita consumption** of electricity is taken as an index of development.\n" +
        "- **Hydro:** fast water drives turbines. Renewable. Bhakra Nangal, Damodar Valley Corporation, Kopili Hydel Project.\n" +
        "- **Thermal:** coal, petroleum or natural gas drive turbines. Non-renewable and polluting.\n" +
        "- **Thermal plants to match:** Talcher (Odisha), Ramagundam (Telangana), Bhusawal (Maharashtra), Vijayawada (Andhra Pradesh).\n" +
        "- **Atomic plants to match:** Narora (Uttar Pradesh), Rawat Bhata (Rajasthan), Kakrapara (Gujarat), Tarapur (Maharashtra), Kaiga (Karnataka), Kalpakkam (Tamil Nadu).",
      formula: {
        label: "Two main ways",
        latex: "\\text{water} \\rightarrow \\text{hydro} \\qquad \\text{fossil fuel} \\rightarrow \\text{thermal}",
      },
      authoredExample: {
        prompt: "Compare hydro electricity with thermal electricity in three points. (3 marks)",
        steps: [
          "Hydro power uses running water; thermal power burns coal, petroleum or gas.",
          "Water is renewable; the fossil fuels are not.",
          "Burning fuels gives out smoke and gases, while water power does not.",
        ],
        answer: "Hydro is renewable and cleaner; thermal depends on fossil fuels.",
      },
      selfCheckExample: {
        prompt: "Name two multi-purpose projects that produce hydro electricity.",
        steps: ["The book lists three."],
        answer: "Bhakra Nangal and the Damodar Valley Corporation",
      },
      practiceSet: [
        { prompt: "In which state is the Kaiga atomic power plant?", answer: "Karnataka" },
        { prompt: "Is the electricity from a dam different to use from that of a coal plant?", answer: "No. Once generated it is the same." },
      ],
      pyqExampleId: "f8685bd1-baa4-4beb-b52d-a3ec60eb8409",
      traps: [
        {
          title: "Index of development not explained",
          body: "Say what per capita use is, then link it to industry, farms, homes and services.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxme-energy-map",
      name: "Energy places on the map",
      intuition:
        "Learn the places in pairs: the plant or field, and the state. Then fix the corner of the state.",
      definition:
        "- Map items come with a choice. Attempt only the number asked.\n" +
        "- The same paper may mix power plants with software parks, ports and airports.\n" +
        "- Atomic power plants are listed with atomic energy on the renewable page too.",
      table: {
        columns: ["Place", "What it is", "Where to mark", "Years asked"],
        rows: [
          { cells: ["Singrauli", "Thermal plant", "Where south eastern Uttar Pradesh meets Madhya Pradesh", "2022"], pyqExampleId: "8e016193-d78e-43cb-8912-e5d7b0c47ea1" },
          { cells: ["Ramagundam", "Thermal plant", "Northern Telangana, by the Godavari", "2022"] },
          { cells: ["Namrup", "Thermal plant", "Upper Assam", "2024"] },
          { cells: ["Talcher", "Coal mines", "Central Odisha", "2024"] },
          { cells: ["Naharkatiya", "Oil field", "Upper Assam", "2024"] },
          { cells: ["Narora", "Atomic plant", "Western Uttar Pradesh, on the Ganga", "2022, 2024"] },
          { cells: ["Tarapur or Kalpakkam", "Atomic plant", "Coast north of Mumbai, or coast south of Chennai", "2022"] },
          { cells: ["Mumbai, Pune, Bengaluru", "Software technology parks", "Western Maharashtra for two, south east Karnataka for the third", "2022"] },
          { cells: ["Delhi, Kolkata, Chennai, Hyderabad", "International airports", "At each city", "2022, and Chennai again in 2024"] },
          { cells: ["Kandla, Tuticorin", "Sea ports", "Gulf of Kachchh in Gujarat; south eastern coast of Tamil Nadu", "2024"] },
        ],
        caption: "Bailadila iron ore mines were also asked, in 2024.",
      },
      pyqExampleId: "8e016193-d78e-43cb-8912-e5d7b0c47ea1",
      selfCheckExample: {
        prompt: "In words, where would you mark the Rawat Bhata atomic power plant?",
        steps: ["It is in Rajasthan, near Kota."],
        answer: "In south eastern Rajasthan, near Kota",
      },
      practiceSet: [
        { prompt: "Which state holds Ankeleshwar oil field?", answer: "Gujarat" },
        { prompt: "Neyveli lignite is in which state?", answer: "Tamil Nadu" },
      ],
      traps: [
        {
          title: "Ramagundam and Ramgarh confused",
          body: "Ramagundam is the thermal plant in Telangana. Read the spelling on the question before marking.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxme-conv-nonconv",
      name: "Conventional against non-conventional",
      intuition:
        "Ask how long people have used it and whether it can run out.",
      definition:
        "- **Conventional:** firewood, cattle dung cake, coal, petroleum, natural gas, electricity (hydel and thermal).\n" +
        "- **Non-conventional:** solar, wind, tidal, geothermal, biogas, atomic energy.\n" +
        "- Energy minerals used as fuel are coal, petroleum and natural gas.",
      table: {
        columns: ["Point", "Conventional", "Non-conventional"],
        rows: [
          { cells: ["Use", "In common use for a long time", "Newer, still being expanded"] },
          { cells: ["Supply", "Fossil fuels are exhaustible", "Mostly renewable"], noteAmber: "The difference was asked twice in 2026.", pyqExampleId: "7e6c4ad7-9597-4020-a2cf-7ff180907ce3" },
          { cells: ["Pollution", "High for firewood and fossil fuels", "Much lower"] },
          { cells: ["Examples", "Coal, petroleum, firewood", "Solar, wind, biogas"] },
        ],
      },
      pyqExampleId: "7e6c4ad7-9597-4020-a2cf-7ff180907ce3",
      selfCheckExample: {
        prompt: "Is atomic energy a conventional or a non-conventional source?",
        steps: ["Check the book's list of non-conventional sources."],
        answer: "Non-conventional",
      },
      practiceSet: [
        { prompt: "Classify dung cake and tidal energy.", answer: "Dung cake is conventional; tidal energy is non-conventional." },
        { prompt: "Name the energy mineral in this list: mica, natural gas, copper.", answer: "Natural gas" },
      ],
      traps: [
        {
          title: "Hydel power put with the new sources",
          body: "Your book counts hydel electricity as conventional, though water is renewable.",
        },
      ],
    },
  ],
};
