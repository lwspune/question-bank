import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XIE_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Green Revolution and Farm Schemes",
  title: "Green Revolution and Farm Schemes",
  oneLineDefinition:
    "The colour revolutions and the farm product each raised, the national farm policies and the price fund with their years, and the crop insurance and organic farming schemes with the way their cost is shared.",
  whyItMatters:
    "Eight questions in the bank, three from the shifts of May 2026 and five from June. Six are MODERATE. Four of the eight ask a launch year, and the options are close years such as 2000, 2002, 2005 and 2007. The one HARD question asks the year of the oilseeds mission, which turns on the farm year running from July to June.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxieag-revolutions",
      name: "The colour revolutions",
      intuition:
        "Each colour stands for one farm product whose output jumped after a planned push. Learn the colour with its product and the questions answer themselves: gold for fruit, yellow for oilseeds, white for milk.",
      definition:
        "- **Green Revolution** (from the mid-1960s): **food grains**, mainly wheat and rice, through high-yielding seeds, irrigation and fertiliser. **M. S. Swaminathan** led it in India.\n" +
        "- **White Revolution**: **milk**, through **Operation Flood** (begun in **1970**) under **Verghese Kurien**.\n" +
        "- **Blue Revolution**: **fish** and fish farming.\n" +
        "- **Golden Revolution** (about **1991 to 2003**): **horticulture**, that is fruits, vegetables and honey, through planned investment.\n" +
        "- **Yellow Revolution**: **oilseeds** such as mustard and groundnut, through the **Technology Mission on Oilseeds**, set up in **May 1986**. Output rose from about 10.8 million tonnes in 1985-86 to about 18 million tonnes in 1988-89.\n" +
        "- **Silver Revolution**: **eggs** and poultry.\n\n" +
        "India's **agricultural year runs from July to June**, so a launch in May 1986 falls in the agricultural year **1985-86**.",
      table: {
        columns: ["Revolution", "Product", "Remember it by"],
        rows: [
          { cells: ["Green", "Food grains", "High-yielding seeds; M. S. Swaminathan"] },
          { cells: ["White", "Milk", "Operation Flood, 1970; Verghese Kurien"] },
          { cells: ["Blue", "Fish", "Fisheries and fish farming"] },
          { cells: ["Golden", "Fruits, vegetables, honey", "Horticulture, about 1991 to 2003"], pyqExampleId: "7936b324-a04a-44fb-a4db-f675882abca9" },
          { cells: ["Yellow", "Oilseeds", "Technology Mission on Oilseeds, 1986"] },
          { cells: ["Silver", "Eggs", "Poultry"] },
        ],
      },
      pyqExampleId: "7936b324-a04a-44fb-a4db-f675882abca9",
      selfCheckExample: {
        prompt: "Which colour revolution raised the output of mustard and groundnut, and which mission drove it?",
        steps: [
          "Mustard and groundnut are oilseeds.",
          "The oilseeds revolution is the Yellow Revolution, driven by the Technology Mission on Oilseeds of 1986.",
        ],
        answer: "The Yellow Revolution, through the Technology Mission on Oilseeds",
      },
      practiceSet: [
        { prompt: "Which revolution is linked with milk and Operation Flood?", answer: "The White Revolution" },
        { prompt: "Which revolution is about fish and fish farming?", answer: "The Blue Revolution" },
        { prompt: "Which revolution is about eggs and poultry?", answer: "The Silver Revolution" },
        { prompt: "India's agricultural year runs from which month to which?", answer: "From July to June" },
      ],
      traps: [
        {
          title: "Golden is horticulture",
          body: "The **Golden Revolution** is about fruits, vegetables and honey. Fish is the **Blue** Revolution, milk the **White** and food grains the **Green**.",
        },
        {
          title: "Yellow is oilseeds, not grain",
          body: "Mustard, groundnut and soybean are oilseeds, so they belong to the **Yellow Revolution**. The Green Revolution raised wheat and rice.",
        },
        {
          title: "Count the farm year from July",
          body: "A farm year such as 1985-86 runs from **July 1985 to June 1986**. So the oilseeds mission of **May 1986** belongs to **1985-86**, not to 1986-87.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxieag-policies",
      name: "Farm policies and the price fund",
      intuition:
        "Three national policies came within seven years, and RRB offers their years as decoys for one another. Fix the order once: farming in 2000, seeds in 2002, farmers in 2007.",
      definition:
        "- **National Agricultural Policy**, **July 2000**: farm growth of **over 4% a year**, food and nutrition security for a growing population, and better incomes for farmers.\n" +
        "- **National Seeds Policy**, **2002**: good-quality seed for farmers, with the seed sector opened to private and foreign firms.\n" +
        "- **National Policy for Farmers**, **2007**: the welfare and income of farmers, drawn from the report of the National Commission on Farmers chaired by **M. S. Swaminathan**.\n" +
        "- **Price Stabilisation Fund**, **2014-15**: money to buy and store perishables such as **onion, potato and pulses**, then release them to calm price swings. It began under the Department of Agriculture and moved to the **Department of Consumer Affairs** in **2016**.",
      table: {
        columns: ["Policy or fund", "Year", "Aim"],
        rows: [
          { cells: ["National Agricultural Policy", "2000", "Over 4% farm growth a year"], pyqExampleId: "20fce6c2-ac05-4df7-9591-01a74189adef" },
          { cells: ["National Seeds Policy", "2002", "Quality seed; private and foreign firms let in"], pyqExampleId: "688a6e2d-fb74-426f-84e7-4ed148df6e52" },
          { cells: ["National Policy for Farmers", "2007", "Farmers' welfare, from the Swaminathan Commission"] },
          { cells: ["Price Stabilisation Fund", "2014-15", "Calm the prices of onion, potato and pulses"], pyqExampleId: "ef2ab89f-ede6-4e93-ba46-b1756a45eaad" },
        ],
      },
      pyqExampleId: "20fce6c2-ac05-4df7-9591-01a74189adef",
      selfCheckExample: {
        prompt: "Put these in order of year: the National Policy for Farmers, the Price Stabilisation Fund and the National Seeds Policy.",
        steps: [
          "National Seeds Policy: 2002.",
          "National Policy for Farmers: 2007.",
          "Price Stabilisation Fund: 2014-15.",
        ],
        answer: "Seeds Policy (2002), then the Policy for Farmers (2007), then the Price Stabilisation Fund (2014-15)",
      },
      practiceSet: [
        { prompt: "What yearly growth rate for agriculture did the National Agricultural Policy aim at?", answer: "Over 4% a year" },
        { prompt: "Whose commission's report led to the National Policy for Farmers?", answer: "M. S. Swaminathan's National Commission on Farmers" },
        { prompt: "Which crops does the Price Stabilisation Fund mainly cover?", answer: "Perishables such as onion, potato and pulses" },
      ],
      traps: [
        {
          title: "2000, 2002 and 2007 are three different policies",
          body: "The **National Agricultural Policy** is **2000**, the **National Seeds Policy** is **2002** and the **National Policy for Farmers** is **2007**. Do not give one policy another's year.",
        },
        {
          title: "The price fund is not support pricing",
          body: "The **Price Stabilisation Fund** buys and releases stock to calm consumer prices. It does not fix a minimum support price for farmers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxieag-schemes",
      name: "Crop insurance, organic farming and how the cost is shared",
      intuition:
        "Two schemes, two jobs. PMFBY pays a farmer when a crop is lost; PKVY helps farmers grow without chemicals. The second is a centrally sponsored scheme, so RRB also asks how the Centre and the States split its cost.",
      definition:
        "**Pradhan Mantri Fasal Bima Yojana** (PMFBY), **2016**, a **crop insurance** scheme. Its aims:\n" +
        "- money for farmers who lose a crop to **natural calamities, pests or disease**;\n" +
        "- a **stable farm income**, so farmers stay in farming;\n" +
        "- **modern and new farm practices**;\n" +
        "- a steady **flow of credit** to farming.\n\n" +
        "A farmer pays a premium of **2%** of the sum insured for a kharif crop, **1.5%** for a rabi crop and **5%** for commercial and horticultural crops. **Minimum support price** is not part of it: the government announces MSP on the advice of the **Commission for Agricultural Costs and Prices** (CACP).\n\n" +
        "**Paramparagat Krishi Vikas Yojana** (PKVY), **2015**: **organic farming** by groups of farmers in clusters, under the **National Mission on Sustainable Agriculture**. Its cost is shared:\n" +
        "- most States: **Centre 60 : State 40**;\n" +
        "- **North-eastern and Himalayan States**: **90 : 10**;\n" +
        "- **Union Territories**: **100% by the Centre**.",
      table: {
        columns: ["Scheme or rule", "What to remember"],
        rows: [
          { cells: ["PMFBY, 2016", "Crop insurance for loss from calamity, pests or disease"], pyqExampleId: "05f9928c-ad42-4fdd-a359-6263f69a89ec" },
          { cells: ["PMFBY premium", "2% kharif, 1.5% rabi, 5% commercial and horticultural"] },
          { cells: ["Minimum support price", "Set on the CACP's advice; not part of PMFBY"] },
          { cells: ["PKVY, 2015", "Organic farming in clusters"] },
          { cells: ["PKVY share, most States", "Centre 60 : State 40"] },
          { cells: ["PKVY share, North-east and Himalayan States", "Centre 90 : State 10"], pyqExampleId: "516ac0e3-69fb-4ab3-84cb-3b719e5727d0" },
          { cells: ["PKVY share, Union Territories", "Centre pays all"] },
        ],
      },
      pyqExampleId: "516ac0e3-69fb-4ab3-84cb-3b719e5727d0",
      selfCheckExample: {
        prompt: "A PKVY organic cluster in Maharashtra costs ₹20 lakh. How much does the Centre pay and how much the State?",
        steps: [
          "Maharashtra is neither a North-eastern nor a Himalayan State, so the share is 60 : 40.",
          "Centre: \\(0.6 \\times 20 = 12\\) lakh. State: \\(0.4 \\times 20 = 8\\) lakh.",
        ],
        answer: "Centre ₹12 lakh, State ₹8 lakh",
      },
      practiceSet: [
        { prompt: "What premium does a farmer pay for a kharif crop under PMFBY?", answer: "2% of the sum insured" },
        { prompt: "On whose advice does the government announce minimum support prices?", answer: "The Commission for Agricultural Costs and Prices (CACP)" },
        { prompt: "Under PKVY, who pays for a cluster in a Union Territory?", answer: "The Centre pays all of it" },
      ],
      traps: [
        {
          title: "MSP is not crop insurance",
          body: "PMFBY pays for a **lost crop**. A **minimum support price** is a separate price policy set on the CACP's advice, so it is the odd one out among PMFBY's aims.",
        },
        {
          title: "90 : 10 is only for some States",
          body: "PKVY is shared **90 : 10** only in the **North-eastern and Himalayan States**. Most States share it **60 : 40**, and the Centre pays all in Union Territories.",
        },
        {
          title: "PKVY is organic farming",
          body: "Paramparagat Krishi Vikas Yojana promotes **organic farming**. It is not a crop insurance or an irrigation scheme.",
        },
      ],
    },
  ],
};
