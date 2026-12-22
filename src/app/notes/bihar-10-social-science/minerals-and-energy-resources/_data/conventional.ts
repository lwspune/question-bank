import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_ME_CONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conventional Sources of Energy",
  title: "Conventional Sources of Energy",
  oneLineDefinition:
    "Conventional energy comes from firewood, dung cake, coal, petroleum, natural gas and electricity (hydel and thermal); coal is India's main source and petroleum the next.",
  whyItMatters:
    "9 questions, the most of any page: five from 2025 and four from 2026. The MCQs ask the best coal, the oldest refinery, the first hydel plant, what natural gas is found with and the top oil producer; the written answers asked about Gondwana coal fields and India's power resources (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxme-coal",
      name: "Kinds of coal and where India has it",
      intuition:
        "Coal is plant matter pressed under the earth. The deeper and longer it was buried, the harder it became and the better it burns. So the grades run from soft, wet peat at the bottom to hard, shiny anthracite at the top.",
      definition:
        "- Coal forms by the compression of plant material over millions of years. Its form depends on how much it was pressed and how deep and long it was buried.\n" +
        "- India has coal of two ages: **Gondwana** coal, a little over 200 million years old, and **tertiary** coal, only about 55 million years old.\n" +
        "- Gondwana coal, which is metallurgical coal, lies mainly in the **Damodar valley** (West Bengal and Jharkhand): Jharia, Raniganj and Bokaro are important coalfields. The Godavari, Mahanadi, Son and Wardha valleys also have coal.\n" +
        "- Tertiary coal is found in Meghalaya, Assam, Arunachal Pradesh and Nagaland.\n" +
        "- Coal is bulky and loses weight as ash, so heavy industries and thermal power stations are set up on or near coalfields.",
      table: {
        columns: ["Grade", "What it is like", "Where or use"],
        rows: [
          { cells: ["Peat", "Low carbon, high moisture, low heating capacity", "From decaying plants in swamps"] },
          { cells: ["Lignite", "Low grade brown coal, soft, high moisture", "Neyveli in Tamil Nadu; used for electricity"] },
          {
            cells: ["Bituminous", "Buried deep at higher temperature", "Most popular in commercial use; high grade kind is metallurgical coal for blast furnaces"],
          },
          {
            cells: ["Anthracite", "Highest quality hard coal", "The best coal"],
            noteAmber: "Board 2025 and 2026 asked which coal is the best: anthracite.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Where is tertiary coal found in India, and how old is it?",
        steps: [
          "Tertiary coal is about 55 million years old.",
          "It occurs in the north-eastern states of Meghalaya, Assam, Arunachal Pradesh and Nagaland.",
        ],
        answer: "In Meghalaya, Assam, Arunachal Pradesh and Nagaland; it is about 55 million years old.",
      },
      practiceSet: [
        { prompt: "Which coal is called brown coal?", answer: "Lignite" },
        { prompt: "Where are the main lignite reserves of India?", answer: "Neyveli in Tamil Nadu" },
        {
          prompt: "Why are thermal power stations built on or near coalfields?",
          answer: "Coal is bulky and loses weight as it turns to ash, so it is cheaper to use it near the mine.",
        },
      ],
      pyqExampleId: "f89dcb2c-75af-4b7d-82f9-625f0d19048d",
      traps: [
        {
          title: "Lignite as the best coal",
          body: "Lignite is low grade brown coal. Anthracite is the highest quality hard coal, and peat is the lowest grade.",
        },
        {
          title: "Gondwana coal in the north-east",
          body: "Gondwana coal lies in the peninsular river valleys (Damodar, Mahanadi, Son, Godavari, Wardha). The north-eastern states have the younger tertiary coal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxme-oil-gas",
      name: "Petroleum and natural gas",
      intuition:
        "Oil and gas are trapped in porous rock like water in a sponge, held in by tight rock above and below. Gas is lighter, so it sits on top of the oil. That is why the two are usually found together.",
      definition:
        "- **Petroleum** (mineral oil) is India's next major energy source after coal. It gives fuel for heat and light, lubricants for machines and raw material for many industries. Refineries are a **nodal industry** for synthetic textiles, fertilisers and chemicals.\n" +
        "- Most petroleum in India lies in **anticlines and fault traps** in rocks of the tertiary age. The oil-bearing layer is porous limestone or sandstone, held by non-porous layers.\n" +
        "- Major producing areas: **Mumbai High, Gujarat and Assam**. Ankleshwar is Gujarat's most important field. **Assam is the oldest oil-producing state**, with Digboi, Naharkatiya and Moran-Hugrijan.\n" +
        "- India's oldest refinery is at **Digboi** in Assam (1901), in the old Dibrugarh district.\n" +
        "- India has 23 refineries: 18 in the public sector, 3 private and 2 joint ventures.\n" +
        "- The **United States** is the world's largest producer of mineral oil.\n" +
        "- **Natural gas** is found with petroleum and comes out when crude oil is brought up. Main reserves: Mumbai High and the Cambay basin on the west coast, and the **Krishna-Godavari basin** on the east coast. It is used for power, industry, fertilisers, as CNG for vehicles and PNG for cooking.\n" +
        "- The Hazira-Vijaipur-Jagdishpur (HVJ) pipeline, 1,700 km long and built by GAIL, was the first cross-country gas pipeline.",
      table: {
        columns: ["Fact asked", "Answer"],
        rows: [
          {
            cells: ["Natural gas is found with", "Petroleum"],
            noteAmber: "Board 2025 asked this as an MCQ.",
          },
          { cells: ["Oldest oil-producing state", "Assam"] },
          { cells: ["Oldest refinery", "Digboi, Assam (old Dibrugarh district)"] },
          { cells: ["Public sector refineries", "18 of India's 23"] },
          { cells: ["Leading producer of mineral oil in the world", "United States of America"] },
          { cells: ["Most important oil field of Gujarat", "Ankleshwar"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are petroleum refineries called a nodal industry?",
        steps: [
          "A refinery gives raw materials to many other industries.",
          "Synthetic textiles, fertilisers and many chemical industries grow around it.",
        ],
        answer: "Because synthetic textile, fertiliser and chemical industries depend on the products of refineries.",
      },
      practiceSet: [
        { prompt: "Name the gas field on the east coast of India.", answer: "The Krishna-Godavari basin" },
        { prompt: "In which kind of rock structures is most of India's petroleum trapped?", answer: "Anticlines and fault traps in rocks of the tertiary age" },
        { prompt: "Which company built the HVJ gas pipeline?", answer: "GAIL (India)" },
      ],
      pyqExampleId: "b15f708b-5454-4fd7-8103-02d1ec50b58b",
      traps: [
        {
          title: "Bombay High as a refinery",
          body: "Mumbai High (Bombay High) is an offshore oil field, not a refinery. The oldest refinery is at Digboi in Assam.",
        },
        {
          title: "Barauni as the oldest refinery",
          body: "Barauni in Bihar is a well-known public sector refinery, but it is not the oldest. Digboi in Assam is.",
        },
        {
          title: "Saudi Arabia as the top oil producer",
          body: "The United States of America is now the world's largest producer of mineral oil, ahead of Saudi Arabia and Russia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxme-electricity",
      name: "Electricity and an account of power resources",
      intuition:
        "Electricity is made in two main ways: falling water spins a turbine (hydel), or burnt fuel makes steam that spins it (thermal). Once made, the current is exactly the same. For a long answer, sort every power source into conventional and non-conventional, then give a place for each.",
      definition:
        "- Per capita consumption of electricity is taken as an **index of development**.\n" +
        "- **Hydro electricity** comes from fast-flowing water, a renewable resource: Bhakra Nangal, Damodar Valley Corporation, the Kopili Hydel Project.\n" +
        "- **Thermal electricity** comes from burning coal, petroleum and natural gas, which are non-renewable fossil fuels.\n" +
        "- India's first hydroelectric station was set up at **Sidrapong near Darjeeling** in 1897.\n" +
        "- Firewood and cattle dung cake meet more than 70 per cent of the energy needs of rural homes; both are getting harder to use as forests shrink and dung is needed as manure.\n" +
        "**Laying out \"Give an account of the power resources of India\":**\n" +
        "- Conventional: coal (Damodar valley), petroleum (Mumbai High, Gujarat, Assam), natural gas (Krishna-Godavari basin), hydel and thermal electricity.\n" +
        "- Non-conventional: nuclear (Tarapur, Kalpakkam), solar, wind (Nagarcoil to Madurai), biogas, tidal (Gulf of Khambhat), geothermal (Manikaran, Puga).\n" +
        "- End with one line: India must save energy and use more renewable sources.",
      table: {
        columns: ["Kind", "Made from", "Example"],
        rows: [
          {
            cells: ["Hydel", "Fast-flowing water (renewable)", "Bhakra Nangal; first plant at Sidrapong near Darjeeling"],
            noteAmber: "Board 2025 asked where India's first hydropower plant was built: Darjeeling.",
          },
          { cells: ["Thermal", "Coal, petroleum, natural gas (non-renewable)", "Stations near coalfields"] },
          { cells: ["Nuclear", "Uranium and thorium", "Grouped with the non-conventional sources"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write two differences between hydel and thermal electricity.",
        steps: [
          "Source: hydel uses fast-flowing water; thermal burns coal, petroleum or natural gas.",
          "Renewal: water is renewable; fossil fuels are non-renewable and pollute.",
        ],
        answer: "Hydel power uses renewable running water; thermal power burns non-renewable fossil fuels.",
      },
      practiceSet: [
        { prompt: "Why is per capita use of electricity an index of development?", answer: "Electricity is used so widely that the more a country uses per person, the more developed it usually is." },
        { prompt: "Name one hydel project of the north-east named in the book.", answer: "The Kopili Hydel Project" },
      ],
      pyqExampleId: "85b7d2c7-b077-40aa-ba4c-b68b535516de",
      traps: [
        {
          title: "Nuclear power under conventional sources",
          body: "The book lists atomic energy with solar, wind, tidal, geothermal and biogas as non-conventional sources. Put it there in a long answer.",
        },
        {
          title: "A long answer with names only",
          body: "Each source in an account of power resources needs a place with it: coal from the Damodar valley, gas from the Krishna-Godavari basin, and so on.",
        },
      ],
    },
  ],
};
