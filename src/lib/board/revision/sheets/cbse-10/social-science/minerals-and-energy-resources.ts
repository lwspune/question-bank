import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science, Geography Ch. 5. Minerals and Energy Resources. Checked against the NCERT text; most-asked years and marks from
 * the CBSE board past-paper questions in the bank.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-10",
  subjectName: "Social Science",
  subjectRoute: "social-science",
  chapterName: "Minerals and Energy Resources",
  chapterSlug: "minerals-and-energy-resources",
  source: "NCERT Contemporary India II (CBSE Class 10), Chapter 5",
  keyPoints: [
    {
      term: "Mineral and ore",
      text: "A **mineral** is a homogenous, naturally occurring substance with a definable internal structure. An **ore** is an accumulation of a mineral mixed with other elements; it is mined only if the mineral content makes extraction commercially viable."
    },
    {
      term: "How minerals occur",
      text: "Veins and lodes in igneous and metamorphic rocks (tin, copper, zinc, lead); beds or layers in sedimentary rocks (coal, gypsum, potash salt); residual mass from weathering (bauxite); placer deposits (gold, silver, tin, platinum); ocean waters and beds."
    },
    {
      term: "Iron ore",
      text: "The basic mineral and backbone of industrial development. **Magnetite**: finest, up to 70% iron, magnetic. **Haematite**: most important industrial ore by quantity used, 50 to 60% iron."
    },
    {
      term: "Iron ore belts",
      text: "**Odisha-Jharkhand** (Badampahar, Gua, Noamundi); **Durg-Bastar-Chandrapur** (Bailadila, export via Vishakhapatnam to Japan and South Korea); **Ballari-Chitradurga-Chikkamagaluru-Tumakuru** (Kudremukh); **Maharashtra-Goa** (Marmagao port)."
    },
    {
      term: "Manganese, copper, bauxite",
      text: "Manganese: steel and ferro-manganese alloy. Copper: cables, electronics; Balaghat (MP), Khetri (Rajasthan), Singhbhum (Jharkhand). Bauxite gives aluminium; Odisha was the largest producer (Panchpatmali, Koraput)."
    },
    {
      term: "Limestone and mica",
      text: "**Limestone**: basic raw material of the cement industry, also needed to smelt iron ore. **Mica**: splits into thin sheets, insulates and resists high voltage, used in electric and electronic industries; Koderma-Gaya-Hazaribagh belt leads."
    },
    {
      term: "Conventional and non-conventional",
      text: "**Conventional:** firewood, cattle dung cake, coal, petroleum, natural gas, electricity (hydel and thermal). **Non-conventional:** solar, wind, tidal, geothermal, biogas, atomic energy."
    },
    {
      term: "Coal",
      text: "Most abundant fossil fuel in India. **Peat** (low carbon), **lignite** (brown, soft, Neyveli in Tamil Nadu), **bituminous** (most used), **anthracite** (best). Gondwana coal: Damodar valley (Jharia, Raniganj, Bokaro). Tertiary coal: north east."
    },
    {
      term: "Petroleum",
      text: "Next major source after coal: fuel, lubricants, raw material. Found in anticlines and fault traps. Major areas: **Mumbai High, Gujarat (Ankeleshwar), Assam** (Digboi, Naharkatiya, Moran-Hugrijan); Assam is the oldest producer."
    },
    {
      term: "Natural gas",
      text: "Found with petroleum. Domestic and industrial fuel, power, raw material for chemicals and fertilisers, CNG and PNG. Reserves: Mumbai High, Cambay basin, Krishna-Godavari basin. **HVJ pipeline**: 1,700 km, built by GAIL."
    },
    {
      term: "Electricity",
      text: "Its per capita consumption is an index of development. **Hydro:** fast flowing water, renewable (Bhakra Nangal, Damodar Valley). **Thermal:** coal, petroleum, gas, non-renewable."
    },
    {
      term: "Nuclear, solar, wind",
      text: "Nuclear: uranium and thorium (Jharkhand, Aravalli ranges; monazite sands of Kerala). Solar: photovoltaic technology turns sunlight into electricity. Wind: largest farm cluster from Nagarcoil to Madurai (Tamil Nadu)."
    },
    {
      term: "Biogas, tidal, geothermal",
      text: "Biogas: decomposing farm, animal and human waste; gives fuel and better manure. Tidal: Gulf of Khambhat, Gulf of Kuchchh, Sunderbans. Geothermal: heat of the Earth; Parvati valley near Manikarn (HP) and Puga Valley (Ladakh)."
    }
  ],
  formulas: [],
  derivations: [
    {
      title: "How do minerals occur? Explain with examples",
      steps: [
        "Igneous and metamorphic rocks: cracks and joints; small ones are veins, large are lodes (copper, zinc, lead).",
        "Sedimentary rocks: beds or layers (coal, gypsum, potash salt).",
        "Decomposition of surface rocks leaves a residual mass (bauxite).",
        "Placer deposits in sands of valley floors (gold, platinum).",
        "Ocean waters (common salt, magnesium, bromine) and ocean beds (manganese nodules)."
      ]
    },
    {
      title: "Why should we conserve mineral resources? Suggest ways",
      steps: [
        "Workable deposits are only one per cent of the earth's crust.",
        "They took millions of years to form, so they are finite and non-renewable.",
        "Use them in a planned and sustainable manner.",
        "Improve technology to use low grade ores at low cost.",
        "Recycle metals, use scrap metals and substitutes."
      ]
    },
    {
      title: "Why is there a pressing need to use non-conventional energy?",
      steps: [
        "Rising consumption makes India depend more on coal, oil and gas.",
        "Rising prices and likely shortages of oil and gas threaten energy security and the economy.",
        "Fossil fuels cause serious environmental problems.",
        "India has plenty of sunlight, water, wind and biomass."
      ]
    },
    {
      title: "Energy saved is energy produced: how can we conserve energy?",
      steps: [
        "Every sector needs energy, and consumption is steadily rising.",
        "India is one of the least energy efficient countries, so use limited resources wisely.",
        "Use public transport instead of individual vehicles.",
        "Switch off electricity when not in use and use power-saving devices.",
        "Use non-conventional sources of energy."
      ]
    }
  ],
  diagrams: [
    {
      title: "Map work: iron ore, coal and oil",
      labels: [
        "Bailadila iron ore mines (Chhattisgarh)",
        "Talcher coal mines (Odisha)",
        "Naharkatiya oil field (Assam)"
      ]
    },
    {
      title: "Map work: power plants",
      labels: [
        "Narora nuclear (Uttar Pradesh)",
        "Tarapur nuclear (Maharashtra)",
        "Kalpakkam nuclear (Tamil Nadu)",
        "Ramagundam thermal (Telangana)",
        "Singrauli thermal (Madhya Pradesh)",
        "Namrup thermal (Assam)"
      ]
    }
  ],
  mostAsked: [
    {
      topic: "Non-conventional sources: solar, wind, biogas, nuclear, geothermal; how they differ from conventional",
      marks: 5,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Conserving energy and minerals: 'energy saved is energy produced', sustainable use",
      marks: 5,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Types and characteristics of minerals: ferrous, non-ferrous, non-metallic, energy; why indispensable",
      marks: 1,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Energy and development: energy for all activities, electricity, per capita consumption",
      marks: 5,
      years: [
        2026,
        2024,
        2023
      ]
    },
    {
      topic: "Iron ore, bauxite, manganese, mica: types, belts, mines, uneven distribution",
      marks: 1,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Map work and states of power plants: thermal, nuclear, mines",
      marks: 2,
      years: [
        2025,
        2024,
        2022
      ]
    },
    {
      topic: "Coal, petroleum and natural gas: types, uses, distribution",
      marks: 5,
      years: [
        2026,
        2025,
        2024
      ]
    },
    {
      topic: "How minerals occur: veins and lodes, beds, placer deposits, ocean waters",
      years: [
        2025,
        2024
      ]
    }
  ],
  mistakes: [
    {
      title: "Calling magnetite the most used ore",
      body: "**Magnetite** has the most iron (up to 70%). **Haematite** is the most important industrial ore by quantity used."
    },
    {
      title: "Listing atomic energy as conventional",
      body: "The book puts **atomic** energy with non-conventional sources, and electricity (hydel and thermal) with conventional ones."
    },
    {
      title: "Mixing ferrous and non-ferrous",
      body: "Ferrous minerals contain iron group metals (iron ore, manganese, nickel, cobalt). Copper, bauxite, lead, zinc and gold are non-ferrous."
    },
    {
      title: "Naming a source without examples",
      body: "In 3 and 5 mark answers, give a place or example with each point, such as Neyveli for lignite or Puga Valley for geothermal."
    }
  ]
};

export default sheet;
